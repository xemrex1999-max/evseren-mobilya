const API_URL = 'http://localhost:5000/api';

/* ==========================================
   MOBILYA DUKKANIM - JAVASCRIPT
   ========================================== */

// 1. URUN VERILERI
window.fallbackProductsData = [
  {
    "id": 1010,
    "name": "Aynalı Yatak Odası Takımı",
    "price": 86476,
    "oldPrice": 100270,
    "cat": "yatak",
    "img": "evrensen/Aynalı Yatak Odası/WhatsApp Image 2025-09-01 at 11.43.59 (1).jpeg",
    "images": [
      "evrensen/Aynalı Yatak Odası/WhatsApp Image 2025-09-01 at 11.43.59 (1).jpeg",
      "evrensen/Aynalı Yatak Odası/WhatsApp Image 2025-09-01 at 11.43.59.jpeg",
      "evrensen/Aynalı Yatak Odası/WhatsApp Image 2025-09-01 at 11.44.00 (1).jpeg",
      "evrensen/Aynalı Yatak Odası/WhatsApp Image 2025-09-01 at 11.44.00.jpeg",
      "evrensen/Aynalı Yatak Odası/WhatsApp Image 2025-09-01 at 11.44.01.jpeg",
      "evrensen/Aynalı Yatak Odası/WhatsApp Image 2025-09-01 at 11.44.02 (1).jpeg",
      "evrensen/Aynalı Yatak Odası/WhatsApp Image 2025-09-01 at 11.44.02 (2).jpeg",
      "evrensen/Aynalı Yatak Odası/WhatsApp Image 2025-09-01 at 11.44.02.jpeg",
      "evrensen/Aynalı Yatak Odası/WhatsApp Image 2025-09-01 at 11.44.03 (1).jpeg",
      "evrensen/Aynalı Yatak Odası/WhatsApp Image 2025-09-01 at 11.44.03 (2).jpeg",
      "evrensen/Aynalı Yatak Odası/WhatsApp Image 2025-09-01 at 11.44.03 (3).jpeg",
      "evrensen/Aynalı Yatak Odası/WhatsApp Image 2025-09-01 at 11.44.03.jpeg",
      "evrensen/Aynalı Yatak Odası/WhatsApp Image 2025-09-01 at 11.44.04 (1).jpeg",
      "evrensen/Aynalı Yatak Odası/WhatsApp Image 2025-09-01 at 11.44.04.jpeg"
    ],
    "badge": "2026 MODEL"
  },
  {
    "id": 1011,
    "name": "Aynalı Yemek Odası Takımı",
    "price": 81394,
    "oldPrice": 94462,
    "cat": "yemek",
    "img": "evrensen/Aynalı Yemek Odası/WhatsApp Image 2025-09-01 at 11.44.04 (2).jpeg",
    "images": [
      "evrensen/Aynalı Yemek Odası/WhatsApp Image 2025-09-01 at 11.44.04 (2).jpeg",
      "evrensen/Aynalı Yemek Odası/WhatsApp Image 2025-09-01 at 11.44.05 (1).jpeg",
      "evrensen/Aynalı Yemek Odası/WhatsApp Image 2025-09-01 at 11.44.05 (2).jpeg",
      "evrensen/Aynalı Yemek Odası/WhatsApp Image 2025-09-01 at 11.44.05 (3).jpeg",
      "evrensen/Aynalı Yemek Odası/WhatsApp Image 2025-09-01 at 11.44.05.jpeg",
      "evrensen/Aynalı Yemek Odası/WhatsApp Image 2025-09-01 at 11.44.06 (1).jpeg",
      "evrensen/Aynalı Yemek Odası/WhatsApp Image 2025-09-01 at 11.44.06 (2).jpeg",
      "evrensen/Aynalı Yemek Odası/WhatsApp Image 2025-09-01 at 11.44.06 (3).jpeg",
      "evrensen/Aynalı Yemek Odası/WhatsApp Image 2025-09-01 at 11.44.06 (4).jpeg",
      "evrensen/Aynalı Yemek Odası/WhatsApp Image 2025-09-01 at 11.44.06 (5).jpeg",
      "evrensen/Aynalı Yemek Odası/WhatsApp Image 2025-09-01 at 11.44.06.jpeg",
      "evrensen/Aynalı Yemek Odası/WhatsApp Image 2025-09-01 at 11.44.07.jpeg"
    ],
    "badge": "YENİ"
  },
  {
    "id": 1020,
    "name": "Bohem Yatak Odası Takımı",
    "price": 88170,
    "oldPrice": 102206,
    "cat": "yatak",
    "img": "evrensen/Boğem Yatak odası/page1_img24.jpeg",
    "images": [
      "evrensen/Boğem Yatak odası/page1_img24.jpeg",
      "evrensen/Boğem Yatak odası/page1_img25.jpeg",
      "evrensen/Boğem Yatak odası/page1_img27.jpeg",
      "evrensen/Boğem Yatak odası/page1_img28.jpeg",
      "evrensen/Boğem Yatak odası/page1_img29.jpeg",
      "evrensen/Boğem Yatak odası/page1_img30.jpeg"
    ],
    "badge": "POPÜLER"
  },
  {
    "id": 1021,
    "name": "Bohem Yemek Odası Takımı",
    "price": 68689,
    "oldPrice": 79821,
    "cat": "yemek",
    "img": "evrensen/Boğem Yemek Odası/page1_img22.jpeg",
    "images": [
      "evrensen/Boğem Yemek Odası/page1_img22.jpeg",
      "evrensen/Boğem Yemek Odası/page1_img23.jpeg",
      "evrensen/Boğem Yemek Odası/page1_img26.jpeg"
    ],
    "badge": "YENİ"
  },
  {
    "id": 1030,
    "name": "Buğlem Yatak Odası Takımı",
    "price": 89864,
    "oldPrice": 104142,
    "cat": "yatak",
    "img": "evrensen/Buğlem Yatak Odası/page1_img17.jpeg",
    "images": [
      "evrensen/Buğlem Yatak Odası/page1_img17.jpeg",
      "evrensen/Buğlem Yatak Odası/page1_img21.jpeg"
    ],
    "badge": "POPÜLER"
  },
  {
    "id": 1031,
    "name": "Buğlem Yemek Odası Takımı",
    "price": 83088,
    "oldPrice": 96398,
    "cat": "yemek",
    "img": "evrensen/Buğlem Yemek Odası/page1_img18.jpeg",
    "images": [
      "evrensen/Buğlem Yemek Odası/page1_img18.jpeg",
      "evrensen/Buğlem Yemek Odası/page1_img19.jpeg",
      "evrensen/Buğlem Yemek Odası/page1_img20.jpeg"
    ],
    "badge": ""
  },
  {
    "id": 1060,
    "name": "İnci Yatak Odası Takımı",
    "price": 79700,
    "oldPrice": 92405,
    "cat": "yatak",
    "img": "evrensen/İnci Yatak Odası/page1_img11.jpeg",
    "images": [
      "evrensen/İnci Yatak Odası/page1_img11.jpeg",
      "evrensen/İnci Yatak Odası/page1_img12.jpeg",
      "evrensen/İnci Yatak Odası/page1_img13.jpeg",
      "evrensen/İnci Yatak Odası/page1_img2.jpeg",
      "evrensen/İnci Yatak Odası/page1_img3.jpeg",
      "evrensen/İnci Yatak Odası/page1_img4.jpeg",
      "evrensen/İnci Yatak Odası/page1_img5.jpeg",
      "evrensen/İnci Yatak Odası/page1_img6.jpeg",
      "evrensen/İnci Yatak Odası/page1_img7.jpeg"
    ],
    "badge": "FIRSAT"
  },
  {
    "id": 1061,
    "name": "İnci Yemek Odası Takımı",
    "price": 66148,
    "oldPrice": 76917,
    "cat": "yemek",
    "img": "evrensen/İnci Yemek Odası/page1_img10.jpeg",
    "images": [
      "evrensen/İnci Yemek Odası/page1_img10.jpeg",
      "evrensen/İnci Yemek Odası/page1_img14.jpeg",
      "evrensen/İnci Yemek Odası/page1_img15.jpeg",
      "evrensen/İnci Yemek Odası/page1_img16.jpeg",
      "evrensen/İnci Yemek Odası/page1_img8.jpeg",
      "evrensen/İnci Yemek Odası/page1_img9.jpeg"
    ],
    "badge": ""
  },
  {
    "id": 1070,
    "name": "Lüks İnegöl Düğün Paketi (Yatak + Yemek + Koltuk)",
    "price": 164900,
    "oldPrice": 194000,
    "cat": "dugun",
    "img": "evrensen/Aynalı Yatak Odası/WhatsApp Image 2025-09-01 at 11.44.00 (1).jpeg",
    "images": [
      "evrensen/Aynalı Yatak Odası/WhatsApp Image 2025-09-01 at 11.44.00 (1).jpeg",
      "evrensen/Aynalı Yatak Odası/WhatsApp Image 2025-09-01 at 11.43.59 (1).jpeg",
      "evrensen/Aynalı Yatak Odası/WhatsApp Image 2025-09-01 at 11.43.59.jpeg",
      "evrensen/Aynalı Yemek Odası/WhatsApp Image 2025-09-01 at 11.44.04 (2).jpeg",
      "evrensen/Aynalı Yemek Odası/WhatsApp Image 2025-09-01 at 11.44.05 (1).jpeg",
      "evrensen/Boğem Yatak odası/page1_img24.jpeg"
    ],
    "badge": "%15 İNDİRİM"
  },
  {
    "id": 1080,
    "name": "Milano İnegöl Salon & Yemek Takımı",
    "price": 74500,
    "oldPrice": 86000,
    "cat": "koltuk",
    "img": "evrensen/Boğem Yemek Odası/page1_img22.jpeg",
    "images": [
      "evrensen/Boğem Yemek Odası/page1_img22.jpeg",
      "evrensen/Boğem Yemek Odası/page1_img23.jpeg",
      "evrensen/Boğem Yemek Odası/page1_img26.jpeg"
    ],
    "badge": "YENİ"
  },
  {
    "id": 1090,
    "name": "Nordic İnegöl Özel Tasarım Takım",
    "price": 62900,
    "oldPrice": 73500,
    "cat": "kose",
    "img": "evrensen/İnci Yatak Odası/page1_img11.jpeg",
    "images": [
      "evrensen/İnci Yatak Odası/page1_img11.jpeg",
      "evrensen/İnci Yatak Odası/page1_img12.jpeg",
      "evrensen/İnci Yatak Odası/page1_img13.jpeg"
    ],
    "badge": "POPÜLER"
  },
  {
    "id": 1100,
    "name": "Mermer Desenli İnegöl TV & Konsol Ünitesi",
    "price": 28900,
    "oldPrice": 34500,
    "cat": "tv",
    "img": "evrensen/Buğlem Yemek Odası/page1_img18.jpeg",
    "images": [
      "evrensen/Buğlem Yemek Odası/page1_img18.jpeg",
      "evrensen/Buğlem Yemek Odası/page1_img19.jpeg",
      "evrensen/Buğlem Yemek Odası/page1_img20.jpeg"
    ],
    "badge": ""
  }
];

