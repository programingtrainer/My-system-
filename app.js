let products = JSON.parse(localStorage.getItem('restaurant_products')) || [
    { id: 1, name: 'برجر دجاج مقرمش', price: 120, category: 'meals', image: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=500' },
    { id: 2, name: 'بيتزا مارغريتا', price: 150, category: 'meals', image: 'https://images.unsplash.com/photo-1513104890138-7c749659a591?w=500' },
    { id: 3, name: 'عصير برتقال طبيعي', price: 40, category: 'drinks', image: 'https://images.unsplash.com/photo-1613478223719-2ab802602423?w=500' },
    { id: 4, name: 'موهيتو منعش', price: 55, category: 'drinks', image: 'https://images.unsplash.com/photo-1514362545857-3bc16c4c7d1b?w=500' }
];

let cart = JSON.parse(localStorage.getItem('restaurant_cart')) || [];

function saveToLocalStorage() {
    localStorage.setItem('restaurant_products', JSON.stringify(products));
    localStorage.setItem('restaurant_cart', JSON.stringify(cart));
}

function renderProducts(filter = 'all') {
    const grid = document.getElementById('product-list');
    grid.innerHTML = '';
    
    const filtered = filter === 'all' ? products : products.filter(p => p.category === filter);
    
    if (filtered.length === 0) {
        grid.innerHTML = '<p class="col-span-full text-center text-gray-500 py-8">لا توجد أصناف متاحة حالياً</p>';
        return;
    }

    filtered.forEach(p => {
        grid.innerHTML += `
            <div class="bg-white rounded-xl shadow-sm overflow-hidden border border-gray-100 flex flex-col justify-between">
                <img src="${p.image}" alt="${p.name}" class="w-full h-40 object-cover">
                <div class="p-4">
                    <h3 class="font-bold text-lg text-gray-800 mb-1">${p.name}</h3>
                    <span class="text-orange-600 font-bold text-lg">${p.price} ج.م</span>
                </div>
                <div class="p-4 pt-0">
                    <button onclick="addToCart(${p.id})" class="w-full bg-orange-600 text-white py-2 rounded-lg hover:bg-orange-700 transition font-medium">إضافة للسلة</button>
                </div>
            </div>
        `;
    });
}

function filterCategory(cat) {
    renderProducts(cat);
}

function toggleCart() {
    const drawer = document.getElementById('cart-drawer');
    drawer.classList.toggle('hidden');
    renderCart();
}

function addToCart(id) {
    const product = products.find(p => p.id === id);
    const item = cart.find(c => c.id === id);
    
    if (item) {
        item.qty++;
    } else {
        cart.push({ ...product, qty: 1 });
    }
    
    saveToLocalStorage();
    updateCartCount();
    renderCart();
}

function renderCart() {
    const container = document.getElementById('cart-items');
    const totalEl = document.getElementById('cart-total');
    container.innerHTML = '';
    
    if (cart.length === 0) {
        container.innerHTML = '<p class="text-center text-gray-500 py-8">سلة المشتريات فارغة</p>';
        totalEl.innerText = '0.00 ج.م';
        return;
    }
    
    let total = 0;
    cart.forEach(item => {
        total += item.price * item.qty;
        container.innerHTML += `
            <div class="flex justify-between items-center border-b pb-3">
                <div>
                    <h4 class="font-bold text-gray-800">${item.name}</h4>
                    <span class="text-sm text-gray-500">${item.price} ج.م × ${item.qty}</span>
                </div>
                <div class="flex items-center gap-2">
                    <button onclick="changeQty(${item.id}, 1)" class="bg-gray-100 px-2 py-1 rounded font-bold">+</button>
                    <span class="font-medium">${item.qty}</span>
                    <button onclick="changeQty(${item.id}, -1)" class="bg-gray-100 px-2 py-1 rounded font-bold">-</button>
                </div>
            </div>
        `;
    });
    
    totalEl.innerText = total.toFixed(2) + ' ج.م';
}

function changeQty(id, delta) {
    const item = cart.find(c => c.id === id);
    if (!item) return;
    
    item.qty += delta;
    if (item.qty <= 0) {
        cart = cart.filter(c => c.id !== id);
    }
    
    saveToLocalStorage();
    updateCartCount();
    renderCart();
}

function updateCartCount() {
    const count = cart.reduce((sum, item) => sum + item.qty, 0);
    document.getElementById('cart-count').innerText = count;
}

function openAddProductModal() {
    const modal = document.getElementById('add-product-modal');
    modal.classList.toggle('hidden');
}

function handleAddProduct(e) {
    e.preventDefault();
    const name = document.getElementById('p-name').value;
    const price = parseFloat(document.getElementById('p-price').value);
    const category = document.getElementById('p-category').value;
    const image = document.getElementById('p-image').value;
    
    const newProduct = {
        id: Date.now(),
        name,
        price,
        category,
        image
    };
    
    products.push(newProduct);
    saveToLocalStorage();
    openAddProductModal();
    renderProducts();
    e.target.reset();
}

function openCheckoutModal() {
    if (cart.length === 0) {
        alert('برجاء إضافة أصناف للسلة أولاً');
        return;
    }
    const modal = document.getElementById('checkout-modal');
    modal.classList.toggle('hidden');
    toggleCart();
}

function submitOrder(e) {
    e.preventDefault();
    alert('تم إتمام الطلب بنجاح! شكراً لتعاملكم معنا.');
    cart = [];
    saveToLocalStorage();
    updateCartCount();
    openCheckoutModal();
}

window.onload = function() {
    renderProducts();
    updateCartCount();
};
