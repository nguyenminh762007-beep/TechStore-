/**
 * TechStore Admin — public/admin.js
 * Client-side logic for the admin order management page.
 */

"use strict";

// ── Constants ──────────────────────────────────────────────────────────────
const API_HOSTNAME =
  window.location.hostname || "localhost";
const API_BASE =
  window.location.port === "3000"
    ? "/api/admin"
    : `http://${API_HOSTNAME}:3000/api/admin`;

const VALID_STATUSES = [
  "Chờ xác nhận",
  "Đã xác nhận",
  "Đang giao hàng",
  "Giao thành công",
  "Đã hủy",
];

const STATUS_CLASS_MAP = {
  "Chờ xác nhận":   "pending",
  "Đã xác nhận":    "confirmed",
  "Đang giao hàng": "shipping",
  "Giao thành công":"delivered",
  "Đã hủy":         "cancelled",
};

// ── State ──────────────────────────────────────────────────────────────────
let currentPage   = 1;
let totalPages    = 1;
let totalOrders   = 0;
let searchQuery   = "";
let statusFilter  = "";
let limitPerPage  = 20;
let searchTimer   = null;
let lastFocused   = null;

// ── DOM refs ───────────────────────────────────────────────────────────────
const statCardsEl   = document.getElementById("stat-cards");
const tbodyEl       = document.getElementById("orders-tbody");
const pageInfoEl    = document.getElementById("page-info");
const pageNumEl     = document.getElementById("page-num");
const prevBtn       = document.getElementById("prev-btn");
const nextBtn       = document.getElementById("next-btn");
const searchInput   = document.getElementById("search-input");
const statusSelect  = document.getElementById("status-filter");
const limitSelect   = document.getElementById("limit-select");
const refreshBtn    = document.getElementById("refresh-btn");
const errorBanner   = document.getElementById("error-banner");
const errorBannerMsg= document.getElementById("error-banner-msg");
const modalOverlay  = document.getElementById("modal-overlay");
const modalBody     = document.getElementById("modal-body");
const modalTitle    = document.getElementById("modal-title");
const modalClose    = document.getElementById("modal-close");
const toastContainer= document.getElementById("toast-container");
const loginOverlay  = document.getElementById("login-overlay");
const loginForm     = document.getElementById("login-form");
const loginError    = document.getElementById("login-error");
const loginSubmit   = document.getElementById("login-submit");
const adminContent  = document.getElementById("admin-content");
const logoutBtn     = document.getElementById("logout-btn");

// ── Helpers ────────────────────────────────────────────────────────────────
function formatCurrency(n) {
  return Number(n).toLocaleString("vi-VN") + " ₫";
}

function formatDate(str) {
  if (!str) return "—";
  const d = new Date(str);
  if (isNaN(d)) return str;
  return d.toLocaleString("vi-VN", {
    day:"2-digit", month:"2-digit", year:"numeric",
    hour:"2-digit", minute:"2-digit",
  });
}

