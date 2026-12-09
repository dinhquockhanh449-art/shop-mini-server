-- =========================================================
-- [LAB 5 - BƯỚC 1] THIẾT KẾ CƠ SỞ DỮ LIỆU SHOPMINI (MySQL 8)
-- Gồm 5 bảng: categories, products, users, orders, order_items
-- =========================================================

DROP DATABASE IF EXISTS shopmini;
CREATE DATABASE shopmini CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
USE shopmini;

-- 1. Bảng danh mục sản phẩm
CREATE TABLE categories (
  id   INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(100) NOT NULL UNIQUE
);

-- 2. Bảng sản phẩm (khóa ngoại category_id tham chiếu categories.id)
CREATE TABLE products (
  id          INT AUTO_INCREMENT PRIMARY KEY,
  name        VARCHAR(200) NOT NULL,
  price       INT UNSIGNED NOT NULL,            -- VNĐ, không có phần lẻ
  image_url   VARCHAR(500),
  description TEXT,
  stock       INT UNSIGNED NOT NULL DEFAULT 0,
  category_id INT NOT NULL,
  created_at  DATETIME DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (category_id) REFERENCES categories(id)
);

-- 3. Bảng người dùng (khách hàng và quản trị viên)
CREATE TABLE users (
  id            INT AUTO_INCREMENT PRIMARY KEY,
  full_name     VARCHAR(100) NOT NULL,
  email         VARCHAR(150) NOT NULL UNIQUE,
  password_hash VARCHAR(255) NOT NULL,           -- chỉ lưu mật khẩu đã băm (buổi 8)
  role          ENUM('customer', 'admin') NOT NULL DEFAULT 'customer',
  created_at    DATETIME DEFAULT CURRENT_TIMESTAMP
);

-- 4. Bảng đơn hàng (user_id có thể NULL nếu khách đặt không cần đăng nhập)
CREATE TABLE orders (
  id            INT AUTO_INCREMENT PRIMARY KEY,
  user_id       INT NULL,
  customer_name VARCHAR(100) NOT NULL,
  phone         VARCHAR(20) NOT NULL,
  address       VARCHAR(255) NOT NULL,
  total         INT UNSIGNED NOT NULL,
  status        ENUM('pending', 'confirmed', 'shipping', 'done', 'cancelled') NOT NULL DEFAULT 'pending',
  created_at    DATETIME DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (user_id) REFERENCES users(id)
);

-- 5. Bảng chi tiết đơn hàng (xóa đơn hàng tự xóa chi tiết nhờ ON DELETE CASCADE)
CREATE TABLE order_items (
  id         INT AUTO_INCREMENT PRIMARY KEY,
  order_id   INT NOT NULL,
  product_id INT NOT NULL,
  quantity   INT UNSIGNED NOT NULL,
  unit_price INT UNSIGNED NOT NULL,              -- giá tại thời điểm mua
  FOREIGN KEY (order_id) REFERENCES orders(id) ON DELETE CASCADE,
  FOREIGN KEY (product_id) REFERENCES products(id)
);
