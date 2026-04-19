/* ============================================
   CHOCO SHOP — Application JavaScript python -m http.server 8080
   ============================================ */

// ─── Product Data ────────────────────────────
const PRODUCTS = [
  {
    id: 1,
    title: "Wireless Noise-Cancelling Headphones",
    price: 249.99,
    image: "images/product1.jpg",
    rating: 4.5,
    reviews: 128,
    category: "electronics",
    description: "Premium wireless headphones with active noise cancellation, 30-hour battery life, and ultra-comfortable over-ear design. Features Bluetooth 5.2 and Hi-Res Audio certification for studio-quality sound."
  },
  {
    id: 2,
    title: "Smart Fitness Watch Pro",
    price: 199.99,
    image: "images/product2.jpg",
    rating: 4.3,
    reviews: 95,
    category: "electronics",
    description: "Track your fitness goals with GPS, heart rate monitoring, sleep tracking, and 50+ workout modes. Water-resistant to 50m with a stunning AMOLED display."
  },
  {
    id: 3,
    title: "Premium Leather Backpack",
    price: 89.99,
    image: "images/product3.jpg",
    rating: 4.7,
    reviews: 203,
    category: "fashion",
    description: "Handcrafted genuine leather backpack with padded laptop compartment, anti-theft hidden pocket, and water-resistant coating. Perfect for work and travel."
  },
  {
    id: 4,
    title: "Portable Bluetooth Speaker",
    price: 79.99,
    image: "images/product4.jpg",
    rating: 4.4,
    reviews: 167,
    category: "electronics",
    description: "360° surround sound with deep bass in a compact, waterproof design. 20-hour playtime, built-in microphone, and daisy-chain capability for stereo pairing."
  },
  {
    id: 5,
    title: "Organic Skincare Gift Set",
    price: 59.99,
    image: "images/product5.jpg",
    rating: 4.8,
    reviews: 312,
    category: "beauty",
    description: "Luxury skincare set including cleanser, toner, serum, and moisturizer. Made with 100% organic ingredients, cruelty-free and suitable for all skin types."
  },
  {
    id: 6,
    title: "Minimalist Desk Lamp",
    price: 44.99,
    image: "images/product6.jpg",
    rating: 4.2,
    reviews: 84,
    category: "home",
    description: "Elegant LED desk lamp with adjustable color temperature (3000K-6500K), touch-sensitive dimmer, USB charging port, and flexible gooseneck design."
  }
];

// ─── Cart Management (localStorage) ──────────
function getCart() {
  try {
    return JSON.parse(localStorage.getItem('chocoCart')) || [];
  } catch {
    return [];
  }
}

function saveCart(cart) {
  localStorage.setItem('chocoCart', JSON.stringify(cart));
  updateCartBadge();
}

function addToCart(productId, qty = 1) {
  const product = PRODUCTS.find(p => p.id === productId);
  if (!product) return;
  const cart = getCart();
  const existing = cart.find(item => item.id === productId);
  if (existing) {
    existing.qty += qty;
  } else {
    cart.push({ id: product.id, title: product.title, price: product.price, image: product.image, qty });
  }
  saveCart(cart);
  showToast(`${product.title} added to cart!`);
}

function removeFromCart(productId) {
  let cart = getCart();
  cart = cart.filter(item => item.id !== productId);
  saveCart(cart);
}

function updateCartQty(productId, delta) {
  const cart = getCart();
  const item = cart.find(i => i.id === productId);
  if (!item) return;
  item.qty += delta;
  if (item.qty < 1) item.qty = 1;
  saveCart(cart);
}

function getCartTotal() {
  return getCart().reduce((sum, item) => sum + item.price * item.qty, 0);
}

function getCartCount() {
  return getCart().reduce((sum, item) => sum + item.qty, 0);
}

function clearCart() {
  localStorage.removeItem('chocoCart');
  updateCartBadge();
}

