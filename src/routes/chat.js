// ===== PHẦN 4 – Backend chat =====
// POST /api/chat   gửi { message, sessionId }  ->  nhận { reply, products }
// Xem docs/API.md để biết chi tiết.
const express = require('express');
const db = require('../config/db');
const { askAI } = require('../services/aiService');

const router = express.Router();

router.post('/', async (req, res) => {
  const message = String(req.body.message || '').trim();
  const sessionId = String(req.body.sessionId || '').trim();

  if (!message || !sessionId) {
    return res.status(400).json({ error: 'Thiếu message hoặc sessionId' });
  }
  if (message.length > 500) {
    return res.status(400).json({ error: 'Tin nhắn tối đa 500 ký tự' });
  }

  // TODO (Phần 4):
  // 1. Tìm hoặc tạo dòng trong bảng conversations theo sessionId
  // 2. Lưu tin nhắn của khách vào bảng messages (sender = 'customer')
  // 3. Tìm FAQ và sản phẩm liên quan (gợi ý: MATCH ... AGAINST với FULLTEXT)
  // 4. Ghép thành chuỗi context, gọi askAI(message, context)
  // 5. Nếu askAI lỗi -> trả lời mời gọi hotline (lấy từ bot_settings)
  // 6. Lưu câu trả lời vào messages (sender = 'bot')
  // 7. Trả về { reply, products }

  // Tạm thời trả lời cố định để Phần 3 làm khung chat được ngay:
  res.json({
    reply: `Bot đang được xây dựng. Bạn vừa hỏi: "${message}"`,
    products: [],
  });
});

module.exports = router;
