// =========================================================
// [LAB 6 - BƯỚC 3] MIDDLEWARE KIỂM TRA DỮ LIỆU ĐẦU VÀO BẰNG ZOD
// (src/middlewares/validate.js)
// =========================================================

// Kiểm tra dữ liệu đầu vào bằng schema zod.
// source: "body" | "query" | "params"
export const validate = (schema, source = "body") => (req, res, next) => {
  const result = schema.safeParse(req[source]);
  if (!result.success) {
    // Trả mã 400 kèm danh sách lỗi cụ thể từng trường (field + message)
    return res.status(400).json({
      message: "Dữ liệu không hợp lệ",
      errors: result.error.issues.map((i) => ({
        field: i.path.join("."),
        message: i.message,
      })),
    });
  }
  // Express 5: req.query là thuộc tính chỉ đọc, nên lưu dữ liệu đã chuẩn hóa vào req.valid
  req.valid = { ...req.valid, [source]: result.data };
  next();
};
