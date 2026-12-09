// =========================================================
// [LAB 5 - BƯỚC 3 + BTVN] CẤU HÌNH ỨNG DỤNG EXPRESS (src/app.js)
// =========================================================
import express from "express";
import cors from "cors";
import productRoutes from "./routes/product.routes.js";
import { getCategories } from "./controllers/product.controller.js";

const app = express();

// 1. Middleware dùng chung cho mọi request
app.use(cors());         // Cho phép front-end ở cổng khác (5173) gọi API (4000)
app.use(express.json()); // Tự động đọc body JSON đưa vào req.body

// 2. API kiểm tra server còn hoạt động (health check)
app.get("/api/health", (req, res) => {
  res.json({ status: "ok", time: new Date().toISOString() });
});

// 3. Nhóm route CRUD sản phẩm (tiền tố /api/products)
app.use("/api/products", productRoutes);

// 4. [BTVN Lab 5 - Bài 2] Route lấy danh sách tên danh mục không trùng
app.get("/api/categories", getCategories);

// 5. Middleware cuối cùng: bắt mọi đường dẫn không khớp route nào -> trả 404
app.use((req, res) => {
  res.status(404).json({ message: `Không tìm thấy ${req.method} ${req.originalUrl}` });
});

export default app;
