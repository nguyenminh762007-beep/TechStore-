require("dotenv").config();

const { getPool } = require('./database/connection');

async function testDatabase() {
    let pool;

    try {
        pool = await getPool();

        const result = await pool.request().query(`
            SELECT
                DB_NAME() AS DatabaseName,
                SUSER_SNAME() AS LoginName
        `);

        console.log('KET NOI THANH CONG!');
        console.table(result.recordset);

    } catch (error) {
        console.error('KET NOI THAT BAI:', error.message);

    } finally {
        if (pool) {
            await pool.close();
        }
    }
}

testDatabase();
