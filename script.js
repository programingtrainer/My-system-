// بيانات المنتجات لتجنب القوائم الفارغة
const products = [
    { id: 1, name: 'كورس برمجة متقدم', price: 500 },
    { id: 2, name: 'دورة تصميم واجهات', price: 300 },
    { id: 3, name: 'أساسيات قواعد البيانات', price: 400 },
    { id: 4, name: 'تطوير تطبيقات الويب', price: 600 }
];

let cart = [];

// تحميل المنتجات عند فتح الصفحة
document.addEventListener('DOMContentLoaded', () => {
    renderProducts();
    setupEventListeners();
    updateCartUI();
});

// عرض المنتجات في الواجهة
function renderProducts() {
    const productList = document.getElementById('product-list');
    if (!productList) return;
    productList.innerHTML = '';

    products.forEach(product => {
        const col = document.createElement('div');
        col.className = 'col-md-4 mb-3';
        col.innerHTML = `
            <div class="card h-100 shadow-sm">
                <div class="card-body d-flex flex-column">
                    <h5 class="card-title">${product.name}</h5>
                    <p class="card-text">السعر: ${product.price} ج.م</p>
                    <button class="btn btn-primary mt-auto add-to-cart" data-id="${product.id}">إضافة للعربة</button>
                </div>
            </div>
        `;
        productList.appendChild(col);
    });
}

// تفعيل الأزرار والتفاعلات
function setupEventListeners() {
    const productList = document.getElementById('product-list');
    if (productList) {
        productList.addEventListener('click', (e) => {
            if (e.target && e.target.classList.contains('add-to-cart')) {
                const productId = parseInt(e.target.getAttribute('data-id'));
                addToCart(productId);
            }
        });
    }

    const checkoutBtn = document.getElementById('checkout-btn');
    if (checkoutBtn) {
        checkoutBtn.addEventListener('click', () => {
            if (cart.length === 0) {
                alert('عربة التسوق فارغة!');
                return;
            }
            alert('تم إتمام الطلب بنجاح!');
            cart = [];
            updateCartUI();
        });
    }
}

// إضافة منتج للسلة
function addToCart(productId) {
    const product = products.find(p => p.id === productId);
    if (!product) return;
    
    const cartItem = cart.find(item => item.id === productId);
    if (cartItem) {
        cartItem.quantity += 1;
    } else {
        cart.push({ ...product, quantity: 1 });
    }
    updateCartUI();
}

// تحديث واجهة السلة
function updateCartUI() {
    const cartItemsList = document.getElementById('cart-items');
    const cartCount = document.getElementById('cart-count');
    const cartTotal = document.getElementById('cart-total');
    
    if (!cartItemsList) return;

    cartItemsList.innerHTML = '';
    let total = 0;
    let count = 0;

    if (cart.length === 0) {
        cartItemsList.innerHTML = '<li class="list-group-item text-muted">العربة فارغة</li>';
    } else {
        cart.forEach(item => {
            total += item.price * item.quantity;
            count += item.quantity;
            const li = document.createElement('li');
            li.className = 'list-group-item d-flex justify-content-between align-items-center';
            li.innerHTML = `${item.name} (${item.quantity}) <span>${item.price * item.quantity} ج.م</span>`;
            cartItemsList.appendChild(li);
        });
    }

    if (cartCount) cartCount.textContent = count;
    if (cartTotal) cartTotal.textContent = total;
}