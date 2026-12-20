// ============================================================
//  Tail Town — app.js  (API-connected version)
//  Replace your existing app.js with this file
// ============================================================

const API = 'http://localhost:3000/api'; // change if you deploy

// ── State ────────────────────────────────────────────────────
let products = [];   // loaded from backend
let cart     = [];

// ── DOM references (unchanged from original) ────────────────
const productListEl    = document.getElementById("product-list");
const contactPageEl    = document.getElementById("contact-page");
const searchContainerEl = document.getElementById("search-container");
const btnHomeEl        = document.getElementById("btn-home");
const btnContactEl     = document.getElementById("btn-contact");
const cartCountEl      = document.getElementById("cart-count");
const cartModal        = document.getElementById("cart-modal");
const cartItemsEl      = document.getElementById("cart-items");
const cartTotalEl      = document.getElementById("cart-total");
const btnUpi           = document.getElementById("btn-upi");
const btnCod           = document.getElementById("btn-cod");
const btnCloseCart     = document.getElementById("btn-close-cart");
const filterBtns       = document.querySelectorAll(".filter-btn");
const searchInput      = document.getElementById("search-input");
const cartDeliveryEl   = document.getElementById("cart-delivery");
const cartTotalFinalEl = document.getElementById("cart-total-final");
const upiForm          = document.getElementById("upi-form");
const upiIdInput       = document.getElementById("upi-id");
const cancelUpiBtn     = document.getElementById("cancel-upi");
const codForm          = document.getElementById("cod-form");
const codName          = document.getElementById("cod-name");
const codAddress       = document.getElementById("cod-address");
const codPhone         = document.getElementById("cod-phone");
const cancelCodBtn     = document.getElementById("cancel-cod");

// ── Fetch products from API ──────────────────────────────────
async function fetchProducts(category = 'all', search = '') {
  try {
    let url = `${API}/products?`;
    if (category && category !== 'all') url += `category=${encodeURIComponent(category)}&`;
    if (search)                         url += `search=${encodeURIComponent(search)}`;

    const res  = await fetch(url);
    products   = await res.json();
    renderProducts();
  } catch (err) {
    console.error('Failed to load products:', err);
    productListEl.innerHTML = '<p style="text-align:center;color:#888;">⚠️ Could not connect to server.</p>';
  }
}

// ── Render product cards ─────────────────────────────────────
function renderProducts() {
  productListEl.innerHTML = '';

  if (products.length === 0) {
    productListEl.innerHTML = '<p style="text-align:center;color:#888;">No products found.</p>';
    return;
  }

  products.forEach(product => {
    const cartItem = cart.find(i => i.id === product.id);
    const qty      = cartItem ? cartItem.qty : 0;

    const card = document.createElement('div');
    card.className = 'product-card';
    card.innerHTML = `
      <img src="${product.img}" alt="${product.name}" loading="lazy" />
      <h3>${product.name}</h3>
      <p class="price">₹${product.price}</p>
      <div class="controls">
        ${qty === 0
          ? `<button class="add-btn" data-id="${product.id}">Add to Cart</button>`
          : `<div class="qty-controls">
               <button class="qty-btn minus" data-id="${product.id}">−</button>
               <span class="qty-num">${qty}</span>
               <button class="qty-btn plus"  data-id="${product.id}">+</button>
             </div>`
        }
      </div>`;

    // Event listeners
    const addBtn = card.querySelector('.add-btn');
    if (addBtn) {
      addBtn.addEventListener('click', () => addToCart(product));
    }
    const minus = card.querySelector('.minus');
    const plus  = card.querySelector('.plus');
    if (minus) minus.addEventListener('click', () => changeQty(product.id, -1));
    if (plus)  plus.addEventListener('click',  () => changeQty(product.id, +1));

    productListEl.appendChild(card);
  });
}

// ── Cart helpers ─────────────────────────────────────────────
function addToCart(product) {
  cart = TailTownCartCore.addItem(cart, product);
  updateCartCount();
  renderProducts();
}

