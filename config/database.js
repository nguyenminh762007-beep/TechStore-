const sql = require("mssql/msnodesqlv8");

const rawServer = String(process.env.DB_SERVER || "localhost");
const instanceName = process.env.DB_INSTANCE ||
    (rawServer.includes("\\") ? rawServer.split("\\").pop() : "");
const server = instanceName && rawServer.includes("\\")
    ? rawServer.split("\\")[0]
    : rawServer;

function buildConfig() {
    const useWindowsAuth =
        String(process.env.DB_AUTHENTICATION || "").toLowerCase() === "windows";

    if (useWindowsAuth) {
        const namedServer = instanceName
            ? `${server}\\${instanceName}`
            : server;

        return {
            server,
            database: process.env.DB_NAME,
            driver: "ODBC Driver 18 for SQL Server",
            connectionString:
                `Driver={ODBC Driver 18 for SQL Server};` +
                `Server=${namedServer};` +
                `Database=${process.env.DB_NAME};` +
                "Trusted_Connection=yes;" +
                "Encrypt=no;TrustServerCertificate=yes;",
            connectionTimeout: 15000,
            requestTimeout: 15000,
            options: {
                trustedConnection: true,
                instanceName,
                trustServerCertificate:
                    String(process.env.DB_TRUST_SERVER_CERTIFICATE || "true").toLowerCase() !== "false"
            }
        };
    }

    return {
        user: process.env.DB_USER,
        password: process.env.DB_PASSWORD,
        server,
        driver: "ODBC Driver 18 for SQL Server",
        connectionString:
            `Driver={ODBC Driver 18 for SQL Server};` +
            `Server=${instanceName ? `${server}\\${instanceName}` : server};` +
            `Database=${process.env.DB_NAME};` +
            `Uid=${process.env.DB_USER};Pwd=${process.env.DB_PASSWORD};` +
            "Encrypt=no;TrustServerCertificate=yes;",
        port: Number(process.env.DB_PORT || 1433),
        database: process.env.DB_NAME,
        connectionTimeout: 15000,
        requestTimeout: 15000,
        options: {
            instanceName,
            encrypt: String(process.env.DB_ENCRYPT || "false").toLowerCase() === "true",
            trustServerCertificate:
                String(process.env.DB_TRUST_SERVER_CERTIFICATE || "true").toLowerCase() !== "false"
        }
    };
}

let poolPromise;

function getPool() {
    if (!poolPromise) {
        const primaryConfig = buildConfig();
        poolPromise = new sql.ConnectionPool(primaryConfig).connect()
            .catch(async (primaryError) => {
                const shouldTryWindowsAuth =
                    String(process.env.DB_AUTHENTICATION || "").toLowerCase() !== "windows";

                if (shouldTryWindowsAuth) {
                    const namedServer = instanceName
                        ? `${server}\\${instanceName}`
                        : server;

                    try {
                        return await new sql.ConnectionPool({
                            server,
                            database: process.env.DB_NAME,
                            connectionString:
                                `Driver={ODBC Driver 18 for SQL Server};` +
                                `Server=${namedServer};` +
                                `Database=${process.env.DB_NAME};` +
                                "Trusted_Connection=yes;" +
                                "Encrypt=no;TrustServerCertificate=yes;",
                            connectionTimeout: 15000,
                            requestTimeout: 15000
                        }).connect();
                    } catch (windowsError) {
                        poolPromise = undefined;
                        throw primaryError;
                    }
                }

                poolPromise = undefined;
                throw primaryError;
            });
    }

    return poolPromise;
}

async function testDatabaseConnection() {
    const pool = await getPool();
    const result = await pool.request().query(`
        SELECT
            DB_NAME() AS databaseName,
            SUSER_SNAME() AS loginName
    `);

    return {
        databaseName: result.recordset[0].databaseName,
        loginName: result.recordset[0].loginName
    };
}

module.exports = {
    sql,
    getPool,
    testDatabaseConnection
};