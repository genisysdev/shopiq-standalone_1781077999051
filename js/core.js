// ═══════════════════════════════════════════════════════════════
//  core.js  —  app state, router, toast, helpers
// ═══════════════════════════════════════════════════════════════

// ── App state ──────────────────────────────────────────────────
const App = {
  currentPage:   null,
  currentParams: {},
  cart:          { items: [], coupon: null, discountAmount: 0 },
  routes:        {},
};

// ── User helpers ───────────────────────────────────────────────
function getUser() {
  try { return JSON.parse(localStorage.getItem('siq_session')); } catch { return null; }
}
function saveSession(u) {
  const safe = { _id:u._id, name:u.name, email:u.email, role:u.role, phone:u.phone, address:u.address, wishlist:u.wishlist, isActive:u.isActive };
  localStorage.setItem('siq_session', JSON.stringify(safe));
  return safe;
}
function endSession() {
  localStorage.removeItem('siq_session');
  App.cart = { items:[], coupon:null, discountAmount:0 };
}

// ── Cart persistence ───────────────────────────────────────────
function loadCart() {
  const u = getUser();
  const key = u ? `siq_cart_${u._id}` : 'siq_cart_guest';
  try { App.cart = JSON.parse(localStorage.getItem(key)) || { items:[], coupon:null, discountAmount:0 }; } catch { App.cart = { items:[], coupon:null, discountAmount:0 }; }
}
function saveCart() {
  const u = getUser();
  const key = u ? `siq_cart_${u._id}` : 'siq_cart_guest';
  localStorage.setItem(key, JSON.stringify(App.cart));
  updateCartBadge();
}

// ── Router ─────────────────────────────────────────────────────
function register(name, fn) { App.routes[name] = fn; }

function navigate(page, params = {}) {
  const u = getUser();
  const guardPrivate = ['checkout','orders','wishlist','profile'];
  const guardAdmin   = ['admin','admin-products','admin-orders','admin-users'];
  if (guardPrivate.includes(page) && !u) { navigate('login'); return; }
  if (guardAdmin.includes(page) && u?.role !== 'admin') { navigate('home'); return; }

  App.currentPage   = page;
  App.currentParams = params;
  window.scrollTo(0, 0);

  const noHeader = ['login','register'];
  document.getElementById('header-wrap').style.display = noHeader.includes(page) ? 'none' : 'block';

  const app = document.getElementById('app');
  app.innerHTML = '';
  const fn = App.routes[page];
  if (fn) fn(params);
  else app.innerHTML = '<div class="empty"><div class="empty-icon">🔍</div><h2>Page not found</h2></div>';
  renderHeader();
}

// ── Toast ──────────────────────────────────────────────────────
function toast(msg, type = 'info') {
  const c = document.getElementById('toast-container');
  const el = document.createElement('div');
  el.className = `toast ${type}`;
  el.textContent = msg;
  c.appendChild(el);
  setTimeout(() => el.remove(), 3500);
}

// ── Loader ─────────────────────────────────────────────────────
let _lc = 0;
function showLoader() { _lc++; document.getElementById('loader').style.display = 'flex'; }
function hideLoader() { _lc = Math.max(0,_lc-1); if (!_lc) document.getElementById('loader').style.display = 'none'; }

// ── Format helpers ─────────────────────────────────────────────
const fmt  = n => '₹' + Number(n||0).toLocaleString('en-IN');
const pct  = (o,c) => o > c ? Math.round(((o-c)/o)*100) : 0;
const CATS = ['All','Electronics','Fashion','Home & Kitchen','Sports','Books','Beauty','Toys'];

// ── Cart badge ─────────────────────────────────────────────────
function updateCartBadge() {
  const b = document.getElementById('cart-badge');
  if (!b) return;
  const n = App.cart.items.reduce((s,i) => s + (i.quantity||0), 0);
  b.textContent = n;
  b.style.display = n ? 'flex' : 'none';
}

// ── Price calc ─────────────────────────────────────────────────
function calcPrices(items, discount = 0) {
  const subtotal = items.reduce((s,i) => s + (i.price||0)*i.quantity, 0);
  const shipping  = subtotal >= 499 ? 0 : 40;
  const total     = Math.max(0, subtotal + shipping - discount);
  return { subtotal, shipping, total };
}

// ── Badge HTML ─────────────────────────────────────────────────
function badgeHtml(text) {
  if (!text) return '';
  const cls = text.toLowerCase().includes('best') ? 'badge-bs' : text.toLowerCase().includes('hot') ? 'badge-hot' : 'badge-new';
  return `<span class="badge ${cls}">${text}</span>`;
}

// ── Chip HTML ──────────────────────────────────────────────────
function chip(status) {
  return `<span class="chip chip-${status}">${status}</span>`;
}

