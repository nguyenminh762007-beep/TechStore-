const { getPool } = require("../../database/connection");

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
GO

IF COL_LENGTH('dbo.Orders', 'OrderCode') IS NULL
    ALTER TABLE dbo.Orders ADD OrderCode NVARCHAR(20) NULL;
IF COL_LENGTH('dbo.Orders', 'CustomerName') IS NULL
    ALTER TABLE dbo.Orders ADD CustomerName NVARCHAR(100) NULL;
IF COL_LENGTH('dbo.Orders', 'Phone') IS NULL
    ALTER TABLE dbo.Orders ADD Phone NVARCHAR(20) NULL;
IF COL_LENGTH('dbo.Orders', 'ShippingAddress') IS NULL
    ALTER TABLE dbo.Orders ADD ShippingAddress NVARCHAR(255) NULL;
IF COL_LENGTH('dbo.Orders', 'PaymentMethod') IS NULL
    ALTER TABLE dbo.Orders ADD PaymentMethod NVARCHAR(80) NULL;
IF COL_LENGTH('dbo.Orders', 'Note') IS NULL
    ALTER TABLE dbo.Orders ADD Note NVARCHAR(300) NULL;
IF COL_LENGTH('dbo.Orders', 'TotalAmount') IS NULL
    ALTER TABLE dbo.Orders ADD TotalAmount DECIMAL(18, 2) NULL;
GO

IF COL_LENGTH('dbo.Orders', 'Total') IS NOT NULL
    EXEC sp_executesql N'
        UPDATE dbo.Orders
        SET TotalAmount = COALESCE(TotalAmount, Total, 0)
        WHERE TotalAmount IS NULL;';

UPDATE dbo.Orders
SET OrderCode = N'TSLEGACY' + RIGHT(REPLICATE('0', 10) + CONVERT(VARCHAR(10), OrderID), 10)
WHERE OrderCode IS NULL OR LTRIM(RTRIM(OrderCode)) = '';

