// Advanced Products Data with more details
const products = [
    {
        id: 1,
        name: "Premium Wireless Headphones",
        description: "Experience crystal-clear audio with our noise-cancelling wireless headphones. Perfect for music lovers and professionals.",
        price: 129.99,
        originalPrice: 159.99,
        image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?ixlib=rb-1.2.1&auto=format&fit=crop&w=600&q=80",
        category: "audio",
        brand: "sony",
        badge: "Sale",
        rating: 4.5,
        reviewCount: 128,
        features: ["Noise Cancelling", "30hr Battery", "Wireless", "Bluetooth 5.0"],
        inStock: true,
        link: "https://example.com/product1"
    },
    {
        id: 2,
        name: "Professional DSLR Camera",
        description: "Capture stunning photos with our high-resolution DSLR camera. Perfect for both amateur and professional photographers.",
        price: 899.99,
        image: "https://images.unsplash.com/photo-1526170375885-4d8ecf77b99f?ixlib=rb-1.2.1&auto=format&fit=crop&w=600&q=80",
        category: "camera",
        brand: "canon",
        rating: 4.8,
        reviewCount: 89,
        features: ["24MP Sensor", "4K Video", "Wi-Fi", "Touch Screen"],
        inStock: true,
        link: "https://example.com/product2"
    },
    {
        id: 3,
        name: "Smart Fitness Watch",
        description: "Track your health and fitness with our advanced smartwatch. Monitor heart rate, steps, and sleep patterns.",
        price: 199.99,
        originalPrice: 249.99,
        image: "https://images.unsplash.com/photo-1546868871-7041f2a55e12?ixlib=rb-1.2.1&auto=format&fit=crop&w=600&q=80",
        category: "wearable",
        brand: "apple",
        badge: "New",
        rating: 4.3,
        reviewCount: 204,
        features: ["Heart Rate Monitor", "GPS", "Water Resistant", "Sleep Tracking"],
        inStock: true,
        link: "https://example.com/product3"
    },
    {
        id: 4,
        name: "Wireless Earbuds Pro",
        description: "True wireless earbuds with exceptional sound quality and all-day battery life.",
        price: 149.99,
        image: "https://images.unsplash.com/photo-1590658165737-15a047b8b5e0?ixlib=rb-1.2.1&auto=format&fit=crop&w=600&q=80",
        category: "audio",
        brand: "apple",
        rating: 4.6,
        reviewCount: 156,
        features: ["True Wireless", "Noise Cancelling", "24hr Battery", "Wireless Charging"],
        inStock: true,
        link: "https://example.com/product4"
    },
    {
        id: 5,
        name: "Action Camera 4K",
        description: "Capture your adventures in stunning 4K resolution with our waterproof action camera.",
        price: 299.99,
        originalPrice: 349.99,
        image: "https://images.unsplash.com/photo-1506953823976-52e1fdc0149a?ixlib=rb-1.2.1&auto=format&fit=crop&w=600&q=80",
        category: "camera",
        brand: "sony",
        badge: "Sale",
        rating: 4.4,
        reviewCount: 92,
        features: ["4K Video", "Waterproof", "Image Stabilization", "Wi-Fi"],
        inStock: true,
        link: "https://example.com/product5"
    },
    {
        id: 6,
        name: "Fitness Tracker Band",
        description: "Monitor your daily activity, heart rate, and sleep with our comfortable fitness tracker.",
        price: 79.99,
        image: "https://images.unsplash.com/photo-1575311373937-040b8e1fd5b6?ixlib=rb-1.2.1&auto=format&fit=crop&w=600&q=80",
        category: "wearable",
        brand: "samsung",
        rating: 4.2,
        reviewCount: 178,
        features: ["Activity Tracking", "Heart Rate", "Sleep Monitor", "Smart Notifications"],
        inStock: true,
        link: "https://example.com/product6"
    },
    {
        id: 7,
        name: "Gaming Laptop Pro",
        description: "High-performance gaming laptop with latest graphics and fast processor for ultimate gaming experience.",
        price: 1299.99,
        image: "https://images.unsplash.com/photo-1603302576837-37561b2e2302?ixlib=rb-1.2.1&auto=format&fit=crop&w=600&q=80",
        category: "laptop",
        brand: "asus",
        badge: "New",
        rating: 4.7,
        reviewCount: 67,
        features: ["RTX 3060", "16GB RAM", "1TB SSD", "144Hz Display"],
        inStock: true,
        link: "https://example.com/product7"
    },
    {
        id: 8,
        name: "Smartphone Pro Max",
        description: "Latest smartphone with advanced camera system, powerful processor, and all-day battery life.",
        price: 999.99,
        image: "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?ixlib=rb-1.2.1&auto=format&fit=crop&w=600&q=80",
        category: "smartphone",
        brand: "apple",
        rating: 4.9,
        reviewCount: 312,
        features: ["Triple Camera", "5G", "A15 Chip", "Face ID"],
        inStock: true,
        link: "https://example.com/product8"
    }
];

