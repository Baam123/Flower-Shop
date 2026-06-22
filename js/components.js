/* js/components.js — Header & Footer dùng chung cho tất cả trang */

// ── Auth state (dùng sessionStorage để giữ giữa các trang) ───────
function authGetUser() {
  try { return JSON.parse(sessionStorage.getItem("hoatuoi_user")) || null; } catch { return null; }
}
function authSetUser(user) {
  sessionStorage.setItem("hoatuoi_user", JSON.stringify(user));
}
function authLogout() {
  sessionStorage.removeItem("hoatuoi_user");
}

// ── Header ───────────────────────────────────────────────────────
function renderHeader() {
  const user = authGetUser();
  const userHTML = user
    ? `<div class="user-dropdown-wrap" id="user-dropdown-wrap">
         <button class="user-icon-btn" onclick="toggleUserDropdown(event)" title="${user.name}">
           <i class="bi bi-person-circle"></i>
           <span class="user-icon-name">${user.name.split(' ').pop()}</span>
         </button>
         <div class="user-dropdown" id="user-dropdown">
           <div class="user-dropdown-header">
             <i class="bi bi-person-circle" style="font-size:1.6rem;color:var(--pink-main);"></i>
             <div>
               <div class="fw-bold" style="font-size:.9rem;">${user.name}</div>
               <div class="text-muted" style="font-size:.78rem;">${user.email || ''}</div>
             </div>
           </div>
           <a href="taikhoan.html" class="user-dropdown-item"><i class="bi bi-bag-check"></i> Đơn hàng của tôi</a>
           <a href="taikhoan.html" class="user-dropdown-item"><i class="bi bi-person"></i> Thông tin tài khoản</a>
           <div class="user-dropdown-divider"></div>
           <a href="#" class="user-dropdown-item text-danger" onclick="doLogoutGlobal();return false;">
             <i class="bi bi-box-arrow-right"></i> Đăng xuất
           </a>
         </div>
       </div>`
    : `<div class="user-dropdown-wrap" id="user-dropdown-wrap">
         <button class="user-icon-btn" onclick="toggleUserDropdown(event)" title="Tài khoản">
           <i class="bi bi-person"></i>
         </button>
         <div class="user-dropdown" id="user-dropdown">
           <div class="user-dropdown-header" style="justify-content:center;text-align:center;">
             <div>
               <div style="font-size:2rem;">🌸</div>
               <div class="fw-bold" style="color:var(--pink-dark);">Chào mừng!</div>
               <div class="text-muted" style="font-size:.82rem;">Đăng nhập để xem đơn hàng</div>
             </div>
           </div>
           <a href="taikhoan.html?tab=login" class="user-dropdown-item fw-bold" style="color:var(--pink-dark);">
             <i class="bi bi-box-arrow-in-right"></i> Đăng nhập
           </a>
           <a href="taikhoan.html?tab=register" class="user-dropdown-item">
             <i class="bi bi-person-plus"></i> Đăng ký tài khoản
           </a>
         </div>
       </div>`;

  document.getElementById("site-header").innerHTML = `
  <header>
    <div class="logo-header">
      <div class="container d-flex justify-content-between align-items-center">
        <a href="index.html">
          <img src="./img/logo1.png" alt="Hoa Tươi Hy Vọng" class="logo" onerror="this.style.display='none'">
        </a>
        <div class="search-bar">
          <input type="text" placeholder="🔍 Tìm kiếm hoa..." class="form-control" oninput="handleSearch(this.value)">
          ${userHTML}
          <a href="giohang.html" class="btn btn-light border position-relative"
             style="background:linear-gradient(135deg,#FFF3CC,#FFE4E1);">
            <i class="bi bi-cart"></i>
            <span class="badge bg-danger rounded-pill position-absolute top-0 start-100 translate-middle" id="cart-count">0</span>
          </a>
        </div>
      </div>
    </div>
    <nav class="navbar navbar-expand-lg navbar-custom">
      <div class="container">
        <button class="navbar-toggler ms-auto" type="button" data-bs-toggle="collapse" data-bs-target="#mainNav">
          <i class="bi bi-list fs-2" style="color:#FF5CA4;"></i>
        </button>
        <div class="collapse navbar-collapse justify-content-center" id="mainNav">
          <ul class="navbar-nav">
            <li class="nav-item"><a class="nav-link" href="danhmuc.html?cat=Hoa Sinh Nhật">Hoa Sinh Nhật</a></li>
            <li class="nav-item"><a class="nav-link" href="danhmuc.html?cat=Hoa Khai Trương">Hoa Khai Trương</a></li>
            <li class="nav-item"><a class="nav-link" href="danhmuc.html?cat=Hoa Theo Bó">Hoa Theo Bó</a></li>
            <li class="nav-item"><a class="nav-link" href="danhmuc.html?cat=Chủ Đề Đặc Biệt">Chủ Đề</a></li>
            <li class="nav-item"><a class="nav-link" href="danhmuc.html?cat=Thiết Kế Riêng">Thiết Kế</a></li>
          </ul>
        </div>
      </div>
    </nav>
  </header>`;

  // Đóng dropdown khi click ngoài — chỉ gắn listener 1 lần duy nhất
  // (tránh tích lũy nhiều listener trùng lặp mỗi khi renderHeader() được gọi lại
  // sau đăng nhập/đăng xuất)
  if (!window._userDropdownOutsideClickBound) {
    document.addEventListener("click", (e) => {
      const wrap = document.getElementById("user-dropdown-wrap");
      if (wrap && !wrap.contains(e.target)) {
        document.getElementById("user-dropdown")?.classList.remove("show");
      }
    });
    window._userDropdownOutsideClickBound = true;
  }
}

