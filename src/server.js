// Điểm khởi động của máy chủ. Chạy: npm start  ->  mở http://localhost:3000
require('dotenv').config();
const path = require('path');
const express = require('express');
const session = require('express-session');

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(
  session({
    secret: process.env.SESSION_SECRET || 'doi-chuoi-nay-di',
    resave: false,
    saveUninitialized: false,
    cookie: { httpOnly: true, maxAge: 8 * 60 * 60 * 1000 }, // 8 giờ
  })
);

// File tĩnh: giao diện (public/) và ảnh sản phẩm tải lên (uploads/)
app.use(express.static(path.join(__dirname, '..', 'public')));
app.use('/uploads', express.static(path.join(__dirname, '..', 'uploads')));

// API
app.use('/api/chat', require('./routes/chat'));     // Phần 4
app.use('/api', require('./routes/public'));        // Phần 2, 3
app.use('/api/admin', require('./routes/admin'));   // Phần 5

// Đường dẫn API không tồn tại
app.use('/api', (req, res) => res.status(404).json({ error: 'Không tìm thấy API' }));

// Bắt lỗi chung để server không bị sập
app.use((err, req, res, next) => {
  console.error(err);
  res.status(500).json({ error: 'Lỗi máy chủ' });
});

app.listen(PORT, () => {
  console.log(`Server đang chạy: http://localhost:${PORT}`);
  console.log(`Trang admin:      http://localhost:${PORT}/admin/login.html`);
});