function escapeHtml(s) {
  return String(s ?? "")
    .replace(/&/g,"&amp;").replace(/</g,"&lt;")
    .replace(/>/g,"&gt;").replace(/"/g,"&quot;")
    .replace(/'/g,"&#039;");
}

function statusBadge(status) {
  const cls = STATUS_CLASS_MAP[status] || "pending";
  return `<span class="status-badge status-badge--${cls}">${escapeHtml(status)}</span>`;
}

function statusSelectHtml(currentStatus, orderCode) {
  const opts = VALID_STATUSES.map(s =>
    `<option value="${escapeHtml(s)}" ${s === currentStatus ? "selected" : ""}>${escapeHtml(s)}</option>`
  ).join("");
  return `<select
    class="status-select"
    data-status="${escapeHtml(currentStatus)}"
    data-code="${escapeHtml(orderCode)}"
    aria-label="Trạng thái đơn ${escapeHtml(orderCode)}"
  >${opts}</select>`;
}

// ── Toast ──────────────────────────────────────────────────────────────────
function showToast(message, type = "info", duration = 3200) {
  const t = document.createElement("div");
  t.className = `toast toast--${type}`;
  t.setAttribute("role","status");
  t.textContent = message;
  toastContainer.appendChild(t);
  setTimeout(() => t.remove(), duration);
}

// ── Error banner ───────────────────────────────────────────────────────────
function showError(msg) {
  errorBannerMsg.textContent = msg;
  errorBanner.classList.remove("hidden");
}
function hideError() {
  errorBanner.classList.add("hidden");
}

// ── API helpers ────────────────────────────────────────────────────────────
async function apiFetch(path, options = {}) {
  const res = await fetch(API_BASE + path, {
    headers: { "Content-Type": "application/json" },
    credentials: "include",
    ...options,
  });
  const data = await res.json().catch(() => ({}));
  if (!res.ok) throw Object.assign(new Error(data.message || "Lỗi server"), { status: res.status });
  return data;
}

async function checkSession() {
  try {
    const res = await fetch(API_BASE + "/session", { credentials: "include" });
    if (!res.ok) throw new Error("unauthorized");
    loginOverlay.classList.add("hidden");
    adminContent.hidden = false;
    loadStats();
    loadOrders();
  } catch {
    loginOverlay.classList.remove("hidden");
    adminContent.hidden = true;
  }
}

loginForm.addEventListener("submit", async (event) => {
  event.preventDefault();
  loginError.textContent = "";
  loginSubmit.disabled = true;
  loginSubmit.textContent = "Đang đăng nhập...";

  const form = new FormData(loginForm);
  try {
    const res = await fetch(API_BASE + "/login", {
      method: "POST",
      credentials: "include",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        username: form.get("username"),
        password: form.get("password"),
      }),
    });
    const data = await res.json().catch(() => ({}));
    if (!res.ok) throw new Error(data.message || "Đăng nhập thất bại.");

    loginOverlay.classList.add("hidden");
    adminContent.hidden = false;
    loginForm.reset();
    loadStats();
    loadOrders();
  } catch (error) {
    loginError.textContent = error.message;
  } finally {
    loginSubmit.disabled = false;
    loginSubmit.textContent = "Đăng nhập";
  }
});

logoutBtn.addEventListener("click", async () => {
  await fetch(API_BASE + "/logout", {
    method: "POST",
    credentials: "include",
  }).catch(() => {});
  adminContent.hidden = true;
  loginOverlay.classList.remove("hidden");
  document.getElementById("admin-password").value = "";
});

// ── Stat cards ─────────────────────────────────────────────────────────────
async function loadStats() {
  try {
    const { data } = await apiFetch("/stats");
    renderStats(data);
  } catch {
    // stats failure is non-critical — keep skeleton hidden
    statCardsEl.innerHTML = "";
  }
}

function renderStats(data) {
  const { totalOrders: tot, totalRevenue: rev, byStatus: s } = data;
  statCardsEl.innerHTML = `
    <div class="stat-card stat-card--total" data-filter="" title="Xem tất cả đơn hàng">
      <div class="stat-icon">📦</div>
      <div class="stat-number">${tot}</div>
      <div class="stat-label">Tổng đơn hàng</div>
    </div>
    <div class="stat-card stat-card--revenue">
      <div class="stat-icon">💰</div>
      <div class="stat-number">${formatCurrency(rev)}</div>
      <div class="stat-label">Tổng doanh thu</div>
    </div>
    <div class="stat-card stat-card--pending" data-filter="Chờ xác nhận" title="Lọc: Chờ xác nhận">
      <div class="stat-icon">⏳</div>
      <div class="stat-number">${s.pending}</div>
      <div class="stat-label">Chờ xác nhận</div>
    </div>
    <div class="stat-card stat-card--shipping" data-filter="Đang giao hàng" title="Lọc: Đang giao hàng">
      <div class="stat-icon">🚚</div>
      <div class="stat-number">${s.shipping}</div>
      <div class="stat-label">Đang giao hàng</div>
    </div>
    <div class="stat-card stat-card--delivered" data-filter="Giao thành công" title="Lọc: Giao thành công">
      <div class="stat-icon">✅</div>
      <div class="stat-number">${s.delivered}</div>
      <div class="stat-label">Giao thành công</div>
    </div>
    <div class="stat-card stat-card--cancelled" data-filter="Đã hủy" title="Lọc: Đã hủy">
      <div class="stat-icon">❌</div>
      <div class="stat-number">${s.cancelled}</div>
      <div class="stat-label">Đã hủy</div>
    </div>
  `;

  // Click stat card → filter
  statCardsEl.querySelectorAll("[data-filter]").forEach(card => {
    card.style.cursor = "pointer";
    card.addEventListener("click", () => {
      const f = card.dataset.filter;
      statusSelect.value = f;
      statusFilter = f;
      currentPage = 1;
      updateActiveCard();
      loadOrders();
    });
  });
  updateActiveCard();
}

