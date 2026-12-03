require("dotenv").config();

const defaultProducts = require("../data/defaultProducts");
const { getPool, sql } = require("./connection");
const { ensureDatabaseSchema } = require("../backend/services/schema");

async function seedProducts() {
    let pool;

    try {
        await ensureDatabaseSchema();
        pool = await getPool();
        const metadata = await pool.request().query(`
            SELECT
                COUNT_BIG(*) AS productCount,
                CASE WHEN COL_LENGTH('dbo.Products', 'Stock') IS NULL THEN 0 ELSE 1 END AS hasStock
            FROM dbo.Products
        `);
        const isEmpty = Number(metadata.recordset[0].productCount) === 0;
        const hasStock = Boolean(metadata.recordset[0].hasStock);
        const transaction = new sql.Transaction(pool);
        await transaction.begin();

        let insertedCount = 0;
        let updatedCount = 0;

        try {
            if (isEmpty) {
                await new sql.Request(transaction).query(
                    "SET IDENTITY_INSERT dbo.Products ON"
                );
            }

            for (const item of defaultProducts) {
                const existing = await new sql.Request(transaction)
                    .input("name", sql.NVarChar(100), item.name)
                    .query(`
                        SELECT TOP 1 ProductID
                        FROM dbo.Products
                        WHERE ProductName = @name
                    `);

                if (existing.recordset.length > 0) {
                    await new sql.Request(transaction)
                        .input("id", sql.Int, existing.recordset[0].ProductID)
                        .input("category", sql.NVarChar(50), item.category || null)
                        .input("subcategory", sql.NVarChar(80), item.subcategory || null)
                        .input("price", sql.Decimal(18, 2), item.price)
                        .input("image", sql.NVarChar(500), item.image || null)
                        .input("description", sql.NVarChar(500), item.description || null)
                        .query(`
                            UPDATE dbo.Products
                            SET Category = @category,
                                Subcategory = @subcategory,
                                Price = @price,
                                ImageUrl = @image,
                                Description = @description
                            WHERE ProductID = @id
                        `);
                    updatedCount++;
                    continue;
                }

                const request = new sql.Request(transaction)
                    .input("name", sql.NVarChar(100), item.name)
                    .input("id", sql.Int, item.id)
                    .input("category", sql.NVarChar(50), item.category || null)
                    .input("subcategory", sql.NVarChar(80), item.subcategory || null)
                    .input("price", sql.Decimal(18, 2), item.price)
                    .input("image", sql.NVarChar(500), item.image || null)
                    .input("description", sql.NVarChar(500), item.description || null);
                const columns = isEmpty
                    ? "ProductID, ProductName, Category, Subcategory, Price, ImageUrl, Description"
                    : "ProductName, Category, Subcategory, Price, ImageUrl, Description";
                const values = isEmpty
                    ? "@id, @name, @category, @subcategory, @price, @image, @description"
                    : "@name, @category, @subcategory, @price, @image, @description";
                const stockColumn = hasStock ? ", Stock" : "";
                const stockValue = hasStock ? ", 0" : "";

                await request.query(`
                    INSERT INTO dbo.Products (${columns}${stockColumn})
                    VALUES (${values}${stockValue})
                `);
                insertedCount++;
            }

            if (isEmpty) {
                await new sql.Request(transaction).query(
                    "SET IDENTITY_INSERT dbo.Products OFF"
                );
            }
            await transaction.commit();
        } catch (error) {
            await transaction.rollback();
            throw error;
        }

        console.log(
            `Seed products completed: inserted=${insertedCount}, updated=${updatedCount}, total=${defaultProducts.length}`
        );
    } catch (error) {
        console.error("Seed products failed:", error.message);
        process.exitCode = 1;
    } finally {
        if (pool) {
            await pool.close();
        }
    }
}

seedProducts();

