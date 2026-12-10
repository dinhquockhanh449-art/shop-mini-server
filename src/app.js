// =========================================================
// [LAB 6 - BƯỚC 4] CẤU HÌNH ỨNG DỤNG EXPRESS (src/app.js)
// Kích hoạt thông báo lỗi Zod tiếng Việt, gắn 3 nhóm route và middleware lỗi ở cuối
// =========================================================
import express from "express";
import cors from "cors";
import { z } from "zod";
import productRoutes from "./routes/product.routes.js";
import categoryRoutes from "./routes/category.routes.js";
import orderRoutes from "./routes/order.routes.js";
import { errorHandler, notFound } from "./middlewares/errorHandler.js";

// Thông báo lỗi kiểm tra dữ liệu Zod bằng tiếng Việt
z.config(z.locales.vi());

const app = express();

// 1. Middleware dùng chung
app.use(cors());
app.use(express.json());

// 2. API kiểm tra server còn hoạt động
app.get("/api/health", (req, res) => {
  res.json({ status: "ok", time: new Date().toISOString() });
});

// 3. Ba nhóm route chính nối với MySQL
app.use("/api/products", productRoutes);
app.use("/api/categories", categoryRoutes);
app.use("/api/orders", orderRoutes);

// 4. Middleware 404 và xử lý lỗi tập trung (luôn đặt cuối cùng sau tất cả route)
app.use(notFound);
app.use(errorHandler);

export default app;
