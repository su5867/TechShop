// Cart functionality
let cart = JSON.parse(localStorage.getItem('cart')) || [];

// Add to cart
function addToCart(product) {
    const existingItem = cart.find(item => item.id === product.id);
    
    if (existingItem) {
        existingItem.quantity += 1;
    } else {
        cart.push({
            ...product,
            quantity: 1
        });
    }
    
    updateCart();
    showNotification(`${product.name} added to cart!`);
    
    // Add animation to cart button
    const cartBtn = document.getElementById('cart-btn');
    cartBtn.classList.add('animate-shake');
    setTimeout(() => {
        cartBtn.classList.remove('animate-shake');
    }, 500);
}

// Remove from cart
function removeFromCart(productId) {
    cart = cart.filter(item => item.id !== productId);
    updateCart();
    showNotification('Item removed from cart!');
}

// Update quantity
function updateQuantity(productId, change) {
    const item = cart.find(item => item.id === productId);
    if (item) {
        item.quantity += change;
        if (item.quantity <= 0) {
            removeFromCart(productId);
        } else {
            updateCart();
        }
    }
}

// Update cart display
function updateCart() {
    const cartCount = document.querySelector('.cart-count');
    const cartItems = document.getElementById('cart-items');
    const cartTotal = document.getElementById('cart-total');
    
    // Update cart count
    const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
    cartCount.textContent = totalItems;
    
    // Update cart items
    if (cart.length === 0) {
        cartItems.innerHTML = '<p class="empty-cart">Your cart is empty</p>';
    } else {
        cartItems.innerHTML = cart.map(item => `
            <div class="cart-item animate-fade-in">
                <img src="${item.image}" alt="${item.name}" class="cart-item-image">
                <div class="cart-item-details">
                    <h4 class="cart-item-title">${item.name}</h4>
                    <div class="cart-item-price">$${item.price}</div>
                    <div class="cart-item-actions">
                        <button class="quantity-btn" onclick="updateQuantity(${item.id}, -1)">-</button>
                        <span>${item.quantity}</span>
                        <button class="quantity-btn" onclick="updateQuantity(${item.id}, 1)">+</button>
                        <button class="remove-item" onclick="removeFromCart(${item.id})">
                            <i class="fas fa-trash"></i>
                        </button>
                    </div>
                </div>
            </div>
        `).join('');
    }
    
    // Update total
    const total = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    cartTotal.textContent = total.toFixed(2);
    
    // Save to localStorage
    localStorage.setItem('cart', JSON.stringify(cart));
}

// Show notification
function showNotification(message) {
    const notification = document.createElement('div');
    notification.className = 'notification animate-slide-up';
    notification.textContent = message;
    notification.style.cssText = `
        position: fixed;
        top: 100px;
        right: 20px;
        background: var(--primary-color);
        color: white;
        padding: 1rem 2rem;
        border-radius: var(--border-radius);
        box-shadow: var(--shadow-lg);
        z-index: 3000;
        transform: translateX(400px);
        transition: transform 0.3s ease;
    `;
    
    document.body.appendChild(notification);
    
    setTimeout(() => {
        notification.style.transform = 'translateX(0)';
    }, 100);
    
    setTimeout(() => {
        notification.style.transform = 'translateX(400px)';
        setTimeout(() => {
            document.body.removeChild(notification);
        }, 300);
    }, 3000);
}

// Checkout functionality
function initializeCheckout() {
    const checkoutBtn = document.querySelector('.checkout-btn');
    
    checkoutBtn.addEventListener('click', () => {
        if (cart.length === 0) {
            showNotification('Your cart is empty!');
            return;
        }
        
        // Show checkout modal or redirect to checkout page
        showCheckoutModal();
    });
}

// Show checkout modal
function showCheckoutModal() {
    const checkoutModal = document.createElement('div');
    checkoutModal.className = 'checkout-modal';
    checkoutModal.innerHTML = `
        <div class="checkout-container animate-zoom-in">
            <button class="close-checkout"><i class="fas fa-times"></i></button>
            <h2>Checkout</h2>
            <div class="checkout-summary">
                <h3>Order Summary</h3>
                <div class="checkout-items">
                    ${cart.map(item => `
                        <div class="checkout-item">
                            <span>${item.name} x ${item.quantity}</span>
                            <span>$${(item.price * item.quantity).toFixed(2)}</span>
                        </div>
                    `).join('')}
                </div>
                <div class="checkout-total">
                    <strong>Total: $${cart.reduce((sum, item) => sum + (item.price * item.quantity), 0).toFixed(2)}</strong>
                </div>
            </div>
            <button class="cta-button confirm-checkout">Confirm Order</button>
        </div>
    `;
    
    document.body.appendChild(checkoutModal);
    
    // Add event listeners
    checkoutModal.querySelector('.close-checkout').addEventListener('click', () => {
        document.body.removeChild(checkoutModal);
    });
    
    checkoutModal.querySelector('.confirm-checkout').addEventListener('click', () => {
        // In a real application, this would process the payment
        showNotification('Order placed successfully!');
        cart = [];
        updateCart();
        document.body.removeChild(checkoutModal);
        document.getElementById('cart-sidebar').classList.remove('active');
        document.querySelector('.overlay').classList.remove('active');
    });
    
    // Close on overlay click
    checkoutModal.addEventListener('click', (e) => {
        if (e.target === checkoutModal) {
            document.body.removeChild(checkoutModal);
        }
    });
    
    // Add styles for checkout modal
    const style = document.createElement('style');
    style.textContent = `
        .checkout-modal {
            position: fixed;
            top: 0;
            left: 0;
            width: 100%;
            height: 100%;
            background: rgba(0, 0, 0, 0.8);
            display: flex;
            align-items: center;
            justify-content: center;
            z-index: 2000;
        }
        
        .checkout-container {
            background: var(--bg-white);
            border-radius: var(--border-radius);
            width: 90%;
            max-width: 500px;
            padding: 2rem;
            position: relative;
        }
        
        .close-checkout {
            position: absolute;
            top: 15px;
            right: 15px;
            background: none;
            border: none;
            font-size: 1.5rem;
            cursor: pointer;
            color: var(--text-light);
        }
        
        .checkout-summary {
            margin: 1.5rem 0;
        }
        
        .checkout-items {
            margin: 1rem 0;
        }
        
        .checkout-item {
            display: flex;
            justify-content: space-between;
            padding: 0.5rem 0;
            border-bottom: 1px solid #e2e8f0;
        }
        
        .checkout-total {
            display: flex;
            justify-content: space-between;
            padding: 1rem 0;
            border-top: 2px solid #e2e8f0;
            margin-top: 1rem;
        }
    `;
    document.head.appendChild(style);
}

// Initialize cart when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    updateCart();
    initializeCheckout();
});