function changeQty(id, delta) {
  cart = TailTownCartCore.changeQuantity(cart, id, delta);
  updateCartCount();
  renderProducts();
}

function updateCartCount() {
  cartCountEl.textContent = TailTownCartCore.itemCount(cart);
}

// ── Cart modal ───────────────────────────────────────────────
function showCart() {
  cartModal.style.display = 'flex';
  cartModal.setAttribute('aria-hidden', 'false');
  renderCartItems();
}

function hideCart() {
  cartModal.style.display = 'none';
  cartModal.setAttribute('aria-hidden', 'true');
  upiForm.classList.add('hidden');
  codForm.classList.add('hidden');
}

function renderCartItems() {
  cartItemsEl.innerHTML = '';

  if (cart.length === 0) {
    cartItemsEl.innerHTML = '<p style="text-align:center;color:#888;padding:20px;">Your cart is empty 🐾</p>';
    cartTotalEl.textContent      = '0';
    cartDeliveryEl.textContent   = '0';
    cartTotalFinalEl.textContent = '0';
    return;
  }

  cart.forEach(item => {
    const div = document.createElement('div');
    div.className = 'cart-item';
    div.innerHTML = `
      <span>${item.name}</span>
      <div class="qty-controls">
        <button class="qty-btn minus" data-id="${item.id}">−</button>
        <span class="qty-num">${item.qty}</span>
        <button class="qty-btn plus"  data-id="${item.id}">+</button>
      </div>
      <span>₹${item.price * item.qty}</span>`;

    div.querySelector('.minus').addEventListener('click', () => { changeQty(item.id, -1); renderCartItems(); });
    div.querySelector('.plus') .addEventListener('click', () => { changeQty(item.id, +1); renderCartItems(); });
    cartItemsEl.appendChild(div);
  });

  const { subtotal, delivery, total } = TailTownCartCore.totals(cart);
  cartTotalEl.textContent      = subtotal;
  cartDeliveryEl.textContent   = delivery;
  cartTotalFinalEl.textContent = total;
}

// ── Place Order: COD ─────────────────────────────────────────
codForm.addEventListener('submit', async (e) => {
  e.preventDefault();
  const name    = codName.value.trim();
  const address = codAddress.value.trim();
  const phone   = codPhone.value.trim();

  if (!name || !address || !phone) {
    alert('⚠️ Please fill in all fields.');
    return;
  }

  const payload = {
    name, phone, address,
    payment_method: 'cod',
    cart: cart.map(i => ({ product_id: i.id, qty: i.qty, unit_price: i.price })),
  };

  try {
    const res  = await fetch(`${API}/orders`, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(payload) });
    const data = await res.json();
    if (data.success) {
      alert(`✅ Thank you ${name}! ${data.message}\n\n📍 Address: ${address}\n📞 Phone: ${phone}\n💵 Please pay ₹${data.total} in cash on delivery.`);
      clearCartAndClose();
    } else {
      alert('❌ Order failed: ' + (data.error || 'Unknown error'));
    }
  } catch (err) {
    alert('❌ Could not connect to server. Please try again.');
  }
});

// ── Place Order: UPI ─────────────────────────────────────────
upiForm.addEventListener('submit', async (e) => {
  e.preventDefault();
  const upiId = upiIdInput.value.trim();
  if (!upiId) { alert('⚠️ Please enter a valid UPI ID.'); return; }

  // For UPI we still need name/phone/address — use a quick prompt or pre-filled data
  // (In a real app you'd collect these before showing UPI form)
  const name    = prompt('Please enter your full name:')   || 'Customer';
  const phone   = prompt('Please enter your phone number:')|| '0000000000';
  const address = prompt('Please enter your delivery address:') || 'Not provided';

  const { total } = TailTownCartCore.totals(cart);

  const payload = {
    name, phone, address,
    payment_method: 'upi',
    upi_id: upiId,
    cart: cart.map(i => ({ product_id: i.id, qty: i.qty, unit_price: i.price })),
  };

  try {
    const res  = await fetch(`${API}/orders`, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(payload) });
    const data = await res.json();
    if (data.success) {
      alert(`Redirecting you to your UPI app. Please pay ₹${data.total} to complete order #${data.order_id}.`);
      clearCartAndClose();
    } else {
      alert('❌ Order failed: ' + (data.error || 'Unknown error'));
    }
  } catch (err) {
    alert('❌ Could not connect to server. Please try again.');
  }
});

