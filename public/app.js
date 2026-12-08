const state = { products: [], pets: [], filter: 'All things', cart: readCart(), lastOrder: null };
const page = document.body.dataset.page || 'home';
const $ = (selector, root = document) => root.querySelector(selector);
const $$ = (selector, root = document) => [...root.querySelectorAll(selector)];
const money = amount => `${new Intl.NumberFormat('en-ET', { maximumFractionDigits: 0 }).format(amount)} Birr`;
const photo = (src, width = 700) => {
  if (!src) return '';
  if (/^(https?:)?\/\//.test(src) || src.startsWith('images/')) return src;
  return `https://images.unsplash.com/${src}?auto=format&fit=crop&w=${width}&q=82`;
};
function readCart() { try { return JSON.parse(localStorage.getItem('field-fable-cart-ethiopia') || '[]'); } catch { return []; } }
function saveCart() { localStorage.setItem('field-fable-cart-ethiopia', JSON.stringify(state.cart)); renderCart(); }
function safe(text) { return String(text).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]); }
const productIcons = {
  'fresh-milk': `<svg viewBox="0 0 120 100" aria-hidden="true"><circle class="art-fill" cx="60" cy="50" r="28"/><circle class="art-ring" cx="60" cy="50" r="38"/><path class="art-cream" d="M50 22h20l6 8v52H44V30z"/><path class="art-cream" d="M52 16h16v10H52z"/><path class="art-yellow" d="M46 48h28v32H46z"/><path class="art-line" d="M54 38h12"/></svg>`,
  'farm-cheese': `<svg viewBox="0 0 120 100" aria-hidden="true"><circle class="art-fill" cx="60" cy="50" r="28"/><circle class="art-ring" cx="60" cy="50" r="38"/><path class="art-yellow" d="M28 38l62 18v28L28 66z"/><circle class="art-cream" cx="52" cy="56" r="5"/><circle class="art-cream" cx="68" cy="64" r="4"/><circle class="art-cream" cx="48" cy="68" r="3"/></svg>`,
  'lamb-box': `<svg viewBox="0 0 120 100" aria-hidden="true"><circle class="art-fill" cx="60" cy="50" r="28"/><circle class="art-ring" cx="60" cy="50" r="38"/><path class="art-cream" d="M31 58c-4-7 2-13 8-11-1-8 9-11 14-5 5-8 16-5 16 2 8-1 12 8 6 13 5 6 0 14-8 12H40c-8 1-13-5-9-11z"/><path class="art-yellow" d="M68 47c5-7 16-5 18 3l-2 16-13 2-6-8z"/><circle cx="78" cy="56" r="1.5" fill="#553b37"/><path class="art-line" d="M43 69l-2 9m15-9v9m14-10 2 10"/></svg>`,
  'beef-box': `<svg viewBox="0 0 120 100" aria-hidden="true"><circle class="art-fill" cx="60" cy="50" r="28"/><circle class="art-ring" cx="60" cy="50" r="38"/><path class="art-yellow" d="M31 49c0-9 7-15 18-15h20c10 0 17 7 17 17v14H42c-7 0-11-7-11-16z"/><path class="art-cream" d="M72 39c9-5 20-1 21 9l-4 12-17-2z"/><circle cx="84" cy="47" r="1.4" fill="#553b37"/><path class="art-line" d="M44 65l-2 11m17-11v11m18-11 1 10"/></svg>`,
  'whole-chicken': `<svg viewBox="0 0 120 100" aria-hidden="true"><circle class="art-fill" cx="60" cy="50" r="28"/><circle class="art-ring" cx="60" cy="50" r="38"/><path class="art-yellow" d="M29 57c2-12 12-19 26-17 9 1 14 7 18 13l13 2-3 10-14 1c-8 9-24 10-34 3-5-3-7-7-6-12z"/><circle class="art-yellow" cx="70" cy="38" r="9"/><path class="art-yellow" d="M67 29c-4-6 3-8 5-3 4-5 8 1 4 4zM78 37l10 4-10 4z"/><circle cx="73" cy="37" r="1.4" fill="#553b37"/></svg>`,
  'wool-throw': `<svg viewBox="0 0 120 100" aria-hidden="true"><circle class="art-fill" cx="60" cy="50" r="28"/><circle class="art-ring" cx="60" cy="50" r="38"/><circle class="art-green" cx="60" cy="48" r="22"/><path class="art-line" d="M46 40c10 4 20 12 24 24M44 52c14 2 24 10 28 20M52 32c6 10 6 22 0 32"/><path class="art-line" d="M78 46c10-2 18 8 16 16"/></svg>`,
  'cotton-cloth': `<svg viewBox="0 0 120 100" aria-hidden="true"><circle class="art-fill" cx="60" cy="50" r="28"/><circle class="art-ring" cx="60" cy="50" r="38"/><path class="art-cream" d="M34 32h52v44H34z"/><path class="art-line" d="M42 40h36M42 50h36M42 60h36"/><path class="art-green" d="M78 28c8-2 14 6 10 12 8 2 8 12 0 14-2 8-12 8-16 2-8 4-16-4-12-12-6-6 2-16 18-16z"/></svg>`,
  'farm-compost': `<svg viewBox="0 0 120 100" aria-hidden="true"><circle class="art-fill" cx="60" cy="50" r="28"/><circle class="art-ring" cx="60" cy="50" r="38"/><path class="art-green" d="M60 22l12 18H48z"/><path class="art-green" d="M38 58l-16-8 8-16"/><path class="art-green" d="M82 58l8 18-18 2"/><path class="art-cream" d="M70 48c12-8 28-2 30 12 8 2 8 16-2 20-2 10-16 12-24 4-10 6-24 0-22-12-8-4 0-18 18-24z"/></svg>`,
  'bagged-manure': `<svg viewBox="0 0 120 100" aria-hidden="true"><circle class="art-fill" cx="60" cy="50" r="28"/><circle class="art-ring" cx="60" cy="50" r="38"/><path class="art-yellow" d="M40 38h40l6 10v36H34V48z"/><path class="art-green" d="M46 32h28l4 8H42z"/><path class="art-line" d="M48 58h24m-24 10h24"/></svg>`,
  'work-harness': `<svg viewBox="0 0 120 100" aria-hidden="true"><circle class="art-fill" cx="60" cy="50" r="28"/><circle class="art-ring" cx="60" cy="50" r="38"/><path class="art-yellow" d="M30 48c16-10 40-8 50 8 4 6 2 14-6 16l-8 18H44l-6-16c-10 0-16-10-8-26z"/><path class="art-green" d="M44 58h28l-4 8H48z"/><circle class="art-green" cx="88" cy="70" r="12"/><circle cx="88" cy="70" r="5" fill="#fff8e4" stroke="#684642" stroke-width="1.4"/></svg>`,
  'leather-leash': `<svg viewBox="0 0 120 100" aria-hidden="true"><circle class="art-fill" cx="60" cy="50" r="28"/><circle class="art-ring" cx="60" cy="50" r="38"/><path class="art-yellow" d="M35 56c0-11 8-19 20-19s20 8 20 19v10H35z"/><path class="art-green" d="M78 36c13 4 18 16 13 27-4 10-14 14-22 10"/><circle class="art-cream" cx="72" cy="74" r="4"/></svg>`,
  'tilapia': `<svg viewBox="0 0 120 100" aria-hidden="true"><circle class="art-fill" cx="60" cy="50" r="28"/><circle class="art-ring" cx="60" cy="50" r="38"/><path class="art-yellow" d="M28 52c12-12 34-10 50 0 8 5 14 8 20 8-6 0-12 3-20 8-16 10-38 12-50 0-4-4-4-12 0-16z"/><path class="art-yellow" d="M98 60l12-10v20z"/><circle cx="42" cy="54" r="1.6" fill="#553b37"/><path class="art-line" d="M58 50c6 6 6 14 0 20"/></svg>`,
  'shrimp': `<svg viewBox="0 0 120 100" aria-hidden="true"><circle class="art-fill" cx="60" cy="50" r="28"/><circle class="art-ring" cx="60" cy="50" r="38"/><path class="art-cream" d="M34 58c0-14 12-24 26-20 10 3 14 12 10 20 8 2 12 12 4 18-6 5-16 2-18-6-10 4-22 0-22-12z"/><path class="art-line" d="M48 46c8 2 12 8 12 16M56 44c8 4 12 12 8 20"/><circle cx="44" cy="50" r="1.4" fill="#553b37"/></svg>`
};
const genericIcon = `<svg viewBox="0 0 120 100" aria-hidden="true"><circle class="art-fill" cx="60" cy="50" r="28"/><circle class="art-ring" cx="60" cy="50" r="38"/><path class="art-yellow" d="M34 58c0-12 10-20 22-18 8 1 12 6 14 12l12 2-2 8-12 1c-6 7-18 8-27 2-5-3-7-4-7-7z"/><circle cx="48" cy="53" r="1.5" fill="#553b37"/><path class="art-line" d="M42 70l-2 8m14-8v8"/></svg>`;
function productIcon(product) { return productIcons[product.id] || genericIcon; }
function cardDots(active = 0, className = 'product-dots') { return `<span class="${className}" aria-hidden="true">${Array.from({ length: 5 }, (_, index) => `<i class="${index === active ? 'active' : ''}"></i>`).join('')}</span>`; }

