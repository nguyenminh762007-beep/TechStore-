const { getPool, sql } = require("../config/database");

async function getProducts() {
    const pool = await getPool();
    const result = await pool.request().query(`
        SELECT ProductID AS id, ProductName AS name, Price AS price
        FROM dbo.Products
        ORDER BY ProductID
    `);

    return result.recordset.map((product) => ({
        id: product.id,
        name: product.name,
        price: Number(product.price)
    }));
}

async function saveProduct(name, price) {
    const pool = await getPool();
    const existing = await pool.request()
        .input("name", sql.NVarChar(50), name)
        .query(`
            SELECT TOP 1
                ProductID AS id,
                ProductName AS name,
                Price AS price
            FROM dbo.Products
            WHERE ProductName = @name
        `);

    if (existing.recordset.length > 0) {
        return {
            created: false,
            id: existing.recordset[0].id,
            name: existing.recordset[0].name,
            price: Number(existing.recordset[0].price)
        };
    }

    const inserted = await pool.request()
        .input("name", sql.NVarChar(50), name)
        .input("price", sql.Decimal(18, 2), price)
        .query(`
            INSERT INTO dbo.Products (ProductName, Price)
            OUTPUT INSERTED.ProductID, INSERTED.ProductName, INSERTED.Price
            VALUES (@name, @price)
        `);

    const product = inserted.recordset[0];
    return {
        created: true,
        id: product.id,
        name: product.name,
        price: Number(product.price)
    };
}

module.exports = {
    getProducts,
    saveProduct
};
