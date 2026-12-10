// =========================================================
// [LAB 6 - BƯỚC 2] MODEL DANH MỤC TRÊN MYSQL (src/models/category.model.js)
// =========================================================
import pool from "../config/db.js";

// Lấy toàn bộ danh mục từ bảng categories, sắp xếp theo tên A-Z
export async function findAll() {
  const [rows] = await pool.query("SELECT id, name FROM categories ORDER BY name");
  return rows;
}