function renderProducts() {
  const grid = $('#shop-grid');
  if (!grid) return;
  const list = state.filter === 'All things' ? state.products : state.products.filter(p => p.category === state.filter);
  grid.innerHTML = list.map((p, i) => `<article class="product-card" style="--card-delay:${i * 65}ms"><div class="product-image-wrap"><div class="product-illustration" role="img" aria-label="Illustration for ${safe(p.name)}">${productIcon(p)}</div><span class="product-tag">Sample price</span><button class="product-favorite" aria-label="Save ${safe(p.name)}" aria-pressed="false" data-favorite>♡</button></div><div class="product-info"><div class="product-title-row"><h3 class="product-title">${safe(p.name)}</h3><span class="product-price">${money(p.price)}</span></div><div class="product-meta">${safe(p.unit)} · ${safe(p.tag)}</div><p class="product-description">${safe(p.description)}</p>${cardDots(i % 5)}<button class="add-button" data-add="${safe(p.id)}">Add to bag <span>+</span></button></div></article>`).join('') || '<p>Nothing here just yet.</p>';
}
function renderPets() {
  const grid = $('#pet-grid');
  if (!grid) return;
  grid.innerHTML = state.pets.map((p, i) => `<article class="pet-card" style="--card-delay:${i * 90}ms"><div class="pet-image"><img src="${photo(p.image, 650)}" alt="${safe(p.name)} looking for a caring home" loading="lazy"></div><div class="pet-content"><span class="pet-type">${safe(p.type)}</span><h3>${safe(p.name)}</h3><p class="pet-note">${safe(p.note)}</p>${cardDots(i + 1, 'pet-dots')}<button class="meet-button" data-meet="${safe(p.id)}">Ask to meet <span>↗</span></button></div></article>`).join('');
}
function renderCart() {
  const count = state.cart.reduce((total, line) => total + line.quantity, 0);
  const subtotal = state.cart.reduce((total, line) => total + line.price * line.quantity, 0);
  if ($('#cart-count')) $('#cart-count').textContent = count;
  if ($('#drawer-count')) $('#drawer-count').textContent = `(${count})`;
  if ($('#subtotal')) $('#subtotal').textContent = money(subtotal);
  if ($('#cart-items')) $('#cart-items').innerHTML = state.cart.length ? state.cart.map(line => `<div class="cart-line"><div class="cart-line-icon" aria-hidden="true">${productIcon(line)}</div><div><h3>${safe(line.name)}</h3><small>${money(line.price)} each</small></div><div class="cart-line-right"><b>${money(line.price * line.quantity)}</b><div class="quantity-control"><button aria-label="Remove one ${safe(line.name)}" data-quantity="-1" data-id="${safe(line.id)}">−</button><small>${line.quantity}</small><button aria-label="Add one ${safe(line.name)}" data-quantity="1" data-id="${safe(line.id)}">+</button></div></div></div>`).join('') : '<p class="empty-cart">Your bag is waiting for a little something.</p>';
  if ($('#checkout-button')) $('#checkout-button').disabled = !state.cart.length;
}
function openCart() { $('#cart-drawer').classList.add('open'); $('#scrim').classList.add('open'); $('#cart-drawer').setAttribute('aria-hidden', 'false'); document.body.style.overflow = 'hidden'; }
function closeCart() { $('#cart-drawer').classList.remove('open'); $('#scrim').classList.remove('open'); $('#cart-drawer').setAttribute('aria-hidden', 'true'); document.body.style.overflow = ''; }
function syncTabs() {
  $$('.tab').forEach(tab => tab.classList.toggle('active', tab.dataset.filter === state.filter));
}
async function loadStore() {
  const needsProducts = !!$('#shop-grid');
  const needsPets = !!$('#pet-grid');
  try {
    const [productsRes, petsRes] = await Promise.all([
      needsProducts || page === 'home' ? fetch('data/products.json') : Promise.resolve(null),
      needsPets || page === 'home' ? fetch('data/pets.json') : Promise.resolve(null)
    ]);
    if (productsRes && productsRes.ok) state.products = await productsRes.json();
    if (petsRes && petsRes.ok) state.pets = await petsRes.json();
    if (needsProducts) {
      const params = new URLSearchParams(location.search);
      const cat = params.get('category');
      if (cat && state.products.some(p => p.category === cat)) state.filter = cat;
      syncTabs();
      renderProducts();
    }
    if (needsPets) renderPets();
    renderCart();
  } catch {
    if (needsProducts) $('#shop-grid').innerHTML = '<p class="loading-card">The market is taking a little breather. Please refresh in a moment.</p>';
    if (needsPets) $('#pet-grid').innerHTML = '<p class="loading-card">Our friends are taking a breather. Please refresh.</p>';
  }
}
document.addEventListener('click', async event => {
  const filter = event.target.closest('[data-filter]');
  if (filter) {
    state.filter = filter.dataset.filter;
    syncTabs();
    renderProducts();
    const url = new URL(location.href);
    if (state.filter === 'All things') url.searchParams.delete('category');
    else url.searchParams.set('category', state.filter);
    history.replaceState(null, '', url);
  }
  const add = event.target.closest('[data-add]');
  if (add) {
    const product = state.products.find(p => p.id === add.dataset.add);
    if (!product) return;
    const line = state.cart.find(item => item.id === product.id);
    if (line) line.quantity += 1;
    else state.cart.push({ id: product.id, name: product.name, price: product.price, quantity: 1 });
    saveCart();
    add.innerHTML = 'In your bag <span>✓</span>';
    setTimeout(() => { if (add.isConnected) add.innerHTML = 'Add to bag <span>+</span>'; }, 1000);
  }
  const quantity = event.target.closest('[data-quantity]');
  if (quantity) {
    const line = state.cart.find(item => item.id === quantity.dataset.id);
    if (line) line.quantity += Number(quantity.dataset.quantity);
    state.cart = state.cart.filter(item => item.quantity > 0);
    saveCart();
  }
  const favorite = event.target.closest('[data-favorite]');
  if (favorite) {
    const saved = favorite.getAttribute('aria-pressed') !== 'true';
    favorite.setAttribute('aria-pressed', String(saved));
    favorite.textContent = saved ? '♥' : '♡';
  }
  const meet = event.target.closest('[data-meet]');
  if (meet) {
    const pet = state.pets.find(item => item.id === meet.dataset.meet);
    const dialog = $('#meet-dialog');
    if (pet && dialog) {
      $('#meet-pet-name').textContent = pet.name;
      $('#pet-id').value = pet.id;
      $('#meet-message').textContent = '';
      dialog.showModal();
    }
  }
});
if ($('#open-cart')) $('#open-cart').addEventListener('click', openCart);
if ($('#close-cart')) $('#close-cart').addEventListener('click', closeCart);
if ($('#scrim')) $('#scrim').addEventListener('click', closeCart);
if ($('#menu-button')) $('#menu-button').addEventListener('click', () => { const open = $('.desktop-nav').classList.toggle('open'); $('#menu-button').setAttribute('aria-expanded', String(open)); });
if ($('.desktop-nav')) $('.desktop-nav').addEventListener('click', event => { if (event.target.closest('a')) { $('.desktop-nav').classList.remove('open'); if ($('#menu-button')) $('#menu-button').setAttribute('aria-expanded', 'false'); } });
document.addEventListener('keydown', event => { if (event.key === 'Escape') closeCart(); });
if ($('#checkout-button')) $('#checkout-button').addEventListener('click', async () => {
  const button = $('#checkout-button'), message = $('#checkout-message');
  const snapshot = state.cart.map(line => ({ ...line }));
  const snapshotTotal = snapshot.reduce((sum, line) => sum + line.price * line.quantity, 0);
  button.disabled = true;
  button.textContent = 'Processing payment…';
  message.textContent = '';
  try {
    let result;
    try {
      const response = await fetch('/api/orders', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ items: state.cart.map(line => ({ id: line.id, quantity: line.quantity })) }) });
      if (!response.ok) throw Error('offline');
      result = await response.json();
    } catch {
      result = { order: { id: 'FF' + Date.now().toString().slice(-6), total: snapshotTotal, createdAt: new Date().toISOString(), items: snapshot } };
    }
    state.lastOrder = {
      id: result.order.id,
      total: result.order.total || snapshotTotal,
      createdAt: result.order.createdAt || new Date().toISOString(),
      items: result.order.items || snapshot
    };
    state.cart = [];
    localStorage.removeItem('field-fable-cart-ethiopia');
    renderCart();
    closeCart();
    openReceipt(state.lastOrder);
    message.textContent = '';
  } catch (error) { message.textContent = error.message; }
  finally { button.innerHTML = 'Place order <span>↗</span>'; button.disabled = !state.cart.length; }
});