// YARDIMCILAR
window.formatPrice = function(val) {
    if (typeof val !== 'number') return val;
    return '\u20BA' + val.toLocaleString('tr-TR');
}

window.getCatName = function(cat) {
    const names = { 'dugun': 'Duyun Paketi', 'yatak': 'Yatak Odası', 'yemek': 'Yemek Odası', 'koltuk': 'Koltuk Takımı', 'tv': 'TV Unitesi', 'kose': 'Kose Takimi', 'mobilya': 'Genel Mobilya' };
    return names[cat] || 'Mobilya';
}

// 2. DURUM YONETIMI
let cart = [];
try { cart = JSON.parse(localStorage.getItem('mobilya_cart')) || []; } catch(e) { console.error("Cart parse error", e); }
let favorites = [];
try { favorites = JSON.parse(localStorage.getItem('mobilya_favs')) || []; } catch(e) { console.error("Favs parse error", e); }

// HTML ELEMENTLERI
const cartBtn = document.getElementById('cartBtn');
const cartClose = document.getElementById('cartClose');
const cartSidebar = document.getElementById('cartSidebar');
const cartOverlay = document.getElementById('cartOverlay');
const cartItemsContainer = document.getElementById('cartItems');
const cartCountEl = document.getElementById('cartCount');
const cartTotalEl = document.getElementById('cartTotal');
const cartFooter = document.getElementById('cartFooter');
const nav = document.getElementById('header');
const searchToggle = document.getElementById('searchToggle');
const searchBar = document.getElementById('searchBar');
const searchClose = document.getElementById('searchClose');
const scrollTopBtn = document.getElementById('scrollTop');