// Hot deals products (products with discounts)
const hotDeals = products.filter(product => product.originalPrice);

let currentPage = 1;
const productsPerPage = 8;

// Display Products with pagination
function displayProducts(filter = 'all', sort = 'featured', brand = 'all', minPrice = 0, maxPrice = 2000) {
    const productsGrid = document.getElementById('products-grid');
    let filteredProducts = filter === 'all' 
        ? products 
        : products.filter(product => product.category === filter);
    
    // Apply brand filter
    if (brand !== 'all') {
        filteredProducts = filteredProducts.filter(product => product.brand === brand);
    }
    
    // Apply price filter
    filteredProducts = filteredProducts.filter(product => 
        product.price >= minPrice && product.price <= maxPrice
    );
    
    // Apply sorting
    filteredProducts = sortProducts(filteredProducts, sort);
    
    // Calculate pagination
    const startIndex = (currentPage - 1) * productsPerPage;
    const endIndex = startIndex + productsPerPage;
    const paginatedProducts = filteredProducts.slice(0, endIndex);
    
    productsGrid.innerHTML = paginatedProducts.map(product => `
        <div class="product-card animate-zoom-in" data-category="${product.category}">
            ${product.badge ? `<div class="badge">${product.badge}</div>` : ''}
            <button class="wishlist-btn ${isInWishlist(product.id) ? 'active' : ''}" 
                    onclick="toggleWishlist(${product.id})">
                <i class="fas fa-heart"></i>
            </button>
            <div class="image-container">
                <img src="${product.image}" alt="${product.name}" class="product-image" loading="lazy">
                <div class="product-overlay">
                    <a href="${product.link}" target="_blank" class="overlay-button buy-now-btn">
                        <i class="fas fa-shopping-cart"></i>
                        Buy Now
                    </a>
                    <button class="overlay-button quick-view-btn" onclick="showQuickView(${product.id})">
                        <i class="fas fa-eye"></i>
                        Quick View
                    </button>
                </div>
            </div>
            <div class="product-info">
                <h3 class="product-title">${product.name}</h3>
                <div class="product-rating">
                    <div class="stars">
                        ${generateStars(product.rating)}
                    </div>
                    <span class="rating-count">(${product.reviewCount})</span>
                </div>
                <p class="product-description">${product.description}</p>
                <div class="product-price">
                    $${product.price}
                    ${product.originalPrice ? `<span class="discount">$${product.originalPrice}</span>` : ''}
                </div>
                <button class="cta-button add-to-cart animate-pulse" onclick="addToCart(${product.id})">
                    Add to Cart
                </button>
            </div>
        </div>
    `).join('');
    
    // Update load more button visibility
    const loadMoreBtn = document.getElementById('load-more');
    if (endIndex >= filteredProducts.length) {
        loadMoreBtn.style.display = 'none';
    } else {
        loadMoreBtn.style.display = 'block';
    }
}

// Generate star rating HTML
function generateStars(rating) {
    const fullStars = Math.floor(rating);
    const halfStar = rating % 1 >= 0.5;
    const emptyStars = 5 - fullStars - (halfStar ? 1 : 0);
    
    let stars = '';
    
    // Full stars
    for (let i = 0; i < fullStars; i++) {
        stars += '<i class="fas fa-star"></i>';
    }
    
    // Half star
    if (halfStar) {
        stars += '<i class="fas fa-star-half-alt"></i>';
    }
    
    // Empty stars
    for (let i = 0; i < emptyStars; i++) {
        stars += '<i class="far fa-star"></i>';
    }
    
    return stars;
}

// Sort products based on criteria
function sortProducts(products, sortBy) {
    switch(sortBy) {
        case 'price-low':
            return [...products].sort((a, b) => a.price - b.price);
        case 'price-high':
            return [...products].sort((a, b) => b.price - a.price);
        case 'rating':
            return [...products].sort((a, b) => b.rating - a.rating);
        case 'newest':
            return [...products].reverse();
        default:
            return products;
    }
}

