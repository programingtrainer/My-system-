const menuItems = [
    { id: 1, name: "حمص باللحمة والصنوبر", category: "appetizers", price: "45 ج.م", description: "حمص كريمي ناعم مغطى بقطع اللحم المتقنة والصنوبر المحمص." },
    { id: 2, name: "متبل باذنجان", category: "appetizers", price: "35 ج.م", description: "باذنجان مشوي على الفحم مع الطحينة وزيت الزيتون البكر." },
    { id: 3, name: "موتزاريلا ستيكس", category: "appetizers", price: "55 ج.م", description: "أصابع الجبن المقرمشة تقدم مع صوص المارينارا الخاص." },
    { id: 4, name: "كبسة لحم سعودي", category: "mains", price: "140 ج.م", description: "أرز بسمتي مبهر مع قطع اللحم الطرية والمكسرات الفاخرة." },
    { id: 5, name: "مشويات مشكلة", category: "mains", price: "180 ج.م", description: "سيخ كباب، شيش طاووق، وقطعة كفتة مشوية على الفحم." },
    { id: 6, name: "فاهيتا دجاج", category: "mains", price: "120 ج.م", description: "قطع دجاج مشوية مع الفلفل الألوان والبصل والبهارات المكسيكية." },
    { id: 7, name: "كنافة بالتشيز كيك", category: "desserts", price: "65 ج.م", description: "مزيج مبتكر من الكنافة المقرمشة وحشوة التشيز كيك الكريمية." },
    { id: 8, name: "أم علي بالقشطة والمكسرات", category: "desserts", price: "50 ج.م", description: "رقائق الرقاق الحارة بالحليب الطازج والقشطة والمكسرات المشكلة." },
    { id: 9, name: "عصير مانجو طبيعي", category: "drinks", price: "40 ج.م", description: "عصير مانجو طازج ومثلج غني بالفوائد." },
    { id: 10, name: "موهيتو ليمون بالنعناع", category: "drinks", price: "45 ج.م", description: "مشروب منعش يجمع بين النعناع الأخضر والليمون والصودا." }
];

function renderMenu(category = 'all') {
    const grid = document.getElementById('menu-grid');
    if (!grid) return;
    const filtered = category === 'all' ? menuItems : menuItems.filter(i => i.category === category);
    grid.innerHTML = filtered.map(item => `
        <div class="bg-white rounded-xl shadow-sm overflow-hidden border border-gray-100 hover:shadow-md transition">
            <div class="p-5">
                <div class="flex justify-between items-start mb-2">
                    <h3 class="font-bold text-lg text-gray-900">${item.name}</h3>
                    <span class="bg-amber-100 text-amber-800 text-xs font-semibold px-2.5 py-1 rounded-full">${item.price}</span>
                </div>
                <p class="text-gray-600 text-sm mb-4">${item.description}</p>
            </div>
        </div>
    `).join('');
}

function filterMenu(category) {
    renderMenu(category);
}

document.addEventListener('DOMContentLoaded', () => renderMenu('all'));
