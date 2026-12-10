// =========================================================
// [LAB 6 - BƯỚC 1] LỚP LỖI CÓ KÈM MÃ HTTP (src/utils/HttpError.js)
// =========================================================

// Lỗi có kèm mã HTTP (400, 404, 409...), ném ra ở model/controller,
// middleware errorHandler sẽ tự bắt và trả JSON chuẩn về cho client
export class HttpError extends Error {
  constructor(status, message) {
    super(message);
    this.status = status;
  }
}