// ─── Cart Badge ──────────────────────────────
function updateCartBadge() {
  const badges = document.querySelectorAll('.cart-badge');
  const count = getCartCount();
  badges.forEach(badge => {
    badge.textContent = count;
    badge.classList.toggle('visible', count > 0);
  });
}

// ─── Toast Notifications ─────────────────────
function showToast(message, type = 'success') {
  let toast = document.getElementById('toast-notification');
  if (!toast) {
    toast = document.createElement('div');
    toast.id = 'toast-notification';
    toast.className = 'toast';
    document.body.appendChild(toast);
  }
  toast.textContent = message;
  toast.className = `toast ${type}`;
  requestAnimationFrame(() => {
    toast.classList.add('visible');
  });
  clearTimeout(toast._timer);
  toast._timer = setTimeout(() => {
    toast.classList.remove('visible');
  }, 2500);
}

// ─── Form Validation Helpers ─────────────────
function isValidEmail(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

function showFieldError(elementId, message) {
  const el = document.getElementById(elementId);
  if (el) {
    el.textContent = message;
    el.classList.add('visible');
  }
}

function hideFieldError(elementId) {
  const el = document.getElementById(elementId);
  if (el) {
    el.textContent = '';
    el.classList.remove('visible');
  }
}

function showAlert(elementId, message, type = 'error') {
  const el = document.getElementById(elementId);
  if (el) {
    el.textContent = message;
    el.className = `alert alert-${type} visible`;
  }
}

function hideAlert(elementId) {
  const el = document.getElementById(elementId);
  if (el) {
    el.className = 'alert';
  }
}

// ─── Star Rating HTML ────────────────────────
function renderStars(rating) {
  let html = '';
  for (let i = 1; i <= 5; i++) {
    if (i <= Math.floor(rating)) html += '★';
    else if (i - 0.5 <= rating) html += '★';
    else html += '☆';
  }
  return html;
}

// ─── Product Rendering ──────────────────────
function renderProductCard(product) {
  return `
    <div class="product-card" id="product-card-${product.id}">
      <div class="product-card-image">
        <img src="${product.image}" alt="${product.title}" id="product-img-${product.id}" loading="lazy">
      </div>
      <div class="product-card-body">
        <h3 class="product-card-title" id="product-title-${product.id}">${product.title}</h3>
        <div class="product-card-price" id="product-price-${product.id}">$${product.price.toFixed(2)}</div>
        <div class="product-card-rating" id="product-rating-${product.id}">
          ${renderStars(product.rating)}
          <span class="rating-count">(${product.reviews})</span>
        </div>
        <div class="product-card-actions">
          <button class="btn btn-primary btn-sm" id="add-to-cart-btn-${product.id}" onclick="addToCart(${product.id})">🛒 Add to Cart</button>
          <a href="product-detail.html?id=${product.id}" class="btn btn-secondary btn-sm" id="view-details-btn-${product.id}">View Details</a>
        </div>
      </div>
    </div>`;
}

function renderProductGrid(containerId, products) {
  const container = document.getElementById(containerId);
  if (!container) return;
  container.innerHTML = products.map(renderProductCard).join('');
}

// ─── Navigation Helpers ──────────────────────
function setActiveNav() {
  const page = window.location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.nav-links a').forEach(link => {
    const href = link.getAttribute('href');
    if (href === page || (page === '' && href === 'index.html')) {
      link.classList.add('active');
    }
  });
}

function initMobileNav() {
  const toggle = document.getElementById('nav-toggle-btn');
  const links = document.getElementById('nav-links');
  if (toggle && links) {
    toggle.addEventListener('click', () => {
      links.classList.toggle('open');
    });
  }
}

// ─── Init on Every Page ──────────────────────
document.addEventListener('DOMContentLoaded', () => {
  updateCartBadge();
  setActiveNav();
  initMobileNav();
});

// ─── Get Product by ID ───────────────────────
function getProductById(id) {
  return PRODUCTS.find(p => p.id === parseInt(id));
}
