# Danh sách API

Mọi API trả về JSON. Khi lỗi, API trả `{ "error": "thông báo lỗi" }` kèm mã lỗi (400, 401, 404, 500).

**Muốn đổi API nào thì báo cả nhóm trước, rồi mới sửa file này.**

## Công khai (không cần đăng nhập)

| Phương thức | Đường dẫn | Gửi lên | Trả về | Người làm |
|---|---|---|---|---|
| POST | `/api/chat` | `{ message, sessionId }` | `{ reply, products: [{ id, name, price, image }] }` | Phần 4 |
| GET | `/api/products` | – | `[{ id, name, price, image, description, category }]` | Phần 4 |
| GET | `/api/settings` | – | `{ bot_name, greeting, hotline }` | Phần 4 |

- `message`: tối đa 500 ký tự.
- `sessionId`: chuỗi ngẫu nhiên khung chat tự tạo và lưu trong trình duyệt.

## Quản trị (Phần 5, phải đăng nhập trừ `login`)

| Phương thức | Đường dẫn | Gửi lên | Trả về |
|---|---|---|---|
| POST | `/api/admin/login` | `{ username, password }` | `{ ok: true }` |
| POST | `/api/admin/logout` | – | `{ ok: true }` |
| GET | `/api/admin/me` | – | `{ adminId }` hoặc lỗi 401 |
| GET | `/api/admin/faqs` | – | `[{ id, question, answer }]` |
| POST | `/api/admin/faqs` | `{ question, answer }` | `{ id }` |
| PUT | `/api/admin/faqs/:id` | `{ question, answer }` | `{ ok: true }` |
| DELETE | `/api/admin/faqs/:id` | – | `{ ok: true }` |
| GET | `/api/admin/products` | – | danh sách sản phẩm |
| POST | `/api/admin/products` | form-data: `name, price, description, category, image (file)` | `{ id }` |
| PUT | `/api/admin/products/:id` | như POST | `{ ok: true }` |
| DELETE | `/api/admin/products/:id` | – | `{ ok: true }` |
| GET | `/api/admin/conversations` | – | `[{ id, session_id, created_at, message_count }]` |
| GET | `/api/admin/conversations/:id` | – | `[{ sender, content, created_at }]` |
| GET | `/api/admin/settings` | – | `{ bot_name, greeting, hotline }` |
| PUT | `/api/admin/settings` | `{ bot_name, greeting, hotline }` | `{ ok: true }` |

## Gọi AI (Phần 1, dùng nội bộ, không phải API)

```js
const { askAI } = require('../services/aiService');
const reply = await askAI(question, context, history);
```
