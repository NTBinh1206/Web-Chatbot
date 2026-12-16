# Web Chatbot AI – Hỗ trợ khách hàng cho shop thời trang

Công nghệ: HTML/CSS/JS, Node.js + Express, MySQL (XAMPP), Ollama + Qwen.

## 1. Cài đặt lần đầu

Cần cài trước: [Node.js](https://nodejs.org) (bản LTS), XAMPP, Git, VS Code. Phần 1 cài thêm [Ollama](https://ollama.com).

1. Tải code về:
   ```
   git clone <link repo của nhóm>
   ```
2. Mở thư mục `web-chatbot` bằng VS Code (File → Open Folder), rồi mở Terminal trong VS Code (Terminal → New Terminal). Các lệnh dưới đây đều gõ trong Terminal này.
3. Cài thư viện:
   ```
   npm install
   ```
4. Tạo file cấu hình:
   ```
   copy .env.example .env
   ```
   Mở file `.env`, sửa mật khẩu MySQL nếu máy bạn có đặt.
5. Tạo cơ sở dữ liệu: bật **MySQL** trong XAMPP Control Panel. Mở http://localhost/phpmyadmin, vào tab **Import**, chọn file `database/schema.sql` rồi bấm **Import**.
6. Chạy web:
   ```
   npm start
   ```
   Mở http://localhost:3000 để xem trang chủ, http://localhost:3000/admin/login.html để vào trang admin (tài khoản mẫu: `admin` / `admin123`).

   Khi đang code, dùng `npm run dev` thay cho `npm start`: server sẽ tự khởi động lại mỗi khi bạn lưu file.

Phần 1 (AI): cài Ollama rồi tải mô hình bằng lệnh `ollama pull qwen2.5:7b`. Máy yếu thì dùng bản nhỏ hơn, ví dụ `qwen2.5:3b`, và sửa `OLLAMA_MODEL` trong `.env` cho khớp.

## 2. Cấu trúc thư mục và người phụ trách

```
web-chatbot/
├── database/schema.sql        Tạo bảng + dữ liệu mẫu ............ Phần 4
├── docs/API.md                Danh sách API (cả nhóm thống nhất)
├── src/
│   ├── server.js              Khởi động server (leader)
│   ├── config/db.js           Kết nối MySQL (leader)
│   ├── middleware/requireAdmin.js  Chặn chưa đăng nhập ...... Phần 5
│   ├── services/aiService.js  Gọi Ollama ........................ Phần 1
│   └── routes/
│       ├── chat.js            API chat ........................... Phần 4
│       ├── public.js          API sản phẩm, cài đặt ............. Phần 4
│       └── admin.js           API trang quản trị ................ Phần 5
├── public/
│   ├── index.html, css/, js/  Trang chủ .......................... Phần 2
│   ├── chat/                  Khung chat ......................... Phần 3
│   └── admin/                 Giao diện trang quản trị .......... Phần 5
└── uploads/                   Ảnh sản phẩm tải lên
```

Phần 6 (dữ liệu, kiểm thử, tài liệu) nhập dữ liệu qua trang admin và báo lỗi bằng tab **Issues** trên GitHub.

Tìm chữ `TODO` trong VS Code (Ctrl+Shift+F) để thấy những chỗ mỗi phần cần làm.

## 3. Quy tắc làm việc với Git

1. **Không code thẳng trên nhánh `main`.** Mỗi phần làm trên nhánh riêng:
   ```
   git checkout main
   git pull
   git checkout -b phan-5-admin
   ```
   Tên nhánh: `phan-1-ai`, `phan-2-trang-chu`, `phan-3-khung-chat`, `phan-4-backend`, `phan-5-admin`, `phan-6-du-lieu`.
2. Lưu và đẩy code lên:
   ```
   git add .
   git commit -m "Thêm chức năng sửa FAQ"
   git push -u origin phan-5-admin
   ```
3. Làm xong một chức năng thì vào GitHub tạo **Pull Request** vào `main`. Leader xem rồi gộp.
4. Trước khi bắt đầu làm mỗi ngày, lấy code mới nhất của cả nhóm:
   ```
   git checkout main
   git pull
   git checkout phan-5-admin
   git merge main
   ```

**Không đưa file `.env` và thư mục `node_modules` lên GitHub** (đã chặn sẵn trong `.gitignore`).

## 4. Quy ước code

- Truy vấn MySQL luôn dùng dấu `?`: `db.query('... WHERE id = ?', [id])`. Không cộng chuỗi.
- Hàm `async` trong route phải có `try/catch`, nếu không lỗi sẽ làm sập server.
- Hiện dữ liệu từ CSDL ra trang thì dùng `textContent`, không dùng `innerHTML` (chống XSS).
- Muốn đổi API thì báo nhóm trước và sửa `docs/API.md`.
