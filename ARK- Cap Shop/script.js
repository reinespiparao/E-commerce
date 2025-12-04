// Product Data - 16 Products without colors
const products = [
    {
        id: 1,
        name: "Baseball Cap",
        price: 1200,
        category: "Baseball Cap",
        image: "assets/Baseball Cap.png",
        featured: true,
        description: "A quality baseball cap with adjustable strap"
    },
    {
        id: 2,
        name: "Bucket Hat",
        price: 1200,
        category: "Bucket Hat",
        image: "assets/Bucket Hat.png",
        featured: true,
        description: "A bucket hat with wide brim"
    },
    {
        id: 3,
        name: "Classic Cap",
        price: 1000,
        category: "Classic Cap",
        image: "assets/Classic Cap.png",
        featured: true,
        description: "A classic fitted cap"
    },
    {
        id: 4,
        name: "Classic Cap DB",
        price: 1000,
        category: "Classic Cap",
        image: "assets/CCDB.jpg",
        featured: false,
        description: "A classic fitted cap"
    },
    {
        id: 5,
        name: "Baseball Cap WG",
        price: 1200,
        category: "Baseball Cap",
        image: "assets/BCWG.jpg",
        featured: false,
        description: "A quality baseball cap with adjustable strap"
    },
    {
        id: 6,
        name: "Bucket Hat B",
        price: 1200,
        category: "Bucket Hat",
        image: "assets/BHB.png",
        featured: false,
        description: "A bucket hat for casual style"
    },
    {
        id: 7,
        name: "Baseball Cap M",
        price: 1200,
        category: "Baseball Cap",
        image: "assets/BCM.jpg",
        featured: false,
        description: "A quality baseball cap with adjustable strap"
    },
    {
        id: 8,
        name: "Bucket Hat G",
        price: 1200,
        category: "Bucket Hat",
        image: "assets/BHG.png",
        featured: false,
        description: "A bucket hat for casual style"
    },
    {
        id: 9,
        name: "Classic Cap KW",
        price: 1000,
        category: "Classic Cap",
        image: "assets/CCKW.jpg",
        featured: false,
        description: "A classic fitted cap"
    },
    {
        id: 10,
        name: "Baseball Cap BW",
        price: 1200,
        category: "Baseball Cap",
        image: "assets/BCBW.png",
        featured: false,
        description: "A quality baseball cap with adjustable strap"
    },
    {
        id: 11,
        name: "Bucket Hat K",
        price: 1200,
        category: "Bucket Hat",
        image: "assets/BHK.png",
        featured: false,
        description: "A bucket hat for casual style"
    },
    {
        id: 12,
        name: "Classic Cap B",
        price: 1000,
        category: "Classic Cap",
        image: "assets/CCB.jpg",
        featured: false,
        description: "A classic fitted cap"
    },
    {
        id: 13,
        name: "Baseball Cap GW",
        price: 1200,
        category: "Baseball Cap",
        image: "assets/BCGW.jpg",
        featured: false,
        description: "A quality baseball cap with adjustable strap"
    },
    {
        id: 14,
        name: "Bucket Hat W",
        price: 1200,
        category: "Bucket Hat",
        image: "assets/BKW.png",
        featured: false,
        description: "A bucket hat for casual style"
    },
    {
        id: 15,
        name: "Baseball Cap WB",
        price: 1200,
        category: "Baseball Cap",
        image: "assets/BCWB.jpg",
        featured: false,
        description: "A quality baseball cap with adjustable strap"
    },
    {
        id: 16,
        name: "Classic Cap PW",
        price: 1000,
        category: "Classic Cap",
        image: "assets/CCPW.jpg",
        featured: false,
        description: "A classic fitted cap"
    }
];

// Shopping Cart
let cart = JSON.parse(localStorage.getItem('cart')) || [];
let user = JSON.parse(localStorage.getItem('user')) || null;

// DOM Elements
const pages = document.querySelectorAll('.page');
const navLinks = document.querySelectorAll('nav a');
const cartIcon = document.getElementById('cart-icon');
const cartCount = document.getElementById('cart-count');
const cartSidebar = document.getElementById('cart-sidebar');
const closeCart = document.getElementById('close-cart');
const cartItems = document.querySelector('.cart-items');
const cartTotal = document.getElementById('cart-total');
const checkoutBtn = document.getElementById('checkout-btn');
const loginLink = document.getElementById('login-link');
const registerLink = document.getElementById('register-link');
const backToLogin = document.getElementById('back-to-login');
const loginForm = document.getElementById('login-form');
const registerForm = document.getElementById('register-form');
const loginPage = document.querySelector('.login-form');
const registerPage = document.querySelector('.register-form');
const contactForm = document.getElementById('contact-form');
const featuredGrid = document.querySelector('.featured-products .products-grid');
const shopGrid = document.querySelector('#shop .products-grid');
const productsGrid = document.querySelector('#products .products-grid');
const ctaButton = document.querySelector('.cta-button');

