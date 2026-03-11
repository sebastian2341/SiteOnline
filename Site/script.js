// Sample Products Database
const products = [
    {
        id: 1,
        name: 'Laptop Professional',
        price: 3900,
        description: 'Laptop de înaltă performanță cu procesor Intel i7, 16GB RAM, SSD 512GB',
        emoji: '💻'
    },
    {
        id: 2,
        name: 'Telefon Smartphone',
        price: 2500,
        description: 'Telefon mobil cu ecran AMOLED, cameră 48MP, baterie 5000mAh',
        emoji: '📱'
    },
    {
        id: 3,
        name: 'Cărți Educaționale',
        price: 150,
        description: 'Set de 5 cărți educaționale pentru dezvoltare personală',
        emoji: '📚'
    },
    {
        id: 4,
        name: 'Casti Wireless',
        price: 899,
        description: 'Căști de buzunar cu anulare zgomot, baterie 30 ore',
        emoji: '🎧'
    },
    {
        id: 5,
        name: 'Cameră Digitală',
        price: 1800,
        description: 'Cameră mirrorless 24MP, video 4K, AF rapid',
        emoji: '📷'
    },
    {
        id: 6,
        name: 'Incarcator Solar',
        price: 450,
        description: 'Panou solar 50W cu baterie 20000mAh, portabil',
        emoji: '☀️'
    },
    {
        id: 7,
        name: 'Robot Aspirator',
        price: 1200,
        description: 'Robot aspirator inteligent cu mop, apleaza apă, prin Wi-Fi',
        emoji: '🤖'
    },
    {
        id: 8,
        name: 'Tabletă Digitală',
        price: 1500,
        description: 'Tabletă 10.5 inch, Snapdragon 888, 8GB RAM, display OLED',
        emoji: '📟'
    },
    {
        id: 9,
        name: 'Geantă Inteligentă',
        price: 280,
        description: 'Geantă anti-furt cu incarcare USB, material impermeabil',
        emoji: '🎒'
    }
];

// Cart Management
let cart = [];

// Load cart from localStorage
function loadCart() {
    const savedCart = localStorage.getItem('shoppingCart');
    cart = savedCart ? JSON.parse(savedCart) : [];
    updateCartCount();
}

// Save cart to localStorage
function saveCart() {
    localStorage.setItem('shoppingCart', JSON.stringify(cart));
}

// Add to cart
function addToCart(productId) {
    const product = products.find(p => p.id === productId);
    const cartItem = cart.find(item => item.id === productId);

    if (cartItem) {
        cartItem.quantity += 1;
    } else {
        cart.push({
            ...product,
            quantity: 1
        });
    }

    saveCart();
    updateCartCount();
    showCartNotification('Produs adăugat în coș!');
}

// Remove from cart
function removeFromCart(productId) {
    cart = cart.filter(item => item.id !== productId);
    saveCart();
    updateCartCount();
    displayCartItems();
}

// Update quantity
function updateQuantity(productId, newQuantity) {
    if (newQuantity <= 0) {
        removeFromCart(productId);
        return;
    }

    const cartItem = cart.find(item => item.id === productId);
    if (cartItem) {
        cartItem.quantity = newQuantity;
        saveCart();
        displayCartItems();
    }
}

// Update cart count
function updateCartCount() {
    const count = cart.reduce((total, item) => total + item.quantity, 0);
    const cartCountEl = document.getElementById('cartCount');
    if (cartCountEl) {
        cartCountEl.textContent = count;
    }
}

// Display products on main page
function displayProducts() {
    const productsGrid = document.getElementById('productsGrid');
    if (!productsGrid) return;

    productsGrid.innerHTML = products.map(product => `
        <div class="product-card">
            <div class="product-image">${product.emoji}</div>
            <div class="product-content">
                <h3 class="product-name">${product.name}</h3>
                <p class="product-description">${product.description}</p>
                <div class="product-price">${product.price} RON</div>
                <button class="btn btn-primary btn-small" onclick="addToCart(${product.id})">
                    Adaugă în Coș
                </button>
            </div>
        </div>
    `).join('');
}

// Display cart items
function displayCartItems() {
    const cartItemsEl = document.getElementById('cartItems');
    if (!cartItemsEl) return;

    if (cart.length === 0) {
        cartItemsEl.innerHTML = '<p class="empty-cart">Coșul este gol</p>';
        document.getElementById('cartTotal').textContent = '0 RON';
        return;
    }

    const cartHTML = cart.map(item => `
        <div class="cart-item">
            <div class="cart-item-info">
                <div class="cart-item-name">${item.name}</div>
                <div class="cart-item-price">${item.price} RON</div>
            </div>
            <div class="cart-item-quantity">
                <button class="quantity-btn" onclick="updateQuantity(${item.id}, ${item.quantity - 1})">-</button>
                <span>${item.quantity}</span>
                <button class="quantity-btn" onclick="updateQuantity(${item.id}, ${item.quantity + 1})">+</button>
            </div>
            <button class="remove-btn" onclick="removeFromCart(${item.id})">X</button>
        </div>
    `).join('');

    cartItemsEl.innerHTML = cartHTML;

    // Calculate total
    const total = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    document.getElementById('cartTotal').textContent = total + ' RON';
}

