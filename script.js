document.addEventListener('DOMContentLoaded', () => {
    const defaultItems = [
        { name: "وجبة مشويات النخبة", price: 150, image: "https://images.unsplash.com/photo-1555939594-58d7cb561ad1?w=500" },
        { name: "ستيك لحم مشوي", price: 120, image: "https://images.unsplash.com/photo-1600891964599-f61ba0e24092?w=500" },
        { name: "برجر دجاج مقرمش", price: 55, image: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=500" },
        { name: "بيتزا مارغريتا", price: 65, image: "https://images.unsplash.com/photo-1513104890138-7c749659a591?w=500" },
        { name: "مكرونة ألفريدو بالدجاج", price: 70, image: "https://images.unsplash.com/photo-1645112411341-6c4fd0237146?w=500" },
        { name: "سلطة سيزر بالدجاج", price: 45, image: "https://images.unsplash.com/photo-1550304943-4f24f54ddde9?w=500" },
        { name: "شوربة عدس دافئة", price: 30, image: "https://images.unsplash.com/photo-1547592166-23ac45744acd?w=500" },
        { name: "بطاطس مقلية مقرمشة", price: 25, image: "https://images.unsplash.com/photo-1573080496219-bb080dd4f877?w=500" },
        { name: "عصير ليمون بالنعناع", price: 20, image: "https://images.unsplash.com/photo-1513558161293-cdaf765ed2fd?w=500" },
        { name: "كنافة نابلسية بالجبن", price: 40, image: "https://images.unsplash.com/photo-1541781774459-bb2af2f05b55?w=500" },
        { name: "طبق كبسة لحم سعودي", price: 110, image: "https://images.unsplash.com/photo-1633964913295-ceb43826e7c9?w=500" },
        { name: "شيش طاووق مشوي", price: 85, image: "https://images.unsplash.com/photo-1529193591184-b1d58069ecdd?w=500" },
        { name: "سمك فيليه دنيس", price: 130, image: "https://images.unsplash.com/photo-1534422298391-e4f8c172dddb?w=500" },
        { name: "شوربة ثمار البحر", price: 85, image: "https://images.unsplash.com/photo-1565557623262-b51c2513a641?w=500" },
        { name: "سلطة يونانية بالجبنة الفيتا", price: 40, image: "https://images.unsplash.com/photo-1540420773420-3366772f4999?w=500" },
        { name: "تشيز كيك بالفراولة", price: 45, image: "https://images.unsplash.com/photo-1533134242443-d4fd215305ad?w=500" },
        { name: "عصير مانجو طبيعي", price: 25, image: "https://images.unsplash.com/photo-1546173159-315724a31696?w=500" },
        { name: "مياه معدنية", price: 5, image: "https://images.unsplash.com/photo-1548839140-29a749e1cf4d?w=500" },
        { name: "شوربة طماطم بالكريمة", price: 35, image: "https://images.unsplash.com/photo-1547592180-85f173990554?w=500" },
        { name: "أصناف مقبلات مشكلة", price: 60, image: "https://images.unsplash.com/photo-1541529086526-db283c563270?w=500" }
    ];

    let items = JSON.parse(localStorage.getItem('restaurant_items')) || defaultItems;
    let cart = JSON.parse(localStorage.getItem('restaurant_cart')) || [];

    const menuGrid = document.getElementById('menuGrid');
    const itemModal = document.getElementById('itemModal');
    const openModalBtn = document.getElementById('openModalBtn');
    const closeModalBtn = document.getElementById('closeModalBtn');
    const addItemForm = document.getElementById('addItemForm');
    
    const openCartBtn = document.getElementById('openCartBtn');
    const closeCartBtn = document.getElementById('closeCartBtn');
    const cartDrawer = document.getElementById('cartDrawer');
    const cartItemsList = document.getElementById('cartItemsList');
    const cartTotal = document.getElementById('cartTotal');
    const cartCount = document.getElementById('cartCount');

    function renderMenu() {
        menuGrid.innerHTML = '';
        items.forEach((item, index) => {
            const card = document.createElement('div');
            card.className = 'menu-card';
            card.innerHTML = `
                <img src="${item.image}" alt="${item.name}" onerror="this.src='https://images.unsplash.com/photo-1555939594-58d7cb561ad1?w=500'">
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

        document.querySelectorAll('.btn-add-cart').forEach(button => {
            button.addEventListener('click', (e) => {
                const index = e.currentTarget.getAttribute('data-index');
                addToCart(index);
            });
        });
    }

    function addToCart(index) {
        const product = items[index];
        const existing = cart.find(item => item.name === product.name);
        if (existing) {
            existing.quantity += 1;
        } else {
            cart.push({ ...product, quantity: 1 });
        }
        updateCart();
        cartDrawer.classList.add('active');
    }

    function updateCart() {
        localStorage.setItem('restaurant_cart', JSON.stringify(cart));
        cartCount.textContent = cart.reduce((sum, item) => sum + item.quantity, 0);
        
        if (cart.length === 0) {
            cartItemsList.innerHTML = '<p style="text-align:center; color:#777;">السلة فارغة</p>';
            cartTotal.textContent = '0.00 ريال';
            return;
        }

        cartItemsList.innerHTML = '';
        let total = 0;

        cart.forEach((item, index) => {
            const itemTotal = item.price * item.quantity;
            total += itemTotal;
            const row = document.createElement('div');
            row.className = 'cart-item-row';
            row.innerHTML = `
                <div>
                    <h4 style="font-size:0.95rem;">${item.name}</h4>
                    <small style="color:#777;">${item.price} ر.س × ${item.quantity}</small>
                </div>
                <div style="display:flex; align-items:center; gap:10px;">
                    <span style="font-weight:bold; color:var(--primary);">${itemTotal} ر.س</span>
                    <button class="remove-btn" data-index="${index}" style="background:none; border:none; color:red; cursor:pointer;"><i class="fa-solid fa-trash"></i></button>
                </div>
            `;
            cartItemsList.appendChild(row);
        });

        cartTotal.textContent = total.toFixed(2) + ' ريال';

        document.querySelectorAll('.remove-btn').forEach(btn => {
            btn.addEventListener('click', (e) => {
                const idx = e.currentTarget.getAttribute('data-index');
                cart.splice(idx, 1);
                updateCart();
            });
        });
    }

    openModalBtn.addEventListener('click', () => itemModal.classList.add('active'));
    closeModalBtn.addEventListener('click', () => itemModal.classList.remove('active'));
    itemModal.addEventListener('click', (e) => { if (e.target === itemModal) itemModal.classList.remove('active'); });

    openCartBtn.addEventListener('click', () => cartDrawer.classList.add('active'));
    closeCartBtn.addEventListener('click', () => cartDrawer.classList.remove('active'));

    addItemForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const image = document.getElementById('imageUrl').value.trim();
        const name = document.getElementById('itemName').value.trim();
        const price = parseFloat(document.getElementById('item-price') ? document.getElementById('item-price').value : document.getElementById('itemPrice').value);

        if (image && name && !isNaN(price)) {
            items.unshift({ name, price, image });
            localStorage.setItem('restaurant_items', JSON.stringify(items));
            renderMenu();
            addItemForm.reset();
            itemModal.classList.remove('active');
        }
    });

    renderMenu();
    updateCart();
});
