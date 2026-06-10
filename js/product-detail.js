// ═══════════════════════════════════════════════════════════════
//  product-detail.js
// ═══════════════════════════════════════════════════════════════
let _dImg = 0;

register('product', (params={}) => {
  if (!params.slug) { navigate('products'); return; }
  const p = DB.getProducts().find(x=>x.slug===params.slug && x.isActive);
  if (!p) { navigate('products'); return; }
  _dImg = 0;
  renderDetail(p);
});

function renderDetail(p) {
  const u      = getUser();
  const inWish = (u?.wishlist||[]).includes(p._id);
  const inCart = App.cart.items.some(i=>i.productId===p._id);
  const disc   = pct(p.originalPrice, p.price);
  const specs  = p.specs ? Object.entries(p.specs) : [];

  document.getElementById('app').innerHTML = `
    <div style="background:var(--bg);min-height:100vh;padding:16px 0">
      <div class="container">
        <div class="breadcrumb">
          <span class="breadcrumb a" onclick="navigate('home')">Home</span> ›
          <span class="breadcrumb a" onclick="navigate('products',{category:'${p.category}'})">${p.category}</span> ›
          <span>${p.name}</span>
        </div>

        <div class="detail-layout">
          <!-- Image panel -->
          <div class="detail-img-panel">
            <div class="detail-img-main">
              <img id="d-main-img" src="${p.images?.[0]?.url||''}" alt="${p.name}" onerror="this.src='https://via.placeholder.com/400x400?text=No+Image'">
            </div>
            ${p.images?.length>1?`
            <div class="thumb-row">
              ${p.images.map((im,i)=>`
                <div class="thumb${i===0?' active':''}" id="th-${i}" onclick="setDImg(${i},'${p._id}')">
                  <img src="${im.url}" alt="" onerror="this.src='https://via.placeholder.com/60'">
                </div>`).join('')}
            </div>`:''}
            <div class="grid-2" style="gap:10px;margin-top:${p.images?.length>1?'0':'16px'}">
              <button id="d-add-btn" onclick="detailAddCart('${p._id}')" ${!p.countInStock?'disabled':''} style="padding:13px 0;background:${!p.countInStock?'#e0e0e0':inCart?'#fff8e1':'#ff9f00'};color:${inCart&&p.countInStock?'#ff9f00':'#fff'};border:${inCart&&p.countInStock?'1.5px solid #ff9f00':'none'};border-radius:4px;font-size:14px;font-weight:800;cursor:${!p.countInStock?'not-allowed':'pointer'}">
                🛒 ${inCart?'GO TO CART':'ADD TO CART'}
              </button>
              <button onclick="detailBuyNow('${p._id}')" ${!p.countInStock?'disabled':''} style="padding:13px 0;background:${!p.countInStock?'#e0e0e0':'#fb641b'};color:#fff;border:none;border-radius:4px;font-size:14px;font-weight:800;cursor:${!p.countInStock?'not-allowed':'pointer'}">
                ⚡ BUY NOW
              </button>
            </div>
          </div>

          <!-- Info panel -->
          <div style="background:#fff;border-radius:4px;padding:28px;box-shadow:var(--shadow)">
            <div style="font-size:12px;color:var(--gray);font-weight:600;text-transform:uppercase;letter-spacing:.5px;margin-bottom:6px">${p.brand}</div>
            <h1 style="font-size:22px;font-weight:700;margin:0 0 12px;line-height:1.3">${p.name}</h1>

            <div style="display:flex;align-items:center;gap:12px;margin-bottom:20px;padding-bottom:20px;border-bottom:1px solid #f0f0f0">
              <span style="background:#388e3c;color:#fff;font-size:13px;font-weight:700;padding:3px 8px;border-radius:3px">${(p.rating||0).toFixed(1)} ★</span>
              <span style="font-size:14px;color:var(--gray)">${(p.numReviews||0).toLocaleString('en-IN')} ratings</span>
              <span style="color:#ddd">|</span>
              <span style="font-size:13px;color:var(--gray)">${(p.numSold||0).toLocaleString('en-IN')} sold</span>
            </div>

            <div style="margin-bottom:20px">
              <div style="display:flex;align-items:baseline;gap:10px">
                <span style="font-size:32px;font-weight:900">${fmt(p.price)}</span>
                ${p.originalPrice>p.price?`<span style="font-size:16px;color:var(--gray);text-decoration:line-through">${fmt(p.originalPrice)}</span><span style="font-size:20px;font-weight:700;color:#388e3c">${disc}% off</span>`:''}
              </div>
              ${p.originalPrice>p.price?`<p style="font-size:14px;color:#388e3c;font-weight:600;margin-top:4px">You save ${fmt(p.originalPrice-p.price)}!</p>`:''}
            </div>

            <div style="background:#f9f9f9;border-radius:8px;padding:16px 20px;margin-bottom:20px">
              <div style="font-weight:700;margin-bottom:10px;font-size:14px">Available Offers</div>
              ${['Bank Offer: 5% cashback on HDFC Credit Card','No Cost EMI — 3, 6 or 12 months','Use coupon WELCOME10 for extra 10% off'].map(o=>`
                <div style="display:flex;gap:8px;margin-bottom:6px;font-size:13px"><span style="color:#388e3c">✦</span>${o}</div>`).join('')}
            </div>

            ${badgeHtml(p.badge)?`<div style="margin-bottom:16px">${badgeHtml(p.badge)}</div>`:''}

            <div style="margin-bottom:16px">
              <span style="font-size:14px;font-weight:600;color:${p.countInStock>0?'#388e3c':'var(--red)'}">
                ${p.countInStock>10?'✓ In Stock':p.countInStock>0?`⚠ Only ${p.countInStock} left!`:'✗ Out of Stock'}
              </span>
            </div>

            ${p.countInStock>0?`
            <div style="margin-bottom:20px;display:flex;align-items:center;gap:12px">
              <span style="font-size:14px;color:#555">Qty:</span>
              <div class="qty-ctrl">
                <button onclick="chgDQty(-1)">−</button>
                <span id="d-qty">1</span>
                <button onclick="chgDQty(1,${p.countInStock})">+</button>
              </div>
            </div>`:''}

            <button onclick="toggleWishDetail('${p._id}')" id="d-wish-btn"
              style="display:flex;align-items:center;gap:8px;padding:10px 20px;background:none;border:1.5px solid var(--border);border-radius:4px;font-size:13px;font-weight:600;cursor:pointer;color:${inWish?'#ff6161':'#555'};margin-bottom:24px">
              ${inWish?'❤️ WISHLISTED':'🤍 ADD TO WISHLIST'}
            </button>

            <h3 style="font-size:15px;font-weight:700;margin-bottom:10px">Description</h3>
            <p style="font-size:14px;color:#555;line-height:1.8;margin-bottom:20px">${p.description}</p>

            ${specs.length?`
            <h3 style="font-size:15px;font-weight:700;margin-bottom:10px">Specifications</h3>
            <table style="width:100%;border-collapse:collapse">
              ${specs.map(([k,v],i)=>`
                <tr style="background:${i%2===0?'#f9f9f9':'#fff'}">
                  <td style="font-size:13px;font-weight:600;color:var(--gray);padding:10px 16px;width:35%">${k}</td>
                  <td style="font-size:13px;padding:10px 16px">${v}</td>
                </tr>`).join('')}
            </table>`:''}
          </div>
        </div>

        <!-- Reviews -->
        <div style="background:#fff;border-radius:4px;padding:28px;box-shadow:var(--shadow)">
          <h2 style="font-size:20px;font-weight:800;margin-bottom:20px">Customer Reviews (${(p.reviews||[]).length})</h2>
          <div id="review-list">
            ${!(p.reviews||[]).length?'<p style="color:var(--gray)">No reviews yet — be the first!</p>':''}
            ${(p.reviews||[]).map(r=>`
              <div style="padding:16px 0;border-bottom:1px solid #f0f0f0">
                <div style="display:flex;justify-content:space-between;margin-bottom:6px">
                  <span style="font-weight:700">${r.name}</span>
                  <div style="display:flex;align-items:center;gap:6px">
                    <span style="background:#388e3c;color:#fff;font-size:11px;font-weight:700;padding:2px 6px;border-radius:3px">${r.rating} ★</span>
                    <span style="font-size:12px;color:var(--gray)">${new Date(r.createdAt).toLocaleDateString('en-IN')}</span>
                  </div>
                </div>
                <p style="font-size:14px;color:#555">${r.comment}</p>
              </div>`).join('')}
          </div>

          ${u?`
          <div style="margin-top:24px;background:#f9f9f9;border-radius:8px;padding:20px">
            <h3 style="font-size:15px;font-weight:700;margin-bottom:14px">Write a Review</h3>
            <div class="form-group">
              <label class="lbl">Rating</label>
              <select id="r-rating" class="inp" style="width:auto">
                ${[5,4,3,2,1].map(n=>`<option value="${n}">${n} Stars ${'★'.repeat(n)}</option>`).join('')}
              </select>
            </div>
            <div class="form-group">
              <textarea id="r-comment" rows="3" class="inp" placeholder="Share your experience…" style="resize:vertical"></textarea>
            </div>
            <button class="btn btn-blue" onclick="submitReview('${p._id}')">Submit Review</button>
          </div>` : `
          <div style="margin-top:20px;padding:16px;background:#f9f9f9;border-radius:8px;text-align:center">
            <span onclick="navigate('login')" style="color:var(--blue);font-weight:700;font-size:14px;cursor:pointer">Login to write a review</span>
          </div>`}
        </div>
      </div>
    </div>`;
}

