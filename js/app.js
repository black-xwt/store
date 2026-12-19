/* ============ Core: state, i18n apply, router, header/drawers, toasts, analytics ============ */
(function(){
"use strict";

/* ---------- State ---------- */
const LS = {
  get(k,f){ try{ const v=localStorage.getItem(k); return v?JSON.parse(v):f; }catch(e){ return f; } },
  set(k,v){ try{ localStorage.setItem(k,JSON.stringify(v)); }catch(e){} }
};
window.LS = LS;

window.LANG = LS.get('fx_lang', null) || ((navigator.language||'ar').toLowerCase().startsWith('en') ? 'en' : 'ar');

window.state = {
  cart:   LS.get('fx_cart', []),      // {id, qty, color?, size?}
  wish:   LS.get('fx_wish', []),      // [ids]
  recent: LS.get('fx_recent', []),    // [ids]
  coupon: LS.get('fx_coupon', null),  // code
  orders: LS.get('fx_orders', []),    // simulated DB
  analytics: LS.get('fx_analytics', []),
  route: {lang:'ar', page:'home', params:{}}
};
window.Pages = {}; // filled by pages.js

/* ---------- Helpers ---------- */
const $  = (s,c)=> (c||document).querySelector(s);
const $$ = (s,c)=> Array.from((c||document).querySelectorAll(s));
window.$=$; window.$$=$$;

window.fmt = n => {
  const num = Number(n)||0;
  const cur = LANG==='en' ? DATA.settings.currency_en : DATA.settings.currency_ar;
  return num.toLocaleString('en-US') + ' ' + cur;
};
window.L = o => { // pick bilingual field (o may be {ar:..,en:..} or {n_ar,n_en} style handled by callers)
  if(o==null) return '';
  if(typeof o==='string') return o;
  return (LANG==='en' && o.en) ? o.en : (o.ar ?? '');
};
window.P = (o,base)=>{ // bilingual product-style field name_ar/name_en
  if(o==null) return '';
  const en = o[base+'_en'], ar = o[base+'_ar'];
  return (LANG==='en' && en) ? en : (ar ?? en ?? '');
};
window.esc = s => String(s??'').replace(/[&<>"']/g, m=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[m]));
window.icq = s => String(s??'').replace(/[أإآ]/g,'ا').replace(/ة/g,'ه').replace(/ى/g,'ي').replace(/[ًٌٍَُِّْـ]/g,'').toLowerCase().trim();
const digitsEn = s => String(s??'').replace(/[٠-٩]/g, d=>'٠١٢٣٤٥٦٧٨٩'.indexOf(d));
window.digitsEn = digitsEn; // used by pages.js (phone validation)

function pid(){ return (crypto.randomUUID ? crypto.randomUUID() : Date.now()+'-'+Math.random().toString(36).slice(2)); }
window.pid = pid;

/* ---------- Analytics (event table) ---------- */
window.track = (name, data)=>{
  state.analytics.push({e:name, d:data||{}, t:Date.now(), lang:LANG, page:state.route.page});
  if(state.analytics.length>500) state.analytics = state.analytics.slice(-400);
  LS.set('fx_analytics', state.analytics);
  try{ console.debug('[fx]', name, data||''); }catch(e){}
};

/* ---------- Toasts ---------- */
window.toast = (msg, kind)=>{
  const box = $('#toasts'); if(!box) return;
  const el = document.createElement('div');
  el.className = 'toast ' + (kind||'');
  el.innerHTML = `<span class="t-ic">${kind==='ok'?'✅':kind==='err'?'⚠️':'ℹ️'}</span><span>${esc(msg)}</span>`;
  box.appendChild(el);
  requestAnimationFrame(()=> el.classList.add('show'));
  setTimeout(()=>{ el.classList.remove('show'); setTimeout(()=>el.remove(), 350); }, 3200);
};

/* ---------- Apply language ---------- */
/* opts: {silent:boolean, rerender:boolean(default true)} — rerender:false avoids
   recursion when called from the router while it is already building a page. */
window.applyLang = function(lang, opts){
  opts = opts || {};
  lang = (lang==='en') ? 'en' : 'ar';
  const changed = lang !== LANG;
  LANG = lang;
  LS.set('fx_lang', LANG);
  const html = document.documentElement;
  html.lang = LANG; html.dir = LANG==='en' ? 'ltr' : 'rtl';
  $$('[data-i18n]').forEach(el=>{ el.textContent = t(el.getAttribute('data-i18n')); });
  $$('[data-i18n-ph]').forEach(el=>{ el.placeholder = t(el.getAttribute('data-i18n-ph')); });
  $('#langAr').setAttribute('aria-pressed', LANG==='ar');
  $('#langEn').setAttribute('aria-pressed', LANG==='en');
  // Dynamic header/footer bits
  $('#logoText').textContent = P(DATA.settings,'storeName');
  $('#drawerLogo').textContent = P(DATA.settings,'storeName');
  $('#footLogo').textContent  = P(DATA.settings,'storeName');
  $('#footAbout').textContent = t('footer.about');
  $('#footCopy').textContent  = P(DATA.settings,'copyright');
  document.title = LANG==='en' ? 'Foxe Store — Libya Online Shopping' : 'فوكس ستور | تسوق أونلاين في ليبيا';
  renderStaticChrome();
  state.route.lang = LANG;
  if(!changed) return;                       // same language: strings refreshed, done
  if(!opts.silent){ track('language_switch',{to:LANG}); toast(t('lang.switched'),'ok'); }
  if(opts.rerender === false) return;        // caller (router/boot) will render itself
  // Rewrite the language segment of the current URL so URL and state agree,
  // then let hashchange (or an explicit render) rebuild the page.
  if(/^#\/(ar|en)/.test(location.hash||'')){
    const h = location.hash.replace(/^#\/(ar|en)/, '#/'+LANG);
    if(h!==location.hash) location.hash = h;
    else Router.render(true);
  } else {
    Router.render(true);                     // no lang segment in URL: render normalizes it
  }
};

/* ---------- Cart ---------- */
window.cartCount = ()=> state.cart.reduce((s,i)=>s+i.qty,0);
window.cartSubtotal = ()=> state.cart.reduce((s,i)=>{
  const p = DATA.products.find(x=>x.id===i.id); if(!p) return s;
  let price = p.price;
  if(i.color!=null && p.variants?.colors?.[i.color]?.price) price = p.variants.colors[i.color].price;
  return s + price*i.qty;
},0);

window.saveCart = ()=>{
  LS.set('fx_cart', state.cart);
  const n = cartCount();
  const b = $('#cartCount'); b.textContent = n; b.hidden = n===0;
  renderMiniCart();
};
window.addToCart = function(id, qty, variant, opts){
  const p = DATA.products.find(x=>x.id===id); if(!p) return;
  if(p.stock!=null && p.stock<=0){ toast(t('prod.out'),'err'); return; }
  qty = Math.max(1, Math.min(99, qty||1));
  const key = i => i.id===id && String(i.color)===String(variant?.color) && String(i.size)===String(variant?.size);
  const found = state.cart.find(key);
  if(found){ found.qty = Math.min(99, found.qty+qty); } else { state.cart.push({id, qty, color:variant?.color, size:variant?.size}); }
  saveCart(); track('add_to_cart',{id, qty, price:p.price});
  if(opts?.silent) return;
  toast(t('card.added'),'ok');
  if(opts?.openCart) openDrawer('cartDrawer');
};

/* ---------- Wishlist ---------- */
window.toggleWish = function(id){
  const i = state.wish.indexOf(id);
  if(i>-1){ state.wish.splice(i,1); toast(t('wish.removed')); }
  else { state.wish.push(id); toast(t('wish.added'),'ok'); }
  LS.set('fx_wish', state.wish);
  const b=$('#wishCount'); b.textContent=state.wish.length; b.hidden=state.wish.length===0;
  $$('.p-fav[data-id="'+id+'"]').forEach(btn=>btn.classList.toggle('active', state.wish.includes(id)));
  if(state.route.page==='wishlist') Router.render(true);
};
window.pushRecent = function(id){
  state.recent = [id, ...state.recent.filter(x=>x!==id)].slice(0,8);
  LS.set('fx_recent', state.recent);
};

/* ---------- Coupons ---------- */
window.couponState = ()=> state.coupon ? DATA.coupons.find(c=>c.code===state.coupon) : null;
window.applyCoupon = function(code){
  code = String(code||'').toUpperCase().trim();
  const c = DATA.coupons.find(x=>x.code===code);
  if(!c) return {ok:false, msg:t('cart.couponBad')};
  const sub = cartSubtotal();
  if(c.min && sub < c.min) return {ok:false, msg:t('cart.couponMin',{n:fmt(c.min)})};
  state.coupon = code; LS.set('fx_coupon', code);
  return {ok:true, c};
};
window.couponDiscount = function(sub){
  const c = couponState(); if(!c) return 0;
  return c.type==='percent' ? Math.round(sub*c.value)/100 : 0;
};
window.shippingFor = function(sub, zoneId){
  const c = couponState();
  if(c && c.type==='ship' && sub>=(c.min||0)) return 0;
  const z = DATA.zones.find(z=>z.id===zoneId) || DATA.zones[0];
  return sub >= z.free ? 0 : z.price;
};

/* ---------- Drawers ---------- */
let openDrawerEl = null;
window.openDrawer = function(id){
  closeDrawers();
  const d = $('#'+id), ov = $('#'+(id==='cartDrawer'?'cartOverlay':'drawerOverlay'));
  openDrawerEl = {d, ov};
  clearTimeout(ov._hideT);          // cancel a pending hide from a previous closeDrawers()
  ov.hidden = false; requestAnimationFrame(()=>ov.classList.add('show'));
  d.classList.add('show'); d.setAttribute('aria-hidden','false');
  document.body.style.overflow='hidden';
  if(id==='cartDrawer') renderMiniCart();
  const focusable = d.querySelector('button, a, input'); focusable?.focus();
};
window.closeDrawers = function(){
  $$('.drawer').forEach(d=>{ d.classList.remove('show'); d.setAttribute('aria-hidden','true'); });
  $$('.drawer-overlay').forEach(o=>{ o.classList.remove('show'); clearTimeout(o._hideT); o._hideT = setTimeout(()=>{ if(!o.classList.contains('show')) o.hidden=true; }, 250); });
  document.body.style.overflow=''; openDrawerEl=null;
};
$('#drawerOverlay')?.addEventListener('click', closeDrawers);
$('#cartOverlay')?.addEventListener('click', closeDrawers);
$('#drawerClose')?.addEventListener('click', closeDrawers);
$('#cartClose')?.addEventListener('click', closeDrawers);
document.addEventListener('keydown', e=>{ if(e.key==='Escape'){ closeDrawers(); closeModal(); } });

$('#menuBtn')?.addEventListener('click', ()=> openDrawer('mobileDrawer'));
$('#cartBtn')?.addEventListener('click', ()=> openDrawer('cartDrawer'));

/* ---------- Mini cart ---------- */
window.renderMiniCart = function(){
  const body = $('#miniCartBody'); if(!body) return;
  if(!state.cart.length){
    body.innerHTML = `<div class="mc-empty"><div class="big">🛒</div><p>${t('cart.empty')}</p>
      <button class="btn btn-primary btn-sm" onclick="Router.go(Router.langPath('categories'))">${t('cart.shop')}</button></div>`;
    return;
  }
  const sub = cartSubtotal();
  const th = DATA.settings.freeShipThreshold;
  const zoneId = LS.get('fx_zone', null) || 'tripoli';
  const ship = shippingFor(sub, zoneId);
  const disc = couponDiscount(sub);
  const left = Math.max(0, th - sub);
  const pct = Math.min(100, Math.round(sub/th*100));
  body.innerHTML = `
    <div class="mc-progress"><span>${left>0 ? t('cart.freeShipLeft',{n:fmt(left)}) : t('cart.freeShipDone')}</span>
      <div class="bar"><div class="fill" style="width:${pct}%"></div></div></div>
    ${state.cart.map(i=>{
      const p = DATA.products.find(x=>x.id===i.id); if(!p) return '';
      const img = p.images[i.color??0] || p.images[0];
      const parts = [];
      if(i.color!=null && p.variants?.colors?.[i.color]) parts.push(P(p.variants.colors[i.color],'n'));
      if(i.size!=null && p.variants?.sizes?.[i.size])  parts.push(P(p.variants.sizes[i.size],'n'));
      return `<div class="mc-item" data-id="${p.id}">
        <img src="${img}" alt="" loading="lazy" onclick="Router.goProduct(${p.id})">
        <div class="mc-info"><div class="mc-name">${esc(P(p,'name'))}</div>
          ${parts.length?`<div style="font-size:.7rem;color:var(--ink-3)">${esc(parts.join(' • '))}</div>`:''}
          <div class="mc-price">${fmt(p.price)}</div>
          <span class="mc-qty"><button data-act="minus">−</button><span>${i.qty}</span><button data-act="plus">+</button></span>
        </div>
        <button class="mc-remove" data-act="rm" aria-label="${t('cart.remove')}">✕</button></div>`;
    }).join('')}
    <div class="cart-drawer-foot">
      ${disc?`<div class="row" style="color:var(--ok)"><span>${t('common.discount')}</span><span>−${fmt(disc)}</span></div>`:''}
      <div class="row"><span>${t('common.total')}</span><span>${fmt(Math.max(0, sub-disc+ship))}</span></div>
      <button class="btn btn-primary btn-block" onclick="closeDrawers();Router.go(Router.langPath('cart'))">${t('cart.checkout')}</button>
    </div>`;
  // qty actions
  body.querySelectorAll('.mc-qty button').forEach(b=> b.addEventListener('click', ()=>{
    const item = b.closest('.mc-item'), id = +item.dataset.id, act = b.dataset.act;
    const it = state.cart.find(x=>x.id===id);
    if(!it) return;
    it.qty += act==='plus'?1:-1;
    if(it.qty<1) state.cart = state.cart.filter(x=>x!==it);
    saveCart(); track('cart_qty',{id, act});
  }));
  body.querySelectorAll('.mc-remove').forEach(b=> b.addEventListener('click', ()=>{
    const id = +b.closest('.mc-item').dataset.id;
    state.cart = state.cart.filter(x=>x.id!==id);
    saveCart(); toast(t('cart.removed'));
  }));
};

/* ---------- Modal ---------- */
window.openModal = function(html){
  const ov = $('#modalOverlay'), box = $('#modalBox');
  box.innerHTML = `<button class="m-close" aria-label="${t('common.close')}" onclick="closeModal()">✕</button>` + html;
  ov.hidden = false; requestAnimationFrame(()=> ov.classList.add('show'));
  document.body.style.overflow='hidden';
};
window.closeModal = function(){
  const ov = $('#modalOverlay');
  ov.classList.remove('show'); setTimeout(()=>{ ov.hidden=true; document.body.style.overflow=''; },200);
};
$('#modalOverlay')?.addEventListener('click', e=>{ if(e.target===e.currentTarget) closeModal(); });

/* ---------- Static chrome (footer links, mega menu, WA float, announcement) ---------- */
window.renderStaticChrome = function(){
  // Mobile drawer nav (rendered here so it follows the current language)
  const dn = $('#drawerNav');
  if(dn){
    dn.innerHTML = `
      <a href="#" data-route="home">🏠 ${esc(t('nav.home'))}</a>
      <a href="#" data-route="categories">🗂️ ${esc(t('nav.categories'))}</a>
      <a href="#" data-route="track">📦 ${esc(t('nav.track'))}</a>
      <a href="#" data-route="about">🦊 ${esc(t('nav.about'))}</a>
      <a href="#" data-route="contact">💬 ${esc(t('nav.contact'))}</a>
      <div class="d-sep"></div>
      <a href="#" data-route="wishlist">❤️ ${esc(t('nav.wishlist'))}</a>
      <a href="#" data-route="cart">🛒 ${esc(t('nav.cart'))}</a>
      <a href="#" data-route="faq">❓ ${esc(t('f.faq.title'))}</a>
      <div class="d-sep"></div>
      <div class="d-label">${esc(t('nav.categories'))}</div>
      ${DATA.categories.map(c=>`<a href="#" data-cat-link="${esc(c.id)}"><span>${c.ico}</span> ${esc(P(c,'name'))}</a>`).join('')}`;
    dn.querySelectorAll('[data-cat-link]').forEach(a=> a.addEventListener('click', e=>{
      e.preventDefault(); closeDrawers(); Router.goCat(a.dataset.catLink);
    }));
  }
  // Mega menu
  const mega = $('#megaMenu');
  if(mega) mega.innerHTML = DATA.categories.map(c=>`
    <a href="#" role="menuitem" onclick="Router.goCat('${c.id}');return false;">
      <span class="m-ico">${c.ico}</span>${esc(P(c,'name'))}
      <span class="m-count">${c.count}</span></a>`).join('');
  // Footer quick/help links
  const quick = [
    ['home', t('nav.home')], ['categories', t('nav.categories')], ['wishlist', t('nav.wishlist')],
    ['cart', t('nav.cart')], ['track', t('nav.track')], ['faq', t('f.faq.title')]
  ];
  const help = [
    ['contact', t('nav.contact')], ['about', t('nav.about')],
    ['delivery', t('f.delivery.title')], ['returns', t('f.returns.title')],
    ['privacy', t('f.privacy.title')], ['terms', t('f.terms.title')]
  ];
  $('#footQuick') && ($('#footQuick').innerHTML = quick.map(([r,l])=>`<a href="#" onclick="Router.go(Router.langPath('${r}'));return false;">${esc(l)}</a>`).join(''));
  $('#footHelp')  && ($('#footHelp').innerHTML  = help.map(([r,l])=>`<a href="#" onclick="Router.go(Router.langPath('${r}'));return false;">${esc(l)}</a>`).join(''));
  // Contact column
  $('#footContact') && ($('#footContact').innerHTML = `
    <p>📞 <span>${esc(DATA.settings.phone)}</span></p>
    <p>✉️ <span>${esc(DATA.settings.email)}</span></p>
    <p>📍 ${esc(P(DATA.settings,'address'))}</p>
    <p>🕐 ${esc(P(DATA.settings,'hours'))}</p>`);
  // Social
  const sicon = {facebook:'<path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/>',
    instagram:'<rect x="2" y="2" width="20" height="20" rx="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"/>',
    twitter:'<path d="M23 3a10.9 10.9 0 0 1-3.14 1.53 4.48 4.48 0 0 0-7.86 3v1A10.66 10.66 0 0 1 3 4s-4 9 5 13a11.64 11.64 0 0 1-7 2c9 5 20 0 20-11.5a4.5 4.5 0 0 0-.08-.83A7.72 7.72 0 0 0 23 3z"/>',
    tiktok:'<path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 1 1-2.31-2.83v-3.5a6.37 6.37 0 1 0 5.76 6.33V8.69a8.16 8.16 0 0 0 4.77 1.52v-3.4a4.85 4.85 0 0 1-1-.12z"/>'};
  $('#footSocial') && ($('#footSocial').innerHTML = DATA.settings.social.map(s=>
    `<a href="${esc(s.u)}" target="_blank" rel="noopener" aria-label="${esc(s.n)}"><svg viewBox="0 0 24 24" width="18" height="18" fill="${s.n==='instagram'?'none':'currentColor'}" stroke="${s.n==='instagram'?'currentColor':'none'}" stroke-width="2">${sicon[s.n]||''}</svg></a>`).join(''));
  // Payment badges
  $('#footPay') && ($('#footPay').innerHTML = DATA.payments.filter(p=>p.enabled).map(p=>`<span>${p.ico} ${esc(P(p,'name'))}</span>`).join(''));
  // WhatsApp float
  const wa = $('#waFloat');
  wa.href = `https://wa.me/${DATA.settings.whatsapp}?text=${encodeURIComponent(LANG==='en'?'Hello Foxe Store 👋':'مرحباً فوكس ستور 👋')}`;
  wa.style.display = DATA.settings.showWhatsAppFloat ? '' : 'none';
  wa.title = t('wa.label');
  // Announcement bar
  const a = DATA.settings.announcement;
  const bar = $('#announceBar');
  const dismissed = LS.get('fx_ann_dismiss', false);
  if(a?.active && !dismissed){
    bar.hidden = false;
    $('#announceText').textContent = P(a,'text');
    $('#announceLink').href = (a.link||'#').replaceAll('{LANG}', LANG);
  } else bar.hidden = true;
};

$('#announceClose')?.addEventListener('click', ()=>{ $('#announceBar').hidden=true; LS.set('fx_ann_dismiss', true); });
$('#langAr')?.addEventListener('click', ()=> applyLang('ar'));
$('#langEn')?.addEventListener('click', ()=> applyLang('en'));

/* ---------- Cookie bar ---------- */
(function(){
  const bar = $('#cookieBar');
  if(!LS.get('fx_cookie_ok', false)){
    setTimeout(()=>{ bar.hidden=false; $('#cookieText').textContent = t('cookie.text'); }, 1200);
  }
  $('#cookieOk')?.addEventListener('click', ()=>{ LS.set('fx_cookie_ok', true); bar.hidden = true; });
})();

/* ---------- Search ---------- */
function normHits(q){
  q = icq(q);
  const words = q.split(/\s+/).filter(Boolean);
  return DATA.products.filter(p=>{
    const cat = DATA.categories.find(c=>c.id===p.cat);
    // index BOTH languages always: an English name is findable in AR mode and vice versa
    const hay = icq([
      P(p,'name'), p.name_en||'', p.name_ar||'',
      P(p,'short'), p.short_en||'', p.short_ar||'',
      P(cat,'name'), cat?.name_en||'', cat?.name_ar||'',
      p.sku||''
    ].join(' '));
    // every word must loosely appear (exact substring or 1-char-tolerant fuzzy)
    return words.every(w=> hay.includes(w) || fuzzy(hay, w));
  });
  function fuzzy(hay, w){
    if(w.length<3) return hay.includes(w);
    for(let i=0;i<hay.length-w.length+1;i++){
      const seg = hay.slice(i, i+w.length);
      let diff=0; for(let j=0;j<w.length;j++) if(seg[j]!==w[j]) diff++;
      if(diff<=1) return true;
    }
    return false;
  }
}
window.searchProducts = normHits;

function wireSearch(inputId, panelId, isMobile){
  const input = $('#'+inputId), panel = $('#'+panelId);
  if(!input || !panel) return;
  const paint = ()=>{
    const q = input.value.trim();
    if(!q){ panel.hidden = true; panel.innerHTML=''; return; }
    const hits = normHits(q).slice(0,6);
    track('search',{q, hits:hits.length});
    panel.innerHTML = hits.length ? hits.map(p=>`
      <div class="sp-item" role="option" onclick="Router.goProduct(${p.id});closeSearchPanels();">
        <img src="${p.images[0]}" alt=""><span class="sp-name">${esc(P(p,'name'))}</span>
        <span class="sp-price">${fmt(p.price)}</span></div>`).join('')
      + `<div class="sp-item" onclick="Router.goSearch('${esc(q).replace(/'/g,"\\'")}');closeSearchPanels();"><span class="sp-name" style="color:var(--orange);font-weight:700">${t('search.results')} "${esc(q)}"</span></div>`
      : `<div class="sp-empty">${t('search.no')}<br><small>${t('search.try')}</small></div>`;
    panel.hidden = false;
  };
  input.addEventListener('input', paint);
  input.addEventListener('focus', paint);
  input.addEventListener('keydown', e=>{
    if(e.key==='Enter'){ const q=input.value.trim(); if(q){ Router.goSearch(q); closeSearchPanels(); } }
  });
}
window.closeSearchPanels = ()=>{ $$('.search-panel').forEach(p=>p.hidden=true); const mr=$('#mSearchResults'), ms=$('#mSearch'); if(mr) mr.hidden=true; if(ms) ms.hidden=true; };
document.addEventListener('click', e=>{
  // Ignore clicks on the desktop search box AND on the button that opens the mobile search sheet
  // (otherwise this same click bubbles here and closes the sheet immediately after opening it)
  if(!e.target.closest('.search-wrap') && !e.target.closest('#mSearch') && !e.target.closest('#searchBtnM')) closeSearchPanels();
});
wireSearch('searchInput','searchPanel');
wireSearch('searchInputM2','mSearchResults', true);
$('#searchBtnM')?.addEventListener('click', ()=>{ const m=$('#mSearch'); if(m.hidden){ m.hidden=false; $('#searchInputM2').focus(); }else{ m.hidden=true; } });
$('#mSearchBack')?.addEventListener('click', ()=>{ $('#mSearch').hidden=true; });
// Search field inside the mobile drawer: hands over to the full-screen search sheet
$('#searchInputM')?.addEventListener('focus', ()=>{
  const q = $('#searchInputM').value.trim();
  closeDrawers();
  const m = $('#mSearch'); m.hidden = false;
  const inp = $('#searchInputM2'); inp.value = q; inp.focus();
  inp.dispatchEvent(new Event('input', {bubbles:true}));
});
$('#searchInputM')?.addEventListener('keydown', e=>{
  if(e.key==='Enter'){ const q=$('#searchInputM').value.trim(); if(q){ closeDrawers(); Router.goSearch(q); closeSearchPanels(); } }
});

/* ---------- Router ---------- */
window.Router = {
  langPath(page, extra){ return `#/${LANG}/${page}${extra||''}`; },
  goCat(id){ Router.go(`#/${LANG}/category/${id}`); },
  goProduct(id){ Router.go(`#/${LANG}/product/${id}`); },
  goSearch(q){ Router.go(`#/${LANG}/search?q=${encodeURIComponent(q)}`); },
  go(path){ this._freshNav = true; if(location.hash===path){ Router.render(true); } else location.hash = path; },

  /* Pure parser: never renders or re-enters applyLang. Query string is stripped
     before splitting so `#/en/search?q=x` parses correctly. */
  parse(){
    let h = location.hash.replace(/^#\/?/, '');
    const params = {};
    const qIdx = h.indexOf('?');
    if(qIdx>-1){
      new URLSearchParams(h.slice(qIdx+1)).forEach((v,k)=> params[k]=v);
      h = h.slice(0, qIdx);
    }
    const seg = h.split('/');
    let lang = LANG, rest = seg;               // no explicit segment → keep current language
    if(seg[0]==='ar' || seg[0]==='en'){ lang = seg[0]; rest = seg.slice(1); }
    if(lang!==LANG) applyLang(lang, {silent:true, rerender:false}); // adopt hash language, no recursion
    const page = rest[0] || 'home';
    const param = rest[1] || null;
    state.route = {lang:LANG, page, sub:page, param, params};
    return state.route;
  },

  render(keepScroll){
    const r = this.parse();
    // Normalize URLs that lack a language segment (e.g. first load with empty hash)
    if(!/^#\/(ar|en)/.test(location.hash||'')){
      const qs = Object.keys(r.params||{}).length ? '?'+new URLSearchParams(r.params).toString() : '';
      history.replaceState(null,'',`#/${LANG}/${r.page}${r.param?'/'+r.param:''}${qs}`);
    }
    // Fresh navigation = explicit Router.go() OR the path part of the hash changed
    // (banner buttons and breadcrumbs change location.hash directly)
    const pathKey = (location.hash||'').split('?')[0];
    const fresh = this._freshNav || pathKey !== this._lastPath;
    if(fresh){
      this._lastPath = pathKey;
      Object.assign(catalogFilter, {avail:'all', rate:0, min:null, max:null, sort:'new'});
      catalogFilter.cats = (r.page==='category' && r.param) ? new Set([r.param]) : new Set();
      // Banner links like #/{LANG}/categories?sort=discount
      const qsSort = r.params && r.params.sort;
      if(qsSort && ['new','priceAsc','priceDesc','rating','discount'].includes(qsSort)) catalogFilter.sort = qsSort;
      this._freshNav = false;
    }
    $$('.page').forEach(p=>p.remove());
    $$('.sticky-atc').forEach(el=>el.remove());
    // Active nav
    $$('.nav-link').forEach(a=>{
      const r2 = a.getAttribute('data-route');
      a.classList.toggle('active', r2===r.page || (r2==='categories' && ['category','search'].includes(r.page)));
    });
    const app = $('#app');
    const fn = Pages[r.page] || Pages[r.sub];
    let el;
    if(fn){ el = fn(r); }
    else { el = Pages._404(r); }
    app.appendChild(el);
    if(!keepScroll) window.scrollTo({top:0, behavior:'instant'});
    renderStaticChrome(); // refresh dynamic links with current lang
    saveCart();
    updateSchema(r);
    Pages.afterRender && Pages.afterRender(r);
  }
};

/* ---------- Route links: header nav, logo, wishlist icon, footer logo, cookie link ---------- */
document.addEventListener('click', e=>{
  const a = e.target.closest && e.target.closest('[data-route]');
  if(!a) return;
  e.preventDefault();
  closeDrawers();
  Router.go(Router.langPath(a.getAttribute('data-route')));
});

/* ---------- Schema.org + hreflang ---------- */
function updateSchema(r){
  let schema;
  const org = {"@type":"Organization","name":P(DATA.settings,'storeName'),"url":location.origin,"logo":location.origin+"/icons/logo.svg"};
  if(r.page==='product' && r.param){
    const p = DATA.products.find(x=>x.id===+r.param);
    if(p) schema = {"@context":"https://schema.org","@graph":[
      org,
      {"@type":"BreadcrumbList","itemListElement":[
        {"@type":"ListItem","position":1,"name":t('nav.home'),"item":location.origin},
        {"@type":"ListItem","position":2,"name":P(DATA.categories.find(c=>c.id===p.cat),'name'),"item":location.origin+'#/category/'+p.cat},
        {"@type":"ListItem","position":3,"name":P(p,'name')}]},
      {"@type":"Product","name":P(p,'name'),"description":P(p,'short'),"image":p.images[0],"sku":p.sku,
       "brand":{"@type":"Brand","name":P(DATA.settings,'storeName')},
       "aggregateRating":{"@type":"AggregateRating","ratingValue":p.rating,"reviewCount":p.reviews},
       "offers":{"@type":"Offer","priceCurrency":"LYD","price":p.price,"availability": p.stock>0?"https://schema.org/InStock":"https://schema.org/OutOfStock","url":location.href}}
    ]};
  } else {
    schema = {"@context":"https://schema.org","@graph":[
      org,
      {"@type":"WebSite","name":P(DATA.settings,'storeName'),"url":location.origin,
       "potentialAction":{"@type":"SearchAction","target":location.origin+"#/search?q={q}","query-input":"required name=q"}}
    ]};
  }
  let tag = document.getElementById('fx-schema');
  if(!tag){ tag = document.createElement('script'); tag.type='application/ld+json'; tag.id='fx-schema'; document.head.appendChild(tag); }
  tag.textContent = JSON.stringify(schema);
  // hreflang (point to same hash on canonical host)
  const host = location.protocol.startsWith('http') ? location.origin : 'https://foxestore.example';
  const base = location.hash || '#/home';
  let hl = document.getElementById('fx-hreflang');
  if(hl) hl.remove();
  hl = document.createElement('link'); hl.id='fx-hreflang'; hl.rel='alternate'; hl.hreflang='x-default'; hl.href=host+'/'+base.replace(/^#\//,'#/ar/');
  document.head.appendChild(hl);
  const hl2 = document.createElement('link'); hl2.rel='alternate'; hl2.hreflang='ar'; hl2.href=host+'/'+base.replace(/^#\//,'#/ar/');
  document.head.appendChild(hl2);
  const hl3 = document.createElement('link'); hl3.rel='alternate'; hl3.hreflang='en'; hl3.href=host+'/'+base.replace(/^#\//,'#/en/');
  document.head.appendChild(hl3);
}

/* ---------- Newsletter ---------- */
$('#newsForm')?.addEventListener('submit', e=>{
  e.preventDefault();
  const v = $('#newsEmail').value.trim();
  if(!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(v)){ toast(t('news.bad'),'err'); return; }
  const list = LS.get('fx_newsletter', []); list.push({email:v, t:Date.now(), lang:LANG});
  LS.set('fx_newsletter', list);
  $('#newsEmail').value=''; toast(t('news.ok'),'ok'); track('newsletter_sub',{});
});

/* ---------- Init ---------- */
function boot(){
  applyLang(LANG, {silent:true, rerender:false}); // refresh strings for stored/browser language
  Router.render();
  saveCart();
  const wb = $('#wishCount'); wb.textContent = state.wish.length; wb.hidden = state.wish.length===0;
  // PWA (works only over http/https, skipped for file://)
  if('serviceWorker' in navigator && location.protocol.startsWith('http')){
    navigator.serviceWorker.register('sw.js').catch(()=>{});
  }
  window.addEventListener('hashchange', ()=> Router.render());
  window.addEventListener('resize', ()=>{ if(window.innerWidth>1024) closeDrawers(); });
}
document.addEventListener('DOMContentLoaded', boot);

/* Track page views */
window.addEventListener('hashchange', ()=>{ /* handled inside render via track below */ });
})();
