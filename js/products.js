// Products Data
const products = [
    {
        id: 1,
        name: "Premium Wireless Headphones",
        description: "Experience crystal-clear audio with our noise-cancelling wireless headphones. Perfect for music lovers and professionals.",
        price: 129.99,
        originalPrice: 159.99,
        image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?ixlib=rb-1.2.1&auto=format&fit=crop&w=600&q=80",
        category: "audio",
        badge: "Sale",
        link: "https://example.com/product1"
    },
    {
        id: 2,
        name: "Professional DSLR Camera",
        description: "Capture stunning photos with our high-resolution DSLR camera. Perfect for both amateur and professional photographers.",
        price: 899.99,
        image: "https://images.unsplash.com/photo-1526170375885-4d8ecf77b99f?ixlib=rb-1.2.1&auto=format&fit=crop&w=600&q=80",
        category: "camera",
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
        badge: "New",
        link: "https://example.com/product3"
    },
    {
        id: 4,
        name: "Wireless Earbuds Pro",
        description: "True wireless earbuds with exceptional sound quality and all-day battery life.",
        price: 149.99,
        image: "https://images.unsplash.com/photo-1590658165737-15a047b8b5e0?ixlib=rb-1.2.1&auto=format&fit=crop&w=600&q=80",
        category: "audio",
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
        badge: "Sale",
        link: "https://example.com/product5"
    },
    {
        id: 6,
        name: "Fitness Tracker Band",
        description: "Monitor your daily activity, heart rate, and sleep with our comfortable fitness tracker.",
        price: 79.99,
        image: "https://images.unsplash.com/photo-1575311373937-040b8e1fd5b6?ixlib=rb-1.2.1&auto=format&fit=crop&w=600&q=80",
        category: "wearable",
        link: "https://example.com/product6"
    }
];

// Display Products
function displayProducts(filter = 'all') {
    const productsGrid = document.getElementById('products-grid');
    const filteredProducts = filter === 'all' 
        ? products 
        : products.filter(product => product.category === filter);
    
    productsGrid.innerHTML = filteredProducts.map(product => `
        <div class="product-card animate-zoom-in" data-category="${product.category}">
            ${product.badge ? `<div class="badge">${product.badge}</div>` : ''}
            <div class="image-container">
                <img src="${product.image}" alt="${product.name}" class="product-image" loading="lazy">
                <div class="product-overlay">
                    <a href="${product.link}" target="_blank" class="overlay-button buy-now-btn" data-product='${JSON.stringify(product).replace(/'/g, "&#39;")}'>
                        <i class="fas fa-shopping-cart"></i>
                        Buy Now
                    </a>
                    <button class="overlay-button quick-view-btn" data-product='${JSON.stringify(product).replace(/'/g, "&#39;")}'>
                        <i class="fas fa-eye"></i>
                        Quick View
                    </button>
                </div>
            </div>
            <div class="product-info">
                <h3 class="product-title">${product.name}</h3>
                <p class="product-description">${product.description}</p>
                <div class="product-price">
                    $${product.price}
                    ${product.originalPrice ? `<span class="discount">$${product.originalPrice}</span>` : ''}
                </div>
                <button class="cta-button add-to-cart animate-pulse" data-product='${JSON.stringify(product).replace(/'/g, "&#39;")}'>
                    Add to Cart
                </button>
            </div>
        </div>
    `).join('');
    
    // Add event listeners to add-to-cart buttons
    document.querySelectorAll('.add-to-cart').forEach(button => {
        button.addEventListener('click', (e) => {
            e.preventDefault();
            const product = JSON.parse(e.target.dataset.product);
            addToCart(product);
        });
    });
    
    // Add event listeners to buy-now buttons
    document.querySelectorAll('.buy-now-btn').forEach(button => {
        button.addEventListener('click', (e) => {
            e.preventDefault();
            const product = JSON.parse(e.target.dataset.product);
            addToCart(product);
            showNotification(`Added ${product.name} to cart!`);
            // Optionally open cart sidebar
            document.getElementById('cart-sidebar').classList.add('active');
            document.querySelector('.overlay').classList.add('active');
        });
    });
    
    // Add event listeners to quick-view buttons
    document.querySelectorAll('.quick-view-btn').forEach(button => {
        button.addEventListener('click', (e) => {
            e.preventDefault();
            const product = JSON.parse(e.target.dataset.product);
            showQuickView(product);
        });
    });
}