function formatReceiptDate(iso) {
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return '—';
  const date = d.toLocaleDateString('en-GB', { day: '2-digit', month: '2-digit', year: 'numeric' });
  const time = d.toLocaleTimeString('en-GB', { hour: '2-digit', minute: '2-digit', second: '2-digit', hour12: true }).toUpperCase();
  return `${date}  ${time}`;
}

function openReceipt(order) {
  const dialog = $('#receipt-dialog');
  if (!dialog || !order) return;
  $('#receipt-amount').textContent = money(order.total);
  $('#receipt-date').textContent = formatReceiptDate(order.createdAt);
  $('#receipt-id').textContent = `#${order.id}`;
  $('#receipt-items').innerHTML = (order.items || []).map(line => `<div class="receipt-line"><span>${safe(line.name)} × ${line.quantity}</span><b>${money(line.price * line.quantity)}</b></div>`).join('');
  if (typeof dialog.showModal === 'function') dialog.showModal();
  else dialog.setAttribute('open', '');
}

function closeReceipt() {
  const dialog = $('#receipt-dialog');
  if (!dialog) return;
  if (typeof dialog.close === 'function') dialog.close();
  else dialog.removeAttribute('open');
}

function receiptHtml(order) {
  const lines = (order.items || []).map(line => `<tr><td>${safe(line.name)}</td><td>${line.quantity}</td><td>${money(line.price * line.quantity)}</td></tr>`).join('');
  return `<!doctype html><html lang="en"><head><meta charset="utf-8"><title>Receipt ${safe(order.id)}</title><style>body{font-family:Arial,sans-serif;background:#f3f4f6;padding:32px;color:#111}main{max-width:420px;margin:auto;background:#fff;border-radius:16px;padding:28px}h1{font-size:20px;margin:0 0 4px}p{color:#6b7280;font-size:13px}table{width:100%;border-collapse:collapse;margin:18px 0;font-size:13px}td,th{padding:8px 0;border-bottom:1px solid #e5e7eb;text-align:left}td:last-child,th:last-child{text-align:right}.total{font-size:22px;font-weight:700;margin-top:8px}.meta{font-size:12px;color:#9ca3af}</style></head><body><main><h1>Payment Successful!</h1><p>Field &amp; Fable Ethiopia · demo receipt</p><table><tr><th>Item</th><th>Qty</th><th>Amount</th></tr>${lines}</table><div class="total">Total: ${money(order.total)}</div><p class="meta">Order ${safe(order.id)} · ${formatReceiptDate(order.createdAt)}</p><p class="meta">No real payment was taken. Sample storefront demo.</p></main></body></html>`;
}

