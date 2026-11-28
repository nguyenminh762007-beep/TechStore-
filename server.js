require("dotenv").config();

const express = require("express");
const path = require("node:path");
const databaseRoutes = require("./routes/database");
const productRoutes = require("./routes/products");
const orderRoutes = require("./routes/orders");
const adminRoutes = require("./routes/admin");
const { testDatabaseConnection } = require("./config/database");
const { ensureDatabaseSchema } = require("./services/schema");

const app = express();
const port = Number(process.env.PORT || 3000);

app.use(express.json({ limit: "1mb" }));
app.use("/api/database", databaseRoutes);
app.use("/api/products", productRoutes);
app.use("/api/orders", orderRoutes);
app.use("/api/admin", adminRoutes);
const publicDir = path.join(__dirname, "public");
app.use(express.static(publicDir));
app.get(["/", "/index.html"], (req, res) => {
    res.sendFile(path.join(publicDir, "index.html"));
});
app.get("/QuanLyWebBanHang.html", (req, res) => {
    res.redirect(301, "/index.html");
});

app.use((req, res) => {
    res.status(404).json({
        success: false,
        message: "API endpoint not found."
    });
});

app.use((error, req, res, next) => {
    if (res.headersSent) {
        return next(error);
    }

    console.error("Unhandled request error:", error.message);
    res.status(500).json({
        success: false,
        message: "Internal server error."
    });
});

async function startServer() {
    try {
        const result = await testDatabaseConnection();
        await ensureDatabaseSchema();
        console.log(
            `SQL Server connected: database=${result.databaseName}`
        );
    } catch (error) {
        console.error(
            `SQL Server startup check failed: ${error.message}`
        );
    }

    app.listen(port, () => {
        console.log(`Express API listening on http://localhost:${port}`);
    });
}

startServer();