// Filter Products
function initializeFilters() {
    const filterButtons = document.querySelectorAll('.filter-btn');
    
    filterButtons.forEach(button => {
        button.addEventListener('click', () => {
            // Remove active class from all buttons
            filterButtons.forEach(btn => btn.classList.remove('active'));
            // Add active class to clicked button
            button.classList.add('active');
            // Filter products
            const filter = button.dataset.filter;
            displayProducts(filter);
        });
    });
}

// Show Quick View Modal
function showQuickView(product) {
    // Create quick view modal
    const quickViewModal = document.createElement('div');
    quickViewModal.className = 'quick-view-modal';
    quickViewModal.innerHTML = `
        <div class="quick-view-container animate-zoom-in">
            <button class="close-quick-view"><i class="fas fa-times"></i></button>
            <div class="quick-view-content">
                <div class="quick-view-image">
                    <img src="${product.image}" alt="${product.name}">
                </div>
                <div class="quick-view-details">
                    <h2>${product.name}</h2>
                    <p class="product-description">${product.description}</p>
                    <div class="product-price">
                        $${product.price}
                        ${product.originalPrice ? `<span class="discount">$${product.originalPrice}</span>` : ''}
                    </div>
                    <div class="quick-view-actions">
                        <button class="cta-button add-to-cart-quick" data-product='${JSON.stringify(product).replace(/'/g, "&#39;")}'>
                            Add to Cart
                        </button>
                        <a href="${product.link}" target="_blank" class="cta-button buy-now-quick">
                            Buy Now
                        </a>
                    </div>
                </div>
            </div>
        </div>
    `;
    
    document.body.appendChild(quickViewModal);
    
    // Add event listeners
    quickViewModal.querySelector('.close-quick-view').addEventListener('click', () => {
        document.body.removeChild(quickViewModal);
    });
    
    quickViewModal.querySelector('.add-to-cart-quick').addEventListener('click', () => {
        addToCart(product);
        showNotification(`Added ${product.name} to cart!`);
        document.body.removeChild(quickViewModal);
    });
    
    // Close on overlay click
    quickViewModal.addEventListener('click', (e) => {
        if (e.target === quickViewModal) {
            document.body.removeChild(quickViewModal);
        }
    });
    
    // Add styles for quick view modal
    const style = document.createElement('style');
    style.textContent = `
        .quick-view-modal {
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
        
        .quick-view-container {
            background: var(--bg-white);
            border-radius: var(--border-radius);
            width: 90%;
            max-width: 800px;
            max-height: 90vh;
            overflow-y: auto;
            position: relative;
        }
        
        .close-quick-view {
            position: absolute;
            top: 15px;
            right: 15px;
            background: none;
            border: none;
            font-size: 1.5rem;
            cursor: pointer;
            color: var(--text-light);
            z-index: 1;
        }
        
        .quick-view-content {
            display: grid;
            grid-template-columns: 1fr 1fr;
            gap: 2rem;
            padding: 2rem;
        }
        
        .quick-view-image img {
            width: 100%;
            border-radius: var(--border-radius);
        }
        
        .quick-view-details h2 {
            margin-bottom: 1rem;
        }
        
        .quick-view-actions {
            display: flex;
            gap: 1rem;
            margin-top: 2rem;
        }
        
        .quick-view-actions .cta-button {
            flex: 1;
        }
        
        @media (max-width: 768px) {
            .quick-view-content {
                grid-template-columns: 1fr;
            }
        }
    `;
    document.head.appendChild(style);
}

// Initialize products when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    displayProducts();
    initializeFilters();
});