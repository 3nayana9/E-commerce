// ============================================================
//  DATA — Products
// ============================================================
const PRODUCTS = [
  { id:1, name:"AeroStrike Running Shoes", category:"running", emoji:"👟", price:3499, original:5999, badge:"SALE", isNew:false },
  { id:2, name:"ProGrid Training Shorts", category:"fitness", emoji:"🩳", price:1299, original:1999, badge:"SALE", isNew:false },
  { id:3, name:"SpeedTrack Jersey", category:"running", emoji:"👕", price:1799, original:1799, badge:null, isNew:true },
  { id:4, name:"Impact Football Boots", category:"football", emoji:"⚽", price:4999, original:7499, badge:"SALE", isNew:false },
  { id:5, name:"Grip Fitness Gloves", category:"fitness", emoji:"🥊", price:799, original:1299, badge:"SALE", isNew:false },
  { id:6, name:"Court King Basketball Shoes", category:"basketball", emoji:"🏀", price:5499, original:7999, badge:"HOT", isNew:false },
  { id:7, name:"FlexCore Yoga Mat", category:"fitness", emoji:"🧘", price:1199, original:1199, badge:null, isNew:true },
  { id:8, name:"Striker Football Jersey", category:"football", emoji:"🎽", price:1499, original:2499, badge:"SALE", isNew:false },
  { id:9, name:"AllWeather Running Jacket", category:"running", emoji:"🧥", price:3999, original:5999, badge:"HOT", isNew:false },
  { id:10, name:"PowerLift Knee Sleeves", category:"fitness", emoji:"🦵", price:649, original:999, badge:"SALE", isNew:false },
  { id:11, name:"Hoop Dreams Basketball", category:"basketball", emoji:"🏐", price:1899, original:2499, badge:null, isNew:true },
  { id:12, name:"Turf Warrior Shin Guards", category:"football", emoji:"🛡️", price:899, original:1299, badge:"SALE", isNew:false },
];

// ============================================================
//  STATE
// ============================================================
let cart = JSON.parse(localStorage.getItem('strk-cart') || '[]');
let wishlist = JSON.parse(localStorage.getItem('strk-wish') || '[]');
let currentFilter = 'all';

// ============================================================
//  SAVE STATE
// ============================================================
function saveState() {
  localStorage.setItem('strk-cart', JSON.stringify(cart));
  localStorage.setItem('strk-wish', JSON.stringify(wishlist));
}

// ============================================================
//  CURSOR
// ============================================================
const cursor = document.getElementById('cursor');
const ring   = document.getElementById('cursor-ring');
document.addEventListener('mousemove', e => {
  cursor.style.left = e.clientX + 'px';
  cursor.style.top  = e.clientY + 'px';
  setTimeout(() => {
    ring.style.left = e.clientX + 'px';
    ring.style.top  = e.clientY + 'px';
  }, 60);
});
document.addEventListener('mousedown', () => {
  cursor.style.transform = 'translate(-50%,-50%) scale(0.7)';
});
document.addEventListener('mouseup', () => {
  cursor.style.transform = 'translate(-50%,-50%) scale(1)';
});

// ============================================================
//  NAVBAR SCROLL
// ============================================================
window.addEventListener('scroll', () => {
  document.getElementById('navbar').classList.toggle('scrolled', scrollY > 60);
});

// ============================================================
//  TICKER
// ============================================================
const tickerItems = ['🏃 New Running Gear Drop', '⚽ Football Boots — 30% Off', '🏋️ Fitness Collection Available', '🏀 Basketball Season Sale', '📦 Free Shipping Over ₹2000', '⚡ Use Code STRK40 for 40% Off'];
const tickerHTML = tickerItems.map(t => `<span>${t}</span><span class="dot">◆</span>`).join('') .repeat(2);
document.getElementById('ticker-inner').innerHTML = tickerHTML;