// Create hamburger menu
function createHamburgerMenu() {
    const hamburger = document.createElement('div');
    hamburger.className = 'hamburger';
    hamburger.innerHTML = `
        <span></span>
        <span></span>
        <span></span>
    `;
    
    const headerContainer = document.querySelector('header .container');
    headerContainer.appendChild(hamburger);
    
    const nav = document.querySelector('nav ul');
    
    hamburger.addEventListener('click', () => {
        hamburger.classList.toggle('active');
        nav.classList.toggle('active');
    });
    
    // Close menu when clicking outside on mobile
    document.addEventListener('click', (e) => {
        if (window.innerWidth <= 768 && 
            !hamburger.contains(e.target) && 
            !nav.contains(e.target) &&
            nav.classList.contains('active')) {
            hamburger.classList.remove('active');
            nav.classList.remove('active');
        }
    });
}

// Initialize pages
function initPages() {
    // Show home page by default
    showPage('home');
    
    // Add click event to navigation links
    navLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            const page = link.dataset.page;
            
            // Check if login is required
            if (page === 'login') {
                showPage(page);
            } else {
                showPage(page);
            }
            
            // Update active state
            navLinks.forEach(navLink => navLink.classList.remove('active'));
            link.classList.add('active');
            
            // Close mobile menu
            closeMobileMenu();
        });
    });
    
    // CTA button navigation
    if (ctaButton) {
        ctaButton.addEventListener('click', (e) => {
            e.preventDefault();
            const page = ctaButton.dataset.page;
            showPage(page);
            
            // Update active state
            navLinks.forEach(navLink => navLink.classList.remove('active'));
            document.querySelector(`nav a[data-page="${page}"]`).classList.add('active');
        });
    }
}

// Show specific page
function showPage(pageName) {
    pages.forEach(page => {
        page.classList.remove('active');
        if (page.id === pageName) {
            page.classList.add('active');
            
            // Load specific content
            switch(pageName) {
                case 'shop':
                    loadShopProducts();
                    break;
                case 'products':
                    loadAllProducts();
                    break;
            }
        }
    });
    
    // Scroll to top
    window.scrollTo({ top: 0, behavior: 'smooth' });
}

// Create product card without color options
function createProductCard(product) {
    const card = document.createElement('div');
    card.className = 'product-card';
    card.setAttribute('data-scroll', '');
    card.innerHTML = `
        <div class="product-tag">${product.category}</div>
        <div class="product-image">
            <img src="${product.image}" alt="${product.name}" 
                 onerror="this.src='https://via.placeholder.com/400x400/cccccc/666666?text=${encodeURIComponent(product.name)}'">
        </div>
        <div class="product-info">
            <h3>${product.name}</h3>
            <div class="product-category">${product.category}</div>
            <span class="price">₱${product.price.toLocaleString()}.00</span>
            <p style="color: #666; font-size: 0.9rem; margin: 1rem 0;">${product.description}</p>
            <button class="add-to-cart" 
                    data-id="${product.id}" 
                    data-name="${product.name}" 
                    data-price="${product.price}"
                    data-category="${product.category}">
                Add to Cart
            </button>
        </div>
    `;
    
    // Add to cart functionality
    const addButton = card.querySelector('.add-to-cart');
    addButton.addEventListener('click', addToCart);
    
    return card;
}

// Load featured products
function loadFeaturedProducts() {
    if (!featuredGrid) return;
    
    featuredGrid.innerHTML = '';
    const featured = products.filter(p => p.featured);
    
    featured.forEach(product => {
        const productCard = createProductCard(product);
        featuredGrid.appendChild(productCard);
    });
    
    initScrollAnimation();
}

// Load all products for products page
function loadAllProducts() {
    if (!productsGrid) return;
    
    // Create category filter
    const categories = [...new Set(products.map(p => p.category))];
    const filterHtml = `
        <div class="category-filter">
            <button class="filter-btn active" data-category="all">All Products</button>
            ${categories.map(cat => `
                <button class="filter-btn" data-category="${cat}">${cat}</button>
            `).join('')}
        </div>
    `;
    
    const container = document.querySelector('#products .container');
    if (!container.querySelector('.category-filter')) {
        container.insertAdjacentHTML('afterbegin', filterHtml);
        
        // Add filter event listeners
        document.querySelectorAll('.filter-btn').forEach(btn => {
            btn.addEventListener('click', (e) => {
                const category = e.target.dataset.category;
                
                // Update active button
                document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
                e.target.classList.add('active');
                
                // Filter products
                filterProducts(category, productsGrid);
            });
        });
    }
    
    // Load all products
    productsGrid.innerHTML = '';
    products.forEach(product => {
        const productCard = createProductCard(product);
        productsGrid.appendChild(productCard);
    });
    
    initScrollAnimation();
}