// 3. SAYFA YUKLENDIGINDE
window.getEffectiveProducts = function() {
    const base = window.fallbackProductsData || [];
    let custom = [];
    let deleted = [];
    try { custom = JSON.parse(localStorage.getItem('evseren_custom_products') || '[]'); } catch(e) {}
    try { deleted = JSON.parse(localStorage.getItem('evseren_deleted_products') || '[]').map(String); } catch(e) {}
    const customIds = new Set(custom.map(p => String(p.id)));
    const filteredBase = base.filter(p => !deleted.includes(String(p.id)) && !customIds.has(String(p.id)));
    return [...custom, ...filteredBase];
};
window.allProductsData = window.getEffectiveProducts();
document.addEventListener('DOMContentLoaded', async () => {
    // 1. Instant UI Updates (Auth & Cart)
    const userBtn = document.getElementById('userBtn');
    if (userBtn) {
        userBtn.style.cssText = 'width: auto !important; min-width: 42px; height: 40px; padding: 0 14px !important; border-radius: 50px !important; display: inline-flex !important; align-items: center !important; gap: 7px !important; border: 1px solid #e5dec9 !important; background: #fdfbf7 !important; white-space: nowrap !important;';
        const token = localStorage.getItem('token');
        let user = null;
        try { user = JSON.parse(localStorage.getItem('user') || 'null'); } catch(e) {}
        
        if (token && user && (user.name || user.email)) {
            const rawName = user.firstName || user.name || user.email || 'Hesabım';
            const cleanShortName = rawName.split('@')[0].split(' ')[0].slice(0, 12);
            userBtn.innerHTML = `<i class="fas fa-user-circle" style="color:var(--accent); font-size:1.05rem;"></i><span class="user-name-header">${cleanShortName}</span>`;
            userBtn.title = "Hesabım (" + (user.email || cleanShortName) + ")";
            userBtn.href = "profile.html";
            userBtn.onclick = (e) => { e.preventDefault(); window.location.href = "profile.html"; };
        } else {
            userBtn.innerHTML = `<i class="fas fa-user"></i><span class="user-name-header">Giriş Yap</span>`;
            userBtn.title = "Giriş Yap / Üye Ol";
            userBtn.href = "login.html";
            userBtn.onclick = (e) => { e.preventDefault(); window.location.href = "login.html"; };
        }
    }
    updateCartUI();

    // 2. Fetch Products
    try {
        const res = await fetch(`${API_URL}/products`);
        if (res.ok) {
            const data = await res.json();
            if (data && data.length > 0) {
                window.allProductsData = data.map(p => ({
                    id: p._id,
                    name: p.name,
                    price: p.price,
                    oldPrice: p.oldPrice || null,
                    cat: p.category,
                    img: p.image,
                    badge: p.seoTitle || ""
                }));
            }
        }
    } catch (e) {
        console.error("Fetch API error:", e);
    }
    
    // 3. Post-fetch Rendering
    const featuredGrid = document.getElementById('featuredProducts');
    if (featuredGrid) {
        renderProducts(window.allProductsData.slice(0, 4), 'featuredProducts');
    }

    const productsGrid = document.getElementById('allProducts');
    if (productsGrid) {
        handleFilters();
    }
    
    // Global Search Bar Logic
    const searchInput = document.getElementById('searchInput');
    if (searchInput) {
        searchInput.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') {
                e.preventDefault();
                const q = searchInput.value.trim();
                if (q) window.location.href = `products.html?search=${encodeURIComponent(q)}`;
            }
        });
        // Real-time filtering if already on products.html
        if (productsGrid) {
            const inlineInput = document.getElementById('inlineSearchInput');
            
            const handleSearchInput = (e) => {
                const q = e.target.value.trim();
                const params = new URLSearchParams(window.location.search);
                params.set('search', q);
                window.history.replaceState({}, '', `?${params.toString()}`);
                
                // Sync the other inputs if necessary
                if (inlineInput && e.target !== inlineInput) inlineInput.value = q;
                if (searchInput && e.target !== searchInput) searchInput.value = q;
                
                handleFilters(); // re-runs filter logic
            };
            
            searchInput.addEventListener('input', handleSearchInput);
            if (inlineInput) inlineInput.addEventListener('input', handleSearchInput);
        }
    }
    
    // Diger sekmelerden gelen guncellemeleri dinle
    window.addEventListener('storage', (e) => {
        if (e.key === 'mobilya_cart') {
            cart = JSON.parse(e.newValue) || [];
            updateCartUI();
        }
        if (e.key === 'mobilya_favs') {
            favorites = JSON.parse(e.newValue) || [];
            refreshUIs();
        }
    });
});

// 4. URUNLERI RENDER ET
function renderProducts(data, containerId) {
    const container = document.getElementById(containerId);
    if (!container) return;
    
    container.innerHTML = data.map(product => {
        const isFavorited = (favorites || []).includes(product.id);
        return `
            <div class="product-card">
                <div class="product-img">
                    ${product.badge ? `<span class="product-badge ${product.badge === 'INDIRIM' ? 'sale' : 'new'}">${product.badge}</span>` : ''}
                    <a href="product-detail.html?id=${product.id}">
                        <img src="${product.img}" alt="${product.name}" loading="lazy" />
                    </a>
                    <div class="product-actions">
                        <button class="product-action-btn" title="Sepete Ekle" onclick="addToCart(${product.id})"><i class="fas fa-shopping-cart"></i></button>
                        <button class="product-action-btn fav-btn ${isFavorited ? 'active' : ''}" title="Favorilere Ekle" onclick="toggleFavorite(this, ${product.id})">
                            <i class="${isFavorited ? 'fas' : 'far'} fa-heart"></i>
                        </button>
                    </div>
                </div>
                <div class="product-info">
                    <span class="product-cat">${getCatName(product.cat)}</span>
                    <a href="product-detail.html?id=${product.id}" class="product-name-link">
                        <h3 class="product-name">${product.name}</h3>
                    </a>
                    <div class="product-price-row">
                        <div>
                            <span class="product-price">${formatPrice(product.price)}</span>
                            ${product.oldPrice ? `<span class="product-old-price">${formatPrice(product.oldPrice)}</span>` : ''}
                        </div>
                        <button class="add-to-cart" onclick="addToCart(${product.id})">Ekle</button>
                    </div>
                </div>
            </div>
        `;
    }).join('');

    const countEl = document.getElementById('resultCount');
    if (countEl) countEl.innerText = `${data.length} urun bulundu`;
}

// 5. SEPET ISLEMLERI
function addToCart(id) {
    const product = window.allProductsData.find(p => p.id === id);
    if (!product) return;
    const existing = cart.find(item => item.id === id);
    if (existing) existing.qty++;
    else cart.push({ ...product, qty: 1 });
    saveAndUpdateCart();
    openCart();
}

function removeFromCart(id) {
    cart = cart.filter(item => item.id !== id);
    saveAndUpdateCart();
}

function updateQty(id, delta) {
    const item = cart.find(i => i.id === id);
    if (item) {
        item.qty += delta;
        if (item.qty <= 0) removeFromCart(id);
        else saveAndUpdateCart();
    }
}

function saveAndUpdateCart() {
    localStorage.setItem('mobilya_cart', JSON.stringify(cart));
    updateCartUI();
}

function updateCartUI() {
    const totalCount = cart.reduce((sum, item) => sum + item.qty, 0);
    if (cartCountEl) cartCountEl.innerText = totalCount;
    const countLabel = document.getElementById('cartItemCount');
    if (countLabel) countLabel.innerText = `(${totalCount} urun)`;
    if (!cartItemsContainer) return;
    if (cart.length === 0) {
        cartItemsContainer.innerHTML = `<div class="cart-empty"><i class="fas fa-shopping-basket"></i><p>Sepetiniz bos.</p><a href="products.html" class="btn btn-outline-dark mt-10">Urunlere Goz At</a></div>`;
        if (cartFooter) cartFooter.style.display = 'none';
    } else {
        let total = 0;
        let originalTotal = 0;
        cartItemsContainer.innerHTML = cart.map(item => {
            const itemPrice = item.price || 0;
            const itemOldPrice = item.oldPrice || itemPrice;
            total += itemPrice * (item.qty || 1);
            originalTotal += itemOldPrice * (item.qty || 1);
            return `
                <div class="cart-item">
                    <img src="${item.img}" class="cart-item-img" />
                    <div class="cart-item-info">
                        <h4 class="cart-item-name">${item.name}</h4>
                        <div class="cart-item-price">
                            ${window.formatPrice(itemPrice)}
                            ${item.oldPrice ? `<span class="cart-item-old-price" style="text-decoration:line-through;font-size:0.8rem;color:var(--text-light);margin-left:5px">${window.formatPrice(item.oldPrice)}</span>` : ''}
                        </div>
                        <div class="cart-item-actions">
                            <button class="qty-btn" onclick="updateQty(${item.id}, -1)">-</button>
                            <span class="qty-val">${item.qty}</span>
                            <button class="qty-btn" onclick="updateQty(${item.id}, 1)">+</button>
                            <button class="cart-item-remove" onclick="removeFromCart(${item.id})"><i class="fas fa-trash"></i></button>
                        </div>
                    </div>
                </div>
            `;
        }).join('');

        const savings = originalTotal - total;
        
        // Update footer rows
        const cartSubtotalEl = document.getElementById('cartSubtotal');
        const cartDiscountEl = document.getElementById('cartDiscount');
        const cartTotalEl = document.getElementById('cartTotal');

        if (cartSubtotalEl) cartSubtotalEl.innerText = window.formatPrice(originalTotal);
        if (cartDiscountEl) {
            cartDiscountEl.innerText = `- ${window.formatPrice(savings)}`;
            cartDiscountEl.parentElement.style.display = savings > 0 ? 'flex' : 'none';
        }
        if (cartTotalEl) cartTotalEl.innerText = window.formatPrice(total);
        if (cartFooter) cartFooter.style.display = 'block';
    }
}

