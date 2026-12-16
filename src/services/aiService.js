// ===== PHẦN 1 – AI =====
// Mọi chỗ gọi AI đều đi qua file này. Muốn đổi sang AI khác thì chỉ sửa file này.
//
// Hàm askAI(question, context, history):
//   - question: câu hỏi của khách
//   - context:  chuỗi chứa các FAQ và sản phẩm liên quan (Phần 4 tìm rồi truyền vào)
//   - history:  mảng tin nhắn trước đó [{ role: 'user' | 'assistant', content }]
//   - trả về:   chuỗi câu trả lời của bot
//
// TODO (Phần 1):
//   - Viết lại SYSTEM_PROMPT cho hay hơn
//   - Thử với nhiều câu hỏi, chỉnh để bot trả lời ngắn gọn, đúng dữ liệu shop
//   - (Nâng cao) bật stream để chữ hiện dần

const OLLAMA_URL = process.env.OLLAMA_URL || 'http://localhost:11434';
const OLLAMA_MODEL = process.env.OLLAMA_MODEL || 'qwen2.5:7b';

const SYSTEM_PROMPT = `Bạn là trợ lý chăm sóc khách hàng của một shop thời trang.
Chỉ trả lời dựa trên THÔNG TIN SHOP bên dưới. Trả lời ngắn gọn, thân thiện, bằng tiếng Việt.
Nếu thông tin không có câu trả lời, hãy nói bạn chưa có thông tin và mời khách gọi hotline.`;

async function askAI(question, context = '', history = []) {
  const messages = [
    { role: 'system', content: `${SYSTEM_PROMPT}\n\nTHÔNG TIN SHOP:\n${context || '(trống)'}` },
    ...history,
    { role: 'user', content: question },
  ];

  const res = await fetch(`${OLLAMA_URL}/api/chat`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ model: OLLAMA_MODEL, messages, stream: false }),
  });
  if (!res.ok) throw new Error(`Ollama trả lỗi ${res.status}`);
  const data = await res.json();
  return data.message.content;
}

module.exports = { askAI };
