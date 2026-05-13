// 1. Restaurant Data
const restaurantData = [
    { name: "Burger Lab", cat: "fast", img: "https://images.unsplash.com/photo-1571091718767-18b5b1457add?w=400", badge: "Trending" },
    { name: "Chinese Wok", cat: "chinese", img: "https://images.unsplash.com/photo-1525755662778-989d0524087e?w=400", badge: "Chef's Pick" },
    { name: "Kababjees", cat: "bbq", img: "https://images.unsplash.com/photo-1544025162-d76694265947?w=400", badge: "Popular" },
    { name: "Bundu Khan", cat: "desi", img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQVOzsCo07t_yh6siOccqHr5a4NmiVBGtUKa9IxcF4UaQ&s=10", badge: "Legendary" },
    { name: "Pizza Hut", cat: "fast", img: "https://images.unsplash.com/photo-1513104890138-7c749659a591?w=400", badge: "50% OFF" },
    { name: "Dumpling King", cat: "chinese", img: "https://images.unsplash.com/photo-1563245372-f21724e3856d?w=400", badge: "" },
    { name: "BBQ Tonight", cat: "bbq", img: "https://images.unsplash.com/photo-1599487488170-d11ec9c172f0?w=400", badge: "Hot" },
    { name: "Butt Karahi", cat: "desi", img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRui1985b3kuP7-OLq2ijgxwsGckhHnzCVMnSB1oH_gRQ&s=10", badge: "Premium" },
    { name: "Savour Foods", cat: "desi", img: "https://images.unsplash.com/photo-1589302168068-964664d93dc0?w=400", badge: "Best Seller" },
    { name: "Daily Deli", cat: "fast", img: "https://images.unsplash.com/photo-1550547660-d9450f859349?w=400", badge: "Trending" }
];

// 2. Menu Data[cite: 1]
const allMenus = {
    "Burger Lab": [
        { item: "Big Bang Burger", price: "850", desc: "Double patty with extra cheese" },
        { item: "Mighty Zinger Burger", price: "1050", desc: "Zinger covered with extra sauce and chicken " },
        { item: "Deal 1", price: "1699", desc: "1 Mighty Zinger, ! regular drink, 1 Regular Fries" },
        { item: "Animal Fries", price: "450", desc: "Loaded with sauces and onions" }
    ],
    "Kababjees": [
        { item: "Chicken Reshmi Kabab", price: "900", desc: "8 pieces of juicy kababs" },
        { item: "Mutton Karahi", price: "2400", desc: "Full karahi with butter" }
    ],
    "Chinese Wok": [
        { item: "Egg Fried Rice", price: "600", desc: "Classic wok-tossed rice" },
        { item: "Manchurian", price: "750", desc: "Spicy red gravy chicken" }
    ]
};

const fakeReviews = [
    { name: "Ali Ahmed", stars: "⭐⭐⭐⭐⭐", comment: "Best food in town! Delivery was super fast." },
    { name: "Sara Khan", stars: "⭐⭐⭐⭐", comment: "Tasty, but fries were a bit cold." },
    { name: "Osman Tariq", stars: "⭐⭐⭐⭐⭐", comment: "Value for money. Highly recommended!" },
    { name: "Zainab", stars: "⭐⭐⭐⭐⭐", comment: "Loved the packing and the taste." },
    { name: "Hamza", stars: "⭐⭐⭐", comment: "Average taste but good portion." }
];

// 3. Display Restaurants (Home Page Fix)[cite: 1]
function displayRestaurants(data = restaurantData) {
    const container = document.getElementById('restaurant-list');
    if(!container) return;
    
    container.innerHTML = data.map(res => `
        <div class="card ${res.cat}" onclick="location.href='restaurant.html?res=${res.name}'">
            ${res.badge ? `<span class="badge">${res.badge}</span>` : ''}
            <img src="${res.img}">
            <div class="card-info">
                <h3>${res.name}</h3>
                <p>⭐ 4.8 • 25-30 min</p>
                <button class="preview-btn">View Full Menu</button>
            </div>
        </div>
    `).join('');
}

// 4. Cart Logic[cite: 1]
let cart = []; 

function addToCart(name, price) {
    cart.push({ name: name, price: parseInt(price) });
    renderCart();
    
    const toast = document.getElementById("toast");
    if(toast) {
        toast.classList.add("show");
        setTimeout(() => { toast.classList.remove("show"); }, 3000);
    }
}

function renderCart() {
    const list = document.getElementById('cart-items-list');
    const totalEl = document.getElementById('sidebar-total');
    if(!list || !totalEl) return;
    
    if (cart.length === 0) {
        list.innerHTML = '<p id="empty-cart-msg" style="text-align: center; color: #777; margin: 20px 0;">Empty Cart 🛍️</p>';
        totalEl.innerText = 'Rs. 0';
        return;
    }

    list.innerHTML = cart.map(item => `
        <div style="display: flex; justify-content: space-between; margin-bottom: 10px; font-size: 14px;">
            <span>${item.name}</span>
            <span style="color: var(--primary); font-weight: bold;">Rs. ${item.price}</span>
        </div>
    `).join('');

    const total = cart.reduce((sum, item) => sum + item.price, 0);
    totalEl.innerText = 'Rs. ' + total;
}

// 5. Menu Page Loader[cite: 1]
function loadMenuPage() {
    const params = new URLSearchParams(window.location.search);
    const resName = params.get('res') || "Our Restaurant";
    const nameEl = document.getElementById('resName');
    if(nameEl) nameEl.innerText = resName.toUpperCase();

    const menuData = allMenus[resName] || [
        { item: "Standard Combo", price: "750", desc: "Our signature deal" },
        { item: "Soft Drink", price: "150", desc: "Chilled 300ml" }
    ];

    const menuContainer = document.getElementById('menuItems');
    if(menuContainer) {
        menuContainer.innerHTML = menuData.map(food => `
            <div class="menu-item-box">
                <div class="menu-info">
                    <h3 style="margin:0; color:#ffcc00;">${food.item}</h3>
                    <p style="font-size:12px; color:#888; margin:5px 0;">${food.desc}</p>
                    <span style="font-weight:bold;">PKR ${food.price}</span>
                </div>
                <button class="add-to-cart-btn" onclick="addToCart('${food.item}', '${food.price}')">Add +</button>
            </div>
        `).join('');
    }
}

// 6. Utility Functions (Filters, Timer, Auth)[cite: 1]
function applyFilters() {
    const checkboxes = document.querySelectorAll('.filter-check:checked');
    const selectedCats = Array.from(checkboxes).map(cb => cb.value);
    if (selectedCats.length === 0) {
        displayRestaurants(restaurantData);
    } else {
        const filtered = restaurantData.filter(res => selectedCats.includes(res.cat));
        displayRestaurants(filtered);
    }
}

function startTimer() {
    let t = 600;
    setInterval(() => {
        let m = Math.floor(t/60), s = t%60;
        const el = document.getElementById('timer');
        if(el) el.innerText = `${m}:${s < 10 ? '0' : ''}${s}`;
        if(t > 0) t--;
    }, 1000);
}

// Page initialization[cite: 1]
window.addEventListener('load', () => {
    displayRestaurants();
    startTimer();
    
    // Auth Check
    const savedUser = localStorage.getItem('username');
    const userDisplay = document.getElementById('userDisplayName');
    if (savedUser && userDisplay) {
        userDisplay.innerText = "Hi, " + savedUser;
        userDisplay.style.display = 'inline-block';
        const loginBtn = document.querySelector('.login-btn-outline');
        const signupBtn = document.querySelector('.signup-btn-solid');
        if(loginBtn) loginBtn.style.display = 'none';
        if(signupBtn) signupBtn.style.display = 'none';
        const logoutBtn = document.getElementById('logoutBtn');
        if(logoutBtn) logoutBtn.style.display = 'inline-block';
    }
});

// Checkout Logic[cite: 1]
function openCheckout() {
    if(cart.length === 0) { alert("Cart is empty!"); return; }
    const modal = document.getElementById('checkoutModal');
    if(modal) modal.style.display = 'block';
    const total = document.getElementById('sidebar-total').innerText;
    const summary = document.getElementById('order-summary');
    if(summary) summary.innerHTML = `<p>Your Order Total: <b>${total}</b></p>`;
}

function closeCheckout() {
    const modal = document.getElementById('checkoutModal');
    if(modal) modal.style.display = 'none';
}

function confirmFinalOrder() {
    const addr = document.getElementById('userAddress');
    if(addr && !addr.value) { alert("Address required!"); return; }
    window.location.href = 'order.html';
}

function toggleReviews() {
    const section = document.getElementById('reviewSection');
    if(section) section.style.display = section.style.display === 'none' ? 'block' : 'none';
}
// --- LOGOUT FIX FOR INDEX.HTML ---
window.handleLogout = function() {
    // 1. Storage se username khatam karna
    localStorage.removeItem('username');
    
    // 2. User ko feedback dena
    alert("Logging out... Wapis zaroor ana! 👋");
    
    // 3. Page reload karna taake Login/Signup buttons wapis aa jayen
    window.location.reload();
};

// Theme toggle ko bhi attach kar dete hain safety ke liye
window.toggleTheme = function() {
    const body = document.body;
    if (body.classList.contains('dark-theme')) {
        body.classList.replace('dark-theme', 'light-theme');
        localStorage.setItem('theme', 'light');
    } else {
        body.classList.replace('light-theme', 'dark-theme');
        localStorage.setItem('theme', 'dark');
    }
};

// Reviews render karne ka main function
function renderReviews() {
    const reviewsList = document.getElementById('reviewsList');
    if (!reviewsList) return;

    // Agar pehle se reviews load hain to dubara load na karein
    if (reviewsList.innerHTML !== "") return;

    // fakeReviews array se cards banana
    reviewsList.innerHTML = fakeReviews.map(rev => `
        <div class="review-card">
            <div style="color: #ffcc00; margin-bottom: 5px;">${rev.stars}</div>
            <h4 style="margin: 5px 0; color: #fff;">${rev.name}</h4>
            <p style="font-size: 14px; color: #ccc; font-style: italic;">"${rev.comment}"</p>
        </div>
    `).join('');
}

// Button click handle karne wala function
function toggleReviews() {
    const section = document.getElementById('reviewSection');
    if (!section) return;

    if (section.style.display === 'none' || section.style.display === '') {
        renderReviews(); // Pehle data fill karo
        section.style.display = 'block'; // Phir dikhao
        section.scrollIntoView({ behavior: 'smooth' }); // Smooth scrolling
    } else {
        section.style.display = 'none';
    }
}