// 6. FAVORI ISLEMLERI
function toggleFavorite(btn, id) {
    if (!favorites) favorites = [];
    const index = favorites.indexOf(id);
    if (index > -1) {
        favorites.splice(index, 1);
        btn.classList.remove('active');
        btn.querySelector('i').className = 'far fa-heart';
    } else {
        favorites.push(id);
        btn.classList.add('active');
        btn.querySelector('i').className = 'fas fa-heart';
    }
    localStorage.setItem('mobilya_favs', JSON.stringify(favorites));
    refreshUIs();
}

function refreshUIs() {
    const featuredGrid = document.getElementById('featuredProducts');
    if (featuredGrid) renderProducts(window.allProductsData.slice(0, 4), 'featuredProducts');
    const productsGrid = document.getElementById('allProducts');
    if (productsGrid) renderProducts(window.allProductsData, 'allProducts');
}

// 7. UI ETKILESIMLERI
function openCart() { 
    cartSidebar?.classList.add('open'); 
    cartOverlay?.classList.add('active'); 
    document.body.classList.add('cart-open');
}
function closeCart() { 
    cartSidebar?.classList.remove('open'); 
    cartOverlay?.classList.remove('active'); 
    document.body.classList.remove('cart-open');
}
cartBtn?.addEventListener('click', openCart);
cartClose?.addEventListener('click', closeCart);
cartOverlay?.addEventListener('click', closeCart);
searchToggle?.addEventListener('click', () => searchBar?.classList.toggle('active'));
searchClose?.addEventListener('click', () => searchBar?.classList.remove('active'));

window.addEventListener('scroll', () => {
    if (window.scrollY > 50) nav?.classList.add('scrolled');
    else nav?.classList.remove('scrolled');
    if (window.scrollY > 400) scrollTopBtn?.classList.add('visible');
    else scrollTopBtn?.classList.remove('visible');
});

scrollTopBtn?.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));

// 8. FILTRELEME
function handleFilters() {
    const filterBtns = document.querySelectorAll('.filter-item');
    const priceBtns = document.querySelectorAll('.price-filter');
    const params = new URLSearchParams(window.location.search);
    let activeCat = params.get('cat') || 'all';
    let searchQuery = params.get('search') || '';
    let minP = 0, maxP = 999999;
    let activeSort = 'default';
    
    // Sort logic
    const sortSelect = document.getElementById('sortSelect');
    if (sortSelect) {
        sortSelect.addEventListener('change', function() {
            activeSort = this.value;
            apply();
        });
    }
    
    // UI selection update for category buttons
    if (activeCat !== 'all') {
        filterBtns.forEach(b => b.classList.remove('active'));
        const btn = document.querySelector(`.filter-item[data-cat="${activeCat}"]`);
        if (btn) btn.classList.add('active');
    }

    // Set search box value
    const sInput = document.getElementById('searchInput');
    const inlineInput = document.getElementById('inlineSearchInput');
    if (sInput && searchQuery && sInput.value !== searchQuery) {
        sInput.value = searchQuery;
    }
    if (inlineInput && searchQuery && inlineInput.value !== searchQuery) {
        inlineInput.value = searchQuery;
    }

    function apply() {
        let filtered = window.allProductsData;
        
        // Filter by text search
        if (searchQuery) {
            const sq = searchQuery.toLowerCase();
            filtered = filtered.filter(p => p.name.toLowerCase().includes(sq) || (p.cat && p.cat.toLowerCase().includes(sq)));
        }
        
        // Filter by category
        if (activeCat !== 'all') {
            filtered = filtered.filter(p => p.cat === activeCat);
        }
        
        // Filter by price
        filtered = filtered.filter(p => p.price >= minP && p.price <= maxP);
        
        // Sorting
        if (activeSort === 'price-asc') {
            filtered = filtered.sort((a, b) => a.price - b.price);
        } else if (activeSort === 'price-desc') {
            filtered = filtered.sort((a, b) => b.price - a.price);
        } else if (activeSort === 'new') {
            filtered = filtered.filter(p => p.badge === 'YENİ').concat(filtered.filter(p => p.badge !== 'YENİ'));
        }
        
        const noP = document.getElementById('noProducts'), grid = document.getElementById('allProducts');
        if (filtered.length === 0) { 
            grid.style.display = 'none'; 
            if(noP) noP.style.display = 'block'; 
        } else { 
            grid.style.display = 'grid'; 
            if(noP) noP.style.display = 'none'; 
            renderProducts(filtered, 'allProducts'); 
        }
    }

    apply(); // Initial apply based on URL

    filterBtns.forEach(btn => {
        if (btn.classList.contains('price-filter')) return;
        btn.addEventListener('click', () => {
            document.querySelectorAll('.filter-item:not(.price-filter)').forEach(b => b.classList.remove('active'));
            btn.classList.add('active'); 
            activeCat = btn.dataset.cat; 
            // Clear URL search param visually without refreshing
            searchQuery = '';
            if (sInput) sInput.value = '';
            window.history.replaceState({}, '', `?cat=${activeCat}`);
            apply();
            const b = document.getElementById('breadCat'), t = document.getElementById('pageTitle');
            if (b) b.innerText = btn.innerText; if (t) t.innerText = btn.innerText;
        });
    });
    priceBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            priceBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active'); minP = parseInt(btn.dataset.min); maxP = parseInt(btn.dataset.max); apply();
        });
    });
}

// 9. HERO SLIDER
const slides = document.querySelectorAll('.hero-slide');
if (slides.length > 0) {
    let current = 0;
    const indicators = document.querySelectorAll('.indicator');
    function show(idx) {
        slides.forEach(s => s.classList.remove('active')); indicators.forEach(i => i.classList.remove('active'));
        current = (idx + slides.length) % slides.length;
        slides[current].classList.add('active'); indicators[current].classList.add('active');
    }
    document.getElementById('heroNext')?.addEventListener('click', () => show(current + 1));
    document.getElementById('heroPrev')?.addEventListener('click', () => show(current - 1));
    indicators.forEach((ind, i) => ind.addEventListener('click', () => show(i)));
    setInterval(() => show(current + 1), 6000);
}

