/* ============ Page renderers ============ */
(function(){
"use strict";
const el = (tag, cls, html)=>{ const e=document.createElement(tag); if(cls) e.className=cls; if(html!=null) e.innerHTML=html; return e; };
const crumb = (items)=> `<nav class="crumbs" aria-label="breadcrumb">`+
  items.map((it,i)=> it.href?`<a href="${it.href}">${esc(it.t)}</a>`:`<span aria-current="page">${esc(it.t)}</span>`)
  .join('<span class="sep">›</span>') + `</nav>`;
const pageHead = (title, crumbs)=> `<div class="page-head"><div class="container"><h1>${esc(title)}</h1>${crumbs?crumb(crumbs):''}</div></div>`;
const sec = (title, sub, moreRoute, inner)=> `
  <section class="section"><div class="container">
    <div class="section-head"><div><h2>${esc(title)}</h2>${sub?`<p style="color:var(--ink-3);font-size:var(--fs-sm)">${esc(sub)}</p>`:''}</div>
    ${moreRoute?`<a class="more-link" href="#" onclick="Router.go(Router.langPath('${moreRoute}'));return false;">${t('common.viewAll')}<span class="arr">→</span></a>`:''}</div>
    ${inner}</div></section>`;

function stars(r){ const f=Math.round(r); return `<span class="stars" aria-hidden="true">${'★'.repeat(f)}${'☆'.repeat(5-f)}</span>`; }
function priceHTML(p){ return `<div class="p-price"><span class="now">${fmt(p.price)}</span>${p.oldPrice?`<span class="was">${fmt(p.oldPrice)}</span>`:''}</div>`; }
function offPct(p){ return p.oldPrice? Math.round((1-p.price/p.oldPrice)*100) : 0; }
function badgeHTML(p){
  const out = p.stock!=null && p.stock<=0;
  if(out) return `<span class="p-badge out">${t('card.out')}</span>`;
  const b=[];
  if(p.badge==='new') b.push(`<span class="p-badge new">${t('card.new')}</span>`);
  if(offPct(p)>0) b.push(`<span class="p-badge sale">-${offPct(p)}% ${t('common.off')}</span>`);
  if(p.stock!=null && p.stock<=5) b.push(`<span class="p-badge low">${t('card.low')}</span>`);
  return b.join('');
}
function catName(id){ const c=DATA.categories.find(x=>x.id===id); return c?P(c,'name'):id; }

function card(p){
  const wished = state.wish.includes(p.id);
  return `<article class="p-card">
    <div class="p-media" onclick="Router.goProduct(${p.id})">
      ${badgeHTML(p)}
      <button class="p-fav ${wished?'active':''}" data-fav="${p.id}" aria-label="${t('nav.wishlist')}">
        <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/></svg>
      </button>
      <img class="main" src="${p.images[0]}" alt="${esc(P(p,'name'))}" loading="lazy" width="700" height="700">
      ${p.images[1]?`<img class="alt" src="${p.images[1]}" alt="" loading="lazy">`:''}
    </div>
    <div class="p-info">
      <span class="p-cat">${esc(catName(p.cat))}</span>
      <h3 class="p-name" onclick="Router.goProduct(${p.id})">${esc(P(p,'name'))}</h3>
      <div class="p-rating">${stars(p.rating)} <span>(${p.reviews})</span></div>
      ${priceHTML(p)}
      <div class="p-actions">
        <button class="btn btn-primary" data-add="${p.id}" ${p.stock<=0?'disabled':''}>${p.stock<=0?t('card.outLbl'):t('card.addToCart')}</button>
      </div>
    </div></article>`;
}
window._card = card;

function wireGrid(root){
  root.querySelectorAll('[data-add]').forEach(b=> b.addEventListener('click', e=>{
    e.stopPropagation(); addToCart(+b.dataset.add, 1, null, {openCart:true});
  }));
  root.querySelectorAll('[data-fav]').forEach(b=> b.addEventListener('click', e=>{
    e.stopPropagation(); toggleWish(+b.dataset.fav);
  }));
}

/* ================= HOME ================= */
Pages.home = function(){
  const live = b=> b.active && (!b.from||b.from<=new Date().toISOString().slice(0,10)) && (!b.to||b.to>=new Date().toISOString().slice(0,10));
  const banners = DATA.banners.filter(live);
  const featured = DATA.products.filter(p=>p.badge==='sale').slice(0,4);
  const deals = [...DATA.products].filter(p=>offPct(p)>0).sort((a,b)=>offPct(b)-offPct(a)).slice(0,4);
  const fresh = [...DATA.products].sort((a,b)=>b.created.localeCompare(a.created)).slice(0,4);
  const wrap = el('div','page');
  wrap.innerHTML = `
  <div class="container hero">
    <div class="slider" id="heroSlider">
      <div class="slides">${banners.map(b=>`
        <div class="slide">
          <picture><source media="(max-width:700px)" srcset="${b.imgM}"><img src="${b.img}" alt="${esc(P(b,'title'))}"></picture>
          <div class="veil" style="opacity:${b.overlay}"></div>
          <div class="slide-content ${b.align}">
            <h2>${esc(P(b,'title'))}</h2><p>${esc(P(b,'sub'))}</p>
            <a class="btn btn-primary btn-lg" href="#" onclick="location.hash='${b.link}'.replace('{LANG}','${LANG}');return false;">${esc(P(b,'btn'))}</a>
          </div></div>`).join('')}
      </div>
      <button class="slider-arrow prev" aria-label="prev">‹</button>
      <button class="slider-arrow next" aria-label="next">›</button>
      <div class="slider-dot">${banners.map((_,i)=>`<button data-d="${i}" class="${i===0?'active':''}" aria-label="slide ${i+1}"></button>`).join('')}</div>
    </div>
  </div>

  <div class="trust-bar"><div class="container"><div class="trust-items">
    ${[['🚚','trust.deliveryT','trust.deliveryD'],['💵','trust.codT','trust.codD'],['💬','trust.supportT','trust.supportD'],['↩️','trust.returnT','trust.returnD']]
      .map(([i,a,b])=>`<div class="trust-item"><div class="t-ico">${i}</div><strong>${t(a)}</strong><span>${t(b)}</span></div>`).join('')}
  </div></div></div>

  ${sec(t('nav.categories'), null, null, `<div class="cat-grid">${DATA.categories.map(c=>`
    <a class="cat-tile" href="#" onclick="Router.goCat('${c.id}');return false;">
      <div class="c-ico">${c.ico}</div><h3>${esc(P(c,'name'))}</h3><span>${c.count} ${t('cart.items')}</span></a>`).join('')}</div>`)}

  ${sec(t('home.featured'), t('home.featuredSub'), 'categories', `<div class="prod-grid">${featured.map(card).join('')}</div>`)}
  ${sec(t('home.deals'), t('home.dealsSub'), 'categories', `<div class="prod-grid">${deals.map(card).join('')}</div>`)}
  ${sec(t('home.new'), t('home.newSub'), 'categories', `<div class="prod-grid">${fresh.map(card).join('')}</div>`)}

  ${sec(t('home.reviewsTitle'), null, null, `<div class="prod-grid" style="grid-template-columns:repeat(auto-fill,minmax(280px,1fr))">
    ${DATA.reviews.slice(0,4).map(r=>{const p=DATA.products.find(x=>x.id===r.pid);return `
      <div class="p-card" style="padding:var(--s4)"><div class="p-rating">${stars(r.r)}</div>
      <p style="color:var(--ink-2);font-size:var(--fs-sm);line-height:1.8;margin-block:8px">"${esc(P(r,'d'))}"</p>
      <div style="font-weight:700;font-size:var(--fs-sm)">${esc(P(r,'n'))}</div>
      <div style="font-size:var(--fs-xs);color:var(--ink-3)">${esc(p?P(p,'name'):'')} • ${t('rv.verified')}</div></div>`;}).join('')}
  </div>`)}

  <section class="section"><div class="container">
    <div style="background:var(--gradient);border-radius:var(--r-lg);padding:var(--s7);text-align:center">
      <h2 style="font-size:var(--fs-2xl);color:var(--ink)">${t('news.title')}</h2>
      <p style="color:var(--ink-2);margin-block:8px var(--s4)">${t('news.desc')}</p>
      <form id="homeNews" style="display:flex;gap:8px;max-width:420px;margin-inline:auto;flex-wrap:wrap;justify-content:center">
        <input type="email" required placeholder="${t('news.ph')}" style="flex:1;min-width:220px;padding:12px 18px;border:none;border-radius:var(--r-full)">
        <button class="btn btn-dark">${t('news.btn')}</button>
      </form>
    </div>
  </div></section>`;
  return wrap;
};

/* Slider init runs after render */
function initSlider(){
  const s = $('#heroSlider'); if(!s) return;
  const slides = s.querySelector('.slides');
  const dots = s.querySelectorAll('.slider-dot button');
  let i = 0, timer = null; const N = dots.length;
  // Direction-aware: LTR slides sit to the right (translate negative),
  // RTL flex lays them to the LEFT, so advancing needs a POSITIVE translate
  // (negative used to push every slide off-screen leaving a black box).
  const go = n=>{ i=(n+N)%N; const pct = i*100 * (LANG==='en' ? -1 : 1); slides.style.translate = `${pct}% 0`; dots.forEach((d,k)=>d.classList.toggle('active',k===i)); };
  const auto = ()=>{ clearInterval(timer); timer = setInterval(()=>go(i+1), DATA.sliderMs); };
  s.querySelector('.next').addEventListener('click', ()=>{go(i+1);auto();});
  s.querySelector('.prev').addEventListener('click', ()=>{go(i-1);auto();});
  dots.forEach((d,k)=> d.addEventListener('click', ()=>{go(k);auto();}));
  // swipe
  let x0=null;
  s.addEventListener('touchstart', e=> x0=e.touches[0].clientX, {passive:true});
  s.addEventListener('touchend', e=>{ if(x0==null)return; const dx=e.changedTouches[0].clientX-x0;
    if(Math.abs(dx)>40){ go(i + (dx<0?1:-1)); auto(); } x0=null; }, {passive:true});
  auto();
}

/* ================= CATEGORY / SEARCH ================= */
function catalogPage(opts){
  const r = state.route;
  const isSearch = opts.mode==='search';
  const q = isSearch ? (r.params.q||'') : '';
  let items = isSearch ? searchProducts(q) : DATA.products.slice();
  const f = catalogFilter;
  if(f.cats.size) items = items.filter(p=>f.cats.has(p.cat));
  if(f.avail==='in') items = items.filter(p=>p.stock>0);
  if(f.avail==='out') items = items.filter(p=>p.stock<=0);
  if(f.rate) items = items.filter(p=>p.rating>=f.rate);
  if(f.min!=null) items = items.filter(p=>p.price>=f.min);
  if(f.max!=null) items = items.filter(p=>p.price<=f.max);
  if(f.active.length){
    items = items.filter(p=> offPct(p)>=+f.active[0] && p.rating>=(+f.active[1]) && (f.active[2]==='in'? p.stock>0 : true));
  }
  const sorters = {
    new:(a,b)=>b.created.localeCompare(a.created),
    priceAsc:(a,b)=>a.price-b.price, priceDesc:(a,b)=>b.price-a.price,
    rating:(a,b)=>b.rating-a.rating, discount:(a,b)=>offPct(b)-offPct(a)
  };
  items.sort(sorters[f.sort] || sorters.new);

  const wrap = el('div','page');
  const title = isSearch ? `${t('search.results')} "${esc(q)}"` : (r.param? catName(r.param) : t('cat.title'));
  wrap.innerHTML = `
    ${pageHead(title, [{t:t('nav.home'),href:Router.langPath('home')},{t:title}])}
    <section class="section" style="padding-block-start:var(--s5)"><div class="container">
      <div class="cat-layout">
        <aside class="filters" aria-label="${t('cat.filters')}">
          <div class="f-group"><h3>${t('cat.filters')}</h3><div class="f-opts">
            <label class="f-opt"><input type="checkbox" data-cat="all" ${f.cats.size?'':'checked'}> ${t('cat.all')}</label>
            ${DATA.categories.map(c=>`<label class="f-opt"><input type="checkbox" data-cat="${c.id}" ${f.cats.has(c.id)?'checked':''}> ${c.ico} ${esc(P(c,'name'))} <span class="cnt">${c.count}</span></label>`).join('')}
          </div></div>
          <div class="f-group"><h3>${t('cat.price')}</h3>
            <div class="price-inputs"><input type="number" id="fMin" placeholder="${t('cat.from')}" value="${f.min??''}" min="0">
            <span>—</span><input type="number" id="fMax" placeholder="${t('cat.to')}" value="${f.max??''}" min="0"></div>
          </div>
          <div class="f-group"><h3>${t('cat.avail')}</h3><div class="f-opts">
            <label class="f-opt"><input type="radio" name="av" value="all" ${f.avail==='all'?'checked':''}> ${t('cat.all')}</label>
            <label class="f-opt"><input type="radio" name="av" value="in" ${f.avail==='in'?'checked':''}> ${t('cat.instock')}</label>
            <label class="f-opt"><input type="radio" name="av" value="out" ${f.avail==='out'?'checked':''}> ${t('cat.outstock')}</label>
          </div></div>
          <div class="f-group"><h3>${t('cat.rating')}</h3><div class="f-opts">
            ${[4,3,0].map(v=>`<label class="f-opt"><input type="radio" name="rt" value="${v}" ${f.rate===v?'checked':''}> ${stars(v||0)} ${v?t('cat.stars',{n:v}):t('cat.all')}</label>`).join('')}
          </div></div>
          <button class="btn btn-ghost btn-block" id="fReset">✕ ${t('cat.reset')}</button>
        </aside>
        <div>
          <div class="cat-toolbar">
            <span class="count" id="resCount"></span>
            <select id="sortSel" aria-label="${t('cat.sort')}">
              ${[['new',t('cat.sortNew')],['priceAsc',t('cat.sortPriceAsc')],['priceDesc',t('cat.sortPriceDesc')],['rating',t('cat.sortRating')],['discount',t('cat.sortDiscount')]]
                .map(([v,l])=>`<option value="${v}" ${f.sort===v?'selected':''}>${l}</option>`).join('')}
            </select>
          </div>
          ${items.length? `<div class="prod-grid" id="catGrid"></div>
            <div style="text-align:center;margin-block-start:var(--s5)" id="moreWrap"><button class="btn btn-outline" id="moreBtn">${t('cat.more')}</button></div>`
          : `<div class="no-results"><div class="big">🔍</div><h3>${t('cat.noRes')}</h3><p>${t('cat.noResD')}</p>
             <button class="btn btn-primary" id="noResReset">${t('cat.reset')}</button></div>`}
        </div>
      </div>
    </div></section>`;
  wrap._items = items; wrap._isSearch = isSearch;
  return wrap;
}

const catalogFilter = {cats:new Set(), avail:'all', rate:0, min:null, max:null, sort:'new', active:[]};
window.catalogFilter = catalogFilter;

/* ================= PRODUCT ================= */
Pages.product = function(r){
  const p = DATA.products.find(x=>x.id===+r.param);
  if(!p) return Pages._404(r);
  pushRecent(p.id); track('view_product',{id:p.id, price:p.price});
  const revs = DATA.reviews.filter(x=>x.pid===p.id);
  const related = DATA.products.filter(x=>x.cat===p.cat && x.id!==p.id).slice(0,4);
  const recent = state.recent.filter(id=>id!==p.id).map(id=>DATA.products.find(x=>x.id===id)).filter(Boolean).slice(0,4);
  const hasColors = !!p.variants?.colors?.length, hasSizes = !!p.variants?.sizes?.length;
  const wrap = el('div','page');
  wrap.innerHTML = `
    <div class="container" style="padding-block-start:var(--s4)">${crumb([
      {t:t('nav.home'),href:Router.langPath('home')},
      {t:t('nav.categories'),href:Router.langPath('categories')},
      {t:catName(p.cat),href:Router.langPath('category/'+p.cat)},
      {t:P(p,'name')}])}</div>
    <section class="section" style="padding-block-start:var(--s5)"><div class="container"><div class="pd">
      <div class="pd-gallery">
        <div class="pd-main" id="pdMain"><img src="${p.images[0]}" alt="${esc(P(p,'name'))}"></div>
        <div class="pd-thumbs">${p.images.map((im,i)=>`<button class="pd-thumb ${i===0?'active':''}" data-i="${i}"><img src="${im}" alt=""></button>`).join('')}</div>
        <span style="font-size:var(--fs-xs);color:var(--ink-3);display:block;text-align:center;margin-block-start:6px">${t('prod.zoomHint')}</span>
      </div>
      <div class="pd">
        <div class="pd-meta">${[catName(p.cat), p.sku].map(x=>`<span class="pd-tag">${esc(x)}</span>`).join('')}</div>
        <h1>${esc(P(p,'name'))}</h1>
        <div class="pd-rating">${stars(p.rating)} <strong>${p.rating}</strong> <span style="color:var(--ink-3)">(${p.reviews} ${t('prod.reviews','').replace(/\s*\(.*\)/,'')||''})</span></div>
        <div class="pd-price"><span class="now">${fmt(p.price)}</span>
          ${p.oldPrice?`<span class="was">${fmt(p.oldPrice)}</span><span class="save">-${offPct(p)}%</span>`:''}</div>
        <div class="pd-stock ${p.stock<=0?'out':p.stock<=5?'low':'in'}"><span class="dot"></span>
          ${p.stock<=0? t('prod.out') : p.stock<=5? t('prod.left',{n:p.stock}) : t('prod.in')}</div>
        <p class="pd-short">${esc(P(p,'short'))}</p>
        ${hasColors?`<div class="v-group"><span class="v-label">${t('prod.color')}: <b id="lblColor"></b></span>
          <div class="v-opts" id="colorOpts">${p.variants.colors.map((c,i)=>
            `<button class="v-opt ${i===0?'sel':''}" data-i="${i}" data-stock="${c.stock}"><span style="display:inline-block;width:14px;height:14px;border-radius:50%;background:${c.hex};border:1px solid var(--line);vertical-align:middle;margin-inline-end:6px"></span>${esc(P(c,'n'))}</button>`).join('')}</div></div>`:''}
        ${hasSizes?`<div class="v-group"><span class="v-label">${t('prod.size')}: <b id="lblSize"></b></span>
          <div class="v-opts" id="sizeOpts">${p.variants.sizes.map((s,i)=>
            `<button class="v-opt ${i===0?'sel':''}" data-i="${i}" data-stock="${s.stock}">${esc(P(s,'n'))}</button>`).join('')}</div></div>`:''}
        <div class="qty-row"><span style="font-weight:700">${t('common.qty')}</span>
          <span class="qty-ctl"><button id="qMinus">−</button><input id="qVal" type="number" value="1" min="1" max="99"><button id="qPlus">+</button></span></div>
        <div class="pd-cta">
          <button class="btn btn-primary btn-lg" id="pdAdd" ${p.stock<=0?'disabled':''}>🛒 ${t('prod.addToCart')}</button>
          <button class="btn btn-dark btn-lg" id="pdBuy" ${p.stock<=0?'disabled':''}>⚡ ${t('prod.buyNow')}</button>
        </div>
        <div class="pd-perks">
          ${[['✅','prod.perk1'],['🚚','prod.perk2'],['↩️','prod.perk3'],['💵','prod.perk4']].map(([i,k])=>`<div class="perk"><span class="pi">${i}</span>${t(k)}</div>`).join('')}
        </div>
        <div class="pd-share"><span style="font-size:var(--fs-sm);color:var(--ink-3)">${t('prod.share')}:</span>
          <button class="share-btn" id="shCopy" aria-label="copy">🔗</button>
          <a class="share-btn" target="_blank" rel="noopener" href="https://wa.me/?text=${encodeURIComponent(P(p,'name'))}" aria-label="WhatsApp">💬</a>
          <a class="share-btn" target="_blank" rel="noopener" href="https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(location.href)}" aria-label="Facebook">f</a>
          <a class="share-btn" target="_blank" rel="noopener" href="https://twitter.com/intent/tweet?text=${encodeURIComponent(P(p,'name'))}" aria-label="X">𝕏</a>
        </div>
      </div>
    </div>

    <div class="tabs">
      <div class="tab-list" role="tablist">
        <button class="tab-btn active" role="tab" data-tab="desc">${t('prod.desc')}</button>
        <button class="tab-btn" role="tab" data-tab="specs">${t('prod.specs')}</button>
        <button class="tab-btn" role="tab" data-tab="del">${t('prod.delivery')}</button>
        <button class="tab-btn" role="tab" data-tab="revs">${t('prod.reviews',{n:revs.length})}</button>
      </div>
      <div class="tab-panel active" id="tp-desc"><p style="line-height:2;color:var(--ink-2)">${esc(P(p,'desc'))}</p></div>
      <div class="tab-panel" id="tp-specs"><table class="spec-table"><tbody>
        ${Object.entries(P(p,'specs')||{}).map(([k,v])=>`<tr><th>${esc(k)}</th><td>${esc(v)}</td></tr>`).join('')}
      </tbody></table></div>
      <div class="tab-panel" id="tp-del"><ul style="line-height:2.1;color:var(--ink-2);padding-inline-start:22px">
        <li>${t('trust.deliveryT')} — ${t('trust.deliveryD')}</li>
        <li>${t('trust.codT')} — ${t('trust.codD')}</li>
        <li>${t('trust.returnT')} — ${t('trust.returnD')}</li>
        <li>${esc(P(DATA.settings,'hours'))}</li></ul>
        <a class="more-link" href="#" onclick="Router.go(Router.langPath('delivery'));return false;">${t('f.delivery.title')} →</a></div>
      <div class="tab-panel" id="tp-revs">${revs.length? revs.map(rv=>`
        <div class="review"><div class="review-head"><span class="stars">${'★'.repeat(rv.r)}${'☆'.repeat(5-rv.r)}</span>
          <strong>${esc(P(rv,'n'))}</strong><span style="font-size:var(--fs-xs);color:var(--ok)">✔ ${t('rv.verified')}</span></div>
          <p>${esc(P(rv,'d'))}</p></div>`).join('')
        : `<p style="color:var(--ink-3)">${t('prod.noReviews')}</p><p style="color:var(--ink-3)">${t('prod.firstReview')}</p>`}</div>
    </div>

    ${related.length?`<section class="section"><div class="section-head"><h2>${t('prod.related')}</h2></div>
      <div class="prod-grid">${related.map(card).join('')}</div></section>`:''}
    ${recent.length?`<section class="section" style="padding-block-end:var(--s7)"><div class="section-head"><h2>${t('prod.recent')}</h2></div>
      <div class="prod-grid">${recent.map(card).join('')}</div></section>`:''}
    </div></section>

    <div class="sticky-atc" id="stickyAtc">
      <img src="${p.images[0]}" alt="" style="width:46px;height:46px;border-radius:8px;object-fit:cover">
      <div class="sa-info"><div class="sa-name">${esc(P(p,'name'))}</div><div class="sa-price">${fmt(p.price)}</div></div>
      <button class="btn btn-primary" id="pdAdd2" ${p.stock<=0?'disabled':''}>${t('card.addToCart')}</button>
    </div>`;
  wrap._p = p;
  return wrap;
};

function wireProduct(root){
  const p = root._p;
  const sel = {color:0, size:0};
  const refreshLbl = ()=>{
    const lc=$('#lblColor'), ls=$('#lblSize');
    if(lc) lc.textContent = P(p.variants.colors[sel.color],'n');
    if(ls) ls.textContent = P(p.variants.sizes[sel.size],'n');
  };
  root.querySelectorAll('#colorOpts .v-opt').forEach(b=> b.addEventListener('click', ()=>{
    root.querySelectorAll('#colorOpts .v-opt').forEach(x=>x.classList.remove('sel'));
    b.classList.add('sel'); sel.color=+b.dataset.i;
    const imgIdx = p.variants.colors[sel.color].img ?? sel.color;
    $('#pdMain img', root).src = p.images[Math.min(imgIdx, p.images.length-1)];
    refreshLbl();
  }));
  root.querySelectorAll('#sizeOpts .v-opt').forEach(b=> b.addEventListener('click', ()=>{
    root.querySelectorAll('#sizeOpts .v-opt').forEach(x=>x.classList.remove('sel'));
    b.classList.add('sel'); sel.size=+b.dataset.i; refreshLbl();
  }));
  refreshLbl();
  // qty
  const qv = $('#qVal', root);
  $('#qMinus',root).addEventListener('click', ()=> qv.value=Math.max(1,+qv.value-1));
  $('#qPlus',root).addEventListener('click', ()=> qv.value=Math.min(99,+qv.value+1));
  // gallery
  root.querySelectorAll('.pd-thumb').forEach(t=> t.addEventListener('click', ()=>{
    root.querySelectorAll('.pd-thumb').forEach(x=>x.classList.remove('active'));
    t.classList.add('active'); $('#pdMain img',root).src = p.images[+t.dataset.i];
  }));
  const main = $('#pdMain', root);
  main.addEventListener('mousemove', e=>{
    const r = main.getBoundingClientRect();
    const x=(e.clientX-r.left)/r.width*100, y=(e.clientY-r.top)/r.height*100;
    const img=main.querySelector('img'); img.style.transformOrigin=`${x}% ${y}%`;
  });
  main.addEventListener('mouseenter', ()=> main.classList.add('zooming'));
  main.addEventListener('mouseleave', ()=> main.classList.remove('zooming'));
  main.addEventListener('click', ()=>{
    openModal(`<div class="lightbox" style="position:static;background:transparent;display:block"><img src="${main.querySelector('img').src}" alt=""></div>`);
  });
  // add / buy
  const variant = ()=> hasColors||hasSizes ? {color:hasColors?sel.color:undefined, size:hasSizes?sel.size:undefined} : null;
  const doAdd = (open)=>{ addToCart(p.id, Math.max(1,+qv.value||1), variant(), {openCart:open}); };
  $('#pdAdd',root).addEventListener('click', ()=>doAdd(true));
  $('#pdAdd2',root)?.addEventListener('click', ()=>doAdd(true));
  $('#pdBuy',root).addEventListener('click', ()=>{ doAdd(false); track('begin_checkout',{id:p.id}); Router.go(Router.langPath('checkout')); });
  // share copy
  $('#shCopy',root).addEventListener('click', ()=>{
    navigator.clipboard?.writeText(location.href).then(()=>toast(t('common.copied'),'ok')).catch(()=>{});
  });
  // tabs
  root.querySelectorAll('.tab-btn').forEach(b=> b.addEventListener('click', ()=>{
    root.querySelectorAll('.tab-btn').forEach(x=>x.classList.remove('active'));
    root.querySelectorAll('.tab-panel').forEach(x=>x.classList.remove('active'));
    b.classList.add('active'); root.querySelector('#tp-'+b.dataset.tab).classList.add('active');
  }));
  wireGrid(root);
}

/* ================= CART PAGE ================= */
Pages.cart = function(){
  const wrap = el('div','page');
  const sub = cartSubtotal();
  const disc = couponDiscount(sub);
  const th = DATA.settings.freeShipThreshold;
  const left = Math.max(0, th-sub), pct = Math.min(100, Math.round(sub/th*100));
  if(!state.cart.length){
    wrap.innerHTML = pageHead(t('cart.title'),[{t:t('nav.home'),href:Router.langPath('home')},{t:t('cart.title')}]) +
    `<div class="container" style="padding-block:var(--s7)"><div class="no-results"><div class="big">🛒</div>
      <h3>${t('cart.empty')}</h3><p>${t('cart.emptyD')}</p>
      <button class="btn btn-primary btn-lg" onclick="Router.go(Router.langPath('categories'))">${t('cart.shop')}</button></div></div>`;
    return wrap;
  }
  wrap.innerHTML = pageHead(t('cart.title'),[{t:t('nav.home'),href:Router.langPath('home')},{t:t('cart.title')}]) +
  `<section class="section" style="padding-block-start:var(--s5)"><div class="container"><div class="cart-layout">
    <div>
      <table class="cart-table"><thead><tr>
        <th>${t('cart.item')}</th><th>${t('common.qty')}</th><th>${t('common.total')}</th><th></th></tr></thead>
        <tbody id="cartRows"></tbody></table>
      <div style="display:flex;gap:12px;margin-block-start:var(--s4);flex-wrap:wrap">
        <button class="btn btn-ghost" onclick="Router.go(Router.langPath('categories'))">← ${t('cart.continue')}</button>
        <button class="btn btn-ghost" id="clearCart" style="color:var(--err)">🗑 ${t('cart.remove')} (${cartCount()} ${cartCount()===1?t('cart.item'):t('cart.items')})</button>
      </div>
    </div>
    <aside><div class="summary">
      <h3>${t('cart.summary')}</h3>
      <div class="ship-progress"><span class="lbl">${left>0? t('cart.freeShipLeft',{n:fmt(left)}) : t('cart.freeShipDone')}</span>
        <div class="bar"><div class="fill" style="width:${pct}%"></div></div></div>
      <div id="cartSummaryRows"></div>
      <div class="coupon-row"><input id="couponInput" placeholder="${t('cart.couponPh')}" value="${state.coupon||''}">
        <button class="btn btn-outline btn-sm" id="couponBtn">${t('cart.couponBtn')}</button></div>
      <button class="btn btn-primary btn-block btn-lg" onclick="track('begin_checkout',{});Router.go(Router.langPath('checkout'))">${t('cart.checkout')} →</button>
      <div class="note-box">💵 ${t('trust.codD')} • ↩️ ${t('trust.returnT')}</div>
    </div></aside>
  </div></div></section>`;
  return wrap;
};

function paintCartRows(root){
  const rows = $('#cartRows', root);
  const sumRows = $('#cartSummaryRows', root);
  if(!rows) return;
  rows.innerHTML = state.cart.map(i=>{
    const p = DATA.products.find(x=>x.id===i.id); if(!p) return '';
    const parts = [];
    if(i.color!=null && p.variants?.colors?.[i.color]) parts.push(P(p.variants.colors[i.color],'n'));
    if(i.size!=null && p.variants?.sizes?.[i.size]) parts.push(P(p.variants.sizes[i.size],'n'));
    return `<tr data-id="${p.id}">
      <td><div class="ci-prod"><img src="${p.images[i.color??0]||p.images[0]}" alt="" onclick="Router.goProduct(${p.id})">
        <div><div class="ci-name" onclick="Router.goProduct(${p.id})">${esc(P(p,'name'))}</div>
        ${parts.length?`<div class="ci-var">${esc(parts.join(' • '))}</div>`:''}
        <div class="ci-var" style="color:var(--orange);font-weight:700">${fmt(p.price)}</div></div></div></td>
      <td><span class="qty-ctl"><button data-act="minus">−</button><input value="${i.qty}" readonly><button data-act="plus">+</button></span></td>
      <td><strong>${fmt(p.price*i.qty)}</strong></td>
      <td><button class="mc-remove" data-act="rm" aria-label="${t('cart.remove')}">✕</button></td></tr>`;
  }).join('');
  const sub = cartSubtotal(), disc = couponDiscount(sub);
  const zoneId = LS.get('fx_zone', null)||'tripoli';
  const ship = shippingFor(sub, zoneId);
  const c = couponState();
  sumRows.innerHTML = `
    <div class="s-row"><span>${t('common.subtotal')}</span><span>${fmt(sub)}</span></div>
    ${disc?`<div class="s-row" style="color:var(--ok)"><span>${t('common.discount')} (${c.code})</span><span>−${fmt(disc)}</span></div>`:''}
    <div class="s-row"><span>${t('common.shipping')}</span><span class="${ship===0?'free':''}">${ship===0?t('common.free'):fmt(ship)}</span></div>
    <div class="s-row total"><span>${t('common.total')}</span><span class="val">${fmt(Math.max(0,sub-disc+ship))}</span></div>`;
  rows.querySelectorAll('[data-act]').forEach(b=> b.addEventListener('click', ()=>{
    const id = +b.closest('tr').dataset.id, act=b.dataset.act;
    const it = state.cart.find(x=>x.id===id);
    if(act==='rm'){ state.cart = state.cart.filter(x=>x!==it); toast(t('cart.removed')); }
    else { it.qty += act==='plus'?1:-1; if(it.qty<1) state.cart = state.cart.filter(x=>x!==it); }
    saveCart(); Router.render(true);
  }));
  $('#clearCart', root)?.addEventListener('click', ()=>{ state.cart=[]; saveCart(); Router.render(true); });
  // coupon
  const cbtn = $('#couponBtn', root);
  if(cbtn) cbtn.addEventListener('click', ()=>{
    const res = applyCoupon($('#couponInput',root).value);
    if(res.ok){ toast(t('cart.couponOk',{c:res.c.code}),'ok'); }
    else toast(res.msg,'err');
    Router.render(true);
  });
}

/* ================= CHECKOUT ================= */
Pages.checkout = function(){
  if(!state.cart.length){
    const w = el('div','page');
    w.innerHTML = pageHead(t('co.title')) + `<div class="container" style="padding-block:var(--s7)"><div class="no-results"><div class="big">🛒</div><h3>${t('cart.empty')}</h3><button class="btn btn-primary" onclick="Router.go(Router.langPath('categories'))">${t('cart.shop')}</button></div></div>`;
    return w;
  }
  const saved = LS.get('fx_customer', {});
  const payMethods = DATA.payments.filter(p=>p.enabled);
  const bank = DATA.settings.bank, wallet = DATA.settings.wallet;
  const wrap = el('div','page');
  wrap.innerHTML = pageHead(t('co.title'),[{t:t('nav.home'),href:Router.langPath('home')},{t:t('cart.title'),href:Router.langPath('cart')},{t:t('co.title')}]) +
  `<section class="section" style="padding-block-start:var(--s5)"><div class="container"><div class="co-layout">
    <form id="coForm" novalidate>
      <div class="card"><h2><span class="step">1</span>${t('co.info')}</h2>
        <div class="f-grid">
          <div class="f-group"><label>${t('co.name')} <span class="req">*</span></label>
            <input id="cName" value="${esc(saved.name||'')}" autocomplete="name"><div class="f-err" id="eName"></div></div>
          <div class="f-group"><label>${t('co.phone')} <span class="req">*</span></label>
            <input id="cPhone" type="tel" dir="ltr" value="${esc(saved.phone||'')}" placeholder="${t('co.phonePh')}" autocomplete="tel">
            <div class="f-hint">${t('co.phoneHint')}</div><div class="f-err" id="ePhone"></div></div>
          <div class="f-group"><label>${t('co.city')} <span class="req">*</span></label>
            <select id="cCity"><option value="">${t('co.cityPh')}</option>
              ${DATA.zones.map(z=>`<option value="${z.id}" ${saved.city===z.id?'selected':''}>${esc(P(z,'name'))} — ${z.price===0?t('common.free'):fmt(z.price)} • ${esc(P(z,'days'))}</option>`).join('')}
            </select><div class="f-err" id="eCity"></div></div>
          <div class="f-group"><label>${t('co.address')} <span class="req">*</span></label>
            <textarea id="cAddr" rows="2" placeholder="${t('co.addressPh')}">${esc(saved.address||'')}</textarea><div class="f-err" id="eAddr"></div></div>
          <div class="f-group full"><label>${t('co.notes')}</label><textarea id="cNotes" rows="2" placeholder="${t('co.notesPh')}"></textarea></div>
        </div>
        <div class="f-hint" id="delDays" style="margin-block-start:8px"></div>
      </div>

      <div class="card"><h2><span class="step">2</span>${t('co.payment')}</h2>
        ${payMethods.map((m,i)=>`
        <label class="pm-option ${i===0?'sel':''}" data-pm="${m.id}">
          <input type="radio" name="pay" value="${m.id}" ${i===0?'checked':''} class="pm-radio">
          <span class="pm-icon">${m.ico}</span>
          <span class="pm-info"><strong>${esc(P(m,'name'))}</strong><span>${esc(P(m,'ins'))}</span>
            ${m.id==='bank'?`<span class="pm-details"><b>${t('co.accName')}:</b> ${esc(P(bank,'name'))}<br><b>${t('co.accNo')}:</b> <span dir="ltr">${esc(bank.acc)}</span><br><b>${t('co.iban')}:</b> <span dir="ltr">${esc(bank.iban)}</span></span>`:''}
            ${m.id==='wallet'?`<span class="pm-details"><b>${esc(P(wallet,'name'))}:</b> <span dir="ltr">${esc(wallet.no)}</span></span>`:''}
            ${m.proof?`<span class="pm-details"><div class="upload-box" id="upBox">📎 ${t('co.uploadHint')}<input type="file" id="proofFile" accept="image/*" hidden></div></span>`:''}
          </span></label>`).join('')}
        <div class="f-err" id="eProof"></div>
      </div>

      <label class="terms-row"><input type="checkbox" id="cTerms">
        <span>${t('co.terms1')} <a href="#" onclick="Router.go(Router.langPath('terms'));return false;">${t('co.terms2')}</a> ${t('co.and')} <a href="#" onclick="Router.go(Router.langPath('returns'));return false;">${t('co.terms3')}</a></span></label>
      <div class="f-err" id="eTerms"></div>
      <button class="btn btn-primary btn-lg btn-block" id="placeBtn" type="submit" style="margin-block-end:var(--s7)">${t('co.place')}</button>
    </form>

    <aside><div class="summary"><h3>${t('co.summary')}</h3><div id="coItems"></div><div id="coTotals"></div></div></aside>
  </div></div></section>`;
  wrap._payMethods = payMethods;
  return wrap;
};

function paintCheckout(root){
  if(!root || !root.querySelector('#coItems')) return; // guard: empty-cart page has no summary
  const sub = cartSubtotal(), disc = couponDiscount(sub);
  const zoneId = $('#cCity',root)?.value || LS.get('fx_zone', null) || '';
  const ship = zoneId? shippingFor(sub, zoneId) : 0;
  $('#coItems', root).innerHTML = state.cart.map(i=>{
    const p = DATA.products.find(x=>x.id===i.id); if(!p) return '';
    const parts=[];
    if(i.color!=null && p.variants?.colors?.[i.color]) parts.push(P(p.variants.colors[i.color],'n'));
    if(i.size!=null && p.variants?.sizes?.[i.size]) parts.push(P(p.variants.sizes[i.size],'n'));
    return `<div class="oi-item"><span><span class="n">${esc(P(p,'name'))}</span>${parts.length?`<span class="q"> • ${esc(parts.join(' '))}</span>`:''}<span class="q"> × ${i.qty}</span></span><span class="p">${fmt(p.price*i.qty)}</span></div>`;
  }).join('');
  $('#coTotals', root).innerHTML = `
    <div class="s-row"><span>${t('common.subtotal')}</span><span>${fmt(sub)}</span></div>
    ${disc?`<div class="s-row" style="color:var(--ok)"><span>${t('common.discount')}</span><span>−${fmt(disc)}</span></div>`:''}
    <div class="s-row"><span>${t('common.shipping')}</span><span>${zoneId? (ship===0?`<span class="free">${t('common.free')}</span>`:fmt(ship)) : '—'}</span></div>
    <div class="s-row total"><span>${t('common.total')}</span><span class="val">${fmt(Math.max(0,sub-disc+ship))}</span></div>`;
  if(zoneId){ LS.set('fx_zone', zoneId); const z=DATA.zones.find(z=>z.id===zoneId);
    $('#delDays', root).textContent = `${t('co.days')}: ${esc(P(z,'days'))}`; }
}

let proofData = null;
function wireCheckout(root){
  const methods = root._payMethods;
  paintCheckout(root);
  $('#cCity',root).addEventListener('change', ()=> paintCheckout(root));
  root.querySelectorAll('.pm-option').forEach(opt=> opt.addEventListener('click', ()=>{
    root.querySelectorAll('.pm-option').forEach(o=>o.classList.remove('sel'));
    opt.classList.add('sel');
    opt.querySelector('input').checked = true;
  }));
  const upBox = $('#upBox', root), fIn = $('#proofFile', root);
  if(upBox) upBox.addEventListener('click', ()=> fIn.click());
  if(fIn) fIn.addEventListener('change', ()=>{
    const f = fIn.files[0]; if(!f) return;
    if(!f.type.startsWith('image/')){ toast(t('co.e6'),'err'); return; }
    if(f.size > 3*1024*1024){ toast(t('co.e6'),'err'); return; }
    const rd = new FileReader();
    rd.onload = ()=>{ proofData = rd.result; upBox.classList.add('has'); upBox.innerHTML = '✅ '+t('co.uploaded'); };
    rd.readAsDataURL(f);
  });
  const setErr = (id, msg)=>{ const e=$('#'+id, root); if(msg){ e.textContent=msg; e.classList.add('show'); } else e.classList.remove('show'); };

  $('#coForm', root).addEventListener('submit', async e=>{
    e.preventDefault();
    if(PLACE_BUSY) return; PLACE_BUSY = true;
    const btn = $('#placeBtn', root);
    let ok = true;
    const name = $('#cName',root).value.trim();
    const phone = digitsEn($('#cPhone',root).value).replace(/[\s-]/g,'');
    const city = $('#cCity',root).value;
    const addr = $('#cAddr',root).value.trim();
    const terms = $('#cTerms',root).checked;
    const pmId = root.querySelector('input[name="pay"]:checked').value;
    const pm = methods.find(m=>m.id===pmId);
    const sub = cartSubtotal(), disc = couponDiscount(sub);
    const ship = shippingFor(sub, city);
    const total = Math.max(0, sub-disc+ship);
    // validation
    setErr('eName', name.length<3? (ok=false, t('co.e1')) : null);
    setErr('ePhone', !/^0?9\d{8}$/.test(phone)? (ok=false, t('co.e2')) : null);
    setErr('eCity', !city? (ok=false, t('co.e3')) : null);
    setErr('eAddr', addr.length<6? (ok=false, t('co.e4')) : null);
    setErr('eTerms', !terms? (ok=false, t('co.e5')) : null);
    setErr('eProof', pm.proof && !proofData? (ok=false, t('co.e6')) : null);
    const min = DATA.settings.minOrder;
    if(total < min){ setErr('eTerms', t('co.minOrder',{n:fmt(min)})); ok=false; }
    if(!ok){ PLACE_BUSY=false; toast(t('co.e8'),'err'); return; }

    btn.disabled = true; btn.innerHTML = `<span style="animation:spin 1s linear infinite;display:inline-block">◌</span> ${t('co.processing')}`;
    await new Promise(r=>setTimeout(r, 900)); // simulate server call
    try{
      const d = new Date();
      const no = 'FX' + d.getFullYear().toString().slice(2) + String(d.getMonth()+1).padStart(2,'0') + String(d.getDate()).padStart(2,'0') + '-' + String(Math.floor(1000+Math.random()*9000));
      const zone = DATA.zones.find(z=>z.id===city);
      const order = {
        no, idem: pid(), created: d.toISOString(), lang: LANG,
        customer:{name, phone, city, cityName:P(zone,'name'), address:addr, notes:$('#cNotes',root).value.trim()},
        items: state.cart.map(i=>{ const p=DATA.products.find(x=>x.id===i.id);
          return {id:p.id, name:P(p,'name'), price:p.price, qty:i.qty, color:i.color, size:i.size}; }),
        sub, disc, ship, total, coupon:state.coupon,
        pay:{method:pmId, methodName:P(pm,'name'), proof: !!proofData, status: pm.proof? 'awaiting':'unpaid'},
        status:'new', history:[{s:'new', t:d.toISOString()}]
      };
      state.orders.unshift(order);
      LS.set('fx_orders', state.orders);
      LS.set('fx_customer', {name, phone, city, address:addr});
      track('order_placed', {no, total, items:order.items.length, pay:pmId, lang:LANG});
      state.cart=[]; state.coupon=null; saveCart();
      if(order.pay.status==='awaiting') sessionStorage.setItem('fx_pending_'+no,'1');
      location.hash = Router.langPath('order-confirm/'+no);
    }catch(err){
      console.error('[foxestore] order failed:', err); // visible in logs; customer sees a friendly message
      toast(t('err.generic'),'err');
      btn.disabled=false; btn.innerHTML=t('co.place');
    }
    PLACE_BUSY = false;
  });
}
let PLACE_BUSY = false;
window._proofData = ()=>proofData;

/* ================= ORDER CONFIRM ================= */
Pages['order-confirm'] = function(r){
  const no = r.param;
  const o = state.orders.find(x=>x.no===no);
  const wrap = el('div','page');
  if(!o){ return Pages._404(r); }
  const pending = o.pay.status==='awaiting';
  const msg = buildWaMsg(o);
  wrap.innerHTML = `<div class="container"><div class="confirm-wrap">
    <div class="confirm-ico">✓</div>
    <h1>${t('cf.title')}</h1>
    <p class="sub">${t('cf.done')}</p>
    <div class="order-num-box"><span>${t('cf.orderNo')} — ${t('cf.keep')}</span><strong>${esc(no)}</strong></div>
    ${pending?`<div class="note-box" style="max-width:520px;margin-inline:auto;text-align:start">🏦 ${t('cf.pendingPay')}</div>`:''}
    <div class="card" style="text-align:start;margin-block:var(--s5)">
      <h2>${t('cf.items')}</h2>
      ${o.items.map(i=>`<div class="oi-item"><span class="n">${esc(i.name)} × ${i.qty}</span><span class="p">${fmt(i.price*i.qty)}</span></div>`).join('')}
      <div class="s-row"><span>${t('common.subtotal')}</span><span>${fmt(o.sub)}</span></div>
      ${o.disc?`<div class="s-row" style="color:var(--ok)"><span>${t('common.discount')}</span><span>−${fmt(o.disc)}</span></div>`:''}
      <div class="s-row"><span>${t('common.shipping')}</span><span>${o.ship===0?t('common.free'):fmt(o.ship)}</span></div>
      <div class="s-row total"><span>${t('common.total')}</span><span class="val">${fmt(o.total)}</span></div>
      <div class="s-row"><span>${t('cf.payWith')}</span><span>${esc(o.pay.methodName)}</span></div>
    </div>
    <div class="confirm-actions no-print">
      <button class="btn btn-wa" id="cfWa">💬 ${t('cf.sendWa')}</button>
      <button class="btn btn-outline" onclick="Router.go(Router.langPath('track'))">📦 ${t('cf.track')}</button>
      <button class="btn btn-ghost" onclick="window.print()">🖨 ${t('common.print')}</button>
      <button class="btn btn-ghost" onclick="Router.go(Router.langPath('categories'))">${t('cf.home')}</button>
    </div>
  </div></div>`;
  wrap._msg = msg; wrap._order = o;
  return wrap;
};
window.buildWaMsg = function(o){
  const lines = o.items.map((i,x)=> t('order.itemLine',{i:x+1, name:i.name, q:i.qty, t:fmt(i.price*i.qty)})).join('\n');
  return t('order.msg',{store:P(DATA.settings,'storeName'), no:o.no, name:o.customer.name, phone:o.customer.phone,
    city:o.customer.cityName, address:o.customer.address,
    notes:o.customer.notes? ('*'+t('co.notes').replace(' (اختياري)','').replace('(optional)','')+':* '+o.customer.notes+'\n'):'',
    items:lines, sub:fmt(o.sub), ship:o.ship===0?t('common.free'):fmt(o.ship), total:fmt(o.total),
    pay:o.pay.methodName});
};

/* ================= TRACK ================= */
Pages.track = function(){
  const wrap = el('div','page');
  wrap.innerHTML = pageHead(t('tr.title'),[{t:t('nav.home'),href:Router.langPath('home')},{t:t('tr.title')}]) +
  `<section class="section" style="padding-block-start:var(--s5)"><div class="container" style="max-width:640px">
    <p style="color:var(--ink-3);text-align:center;margin-block-end:var(--s5)">${t('tr.desc')}</p>
    <form id="trackForm" class="card">
      <div class="f-grid">
        <div class="f-group"><label>${t('tr.orderNo')}</label><input id="tNo" dir="ltr" placeholder="FX261231-1234"></div>
        <div class="f-group"><label>${t('tr.phone')}</label><input id="tPhone" type="tel" dir="ltr" placeholder="${t('co.phonePh')}"></div>
      </div>
      <button class="btn btn-primary btn-block">${t('tr.btn')}</button>
    </form>
    <div id="trackResult" style="margin-block-start:var(--s5)"></div>
  </div></section>`;
  return wrap;
};
function wireTrack(root){
  $('#trackForm', root).addEventListener('submit', e=>{
    e.preventDefault();
    const no = $('#tNo',root).value.trim().toUpperCase();
    const ph = digitsEn($('#tPhone',root).value).replace(/[\s-]/g,'');
    const o = state.orders.find(x=> x.no.toUpperCase()===no && x.customer.phone.replace(/[\s-]/g,'').endsWith(ph.slice(-8)));
    const out = $('#trackResult', root);
    if(!o){ out.innerHTML = `<div class="no-results"><div class="big">📦</div><h3>${t('tr.notFound')}</h3></div>`; return; }
    const steps = ['new','prep','shipped','done'];
    const cancelled = o.status==='cancelled';
    const curIdx = cancelled? -1 : steps.indexOf(o.status);
    out.innerHTML = `<div class="card"><h2>${t('tr.status')} — <span dir="ltr">${esc(o.no)}</span></h2>
      <div class="timeline">
        ${steps.map((s,i)=>`<div class="tl-step ${cancelled?'':i<curIdx?'done':i===curIdx?'current':''}">
          <span class="tl-dot"></span><strong>${t('st.'+s)}</strong><span>${t('st.'+s+'D')}</span></div>`).join('')}
        ${cancelled?`<div class="tl-step cancelled"><span class="tl-dot"></span><strong>${t('st.cancelled')}</strong><span>${t('st.cancelledD')}</span></div>`:''}
      </div>
      <div class="s-row" style="border-top:1px dashed var(--line);margin-top:8px;padding-top:12px"><span>${t('tr.placed')}</span><span>${new Date(o.created).toLocaleString(LANG==='en'?'en-GB':'ar-LY')}</span></div>
      <div class="s-row"><span>${t('tr.payStatus')}</span><span>${t('tr.pay.'+o.pay.status)}</span></div>
      <div class="s-row total"><span>${t('common.total')}</span><span class="val">${fmt(o.total)}</span></div>
    </div>`;
    toast('✓','ok');
  });
}

/* ================= WISHLIST ================= */
Pages.wishlist = function(){
  const items = state.wish.map(id=>DATA.products.find(p=>p.id===id)).filter(Boolean);
  const wrap = el('div','page');
  wrap.innerHTML = pageHead(t('wish.title'),[{t:t('nav.home'),href:Router.langPath('home')},{t:t('wish.title')}]) +
  `<section class="section" style="padding-block-start:var(--s5)"><div class="container">`+
  (items.length? `<div class="prod-grid">${items.map(card).join('')}</div>`
   : `<div class="no-results"><div class="big">❤️</div><h3>${t('cart.emptyWish')}</h3><p>${t('cart.wishEmptyD')}</p>
      <button class="btn btn-primary" onclick="Router.go(Router.langPath('categories'))">${t('cart.shop')}</button></div>`)
  +`</div></section>`;
  return wrap;
};

/* ================= STATIC PAGES ================= */
function staticPage(key){
  const pg = DATA.pages[key];
  const wrap = el('div','page');
  wrap.innerHTML = pageHead(P(pg,'title'),[{t:t('nav.home'),href:Router.langPath('home')},{t:P(pg,'title')}]) +
  `<section class="section" style="padding-block-start:var(--s5)"><div class="container"><div class="static-body">${LANG==='en'&&pg.html_en?pg.html_en:pg.html_ar}</div></div></section>`;
  return wrap;
}
Pages.about = ()=>staticPage('about');
Pages.delivery = ()=>staticPage('delivery');
Pages.returns = ()=>staticPage('returns');
Pages.privacy = ()=>staticPage('privacy');
Pages.terms = ()=>staticPage('terms');

Pages.faq = function(){
  const wrap = el('div','page');
  wrap.innerHTML = pageHead(t('f.faq.title'),[{t:t('nav.home'),href:Router.langPath('home')},{t:t('f.faq.title')}]) +
  `<section class="section" style="padding-block-start:var(--s5)"><div class="container" style="max-width:760px">
    ${DATA.faq.map(f=>`<div class="faq-item"><button class="faq-q" type="button">
      <span>${esc(P(f,'q'))}</span><span class="ic">+</span></button>
      <div class="faq-a"><div>${esc(P(f,'a'))}</div></div></div>`).join('')}
    <div style="text-align:center;margin-block-start:var(--s6)">
      <p style="color:var(--ink-3);margin-block-end:var(--s3)">${t('contact.cards.waD')}</p>
      <a class="btn btn-wa btn-lg" target="_blank" rel="noopener" href="https://wa.me/${DATA.settings.whatsapp}">💬 ${t('wa.label')}</a>
    </div>
  </div></section>`;
  return wrap;
};

Pages.contact = function(){
  const s = DATA.settings;
  const wrap = el('div','page');
  wrap.innerHTML = pageHead(t('f.contact.title'),[{t:t('nav.home'),href:Router.langPath('home')},{t:t('f.contact.title')}]) +
  `<section class="section" style="padding-block-start:var(--s5)"><div class="container"><div class="contact-grid">
    <div>
      <h2 style="font-size:var(--fs-xl);margin-block-end:var(--s4)">${t('f.contact.title')}</h2>
      <div class="contact-cards">
        <a class="contact-card" target="_blank" rel="noopener" href="https://wa.me/${s.whatsapp}"><span class="cc-ico">💬</span>
          <span><strong>${t('contact.cards.wa')}</strong><span>${t('contact.cards.waD')}</span><span>+${esc(s.whatsapp)}</span></span></a>
        <a class="contact-card" href="tel:${esc(s.phone.replace(/\s/g,''))}"><span class="cc-ico">📞</span>
          <span><strong>${t('contact.cards.phone')}</strong><span>${t('contact.cards.phoneD')}</span><span>${esc(s.phone)}</span></span></a>
        <a class="contact-card" href="mailto:${esc(s.email)}"><span class="cc-ico">✉️</span>
          <span><strong>${t('contact.cards.email')}</strong><span>${t('contact.cards.emailD')}</span><span>${esc(s.email)}</span></span></a>
        <div class="contact-card"><span class="cc-ico">📍</span>
          <span><strong>${t('contact.cards.addr')}</strong><span>${t('contact.cards.addrD')}</span><span>${esc(P(s,'address'))}</span></span></div>
        <div class="contact-card"><span class="cc-ico">🕐</span>
          <span><strong>${t('contact.hours')}</strong><span>${esc(P(s,'hours'))}</span></span></div>
      </div>
    </div>
    <div>
      <h2 style="font-size:var(--fs-xl);margin-block-end:var(--s4)">${t('contact.formT')}</h2>
      <form id="contactForm" class="card" style="margin:0">
        <div class="f-grid">
          <div class="f-group"><label>${t('contact.name')} *</label><input id="cmName" required></div>
          <div class="f-group"><label>${t('contact.email')} *</label><input id="cmMail" type="email" required></div>
          <div class="f-group full"><label>${t('contact.subject')} *</label>
            <select id="cmSubj"><option value="1">${t('contact.subj1')}</option><option value="2">${t('contact.subj2')}</option><option value="3">${t('contact.subj3')}</option><option value="4">${t('contact.subj4')}</option></select></div>
          <div class="f-group full"><label>${t('contact.msg')} *</label><textarea id="cmMsg" rows="5" required></textarea></div>
        </div>
        <button class="btn btn-primary btn-block">${t('contact.send')}</button>
      </form>
    </div>
  </div></div></section>`;
  return wrap;
};

/* ================= 404 ================= */
Pages._404 = function(){
  const wrap = el('div','page');
  wrap.innerHTML = `<div class="container err-page">
    <div class="code">${t('err.title404')}</div>
    <h1>${t('err.title')}</h1><p>${t('err.desc')}</p>
    <div style="display:flex;gap:12px;justify-content:center;flex-wrap:wrap">
      <button class="btn btn-primary btn-lg" onclick="Router.go(Router.langPath('home'))">${t('err.home')}</button>
      <button class="btn btn-outline btn-lg" onclick="Router.go(Router.langPath('categories'))">${t('err.shop')}</button>
    </div></div>`;
  return wrap;
};

/* ================= SEARCH / CATALOG ================= */
Pages.categories = ()=> catalogPage({mode:'all'});
Pages.category   = ()=> catalogPage({mode:'category'});
Pages.search = ()=> catalogPage({mode:'search'});

/* ================= afterRender wiring ================= */
Pages.afterRender = function(r){
  initSlider();
  const app = $('#app');
  // grids
  app.querySelectorAll('.prod-grid').forEach(g=>{ if(g.id!=='catGrid') wireGrid(g); });
  if(r.page==='home'){
    const hn = $('#homeNews'); hn?.addEventListener('submit', e=>{
      e.preventDefault(); const v=hn.querySelector('input').value.trim();
      if(!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(v)){ toast(t('news.bad'),'err'); return; }
      const list=LS.get('fx_newsletter',[]); list.push({email:v,t:Date.now()}); LS.set('fx_newsletter',list);
      hn.reset(); toast(t('news.ok'),'ok');
    });
  }
  if(['category','search'].includes(r.page) && r.page==='category') {
    // reset transient filter state when landing fresh (not on re-render keepScroll)
    if(!Router._keep){ catalogFilter.cats = r.param? new Set([r.param]) : new Set(); catalogFilter.active=[]; }
  }
  const catGrid = $('#catGrid');
  if(catGrid){
    const items = app.querySelector('.page')?._items || [];
    const paint = (n)=>{
      catGrid.innerHTML = items.slice(0, n).map(card).join('');
      wireGrid(catGrid);
      $('#resCount').textContent = t('cat.showing',{n:Math.min(n,items.length), m:items.length});
      $('#moreWrap').style.display = items.length>n? '' : 'none';
    };
    paint(12);
    $('#moreBtn')?.addEventListener('click', ()=> paint(catGrid.children.length + 8));
  }
  /* Catalog filters — wired whenever the filter sidebar exists (results or no-results) */
  const resetFilters = ()=>{
    Object.assign(catalogFilter,{cats:new Set(),avail:'all',rate:0,min:null,max:null,sort:'new'});
    Router.render(true);
  };
  $$('input[data-cat]').forEach(cb=> cb.addEventListener('change', ()=>{
    if(cb.dataset.cat==='all'){
      catalogFilter.cats = new Set();
      $$('input[data-cat]').forEach(x=>{ if(x.dataset.cat!=='all') x.checked=false; });
    } else {
      cb.checked? catalogFilter.cats.add(cb.dataset.cat) : catalogFilter.cats.delete(cb.dataset.cat);
      const all = $('input[data-cat="all"]');
      if(all) all.checked = catalogFilter.cats.size===0;
    }
    Router.render(true);
  }));
  $$('input[name="av"]').forEach(rb=> rb.addEventListener('change', ()=>{ catalogFilter.avail=rb.value; Router.render(true); }));
  $$('input[name="rt"]').forEach(rb=> rb.addEventListener('change', ()=>{ catalogFilter.rate=+rb.value; Router.render(true); }));
  const deb = (fn)=>{ let tm; return (...a)=>{ clearTimeout(tm); tm=setTimeout(()=>fn(...a), 400); }; };
  $('#fMin')?.addEventListener('input', deb(e=>{ catalogFilter.min = e.target.value? +e.target.value : null; Router.render(true); }));
  $('#fMax')?.addEventListener('input', deb(e=>{ catalogFilter.max = e.target.value? +e.target.value : null; Router.render(true); }));
  $('#sortSel')?.addEventListener('change', e=>{ catalogFilter.sort=e.target.value; Router.render(true); });
  $('#fReset')?.addEventListener('click', resetFilters);
  $('#noResReset')?.addEventListener('click', resetFilters);
  if(r.page==='product'){ const pg = app.querySelector('.page'); if(pg?._p) wireProduct(pg); }
  if(r.page==='cart'){ paintCartRows(app.querySelector('.page')); }
  if(r.page==='checkout'){
    const pg = app.querySelector('.page');
    if(pg && pg.querySelector('#coForm')) wireCheckout(pg); // empty cart renders a redirect page without the form
  }
  if(r.page==='order-confirm'){
    const pg = app.querySelector('.page');
    $('#cfWa')?.addEventListener('click', ()=>{
      openModal(`<h3>${t('wa.modalTitle')}</h3><div class="wa-preview">${esc(pg._msg)}</div>
        <div style="display:flex;gap:10px;flex-wrap:wrap">
        <a class="btn btn-wa" target="_blank" rel="noopener" href="https://wa.me/${DATA.settings.whatsapp}?text=${encodeURIComponent(pg._msg)}">💬 ${t('wa.send')}</a>
        <button class="btn btn-outline" id="cpMsg">📋 ${t('wa.copy')}</button></div>`);
      $('#cpMsg').addEventListener('click', ()=> navigator.clipboard?.writeText(pg._msg).then(()=>toast(t('common.copied'),'ok')).catch(()=>{}));
    });
  }
  if(r.page==='track'){ wireTrack(app.querySelector('.page')); }
  if(r.page==='contact'){
    $('#contactForm').addEventListener('submit', e=>{
      e.preventDefault();
      const msgs = LS.get('fx_contact_msgs',[]);
      msgs.push({name:$('#cmName').value, email:$('#cmMail').value, subj:$('#cmSubj').value, msg:$('#cmMsg').value, t:Date.now()});
      LS.set('fx_contact_msgs', msgs);
      e.target.reset(); toast(t('contact.ok'),'ok');
    });
  }
  if(r.page==='faq'){
    $$('.faq-q').forEach(q=> q.addEventListener('click', ()=>{
      const item = q.closest('.faq-item');
      if(item) item.classList.toggle('open');
    }));
  }
  // sticky add-to-cart visibility
  const sticky = $('#stickyAtc');
  if(sticky){
    const onScroll = ()=> sticky.classList.toggle('show', window.scrollY>500);
    window.addEventListener('scroll', onScroll, {passive:true}); onScroll();
  }
};
})();
