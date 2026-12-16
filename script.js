const menuItems = [
    { id: 1, name: "ستيك لحم أنجوس فاخر", price: 320, category: "أطباق رئيسية", image: "https://images.unsplash.com/photo-1544025162-d76694265947?w=500" },
    { id: 2, name: "سالمون مشوي بالزبدة والأعشاب", price: 290, category: "أطباق رئيسية", image: "https://images.unsplash.com/photo-1519708227418-c8fd9a32b7a2?w=500" },
    { id: 3, name: "باستا الترافل والفطر البري", price: 210, category: "مقبلات وبدءات", image: "https://images.unsplash.com/photo-1608897013039-887f21d8c804?w=500" },
    { id: 4, name: "شوربة كريمة المشروبت الفاخرة", price: 120, category: "شوربة", image: "https://images.unsplash.com/photo-1547592166-23ac45744acd?w=500" },
    { id: 5, name: "سلطة بوراتا الإيطالية", price: 160, category: "سلطات", image: "https://images.unsplash.com/photo-1592417817098-8f3d691a4bf5?w=500" },
    { id: 6, name: "تشيز كيك التوت البري الفاخر", price: 140, category: "حلويات", image: "https://images.unsplash.com/photo-1533134242443-d4fd215305ad?w=500" }
];

let cart = [];

document.addEventListener("DOMContentLoaded", () => {
    displayMenu();
    document.getElementById("checkout-btn").addEventListener("click", checkout);
});

function displayMenu() {
    const menuGrid = document.getElementById("menu-grid");
    menuGrid.innerHTML = menuItems.map(item => `
        <div class="bg-slate-800 border border-slate-700 rounded-2xl overflow-hidden shadow-lg hover:border-amber-500/50 transition duration-300 flex flex-col">
            <div class="h-48 overflow-hidden relative">
                <img src="${item.image}" alt="${item.name}" class="w-full h-full object-cover hover:scale-105 transition duration-500">
                <span class="absolute top-3 right-3 bg-slate-900/80 backdrop-blur-md text-amber-400 text-xs px-3 py-1 rounded-full font-semibold border border-amber-500/30">${item.category}</span>
            </div>
            <div class="p-5 flex flex-col flex-grow justify-between">
                <div>
                    <h3 class="font-bold text-lg text-white mb-2">${item.name}</h3>
                    <p class="text-amber-400 font-black text-lg mb-4">${item.price} ج.م</p>
                </div>
                <button onclick="addToCart(${item.id})" class="w-full bg-slate-700 hover:bg-amber-500 hover:text-slate-900 text-slate-200 font-bold py-2.5 rounded-xl transition flex items-center justify-center gap-2">
                    <i class="fa-solid fa-cart-plus"></i> إضافة للسلة
                </button>
            </div>
        </div>
    `).join('');
}

function addToCart(id) {
    const item = menuItems.find(i => i.id === id);
    const existing = cart.find(i => i.id === id);
    if (existing) {
        existing.quantity++;
    } else {
        cart.push({ ...item, quantity: 1 });
    }
    updateCart();
}

function removeFromCart(id) {
    cart = cart.filter(i => i.id !== id);
    updateCart();
}

function updateQuantity(id, delta) {
    const item = cart.find(i => i.id === id);
    if (item) {
        item.quantity += delta;
        if (item.quantity <= 0) {
            removeFromCart(id);
        } else {
            updateCart();
        }
    }
}

function updateCart() {
    const cartItemsEl = document.getElementById("cart-items");
    const cartCountEl = document.getElementById("cart-count");
    const cartTotalEl = document.getElementById("cart-total");
    
    const totalCount = cart.reduce((sum, i) => sum + i.quantity, 0);
    const totalPrice = cart.reduce((sum, i) => sum + (i.price * i.quantity), 0);
    
    cartCountEl.textContent = totalCount;
    cartTotalEl.textContent = `${totalPrice.toFixed(2)} ج.م`;
    
    if (cart.length === 0) {
        cartItemsEl.innerHTML = `<p class="text-slate-400 text-center py-6 text-sm">السلة فارغة حالياً، اختر أطباقك المفضلة</p>`;
        return;
    }
    
    cartItemsEl.innerHTML = cart.map(item => `
        <div class="flex items-center justify-between bg-slate-900/60 p-3 rounded-xl border border-slate-700/60">
            <div class="flex-1">
                <h4 class="font-bold text-sm text-white">${item.name}</h4>
                <p class="text-xs text-amber-400 mt-0.5">${item.price} ج.م</p>
            </div>
            <div class="flex items-center gap-2">
                <button onclick="updateQuantity(${item.id}, -1)" class="w-7 h-7 bg-slate-800 text-amber-400 rounded-lg font-bold hover:bg-slate-700 flex items-center justify-center">-</button>
                <span class="text-sm font-bold w-5 text-center">${item.quantity}</span>
                <button onclick="updateQuantity(${item.id}, 1)" class="w-7 h-7 bg-slate-800 text-amber-400 rounded-lg font-bold hover:bg-slate-700 flex items-center justify-center">+</button>
                <button onclick="removeFromCart(${item.id})" class="text-rose-400 hover:text-rose-300 ml-1 p-1"><i class="fa-solid fa-trash-can text-xs"></i></button>
            </div>
        </div>
    `).join('');
}

function checkout() {
    if (cart.length === 0) {
        alert("السلة فارغة! يرجى إضافة بعض الأطباق أولاً.");
        return;
    }
    alert("تم تأكيد طلبك بنجاح! شكراً لاختيارك مطعم النكهة الراقية.");
    cart = [];
    updateCart();
}
