const menuToggle = document.getElementById('mobile-menu');
const navLinks = document.querySelector('.nav-links');
const body = document.body;

menuToggle.addEventListener('click', () => {
    navLinks.classList.toggle('active');
    body.classList.toggle('no-scroll');
    
    const icon = menuToggle.querySelector('i');
    if (navLinks.classList.contains('active')) {
        icon.classList.replace('fa-bars', 'fa-times');
    } else {
        icon.classList.replace('fa-times', 'fa-bars');
    }
});
const products = [
    {
        id: 1,
        title: 'Volumizing Shampoo',
        desc: 'A volumizing formula with Polyquaternium-67 that separates the hair shafts to add body. Ideal for fine or flat hair.',
        price: 52.99,
        img: 'VolumizingShampoo.png',
        reviews: [
            { user: "Sarah", rating: 5, comment: "Best for my hair!" },
            { user: "Ali", rating: 4, comment: "Smells amazing." }
        ]
    },
    {
        id: 2,
        title: 'Parsley Seed Oil',
        desc: 'Specialized in makeup removal, rich in fatty acids and soothing to the skin. Deeply cleanses while maintaining hydration.',
        price: 45.00,
        img: 'ParsleySeedOil.png',
        reviews: [{ user: "Zain", rating: 5, comment: "Extremely gentle and effective." }]
    },
    {
        id: 3,
        title: 'Body Cleanser',
        desc: 'A gentle, slightly foaming shower gel enriched with a blend of refreshing plant extracts to revitalize your skin.',
        price: 30.00,
        img: 'bodycleanser.png',
        reviews: []
    },
    {
        id: 4,
        title: 'Facial Exfoliant',
        desc: 'A dry blend of ground Tea Tree leaves, crushed nut shells, and purified clay that buffs and calms skin texture.',
        price: 52.99,
        img: 'skinn.png',
        reviews: [{ user: "Hina", rating: 5, comment: "Visible results in just a week!" }]
    }
];

// 2. Global State
let cart = [];

// 3. Initialize Website
document.addEventListener('DOMContentLoaded', () => {
    renderProducts();
    updateCartUI();
    
    // Navbar Cart Click Event
    const cartBtn = document.getElementById('cart-btn');
    if (cartBtn) {
        cartBtn.addEventListener('click', (e) => {
            e.preventDefault();
            toggleCart();
        });
    }
});

// 4. Render Products to Grid
function renderProducts() {
    const container = document.getElementById('product-grid-container');
    if (!container) return;

    container.innerHTML = products.map(product => `
        <div class="product-card" onclick="openProductPanel(${product.id})">
            <div class="prod-img-box">
                <div class="prod-bg-circle"></div>
                <img src="${product.img}" alt="${product.title}" onerror="this.src='https://via.placeholder.com/200x300?text=Product'">
            </div>
            <h3 class="prod-title">${product.title}</h3>
            <p class="prod-desc">${product.desc.substring(0, 75)}...</p>
            <span class="buy-link">View Details | $${product.price.toFixed(2)}</span>
        </div>
    `).join('');
}

// 5. Detail Panel Logic
function openProductPanel(id) {
    const product = products.find(p => p.id === id);
    const panel = document.getElementById('product-panel');
    const content = document.getElementById('panel-content');
    const overlay = document.getElementById('overlay');

    content.innerHTML = `
        <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 40px;">
            <p style="font-size: 11px; letter-spacing: 2px; text-transform: uppercase; font-weight:600;">Product Detail</p>
            <button onclick="closePanel()" style="background:none; border:none; font-size: 30px; cursor:pointer;">&times;</button>
        </div>

        <div class="panel-img-wrapper">
            <img src="${product.img}" class="panel-img" alt="${product.title}" onerror="this.src='https://via.placeholder.com/200x300?text=Image'">
        </div>

        <h1 style="font-family: 'Playfair Display', serif; font-size: 32px; margin-bottom: 10px;">${product.title}</h1>
        <p style="font-size: 18px; margin-bottom: 25px; font-weight:500;">$${product.price.toFixed(2)}</p>
        
        <div style="border-top: 1px solid #eee; padding-top: 25px;">
            <p style="color: #555; font-size: 15px; line-height: 1.8;">${product.desc}</p>
        </div>

        <button class="btn-cart-add" onclick="addToBag(${product.id})">Add to Shopping Bag</button>

        <div style="margin-top: 50px;">
            <h4 style="font-family: 'Playfair Display', serif; border-bottom: 1px solid #eee; padding-bottom: 10px; margin-bottom: 20px;">Reviews</h4>
            ${product.reviews.length > 0 ? product.reviews.map(r => `
                <div style="margin-bottom: 25px;">
                    <div style="display:flex; justify-content: space-between; align-items:center;">
                        <span style="font-weight: 600; font-size: 13px;">${r.user}</span>
                        <span style="color:#D4AF37; font-size: 10px;">★★★★★</span>
                    </div>
                    <p style="font-size: 13px; color: #777; margin-top: 5px; font-style: italic;">"${r.comment}"</p>
                </div>
            `).join('') : '<p style="color:#999; font-size: 14px;">No reviews yet for this item.</p>'}
        </div>
    `;

    document.getElementById('cart-panel').classList.remove('open');
    panel.classList.add('open');
    overlay.classList.add('visible');
    document.body.style.overflow = 'hidden';
}

