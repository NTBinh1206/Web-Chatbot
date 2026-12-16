// ===== PHẦN 3 – Khung chat =====
// File này tự tạo nút chat + cửa sổ chat, chỉ cần nhúng vào trang:
//   <link rel="stylesheet" href="/chat/chat-widget.css">
//   <script src="/chat/chat-widget.js"></script>
//
// TODO (Phần 3):
//   - Hiệu ứng "đang trả lời..." khi chờ bot
//   - Giữ lịch sử chat khi tải lại trang (localStorage), nút "Cuộc chat mới"
//   - Hiện sản phẩm gợi ý (data.products) dạng thẻ có ảnh, tên, giá
//   - Lấy tên bot và lời chào từ GET /api/settings
(function () {
  // Mỗi trình duyệt có 1 sessionId riêng để server biết tin nhắn thuộc cuộc chat nào
  let sessionId = localStorage.getItem('cw-session');
  if (!sessionId) {
    sessionId = Date.now().toString(36) + Math.random().toString(36).slice(2);
    localStorage.setItem('cw-session', sessionId);
  }

  const QUICK_QUESTIONS = ['Bảng size', 'Chính sách đổi trả', 'Phí giao hàng', 'Giờ mở cửa'];

  // Tạo giao diện
  const button = document.createElement('button');
  button.className = 'cw-button';
  button.textContent = '💬';

  const box = document.createElement('div');
  box.className = 'cw-box';
  box.innerHTML = `
    <div class="cw-header"><span>Trợ lý Shop</span><button type="button" class="cw-close">×</button></div>
    <div class="cw-messages"></div>
    <div class="cw-quick"></div>
    <form class="cw-form">
      <input type="text" maxlength="500" placeholder="Nhập câu hỏi..." required>
      <button type="submit">Gửi</button>
    </form>`;

  document.body.append(button, box);

  const messagesEl = box.querySelector('.cw-messages');
  const quickEl = box.querySelector('.cw-quick');
  const form = box.querySelector('.cw-form');
  const input = form.querySelector('input');

  function addMessage(text, sender) {
    const div = document.createElement('div');
    div.className = 'cw-msg ' + sender;
    div.textContent = text; // textContent để chống XSS
    messagesEl.appendChild(div);
    messagesEl.scrollTop = messagesEl.scrollHeight;
  }

  async function send(text) {
    addMessage(text, 'customer');
    try {
      const res = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ message: text, sessionId }),
      });
      const data = await res.json();
      addMessage(data.reply || data.error || 'Có lỗi xảy ra', 'bot');
    } catch {
      addMessage('Không kết nối được máy chủ.', 'bot');
    }
  }

  QUICK_QUESTIONS.forEach((q) => {
    const b = document.createElement('button');
    b.type = 'button';
    b.textContent = q;
    b.onclick = () => send(q);
    quickEl.appendChild(b);
  });

  button.onclick = () => {
    box.classList.toggle('open');
    if (box.classList.contains('open') && messagesEl.children.length === 0) {
      addMessage('Xin chào! Mình có thể giúp gì cho bạn?', 'bot');
    }
  };
  box.querySelector('.cw-close').onclick = () => box.classList.remove('open');

  form.onsubmit = (e) => {
    e.preventDefault();
    const text = input.value.trim();
    if (!text) return;
    input.value = '';
    send(text);
  };
})();
