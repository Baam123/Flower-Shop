/* js/ui.js — Dùng cho trang chủ (index.html)
   LƯU Ý: Trước đây file này còn chứa cả một bộ điều hướng kiểu SPA
   (showPage/showCategory/showProduct...) và một hệ thống đăng nhập giả lập
   (_currentUser/doLogin/doRegister...) từ bản thiết kế cũ. Website hiện tại
   đã chuyển sang multi-page (mỗi chức năng 1 file .html riêng: danhmuc.html,
   sanpham.html, taikhoan.html...) nên các phần đó không còn được dùng và đã
   được loại bỏ để tránh nhầm lẫn/đụng độ với logic thật trong các trang đó. */

// ── Render card sản phẩm (dùng cho trang chủ) ─────────────────────

function productCardHTML(p, colClass = "col-6 col-md-3") {
  return `
  <div class="${colClass}">
    <div class="card product-card h-100" onclick="window.location.href='sanpham.html?id=${p.id}'">
      <img src="${p.img}" onerror="this.onerror=null;this.src='${p.imgFallback}'"
           class="card-img-top" alt="${p.name}">
      <div class="card-body d-flex flex-column align-items-center">
        <h5 class="card-title">${p.name}</h5>
        ${p.oldPrice ? `<del class="text-muted" style="font-size:.82rem;">${formatPrice(p.oldPrice)}</del>` : ""}
        <p class="price">${formatPrice(p.price)}</p>
        <button class="btn-order mt-auto"
                onclick="event.stopPropagation(); cartAdd(${p.id})">
          Đặt hàng
        </button>
      </div>
    </div>
  </div>`;
}

function renderHomeProducts() {
  const hot = PRODUCTS.filter(p => p.hot);
  // "Mới": ưu tiên sản phẩm không thuộc nhóm HOT, sắp theo id giảm dần
  // (id lớn hơn = được thêm vào sau = mới hơn). Nếu muốn chính xác tuyệt đối,
  // nên thêm field `createdAt` riêng cho từng sản phẩm trong data.js.
  const newP = PRODUCTS.filter(p => !p.hot).sort((a, b) => b.id - a.id);
  const designP = PRODUCTS.filter(p => p.custom === true);

  if (document.getElementById("home-hot-grid")) {
    document.getElementById("home-hot-grid").innerHTML = hot.map(p => productCardHTML(p)).join("");
  }

  if (document.getElementById("home-new-grid")) {
    document.getElementById("home-new-grid").innerHTML = newP.slice(0, 4).map(p => productCardHTML(p)).join("");
  }

  // Đổ vào grid thiết kế riêng
  if (document.getElementById("home-design-grid")) {
    document.getElementById("home-design-grid").innerHTML = designP.map(p => productCardHTML(p)).join("");
  }
}

// ── Tiện ích ─────────────────────────────────────────────────────

function scrollToProducts() {
  document.getElementById("home-products").scrollIntoView({ behavior: "smooth" });
}

// ── Khởi tạo ─────────────────────────────────────────────────────

document.addEventListener("DOMContentLoaded", () => {
  cartUpdateBadge();
  if (document.getElementById("home-hot-grid")) renderHomeProducts();
});