// 6. Cart Management
function addToBag(productId) {
    const product = products.find(p => p.id === productId);
    const existingItem = cart.find(item => item.id === productId);

    if (existingItem) {
        existingItem.quantity += 1;
    } else {
        cart.push({ ...product, quantity: 1 });
    }

    updateCartUI();
    
    // Logic: Details panel band karo aur Cart panel kholo
    closePanel();
    setTimeout(() => {
        toggleCart();
    }, 300);
}

function removeFromCart(index) {
    cart.splice(index, 1);
    updateCartUI();
}

function updateCartUI() {
    const cartItemsList = document.getElementById('cart-items-container');
    const cartCount = document.getElementById('cart-count');
    const totalPriceDisplay = document.getElementById('cart-total-price');
    
    let totalItemsCount = cart.reduce((sum, item) => sum + item.quantity, 0);
    if (cartCount) cartCount.innerText = totalItemsCount;

    if (cart.length === 0) {
        cartItemsList.innerHTML = `
            <div style="padding: 60px 40px; text-align: center;">
                <p style="color: #999; font-size: 14px; margin-bottom: 25px;">Your shopping bag is empty.</p>
                <button onclick="continueShopping()" style="background:#1a1a1a; color:#fff; border:none; padding:15px 30px; cursor:pointer; font-family:'Poppins'; font-size:11px; letter-spacing:2px; text-transform:uppercase; font-weight:600;">Continue Shopping</button>
            </div>
        `;
        if (totalPriceDisplay) totalPriceDisplay.innerText = "$0.00";
        return;
    }

    let grandTotal = 0;
    cartItemsList.innerHTML = cart.map((item, index) => {
        grandTotal += item.price * item.quantity;
        return `
            <div class="cart-item">
                <img src="${item.img}" alt="${item.title}">
                <div class="cart-item-info">
                    <div style="display:flex; justify-content:space-between; align-items:flex-start;">
                        <h4 style="margin:0; font-size:14px;">${item.title}</h4>
                        <span style="font-size:13px; font-weight:600;">$${(item.price * item.quantity).toFixed(2)}</span>
                    </div>
                    <p style="color:#888; font-size:12px; margin:5px 0;">Quantity: ${item.quantity}</p>
                    <button onclick="removeFromCart(${index})" style="background:none; border:none; color:#ba0961; font-size:11px; cursor:pointer; padding:0; text-decoration:underline;">Remove</button>
                </div>
            </div>
        `;
    }).join('');

    if (totalPriceDisplay) totalPriceDisplay.innerText = `$${grandTotal.toFixed(2)}`;
}

// 7. Navigation & Interaction Functions
function toggleCart() {
    const cartPanel = document.getElementById('cart-panel');
    const overlay = document.getElementById('overlay');
    
    document.getElementById('product-panel').classList.remove('open');
    cartPanel.classList.toggle('open');
    overlay.classList.toggle('visible');
    
    document.body.style.overflow = cartPanel.classList.contains('open') ? 'hidden' : 'auto';
}

function closePanel() {
    document.getElementById('product-panel').classList.remove('open');
    document.getElementById('cart-panel').classList.remove('open');
    document.getElementById('overlay').classList.remove('visible');
    document.body.style.overflow = 'auto';
}

function continueShopping() {
    // 1. Pehle panel band karein
    closePanel();
    
    // 2. Smoothly scroll karke products par le jayein
    const section = document.querySelector('.products-section');
    if (section) {
        section.scrollIntoView({ behavior: 'smooth' });
    }
}