IF OBJECT_ID(N'dbo.Customers', N'U') IS NOT NULL
   AND COL_LENGTH('dbo.Orders', 'CustomerID') IS NOT NULL
    EXEC sp_executesql N'
        UPDATE o
        SET CustomerName = COALESCE(NULLIF(o.CustomerName, N''''), NULLIF(c.FullName, N''''), N''Khách hàng cũ''),
            Phone = COALESCE(NULLIF(o.Phone, N''''), c.Phone, N''''),
            ShippingAddress = COALESCE(NULLIF(o.ShippingAddress, N''''), LEFT(c.Address, 255), N''Chưa có thông tin'')
        FROM dbo.Orders o
        LEFT JOIN dbo.Customers c ON c.CustomerID = o.CustomerID;';
ELSE
    UPDATE dbo.Orders
    SET CustomerName = COALESCE(NULLIF(CustomerName, N''), N'Khách hàng cũ'),
        Phone = COALESCE(Phone, N''),
        ShippingAddress = COALESCE(NULLIF(ShippingAddress, N''), N'Chưa có thông tin');

UPDATE dbo.Orders
SET PaymentMethod = COALESCE(NULLIF(PaymentMethod, N''), N'Không rõ'),
    TotalAmount = COALESCE(TotalAmount, 0),
    Status = CASE LOWER(LTRIM(RTRIM(Status)))
        WHEN N'pending' THEN N'Chờ xác nhận'
        WHEN N'confirmed' THEN N'Đã xác nhận'
        WHEN N'shipping' THEN N'Đang giao hàng'
        WHEN N'delivered' THEN N'Giao thành công'
        WHEN N'cancelled' THEN N'Đã hủy'
        WHEN N'canceled' THEN N'Đã hủy'
        ELSE Status
    END;
GO

IF COL_LENGTH('dbo.Orders', 'CustomerID') IS NOT NULL
    ALTER TABLE dbo.Orders ALTER COLUMN CustomerID INT NULL;
ALTER TABLE dbo.Orders ALTER COLUMN OrderCode NVARCHAR(20) NOT NULL;
ALTER TABLE dbo.Orders ALTER COLUMN CustomerName NVARCHAR(100) NOT NULL;
ALTER TABLE dbo.Orders ALTER COLUMN Phone NVARCHAR(20) NOT NULL;
ALTER TABLE dbo.Orders ALTER COLUMN ShippingAddress NVARCHAR(255) NOT NULL;
ALTER TABLE dbo.Orders ALTER COLUMN PaymentMethod NVARCHAR(80) NOT NULL;
ALTER TABLE dbo.Orders ALTER COLUMN TotalAmount DECIMAL(18, 2) NOT NULL;

IF NOT EXISTS (
    SELECT 1
    FROM sys.indexes i
    INNER JOIN sys.index_columns ic
        ON ic.object_id = i.object_id AND ic.index_id = i.index_id AND ic.key_ordinal = 1
    INNER JOIN sys.columns c
        ON c.object_id = ic.object_id AND c.column_id = ic.column_id
    WHERE i.object_id = OBJECT_ID(N'dbo.Orders')
      AND i.is_unique = 1
      AND c.name = N'OrderCode'
)
    CREATE UNIQUE INDEX UX_Orders_OrderCode ON dbo.Orders(OrderCode);
GO

IF COL_LENGTH('dbo.OrderItems', 'ProductName') IS NULL
    ALTER TABLE dbo.OrderItems ADD ProductName NVARCHAR(100) NULL;
IF COL_LENGTH('dbo.OrderItems', 'StorageOption') IS NULL
    ALTER TABLE dbo.OrderItems ADD StorageOption NVARCHAR(20) NULL;
IF COL_LENGTH('dbo.OrderItems', 'UnitPrice') IS NULL
    ALTER TABLE dbo.OrderItems ADD UnitPrice DECIMAL(18, 2) NULL;
IF COL_LENGTH('dbo.OrderItems', 'LineTotal') IS NULL
    ALTER TABLE dbo.OrderItems ADD LineTotal DECIMAL(18, 2) NULL;
GO

IF COL_LENGTH('dbo.OrderItems', 'Price') IS NOT NULL
    EXEC sp_executesql N'
        UPDATE oi
        SET ProductName = COALESCE(oi.ProductName, p.ProductName, N''Sản phẩm cũ''),
            UnitPrice = COALESCE(oi.UnitPrice, oi.Price, p.Price, 0),
            LineTotal = COALESCE(oi.LineTotal, oi.Price * oi.Quantity, p.Price * oi.Quantity, 0)
        FROM dbo.OrderItems oi
        LEFT JOIN dbo.Products p ON p.ProductID = oi.ProductID;';

IF COL_LENGTH('dbo.OrderItems', 'Price') IS NOT NULL
    ALTER TABLE dbo.OrderItems ALTER COLUMN Price DECIMAL(18, 2) NULL;

UPDATE oi
SET ProductName = COALESCE(oi.ProductName, p.ProductName, N'Sản phẩm cũ'),
    UnitPrice = COALESCE(oi.UnitPrice, p.Price, 0),
    LineTotal = COALESCE(oi.LineTotal, COALESCE(oi.UnitPrice, p.Price, 0) * oi.Quantity)
FROM dbo.OrderItems oi
LEFT JOIN dbo.Products p ON p.ProductID = oi.ProductID;

ALTER TABLE dbo.OrderItems ALTER COLUMN ProductName NVARCHAR(100) NOT NULL;
ALTER TABLE dbo.OrderItems ALTER COLUMN UnitPrice DECIMAL(18, 2) NOT NULL;
ALTER TABLE dbo.OrderItems ALTER COLUMN LineTotal DECIMAL(18, 2) NOT NULL;
`;

let schemaPromise = null;

/**
 * Ensures dbo.Products, dbo.Orders, and dbo.OrderItems exist with required columns.
 */
function ensureDatabaseSchema() {
    if (!schemaPromise) {
        schemaPromise = (async () => {
            const pool = await getPool();
            for (const batch of SCHEMA_SQL.split(/^\s*GO\s*$/im)) {
                if (batch.trim()) {
                    await pool.request().batch(batch);
                }
            }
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

