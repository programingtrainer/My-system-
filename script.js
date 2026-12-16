const initialRestaurantItems = Array.from({ length: 20 }, (_, index) => ({
    id: index + 1,
    name: `وجبة رقم ${index + 1}`,
    price: (Math.random() * 15 + 5).toFixed(2),
    image: `https://picsum.photos/seed/food${index + 1}/300/200`,
    description: `وصف تفصيلي للوجبة الشهية رقم ${index + 1}`
}));

const menuContainer = document.getElementById('menu-container');
const addItemBtn = document.getElementById('add-item-btn');
const itemModal = document.getElementById('item-modal');
const closeModalBtn = document.getElementById('close-modal-btn');
const itemForm = document.getElementById('item-form');

function renderMenu(items) {
    if (!menuContainer) return;
    menuContainer.innerHTML = '';
    items.forEach(item => {
        const card = createItemCard(item);
        menuContainer.appendChild(card);
    });
}

function createItemCard(item) {
    const card = document.createElement('div');
    card.className = 'food-card';
    card.innerHTML = `
        <img src="${item.image}" alt="${item.name}" loading="lazy">
        <div class="card-body">
            <h3>${item.name}</h3>
            <span class="price">$${item.price}</span>
        </div>
    `;
    return card;
}

if (addItemBtn && itemModal) {
    addItemBtn.addEventListener('click', () => itemModal.classList.add('active'));
}

if (closeModalBtn && itemModal) {
    closeModalBtn.addEventListener('click', () => itemModal.classList.remove('active'));
}

if (itemForm) {
    itemForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const name = document.getElementById('item-name').value.trim();
        const price = parseFloat(document.getElementById('item-price').value);
        const image = document.getElementById('item-image').value.trim();

        if (!name || isNaN(price) || price <= 0 || !image) return;

        const newItem = { id: Date.now(), name, price: price.toFixed(2), image };
        const card = createItemCard(newItem);
        menuContainer.prepend(card);
        itemForm.reset();
        itemModal.classList.remove('active');
    });
}

document.addEventListener('DOMContentLoaded', () => renderMenu(initialRestaurantItems));