function updateActiveCard() {
  if (!statCardsEl) return;
  statCardsEl.querySelectorAll("[data-filter]").forEach(card => {
    card.classList.toggle("active", card.dataset.filter === statusFilter);
  });
}

// ── Order table ────────────────────────────────────────────────────────────
async function loadOrders() {
  renderSkeleton();
  hideError();

  const params = new URLSearchParams({
    page: currentPage,
    limit: limitPerPage,
  });
  if (statusFilter) params.set("status", statusFilter);

  try {
    const data = await apiFetch(`/orders?${params.toString()}`);
    totalOrders = data.total || 0;
    totalPages  = Math.max(1, Math.ceil(totalOrders / limitPerPage));
    renderOrders(data.orders || [], data.total || 0);
    renderPagination();
  } catch (err) {
    showError("Không thể tải danh sách đơn hàng. Hãy kiểm tra server có đang chạy không.");
    tbodyEl.innerHTML = `<tr><td colspan="10">
      <div class="empty-state">
        <div class="empty-icon">⚠️</div>
        <p>Không thể kết nối đến server.</p>
      </div>
    </td></tr>`;
    renderPagination();
  }
}

function renderSkeleton() {
  tbodyEl.innerHTML = Array.from({ length: 5 }).map(() => `
    <tr class="skeleton-row">
      ${Array.from({length:10}).map(()=>`<td><div class="skeleton-cell"></div></td>`).join("")}
    </tr>`).join("");
}

function matchesSearch(order) {
  if (!searchQuery) return true;
  const q = searchQuery.toLowerCase();
  return (
    (order.code   || "").toLowerCase().includes(q) ||
    (order.customer || "").toLowerCase().includes(q) ||
    (order.phone  || "").includes(q)
  );
}

function renderOrders(orders, total) {
  const visible = orders.filter(matchesSearch);

  if (visible.length === 0) {
    tbodyEl.innerHTML = `<tr><td colspan="10">
      <div class="empty-state">
        <div class="empty-icon">🗒️</div>
        <p>${total === 0 ? "Chưa có đơn hàng nào." : "Không tìm thấy đơn hàng phù hợp."}</p>
      </div>
    </td></tr>`;
    return;
  }

  tbodyEl.innerHTML = visible.map(o => `
    <tr data-code="${escapeHtml(o.code)}">
      <td class="col-code">${escapeHtml(o.code)}</td>
      <td class="col-time">${formatDate(o.createdAt)}</td>
      <td class="col-name" title="${escapeHtml(o.customer)}">${escapeHtml(o.customer)}</td>
      <td class="col-phone">${escapeHtml(o.phone)}</td>
      <td class="col-addr"  title="${escapeHtml(o.address)}">${escapeHtml(o.address)}</td>
      <td>${escapeHtml(o.payment)}</td>
      <td style="text-align:center">${o.itemCount}</td>
      <td class="col-total">${formatCurrency(o.total)}</td>
      <td>${statusSelectHtml(o.status, o.code)}</td>
      <td class="col-act">
        <button class="btn btn--ghost btn-view" data-code="${escapeHtml(o.code)}" style="padding:0 10px;height:32px;font-size:.8rem" title="Xem chi tiết">👁 Xem</button>
        <button class="btn btn--danger btn-del"  data-code="${escapeHtml(o.code)}" style="padding:0 10px;height:32px;font-size:.8rem;margin-left:4px" title="Xóa đơn hàng">🗑</button>
      </td>
    </tr>
  `).join("");

  // Status select change
  tbodyEl.querySelectorAll(".status-select").forEach(sel => {
    sel.addEventListener("change", onStatusChange);
  });

  // View button
  tbodyEl.querySelectorAll(".btn-view").forEach(btn => {
    btn.addEventListener("click", () => openOrderModal(btn.dataset.code));
  });

  // Delete button
  tbodyEl.querySelectorAll(".btn-del").forEach(btn => {
    btn.addEventListener("click", () => confirmDelete(btn.dataset.code));
  });
}