// Display Hot Deals
function displayHotDeals() {
    const dealsGrid = document.getElementById('deals-grid');
    
    dealsGrid.innerHTML = hotDeals.map(product => `
        <div class="product-card animate-zoom-in">
            ${product.badge ? `<div class="badge">${product.badge}</div>` : ''}
            <button class="wishlist-btn ${isInWishlist(product.id) ? 'active' : ''}" 
                    onclick="toggleWishlist(${product.id})">
                <i class="fas fa-heart"></i>
            </button>
            <div class="image-container">
                <img src="${product.image}" alt="${product.name}" class="product-image" loading="lazy">
                <div class="product-overlay">
                    <a href="${product.link}" target="_blank" class="overlay-button buy-now-btn">
                        <i class="fas fa-shopping-cart"></i>
                        Buy Now
                    </a>
                    <button class="overlay-button quick-view-btn" onclick="showQuickView(${product.id})">
                        <i class="fas fa-eye"></i>
                        Quick View
                    </button>
                </div>
            </div>
            <div class="product-info">
                <h3 class="product-title">${product.name}</h3>
                <div class="product-rating">
                    <div class="stars">
                        ${generateStars(product.rating)}
                    </div>
                    <span class="rating-count">(${product.reviewCount})</span>
                </div>
                <p class="product-description">${product.description}</p>
                <div class="product-price">
                    $${product.price}
                    <span class="discount">$${product.originalPrice}</span>
                </div>
                <button class="cta-button add-to-cart animate-pulse" onclick="addToCart(${product.id})">
                    Add to Cart
                </button>
            </div>
        </div>
    `).join('');
}

// Show Quick View Modal
function showQuickView(productId) {
    const product = products.find(p => p.id === productId);
    if (!product) return;
    
    const quickViewModal = document.getElementById('quick-view-modal');
    quickViewModal.innerHTML = `
        <div class="quick-view-container animate-zoom-in">
            <button class="close-quick-view" onclick="closeQuickView()">
                <i class="fas fa-times"></i>
            </button>
            <div class="quick-view-content">
                <div class="quick-view-image">
                    <img src="${product.image}" alt="${product.name}">
                </div>
                <div class="quick-view-details">
                    <h2>${product.name}</h2>
                    <div class="product-rating">
                        <div class="stars">
                            ${generateStars(product.rating)}
                        </div>
                        <span class="rating-count">(${product.reviewCount} reviews)</span>
                    </div>
                    <p class="product-description">${product.description}</p>
                    
                    <div class="product-features">
                        <h4>Key Features:</h4>
                        <ul>
                            ${product.features.map(feature => `<li>${feature}</li>`).join('')}
                        </ul>
                    </div>
                    
                    <div class="product-price">
                        $${product.price}
                        ${product.originalPrice ? `<span class="discount">$${product.originalPrice}</span>` : ''}
                    </div>
                    
                    <div class="quick-view-actions">
                        <button class="cta-button" onclick="addToCart(${product.id}); closeQuickView();">
                            Add to Cart
                        </button>
                        <a href="${product.link}" target="_blank" class="cta-button" style="background: var(--success-color);">
                            Buy Now
                        </a>
                    </div>
                </div>
            </div>
        </div>
    `;
    
    quickViewModal.style.display = 'flex';
    document.body.style.overflow = 'hidden';
}

// Close Quick View Modal
function closeQuickView() {
    const quickViewModal = document.getElementById('quick-view-modal');
    quickViewModal.style.display = 'none';
    document.body.style.overflow = 'auto';
}

// Initialize filters and event listeners
function initializeFilters() {
    // Category filter
    document.getElementById('category-filter').addEventListener('change', (e) => {
        currentPage = 1;
        applyFilters();
    });
    
    // Brand filter
    document.getElementById('brand-filter').addEventListener('change', (e) => {
        currentPage = 1;
        applyFilters();
    });
    
    // Sort filter
    document.getElementById('sort-filter').addEventListener('change', (e) => {
        currentPage = 1;
        applyFilters();
    });
    
    // Price range filters
    const priceMin = document.getElementById('price-min');
    const priceMax = document.getElementById('price-max');
    const minPriceDisplay = document.getElementById('min-price');
    const maxPriceDisplay = document.getElementById('max-price');
    
    [priceMin, priceMax].forEach(slider => {
        slider.addEventListener('input', () => {
            minPriceDisplay.textContent = priceMin.value;
            maxPriceDisplay.textContent = priceMax.value;
            currentPage = 1;
            applyFilters();
        });
    });
    
    // Load more button
    document.getElementById('load-more').addEventListener('click', () => {
        currentPage++;
        applyFilters();
    });
}

