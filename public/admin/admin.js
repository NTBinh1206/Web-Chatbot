// ===== PHẦN 5 – Logic trang quản trị =====

// Chưa đăng nhập thì quay về trang đăng nhập
fetch('/api/admin/me').then((res) => {
  if (!res.ok) location.href = '/admin/login.html';
});

// Chuyển mục theo menu (#faqs, #products, ...)
function showSection() {
  const id = location.hash.slice(1) || 'faqs';
  document.querySelectorAll('.content section').forEach((s) => s.classList.toggle('active', s.id === id));
  document.querySelectorAll('.sidebar a').forEach((a) => a.classList.toggle('active', a.hash === '#' + id));
}
window.addEventListener('hashchange', showSection);
showSection();

document.getElementById('logout-btn').onclick = async () => {
  await fetch('/api/admin/logout', { method: 'POST' });
  location.href = '/admin/login.html';
};

// ---------- FAQ ----------
async function loadFaqs() {
  const tbody = document.getElementById('faq-rows');
  const res = await fetch('/api/admin/faqs');
  if (!res.ok) return;
  const faqs = await res.json();
  tbody.innerHTML = '';
  faqs.forEach((f) => {
    const tr = document.createElement('tr');
    [f.id, f.question, f.answer].forEach((value) => {
      const td = document.createElement('td');
      td.textContent = value; // textContent để chống XSS
      tr.appendChild(td);
    });
    tbody.appendChild(tr);
  });
}
loadFaqs();

// TODO (Phần 5): thêm/sửa/xóa FAQ, rồi làm tiếp sản phẩm, lịch sử chat, cài đặt
