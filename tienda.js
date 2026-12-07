/* =====================================================================
   Digital Store — APARTADO DE CLIENTES (tienda pública) · Fase 1
   Se carga SOLO cuando entra un cliente (ver el bloque de arranque en index.html).
   Regla de oro: aquí NUNCA se pide ni se muestra nada de comisiones.
   ===================================================================== */
(function(){
'use strict';
if(window.__dsTienda) return;
window.__dsTienda = true;

/* ---------- Configuración editable ---------- */
var CFG = {
  supabaseUrl: 'https://rdeiiinhfuecrilfwhvv.supabase.co',
  anonKey: 'sb_publishable_MIytGC3oHlT3QY6P4scZRg_RIV1Tswn',
  wa: '5354410879',                 // WhatsApp de atención (con código de país)
  heroImg: 'tienda-hero.jpg',       // foto de portada (si no existe, se usa la escena de bosque dibujada)
  liveRotateMs: 4500,               // cada cuánto cambia el producto de la tarjeta "disponible ahora"
  // Textos de la franja de avisos (icono: shield | truck | chat | pin)
  avisos: [
    { ic:'shield', t:'Entrega en toda La Habana' },
    { ic:'truck',  t:'Pago contra entrega' },
    { ic:'chat',   t:'Atención directa por WhatsApp' },
    { ic:'pin',    t:'Recogida en tienda' }
  ]
};

/* ---------- Precio público ----------
   DECISIÓN PENDIENTE con Kevin: hoy se usa precioBase. Cuando se decida el
   "precio de tienda", se cambia SOLO esta función. */
function precioPublico(p){ return Number(p && p.precioBase) || 0; }

/* ---------- Íconos (línea, 24x24) ---------- */
var P = {
  search:'<circle cx="11" cy="11" r="7"/><path d="M21 21l-4.3-4.3"/>',
  cart:'<circle cx="9" cy="20" r="1.4"/><circle cx="18" cy="20" r="1.4"/><path d="M2.5 3.5h3l2.6 11.4a2 2 0 0 0 2 1.6h7.5a2 2 0 0 0 2-1.5L21 8H6.3"/>',
  user:'<circle cx="12" cy="8" r="4"/><path d="M4.5 21c0-4 3.4-6.5 7.5-6.5s7.5 2.5 7.5 6.5"/>',
  menu:'<path d="M3 6h18M3 12h18M3 18h18"/>',
  x:'<path d="M6 6l12 12M18 6L6 18"/>',
  truck:'<path d="M2 6.5h11V17H2z"/><path d="M13 10h4.2l3.8 3.4V17h-8z"/><circle cx="6.5" cy="18.5" r="1.8"/><circle cx="17" cy="18.5" r="1.8"/>',
  shield:'<path d="M12 3l7.5 3v5.5c0 4.6-3.1 7.8-7.5 9.5-4.4-1.7-7.5-4.9-7.5-9.5V6L12 3z"/><path d="M8.7 12l2.3 2.3 4.4-4.6"/>',
  chat:'<path d="M20.5 12a8.5 8.5 0 0 1-12.4 7.5L3.5 20.5l1.1-4.4A8.5 8.5 0 1 1 20.5 12z"/>',
  wa:'<path d="M3 21l1.65-4.9A9 9 0 1 1 8 19.4L3 21z"/><path d="M9.3 8.4c-.4.8-.2 2 .9 3.4s2.3 2.2 3.5 2.6c.7.2 1.3-.1 1.7-.7l.3-.5-1.8-1-.6.6c-.8-.3-1.6-1-2-1.9l.5-.7-.9-1.8-.8.1c-.4 0-.6.1-.8.9z"/>',
  pin:'<path d="M12 21s7-6.2 7-11.6A7 7 0 0 0 5 9.4C5 14.8 12 21 12 21z"/><circle cx="12" cy="9.5" r="2.4"/>',
  home:'<path d="M3.5 11.5L12 4l8.5 7.5"/><path d="M5.5 10v9.5h5v-5.5h3v5.5h5V10"/>',
  bag:'<path d="M5 8h14l-1 12H6L5 8z"/><path d="M9 8V6.5a3 3 0 0 1 6 0V8"/>',
  star:'<path d="M12 3.5l2.6 5.4 5.9.8-4.3 4.1 1 5.9-5.2-2.8-5.2 2.8 1-5.9L3.5 9.7l5.9-.8L12 3.5z"/>',
  help:'<circle cx="12" cy="12" r="9"/><path d="M9.5 9.3a2.6 2.6 0 1 1 3.6 2.4c-.7.4-1.1.9-1.1 1.7"/><path d="M12 17h.01"/>',
  key:'<circle cx="8" cy="15" r="4"/><path d="M11 12.5L20 4M16 8l3 3"/>',
  box:'<path d="M21 8.5L12 4 3 8.5 12 13l9-4.5z"/><path d="M3 8.5V16l9 4.5 9-4.5V8.5M12 13v7.5"/>',
  clock:'<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
  arrow:'<path d="M5 12h14M13 6l6 6-6 6"/>'
};
function ic(name, size){
  var s = size ? ' style="width:'+size+'px;height:'+size+'px"' : '';
  return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"'+s+' aria-hidden="true">'+P[name]+'</svg>';
}

/* Logo: pino de Digital Store */
var PINE = '<svg viewBox="0 0 48 48" aria-hidden="true"><defs><linearGradient id="tp-g" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#34B369"/><stop offset="1" stop-color="#1A4A2E"/></linearGradient></defs>'
  + '<path d="M24 3L31 15H28L35 27H31L39 39H9L17 27H13L20 15H17Z" fill="url(#tp-g)"/>'
  + '<rect x="21.5" y="38.5" width="5" height="6" rx="1.2" fill="#6B4A2F"/>'
  + '<circle cx="38.5" cy="9" r="1.7" fill="#E8B825"/><circle cx="9.5" cy="13" r="1.3" fill="#E8B825"/><circle cx="40.5" cy="21" r="1.1" fill="#E8B825"/><circle cx="7.5" cy="26" r="1" fill="#E8B825"/></svg>';

/* Escena de bosque dibujada (se ve mientras no haya foto de portada) */
function sceneSVG(){
  var trees = '';
  var far = [[20,175,.9],[75,160,1.05],[135,182,.85],[200,150,1.15],[265,176,.9],[335,158,1.1],[400,180,.88],[462,152,1.12],[525,172,.95],[578,160,1]];
  far.forEach(function(t){ trees += '<use href="#ts-pine" x="'+t[0]+'" y="'+t[1]+'" width="'+(54*t[2])+'" height="'+(80*t[2])+'"/>'; });
  var near = [[-18,215,1.7],[40,240,1.35],[470,225,1.6],[538,205,1.85]];
  var nearTrees = '';
  near.forEach(function(t){ nearTrees += '<use href="#ts-pine" x="'+t[0]+'" y="'+t[1]+'" width="'+(54*t[2])+'" height="'+(80*t[2])+'"/>'; });
  return '<svg class="t-scene" viewBox="0 0 600 515" preserveAspectRatio="xMidYMid slice" aria-hidden="true">'
  + '<defs>'
  + '<linearGradient id="ts-bg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#06150D"/><stop offset=".55" stop-color="#0F2B1B"/><stop offset="1" stop-color="#0A1A11"/></linearGradient>'
  + '<radialGradient id="ts-glow" cx=".5" cy=".36" r=".6"><stop offset="0" stop-color="#F6D04D" stop-opacity=".55"/><stop offset=".5" stop-color="#E8B825" stop-opacity=".15"/><stop offset="1" stop-color="#E8B825" stop-opacity="0"/></radialGradient>'
  + '<linearGradient id="ts-led" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#F6D04D" stop-opacity="0"/><stop offset=".3" stop-color="#F6D04D"/><stop offset=".72" stop-color="#2FBE6E"/><stop offset="1" stop-color="#2FBE6E" stop-opacity="0"/></linearGradient>'
  + '<linearGradient id="ts-top" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#3A5C46"/><stop offset="1" stop-color="#1B3023"/></linearGradient>'
  + '<linearGradient id="ts-scr" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#1B3A2B"/><stop offset="1" stop-color="#0C1913"/></linearGradient>'
  + '<symbol id="ts-pine" viewBox="0 0 54 80"><path d="M27 0L37 20H31L42 41H35L47 63H7L19 41H12L23 20H17Z"/><rect x="24" y="62" width="6" height="18"/></symbol>'
  + '<filter id="ts-b1" x="-50%" y="-10%" width="200%" height="120%"><feGaussianBlur stdDeviation="7"/></filter>'
  + '<filter id="ts-b2"><feGaussianBlur stdDeviation="2.4"/></filter>'
  + '</defs>'
  + '<rect width="600" height="515" fill="url(#ts-bg)"/><rect width="600" height="515" fill="url(#ts-glow)"/>'
  + '<g fill="#0B2216" opacity=".85">'+trees+'</g>'
  + '<g filter="url(#ts-b2)" opacity=".95"><rect x="118" y="0" width="5" height="250" fill="url(#ts-led)"/><rect x="296" y="0" width="5" height="270" fill="url(#ts-led)"/><rect x="476" y="0" width="5" height="250" fill="url(#ts-led)"/></g>'
  + '<g opacity=".95"><rect x="119.5" y="0" width="2" height="250" fill="url(#ts-led)"/><rect x="297.5" y="0" width="2" height="270" fill="url(#ts-led)"/><rect x="477.5" y="0" width="2" height="250" fill="url(#ts-led)"/></g>'
  + '<ellipse cx="300" cy="330" rx="340" ry="64" fill="#D6EEDD" opacity=".12" filter="url(#ts-b1)"/>'
  + '<g fill="#07150D" opacity=".96">'+nearTrees+'</g>'
  + '<ellipse cx="300" cy="352" rx="330" ry="52" fill="#CFE9D8" opacity=".09" filter="url(#ts-b1)"/>'
  /* plataforma de piedra */
  + '<polygon points="30,332 570,332 612,440 -12,440" fill="url(#ts-top)"/><polygon points="30,332 570,332 574,338 26,338" fill="#F6D04D" opacity=".28"/>'
  + '<polygon points="-12,440 612,440 612,515 -12,515" fill="#0B170F"/>'
  + '<g fill="#3E6B4D" opacity=".55"><ellipse cx="90" cy="404" rx="26" ry="5"/><ellipse cx="500" cy="410" rx="34" ry="6"/><ellipse cx="300" cy="426" rx="40" ry="5"/></g>'
  /* laptops */
  + '<g transform="translate(70,262)"><path d="M0 70L18 6H156L174 70Z" fill="url(#ts-scr)" stroke="#5B7C69" stroke-width="2"/><path d="M-8 70H182L196 92H-22Z" fill="#475B50"/><path d="M28 14H146L158 58H16Z" fill="#E8B825" opacity=".12"/></g>'
  + '<g transform="translate(222,290)"><path d="M6 66L20 8H158L172 66Z" fill="url(#ts-scr)" stroke="#6C8F7A" stroke-width="2"/><path d="M-6 66H184L198 88H-20Z" fill="#53695C"/><rect x="30" y="18" width="118" height="38" rx="4" fill="#F6D04D" opacity=".16"/></g>'
  + '<g transform="translate(386,276)"><path d="M0 74L16 8H136L152 74Z" fill="#0B1510" stroke="#40594A" stroke-width="2"/><path d="M-8 74H160L172 94H-20Z" fill="#2B3A31"/></g>'
  /* audífonos y bocina */
  + '<g transform="translate(40,338)"><path d="M6 30C6 -8 66 -8 66 30" fill="none" stroke="#0E1512" stroke-width="9" stroke-linecap="round"/><rect x="-4" y="24" width="20" height="34" rx="9" fill="#141C18"/><rect x="56" y="24" width="20" height="34" rx="9" fill="#141C18"/></g>'
  + '<g transform="translate(468,330)"><rect x="0" y="0" width="46" height="70" rx="22" fill="#1B3A63"/><rect x="6" y="8" width="8" height="54" rx="4" fill="#2C5C9A" opacity=".7"/><circle cx="23" cy="18" r="3" fill="#0C1A2E"/></g>'
  + '<g transform="translate(402,372)"><rect x="0" y="0" width="54" height="30" rx="5" fill="#2A332E"/><rect x="5" y="5" width="44" height="3" rx="1.5" fill="#46554C"/><rect x="5" y="12" width="44" height="3" rx="1.5" fill="#46554C"/></g>'
  + '<g transform="translate(236,396)"><rect x="0" y="0" width="64" height="16" rx="8" fill="#2D3B33"/></g>'
  + '</svg>';
}

/* ---------- Utilidades ---------- */
var root, ovStack = [], suppressPop = false, liveItems = [], liveIdx = 0, liveTimer = null;
function $(s, ctx){ return (ctx || root).querySelector(s); }
function $$(s, ctx){ return Array.prototype.slice.call((ctx || root).querySelectorAll(s)); }
function esc(s){ return String(s == null ? '' : s).replace(/[&<>"']/g, function(m){ return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[m]; }); }
function money(n){ return Number(n || 0).toFixed(2); }
function imgOpt(url, w){
  try{
    if(!url || typeof url !== 'string') return url;
    var marca = '/image/upload/', i = url.indexOf(marca);
    if(i < 0 || url.indexOf('res.cloudinary.com') < 0) return url;
    var resto = url.slice(i + marca.length);
    if(/^[a-z]{1,3}_[^/]*\//.test(resto)) return url;
    return url.slice(0, i + marca.length) + 'f_auto,q_auto,c_limit,w_' + w + '/' + resto;
  }catch(_){ return url; }
}
function waLink(msg){ return 'https://wa.me/' + CFG.wa + (msg ? '?text=' + encodeURIComponent(msg) : ''); }
function firstImg(p){
  if(p.imagenUrl) return p.imagenUrl;
  var arr = p.imagenes;
  if(typeof arr === 'string'){ try{ arr = JSON.parse(arr); }catch(e){ arr = null; } }
  return (Array.isArray(arr) && arr[0]) ? arr[0] : '';
}
var toastTimer;
function toast(msg){
  var t = $('.t-toast'); if(!t) return;
  t.textContent = msg; t.classList.add('show');
  clearTimeout(toastTimer); toastTimer = setTimeout(function(){ t.classList.remove('show'); }, 2600);
}
function soon(what, fase){ toast(what + ' se activa en la Fase ' + fase + '.'); }

/* Lectura de productos: SOLO columnas públicas (jamás comisiones). */
var SELECT = 'id,nombre,categoria,subcategoria,precioBase,precioAntes,imagenUrl,imagenes,disponible,stock,nuevoSemana';
var ACTIVOS = 'and=(or(activo.is.null,activo.eq.true),or(disponible.is.null,disponible.eq.true))';
function rest(path, ms){
  var ctrl = (typeof AbortController !== 'undefined') ? new AbortController() : null;
  var timer = setTimeout(function(){ if(ctrl) ctrl.abort(); }, ms || 9000);
  return fetch(CFG.supabaseUrl + '/rest/v1/' + path, {
    headers: { apikey: CFG.anonKey, Authorization: 'Bearer ' + CFG.anonKey, Accept: 'application/json' },
    signal: ctrl ? ctrl.signal : undefined
  }).then(function(r){
    clearTimeout(timer);
    if(!r.ok) throw new Error('HTTP ' + r.status);
    return r.json();
  }, function(e){ clearTimeout(timer); throw e; });
}

/* ---------- Paneles con soporte del botón "atrás" ---------- */
function lockCheck(){ document.body.classList.toggle('t-lock', ovStack.length > 0); }
function openOv(id, replace){
  var el = $('#' + id); if(!el) return;
  if(replace){ closeAll(true); }
  if(ovStack.indexOf(id) >= 0) return;
  ovStack.push(id); el.classList.add('open'); lockCheck();
  try{
    if(replace && history.state && history.state.tov) history.replaceState({ tov:id }, '', location.href);
    else history.pushState({ tov:id }, '', location.href);
  }catch(e){}
  if(id === 'ov-search'){ var inp = $('#t-q'); if(inp) setTimeout(function(){ try{ inp.focus(); }catch(e){} }, 280); }
}
function closeOv(id, fromPop){
  var i = ovStack.indexOf(id); if(i < 0) return;
  ovStack.splice(i, 1);
  var el = $('#' + id); if(el) el.classList.remove('open');
  lockCheck();
  if(!fromPop){ suppressPop = true; try{ history.back(); }catch(e){ suppressPop = false; } }
}
function closeAll(noHistory){
  var ids = ovStack.slice();
  ovStack = [];
  ids.forEach(function(id){ var el = $('#' + id); if(el) el.classList.remove('open'); });
  lockCheck();
  if(!noHistory && ids.length){ suppressPop = true; try{ history.go(-ids.length); }catch(e){ suppressPop = false; } }
}
window.addEventListener('popstate', function(){
  if(suppressPop){ suppressPop = false; return; }
  if(ovStack.length){
    var id = ovStack.pop();
    var el = $('#' + id); if(el) el.classList.remove('open');
    lockCheck();
  }
});
document.addEventListener('keydown', function(e){
  if(e.key === 'Escape' && ovStack.length) closeOv(ovStack[ovStack.length - 1]);
});

/* ---------- Pasar a la app de gestores ---------- */
function goGestor(){
  closeAll(true);
  document.documentElement.classList.remove('modo-tienda');
  try{ history.replaceState(null, '', location.pathname + location.search + '#gestor'); }catch(e){}
  window.scrollTo(0, 0);
}

/* ---------- Construcción de la página ---------- */
function build(){
  var avisos = CFG.avisos.map(function(a){
    return '<span class="t-marq-item">' + ic(a.ic) + esc(a.t) + '</span><span class="t-marq-sep">//</span>';
  }).join('');
  var help = [
    { ic:'bag',   t:'Consultar un producto',  s:'Te ayudamos a elegir',          m:'Hola, quiero consultar por un producto de Digital Store.' },
    { ic:'truck', t:'Costo de envío',         s:'Según tu municipio',            m:'Hola, quisiera saber el costo de envío a mi zona.' },
    { ic:'clock', t:'Estado de mi pedido',    s:'Seguimiento de tu compra',      m:'Hola, quiero saber el estado de mi pedido.' },
    { ic:'chat',  t:'Hablar con un asesor',   s:'Atención directa',              m:'Hola, necesito ayuda con una compra en Digital Store.' }
  ].map(function(h){
    return '<a class="t-opt" href="' + waLink(h.m) + '" target="_blank" rel="noopener">' + ic(h.ic) + '<span>' + esc(h.t) + '<small>' + esc(h.s) + '</small></span></a>';
  }).join('');

  root.innerHTML =
  '<header class="t-header">'
  +   '<button type="button" class="t-brand" data-act="home" aria-label="Digital Store — inicio">'
  +     '<span class="t-logo">' + PINE + '</span>'
  +     '<span class="t-wordmark">DIGITAL <b>STORE</b></span>'
  +   '</button>'
  +   '<div class="t-actions">'
  +     '<button type="button" class="t-iconbtn t-search" data-act="search" aria-label="Buscar">' + ic('search') + '</button>'
  +     '<button type="button" class="t-iconbtn t-cart" data-act="cart" aria-label="Carrito">' + ic('cart') + '<span class="t-badge" id="t-badge" hidden>0</span></button>'
  +     '<button type="button" class="t-account" data-act="account" aria-label="Mi cuenta">' + ic('user') + '</button>'
  +     '<button type="button" class="t-iconbtn" data-act="menu" aria-label="Menú">' + ic('menu') + '</button>'
  +   '</div>'
  + '</header>'

  + '<div class="t-main">'
  + '<section class="t-hero" id="inicio"><div class="t-hero-inner">'
  +   '<div class="t-hero-copy">'
  +     '<span class="t-pill">' + ic('truck') + 'DIGITAL STORE - TIENDA EN LA HABANA</span>'
  +     '<h1 class="t-h1">Calidad real,<br><em>entregada rápido.</em></h1>'
  +     '<p class="t-lead">Móviles, computación, electrodomésticos, gaming y más, con productos disponibles al momento, entrega en toda La Habana y atención directa por WhatsApp.</p>'
  +     '<div class="t-cta">'
  +       '<button type="button" class="t-btn t-btn-gold" data-act="shop">Empiece su compra</button>'
  +       '<button type="button" class="t-btn t-btn-ghost" data-act="news">Ver lo nuevo esta semana</button>'
  +     '</div>'
  +     '<button type="button" class="t-gestor-link" data-act="gestor">¿Eres gestor? <b>Inicia sesión</b> →</button>'
  +   '</div>'
  +   '<div class="t-media">' + sceneSVG()
  +     '<img class="t-herophoto" alt="" decoding="async">'
  +     '<button type="button" class="t-live" id="t-live" data-act="live" aria-label="Producto disponible ahora"></button>'
  +   '</div>'
  + '</div></section>'

  + '<div class="t-marquee" aria-label="Avisos"><div class="t-marq-track">' + avisos + avisos + '</div></div>'

  + '<section class="t-soon">'
  +   '<div class="t-kicker">Muy pronto</div>'
  +   '<h2 class="t-h2">Estamos preparando el catálogo completo</h2>'
  +   '<p>Mientras terminamos, puedes consultarnos cualquier producto por WhatsApp y te respondemos al momento.</p>'
  +   '<a class="t-btn t-btn-wa" href="' + waLink('Hola, quiero consultar por un producto de Digital Store.') + '" target="_blank" rel="noopener">' + ic('wa') + 'Escribir por WhatsApp</a>'
  + '</section>'
  + '</div>'

  + '<footer class="t-foot">© ' + new Date().getFullYear() + ' Digital Store · Pine Forest Innovaciones<br><button type="button" data-act="gestor">Acceso para gestores</button></footer>'

  /* Botones flotantes */
  + '<div class="t-fabs">'
  +   '<button type="button" class="t-fab t-fab-help" data-act="help" aria-label="Ayuda rápida">' + ic('chat') + '</button>'
  +   '<a class="t-fab t-fab-wa" href="' + waLink('Hola, quiero información de Digital Store.') + '" target="_blank" rel="noopener" aria-label="Escribir por WhatsApp">' + ic('wa') + '</a>'
  + '</div>'

  /* Menú */
  + '<div class="t-ov" id="ov-menu"><div class="t-scrim" data-close="ov-menu"></div><aside class="t-panel" role="dialog" aria-label="Menú">'
  +   '<div class="t-menu-head"><div class="t-brand"><span class="t-logo">' + PINE + '</span><span class="t-wordmark">DIGITAL <b>STORE</b></span></div>'
  +   '<button type="button" class="t-close dark" data-close="ov-menu" aria-label="Cerrar">' + ic('x') + '</button></div>'
  +   '<nav class="t-menu-list">'
  +     '<button type="button" class="t-menu-item" data-act="home">' + ic('home') + 'Inicio</button>'
  +     '<button type="button" class="t-menu-item" data-act="shop">' + ic('bag') + 'Tienda<span class="t-chip">Fase 3</span></button>'
  +     '<button type="button" class="t-menu-item" data-act="news">' + ic('star') + 'Nuevo esta semana<span class="t-chip">Fase 2</span></button>'
  +     '<button type="button" class="t-menu-item" data-act="faq">' + ic('help') + 'Preguntas frecuentes<span class="t-chip">Fase 2</span></button>'
  +     '<div class="t-menu-sep"></div>'
  +     '<a class="t-menu-item" href="' + waLink('Hola, quiero información de Digital Store.') + '" target="_blank" rel="noopener">' + ic('wa') + 'Escríbenos por WhatsApp</a>'
  +     '<button type="button" class="t-menu-item" data-act="gestor">' + ic('key') + 'Soy gestor — Iniciar sesión</button>'
  +   '</nav>'
  + '</aside></div>'

  /* Carrito (vacío; la compra completa llega en la Fase 5) */
  + '<div class="t-ov" id="ov-cart"><div class="t-scrim" data-close="ov-cart"></div><aside class="t-panel" role="dialog" aria-label="Mi carrito">'
  +   '<div class="t-cart-head"><div><h3>Mi Carrito</h3><p id="t-cart-count">0 productos seleccionados</p></div>'
  +   '<button type="button" class="t-close" data-close="ov-cart" aria-label="Cerrar">' + ic('x') + '</button></div>'
  +   '<div class="t-empty"><div class="t-empty-ring">' + ic('cart') + '</div><h4>Tu carrito está vacío</h4>'
  +   '<p>Agrega algunos productos increíbles para comenzar</p>'
  +   '<button type="button" class="t-btn t-btn-green" data-act="shop-from-cart">Continuar comprando</button></div>'
  + '</aside></div>'

  /* Cuenta */
  + '<div class="t-ov" id="ov-account"><div class="t-scrim" data-close="ov-account"></div><div class="t-sheet" role="dialog" aria-label="Mi cuenta">'
  +   '<div class="t-grab"></div><h3>Mi cuenta</h3>'
  +   '<p class="t-sub">Las cuentas de cliente, con puntos y cupones, llegarán más adelante. Por ahora puedes comprar sin registrarte.</p>'
  +   '<div class="t-sheet-actions">'
  +     '<button type="button" class="t-btn t-btn-gold" data-act="gestor">Soy gestor — Iniciar sesión</button>'
  +     '<a class="t-btn t-btn-wa" href="' + waLink('Hola, quiero información de Digital Store.') + '" target="_blank" rel="noopener">' + ic('wa') + 'Escribirnos por WhatsApp</a>'
  +   '</div>'
  + '</div></div>'

  /* Ayuda rápida (botón dorado) */
  + '<div class="t-ov" id="ov-help"><div class="t-scrim" data-close="ov-help"></div><div class="t-sheet" role="dialog" aria-label="Ayuda rápida">'
  +   '<div class="t-grab"></div><h3>¿En qué te ayudamos?</h3>'
  +   '<p class="t-sub">Elige una opción y te respondemos por WhatsApp.</p>'
  +   '<div class="t-sheet-actions">' + help + '</div>'
  + '</div></div>'

  /* Búsqueda */
  + '<div class="t-ov" id="ov-search"><div class="t-scrim" data-close="ov-search"></div><div class="t-full" role="dialog" aria-label="Buscar productos">'
  +   '<div class="t-search-top"><input id="t-q" type="search" inputmode="search" enterkeyhint="search" autocomplete="off" placeholder="Buscar productos…" aria-label="Buscar productos">'
  +   '<button type="button" class="t-close dark" data-close="ov-search" aria-label="Cerrar">' + ic('x') + '</button></div>'
  +   '<div class="t-results" id="t-results"><div class="t-hint">Escribe al menos 2 letras para buscar.</div></div>'
  + '</div></div>'

  + '<div class="t-toast" role="status" aria-live="polite"></div>';
}

/* ---------- Carrito (contador) ---------- */
function cartCount(){
  try{
    var c = JSON.parse(localStorage.getItem('ds_tienda_cart') || '[]');
    return Array.isArray(c) ? c.reduce(function(s, x){ return s + (Number(x.qty) || 0); }, 0) : 0;
  }catch(e){ return 0; }
}
function renderCartBadge(){
  var n = cartCount(), b = $('#t-badge'), c = $('#t-cart-count');
  if(b){ b.textContent = n > 99 ? '99+' : n; b.hidden = n === 0; }
  if(c) c.textContent = n + (n === 1 ? ' producto seleccionado' : ' productos seleccionados');
}

/* ---------- Tarjeta "disponible ahora" ---------- */
function withImg(rows){ return (rows || []).filter(function(p){ return !!firstImg(p); }); }
function loadLive(){
  var base = 'productos?select=' + SELECT + '&' + ACTIVOS;
  return rest(base + '&nuevoSemana=eq.true&order=nuevoSemanaDesde.desc.nullslast&limit=14').then(withImg)
    .then(function(rows){
      if(rows.length) return rows;
      return rest(base + '&order=fechaCreacion.desc.nullslast&limit=14').then(withImg);
    })
    .catch(function(){
      return rest(base + '&limit=14').then(withImg);
    });
}
function showLive(){
  var el = $('#t-live'); if(!el || !liveItems.length) return;
  var p = liveItems[liveIdx % liveItems.length];
  el.innerHTML = '<img class="t-live-img" src="' + esc(imgOpt(firstImg(p), 160)) + '" alt="" decoding="async">'
    + '<span class="t-live-txt"><div class="t-live-name">' + esc(p.nombre) + '</div>'
    + '<div class="t-live-meta">Disponible ahora • $' + money(precioPublico(p)) + ' USD</div></span>';
  el.dataset.id = p.id;
  el.classList.add('on');
}
function rotateLive(){
  var el = $('#t-live'); if(!el || liveItems.length < 2 || document.hidden) return;
  el.classList.add('swap');
  setTimeout(function(){ liveIdx++; showLive(); el.classList.remove('swap'); }, 350);
}
function startLive(){
  loadLive().then(function(rows){
    liveItems = rows.slice(0, 6);
    if(!liveItems.length) return;
    showLive();
    clearInterval(liveTimer);
    liveTimer = setInterval(rotateLive, CFG.liveRotateMs);
  }).catch(function(){ /* sin conexión: la tarjeta simplemente no aparece */ });
}

/* ---------- Foto de portada (con respaldo dibujado) ---------- */
function loadHero(){
  var probe = new Image();
  probe.onload = function(){
    var im = $('.t-herophoto'); if(!im) return;
    im.src = CFG.heroImg;
    im.onload = function(){ im.classList.add('on'); };
  };
  probe.src = CFG.heroImg;
}

/* ---------- Búsqueda ---------- */
var searchTimer, searchSeq = 0;
function hint(txt){ return '<div class="t-hint">' + esc(txt) + '</div>'; }
function onSearchInput(){
  var q = $('#t-q').value.trim(), box = $('#t-results');
  clearTimeout(searchTimer);
  if(q.length < 2){ box.innerHTML = hint('Escribe al menos 2 letras para buscar.'); return; }
  box.innerHTML = hint('Buscando…');
  searchTimer = setTimeout(function(){ doSearch(q); }, 350);
}
function doSearch(q){
  var seq = ++searchSeq;
  var term = q.replace(/[%*_,()"\\]/g, ' ').replace(/\s+/g, ' ').trim();
  if(term.length < 2){ $('#t-results').innerHTML = hint('Escribe al menos 2 letras para buscar.'); return; }
  rest('productos?select=' + SELECT + '&or=(activo.is.null,activo.eq.true)&nombre=ilike.*' + encodeURIComponent(term) + '*&order=nombre.asc&limit=14')
  .then(function(rows){
    if(seq !== searchSeq) return;
    var box = $('#t-results');
    if(!rows.length){ box.innerHTML = hint('No encontramos productos con “' + q + '”.'); return; }
    box.innerHTML = rows.map(function(p){
      var price = precioPublico(p), antes = Number(p.precioAntes) || 0;
      var out = p.disponible === false;
      return '<button type="button" class="t-res" data-id="' + esc(p.id) + '">'
        + '<img src="' + esc(imgOpt(firstImg(p), 160)) + '" alt="" loading="lazy" decoding="async">'
        + '<span class="t-res-body"><span class="t-res-cat">' + esc(p.categoria || '') + '</span>'
        + '<span class="t-res-name" style="display:block">' + esc(p.nombre) + '</span>'
        + '<span class="t-res-price">' + (antes > price ? '<s>$' + money(antes) + '</s>' : '') + '$' + money(price) + ' USD'
        + (out ? '<span class="t-tag out">Agotado</span>' : '') + '</span></span></button>';
    }).join('');
  }).catch(function(){
    if(seq !== searchSeq) return;
    $('#t-results').innerHTML = hint('No pudimos conectar. Revisa tu internet e inténtalo de nuevo.');
  });
}

/* ---------- Eventos ---------- */
function onClick(e){
  var closer = e.target.closest('[data-close]');
  if(closer){ closeOv(closer.getAttribute('data-close')); return; }
  var res = e.target.closest('.t-res');
  if(res){ soon('La ficha del producto', 4); return; }
  var btn = e.target.closest('[data-act]');
  if(!btn) return;
  var act = btn.getAttribute('data-act');
  switch(act){
    case 'home': closeAll(); window.scrollTo({ top:0, behavior:'smooth' }); break;
    case 'search': openOv('ov-search'); break;
    case 'cart': openOv('ov-cart'); break;
    case 'account': openOv('ov-account'); break;
    case 'menu': openOv('ov-menu'); break;
    case 'help': openOv('ov-help'); break;
    case 'gestor': goGestor(); break;
    case 'shop': closeAll(); soon('El catálogo completo', 3); break;
    case 'shop-from-cart': closeAll(); soon('El catálogo completo', 3); break;
    case 'news': closeAll(); soon('“Nuevo esta semana”', 2); break;
    case 'faq': closeAll(); soon('Las preguntas frecuentes', 2); break;
    case 'live': soon('La ficha del producto', 4); break;
  }
}

function init(){
  root = document.getElementById('tienda');
  if(!root) return;
  document.title = 'Digital Store';
  build();
  renderCartBadge();
  root.addEventListener('click', onClick);
  $('#t-q').addEventListener('input', onSearchInput);
  window.addEventListener('storage', renderCartBadge);
  loadHero();
  startLive();
}
if(document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else init();
})();