function clearCartAndClose() {
  cart = TailTownCartCore.clearCart(cart);
  updateCartCount();
  codForm.reset();
  upiForm.reset();
  hideCart();
  fetchProducts(getActiveFilter(), searchInput.value);
}

// ── Contact form ─────────────────────────────────────────────
document.getElementById('contact-form').addEventListener('submit', async (e) => {
  e.preventDefault();
  const form    = e.target;
  const payload = {
    name:    form.Name.value.trim(),
    email:   form.Email.value.trim(),
    message: form.Message.value.trim(),
  };

  try {
    const res  = await fetch(`${API}/contact`, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(payload) });
    const data = await res.json();
    if (data.success) {
      alert('Thank you for reaching out! We have received your message and will get back to you shortly.');
      form.reset();
    } else {
      alert('❌ Failed to send: ' + (data.error || 'Unknown error'));
    }
  } catch (err) {
    alert('❌ Could not connect to server. Please try again.');
  }
});

// ── Navigation helpers ───────────────────────────────────────
function showProductsPage() {
  productListEl.classList.remove('hidden');
  searchContainerEl.classList.remove('hidden');
  contactPageEl.classList.add('hidden');
}

function showContactPage() {
  contactPageEl.classList.remove('hidden');
  productListEl.classList.add('hidden');
  searchContainerEl.classList.add('hidden');
}

function getActiveFilter() {
  const active = document.querySelector('.filter-btn.active');
  return active ? active.dataset.cat : 'all';
}

// ── Filters + Search ─────────────────────────────────────────
filterBtns.forEach(btn => {
  btn.addEventListener('click', () => {
    filterBtns.forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    fetchProducts(btn.dataset.cat, searchInput.value);
  });
});

let searchTimer;
searchInput.addEventListener('input', () => {
  clearTimeout(searchTimer);
  searchTimer = setTimeout(() => {
    fetchProducts(getActiveFilter(), searchInput.value);
  }, 300); // debounce 300 ms
});

// ── Cart icon & buttons ──────────────────────────────────────
document.querySelector('.cart-icon').addEventListener('click', showCart);
btnCloseCart.addEventListener('click', hideCart);
btnHomeEl.addEventListener('click', showProductsPage);
btnContactEl.addEventListener('click', showContactPage);

btnUpi.addEventListener('click', () => {
  if (cart.length === 0) { alert('⚠️ Your cart is empty.'); return; }
  upiForm.classList.remove('hidden');
  codForm.classList.add('hidden');
});
cancelUpiBtn.addEventListener('click', () => upiForm.classList.add('hidden'));

btnCod.addEventListener('click', () => {
  if (cart.length === 0) { alert('⚠️ Your cart is empty.'); return; }
  codForm.classList.remove('hidden');
  upiForm.classList.add('hidden');
});
cancelCodBtn.addEventListener('click', () => codForm.classList.add('hidden'));

// ── Splash banner ────────────────────────────────────────────
document.body.classList.add('splash-active');
const splash   = document.getElementById('splash-banner');
const enterBtn = document.getElementById('enter-site-btn');

enterBtn.addEventListener('click', () => {
  splash.style.opacity    = '0';
  splash.style.transition = 'opacity 0.8s ease';
  setTimeout(() => {
    splash.style.display = 'none';
    document.body.classList.remove('splash-active');
    showProductsPage();
  }, 800);
});

// ── Initial load ─────────────────────────────────────────────
fetchProducts();
updateCartCount();
