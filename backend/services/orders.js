const { getPool, sql } = require("../../database/connection");
const { ensureDatabaseSchema } = require("./schema");

const IPHONE_STORAGE_SURCHARGES = {
    "128GB": 0,
    "256GB": 500000,
    "512GB": 1000000
};

class OrderValidationError extends Error {
    constructor(message) {
        super(message);
        this.name = "OrderValidationError";
    }
}

function generateOrderCode() {
    const timePart = String(Date.now()).slice(-6);
    const randomPart = String(Math.floor(10 + Math.random() * 90));
    return `TS${timePart}${randomPart}`;
}

/**
 * Validates requested items against dbo.Products and persists an order atomically.
 */
async function createOrder({ customer, phone, address, payment, note = "", items }) {
    await ensureDatabaseSchema();
    const pool = await getPool();
    const transaction = new sql.Transaction(pool);

    await transaction.begin();

    try {
        const verifiedItems = [];

        for (const requestedItem of items) {
            const productId = Number(requestedItem.id);
            const quantity = Number(requestedItem.quantity);

            if (!Number.isInteger(productId) || productId <= 0) {
                throw new OrderValidationError("Mã sản phẩm không hợp lệ.");
            }
            if (!Number.isInteger(quantity) || quantity <= 0 || quantity > 99) {
                throw new OrderValidationError("Số lượng sản phẩm phải từ 1 đến 99.");
            }

            const productResult = await new sql.Request(transaction)
                .input("productId", sql.Int, productId)
                .query(`
                    SELECT TOP 1
                        ProductID AS id,
                        ProductName AS name,
                        Category AS category,
                        Price AS price
                    FROM dbo.Products
                    WHERE ProductID = @productId
                `);

            if (productResult.recordset.length === 0) {
                throw new OrderValidationError(
                    `Sản phẩm #${productId} chưa tồn tại trong cơ sở dữ liệu.`
                );
            }

            const dbProduct = productResult.recordset[0];
            let storage = null;
            let surcharge = 0;

            if (dbProduct.category === "iPhone") {
                storage = requestedItem.storage || "128GB";
                if (!Object.prototype.hasOwnProperty.call(IPHONE_STORAGE_SURCHARGES, storage)) {
                    throw new OrderValidationError("Dung lượng iPhone không hợp lệ.");
                }
                surcharge = IPHONE_STORAGE_SURCHARGES[storage];
            } else if (requestedItem.storage) {
                throw new OrderValidationError("Sản phẩm này không hỗ trợ tùy chọn dung lượng.");
            }

            const unitPrice = Number(dbProduct.price) + surcharge;
            const lineTotal = unitPrice * quantity;

            verifiedItems.push({
                id: dbProduct.id,
                name: dbProduct.name,
                storage,
                price: unitPrice,
                quantity,
                lineTotal
            });
        }

        const totalAmount = verifiedItems.reduce(
            (sum, item) => sum + item.lineTotal,
            0
        );
        const orderCode = generateOrderCode();

        const orderResult = await new sql.Request(transaction)
            .input("orderCode", sql.NVarChar(20), orderCode)
            .input("customerName", sql.NVarChar(100), customer)
            .input("phone", sql.NVarChar(20), phone)
            .input("shippingAddress", sql.NVarChar(255), address)
            .input("paymentMethod", sql.NVarChar(80), payment)
            .input("note", sql.NVarChar(300), note || null)
            .input("totalAmount", sql.Decimal(18, 2), totalAmount)
            .query(`
                INSERT INTO dbo.Orders (
                    OrderCode, CustomerName, Phone, ShippingAddress, PaymentMethod, Note, TotalAmount, Status
                )
                OUTPUT
                    INSERTED.OrderID AS orderId,
                    INSERTED.OrderCode AS code,
                    INSERTED.Status AS status,
                    INSERTED.CreatedAt AS createdAt
                VALUES (
                    @orderCode, @customerName, @phone, @shippingAddress, @paymentMethod, @note, @totalAmount,
                    N'Chờ xác nhận'
                )
            `);

        const insertedOrder = orderResult.recordset[0];

        for (const item of verifiedItems) {
            await new sql.Request(transaction)
                .input("orderId", sql.Int, insertedOrder.orderId)
                .input("productId", sql.Int, item.id)
                .input("productName", sql.NVarChar(100), item.name)
                .input("storageOption", sql.NVarChar(20), item.storage)
                .input("unitPrice", sql.Decimal(18, 2), item.price)
                .input("quantity", sql.Int, item.quantity)
                .input("lineTotal", sql.Decimal(18, 2), item.lineTotal)
                .query(`
                    INSERT INTO dbo.OrderItems (
                        OrderID, ProductID, ProductName, StorageOption, UnitPrice, Quantity, LineTotal
                    )
                    VALUES (
                        @orderId, @productId, @productName, @storageOption, @unitPrice, @quantity, @lineTotal
                    )
                `);
        }

        await transaction.commit();

        return {
            id: insertedOrder.orderId,
            code: insertedOrder.code,
            status: insertedOrder.status,
            createdAt: insertedOrder.createdAt,
            customer,
            phone,
            address,
            payment,
            note: note || "",
            items: verifiedItems.map(({ id, name, storage, price, quantity }) => ({
                id,
                name,
                storage,
                price,
                quantity
            })),
            total: totalAmount
        };
    } catch (error) {
        await transaction.rollback().catch(() => {});
        throw error;
    }
}

/**
 * Fetches an order and its line items by OrderCode.
 */
async function getOrderByCode(code) {
    await ensureDatabaseSchema();
    const pool = await getPool();

    const orderResult = await pool.request()
        .input("code", sql.NVarChar(20), code)
        .query(`
            SELECT TOP 1
                OrderID AS id,
                OrderCode AS code,
                CustomerName AS customer,
                Phone AS phone,
                ShippingAddress AS address,
                PaymentMethod AS payment,
                Note AS note,
                TotalAmount AS total,
                Status AS status,
                CreatedAt AS createdAt
            FROM dbo.Orders
            WHERE OrderCode = @code
        `);

    if (orderResult.recordset.length === 0) {
        return null;
    }

    const order = orderResult.recordset[0];
    const itemsResult = await pool.request()
        .input("orderId", sql.Int, order.id)
        .query(`
            SELECT
                ProductID AS id,
                ProductName AS name,
                StorageOption AS storage,
                UnitPrice AS price,
                Quantity AS quantity
            FROM dbo.OrderItems
            WHERE OrderID = @orderId
            ORDER BY OrderItemID
        `);

    return {
        id: order.id,
        code: order.code,
        status: order.status,
        createdAt: order.createdAt,
        customer: order.customer,
        phone: order.phone,
        address: order.address,
        payment: order.payment,
        note: order.note || "",
        items: itemsResult.recordset.map((item) => ({
            id: item.id,
            name: item.name,
            storage: item.storage || null,
            price: Number(item.price),
            quantity: item.quantity
        })),
        total: Number(order.total)
    };
}

module.exports = {
    createOrder,
    getOrderByCode,
    OrderValidationError
};

