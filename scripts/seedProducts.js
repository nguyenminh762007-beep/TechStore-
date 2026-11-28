require("dotenv").config();

const defaultProducts = require("../data/defaultProducts");
const { getPool, sql } = require("../config/database");
const { ensureDatabaseSchema } = require("../services/schema");

async function seedProducts() {
    let pool;

    try {
        await ensureDatabaseSchema();
        pool = await getPool();

        let insertedCount = 0;
        let updatedCount = 0;

        for (const item of defaultProducts) {
            const existing = await pool.request()
                .input("name", sql.NVarChar(100), item.name)
                .query(`
                    SELECT TOP 1 ProductID
                    FROM dbo.Products
                    WHERE ProductName = @name
                `);

            if (existing.recordset.length > 0) {
                await pool.request()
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
            } else {
                await pool.request()
                    .input("name", sql.NVarChar(100), item.name)
                    .input("category", sql.NVarChar(50), item.category || null)
                    .input("subcategory", sql.NVarChar(80), item.subcategory || null)
                    .input("price", sql.Decimal(18, 2), item.price)
                    .input("image", sql.NVarChar(500), item.image || null)
                    .input("description", sql.NVarChar(500), item.description || null)
                    .query(`
                        INSERT INTO dbo.Products (
                            ProductName, Category, Subcategory, Price, ImageUrl, Description
                        )
                        VALUES (
                            @name, @category, @subcategory, @price, @image, @description
                        )
                    `);
                insertedCount++;
            }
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