// ── Product card ───────────────────────────────────────────────
function productCardHtml(p) {
  if (!p) return '';
  const u = getUser();
  const inCart = App.cart.items.some(i => i.productId === p._id);
  const inWish = (u?.wishlist||[]).includes(p._id);
  const disc   = pct(p.originalPrice, p.price);
  const btnCls = !p.countInStock ? 'out' : inCart ? 'in-cart' : 'available';
  const btnTxt = !p.countInStock ? 'OUT OF STOCK' : inCart ? '✓ ADDED' : 'ADD TO CART';
  return `
    <div class="product-card">
      <button class="wish-btn" onclick="toggleWishlist('${p._id}',event)" title="${inWish?'Remove from wishlist':'Add to wishlist'}">
        <svg width="16" height="16" viewBox="0 0 24 24" fill="${inWish?'#ff6161':'none'}" stroke="${inWish?'#ff6161':'#999'}" stroke-width="2"><path d="M20.84 4.61a5.5 5.5 0 00-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 00-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 000-7.78z"/></svg>
      </button>
      <div class="card-img" onclick="navigate('product',{slug:'${p.slug}'})">
        <img src="${p.images?.[0]?.url||'https://via.placeholder.com/300'}" alt="${p.name}" loading="lazy" onerror="this.src='https://via.placeholder.com/300x300?text=No+Image'">
      </div>
      <div class="card-body">
        <div class="card-brand">${p.brand}</div>
        <div class="card-name" onclick="navigate('product',{slug:'${p.slug}'})">${p.name}</div>
        <div class="card-rating">
          <span class="rating-badge">${(p.rating||0).toFixed(1)} ★</span>
          <span style="font-size:12px;color:var(--gray)">(${(p.numReviews||0).toLocaleString('en-IN')})</span>
        </div>
        <div class="card-price">
          <span class="price-curr">${fmt(p.price)}</span>
          ${p.originalPrice>p.price?`<span class="price-orig">${fmt(p.originalPrice)}</span><span class="price-off">${disc}% off</span>`:''}
        </div>
        ${badgeHtml(p.badge)}
      </div>
      <div class="card-footer">
        <button class="btn-add ${btnCls}" onclick="addToCart('${p._id}',event)" ${!p.countInStock?'disabled':''}>${btnTxt}</button>
      </div>
    </div>`;
}

// ── Add to cart (global) ───────────────────────────────────────
function addToCart(pid, e) {
  if (e) e.stopPropagation();
  const products = DB.getProducts();
  const p = products.find(x => x._id === pid);
  if (!p || !p.countInStock) { toast('Out of stock', 'error'); return; }
  const existing = App.cart.items.find(i => i.productId === pid);
  if (existing) {
    if (existing.quantity >= p.countInStock) { toast(`Only ${p.countInStock} in stock`, 'error'); return; }
    existing.quantity++;
  } else {
    App.cart.items.push({ productId: pid, quantity: 1, price: p.price, name: p.name, image: p.images?.[0]?.url||'', slug: p.slug, brand: p.brand });
  }
  saveCart();
  toast(`${p.name.slice(0,28)}… added!`, 'success');
  // refresh card buttons without full re-render
  document.querySelectorAll('.product-card').forEach(card => {
    const btn = card.querySelector('.btn-add');
    if (!btn) return;
    const imgEl = card.querySelector('.card-img');
    if (!imgEl) return;
  });
  // re-render page to update button states
  if (App.currentPage === 'home' || App.currentPage === 'products') {
    document.querySelectorAll(`[onclick*="addToCart('${pid}'"]`).forEach(btn => {
      btn.className = 'btn-add in-cart';
      btn.textContent = '✓ ADDED';
    });
  }
}

// ── Toggle wishlist (global) ───────────────────────────────────
function toggleWishlist(pid, e) {
  if (e) e.stopPropagation();
  const u = getUser();
  if (!u) { toast('Please login first', 'info'); return; }
  const users = DB.getUsers();
  const user  = users.find(x => x._id === u._id);
  if (!user) return;
  const idx = (user.wishlist||[]).indexOf(pid);
  if (idx > -1) { user.wishlist.splice(idx, 1); toast('Removed from wishlist', 'info'); }
  else          { user.wishlist.push(pid); toast('Added to wishlist! ❤️', 'success'); }
  DB.saveUsers(users);
  saveSession(user);
  // update heart icon
  const svgEl = e?.currentTarget?.querySelector('svg');
  const inWish = (user.wishlist||[]).includes(pid);
  if (svgEl) { svgEl.setAttribute('fill', inWish?'#ff6161':'none'); svgEl.setAttribute('stroke', inWish?'#ff6161':'#999'); }
}
