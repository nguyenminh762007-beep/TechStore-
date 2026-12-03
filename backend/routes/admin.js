const express = require("express");
const {
    listOrders,
    getOrderByCode,
    updateOrderStatus,
    deleteOrder,
    VALID_STATUSES
} = require("../services/adminOrders");

const router = express.Router();
const {
    clearSessionCookie,
    createSession,
    destroySession,
    isAuthenticated,
    requireAdmin,
    sessionCookie,
    verifyCredentials
} = require("../services/adminAuth");

router.post("/login", (req, res) => {
    const username = typeof req.body?.username === "string" ? req.body.username.trim() : "";
    const password = typeof req.body?.password === "string" ? req.body.password : "";

    if (!verifyCredentials(username, password)) {
        return res.status(401).json({
            success: false,
            message: "Tên đăng nhập hoặc mật khẩu không đúng."
        });
    }

    const token = createSession(username);
    res.setHeader("Set-Cookie", sessionCookie(token));
    res.json({ success: true, message: "Đăng nhập thành công.", data: { username } });
});

router.get("/session", (req, res) => {
    if (!isAuthenticated(req)) {
        return res.status(401).json({ success: false, authenticated: false });
    }
    res.json({ success: true, authenticated: true });
});

router.post("/logout", (req, res) => {
    destroySession(req);
    res.setHeader("Set-Cookie", clearSessionCookie());
    res.json({ success: true, message: "Đã đăng xuất." });
});

router.use(requireAdmin);

// GET /api/admin/orders?page=1&limit=20&status=Chờ xác nhận
router.get("/orders", async (req, res) => {
    const page = Math.max(1, Number(req.query.page) || 1);
    const limit = Math.min(100, Math.max(1, Number(req.query.limit) || 20));
    const status =
        typeof req.query.status === "string" && req.query.status.trim()
            ? req.query.status.trim()
            : null;

    try {
        const result = await listOrders({ page, limit, status });
        res.json({ success: true, ...result });
    } catch (error) {
        console.error("Admin listOrders failed:", error.message);
        res.status(503).json({ success: false, message: "Không thể tải danh sách đơn hàng." });
    }
});

// GET /api/admin/orders/:code
router.get("/orders/:code", async (req, res) => {
    const code = String(req.params.code || "").trim();
    if (!/^TS[0-9A-Za-z-]{4,18}$/.test(code)) {
        return res.status(400).json({ success: false, message: "Mã đơn hàng không hợp lệ." });
    }

    try {
        const order = await getOrderByCode(code);
        if (!order) {
            return res.status(404).json({ success: false, message: "Không tìm thấy đơn hàng." });
        }
        res.json({ success: true, data: order });
    } catch (error) {
        console.error("Admin getOrder failed:", error.message);
        res.status(503).json({ success: false, message: "Không thể tải đơn hàng." });
    }
});

// PATCH /api/admin/orders/:code  { "status": "Đã xác nhận" }
router.patch("/orders/:code", async (req, res) => {
    const code = String(req.params.code || "").trim();
    if (!/^TS[0-9A-Za-z-]{4,18}$/.test(code)) {
        return res.status(400).json({ success: false, message: "Mã đơn hàng không hợp lệ." });
    }

    const rawStatus = typeof req.body.status === "string" ? req.body.status.trim() : "";
    if (!VALID_STATUSES.includes(rawStatus)) {
        return res.status(400).json({
            success: false,
            message: `Trạng thái phải là một trong: ${VALID_STATUSES.join(", ")}`
        });
    }

    try {
        const updated = await updateOrderStatus(code, rawStatus);
        if (!updated) {
            return res.status(404).json({ success: false, message: "Không tìm thấy đơn hàng." });
        }
        res.json({ success: true, data: updated, message: "Đã cập nhật trạng thái đơn hàng." });
    } catch (error) {
        console.error("Admin updateOrderStatus failed:", error.message);
        res.status(503).json({ success: false, message: "Không thể cập nhật đơn hàng." });
    }
});

// DELETE /api/admin/orders/:code
router.delete("/orders/:code", async (req, res) => {
    const code = String(req.params.code || "").trim();
    if (!/^TS[0-9A-Za-z-]{4,18}$/.test(code)) {
        return res.status(400).json({ success: false, message: "Mã đơn hàng không hợp lệ." });
    }

    try {
        const deleted = await deleteOrder(code);
        if (!deleted) {
            return res.status(404).json({ success: false, message: "Không tìm thấy đơn hàng." });
        }
        res.json({ success: true, message: "Đã xóa đơn hàng." });
    } catch (error) {
        console.error("Admin deleteOrder failed:", error.message);
        res.status(503).json({ success: false, message: "Không thể xóa đơn hàng." });
    }
});

// GET /api/admin/stats
router.get("/stats", async (req, res) => {
    try {
        const { listOrders: list } = require("../services/adminOrders");
        const all = await list({ page: 1, limit: 1 });

        const { getPool } = require("../../database/connection");
        const pool = await getPool();
        const statsResult = await pool.request().query(`
            SELECT
                COUNT(*) AS totalOrders,
                SUM(TotalAmount) AS totalRevenue,
                SUM(CASE WHEN Status = N'Chờ xác nhận' THEN 1 ELSE 0 END) AS pending,
                SUM(CASE WHEN Status = N'Đã xác nhận' THEN 1 ELSE 0 END) AS confirmed,
                SUM(CASE WHEN Status = N'Đang giao hàng' THEN 1 ELSE 0 END) AS shipping,
                SUM(CASE WHEN Status = N'Giao thành công' THEN 1 ELSE 0 END) AS delivered,
                SUM(CASE WHEN Status = N'Đã hủy' THEN 1 ELSE 0 END) AS cancelled
            FROM dbo.Orders
        `);

        const row = statsResult.recordset[0];
        res.json({
            success: true,
            data: {
                totalOrders: row.totalOrders || 0,
                totalRevenue: Number(row.totalRevenue || 0),
                byStatus: {
                    pending:   row.pending   || 0,
                    confirmed: row.confirmed || 0,
                    shipping:  row.shipping  || 0,
                    delivered: row.delivered || 0,
                    cancelled: row.cancelled || 0
                }
            }
        });
    } catch (error) {
        console.error("Admin stats failed:", error.message);
        res.status(503).json({ success: false, message: "Không thể tải thống kê." });
    }
});

module.exports = router;
