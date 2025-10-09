// Wishlist functionality
let wishlist = JSON.parse(localStorage.getItem('wishlist')) || [];

// Check if product is in wishlist
function isInWishlist(productId) {
    return wishlist.some(item => item.id === productId);
}

// Toggle wishlist
function toggleWishlist(productId) {
    const product = products.find(p => p.id === productId);
    if (!product) return;
    
    const existingIndex = wishlist.findIndex(item => item.id === productId);
    
    if (existingIndex > -1) {
        // Remove from wishlist
        wishlist.splice(existingIndex, 1);
        showNotification(`${product.name} removed from wishlist`);
    } else {
        // Add to wishlist
        wishlist.push(product);
        showNotification(`${product.name} added to wishlist!`);
    }
    
    updateWishlist();
    
    // Update wishlist button state
    const wishlistBtn = document.querySelector(`.wishlist-btn[onclick="toggleWishlist(${productId})"]`);
    if (wishlistBtn) {
        wishlistBtn.classList.toggle('active');
    }
    
    // Save to localStorage
    localStorage.setItem('wishlist', JSON.stringify(wishlist));
}

// Update wishlist display
function updateWishlist() {
    const wishlistCount = document.querySelector('.wishlist-count');
    const wishlistItems = document.getElementById('wishlist-items');
    
    // Update wishlist count
    wishlistCount.textContent = wishlist.length;
    
    // Update wishlist items
    if (wishlist.length === 0) {
        wishlistItems.innerHTML = '<p class="empty-wishlist">Your wishlist is empty</p>';
    } else {
        wishlistItems.innerHTML = wishlist.map(item => `
            <div class="wishlist-item animate-fade-in">
                <img src="${item.image}" alt="${item.name}" class="wishlist-item-image">
                <div class="wishlist-item-details">
                    <h4 class="wishlist-item-title">${item.name}</h4>
                    <div class="wishlist-item-price">$${item.price}</div>
                    <div class="wishlist-item-actions">
                        <button class="cta-button" onclick="addToCart(${item.id}); closeWishlist();">Add to Cart</button>
                        <button class="remove-item" onclick="toggleWishlist(${item.id})">
                            <i class="fas fa-trash"></i>
                        </button>
                    </div>
                </div>
            </div>
        `).join('');
    }
}

// Open wishlist sidebar
function openWishlist() {
    document.getElementById('wishlist-sidebar').classList.add('active');
    document.getElementById('overlay').classList.add('active');
}

// Close wishlist sidebar
function closeWishlist() {
    document.getElementById('wishlist-sidebar').classList.remove('active');
    document.getElementById('overlay').classList.remove('active');
}

// Initialize wishlist when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    updateWishlist();
    
    // Wishlist button event listener
    document.getElementById('wishlist-btn').addEventListener('click', openWishlist);
    document.getElementById('close-wishlist').addEventListener('click', closeWishlist);
});