function setDImg(i, pid) {
  _dImg = i;
  const p = DB.getProducts().find(x=>x._id===pid);
  if (!p) return;
  document.getElementById('d-main-img').src = p.images[i].url;
  document.querySelectorAll('.thumb').forEach((t,ti)=>t.classList.toggle('active',ti===i));
}

function chgDQty(d, max=99) {
  const el = document.getElementById('d-qty');
  if (!el) return;
  el.textContent = Math.min(max, Math.max(1, Number(el.textContent)+d));
}

function detailAddCart(pid) {
  const qty = Number(document.getElementById('d-qty')?.textContent||1);
  const p   = DB.getProducts().find(x=>x._id===pid);
  if (!p) return;
  const existing = App.cart.items.find(i=>i.productId===pid);
  if (existing) {
    if (existing.quantity+qty > p.countInStock) { toast(`Only ${p.countInStock} in stock`,'error'); return; }
    existing.quantity += qty;
  } else {
    App.cart.items.push({ productId:pid, quantity:qty, price:p.price, name:p.name, image:p.images?.[0]?.url||'', slug:p.slug, brand:p.brand });
  }
  saveCart();
  toast('Added to cart! 🛒','success');
  const btn = document.getElementById('d-add-btn');
  if (btn) { btn.style.background='#fff8e1'; btn.style.color='#ff9f00'; btn.style.border='1.5px solid #ff9f00'; btn.textContent='🛒 GO TO CART'; }
}