// ── Pagination ─────────────────────────────────────────────────────────────
function renderPagination() {
  const start = (currentPage - 1) * limitPerPage + 1;
  const end   = Math.min(currentPage * limitPerPage, totalOrders);
  pageInfoEl.textContent = totalOrders
    ? `Hiển thị ${start}–${end} / ${totalOrders} đơn`
    : "Không có đơn hàng";
  pageNumEl.textContent  = `Trang ${currentPage} / ${totalPages}`;
  prevBtn.disabled = currentPage <= 1;
  nextBtn.disabled = currentPage >= totalPages;
}

prevBtn.addEventListener("click", () => { if (currentPage > 1) { currentPage--; loadOrders(); } });
nextBtn.addEventListener("click", () => { if (currentPage < totalPages) { currentPage++; loadOrders(); } });

// ── Filters ────────────────────────────────────────────────────────────────
searchInput.addEventListener("input", () => {
  clearTimeout(searchTimer);
  searchTimer = setTimeout(() => {
    searchQuery = searchInput.value.trim();
    currentPage = 1;
    loadOrders();
  }, 350);
});

statusSelect.addEventListener("change", () => {
  statusFilter = statusSelect.value;
  currentPage = 1;
  updateActiveCard();
  loadOrders();
});

limitSelect.addEventListener("change", () => {
  limitPerPage = Number(limitSelect.value);
  currentPage  = 1;
  loadOrders();
});

refreshBtn.addEventListener("click", () => {
  checkSession();
});

// ── Status update ──────────────────────────────────────────────────────────
async function onStatusChange(e) {
  const sel    = e.currentTarget;
  const code   = sel.dataset.code;
  const status = sel.value;
  const prev   = sel.dataset.status;

  sel.classList.add("saving");
  try {
    await apiFetch(`/orders/${encodeURIComponent(code)}`, {
      method: "PATCH",
      body: JSON.stringify({ status }),
    });
    sel.dataset.status = status;
    sel.setAttribute("data-status", status);
    showToast(`✅ Cập nhật trạng thái thành công!`, "success");
    loadStats(); // refresh stat cards
  } catch (err) {
    sel.value = prev; // revert
    showToast(`❌ Lỗi: ${err.message}`, "error");
  } finally {
    sel.classList.remove("saving");
  }
}

// ── Delete order ───────────────────────────────────────────────────────────
function confirmDelete(code) {
  if (!confirm(`Bạn chắc chắn muốn xóa đơn hàng ${code}?\nThao tác này không thể hoàn tác.`)) return;
  doDelete(code);
}

async function doDelete(code) {
  try {
    await apiFetch(`/orders/${encodeURIComponent(code)}`, { method: "DELETE" });
    showToast(`🗑️ Đã xóa đơn ${code}`, "success");
    // remove row
    const row = tbodyEl.querySelector(`[data-code="${CSS.escape(code)}"]`);
    if (row) row.remove();
    totalOrders = Math.max(0, totalOrders - 1);
    renderPagination();
    loadStats();
    // reload if page becomes empty
    if (tbodyEl.querySelectorAll("tr[data-code]").length === 0) loadOrders();
  } catch (err) {
    showToast(`❌ Không thể xóa: ${err.message}`, "error");
  }
}

