// Kết nối MySQL dùng chung cho cả dự án.
// Cách dùng: const db = require('../config/db');
//            const [rows] = await db.query('SELECT * FROM faqs WHERE id = ?', [id]);
// Luôn dùng dấu ? để truyền giá trị (chống SQL Injection), KHÔNG cộng chuỗi.
const mysql = require('mysql2/promise');

const db = mysql.createPool({
  host: process.env.DB_HOST || 'localhost',
  port: Number(process.env.DB_PORT || 3306),
  user: process.env.DB_USER || 'root',
  password: process.env.DB_PASS || '',
  database: process.env.DB_NAME || 'web_chatbot',
  charset: 'utf8mb4',
  connectionLimit: 10,
});

module.exports = db;