// Display order summary (on order page)
function displayOrderSummary() {
    const summaryEl = document.getElementById('summarySummary');
    if (!summaryEl) return;

    if (cart.length === 0) {
        document.location.href = 'index.html';
        return;
    }

    const summaryHTML = cart.map(item => `
        <div class="summary-item">
            <div class="summary-item-info">
                <div class="summary-item-name">${item.name}</div>
                <div class="summary-item-qty">Cantitate: ${item.quantity}</div>
            </div>
            <div class="summary-item-price">${item.price * item.quantity} RON</div>
        </div>
    `).join('');

    summaryEl.innerHTML = summaryHTML;

    // Calculate total
    const total = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    document.getElementById('summaryTotal').textContent = total + ' RON';
}

// Show notification
function showCartNotification(message) {
    // Create notification element
    const notification = document.createElement('div');
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        background: #27AE60;
        color: white;
        padding: 1rem 1.5rem;
        border-radius: 5px;
        box-shadow: 0 2px 10px rgba(0, 0, 0, 0.2);
        z-index: 2000;
        animation: slideIn 0.3s ease;
    `;
    notification.textContent = message;
    document.body.appendChild(notification);

    // Remove after 2 seconds
    setTimeout(() => {
        notification.style.animation = 'slideOut 0.3s ease';
        setTimeout(() => notification.remove(), 300);
    }, 2000);
}

// Cart Modal Controls
function setupCartModal() {
    const cartBtn = document.getElementById('cartBtn');
    const cartModal = document.getElementById('cartModal');
    const closeCartBtn = document.getElementById('closeCartBtn');
    const checkoutBtn = document.getElementById('checkoutBtn');

    if (cartBtn) {
        cartBtn.addEventListener('click', () => {
            displayCartItems();
            cartModal.classList.add('show');
        });
    }

    if (closeCartBtn) {
        closeCartBtn.addEventListener('click', () => {
            cartModal.classList.remove('show');
        });
    }

    if (checkoutBtn) {
        checkoutBtn.addEventListener('click', () => {
            if (cart.length > 0) {
                window.location.href = 'order.html';
            }
        });
    }

    // Close modal when clicking outside
    window.addEventListener('click', (event) => {
        if (event.target === cartModal) {
            cartModal.classList.remove('show');
        }
    });
}

// Order Form Submission
function setupOrderForm() {
    const orderForm = document.getElementById('orderForm');
    if (!orderForm) return;

    orderForm.addEventListener('submit', (e) => {
        e.preventDefault();

        // Get form data
        const formData = {
            firstName: document.getElementById('firstName').value,
            lastName: document.getElementById('lastName').value,
            phone: document.getElementById('phone').value,
            email: document.getElementById('email').value,
            county: document.getElementById('county').value,
            city: document.getElementById('city').value,
            street: document.getElementById('street').value,
            notes: document.getElementById('notes').value,
            items: cart,
            total: cart.reduce((sum, item) => sum + (item.price * item.quantity), 0),
            orderDate: new Date().toLocaleString('ro-RO')
        };

        // Save order to localStorage
        const orders = JSON.parse(localStorage.getItem('orders') || '[]');
        const orderId = 'ORD-' + Date.now();
        orders.push({
            id: orderId,
            ...formData
        });
        localStorage.setItem('orders', JSON.stringify(orders));

        // Show confirmation
        showOrderConfirmation(orderId, formData);
    });
}

// Show order confirmation
function showOrderConfirmation(orderId, formData) {
    const message = `
Comandă plasată cu succes!

ID Comandă: ${orderId}

Date client:
${formData.firstName} ${formData.lastName}
${formData.street}
${formData.city}, ${formData.county}

Telefon: ${formData.phone}
Email: ${formData.email}

Total: ${formData.total} RON

Vă mulțumim pentru achiziție!
Într-o vreme scurtă vă vor contacta pentru confirmare livrare.
    `;

    alert(message);

    // Clear cart
    cart = [];
    saveCart();

    // Redirect to main page
    setTimeout(() => {
        window.location.href = 'index.html';
    }, 1000);
}

// Animations CSS (added dynamically)
function addAnimationStyles() {
    const style = document.createElement('style');
    style.textContent = `
        @keyframes slideIn {
            from {
                transform: translateX(400px);
                opacity: 0;
            }
            to {
                transform: translateX(0);
                opacity: 1;
            }
        }

        @keyframes slideOut {
            from {
                transform: translateX(0);
                opacity: 1;
            }
            to {
                transform: translateX(400px);
                opacity: 0;
            }
        }
    `;
    document.head.appendChild(style);
}

// Initialize on page load
document.addEventListener('DOMContentLoaded', () => {
    addAnimationStyles();
    loadCart();
    displayProducts();
    displayOrderSummary();
    setupCartModal();
    setupOrderForm();
});