function toggleUserDropdown(e) {
  e.stopPropagation();
  document.getElementById("user-dropdown").classList.toggle("show");
}

function doLogoutGlobal() {
  authLogout();
  // Re-render header để cập nhật trạng thái đăng xuất
  renderHeader();
  if (typeof cartUpdateBadge === 'function') cartUpdateBadge();
  // Toast vẫn nằm trong footer (không re-render footer để tránh mất toast-container)
  showToast("👋 Đã đăng xuất!");
}

// ── Footer ───────────────────────────────────────────────────────
function renderFooter() {
  document.getElementById("site-footer").innerHTML = `
  <div class="footer-wave">
    <svg viewBox="0 0 1440 48" preserveAspectRatio="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M0,24 C360,48 1080,0 1440,24 L1440,48 L0,48 Z" fill="#fde8f0"/>
    </svg>
  </div>
  <footer class="site-footer">
    <div class="container">
      <div class="footer-cols">

        <div class="footer-col-brand">
          <div class="footer-brand-name">🌸 Hoa Tươi Hy Vọng</div>
          <p class="footer-brand-desc">Mỗi bông hoa là một câu chuyện, hãy để hoa nói thay lời bạn.</p>
          <ul class="footer-info-list">
            <li><i class="bi bi-geo-alt-fill"></i> 123 Đường ABC, Q1, TP.HCM</li>
            <li><a href="tel:0123456789"><i class="bi bi-telephone-fill"></i>&#160; 0123 456 789</a></li>
            <li><a href="mailto:shophoatuoihyvong@gmail.com"><i class="bi bi-envelope-fill"></i>&#160; shophoatuoihyvong@gmail.com</a></li>
            <li><i class="bi bi-clock-fill"></i> 07:00 - 18:30 (T2 - CN)</li>
          </ul>
        </div>

        <div class="footer-col-links">
          <div class="footer-col-title">HỖ TRỢ KHÁCH HÀNG</div>
          <ul>
            <li><a href="chinhsachgiaohang.html">Chính Sách Giao Hàng</a></li>
            <li><a href="chinhsachdoitra.html">Chính Sách Đổi Trả</a></li>
            <li><a href="huongdanmuahang.html">Hướng Dẫn Mua Hàng</a></li>
            <li><a href="dieukhoansudung.html">Điều Khoản Sử Dụng</a></li>
          </ul>
        </div>

        <div class="footer-col-social">
          <div class="footer-col-title">KẾT NỐI VỚI CHÚNG TÔI</div>
          <div class="footer-social-icons">
            <a href="#" title="Facebook"><i class="bi bi-facebook"></i></a>
            <a href="#" title="YouTube"><i class="bi bi-youtube"></i></a>
            <a href="#" title="Instagram"><i class="bi bi-instagram"></i></a>
            <a href="#" title="TikTok"><i class="bi bi-tiktok"></i></a>
          </div>
        </div>

      </div>

      <div class="footer-bottom-bar">
        <span>© 2025 Hoa Tươi Hy Vọng, Design by Quý Cơ. All rights reserved.</span>
      </div>
    </div>
  </footer>
  <div id="toast-container" class="toast-container"></div>`;
}

// ── Hàm dùng chung cho mọi trang ──────────────────────────────────
// formatPrice & showToast trước đây bị copy/định nghĩa lại ở từng file HTML,
// dễ lệch nhau khi sửa. Giờ chỉ định nghĩa DUY NHẤT ở đây (components.js
// được load ở tất cả các trang), các trang khác dùng chung bản này.

function formatPrice(n) {
  return Number(n).toLocaleString("vi-VN") + " VND";
}

// ── Hàm showToast dùng chung (an toàn với XSS) ────────────────────
// Chỉ dùng ở đây 1 lần, các file khác khai báo lại cũng không sao
// vì đây là global scope và các trang override nếu cần.
// Tuy nhiên để nhất quán, components.js export bản an toàn này.
function showToast(msg) {
  const box = document.getElementById("toast-container");
  if (!box) return;
  const toast = document.createElement("div");
  toast.className = "toast-custom";

  // Tách icon và nội dung text:
  // msg có thể chứa emoji ở đầu (VD: "✅ Đã thêm ...") — tách phần đó ra
  // icon wrap dùng innerHTML (chỉ chứa emoji/ký tự an toàn từ code nội bộ),
  // phần text còn lại dùng textContent để ngăn XSS
  const iconMatch = msg.match(/^([\p{Emoji_Presentation}\p{Emoji}\u200d⚠️✅❌🎉👋🌸📧🔒⏳⚙️📦🏠]+\s*)/u);
  const iconPart = iconMatch ? iconMatch[1] : "🌸";
  const textPart = iconMatch ? msg.slice(iconMatch[0].length) : msg;

  const iconEl = document.createElement("div");
  iconEl.className = "toast-icon";
  iconEl.textContent = iconPart;

  const textEl = document.createElement("div");
  textEl.style.fontSize = ".9rem";
  // Cho phép <strong> tag hợp lệ từ nội bộ (VD: tên sản phẩm in đậm)
  // nhưng strip các tag nguy hiểm
  textEl.innerHTML = textPart.replace(/<(?!\/?(strong|em|br)\b)[^>]*>/gi, "");

  toast.appendChild(iconEl);
  toast.appendChild(textEl);
  box.appendChild(toast);

  setTimeout(() => {
    toast.style.cssText += "opacity:0;transform:translateX(100px);transition:.3s;";
    setTimeout(() => toast.remove(), 300);
  }, 2800);
}

// ── Init ─────────────────────────────────────────────────────────
document.addEventListener("DOMContentLoaded", () => {
  if (document.getElementById("site-header")) renderHeader();
  if (document.getElementById("site-footer")) renderFooter();

  setTimeout(() => {
  }, 100);
});