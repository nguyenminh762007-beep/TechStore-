const express = require("express");
const {
    createOrder,
    getOrderByCode,
    OrderValidationError
} = require("../services/orders");

const router = express.Router();

const ALLOWED_PAYMENTS = new Set([
    "Thanh toán khi nhận hàng (COD)",
    "Chuyển khoản ngân hàng",
    "Ví điện tử (MoMo / ZaloPay)"
]);

router.post("/", async (req, res) => {
    const customer = typeof req.body.customer === "string"
        ? req.body.customer.trim()
        : "";
    const phone = typeof req.body.phone === "string"
        ? req.body.phone.trim()
        : "";
    const address = typeof req.body.address === "string"
        ? req.body.address.trim()
        : "";
    const rawPayment = typeof req.body.payment === "string"
        ? req.body.payment.trim()
        : "";
    const payment = ALLOWED_PAYMENTS.has(rawPayment)
        ? rawPayment
        : "Thanh toán khi nhận hàng (COD)";
    const note = typeof req.body.note === "string"
        ? req.body.note.trim().slice(0, 300)
        : "";
    const items = Array.isArray(req.body.items) ? req.body.items : [];

    if (!customer || customer.length > 100) {
        return res.status(400).json({
            success: false,
            message: "Vui lòng nhập họ và tên hợp lệ (tối đa 100 ký tự)."
        });
    }

    if (!/^[0-9]{10,11}$/.test(phone)) {
        return res.status(400).json({
            success: false,
            message: "Số điện thoại phải gồm 10 hoặc 11 chữ số."
        });
    }

    if (!address || address.length > 200) {
        return res.status(400).json({
            success: false,
            message: "Vui lòng nhập địa chỉ giao hàng hợp lệ."
        });
    }

    if (items.length === 0 || items.length > 50) {
        return res.status(400).json({
            success: false,
            message: "Đơn hàng phải có ít nhất 1 sản phẩm."
        });
    }

    try {
        const order = await createOrder({
            customer,
            phone,
            address,
            payment,
            note,
            items
        });

        res.status(201).json({
            success: true,
            data: order,
            message: "Đã tạo đơn hàng thành công."
        });
    } catch (error) {
        if (error instanceof OrderValidationError) {
            return res.status(400).json({
                success: false,
                message: error.message
            });
        }

        console.error("Order creation failed:", error.message);
        res.status(503).json({
            success: false,
            message: "Không thể lưu đơn hàng vào SQL Server."
        });
    }
});

router.get("/:code", async (req, res) => {
    const code = typeof req.params.code === "string"
        ? req.params.code.trim()
        : "";

    if (!/^TS[0-9A-Za-z-]{4,18}$/.test(code)) {
        return res.status(400).json({
            success: false,
            message: "Mã đơn hàng không hợp lệ."
        });
    }

    try {
        const order = await getOrderByCode(code);
        if (!order) {
            return res.status(404).json({
                success: false,
                message: "Không tìm thấy đơn hàng."
            });
        }

        res.json({
            success: true,
            data: order
        });
    } catch (error) {
        console.error("Order lookup failed:", error.message);
        res.status(503).json({
            success: false,
            message: "Không thể truy vấn đơn hàng từ SQL Server."
        });
    }
});

module.exports = router;

