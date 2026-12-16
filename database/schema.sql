-- Cơ sở dữ liệu cho Web Chatbot AI
-- Cách chạy: mở phpMyAdmin (http://localhost/phpmyadmin) -> tab "Import" -> chọn file này -> "Import".
-- Chạy lại file này sẽ XÓA dữ liệu cũ và tạo lại từ đầu.

SET NAMES utf8mb4;

DROP DATABASE IF EXISTS web_chatbot;
CREATE DATABASE web_chatbot CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
USE web_chatbot;

-- Tài khoản quản trị (Phần 5)
CREATE TABLE admins (
  id INT AUTO_INCREMENT PRIMARY KEY,
  username VARCHAR(50) NOT NULL UNIQUE,
  password_hash VARCHAR(255) NOT NULL,
  created_at DATETIME DEFAULT CURRENT_TIMESTAMP
);

-- Câu hỏi thường gặp, dữ liệu cho bot (Phần 5 quản lý, Phần 6 nhập)
CREATE TABLE faqs (
  id INT AUTO_INCREMENT PRIMARY KEY,
  question VARCHAR(255) NOT NULL,
  answer TEXT NOT NULL,
  created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
  FULLTEXT KEY ft_faq (question, answer)
);

-- Sản phẩm (Phần 5 quản lý, Phần 2 hiển thị, Phần 4 dùng để gợi ý)
CREATE TABLE products (
  id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(150) NOT NULL,
  price INT NOT NULL,
  image VARCHAR(255),
  description TEXT,
  category VARCHAR(50),
  created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
  FULLTEXT KEY ft_product (name, description, category)
);

-- Mỗi cuộc chat của một khách (Phần 4)
CREATE TABLE conversations (
  id INT AUTO_INCREMENT PRIMARY KEY,
  session_id VARCHAR(64) NOT NULL UNIQUE,
  created_at DATETIME DEFAULT CURRENT_TIMESTAMP
);

-- Tin nhắn trong cuộc chat (Phần 4 ghi, Phần 5 xem)
CREATE TABLE messages (
  id INT AUTO_INCREMENT PRIMARY KEY,
  conversation_id INT NOT NULL,
  sender ENUM('customer', 'bot') NOT NULL,
  content TEXT NOT NULL,
  created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (conversation_id) REFERENCES conversations(id) ON DELETE CASCADE
);

-- Cài đặt bot, chỉ có 1 dòng (Phần 5)
CREATE TABLE bot_settings (
  id INT PRIMARY KEY DEFAULT 1,
  bot_name VARCHAR(50) NOT NULL,
  greeting VARCHAR(255) NOT NULL,
  hotline VARCHAR(50) NOT NULL
);

-- ===== Dữ liệu mẫu để chạy thử =====

-- Tài khoản admin mẫu: admin / admin123 (nhớ đổi khi demo)
INSERT INTO admins (username, password_hash) VALUES
('admin', '$2a$10$a4JaJclSQRG/CP5UovKOtO58wtAp3r4lMLuqeZvX3oFOLSZlvlQhW');

INSERT INTO bot_settings (id, bot_name, greeting, hotline) VALUES
(1, 'Trợ lý Shop', 'Xin chào! Mình có thể giúp gì cho bạn?', '0900 000 000');

INSERT INTO faqs (question, answer) VALUES
('Chính sách đổi trả như thế nào?', 'Shop hỗ trợ đổi hàng trong 7 ngày nếu sản phẩm còn tem mác và chưa qua sử dụng.'),
('Phí giao hàng bao nhiêu?', 'Phí giao hàng 30.000đ. Miễn phí cho đơn từ 500.000đ.'),
('Shop mở cửa mấy giờ?', 'Shop mở cửa từ 8:00 đến 22:00 tất cả các ngày trong tuần.');

INSERT INTO products (name, price, image, description, category) VALUES
('Áo thun basic trắng', 199000, '', 'Áo thun cotton, form rộng, dễ phối đồ.', 'Áo'),
('Quần jean ống suông', 450000, '', 'Quần jean xanh nhạt, ống suông.', 'Quần');