function downloadReceipt(order) {
  const blob = new Blob([receiptHtml(order)], { type: 'text/html;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `field-fable-receipt-${order.id}.html`;
  document.body.appendChild(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}

function printReceipt(order) {
  const win = window.open('', '_blank', 'width=480,height=640');
  if (!win) { downloadReceipt(order); return; }
  win.document.write(receiptHtml(order));
  win.document.close();
  win.focus();
  setTimeout(() => { win.print(); }, 250);
}

if ($('#receipt-close')) $('#receipt-close').addEventListener('click', closeReceipt);
if ($('#receipt-dialog')) $('#receipt-dialog').addEventListener('click', event => { if (event.target === event.currentTarget) closeReceipt(); });
if ($('#receipt-download')) $('#receipt-download').addEventListener('click', () => { if (state.lastOrder) downloadReceipt(state.lastOrder); });
if ($('#receipt-print')) $('#receipt-print').addEventListener('click', () => { if (state.lastOrder) printReceipt(state.lastOrder); });
if ($('#dialog-close')) $('#dialog-close').addEventListener('click', () => $('#meet-dialog').close());
if ($('#meet-form')) $('#meet-form').addEventListener('submit', async event => {
  event.preventDefault();
  const button = $('#meet-form button'), message = $('#meet-message');
  button.disabled = true;
  try {
    let result;
    try {
      const response = await fetch('/api/pet-inquiries', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ petId: $('#pet-id').value, name: $('#meet-name').value, email: $('#meet-email').value }) });
      if (!response.ok) throw Error('offline');
      result = await response.json();
    } catch {
      result = { message: "Thank you! We'll be in touch soon. (Demo storefront - no message was actually sent.)" };
    }
    message.textContent = result.message;
    $('#meet-form').reset();
  } catch (error) { message.textContent = error.message; }
  finally { button.disabled = false; }
});
if ($('#newsletter-form')) $('#newsletter-form').addEventListener('submit', event => {
  event.preventDefault();
  $('#newsletter-message').textContent = 'Thank you! This Ethiopia storefront demo does not save signups.';
  event.currentTarget.reset();
});
loadStore();