// Load shop products
function loadShopProducts() {
    if (!shopGrid) return;
    
    // Create category filter for shop
    const categories = [...new Set(products.map(p => p.category))];
    const filterHtml = `
        <div class="category-filter">
            <button class="filter-btn active" data-category="all">All Products</button>
            ${categories.map(cat => `
                <button class="filter-btn" data-category="${cat}">${cat}</button>
            `).join('')}
        </div>
    `;
    
    const container = document.querySelector('#shop .container');
    if (!container.querySelector('.category-filter')) {
        const title = container.querySelector('h2');
        title.insertAdjacentHTML('afterend', filterHtml);
        
        // Add filter event listeners
        document.querySelectorAll('.filter-btn').forEach(btn => {
            btn.addEventListener('click', (e) => {
                const category = e.target.dataset.category;
                
                // Update active button
                document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
                e.target.classList.add('active');
                
                // Filter products
                filterProducts(category, shopGrid);
            });
        });
    }
    
    // Load all products
    shopGrid.innerHTML = '';
    products.forEach(product => {
        const productCard = createProductCard(product);
        shopGrid.appendChild(productCard);
    });
    
    initScrollAnimation();
}

// Filter products by category
function filterProducts(category, gridElement) {
    const filtered = category === 'all' 
        ? products 
        : products.filter(p => p.category === category);
    
    gridElement.innerHTML = '';
    filtered.forEach(product => {
        const productCard = createProductCard(product);
        gridElement.appendChild(productCard);
    });
    
    initScrollAnimation();
}

// Shopping Cart Functions
function addToCart(e) {
    const button = e.target;
    const id = parseInt(button.dataset.id);
    const name = button.dataset.name;
    const price = parseInt(button.dataset.price);
    const category = button.dataset.category;
    
    // Find product in cart
    const existingItem = cart.find(item => item.id === id);
    
    if (existingItem) {
        existingItem.quantity += 1;
    } else {
        cart.push({
            id,
            name,
            price,
            category,
            quantity: 1,
            image: products.find(p => p.id === id)?.image || 'https://via.placeholder.com/400x400'
        });
    }
    
    // Update cart in localStorage
    localStorage.setItem('cart', JSON.stringify(cart));
    
    // Update UI
    updateCartCount();
    renderCartItems();
    
    // Show success message
    showNotification(`${name} added to cart!`);
    
    // Open cart on mobile
    if (window.innerWidth <= 768) {
        openCart();
    }
}

function removeFromCart(id) {
    cart = cart.filter(item => item.id !== id);
    localStorage.setItem('cart', JSON.stringify(cart));
    updateCartCount();
    renderCartItems();
}

function updateQuantity(id, change) {
    const item = cart.find(item => item.id === id);
    if (item) {
        item.quantity += change;
        if (item.quantity <= 0) {
            removeFromCart(id);
        } else {
            localStorage.setItem('cart', JSON.stringify(cart));
            updateCartCount();
            renderCartItems();
        }
    }
}

function updateCartCount() {
    const count = cart.reduce((total, item) => total + item.quantity, 0);
    cartCount.textContent = count;
}

