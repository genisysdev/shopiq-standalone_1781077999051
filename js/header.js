// ═══════════════════════════════════════════════════════════════
//  header.js
// ═══════════════════════════════════════════════════════════════
function renderHeader() {
  const u = getUser();
  const n = App.cart.items.reduce((s,i) => s + i.quantity, 0);
  document.getElementById('header').innerHTML = `
    <div class="header-main">
      <div class="logo" onclick="navigate('home')">
        <span class="s1">shop</span><span class="s2">IQ</span>
      </div>
      <form class="search-form" onsubmit="doSearch(event)">
        <input id="hdr-search" placeholder="Search for products, brands and more" autocomplete="off">
        <button type="submit">
          <svg width="20" height="20" fill="none" stroke="#2874f0" stroke-width="2.5" viewBox="0 0 24 24"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>
        </button>
      </form>
      <div class="header-right">
        <div class="user-menu-wrap" id="umw">
          <button class="user-btn" onclick="toggleDrop()">
            <div class="user-avatar">${u?.name?.[0]?.toUpperCase()||'?'}</div>
            <span>${u?(u.name||u.email).split(' ')[0]:'Login'}</span>
            <span style="font-size:10px">▾</span>
          </button>
          <div class="dropdown" id="udd">
            ${!u?`<div style="padding:16px;border-bottom:1px solid #f0f0f0">
              <button class="btn btn-blue" style="width:100%;padding:10px 0" onclick="navigate('login');closeDrop()">Login</button>
              <p style="text-align:center;font-size:13px;margin-top:10px;color:#555">New? <span onclick="navigate('register');closeDrop()" style="color:var(--blue);font-weight:600;cursor:pointer">Register</span></p>
            </div>`:''}
            <button class="dd-item" onclick="navigate('profile');closeDrop()">👤 My Profile</button>
            <button class="dd-item" onclick="navigate('orders');closeDrop()">📦 My Orders</button>
            <button class="dd-item" onclick="navigate('wishlist');closeDrop()">💝 Wishlist</button>
            ${u?.role==='admin'?`<button class="dd-item" onclick="navigate('admin');closeDrop()">⚙️ Admin Panel</button>`:''}
            ${u?`<button class="dd-item danger" onclick="doLogout()">🚪 Logout</button>`:''}
          </div>
        </div>
        <div class="cart-link" onclick="navigate('cart')">
          <svg width="22" height="22" fill="none" stroke="#fff" stroke-width="2" viewBox="0 0 24 24"><path d="M6 2L3 6v14a2 2 0 002 2h14a2 2 0 002-2V6l-3-4z"/><line x1="3" y1="6" x2="21" y2="6"/><path d="M16 10a4 4 0 01-8 0"/></svg>
          Cart
          <span class="cart-badge" id="cart-badge" style="display:${n?'flex':'none'}">${n}</span>
        </div>
      </div>
    </div>
    <div class="cat-bar">
      ${CATS.map(c=>`<button class="cat-btn${App.currentParams?.category===(c==='All'?'':c)&&App.currentPage==='products'?' active':''}" onclick="navigate('products',{category:'${c==='All'?'':c}'})">${c}</button>`).join('')}
    </div>`;

  document.addEventListener('click', e => {
    const w = document.getElementById('umw');
    if (w && !w.contains(e.target)) closeDrop();
  }, { once: false });
}

function toggleDrop() { document.getElementById('udd')?.classList.toggle('open'); }
function closeDrop()  { document.getElementById('udd')?.classList.remove('open'); }
function doLogout()   { endSession(); loadCart(); closeDrop(); renderHeader(); navigate('login'); toast('Logged out', 'info'); }
function doSearch(e)  { e.preventDefault(); const q = document.getElementById('hdr-search')?.value?.trim(); if(q) navigate('products',{search:q}); }
