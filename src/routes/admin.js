// ===== PHẦN 5 – API trang quản trị =====
// Mọi API dưới đây (trừ login) phải có requireAdmin.
const express = require('express');
const bcrypt = require('bcryptjs');
const db = require('../config/db');
const requireAdmin = require('../middleware/requireAdmin');

const router = express.Router();

// ---------- Đăng nhập / đăng xuất ----------
router.post('/login', async (req, res) => {
  const { username, password } = req.body;
  if (!username || !password) {
    return res.status(400).json({ error: 'Nhập tên đăng nhập và mật khẩu' });
  }
  try {
    const [rows] = await db.query('SELECT id, password_hash FROM admins WHERE username = ?', [username]);
    const admin = rows[0];
    if (!admin || !(await bcrypt.compare(password, admin.password_hash))) {
      return res.status(401).json({ error: 'Sai tên đăng nhập hoặc mật khẩu' });
    }
    req.session.adminId = admin.id;
    res.json({ ok: true });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Lỗi máy chủ' });
  }
});

router.post('/logout', (req, res) => {
  req.session.destroy(() => res.json({ ok: true }));
});

// Kiểm tra đã đăng nhập chưa (trang admin gọi khi mở)
router.get('/me', requireAdmin, (req, res) => {
  res.json({ adminId: req.session.adminId });
});

// ---------- Quản lý FAQ ----------
// TODO (Phần 5): làm phần này trước, rồi copy cách làm sang sản phẩm.
// Lưu ý: mọi hàm async phải có try/catch, nếu không lỗi MySQL sẽ làm sập server.
router.get('/faqs', requireAdmin, async (req, res) => {
  try {
    const [rows] = await db.query('SELECT * FROM faqs ORDER BY id DESC');
    res.json(rows);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Không đọc được FAQ' });
  }
});
// router.post('/faqs', requireAdmin, ...)        thêm FAQ
// router.put('/faqs/:id', requireAdmin, ...)     sửa FAQ
// router.delete('/faqs/:id', requireAdmin, ...)  xóa FAQ

// ---------- Quản lý sản phẩm ----------
// TODO (Phần 5): GET / POST / PUT / DELETE /products, tải ảnh bằng multer vào thư mục uploads/

// ---------- Lịch sử chat ----------
// TODO (Phần 5): GET /conversations, GET /conversations/:id

// ---------- Cài đặt bot ----------
// TODO (Phần 5): GET /settings, PUT /settings

module.exports = router;