function renderCartItems() {
    cartItems.innerHTML = '';
    
    if (cart.length === 0) {
        cartItems.innerHTML = `
            <div style="text-align: center; padding: 3rem 1rem; color: #666;">
                <p style="font-size: 1.1rem; margin-bottom: 1rem;">Your cart is empty</p>
                <p style="font-size: 0.9rem; opacity: 0.7;">Add some products to get started!</p>
            </div>
        `;
        return;
    }
    
    let total = 0;
    
    cart.forEach(item => {
        const itemTotal = item.price * item.quantity;
        total += itemTotal;
        
        const cartItem = document.createElement('div');
        cartItem.className = 'cart-item';
        cartItem.innerHTML = `
            <img src="${item.image}" alt="${item.name}" class="cart-item-image" 
                 onerror="this.src='https://via.placeholder.com/80x80/cccccc/666666?text=${encodeURIComponent(item.name)}'">
            <div class="cart-item-details">
                <div class="cart-item-title">${item.name}</div>
                <div class="cart-item-category">${item.category}</div>
                <div class="cart-item-price">₱${item.price.toLocaleString()}.00</div>
                <div class="cart-item-controls">
                    <div class="cart-item-quantity">
                        <button class="quantity-btn minus" data-id="${item.id}">-</button>
                        <span style="font-weight: 600;">${item.quantity}</span>
                        <button class="quantity-btn plus" data-id="${item.id}">+</button>
                    </div>
                    <button class="remove-item" data-id="${item.id}">Remove</button>
                </div>
            </div>
        `;
        
        cartItems.appendChild(cartItem);
    });
    
    cartTotal.textContent = `₱${total.toLocaleString()}.00`;
    
    // Add event listeners
    document.querySelectorAll('.quantity-btn').forEach(button => {
        button.addEventListener('click', (e) => {
            const id = parseInt(e.target.dataset.id);
            const isPlus = e.target.classList.contains('plus');
            updateQuantity(id, isPlus ? 1 : -1);
        });
    });
    
    document.querySelectorAll('.remove-item').forEach(button => {
        button.addEventListener('click', (e) => {
            const id = parseInt(e.target.dataset.id);
            removeFromCart(id);
        });
    });
}

function openCart() {
    cartSidebar.classList.add('active');
    document.body.style.overflow = 'hidden';
}

function closeCartSidebar() {
    cartSidebar.classList.remove('active');
    document.body.style.overflow = 'auto';
}

// Form Handlers
function initForms() {
    // Login/Register toggle
    if (registerLink) {
        registerLink.addEventListener('click', (e) => {
            e.preventDefault();
            loginPage.classList.add('hidden');
            registerPage.classList.remove('hidden');
        });
    }
    
    if (backToLogin) {
        backToLogin.addEventListener('click', (e) => {
            e.preventDefault();
            registerPage.classList.add('hidden');
            loginPage.classList.remove('hidden');
        });
    }
    
    // Login form
    if (loginForm) {
        loginForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const email = document.getElementById('login-email').value;
            const password = document.getElementById('login-password').value;
            
            // Simple validation
            if (!email || !password) {
                showNotification('Please fill in all fields', 'error');
                return;
            }
            
            // Email validation
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (!emailRegex.test(email)) {
                showNotification('Please enter a valid email address', 'error');
                return;
            }
            
            // Mock login - in real app, this would be an API call
            user = {
                email,
                name: email.split('@')[0],
                loggedIn: true
            };
            
            localStorage.setItem('user', JSON.stringify(user));
            showNotification('Login successful! Welcome back.');
            loginForm.reset();
            showPage('home');
            
            // Update login link
            updateLoginLink();
        });
    }
    
    // Register form
    if (registerForm) {
        registerForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const name = document.getElementById('register-name').value;
            const email = document.getElementById('register-email').value;
            const password = document.getElementById('register-password').value;
            const confirmPassword = document.getElementById('confirm-password').value;
            
            // Validation
            if (!name || !email || !password || !confirmPassword) {
                showNotification('Please fill in all fields', 'error');
                return;
            }
            
            if (password !== confirmPassword) {
                showNotification('Passwords do not match', 'error');
                return;
            }
            
            if (password.length < 6) {
                showNotification('Password must be at least 6 characters', 'error');
                return;
            }
            
            // Mock registration
            user = {
                name,
                email,
                loggedIn: true
            };
            
            localStorage.setItem('user', JSON.stringify(user));
            showNotification('Registration successful! Welcome to ARK Cap Shop.');
            registerForm.reset();
            registerPage.classList.add('hidden');
            loginPage.classList.remove('hidden');
            showPage('home');
            
            // Update login link
            updateLoginLink();
        });
    }
    
    // Contact form
    if (contactForm) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const name = document.getElementById('name').value;
            const email = document.getElementById('email').value;
            const message = document.getElementById('message').value;
            
            // Simple validation
            if (!name || !email || !message) {
                showNotification('Please fill in all fields', 'error');
                return;
            }
            
            // Email validation
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (!emailRegex.test(email)) {
                showNotification('Please enter a valid email address', 'error');
                return;
            }
            
            // In a real app, you would send this to a server
            showNotification('Thank you for your message! We\'ll get back to you soon.');
            contactForm.reset();
        });
    }
}

// Update login link based on user status
function updateLoginLink() {
    const loginLink = document.getElementById('login-link');
    if (user && user.loggedIn) {
        loginLink.textContent = 'Logout';
        loginLink.onclick = (e) => {
            e.preventDefault();
            user = null;
            localStorage.removeItem('user');
            showNotification('Logged out successfully.');
            updateLoginLink();
            showPage('home');
        };
    } else {
        loginLink.textContent = 'Login';
        loginLink.onclick = (e) => {
            e.preventDefault();
            showPage('login');
        };
    }
}

