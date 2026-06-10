// ═══════════════════════════════════════════════════════════════
//  home.js
// ═══════════════════════════════════════════════════════════════
const BANNERS = [
  { bg:'linear-gradient(135deg,#1a237e,#2874f0)', title:'Big Billion Sale',   sub:'Up to 80% off on Electronics',    cta:'Shop Electronics', cat:'Electronics',    accent:'#ffe500', atc:'#2874f0' },
  { bg:'linear-gradient(135deg,#880e4f,#e91e63)', title:'Fashion Festival',   sub:'Trending styles at best prices',  cta:'Shop Fashion',     cat:'Fashion',        accent:'#fff',    atc:'#e91e63' },
  { bg:'linear-gradient(135deg,#1b5e20,#43a047)', title:'Home Makeover',      sub:'Transform your home for less',    cta:'Shop Home',        cat:'Home & Kitchen', accent:'#ffe500', atc:'#2874f0' },
];
let _bi = 0, _bt = null;

register('home', () => {
  const all      = DB.getProducts().filter(p=>p.isActive);
  const featured = all.filter(p=>p.isFeatured).slice(0,4);
  const best     = all.filter(p=>p.badge==='Best Seller').slice(0,4);
  const deals    = all.filter(p=>p.badge?.includes('Off')||p.badge==='Hot Deal').slice(0,4);

  document.getElementById('app').innerHTML = `
    <div style="background:var(--bg);min-height:100vh">
      <div id="hero-slot"></div>
      <div class="container">
        <!-- Category tiles -->
        <div class="section">
          <div style="display:grid;grid-template-columns:repeat(5,1fr);gap:16px">
            ${[{l:'Electronics',e:'📱',c:'#e3f2fd'},{l:'Fashion',e:'👗',c:'#fce4ec'},{l:'Home & Kitchen',e:'🏠',c:'#f3e5f5'},{l:'Sports',e:'⚽',c:'#e8f5e9'},{l:'Books',e:'📚',c:'#fff8e1'}].map(cat=>`
              <button onclick="navigate('products',{category:'${cat.l}'})" style="display:flex;flex-direction:column;align-items:center;gap:8px;padding:16px 8px;background:${cat.c};border:none;border-radius:8px;cursor:pointer;transition:transform .2s" onmouseover="this.style.transform='scale(1.05)'" onmouseout="this.style.transform='scale(1)'">
                <span style="font-size:32px">${cat.e}</span>
                <span style="font-size:13px;font-weight:700">${cat.l}</span>
              </button>`).join('')}
          </div>
        </div>

        ${sectionHtml('Best Sellers','#ff9f00',best)}
        ${sectionHtml('Hot Deals','#ff6161',deals)}
        ${sectionHtml('Featured Products','var(--blue)',featured)}

        <!-- Trust badges -->
        <div class="section">
          <div class="trust-grid">
            ${[{e:'🚚',t:'Free Delivery',s:'Orders above ₹499'},{e:'↩️',t:'Easy Returns',s:'10-day hassle-free'},{e:'✅',t:'100% Genuine',s:'Verified products'},{e:'⚡',t:'Fast Delivery',s:'Same day available'}].map(b=>`
              <div style="display:flex;align-items:center;gap:14px">
                <span style="font-size:28px">${b.e}</span>
                <div>
                  <div style="font-size:14px;font-weight:700">${b.t}</div>
                  <div style="font-size:12px;color:var(--gray)">${b.s}</div>
                </div>
              </div>`).join('')}
          </div>
        </div>
      </div>
    </div>`;

  renderHero(featured);
  clearInterval(_bt);
  _bt = setInterval(() => { _bi = (_bi+1)%BANNERS.length; renderHero(featured); }, 4500);
});

function sectionHtml(title, color, items) {
  if (!items.length) return '';
  return `
    <div class="section">
      <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:20px">
        <h2 style="font-family:'Playfair Display',serif;font-size:22px;font-weight:800;color:${color}">${title}</h2>
        <span onclick="navigate('products')" style="color:${color};font-size:13px;font-weight:700;border:1.5px solid ${color};padding:7px 18px;border-radius:4px;cursor:pointer">View All</span>
      </div>
      <div class="grid-4">${items.map(productCardHtml).join('')}</div>
    </div>`;
}

function renderHero(featured) {
  const b   = BANNERS[_bi];
  const img = featured[_bi]?.images?.[0]?.url || '';
  const slot = document.getElementById('hero-slot');
  if (!slot) return;
  slot.innerHTML = `
    <div style="background:${b.bg};padding:40px 0;margin-bottom:16px">
      <div class="container">
        <div class="hero-inner">
          <div>
            <span style="background:rgba(255,255,255,.15);color:#fff;font-size:11px;font-weight:700;padding:4px 12px;border-radius:20px;letter-spacing:1px;text-transform:uppercase;margin-bottom:12px;display:inline-block">Limited Time</span>
            <h1 style="font-family:'Playfair Display',serif;font-size:46px;font-weight:900;color:#fff;margin:0 0 12px;line-height:1.1">${b.title}</h1>
            <p style="color:rgba(255,255,255,.85);font-size:18px;margin:0 0 28px">${b.sub}</p>
            <button onclick="navigate('products',{category:'${b.cat}'})" style="background:${b.accent};color:${b.atc};padding:13px 32px;border:none;border-radius:4px;font-size:15px;font-weight:800;cursor:pointer">${b.cta}</button>
          </div>
          <div style="display:flex;justify-content:center">
            ${img?`<img src="${img}" alt="" style="max-height:240px;border-radius:12px;box-shadow:0 20px 60px rgba(0,0,0,.3)" onerror="this.style.display='none'">`:''}
          </div>
        </div>
        <div class="hero-dots">
          ${BANNERS.map((_,i)=>`<button class="hero-dot${i===_bi?' active':''}" style="width:${i===_bi?24:8}px;background:${i===_bi?'#fff':'rgba(255,255,255,.4)'}" onclick="setHero(${i})"></button>`).join('')}
        </div>
      </div>
    </div>`;
}

function setHero(i) {
  _bi = i;
  clearInterval(_bt);
  const featured = DB.getProducts().filter(p=>p.isFeatured).slice(0,4);
  renderHero(featured);
  _bt = setInterval(() => { _bi = (_bi+1)%BANNERS.length; renderHero(featured); }, 4500);
}
