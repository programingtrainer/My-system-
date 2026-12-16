const defaultProducts = [
    { id: 1, name: 'دورة تطوير الواجهات', price: 1200, image: 'https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=500' },
    { id: 2, name: 'كورس جافاسكريبت متقدم', price: 950, image: 'https://images.unsplash.com/photo-1579468118864-1b9ea3c0db4a?w=500' }
];

function getProducts() {
    let stored = localStorage.getItem('products');
    if (!stored) {
        localStorage.setItem('products', JSON.stringify(defaultProducts));
        return defaultProducts;
    }
    return JSON.parse(stored);
}

function getCart() {
    return JSON.parse(localStorage.getItem('cart')) || [];
}

function saveCart(cart) {
    localStorage.setItem('cart', JSON.stringify(cart));
    updateCartUI();
}

function renderProducts() {
    const grid = document.getElementById('product-grid');
    if (!grid) return;
    const products = getProducts();
    grid.innerHTML = products.map(p => `
        <div class="bg-white rounded-xl shadow-sm overflow-hidden border">
            <img src="${p.image}" alt="${p.name}" class="w-full h-48 object-cover">
            <div class="p-4">
                <h3 class="font-bold text-lg mb-1">${p.name}</h3>
                <p class="text-indigo-600 font-semibold mb-4">${p.price} ج.م</p>
                <button onclick="addToCart(${p.id})" class="w-full bg-indigo-50 text-indigo-600 py-2 rounded-lg hover:bg-indigo-600 hover:text-white transition font-medium">إضافة للسلة</button>
            </div>
        </div>
    `).join('');
}

function addToCart(id) {
    let products = getProducts();
    let product = products.find(p => p.id === id);
    if (!product) return;
    let cart = getCart();
    let existing = cart.find(item => item.id === id);
    if (existing) {
        existing.qty += 1;
    } else {
        cart.push({ ...product, qty: 1 });
    }
    saveCart(cart);
}

function updateCartUI() {
    let cart = getCart();
    const badge = document.getElementById('cart-badge');
    const itemsContainer = document.getElementById('cart-items');
    const totalEl = document.getElementById('cart-total');
    if (badge) badge.innerText = cart.reduce((sum, item) => sum + item.qty, 0);
    if (itemsContainer) {
        itemsContainer.innerHTML = cart.length === 0 ? '<p class="text-gray-500 text-center py-8">السلة فارغة</p>' : cart.map(item => `
            flex justify-between items-center border-b pb-3">
                <div>
                    <h4 class="font-semibold">${item.name}</h4>
                    <p class="text-sm text-gray-500">${item.price} ج.م × ${item.qty}</p>
                </div>
                <button onclick="removeFromCart(${item.id})" class="text-red-500 hover:text-red-700 text-sm">حذف</button>
            </div>
        `).join('');
    }
    if (totalEl) {
        let total = cart.reduce((sum, item) => sum + (item.price * item.qty), 0);
        totalEl.innerText = total.toFixed(2) + ' ج.م';
    }
}

function removeFromCart(id) {
    let cart = getCart().filter(item => item.id !== id);
    saveCart(cart);
}

function toggleCartModal() {
    const modal = document.getElementById('cart-modal');
    if (modal) modal.classList.toggle('hidden');
    updateCartUI();
}

function openAddProductModal() {
    const modal = document.getElementById('add-product-modal');
    if (modal) modal.classList.toggle('hidden');
}

function handleAddProduct(e) {
    e.preventDefault();
    let name = document.getElementById('p-name').value;
    let price = parseFloat(document.getElementById('p-price').value);
    let image = document.getElementById('p-image').value;
    let products = getProducts();
    let newId = products.length > 0 ? Math.max(...products.map(p => p.id)) + 1 : 1;
    products.push({ id: newId, name, price, image });
    localStorage.setItem('products', JSON.stringify(products));
    openAddProductModal();
    renderProducts();
    e.target.reset();
}

function proceedToCheckout() {
    let cart = getCart();
    if (cart.length === 0) {
        alert('السلة فارغة!');
        return;
    }
    alert('تم إتمام الطلب بنجاح! شكراً لتسوقك معنا.');
    localStorage.removeItem('cart');
    toggleCartModal();
    updateCartUI();
}

document.addEventListener('DOMContentLoaded', () => {
    renderProducts();
    updateCartUI();
});