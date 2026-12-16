// ===== API công khai cho trang chủ (Phần 2) và khung chat (Phần 3) =====
// GET /api/products   danh sách sản phẩm
// GET /api/settings   tên bot, lời chào, hotline
const express = require('express');
const db = require('../config/db');

const router = express.Router();

router.get('/products', async (req, res) => {
  try {
    const [rows] = await db.query(
      'SELECT id, name, price, image, description, category FROM products ORDER BY id DESC'
    );
    res.json(rows);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Không đọc được sản phẩm' });
  }
});

router.get('/settings', async (req, res) => {
  try {
    const [rows] = await db.query('SELECT bot_name, greeting, hotline FROM bot_settings WHERE id = 1');
    res.json(rows[0] || {});
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Không đọc được cài đặt' });
  }
});

module.exports = router;