function detailBuyNow(pid) { detailAddCart(pid); navigate('cart'); }

function toggleWishDetail(pid) {
  const u = getUser();
  if (!u) { toast('Please login first','info'); return; }
  const users = DB.getUsers();
  const user  = users.find(x=>x._id===u._id);
  const idx   = (user.wishlist||[]).indexOf(pid);
  if (idx>-1) { user.wishlist.splice(idx,1); } else { user.wishlist.push(pid); }
  DB.saveUsers(users);
  saveSession(user);
  const inWish = user.wishlist.includes(pid);
  const btn = document.getElementById('d-wish-btn');
  if (btn) { btn.style.color=inWish?'#ff6161':'#555'; btn.innerHTML=inWish?'❤️ WISHLISTED':'🤍 ADD TO WISHLIST'; }
  toast(inWish?'Added to wishlist!':'Removed from wishlist','success');
}

function submitReview(pid) {
  const u = getUser();
  if (!u) { toast('Please login','info'); return; }
  const rating  = Number(document.getElementById('r-rating')?.value||5);
  const comment = document.getElementById('r-comment')?.value?.trim();
  if (!comment) { toast('Please write a comment','error'); return; }
  const products = DB.getProducts();
  const p = products.find(x=>x._id===pid);
  if (!p) return;
  if ((p.reviews||[]).some(r=>r.userId===u._id)) { toast('You already reviewed this product','error'); return; }
  p.reviews = p.reviews||[];
  p.reviews.push({ userId:u._id, name:u.name, rating, comment, createdAt:new Date().toISOString() });
  p.numReviews = p.reviews.length;
  p.rating = p.reviews.reduce((s,r)=>s+r.rating,0)/p.reviews.length;
  DB.saveProducts(products);
  toast('Review added! ⭐','success');
  renderDetail(p);
}