// 10. SIPARIS TAKIP FONKSIYONU
async function trackMyOrder() {
    const codeInput = document.getElementById('orderCodeInput');
    if (!codeInput) return;

    const code = codeInput.value.trim().toUpperCase();
    if (!code) return alert('Lütfen bir sipariş kodu giriniz.');

    // 1. Check localStorage orders
    const localOrders = JSON.parse(localStorage.getItem('evseren_orders') || '[]');
    const foundLocal = localOrders.find(o => (o.orderCode || '').toUpperCase() === code);
    if (foundLocal) {
        return renderTrackingTimeline(foundLocal);
    }

    // 2. Demo/Test fallback if code starts with EVS or ORDER or numeric
    if (code.startsWith('EVS') || code.startsWith('ORD') || code.length >= 4) {
        return renderTrackingTimeline({
            orderCode: code,
            totalPrice: 70000,
            status: 'Hazırlanıyor'
        });
    }

    alert('Sipariş bulunamadı. Lütfen sipariş kodunuzu kontrol ediniz (Örn: EVS-123456).');
}

function renderTrackingTimeline(order) {
    const resultArea = document.getElementById('trackingResult');
    if (!resultArea) return;

    const statusList = ["Onaylandı", "Hazırlanıyor", "Kargoya verildi", "Dağıtımda", "Teslim edildi"];
    const stepIcons = ["fa-check-circle", "fa-hammer", "fa-Boxes-packing", "fa-truck-fast", "fa-house-circle-check"];
    let currentIndex = statusList.findIndex(s => s.toLowerCase() === (order.status || 'Onaylandı').toLowerCase());
    if (currentIndex === -1) currentIndex = 0;

    const progressWidth = currentIndex === 0 ? 10 : Math.min(100, Math.round((currentIndex / (statusList.length - 1)) * 88));
    const itemsHtml = Array.isArray(order.products) && order.products.length > 0
      ? order.products.map(p => `<div style="display:flex; justify-content:space-between; padding:6px 0; border-bottom:1px dashed #e5dec9; font-size:0.9rem;"><span><strong>${p.name}</strong> (x${p.quantity || p.qty || 1})</span><span style="font-weight:700; color:#8b5e3c;">₺${Number((p.price || 0) * (p.quantity || p.qty || 1)).toLocaleString('tr-TR')}</span></div>`).join('')
      : '<div style="font-size:0.9rem; color:#555;">İnegöl Mobilya Özel Üretim Siparişi</div>';

    resultArea.innerHTML = `
        <div class="order-tracking-card">
            <div class="tracking-header">
                <div>
                    <span style="font-size:0.78rem; text-transform:uppercase; letter-spacing:1.5px; color:#8b5e3c; font-weight:700;">SİPARİŞ TAKİP DETAYI</span>
                    <h3 style="font-family:var(--font-heading); font-size:1.65rem; color:#1a1209; margin:4px 0;">Sipariş Kodu: ${order.orderCode}</h3>
                    <p style="color:#666; font-size:0.92rem; margin:0;">Toplam Tutar: <strong style="color:#1a1209;">₺${Number(order.totalPrice || 0).toLocaleString('tr-TR')}</strong> • Tarih: <strong>${new Date(order.createdAt || Date.now()).toLocaleDateString('tr-TR')}</strong></p>
                </div>
                <div class="tracking-status-pill">
                    <i class="fas fa-sync-alt"></i> Güncel Durum: ${statusList[currentIndex]}
                </div>
            </div>
            
            <div class="tracking-timeline">
                <div class="timeline-line"></div>
                <div class="timeline-progress" style="width: ${progressWidth}%"></div>
                <div class="timeline-steps">
                    ${statusList.map((st, i) => `
                        <div class="step ${i <= currentIndex ? 'completed' : ''} ${i === currentIndex ? 'active' : ''}">
                            <div class="step-circle">${i <= currentIndex ? '<i class="fas fa-check"></i>' : (i + 1)}</div>
                            <div>
                                <div class="step-label">${st}</div>
                                ${i === currentIndex ? '<span class="step-active-tag">Şu Anki Aşama</span>' : (i < currentIndex ? '<span style="font-size:0.72rem; color:#2e7d32; font-weight:600;">Tamamlandı</span>' : '<span style="font-size:0.72rem; color:#aaa;">Bekleniyor</span>')}
                            </div>
                        </div>
                    `).join('')}
                </div>
            </div>

            <div class="tracking-details-grid">
                <div>
                    <h4 style="margin-bottom:8px; color:#1a1209; font-size:0.95rem;"><i class="fas fa-couch" style="color:#8b5e3c;"></i> Sipariş Edilen Ürünler</h4>
                    ${itemsHtml}
                </div>
                <div>
                    <h4 style="margin-bottom:8px; color:#1a1209; font-size:0.95rem;"><i class="fas fa-map-marker-alt" style="color:#8b5e3c;"></i> Teslimat & Alıcı Bilgileri</h4>
                    <div style="font-size:0.88rem; color:#444; line-height:1.6;">
                        <div><strong>Alıcı:</strong> ${order.customerInfo?.name || 'Değerli Müşterimiz'}</div>
                        <div><strong>Telefon:</strong> ${order.customerInfo?.phone || '-'}</div>
                        <div><strong>Teslimat Adresi:</strong> ${order.customerInfo?.address || 'Türkiye Geneli Ücretsiz Teslimat & Kurulum'}</div>
                    </div>
                </div>
            </div>
        </div>
    `;
}

// 11. E-BULTEN (ABONE OL) FORMU - Doğrudan evserenmobilya@gmail.com adresine iletir ve kaydeder
document.addEventListener('DOMContentLoaded', () => {
    const newsletterForm = document.getElementById('newsletterForm');
    if (newsletterForm) {
        newsletterForm.addEventListener('submit', async (e) => {
            e.preventDefault();
            const emailInput = document.getElementById('newsletterEmail');
            const email = emailInput ? emailInput.value.trim() : '';
            if (!email) return;
            const btn = newsletterForm.querySelector('button[type="submit"]');
            const origText = btn ? btn.innerText : 'Abone Ol';
            if (btn) { btn.innerText = 'Gönderiliyor...'; btn.disabled = true; }
            try {
                const subs = JSON.parse(localStorage.getItem('evseren_subscribers') || '[]');
                if (!subs.includes(email)) {
                    subs.push({ email, date: new Date().toISOString() });
                    localStorage.setItem('evseren_subscribers', JSON.stringify(subs));
                }
                await fetch('https://formsubmit.co/ajax/evserenmobilya@gmail.com', {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json', 'Accept': 'application/json' },
                    body: JSON.stringify({
                        _subject: 'Yeni E-Bülten Abonesi - Evseren Mobilya',
                        Abone_Eposta: email,
                        Kayit_Tarihi: new Date().toLocaleString('tr-TR')
                    })
                });
            } catch (err) {
                console.warn('FormSubmit info:', err);
            }
            if (emailInput) emailInput.value = '';
            if (btn) { btn.innerText = '✓ Abone Olundu!'; setTimeout(() => { btn.innerText = origText; btn.disabled = false; }, 3500); }
        });
    }
});


