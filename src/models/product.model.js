// =========================================================
// [LAB 6 - BƯỚC 2] MODEL SẢN PHẨM TRÊN MYSQL (src/models/product.model.js)
// Model là nơi duy nhất viết câu SQL; mọi giá trị người dùng đều đi qua dấu ? để chống SQL Injection
// =========================================================
import pool from "../config/db.js";

// Đổi tên cột sang camelCase (image_url -> image, category_id -> categoryId) để front-end dùng thẳng
const SELECT_PRODUCT = `
  SELECT p.id, p.name, p.price, p.image_url AS image, p.description, p.stock,
         p.category_id AS categoryId, c.name AS category
  FROM products p
  JOIN categories c ON c.id = p.category_id`;

// Bảng ánh xạ thứ tự sắp xếp hợp lệ (đã được Zod kiểm soát, an toàn khi nối chuỗi ORDER BY)
const ORDER_BY = {
  newest: "p.id DESC",
  price_asc: "p.price ASC",
  price_desc: "p.price DESC",
};

// 1. Lấy danh sách sản phẩm có tìm kiếm, lọc theo categoryId, sắp xếp và phân trang
export async function findAll({ keyword, categoryId, sort = "newest", page = 1, limit = 12 }) {
  const where = [];
  const params = [];

  if (keyword) {
    where.push("p.name LIKE ?");
    params.push(`%${keyword}%`);
  }
  if (categoryId) {
    where.push("p.category_id = ?");
    params.push(categoryId);
  }

  const whereSql = where.length ? `WHERE ${where.join(" AND ")}` : "";
  const offset = (page - 1) * limit;

  // Dấu ? là tham số: mysql2 tự escape giá trị, chống SQL Injection
  const [items] = await pool.query(
    `${SELECT_PRODUCT} ${whereSql} ORDER BY ${ORDER_BY[sort]} LIMIT ? OFFSET ?`,
    [...params, limit, offset]
  );

  // Đếm tổng số dòng khớp điều kiện để tính tổng số trang (totalPages)
  const [[{ total }]] = await pool.query(
    `SELECT COUNT(*) AS total FROM products p ${whereSql}`,
    params
  );

  return { items, total, page, totalPages: Math.max(1, Math.ceil(total / limit)) };
}

// 2. Lấy chi tiết 1 sản phẩm theo id
export async function findById(id) {
  const [rows] = await pool.query(`${SELECT_PRODUCT} WHERE p.id = ?`, [id]);
  return rows[0];
}

// 3. Thêm sản phẩm mới vào bảng products và trả lại bản ghi vừa tạo
export async function create(data) {
  const [result] = await pool.query(
    `INSERT INTO products (name, price, image_url, description, stock, category_id)
     VALUES (?, ?, ?, ?, ?, ?)`,
    [data.name, data.price, data.image, data.description, data.stock, data.categoryId]
  );
  return findById(result.insertId);
}

// 4. Cập nhật sản phẩm theo id; trả về undefined nếu không có dòng nào bị ảnh hưởng
export async function update(id, data) {
  const [result] = await pool.query(
    `UPDATE products
     SET name = ?, price = ?, image_url = ?, description = ?, stock = ?, category_id = ?
     WHERE id = ?`,
    [data.name, data.price, data.image, data.description, data.stock, data.categoryId, id]
  );
  if (result.affectedRows === 0) return undefined;
  return findById(id);
}

// 5. Xóa sản phẩm theo id; trả về true nếu xóa thành công, false nếu không tìm thấy
export async function remove(id) {
  const [result] = await pool.query("DELETE FROM products WHERE id = ?", [id]);
  return result.affectedRows > 0;
}