// ── Order detail modal ─────────────────────────────────────────────────────
async function openOrderModal(code) {
  lastFocused = document.activeElement;
  modalTitle.textContent = `Chi tiết đơn hàng: ${code}`;
  modalBody.innerHTML = `<div style="text-align:center;padding:32px;color:var(--muted)">⏳ Đang tải…</div>`;
  modalOverlay.classList.add("open");
  document.body.style.overflow = "hidden";
  modalClose.focus();

  try {
    const { data: order } = await apiFetch(`/orders/${encodeURIComponent(code)}`);
    renderModalBody(order);
  } catch (err) {
    modalBody.innerHTML = `<div style="text-align:center;padding:32px;color:var(--danger)">❌ ${escapeHtml(err.message)}</div>`;
  }
}

function renderModalBody(order) {
  const paymentLabel = {
    cod:          "Thanh toán khi nhận (COD)",
    bank_transfer:"Chuyển khoản ngân hàng",
    e_wallet:     "Ví điện tử",
  }[order.payment] || escapeHtml(order.payment);

  const itemRows = (order.items || []).map(item => `
    <tr>
      <td>${escapeHtml(item.name)}${item.storage ? ` <small style="color:var(--muted)">(${escapeHtml(item.storage)})</small>` : ""}</td>
      <td style="text-align:right">${formatCurrency(item.price)}</td>
      <td style="text-align:center">${item.quantity}</td>
      <td style="text-align:right;font-weight:700">${formatCurrency(item.price * item.quantity)}</td>
    </tr>
  `).join("");

  modalBody.innerHTML = `
    <div class="order-info-grid">
      <div class="order-info-row">
        <span>Mã đơn hàng</span>
        <span style="font-family:monospace;color:var(--primary)">${escapeHtml(order.code)}</span>
      </div>
      <div class="order-info-row">
        <span>Thời gian đặt</span>
        <span>${formatDate(order.createdAt)}</span>
      </div>
      <div class="order-info-row">
        <span>Khách hàng</span>
        <span>${escapeHtml(order.customer)}</span>
      </div>
      <div class="order-info-row">
        <span>Số điện thoại</span>
        <span>${escapeHtml(order.phone)}</span>
      </div>
      <div class="order-info-row" style="grid-column:1/-1">
        <span>Địa chỉ giao hàng</span>
        <span>${escapeHtml(order.address)}</span>
      </div>
      <div class="order-info-row">
        <span>Phương thức thanh toán</span>
        <span>${paymentLabel}</span>
      </div>
      <div class="order-info-row">
        <span>Trạng thái</span>
        <span>${statusBadge(order.status)}</span>
      </div>
      ${order.note ? `
      <div class="order-info-row" style="grid-column:1/-1">
        <span>Ghi chú</span>
        <span>${escapeHtml(order.note)}</span>
      </div>` : ""}
    </div>

    <h3 style="font-size:.9rem;font-weight:700;margin-bottom:10px;color:var(--muted)">SẢN PHẨM ĐÃ ĐẶT</h3>
    <div style="overflow-x:auto">
      <table class="modal-items-table">
        <thead>
          <tr>
            <th>Sản phẩm</th>
            <th style="text-align:right">Đơn giá</th>
            <th style="text-align:center">SL</th>
            <th style="text-align:right">Thành tiền</th>
          </tr>
        </thead>
        <tbody>${itemRows || `<tr><td colspan="4" style="text-align:center;padding:16px;color:var(--muted)">Không có sản phẩm</td></tr>`}</tbody>
      </table>
    </div>
    <div class="modal-total">Tổng cộng: ${formatCurrency(order.total)}</div>
  `;
}

function closeModal() {
  modalOverlay.classList.remove("open");
  document.body.style.overflow = "";
  if (lastFocused) lastFocused.focus();
}

modalClose.addEventListener("click", closeModal);
modalOverlay.addEventListener("click", e => {
  if (e.target === modalOverlay) closeModal();
});
document.addEventListener("keydown", e => {
  if (e.key === "Escape" && modalOverlay.classList.contains("open")) closeModal();
});

// ── Init ───────────────────────────────────────────────────────────────────
if (window.location.protocol === "file:") {
  window.location.replace("http://localhost:3000/admin.html");
} else {
  loadStats();
  loadOrders();
}

