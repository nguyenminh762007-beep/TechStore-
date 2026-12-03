const { getPool, sql } = require("../../database/connection");
const { ensureDatabaseSchema } = require("./schema");

async function getProducts() {
    await ensureDatabaseSchema();
    const pool = await getPool();
    const result = await pool.request().query(`
        SELECT
            ProductID AS id,
            ProductName AS name,
            Category AS category,
            Subcategory AS subcategory,
            Price AS price,
            ImageUrl AS image,
            Description AS description
        FROM dbo.Products
        ORDER BY ProductID
    `);

    return result.recordset.map((product) => ({
        id: product.id,
        name: product.name,
        category: product.category || "Phụ kiện",
        subcategory: product.subcategory || null,
        price: Number(product.price),
        image: product.image || "",
        description: product.description || ""
    }));
}

async function getProductById(id) {
    await ensureDatabaseSchema();
    const pool = await getPool();
    const result = await pool.request()
        .input("id", sql.Int, id)
        .query(`
            SELECT
                ProductID AS id,
                ProductName AS name,
                Category AS category,
                Subcategory AS subcategory,
                Price AS price,
                ImageUrl AS image,
                Description AS description
            FROM dbo.Products
            WHERE ProductID = @id
        `);

    if (result.recordset.length === 0) return null;

    const product = result.recordset[0];
    return {
        id: product.id,
        name: product.name,
        category: product.category || "Phụ kiện",
        subcategory: product.subcategory || null,
        price: Number(product.price),
        image: product.image || "",
        description: product.description || ""
    };
}

async function saveProduct({ name, price, category = null, subcategory = null, image = null, description = null }) {
    await ensureDatabaseSchema();
    const pool = await getPool();
    const existing = await pool.request()
        .input("name", sql.NVarChar(100), name)
        .query(`
            SELECT TOP 1
                ProductID AS id,
                ProductName AS name,
                Category AS category,
                Subcategory AS subcategory,
                Price AS price,
                ImageUrl AS image,
                Description AS description
            FROM dbo.Products
            WHERE ProductName = @name
        `);

    if (existing.recordset.length > 0) {
        const row = existing.recordset[0];
        return {
            created: false,
            id: row.id,
            name: row.name,
            category: row.category || "Phụ kiện",
            subcategory: row.subcategory || null,
            price: Number(row.price),
            image: row.image || "",
            description: row.description || ""
        };
    }

    const inserted = await pool.request()
        .input("name", sql.NVarChar(100), name)
        .input("category", sql.NVarChar(50), category)
        .input("subcategory", sql.NVarChar(80), subcategory)
        .input("price", sql.Decimal(18, 2), price)
        .input("image", sql.NVarChar(500), image)
        .input("description", sql.NVarChar(500), description)
        .query(`
            INSERT INTO dbo.Products (
                ProductName, Category, Subcategory, Price, ImageUrl, Description
            )
            OUTPUT
                INSERTED.ProductID AS id,
                INSERTED.ProductName AS name,
                INSERTED.Category AS category,
                INSERTED.Subcategory AS subcategory,
                INSERTED.Price AS price,
                INSERTED.ImageUrl AS image,
                INSERTED.Description AS description
            VALUES (@name, @category, @subcategory, @price, @image, @description)
        `);

    const product = inserted.recordset[0];
    return {
        created: true,
        id: product.id,
        name: product.name,
        category: product.category || "Phụ kiện",
        subcategory: product.subcategory || null,
        price: Number(product.price),
        image: product.image || "",
        description: product.description || ""
    };
}

module.exports = {
    getProducts,
    getProductById,
    saveProduct
};