// ============================================================
//  RENDER PRODUCTS
// ============================================================
function renderProducts(filter = 'all') {
  const grid = document.getElementById('products-grid');
  const filtered = filter === 'all' ? PRODUCTS : PRODUCTS.filter(p => p.category === filter);

  grid.innerHTML = filtered.map((p, i) => {
    const discount = Math.round(((p.original - p.price) / p.original) * 100);
    const inWish = wishlist.includes(p.id);
    return `
    <div class="product-card" style="animation-delay:${i * 0.05}s">
      <div class="product-img-wrap">
        <span class="product-emoji">${p.emoji}</span>
        ${p.badge ? `<span class="product-badge ${p.isNew ? 'new-badge' : ''}">${p.badge}${discount > 0 ? ' −'+discount+'%' : ''}</span>` : ''}
        ${p.isNew ? `<span class="product-badge new-badge" style="top:auto;bottom:1rem">NEW</span>` : ''}
        <div class="product-actions">
          <button class="action-btn ${inWish ? 'wishlisted' : ''}" onclick="toggleWishlist(${p.id}, this)" title="Wishlist">
            ${inWish ? '❤️' : '🤍'}
          </button>
          <button class="action-btn" onclick="quickAdd(${p.id})" title="Quick add">+</button>
        </div>
      </div>
      <div class="product-info">
        <p class="product-cat">${p.category}</p>
        <p class="product-name">${p.name}</p>
        <div class="product-bottom">
          <div class="product-price">
            <span class="price-final">₹${p.price.toLocaleString()}</span>
            ${p.original !== p.price ? `<span class="price-original">₹${p.original.toLocaleString()}</span>` : ''}
          </div>
          <button class="add-cart-btn" id="addbtn-${p.id}" onclick="addToCart(${p.id}, this)">Add</button>
        </div>
      </div>
    </div>`;
  }).join('');
}

// ============================================================
//  FILTER
// ============================================================
function filterProducts(filter, btn) {
  currentFilter = filter;
  if (btn) {
    document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
  }
  renderProducts(filter);
  document.getElementById('products').scrollIntoView({ behavior: 'smooth' });
}

// ============================================================
//  CART
// ============================================================
function addToCart(id, btnEl) {
  const product = PRODUCTS.find(p => p.id === id);
  const existing = cart.find(i => i.id === id);
  if (existing) {
    existing.qty++;
  } else {
    cart.push({ ...product, qty: 1 });
  }
  saveState();
  updateCartUI();
  showToast('Added to Bag 🛒', product.name);

  if (btnEl) {
    btnEl.textContent = '✓';
    btnEl.classList.add('added');
    setTimeout(() => {
      btnEl.textContent = 'Add';
      btnEl.classList.remove('added');
    }, 1400);
  }

  // bump count
  const countEl = document.getElementById('cart-count');
  countEl.classList.add('bump');
  setTimeout(() => countEl.classList.remove('bump'), 400);
}

function quickAdd(id) { addToCart(id, null); }

function removeFromCart(id) {
  cart = cart.filter(i => i.id !== id);
  saveState();
  updateCartUI();
  renderCartItems();
}

function changeQty(id, delta) {
  const item = cart.find(i => i.id === id);
  if (!item) return;
  item.qty += delta;
  if (item.qty <= 0) removeFromCart(id);
  else {
    saveState();
    updateCartUI();
    renderCartItems();
  }
}

function updateCartUI() {
  const total = cart.reduce((sum, i) => sum + i.qty, 0);
  document.getElementById('cart-count').textContent = total;
  document.getElementById('cart-item-count').textContent = total + ' item' + (total !== 1 ? 's' : '');
}

function renderCartItems() {
  const list = document.getElementById('cart-items-list');
  const footer = document.getElementById('cart-footer');

  if (cart.length === 0) {
    list.innerHTML = `
      <div class="cart-empty">
        <span class="cart-empty-icon">🛒</span>
        <p>Your bag is empty</p>
        <small>Add products to get started</small>
      </div>`;
    footer.style.display = 'none';
    return;
  }

  footer.style.display = 'block';
  let total = 0;

  list.innerHTML = cart.map(item => {
    total += item.price * item.qty;
    return `
    <div class="cart-item">
      <div class="cart-item-img">${item.emoji}</div>
      <div class="cart-item-info">
        <p class="cart-item-name">${item.name}</p>
        <p class="cart-item-price">₹${item.price.toLocaleString()}</p>
        <div class="cart-item-qty">
          <button class="qty-btn" onclick="changeQty(${item.id}, -1)">−</button>
          <span class="qty-num">${item.qty}</span>
          <button class="qty-btn" onclick="changeQty(${item.id}, 1)">+</button>
        </div>
      </div>
      <button class="remove-btn" onclick="removeFromCart(${item.id})">✕</button>
    </div>`;
  }).join('');

  document.getElementById('cart-total').textContent = '₹' + total.toLocaleString();
}

