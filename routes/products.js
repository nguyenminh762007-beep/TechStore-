const express = require("express");
const { getProducts, saveProduct } = require("../services/products");

const router = express.Router();

router.get("/", async (req, res) => {
    try {
        const products = await getProducts();
        res.json({
            success: true,
            data: products
        });
    } catch (error) {
        console.error("Product query failed:", error.message);
        res.status(500).json({
            success: false,
            message: "Không thể đọc sản phẩm từ SQL Server."
        });
    }
});

router.post("/", async (req, res) => {
    const name = typeof req.body.name === "string"
        ? req.body.name.trim()
        : "";
    const price = Number(req.body.price);
    const category = typeof req.body.category === "string" && req.body.category.trim()
        ? req.body.category.trim().slice(0, 50)
        : null;
    const subcategory = typeof req.body.subcategory === "string" && req.body.subcategory.trim()
        ? req.body.subcategory.trim().slice(0, 80)
        : null;
    const image = typeof req.body.image === "string" && req.body.image.trim()
        ? req.body.image.trim().slice(0, 500)
        : null;
    const description = typeof req.body.description === "string" && req.body.description.trim()
        ? req.body.description.trim().slice(0, 500)
        : null;

    if (!name || name.length > 100) {
        return res.status(400).json({
            success: false,
            message: "Tên sản phẩm phải có từ 1 đến 100 ký tự."
        });
    }

    if (!Number.isFinite(price) || price < 0) {
        return res.status(400).json({
            success: false,
            message: "Giá sản phẩm phải là số không âm."
        });
    }

    try {
        const product = await saveProduct({
            name,
            price,
            category,
            subcategory,
            image,
            description
        });
        res.status(product.created ? 201 : 200).json({
            success: true,
            data: product,
            message: product.created
                ? "Đã lưu sản phẩm vào SQL Server."
                : "Sản phẩm đã tồn tại; dữ liệu hiện có được giữ nguyên."
        });
    } catch (error) {
        console.error("Product save failed:", error.message);
        res.status(500).json({
            success: false,
            message: "Không thể lưu sản phẩm vào SQL Server."
        });
    }
});

module.exports = router;