// Notification system
function showNotification(message, type = 'success') {
    // Remove existing notifications
    const existing = document.querySelector('.notification');
    if (existing) existing.remove();
    
    const notification = document.createElement('div');
    notification.className = `notification ${type}`;
    notification.innerHTML = `
        <div class="notification-content">
            <span>${message}</span>
            <button class="notification-close">&times;</button>
        </div>
    `;
    
    // Add styles
    const style = document.createElement('style');
    style.textContent = `
        .notification {
            position: fixed;
            top: 100px;
            right: 20px;
            background: ${type === 'error' ? '#ff4444' : '#4CAF50'};
            color: white;
            padding: 1rem 1.5rem;
            border-radius: var(--radius);
            box-shadow: var(--shadow);
            z-index: 2000;
            animation: slideInRight 0.3s ease, fadeOut 0.3s ease 2.7s forwards;
            max-width: 350px;
        }
        .notification-content {
            display: flex;
            align-items: center;
            justify-content: space-between;
            gap: 1rem;
        }
        .notification-close {
            background: none;
            border: none;
            color: white;
            font-size: 1.5rem;
            cursor: pointer;
            padding: 0;
            line-height: 1;
        }
        @keyframes slideInRight {
            from { transform: translateX(100%); opacity: 0; }
            to { transform: translateX(0); opacity: 1; }
        }
        @keyframes fadeOut {
            to { opacity: 0; transform: translateX(100%); }
        }
    `;
    document.head.appendChild(style);
    
    document.body.appendChild(notification);
    
    // Close button
    notification.querySelector('.notification-close').addEventListener('click', () => {
        notification.remove();
    });
    
    // Auto remove
    setTimeout(() => {
        if (notification.parentNode) {
            notification.remove();
        }
    }, 3000);
}

// Checkout handler with login requirement
function initCheckout() {
    checkoutBtn.addEventListener('click', () => {
        if (cart.length === 0) {
            showNotification('Your cart is empty!', 'error');
            return;
        }
        
        // Check if user is logged in
        if (!user || !user.loggedIn) {
            showNotification('Please login to proceed with checkout', 'error');
            showPage('login');
            closeCartSidebar();
            return;
        }
        
        // In a real app, this would redirect to a checkout page
        const total = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
        showNotification(`Order placed! Total: ₱${total.toLocaleString()}.00 Thank you for your purchase!`);
        
        // Clear cart
        cart = [];
        localStorage.setItem('cart', JSON.stringify(cart));
        updateCartCount();
        renderCartItems();
        closeCartSidebar();
    });
}

// Scroll animations
function initScrollAnimation() {
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
            }
        });
    }, {
        threshold: 0.1,
        rootMargin: '0px 0px -100px 0px'
    });
    
    document.querySelectorAll('[data-scroll]').forEach(element => {
        observer.observe(element);
    });
}

// Header scroll effect
function initHeaderScroll() {
    const header = document.querySelector('header');
    let lastScroll = 0;
    
    window.addEventListener('scroll', () => {
        const currentScroll = window.pageYOffset;
        
        if (currentScroll > 100) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
        
        lastScroll = currentScroll;
    });
}

// Close mobile menu
function closeMobileMenu() {
    const hamburger = document.querySelector('.hamburger');
    const nav = document.querySelector('nav ul');
    if (hamburger && nav) {
        hamburger.classList.remove('active');
        nav.classList.remove('active');
    }
}

// Initialize the application
function init() {
    createHamburgerMenu();
    initPages();
    initForms();
    initCheckout();
    initHeaderScroll();
    initScrollAnimation();
    updateLoginLink();
    
    // Cart functionality
    cartIcon.addEventListener('click', openCart);
    closeCart.addEventListener('click', closeCartSidebar);
    
    // Close cart when clicking outside
    document.addEventListener('click', (e) => {
        if (!cartSidebar.contains(e.target) && 
            !cartIcon.contains(e.target) && 
            !e.target.closest('#cart-icon') &&
            cartSidebar.classList.contains('active')) {
            closeCartSidebar();
        }
    });
    
    // Close cart with Escape key
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && cartSidebar.classList.contains('active')) {
            closeCartSidebar();
        }
    });
    
    // Load initial content
    loadFeaturedProducts();
    
    // Initialize cart
    updateCartCount();
    renderCartItems();
}

// Start the application
document.addEventListener('DOMContentLoaded', init);