const MENU = [
  {id:1,name:'Espresso',cat:'coffee',price:160,desc:'A concentrated shot of pure coffee intensity. Short, bold, unapologetic.',emoji:'☕',veg:true},
  {id:2,name:'Cappuccino',cat:'coffee',price:220,desc:'Equal parts espresso, steamed milk, and milk foam. A timeless trilogy.',emoji:'☕',veg:true},
  {id:3,name:'Latte',cat:'coffee',price:240,desc:'Smooth espresso meets silky steamed milk in this quiet afternoon staple.',emoji:'🥛',veg:true},
  {id:4,name:'Americano',cat:'coffee',price:180,desc:'Espresso diluted with hot water. Clean, contemplative, straightforward.',emoji:'☕',veg:true},
  {id:7,name:'Cold Brew',cat:'cold',price:260,desc:'12-hour cold-steeped coffee. Smooth, low-acid, refreshing.',emoji:'🧊',veg:true},
  {id:10,name:'Matcha Latte',cat:'cold',price:300,desc:'Ceremonial matcha whisked with oat milk. Earthy, creamy, serene.',emoji:'🍵',veg:true},
  {id:11,name:'Butter Croissant',cat:'bakery',price:120,desc:'Flaky, laminated pastry with 72 layers of pure buttery joy.',emoji:'🥐',veg:true},
  {id:13,name:'New York Cheesecake',cat:'bakery',price:200,desc:'Dense, creamy, sitting on a buttery graham cracker crust.',emoji:'🍰',veg:true},
  {id:15,name:'Cherry Blossom Latte',cat:'specials',price:420,desc:'Rose-infused milk, sakura syrup, and floral foam. A spring ritual.',emoji:'🌸',veg:true}
];

let cart = JSON.parse(localStorage.getItem('bh_cart_new') || '[]');
let theme = localStorage.getItem('bh_theme') || 'light';

function initApp() {
    // Inject Nav
    const navHTML = `
    <a href="index.html" class="nav-logo">BrewHaven</a>
    <ul class="nav-links">
        <li><a href="index.html">Home</a></li>
        <li><a href="menu.html">Menu</a></li>
        <li><a href="about.html">Our Story</a></li>
        <li><a href="reviews.html">Reviews</a></li>
        <li><a href="book.html">Book A Table</a></li>
        <li><a href="contact.html">Contact Us</a></li>
    </ul>
    <div class="nav-actions">
        <a href="cart.html" class="nav-icon-btn" title="Cart" style="text-decoration:none;">🛒<span class="cart-badge" id="cartBadge">${cart.length}</span></a>
        <button class="nav-icon-btn" onclick="toggleTheme()" title="Toggle Theme">🌓</button>
        <button class="nav-icon-btn mobile-menu-btn" onclick="toggleMobileMenu()" title="Menu">☰</button>
    </div>`;
    
    const nav = document.createElement('nav');
    nav.id = 'mainNav';
    nav.innerHTML = navHTML;
    document.body.prepend(nav);

    // Inject Footer
    const footerHTML = `
    <div class="footer-logo">BrewHaven</div>
    <p style="opacity:0.7;">Where every cup tells a story.</p>
    <div class="footer-links">
        <a href="index.html">Home</a>
        <a href="menu.html">Menu</a>
        <a href="about.html">Story</a>
        <a href="cart.html">Cart</a>
    </div>
    <p style="opacity:0.5; font-size:0.8rem; margin-top:20px;">© 2024 BrewHaven. All rights reserved.</p>`;
    
    const footer = document.createElement('footer');
    footer.innerHTML = footerHTML;
    document.body.append(footer);

    // Apply Theme
    if(theme === 'dark') document.body.classList.add('dark-roast');

    // Scroll Nav Effect
    window.addEventListener('scroll', () => {
        if(window.scrollY > 50) nav.classList.add('scrolled');
        else nav.classList.remove('scrolled');
    });

    updateCartBadge();

    // Splash Screen Logic
    if(!sessionStorage.getItem('bh_splash_shown')) {
        const splashHTML = `
            <div class="coffee-spill-container">
                <div class="coffee-splash-main"></div>
                <div class="coffee-cup">☕</div>
            </div>
            <div class="splash-logo-text">BrewHaven</div>
        `;
        const splash = document.createElement('div');
        splash.className = 'splash-bg';
        splash.innerHTML = splashHTML;
        document.body.appendChild(splash);

        setTimeout(() => {
            splash.classList.add('hide');
            setTimeout(() => splash.remove(), 800);
            sessionStorage.setItem('bh_splash_shown', 'true');
        }, 2500);
    }
}

function toggleTheme() {
    theme = theme === 'light' ? 'dark' : 'light';
    localStorage.setItem('bh_theme', theme);
    document.body.classList.toggle('dark-roast', theme === 'dark');
}

function toggleMobileMenu() {
    const navLinks = document.querySelector('.nav-links');
    if (navLinks) {
        navLinks.classList.toggle('active');
    }
}

function updateCartBadge() {
    const badge = document.getElementById('cartBadge');
    if(badge) badge.textContent = cart.length;
}

function addToCart(id) {
    const item = MENU.find(i => i.id === id);
    if(item) {
        cart.push({...item, qty: 1});
        localStorage.setItem('bh_cart_new', JSON.stringify(cart));
        updateCartBadge();
        showToast('Added ' + item.name + ' to cart! ☕');
    }
}

function clearCart() {
    cart = [];
    localStorage.removeItem('bh_cart_new');
    updateCartBadge();
    showToast('Cart cleared!');
    if(window.location.pathname.includes('cart.html')) renderCart();
}

let toastT;
function showToast(msg) {
    let t = document.getElementById('toast');
    if(!t) {
        t = document.createElement('div');
        t.id = 'toast';
        t.className = 'toast';
        document.body.appendChild(t);
    }
    t.textContent = msg;
    t.classList.add('show');
    clearTimeout(toastT);
    toastT = setTimeout(() => t.classList.remove('show'), 3000);
}

document.addEventListener('DOMContentLoaded', initApp);