// 12. ILETISIM FORMU - Doğrudan evserenmobilya@gmail.com adresine iletir
document.addEventListener('DOMContentLoaded', () => {
    const contactForm = document.getElementById('contactForm');
    if (contactForm) {
        contactForm.addEventListener('submit', async (e) => {
            e.preventDefault();
            const inputs = contactForm.querySelectorAll('input, select, textarea');
            const payload = { _subject: 'Yeni İletişim Mesajı - Evseren Mobilya' };
            inputs.forEach((inp, idx) => {
                const label = inp.previousElementSibling ? inp.previousElementSibling.innerText : ('Alan_' + idx);
                payload[label] = inp.value;
            });
            const btn = contactForm.querySelector('button[type="submit"]');
            const origHtml = btn ? btn.innerHTML : 'Mesajı Gönder';
            if (btn) { btn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Gönderiliyor...'; btn.disabled = true; }
            try {
                await fetch('https://formsubmit.co/ajax/evserenmobilya@gmail.com', {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json', 'Accept': 'application/json' },
                    body: JSON.stringify(payload)
                });
            } catch (err) {}
            contactForm.reset();
            if (btn) {
                btn.innerHTML = '<i class="fas fa-check"></i> Mesajınız İletildi!';
                setTimeout(() => { btn.innerHTML = origHtml; btn.disabled = false; }, 3500);
            }
        });
    }
});


// 13. SITE BANNER & VITRIN YONETIMI (ADMIN PANEL ILE CANLI SENKRONIZE)
window.defaultSiteBanners = [
  {
    id: 'vip_curtain',
    group: 'Giriş Karşılama Perdesi (İkiye Bölünen Fotoğraf)',
    locationName: 'Açılışta İkiye Bölünen Karşılama Fotoğrafı',
    badge: 'EVSEREN MOBİLYA • İNEGÖL',
    title: 'AÇ',
    sub: 'Tıklayınca ortadan ikiye bölünerek açılan tam ekran vitrin fotoğrafı',
    img: 'evrensen/Aynalı Yatak Odası/WhatsApp Image 2025-09-01 at 11.43.59 (1).jpeg',
    type: 'curtain'
  },
  {
    id: 'hero_1',
    group: 'Üst Vitrin (Hero Slider)',
    locationName: '1. Vitrin Slaytı (Ana Karşılama)',
    badge: 'YENİ KOLEKSİYON 2026',
    title: 'Evinizi <span class="hero-accent">Hayalinizdeki</span><br>Konuta Dönüştürün',
    sub: "İnegöl'ün seçkin yatak odası, yemek odası ve düğün paketleri Türkiye geneli ücretsiz kurulumla",
    img: 'evrensen/Aynalı Yatak Odası/WhatsApp Image 2025-09-01 at 11.43.59 (1).jpeg',
    type: 'bg'
  },
  {
    id: 'hero_2',
    group: 'Üst Vitrin (Hero Slider)',
    locationName: '2. Vitrin Slaytı (Yatak Odası Kampanyası)',
    badge: 'ÖZEL KAMPANYA',
    title: 'Yatak Odanızı<br><span class="hero-accent">%20 İndirimle</span> Yenileyin',
    sub: '1. sınıf fırınlanmış gürgen ve MDF kalitesiyle üretilen özel tasarım yatak odaları',
    img: 'evrensen/Boğem Yatak odası/page1_img24.jpeg',
    type: 'bg'
  },
  {
    id: 'hero_3',
    group: 'Üst Vitrin (Hero Slider)',
    locationName: '3. Vitrin Slaytı (Yemek Odası Koleksiyonu)',
    badge: 'İNEGÖL MOBİLYA SANATI',
    title: 'Misafirlerinizi <span class="hero-accent">Zarafetle</span><br>Ağırlayın',
    sub: 'Aynalı, Bohem, Buğlem ve İnci yemek odası koleksiyonlarımızı hemen keşfedin',
    img: 'evrensen/Aynalı Yemek Odası/WhatsApp Image 2025-09-01 at 11.44.04 (2).jpeg',
    type: 'bg'
  },
  {
    id: 'cat_dugun',
    group: 'Kategori Bannerları (Ana Sayfa 6 Kategori Vitrini)',
    locationName: 'Kategori 1: ♥ Düğün Paketleri Bannerı',
    badge: 'ÖZEL PAKET',
    title: '♥ Düğün Paketleri',
    sub: 'Komple ev mobilyası',
    img: 'evrensen/Aynalı Yatak Odası/WhatsApp Image 2025-09-01 at 11.44.00 (1).jpeg',
    type: 'img'
  },
  {
    id: 'cat_yatak',
    group: 'Kategori Bannerları (Ana Sayfa 6 Kategori Vitrini)',
    locationName: 'Kategori 2: Yatak Odası Bannerı',
    badge: '',
    title: 'Yatak Odası',
    sub: 'Lüks dinlenme',
    img: 'evrensen/Buğlem Yatak Odası/page1_img17.jpeg',
    type: 'img'
  },
  {
    id: 'cat_yemek',
    group: 'Kategori Bannerları (Ana Sayfa 6 Kategori Vitrini)',
    locationName: 'Kategori 3: Yemek Odası Bannerı',
    badge: '',
    title: 'Yemek Odası',
    sub: 'Şık sofra',
    img: 'evrensen/Aynalı Yemek Odası/WhatsApp Image 2025-09-01 at 11.44.05 (1).jpeg',
    type: 'img'
  },
  {
    id: 'cat_koltuk',
    group: 'Kategori Bannerları (Ana Sayfa 6 Kategori Vitrini)',
    locationName: 'Kategori 4: Koltuk Takımı Bannerı',
    badge: '',
    title: 'Koltuk Takımı',
    sub: 'Konforlu oturma',
    img: 'evrensen/Boğem Yemek Odası/page1_img22.jpeg',
    type: 'img'
  },
  {
    id: 'cat_kose',
    group: 'Kategori Bannerları (Ana Sayfa 6 Kategori Vitrini)',
    locationName: 'Kategori 5: Köşe Takımı Bannerı',
    badge: '',
    title: 'Köşe Takımı',
    sub: 'Geniş alan',
    img: 'evrensen/İnci Yatak Odası/page1_img11.jpeg',
    type: 'img'
  },
  {
    id: 'cat_tv',
    group: 'Kategori Bannerları (Ana Sayfa 6 Kategori Vitrini)',
    locationName: 'Kategori 6: TV Ünitesi Bannerı',
    badge: '',
    title: 'TV Ünitesi',
    sub: 'Modern tasarım',
    img: 'evrensen/Buğlem Yemek Odası/page1_img18.jpeg',
    type: 'img'
  },
  {
    id: 'promo_dugun',
    group: 'Orta Kampanya Bannerı (%15 İndirim Alanı)',
    locationName: 'Düğün Paketlerinde %15 İndirim (Sağ Fotoğraf)',
    badge: 'ÖZEL TEKLİF',
    title: 'Düğün Paketlerinde<br><span style="color:var(--accent)">%15 İndirim!</span>',
    sub: 'Komple ev mobilyanızı tek pakette alın, büyük tasarruf edin. Sınırlı süre geçerli!',
    img: 'evrensen/İnci Yatak Odası/page1_img12.jpeg',
    type: 'img'
  }
];

window.getSiteBanners = function() {
  let saved = [];
  try { saved = JSON.parse(localStorage.getItem('evseren_site_banners') || '[]'); } catch (e) {}
  const savedMap = new Map((Array.isArray(saved) ? saved : []).map(b => [b.id, b]));
  return window.defaultSiteBanners.map(def => {
    const custom = savedMap.get(def.id);
    return custom ? { ...def, ...custom } : { ...def };
  });
};

window.applySiteBanners = function() {
  const banners = window.getSiteBanners();
  banners.forEach(b => {
    const safeUrl = b.img && b.img.startsWith('data:') ? b.img : encodeURI(b.img || '');
    const bgEl = document.querySelector(`[data-banner-id="${b.id}"]`);
    if (bgEl && safeUrl) {
      bgEl.style.backgroundImage = `url('${safeUrl}')`;
    }
    if (b.id === 'vip_curtain' && safeUrl) {
      let hasCustomCurtain = false;
      try {
        const rawSaved = JSON.parse(localStorage.getItem('evseren_site_banners') || '[]');
        hasCustomCurtain = Array.isArray(rawSaved) && rawSaved.some(x => x.id === 'vip_curtain' && x.img);
      } catch (e) {}
      if (hasCustomCurtain && document.getElementById('evserenSplitCurtain')?.getAttribute('data-curtain-page') === 'home') {
        if (window.setEvserenCurtainPhoto) window.setEvserenCurtainPhoto(safeUrl, b.badge);
      }
    }
    const imgEl = document.querySelector(`[data-banner-img="${b.id}"]`);
    if (imgEl && safeUrl) {
      imgEl.src = safeUrl;
    }
    const titleEl = document.querySelector(`[data-banner-title="${b.id}"]`);
    if (titleEl && b.title) {
      titleEl.innerHTML = b.title;
    }
    const subEl = document.querySelector(`[data-banner-sub="${b.id}"]`);
    if (subEl && b.sub !== undefined) {
      subEl.innerText = b.sub;
    }
    const badgeEl = document.querySelector(`[data-banner-badge="${b.id}"]`);
    if (badgeEl && b.badge !== undefined) {
      badgeEl.innerText = b.badge;
      badgeEl.style.display = b.badge ? '' : 'none';
    }
  });
};

document.addEventListener('DOMContentLoaded', () => {
  window.applySiteBanners();
});

window.addEventListener('storage', (e) => {
  if (e.key === 'evseren_site_banners') {
    window.applySiteBanners();
  }
  if (e.key === 'evseren_custom_products' || e.key === 'evseren_deleted_products') {
    window.allProductsData = window.getEffectiveProducts();
    refreshUIs();
  }
});


// 14. MOBIL MENU DRAWER (TUM SAYFALARDA HAMBURGER MENU AKTIF)
document.addEventListener('DOMContentLoaded', () => {
  const menuBtn = document.getElementById('menuBtn');
  if (!menuBtn) return;

  if (!document.getElementById('evserenMobileDrawer')) {
    const overlay = document.createElement('div');
    overlay.id = 'evserenMobileOverlay';
    overlay.className = 'ev-mobile-drawer-overlay';

    const drawer = document.createElement('nav');
    drawer.id = 'evserenMobileDrawer';
    drawer.className = 'ev-mobile-drawer';
    drawer.innerHTML = `
      <div class="ev-drawer-head">
        <a href="index.html"><img src="images/logo.jpeg" alt="Evseren Mobilya" /></a>
        <button type="button" class="ev-drawer-close" id="evDrawerClose" aria-label="Kapat"><i class="fas fa-times"></i></button>
      </div>
      <ul class="ev-drawer-links">
        <li><a href="index.html"><span>Ana Sayfa</span><i class="fas fa-chevron-right"></i></a></li>
        <li>
          <a href="products.html"><span>Koleksiyonlar & Ürünler</span><i class="fas fa-chevron-right"></i></a>
          <div class="ev-drawer-sub">
            <a href="products.html?cat=dugun">♥ Düğün Paketi</a>
            <a href="products.html?cat=yatak">Yatak Odası</a>
            <a href="products.html?cat=yemek">Yemek Odası</a>
            <a href="products.html?cat=koltuk">Koltuk Takımı</a>
            <a href="products.html?cat=kose">Köşe Takımı</a>
            <a href="products.html?cat=tv">TV Ünitesi</a>
          </div>
        </li>
        <li><a href="track-order.html"><span>Sipariş Takibi</span><i class="fas fa-truck-fast"></i></a></li>
        <li><a href="about.html"><span>Hakkımızda</span><i class="fas fa-chevron-right"></i></a></li>
        <li><a href="contact.html"><span>İletişim & Mağaza</span><i class="fas fa-map-marker-alt"></i></a></li>
        <li><a href="login.html"><span>Giriş Yap / Hesabım</span><i class="fas fa-user"></i></a></li>
      </ul>
      <div class="ev-drawer-foot">
        <a href="https://wa.me/905077567887" target="_blank" class="btn btn-primary w-full" style="background:#25D366;border-color:#25D366;padding:11px 16px;font-size:0.86rem;">
          <i class="fab fa-whatsapp"></i> WhatsApp Hızlı Destek
        </a>
        <a href="tel:+905077567887" class="btn btn-outline-dark w-full" style="padding:10px 16px;font-size:0.84rem;">
          <i class="fas fa-phone-alt"></i> +90 507 756 78 87
        </a>
      </div>
    `;
    document.body.appendChild(overlay);
    document.body.appendChild(drawer);

    const closeDrawer = () => {
      drawer.classList.remove('open');
      overlay.classList.remove('open');
    };
    menuBtn.addEventListener('click', (e) => {
      e.preventDefault();
      drawer.classList.add('open');
      overlay.classList.add('open');
    });
    overlay.addEventListener('click', closeDrawer);
    document.getElementById('evDrawerClose')?.addEventListener('click', closeDrawer);
  }
});

// === EMRE WEB STUDIO Signature + Universal Social Auth (Google / Facebook / Apple) ===
document.addEventListener('DOMContentLoaded', () => {
  if (!document.getElementById('ev-emre-global-css')) {
    const st = document.createElement('style');
    st.id = 'ev-emre-global-css';
    st.textContent = `
      .ev-emre-wrap {
        display: flex; align-items: center; justify-content: center;
        margin: 12px auto 6px; width: 100%;
      }
      .ev-emre-pill {
        display: inline-flex; align-items: center; gap: 8px;
        padding: 6px 14px; border-radius: 8px; background: #111111; color: #FFFFFF !important;
        text-decoration: none !important; border: 1px solid #2A2A2A;
        transition: transform .18s, box-shadow .18s; white-space: nowrap;
      }
      .ev-emre-pill:hover { transform: translateY(-1px); box-shadow: 0 6px 16px rgba(17,17,17,.26); }
      .ev-emre-lbl { font-size: 10px; font-weight: 600; color: #A3A3A3; font-family: 'Inter', sans-serif; }
      .ev-emre-brand { font-size: 11px; font-weight: 800; letter-spacing: .14em; color: #FFFFFF; font-family: 'Inter', sans-serif; }
      .ev-social-stack { display: flex; flex-direction: column; gap: 9px; margin-bottom: 14px; }
      .ev-social-oauth {
        width: 100%; height: 44px; border-radius: 10px; border: 1.5px solid #e2d9cc;
        background: #FFFFFF; color: #1c1613; font-size: 13.5px; font-weight: 700;
        display: inline-flex; align-items: center; justify-content: center; gap: 10px;
        cursor: pointer; transition: all .18s; font-family: 'Inter', sans-serif;
      }
      .ev-social-oauth:hover { background: #faf7f2; border-color: #8b5e3c; }
      .ev-or-line {
        display: flex; align-items: center; gap: 12px; margin: 14px 0 16px;
        color: #8c7b6b; font-size: 12px; font-weight: 600;
      }
      .ev-or-line::before, .ev-or-line::after { content: ''; flex: 1; height: 1px; background: #e6ded2; }
      .ev-oauth-toast {
        position: fixed; bottom: 24px; left: 50%; transform: translateX(-50%); z-index: 99999;
        background: #1c1613; color: #f5d89a; border: 1px solid #c5a46d;
        padding: 10px 18px; border-radius: 999px; font-size: 12.5px; font-weight: 700;
        box-shadow: 0 12px 28px rgba(0,0,0,.28); text-align: center; max-width: 92vw;
      }
      .auth-container .social-auth-grid, .auth-container .auth-divider { display: none !important; }
    `;
    document.head.appendChild(st);
  }

  // 1. Inject Centered EMRE WEB STUDIO Footer Signature (WhatsApp: +90 531 460 25 97)
  if (!document.querySelector('.ev-emre-pill')) {
    const target = document.querySelector('.footer-bottom-copy') || document.querySelector('.footer-bottom .container') || document.querySelector('.footer-bottom');
    if (target) {
      const wrap = document.createElement('div');
      wrap.className = 'ev-emre-wrap';
      wrap.innerHTML = `
        <a class="ev-emre-pill" href="https://wa.me/905314602597?text=Merhaba%20Emre%20Web%20Studio%2C%20web%20tasar%C4%B1m%20ve%203D%20proje%20hakk%C4%B1nda%20bilgi%20almak%20istiyorum." target="_blank" rel="noopener">
          <span class="ev-emre-lbl">Tasarım &amp; 3D</span>
          <svg width="16" height="16" viewBox="0 0 28 28" fill="none" aria-hidden="true">
            <path d="M5 5.5h13.5M5 14h10.5M5 22.5h11M5 5.5v17" stroke="#FFFFFF" stroke-width="3.2" stroke-linecap="square"/>
            <path d="M16.8 14.5l7.4 3.2-3.1 1.3-1.3 3.1-3-7.6Z" fill="#FFFFFF"/>
          </svg>
          <span class="ev-emre-brand">EMRE WEB STUDIO</span>
        </a>
      `;
      target.appendChild(wrap);
    }
  }

  // 2. Inject Google / Facebook / Apple Social Auth Buttons on Login & Register Pages
  const authForm = document.getElementById('loginForm') || document.getElementById('registerForm');
  if (authForm && !document.getElementById('ev-social-oauth-box')) {
    const box = document.createElement('div');
    box.id = 'ev-social-oauth-box';
    box.innerHTML = `
      <div class="ev-social-stack">
        <button type="button" class="ev-social-oauth" data-provider="Google">
          <svg width="18" height="18" viewBox="0 0 24 24"><path fill="#4285F4" d="M23.5 12.3c0-.8-.1-1.6-.2-2.3H12v4.5h6.5c-.3 1.5-1.1 2.7-2.4 3.6v3h3.9c2.3-2.1 3.5-5.2 3.5-8.8Z"/><path fill="#34A853" d="M12 24c3.2 0 6-1.1 8-2.9l-3.9-3c-1.1.7-2.5 1.2-4.1 1.2-3.2 0-5.9-2.1-6.8-5H1.2v3.1C3.2 21.3 7.3 24 12 24Z"/><path fill="#FBBC05" d="M5.2 14.3c-.2-.7-.4-1.5-.4-2.3s.1-1.6.4-2.3V6.6H1.2C.4 8.2 0 10.1 0 12s.4 3.8 1.2 5.4l4-3.1Z"/><path fill="#EA4335" d="M12 4.8c1.8 0 3.4.6 4.6 1.8l3.5-3.5C18 1.1 15.2 0 12 0 7.3 0 3.2 2.7 1.2 6.6l4 3.1c.9-2.9 3.6-4.9 6.8-4.9Z"/></svg>
          Google ile Devam Et
        </button>
        <button type="button" class="ev-social-oauth" data-provider="Facebook">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="#1877F2"><path d="M24 12.1C24 5.4 18.6 0 12 0S0 5.4 0 12.1C0 18.1 4.4 23.1 10.1 24v-8.4H7.1v-3.5h3V9.4c0-3 1.8-4.7 4.5-4.7 1.3 0 2.7.2 2.7.2v3h-1.5c-1.5 0-2 .9-2 1.9v2.2h3.3l-.5 3.5h-2.8V24C19.6 23.1 24 18.1 24 12.1Z"/></svg>
          Facebook ile Devam Et
        </button>
        <button type="button" class="ev-social-oauth" data-provider="Apple">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="#111111"><path d="M17.1 12.6c0-2.1 1.7-3.1 1.8-3.2-1-1.4-2.5-1.6-3-1.7-1.3-.1-2.5.8-3.1.8-.7 0-1.7-.7-2.8-.7-1.4 0-2.8.8-3.5 2.1-1.5 2.6-.4 6.5 1.1 8.6.7 1 1.6 2.2 2.7 2.1 1.1 0 1.5-.7 2.8-.7 1.3 0 1.7.7 2.8.7 1.2 0 1.9-1 2.6-2.1.8-1.2 1.2-2.4 1.2-2.4-.1 0-2.6-1-2.6-3.5ZM14.9 6.3c.6-.7 1-1.7.9-2.7-.9 0-1.9.6-2.5 1.3-.5.6-1 1.6-.9 2.6 1 .1 2-.5 2.5-1.2Z"/></svg>
          Apple ile Devam Et
        </button>
      </div>
      <div class="ev-or-line">veya</div>
    `;
    authForm.parentNode.insertBefore(box, authForm);
    box.querySelectorAll('.ev-social-oauth').forEach(btn => {
      btn.addEventListener('click', () => {
        const prov = btn.getAttribute('data-provider');
        let t = document.getElementById('ev-oauth-toast');
        if (t) t.remove();
        t = document.createElement('div');
        t.id = 'ev-oauth-toast';
        t.className = 'ev-oauth-toast';
        t.textContent = `${prov} ile hızlı giriş OAuth bağlantısı tamamlandığında aktif olur — şimdilik E-posta ile devam edebilirsiniz.`;
        document.body.appendChild(t);
        setTimeout(() => { if (t) t.remove(); }, 3200);
      });
    });
  }
});

