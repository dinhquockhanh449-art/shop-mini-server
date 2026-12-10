// =========================================================
// [LAB 6 - BƯỚC 4 + BTVN] MODEL ĐƠN HÀNG VỚI TRANSACTION MYSQL
// (src/models/order.model.js)
// =========================================================
import pool from "../config/db.js";
import { HttpError } from "../utils/HttpError.js";

// 1. Tạo đơn hàng trong một TRANSACTION: hoặc tất cả thành công, hoặc rollback toàn bộ
export async function create({ customerName, phone, address, items, userId = null }) {
  const conn = await pool.getConnection();
  try {
    await conn.beginTransaction();

    let total = 0;
    const lines = [];
    for (const { productId, quantity } of items) {
      // FOR UPDATE: khóa dòng sản phẩm cho tới khi commit, tránh hai người mua cùng lúc vượt tồn kho
      const [rows] = await conn.query(
        "SELECT id, name, price, stock FROM products WHERE id = ? FOR UPDATE",
        [productId]
      );
      const product = rows[0];
      if (!product) {
        throw new HttpError(400, `Sản phẩm #${productId} không tồn tại`);
      }
      if (product.stock < quantity) {
        throw new HttpError(409, `"${product.name}" chỉ còn ${product.stock} sản phẩm`);
      }
      // Luôn tính tổng tiền dựa trên giá thật trong CSDL, không tin giá client gửi lên
      total += product.price * quantity;
      lines.push({ ...product, quantity });
    }

    // Lưu thông tin đơn hàng vào bảng orders
    const [result] = await conn.query(
      `INSERT INTO orders (user_id, customer_name, phone, address, total)
       VALUES (?, ?, ?, ?, ?)`,
      [userId, customerName, phone, address, total]
    );
    const orderId = result.insertId;

    // Lưu từng dòng chi tiết đơn hàng và trừ tồn kho tương ứng
    for (const line of lines) {
      await conn.query(
        "INSERT INTO order_items (order_id, product_id, quantity, unit_price) VALUES (?, ?, ?, ?)",
        [orderId, line.id, line.quantity, line.price]
      );
      await conn.query("UPDATE products SET stock = stock - ? WHERE id = ?", [
        line.quantity,
        line.id,
      ]);
    }

    await conn.commit();
    return findById(orderId);
  } catch (err) {
    // Có bất kỳ lỗi nào -> hoàn tác mọi thay đổi trong transaction
    await conn.rollback();
    throw err;
  } finally {
    // Luôn trả kết nối về pool để tránh rò rỉ kết nối
    conn.release();
  }
}

// 2. Lấy chi tiết 1 đơn hàng kèm danh sách sản phẩm trong đơn
export async function findById(id) {
  const [orders] = await pool.query(
    `SELECT id, user_id AS userId, customer_name AS customerName, phone, address,
            total, status, created_at AS createdAt
     FROM orders WHERE id = ?`,
    [id]
  );
  const order = orders[0];
  if (!order) return undefined;

  const [items] = await pool.query(
    `SELECT oi.product_id AS productId, p.name, oi.quantity, oi.unit_price AS unitPrice
     FROM order_items oi JOIN products p ON p.id = oi.product_id
     WHERE oi.order_id = ?`,
    [id]
  );
  return { ...order, items };
}

// 3. [BTVN Lab 6 - Bài 1] Lấy danh sách đơn hàng (có thể lọc theo status)
export async function findAll({ status } = {}) {
  const whereSql = status ? "WHERE status = ?" : "";
  const params = status ? [status] : [];
  const [rows] = await pool.query(
    `SELECT id, user_id AS userId, customer_name AS customerName, phone, address,
            total, status, created_at AS createdAt
     FROM orders ${whereSql}
     ORDER BY created_at DESC, id DESC`,
    params
  );
  return rows;
}

// 4. [BTVN Lab 6 - Bài 2 & 3] Đổi trạng thái đơn hàng trong TRANSACTION:
// Nếu chuyển sang "cancelled" thì tự động cộng hoàn lại tồn kho cho từng sản phẩm trong đơn
export async function updateStatus(id, newStatus) {
  const conn = await pool.getConnection();
  try {
    await conn.beginTransaction();

    // Khóa dòng đơn hàng hiện tại để kiểm tra trạng thái cũ an toàn
    const [orders] = await conn.query(
      "SELECT id, status FROM orders WHERE id = ? FOR UPDATE",
      [id]
    );
    const order = orders[0];
    if (!order) {
      throw new HttpError(404, "Không tìm thấy đơn hàng");
    }

    // Nếu đơn đã bị hủy từ trước -> chặn đổi ngược để tránh sai lệch tồn kho
    if (order.status === "cancelled" && newStatus !== "cancelled") {
      throw new HttpError(400, "Đơn hàng đã hủy không thể đổi sang trạng thái khác");
    }

    // Nếu chuyển từ trạng thái khác sang "cancelled" -> cộng lại tồn kho cho từng sản phẩm
    if (order.status !== "cancelled" && newStatus === "cancelled") {
      const [items] = await conn.query(
        "SELECT product_id AS productId, quantity FROM order_items WHERE order_id = ?",
        [id]
      );
      for (const item of items) {
        await conn.query("UPDATE products SET stock = stock + ? WHERE id = ?", [
          item.quantity,
          item.productId,
        ]);
      }
    }

    // Cập nhật trạng thái mới của đơn hàng
    await conn.query("UPDATE orders SET status = ? WHERE id = ?", [newStatus, id]);

    await conn.commit();
    return findById(id);
  } catch (err) {
    await conn.rollback();
    throw err;
  } finally {
    conn.release();
  }
}