function toggleCart() {
  renderCartItems();
  document.getElementById('cart-overlay').classList.toggle('open');
  document.getElementById('cart-sidebar').classList.toggle('open');
}

// ============================================================
//  WISHLIST
// ============================================================
function toggleWishlist(id, btn) {
  const idx = wishlist.indexOf(id);
  if (idx === -1) {
    wishlist.push(id);
    btn.textContent = '❤️';
    btn.classList.add('wishlisted');
    showToast('Saved to Wishlist 🤍', PRODUCTS.find(p=>p.id===id).name);
  } else {
    wishlist.splice(idx, 1);
    btn.textContent = '🤍';
    btn.classList.remove('wishlisted');
  }
  saveState();
  document.getElementById('wishlist-count').textContent = wishlist.length;
}

// ============================================================
//  CHECKOUT
// ============================================================
function openCheckout() {
  // close cart sidebar
  document.getElementById('cart-overlay').classList.remove('open');
  document.getElementById('cart-sidebar').classList.remove('open');

  // populate summary
  let total = 0;
  let summaryHTML = cart.map(i => {
    const sub = i.price * i.qty;
    total += sub;
    return `<div class="order-row"><span>${i.emoji} ${i.name} ×${i.qty}</span><span>₹${sub.toLocaleString()}</span></div>`;
  }).join('');
  summaryHTML += `
    <div class="order-row"><span>Delivery</span><span style="color:#4caf50">FREE</span></div>
    <div class="order-row total"><span>Total</span><span>₹${total.toLocaleString()}</span></div>`;
  document.getElementById('order-summary').innerHTML = summaryHTML;

  document.getElementById('checkout-modal').classList.add('open');
}

function closeCheckout() {
  document.getElementById('checkout-modal').classList.remove('open');
}

function placeOrder() {
  // Validation
  const fields = ['f-fname','f-lname','f-addr','f-city','f-pin','f-email','f-phone'];
  for (const f of fields) {
    const el = document.getElementById(f);
    if (!el.value.trim()) {
      el.style.borderColor = 'var(--accent)';
      el.focus();
      showToast('⚠️ Required', 'Please fill all fields');
      return;
    }
    el.style.borderColor = '';
  }

  // Generate order ID
  const orderId = 'STRK-' + Math.random().toString(36).substr(2,6).toUpperCase();
  document.getElementById('order-id-display').textContent = 'ORDER #' + orderId;

  // Clear cart
  cart = [];
  saveState();
  updateCartUI();

  closeCheckout();
  document.getElementById('success-modal').classList.add('open');
}

function closeSuccess() {
  document.getElementById('success-modal').classList.remove('open');
  renderProducts(currentFilter);
  document.getElementById('hero').scrollIntoView({ behavior:'smooth' });
}

// ============================================================
//  PROMO CODE COPY
// ============================================================
function copyPromo(el) {
  navigator.clipboard.writeText('STRK40').then(() => {
    showToast('✅ Copied!', 'Code STRK40 copied to clipboard');
  });
}

// ============================================================
//  MOBILE MENU
// ============================================================
function toggleMobileMenu() {
  document.getElementById('mobile-menu').classList.toggle('open');
}

// ============================================================
//  TOAST
// ============================================================
let toastTimer;
function showToast(title, msg) {
  clearTimeout(toastTimer);
  document.getElementById('toast-title').textContent = title;
  document.getElementById('toast-msg').textContent = msg;
  const t = document.getElementById('toast');
  t.classList.add('show');
  toastTimer = setTimeout(() => t.classList.remove('show'), 3000);
}

// ============================================================
//  INIT
// ============================================================
renderProducts();
updateCartUI();
document.getElementById('wishlist-count').textContent = wishlist.length;
