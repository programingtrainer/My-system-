const initialProducts = Array.from({ length: 20 }, (_, i) => ({
    id: i + 1,
    name: `صنف رقم ${i + 1}`,
    price: (i + 1) * 50
}));

let products = [...initialProducts];
let cart = [];

const grid = document.getElementById('products-grid');
const cartBtn = document.getElementById('cart-btn');
const cartCount = document.getElementById('cart-count');
const cartDrawer = document.getElementById('cart-drawer');
const closeCart = document.getElementById('close-cart');
const cartItemsContainer = document.getElementById('cart-items');
const cartTotal = document.getElementById('cart-total');
const addItemBtn = document.getElementById('add-item-btn');
const addModal = document.getElementById('add-modal');
const closeAdd = document.getElementById('close-add');
const addForm = document.getElementById('add-form');
const checkoutBtn = document.getElementById('checkout-btn');
const checkoutModal = document.getElementById('checkout-modal');
const closeCheckout = document.getElementById('close-checkout');
const checkoutForm = document.getElementById('checkout-form');

function renderProducts() {
    grid.innerHTML = products.map(p => `
        <div class="product-card">
            <h3>${p.name}</h3>
            <p>${p.price} ج.م</p>
            <button class="btn-primary" onclick="addToCart(${p.id})">إضافة للسلة</button>
        </div>
    `).join('');
}

window.addToCart = function(id) {
    const product = products.find(p => p.id === id);
    const existing = cart.find(item => item.id === id);
    if (existing) {
        existing.qty++;
    } else {
        cart.push({ ...product, qty: 1 });
    }
    updateCart();
};

function updateCart() {
    cartCount.textContent = cart.reduce((sum, item) => sum + item.qty, 0);
    cartItemsContainer.innerHTML = cart.map(item => `
        <div style="display:flex; justify-content:space-between; margin-bottom:0.5rem;">
            <span>${item.name} (${item.qty})</span>
            <span>${item.price * item.qty} ج.م</span>
        </div>
    `).join('');
    const total = cart.reduce((sum, item) => sum + (item.price * item.qty), 0);
    cartTotal.textContent = total;
}

cartBtn.onclick = () => cartDrawer.classList.add('open');
closeCart.onclick = () => cartDrawer.classList.remove('open');
addItemBtn.onclick = () => addModal.classList.add('open');
closeAdd.onclick = () => addModal.classList.remove('open');
checkoutBtn.onclick = () => {
    if(cart.length === 0) { alert('السلة فارغة!'); return; }
    cartDrawer.classList.remove('open');
    checkoutModal.classList.add('open');
};
closeCheckout.onclick = () => checkoutModal.classList.remove('open');

addForm.onsubmit = (e) => {
    e.preventDefault();
    const name = document.getElementById('new-name').value;
    const price = Number(document.getElementById('new-price').value);
    products.push({ id: products.length + 1, name, price });
    addModal.classList.remove('open');
    addForm.reset();
    renderProducts();
};

checkoutForm.onsubmit = (e) => {
    e.preventDefault();
    alert('تم إتمام الطلب بنجاح! شكراً لك.');
    cart = [];
    updateCart();
    checkoutModal.classList.remove('open');
    checkoutForm.reset();
};

renderProducts();