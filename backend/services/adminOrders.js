const { getPool, sql } = require("../../database/connection");
const { ensureDatabaseSchema } = require("./schema");

const VALID_STATUSES = [
    "Chờ xác nhận",
    "Đã xác nhận",
    "Đang giao hàng",
    "Giao thành công",
    "Đã hủy"
];

/**
 * Returns all orders, most recent first, with item count.
 */
async function listOrders({ page = 1, limit = 20, status = null } = {}) {
    await ensureDatabaseSchema();
    const pool = await getPool();

    const offset = (Math.max(1, page) - 1) * limit;

    const countResult = await pool.request()
        .input("status", sql.NVarChar(40), status)
        .query(`
            SELECT COUNT(*) AS total
            FROM dbo.Orders
            WHERE (@status IS NULL OR Status = @status)
        `);

    const dataResult = await pool.request()
        .input("status", sql.NVarChar(40), status)
        .input("offset", sql.Int, offset)
        .input("limit", sql.Int, limit)
        .query(`
            SELECT
                o.OrderID AS id,
                o.OrderCode AS code,
                o.CustomerName AS customer,
                o.Phone AS phone,
                o.ShippingAddress AS address,
                o.PaymentMethod AS payment,
                o.Note AS note,
                o.TotalAmount AS total,
                o.Status AS status,
                o.CreatedAt AS createdAt,
                COUNT(oi.OrderItemID) AS itemCount
            FROM dbo.Orders o
            LEFT JOIN dbo.OrderItems oi ON oi.OrderID = o.OrderID
            WHERE (@status IS NULL OR o.Status = @status)
            GROUP BY
                o.OrderID, o.OrderCode, o.CustomerName, o.Phone,
                o.ShippingAddress, o.PaymentMethod, o.Note,
                o.TotalAmount, o.Status, o.CreatedAt
            ORDER BY o.CreatedAt DESC
            OFFSET @offset ROWS FETCH NEXT @limit ROWS ONLY
        `);

    return {
        total: countResult.recordset[0].total,
        page,
        limit,
        orders: dataResult.recordset.map(o => ({
            id: o.id,
            code: o.code,
            customer: o.customer,
            phone: o.phone,
            address: o.address,
            payment: o.payment,
            note: o.note || "",
            total: Number(o.total),
            status: o.status,
            createdAt: o.createdAt,
            itemCount: Number(o.itemCount)
        }))
    };
}

/**
 * Returns one order with line items.
 */
async function getOrderByCode(code) {
    await ensureDatabaseSchema();
    const pool = await getPool();

    const orderResult = await pool.request()
        .input("code", sql.NVarChar(20), code)
        .query(`
            SELECT TOP 1
                OrderID AS id, OrderCode AS code,
                CustomerName AS customer, Phone AS phone,
                ShippingAddress AS address, PaymentMethod AS payment,
                Note AS note, TotalAmount AS total,
                Status AS status, CreatedAt AS createdAt
            FROM dbo.Orders WHERE OrderCode = @code
        `);

    if (orderResult.recordset.length === 0) return null;

    const order = orderResult.recordset[0];
    const itemsResult = await pool.request()
        .input("orderId", sql.Int, order.id)
        .query(`
            SELECT
                ProductID AS id, ProductName AS name,
                StorageOption AS storage,
                UnitPrice AS price, Quantity AS quantity
            FROM dbo.OrderItems
            WHERE OrderID = @orderId
            ORDER BY OrderItemID
        `);

    return {
        id: order.id, code: order.code,
        customer: order.customer, phone: order.phone,
        address: order.address, payment: order.payment,
        note: order.note || "", total: Number(order.total),
        status: order.status, createdAt: order.createdAt,
        items: itemsResult.recordset.map(item => ({
            id: item.id, name: item.name,
            storage: item.storage || null,
            price: Number(item.price), quantity: item.quantity
        }))
    };
}

/**
 * Updates an order's status. Returns the updated order or null if not found.
 */
async function updateOrderStatus(code, status) {
    if (!VALID_STATUSES.includes(status)) {
        throw new Error(`Trạng thái không hợp lệ: ${status}`);
    }
    await ensureDatabaseSchema();
    const pool = await getPool();

    const result = await pool.request()
        .input("code", sql.NVarChar(20), code)
        .input("status", sql.NVarChar(40), status)
        .query(`
            UPDATE dbo.Orders
            SET Status = @status
            OUTPUT INSERTED.OrderCode AS code, INSERTED.Status AS status
            WHERE OrderCode = @code
        `);

    if (result.recordset.length === 0) return null;
    return result.recordset[0];
}

/**
 * Deletes an order and its items (cascade).
 */
async function deleteOrder(code) {
    await ensureDatabaseSchema();
    const pool = await getPool();

    const result = await pool.request()
        .input("code", sql.NVarChar(20), code)
        .query(`
            DELETE FROM dbo.Orders
            OUTPUT DELETED.OrderID
            WHERE OrderCode = @code
        `);

    return result.recordset.length > 0;
}

module.exports = {
    createOrder: require("./orders").createOrder,
    getOrderByCode,
    listOrders,
    updateOrderStatus,
    deleteOrder,
    VALID_STATUSES
};

