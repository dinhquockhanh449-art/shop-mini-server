// =========================================================
// [LAB 6 - BƯỚC 1] CẤU HÌNH CONNECTION POOL MYSQL (src/config/db.js)
// =========================================================
import mysql from "mysql2/promise";

// Pool: giữ sẵn một nhóm kết nối (tối đa 10 kết nối) để dùng lại cho nhiều request
const pool = mysql.createPool({
  host: process.env.DB_HOST,
  port: Number(process.env.DB_PORT || 3306),
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  database: process.env.DB_NAME,
  waitForConnections: true,
  connectionLimit: 10,
});

export default pool;
