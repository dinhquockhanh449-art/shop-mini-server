// =========================================================
// [LAB 6 - BƯỚC 1] KHỞI CHẠY SERVER & KIỂM TRA KẾT NỐI MYSQL (src/server.js)
// =========================================================
import app from "./app.js";
import pool from "./config/db.js";

const PORT = process.env.PORT || 4000;

// Thử kết nối CSDL bằng câu truy vấn nhẹ trước khi mở cổng (top-level await trong ES module)
try {
  await pool.query("SELECT 1");
  console.log(`Đã kết nối MySQL: ${process.env.DB_NAME}`);
} catch (err) {
  console.error("Không kết nối được MySQL:", err.message);
  process.exit(1);
}

app.listen(PORT, () => {
  console.log(`ShopMini API đang chạy tại http://localhost:${PORT}`);
});
