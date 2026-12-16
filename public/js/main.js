// ===== PHẦN 2 – Trang chủ: lấy sản phẩm từ API và hiện ra =====
async function loadProducts() {
  const list = document.getElementById('product-list');
  try {
    const res = await fetch('/api/products');
    if (!res.ok) throw new Error();
    const products = await res.json();
    if (products.length === 0) {
      list.textContent = 'Chưa có sản phẩm.';
      return;
    }
    list.innerHTML = '';
    products.forEach((p) => {
      const card = document.createElement('div');
      card.className = 'product-card';
      // Dùng textContent thay cho innerHTML với dữ liệu từ CSDL để chống XSS
      const img = document.createElement('img');
      if (p.image) {
        img.src = p.image;
        img.alt = p.name;
      }
      const name = document.createElement('h3');
      name.textContent = p.name;
      const price = document.createElement('p');
      price.className = 'price';
      price.textContent = Number(p.price).toLocaleString('vi-VN') + 'đ';
      card.append(img, name, price);
      list.appendChild(card);
    });
  } catch {
    list.textContent = 'Không tải được sản phẩm.';
  }
}

loadProducts();
