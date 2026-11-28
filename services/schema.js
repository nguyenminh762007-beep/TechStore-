const { getPool } = require("../config/database");

const SCHEMA_SQL = `
IF OBJECT_ID(N'dbo.Products', N'U') IS NULL
BEGIN
    CREATE TABLE dbo.Products (
        ProductID INT IDENTITY(1,1) PRIMARY KEY,
        ProductName NVARCHAR(100) NOT NULL,
        Category NVARCHAR(50) NULL,
        Subcategory NVARCHAR(80) NULL,
        Price DECIMAL(18, 2) NOT NULL,
        ImageUrl NVARCHAR(500) NULL,
        Description NVARCHAR(500) NULL
    );
END
ELSE
BEGIN
    IF COL_LENGTH('dbo.Products', 'Category') IS NULL
        ALTER TABLE dbo.Products ADD Category NVARCHAR(50) NULL;

    IF COL_LENGTH('dbo.Products', 'Subcategory') IS NULL
        ALTER TABLE dbo.Products ADD Subcategory NVARCHAR(80) NULL;

    IF COL_LENGTH('dbo.Products', 'ImageUrl') IS NULL
        ALTER TABLE dbo.Products ADD ImageUrl NVARCHAR(500) NULL;

    IF COL_LENGTH('dbo.Products', 'Description') IS NULL
        ALTER TABLE dbo.Products ADD Description NVARCHAR(500) NULL;

    IF EXISTS (
        SELECT 1
        FROM INFORMATION_SCHEMA.COLUMNS
        WHERE TABLE_SCHEMA = 'dbo'
          AND TABLE_NAME = 'Products'
          AND COLUMN_NAME = 'ProductName'
          AND CHARACTER_MAXIMUM_LENGTH < 100
    )
        ALTER TABLE dbo.Products ALTER COLUMN ProductName NVARCHAR(100) NOT NULL;
END;

IF OBJECT_ID(N'dbo.Orders', N'U') IS NULL
BEGIN
    CREATE TABLE dbo.Orders (
        OrderID INT IDENTITY(1,1) PRIMARY KEY,
        OrderCode NVARCHAR(20) NOT NULL UNIQUE,
        CustomerName NVARCHAR(100) NOT NULL,
        Phone NVARCHAR(20) NOT NULL,
        ShippingAddress NVARCHAR(255) NOT NULL,
        PaymentMethod NVARCHAR(80) NOT NULL,
        Note NVARCHAR(300) NULL,
        TotalAmount DECIMAL(18, 2) NOT NULL,
        Status NVARCHAR(40) NOT NULL DEFAULT N'Chờ xác nhận',
        CreatedAt DATETIME2 NOT NULL DEFAULT SYSUTCDATETIME()
    );
END;

IF OBJECT_ID(N'dbo.OrderItems', N'U') IS NULL
BEGIN
    CREATE TABLE dbo.OrderItems (
        OrderItemID INT IDENTITY(1,1) PRIMARY KEY,
        OrderID INT NOT NULL
            CONSTRAINT FK_OrderItems_Orders FOREIGN KEY REFERENCES dbo.Orders(OrderID) ON DELETE CASCADE,
        ProductID INT NULL,
        ProductName NVARCHAR(100) NOT NULL,
        StorageOption NVARCHAR(20) NULL,
        UnitPrice DECIMAL(18, 2) NOT NULL,
        Quantity INT NOT NULL,
        LineTotal DECIMAL(18, 2) NOT NULL
    );
END;
`;

let schemaPromise = null;

/**
 * Ensures dbo.Products, dbo.Orders, and dbo.OrderItems exist with required columns.
 */
function ensureDatabaseSchema() {
    if (!schemaPromise) {
        schemaPromise = (async () => {
            const pool = await getPool();
            await pool.request().batch(SCHEMA_SQL);
        })().catch((error) => {
            schemaPromise = null;
            throw error;
        });
    }

    return schemaPromise;
}

module.exports = {
    ensureDatabaseSchema
};

