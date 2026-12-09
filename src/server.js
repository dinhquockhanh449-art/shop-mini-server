// =========================================================
// [LAB 5 - BƯỚC 3] KHỞI CHẠY SERVER EXPRESS (src/server.js)
// =========================================================
import app from "./app.js";

// Đọc cổng từ biến môi trường PORT trong file .env (mặc định 4000)
const PORT = process.env.PORT || 4000;

app.listen(PORT, () => {
  console.log(`ShopMini API đang chạy tại http://localhost:${PORT}`);
});
