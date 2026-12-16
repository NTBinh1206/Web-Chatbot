// Chặn người chưa đăng nhập khỏi các API admin (Phần 5).
// Gắn vào route: router.get('/faqs', requireAdmin, async (req, res) => { ... })
module.exports = function requireAdmin(req, res, next) {
  if (req.session && req.session.adminId) return next();
  return res.status(401).json({ error: 'Bạn cần đăng nhập' });
};