// Apply all filters
function applyFilters() {
    const category = document.getElementById('category-filter').value;
    const brand = document.getElementById('brand-filter').value;
    const sort = document.getElementById('sort-filter').value;
    const minPrice = parseInt(document.getElementById('price-min').value);
    const maxPrice = parseInt(document.getElementById('price-max').value);
    
    displayProducts(category, sort, brand, minPrice, maxPrice);
}

// Search functionality
function initializeSearch() {
    const searchInput = document.getElementById('search-input');
    const searchSuggestions = document.getElementById('search-suggestions');
    
    searchInput.addEventListener('input', (e) => {
        const query = e.target.value.toLowerCase().trim();
        
        if (query.length < 2) {
            searchSuggestions.style.display = 'none';
            return;
        }
        
        const suggestions = products.filter(product =>
            product.name.toLowerCase().includes(query) ||
            product.category.toLowerCase().includes(query) ||
            product.brand.toLowerCase().includes(query)
        ).slice(0, 5);
        
        if (suggestions.length > 0) {
            searchSuggestions.innerHTML = suggestions.map(product => `
                <div class="search-suggestion" onclick="selectSearchSuggestion('${product.name}')">
                    <div class="suggestion-image">
                        <img src="${product.image}" alt="${product.name}" width="40" height="40">
                    </div>
                    <div class="suggestion-details">
                        <div class="suggestion-name">${product.name}</div>
                        <div class="suggestion-price">$${product.price}</div>
                    </div>
                </div>
            `).join('');
            searchSuggestions.style.display = 'block';
        } else {
            searchSuggestions.style.display = 'none';
        }
    });
    
    // Close suggestions when clicking outside
    document.addEventListener('click', (e) => {
        if (!searchInput.contains(e.target) && !searchSuggestions.contains(e.target)) {
            searchSuggestions.style.display = 'none';
        }
    });
}

function selectSearchSuggestion(productName) {
    document.getElementById('search-input').value = productName;
    document.getElementById('search-suggestions').style.display = 'none';
    
    // Here you would typically filter products based on the search
    // For now, we'll just show a notification
    showNotification(`Searching for: ${productName}`);
}

// Countdown timer for hot deals
function initializeCountdown() {
    const countdownDate = new Date();
    countdownDate.setDate(countdownDate.getDate() + 3); // 3 days from now
    
    function updateCountdown() {
        const now = new Date().getTime();
        const distance = countdownDate - now;
        
        const days = Math.floor(distance / (1000 * 60 * 60 * 24));
        const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
        const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
        const seconds = Math.floor((distance % (1000 * 60)) / 1000);
        
        document.getElementById('days').textContent = days.toString().padStart(2, '0');
        document.getElementById('hours').textContent = hours.toString().padStart(2, '0');
        document.getElementById('minutes').textContent = minutes.toString().padStart(2, '0');
        document.getElementById('seconds').textContent = seconds.toString().padStart(2, '0');
        
        if (distance < 0) {
            clearInterval(countdownInterval);
            document.getElementById('countdown-timer').innerHTML = '<div class="countdown-ended">Sale Ended!</div>';
        }
    }
    
    updateCountdown();
    const countdownInterval = setInterval(updateCountdown, 1000);
}

// Animate statistics counter
function animateStats() {
    const statNumbers = document.querySelectorAll('.stat-number');
    
    statNumbers.forEach(stat => {
        const target = parseInt(stat.getAttribute('data-count'));
        const duration = 2000;
        const step = target / (duration / 16);
        let current = 0;
        
        const timer = setInterval(() => {
            current += step;
            if (current >= target) {
                current = target;
                clearInterval(timer);
            }
            stat.textContent = Math.floor(current).toLocaleString();
        }, 16);
    });
}

// Initialize products when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    displayProducts();
    displayHotDeals();
    initializeFilters();
    initializeSearch();
    initializeCountdown();
    
    // Animate stats when they come into view
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                animateStats();
                observer.unobserve(entry.target);
            }
        });
    });
    
    const heroStats = document.querySelector('.hero-stats');
    if (heroStats) {
        observer.observe(heroStats);
    }
});