// 20 صنفاً أساسياً متنوعاً وجذاباً للمطعم
const defaultItems = [
    { name: "برجر النخبة الملكي", price: 45, image: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=500&auto=format&fit=crop&q=60" },
    { name: "بيتزا مارجريتا الإيطالية", price: 55, image: "https://images.unsplash.com/photo-1574071318508-1cdbab80d002?w=500&auto=format&fit=crop&q=60" },
    { name: "ستيك لحم أنغوس مشوي", price: 120, image: "https://images.unsplash.com/photo-1600891964599-f61ba0e24092?w=500&auto=format&fit=crop&q=60" },
    { name: "باستا الفيتوتشيني بالدجاج", price: 50, image: "https://images.unsplash.com/photo-1621996346565-e3d5d6281295?w=500&auto=format&fit=crop&q=60" },
    { name: "سلطة سيزور بالدجاج المشوي", price: 35, image: "https://images.unsplash.com/photo-1550304943-4f24f54ddde9?w=500&auto=format&fit=crop&q=60" },
    { name: "شوربة المشروم الكريمة", price: 25, image: "https://images.unsplash.com/photo-1547592166-23ac45744acd?w=500&auto=format&fit=crop&q=60" },
    { name: "ربيان مقلي مقرمش", price: 85, image: "https://images.unsplash.com/photo-1565680368481-4351e745c1a6?w=500&auto=format&fit=crop&q=60" },
    { name: "ساندويتش تشيز ستيك", price: 48, image: "https://images.unsplash.com/photo-1509722747041-616f39b57569?w=500&auto=format&fit=crop&q=60" },
    { name: "طبق كباب لحم غنم", price: 75, image: "https://images.unsplash.com/photo-1555939594-58d7cb561ad1?w=500&auto=format&fit=crop&q=60" },
    { name: "دجاج مشوي على الفحم", price: 60, image: "https://images.unsplash.com/photo-1598515214211-89d3c73ae83b?w=500&auto=format&fit=crop&q=60" },
    { name: "أوصال لحم طرية", price: 80, image: "https://images.unsplash.com/photo-1544025162-d76694265947?w=500&auto=format&fit=crop&q=60" },
    { name: "تشيز كيك الفراولة الفاخر", price: 30, image: "https://images.unsplash.com/photo-1533134242443-d4fd215305ad?w=500&auto=format&fit=crop&q=60" },
    { name: "كيك الشوكولاتة الذائبة", price: 35, image: "https://images.unsplash.com/photo-1606313564200-e75d5e30476c?w=500&auto=format&fit=crop&q=60" },
    { name: "عصير ليمون بالنعناع الطبيعي", price: 18, image: "https://images.unsplash.com/photo-1513558161293-cdaf765ed2fd?w=500&auto=format&fit=crop&q=60" },
    { name: "موهيتو توت طازج", price: 22, image: "https://images.unsplash.com/photo-1551024709-8f23befc6f87?w=500&auto=format&fit=crop&q=60" },
    { name: "بطاطس مقلية مقرمشة", price: 20, image: "https://images.unsplash.com/photo-1573080496219-bb080dd4f877?w=500&auto=format&fit=crop&q=60" },
    { name: "أصناف أجنحة دجاج حارة", price: 40, image: "https://images.unsplash.com/photo-1527477396000-e27163b481c2?w=500&auto=format&fit=crop&q=60" },
    { name: "سلطة يونانية تقليدية", price: 32, image: "https://images.unsplash.com/photo-1540420773420-3366772f4999?w=500&auto=format&fit=crop&q=60" },
    { name: "شوربة عدس دافئة", price: 22, image: "https://images.unsplash.com/photo-1547592180-85f173990554?w=500&auto=format&fit=crop&q=60" },
    { name: "عصير برتقال طازج", price: 20, image: "https://images.unsplash.com/photo-1613478223719-2ab802602423?w=500&auto=format&fit=crop&q=60" }
];

// عناصر الواجهة
const menuGrid = document.getElementById('menuGrid');
const openModalBtn = document.getElementById('openModalBtn');
const closeModalBtn = document.getElementById('closeModalBtn');
const itemModal = document.getElementById('itemModal');
const addItemForm = document.getElementById('addItemForm');

// جلب الأصناف المخزنة أو تعبئة الافتراضية
function getStoredItems() {
    const stored = localStorage.getItem('elite_restaurant_items');
    if (stored) {
        try {
            return JSON.parse(stored);
        } catch (e) {
            return defaultItems;
        }
    }
    return defaultItems;
}

// حفظ الأصناف محلياً
function saveItems(items) {
    localStorage.setItem('elite_restaurant_items', JSON.stringify(items));
}

// عرض الأصناف في الشبكة
function renderMenu() {
    const items = getStoredItems();
    menuGrid.innerHTML = '';
    items.forEach(item => {
        const card = document.createElement('div');
        card.className = 'menu-card';
        card.innerHTML = `
            <img src="${item.image}" alt="${item.name}" onerror="this.src='https://images.unsplash.com/photo-1555396273-367ea4eb4db5?w=500'">
            <div class="menu-info">
                <h3>${item.name}</h3>
                <div class="price">${item.price} ريال</div>
            </div>
        `;
        menuGrid.appendChild(card);
    });
}

// إدارة نافذة Modal
openModalBtn.addEventListener('click', () => {
    itemModal.classList.add('active');
});

closeModalBtn.addEventListener('click', () => {
    itemModal.classList.remove('active');
    addItemForm.reset();
});

// إغلاق النافذة عند النقر خارجها
itemModal.addEventListener('click', (e) => {
    if (e.target === itemModal) {
        itemModal.classList.remove('active');
        addItemForm.reset();
    }
});

// إضافة صنف جديد
addItemForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const image = document.getElementById('imageUrl').value.trim();
    const name = document.getElementById('itemName').value.trim();
    const price = parseFloat(document.getElementById('itemPrice').value);

    if (!image || !name || isNaN(price)) return;

    const newItem = { name, price, image };
    const items = getStoredItems();
    
    // إضافة الصنف الجديد في البداية
    items.unshift(newItem);
    saveItems(items);
    
    // إعادة الرسم وإغلاق النافذة وتفريغ الحقول
    renderMenu();
    itemModal.classList.remove('active');
    addItemForm.reset();
});

// التشغيل الأولي عند تحميل الصفحة
document.addEventListener('DOMContentLoaded', () => {
    if (!localStorage.getItem('elite_restaurant_items')) {
        saveItems(defaultItems);
    }
    renderMenu();
});