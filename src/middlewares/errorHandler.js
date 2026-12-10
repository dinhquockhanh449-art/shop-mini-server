// =========================================================
// [LAB 6 - BƯỚC 3] MIDDLEWARE XỬ LÝ 404 & LỖI TẬP TRUNG
// (src/middlewares/errorHandler.js)
// =========================================================

// Bắt mọi route không khớp -> trả JSON 404
export function notFound(req, res) {
  res.status(404).json({ message: `Không tìm thấy ${req.method} ${req.originalUrl}` });
}

// Middleware lỗi bắt buộc có đúng 4 tham số (err, req, res, next).
// Express 5 tự động chuyển mọi lỗi của hàm async tới đây giúp server không bị sập.
// eslint-disable-next-line no-unused-vars
export function errorHandler(err, req, res, next) {
  // Lỗi khóa ngoại không tồn tại khi thêm/sửa (ví dụ categoryId = 99)
  if (err.code === "ER_NO_REFERENCED_ROW_2") {
    return res.status(400).json({
      message: "Dữ liệu tham chiếu không tồn tại (ví dụ: sai categoryId)",
    });
  }
  // Lỗi khóa ngoại đang được tham chiếu khi xóa (ví dụ xóa sản phẩm đã có trong đơn hàng)
  if (err.code === "ER_ROW_IS_REFERENCED_2") {
    return res.status(409).json({
      message: "Không xóa được vì dữ liệu đang được sử dụng (ví dụ: đã có đơn hàng)",
    });
  }
  // Lỗi trùng khóa duy nhất (UNIQUE)
  if (err.code === "ER_DUP_ENTRY") {
    return res.status(409).json({ message: "Dữ liệu bị trùng" });
  }

  // Các lỗi HttpError (400/404/409...) hoặc lỗi không lường trước (500)
  const status = err.status || 500;
  if (status === 500) console.error(err);
  res.status(status).json({
    message: status === 500 ? "Lỗi máy chủ, vui lòng thử lại sau" : err.message,
  });
}
