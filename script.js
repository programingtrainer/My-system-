document.addEventListener('DOMContentLoaded', () => {
    const initialItems = [
        { name: 'كبسة لحم شهية', price: 65, image: 'https://images.unsplash.com/photo-1544025162-d76694265947?w=500' },
        { name: 'مشاوي مشكلة فاخرة', price: 90, image: 'https://images.unsplash.com/photo-1555939594-58d7cb561ad1?w=500' },
        { name: 'برجر دجاج مقرمش', price: 45, image: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=500' },
        { name: 'بيتزا مارغريتا', price: 50, image: 'https://images.unsplash.com/photo-1513104890138-7c749659a591?w=500' },
        { name: 'شاورما عربية ديلوكس', price: 35, image: 'https://images.unsplash.com/photo-1626777552726-4a6b54c97e46?w=500' },
        { name: 'مكرونة بشاميل بالفرن', price: 40, image: 'https://images.unsplash.com/photo-1551183053-bf91a1d81141?w=500' },
        { name: 'ستيك لحم بقرى', price: 110, image: 'https://images.unsplash.com/photo-1600891964599-f61ba0e24092?w=500' },
        { name: 'جمبري مشوي بالزبدة', price: 95, image: 'https://images.unsplash.com/photo-1565680314427-a55d4c82f323?w=500' },
        { name: 'سلطة سيزر بالدجاج', price: 30, image: 'https://images.unsplash.com/photo-1550304943-4f24f54ddde9?w=500' },
        { name: 'شوربة عدس دافئة', price: 20, image: 'https://images.unsplash.com/photo-1547592166-23ac45744acd?w=500' },
        { name: 'مقبلات تبولة وفتوش', price: 25, image: 'https://images.unsplash.com/photo-1540420773420-3366772f4999?w=500' },
        { name: 'بطاطس مقلية مقرمشة', price: 15, image: 'https://images.unsplash.com/photo-1573080496219-bb080dd4f877?w=500' },
        { name: 'عصير ليمون بالنعناع', price: 18, image: 'https://images.unsplash.com/photo-1513558161293-cdaf765ed2fd?w=500' },
        { name: 'كنافة نابلسية بالجبن', price: 35, image: 'https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=500' },
        { name: 'تشيز كيك بالفراولة', price: 30, image: 'https://images.unsplash.com/photo-1533134242443-d4fd215305ad?w=500' },
        { name: 'برجر لحم كلاسيك', price: 50, image: 'https://images.unsplash.com/photo-1586190848861-99aa4a171e90?w=500' },
        { name: 'رز عصيري مع الدجاج', price: 55, image: 'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=500' },
        { name: 'فطيرة جبن مشكل', price: 28, image: 'https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=500' },
        { name: 'شوربة كريمة الدجاج', price: 22, image: 'https://images.unsplash.com/photo-1594756202482-45472e04f039?w=500' },
500 },
        { name: 'سمك فيليه مشوي', price: 85, image: 'https://images.unsplash.com/photo-1519708227418-c8fd9a32b7a2?w=500' }
    ];

    let items = JSON.parse(localStorage.getItem('restaurant_items')) || initialItems;
    let cart = JSON.parse(localStorage.getItem('restaurant_cart')) || [];

    const menuGrid = document.getElementById('menuGrid');
    const openModalBtn = document.getElementById('openModalBtn');
    const closeModalBtn = document.getElementById('closeModalBtn');
    const itemModal = document.getElementById('itemModal');
    const addItemForm = document.getElementById('addItemForm');
    
    const openCartBtn = document.getElementById('openCartBtn');
    const closeCartBtn = document.getElementById('closeCartBtn');
    const cartDrawer = document.getElementById('cartDrawer');
    const cartItemsList = document.getElementById('cartItemsList');
    const cartCount = document.getElementById('cartCount');
    const cartTotal = document.getElementById('cartTotal');
    
    const checkoutBtn = document.getElementById('checkoutBtn');
    const checkoutModal = document.getElementById('checkoutModal');
    const closeCheckoutBtn = document.getElementById('closeCheckoutBtn');
    const checkoutForm = document.getElementById('checkoutForm');
    const checkoutTotalDisplay = document.getElementById('checkoutTotalDisplay');

    function renderMenu() {
        if (!menuGrid) return;
        menuGrid.innerHTML = '';
        items.forEach((item, index) => {
            const card = document.createElement('div');
            card.className = 'menu-card';
            card.innerHTML = `
                <img src="${item.image}" alt="${item.name}" onerror="this.src='https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=500'">
                <div class="menu-info">
                    <div>
                        <h3>${item.name}</h3>
                        <div class="price">${item.price} ريال</div>
                    </div>
                    <button class="btn-add-cart" data-index="${index}"><i class="fa-solid fa-cart-plus"></i> إضافة للسلة</button>
                </div>
            `;
            menuGrid.appendChild(card);
        });

        document.querySelectorAll('.btn-add-cart').forEach(btn => {
            btn.addEventListener('click', (e) => {
                const idx = e.currentTarget.getAttribute('data-index');
                addToCart(items[idx]);
            });
        });
    }

    function addToCart(item) {
        cart.push(item);
        saveCart();
        updateCartUI();
        cartDrawer.classList.add('active');
    }

    function removeFromCart(index) {
        cart.splice(index, 1);
        saveCart();
        updateCartUI();
    }

    function saveCart() {
        localStorage.setItem('restaurant_cart', JSON.stringify(cart));
    }

    function calculateTotal() {
        return cart.reduce((sum, item) => sum + Number(item.price), 0);
    }

    function updateCartUI() {
        if (!cartCount || !cartItemsList || !cartTotal) return;
        cartCount.textContent = cart.length;

        if (cart.length === 0) {
            cartItemsList.innerHTML = '<p style="text-align:center; color:#777;">السلة فارغة</p>';
            cartTotal.textContent = '0.00 ريال';
            return;
        }

        let total = 0;
        cartItemsList.innerHTML = '';
        cart.forEach((item, index) => {
            total += Number(item.price);
            const row = document.createElement('div');
            row.className = 'cart-item-row';
            row.innerHTML = `
                <div>
                    <div style="font-weight:600;">${item.name}</div>
                    <div style="color:var(--primary); font-size:0.9rem;">${item.price} ريال</div>
                </div>
                <button onclick="window.removeCartItem(${index})" style="background:none; border:none; color:#e74c3c; cursor:pointer;"><i class="fa-solid fa-trash"></i></button>
            `;
            cartItemsList.appendChild(row);
        });
        cartTotal.textContent = total.toFixed(2) + ' ريال';
    }

    window.removeCartItem = function(index) {
        removeFromCart(index);
    };

    if (openCartBtn && cartDrawer) {
        openCartBtn.addEventListener('click', () => {
            cartDrawer.classList.add('active');
        });
    }

    if (closeCartBtn && cartDrawer) {
        closeCartBtn.addEventListener('click', () => {
            cartDrawer.classList.remove('active');
        });
    }

    if (openModalBtn && itemModal) {
        openModalBtn.addEventListener('click', () => {
            itemModal.classList.add('active');
        });
    }

    if (closeModalBtn && itemModal) {
        closeModalBtn.addEventListener('click', () => {
            itemModal.classList.remove('active');
        });
    }

    if (checkoutBtn && checkoutModal) {
        checkoutBtn.addEventListener('click', () => {
            if (cart.length === 0) {
                alert('السلة فارغة، يرجى إضافة أصناف أولاً.');
                return;
            }
            cartDrawer.classList.remove('active');
            if (checkoutTotalDisplay) {
                checkoutTotalDisplay.textContent = 'الإجمالي الكلي: ' + calculateTotal().toFixed(2) + ' ريال';
            }
            checkoutModal.classList.add('active');
        });
    }

    if (closeCheckoutBtn && checkoutModal) {
        closeCheckoutBtn.addEventListener('click', () => {
            checkoutModal.classList.remove('active');
        });
    }

    if (checkoutForm) {
        checkoutForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const name = document.getElementById('customerName').value.trim();
            const phone = document.getElementById('customerPhone').value.trim();
            const address = document.getElementById('customerAddress').value.trim();
            const payment = document.getElementById('paymentMethod').value;

            if (name && phone && address) {
                alert(`تم استلام طلبك بنجاح يا ${name}! سنقوم بالتوصيل قريباً.`);
                cart = [];
                saveCart();
                updateCartUI();
                checkoutForm.reset();
                checkoutModal.classList.remove('active');
            }
        });
    }

    if (itemModal) {
        itemModal.addEventListener('click', (e) => {
            if (e.target === itemModal) {
                itemModal.classList.remove('active');
            }
        });
    }

    if (checkoutModal) {
        checkoutModal.addEventListener('click', (e) => {
            if (e.target === checkoutModal) {
                checkoutModal.classList.remove('active');
            }
        });
    }

    if (addItemForm) {
        addItemForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const imageUrl = document.getElementById('imageUrl').value.trim();
            const name = document.getElementById('itemName').value.trim();
            const priceInput = document.getElementById('itemPrice');
            const priceVal = priceInput ? parseFloat(priceInput.value) : 0;

            if (imageUrl && name && !isNaN(priceVal)) {
                const newItem = { name, price: priceVal, image: imageUrl };
                items.unshift(newItem);
                localStorage.setItem('restaurant_items', JSON.stringify(items));
                renderMenu();
                addItemForm.reset();
                itemModal.classList.remove('active');
            }
        });
    }

    renderMenu();
    updateCartUI();
});
