// Authentication functionality
document.addEventListener('DOMContentLoaded', function() {
    const loginBtn = document.getElementById('login-btn');
    const authModal = document.getElementById('auth-modal');
    const closeAuth = document.getElementById('close-auth');
    const authTabs = document.querySelectorAll('.auth-tab');
    const authForms = document.querySelectorAll('.auth-form');
    const authTitle = document.getElementById('auth-title');
    const loginForm = document.getElementById('login-form');
    const signupForm = document.getElementById('signup-form');
    
    // Open auth modal
    loginBtn.addEventListener('click', () => {
        authModal.style.display = 'flex';
        document.body.style.overflow = 'hidden';
    });
    
    // Close auth modal
    closeAuth.addEventListener('click', () => {
        authModal.style.display = 'none';
        document.body.style.overflow = 'auto';
    });
    
    // Close modal when clicking outside
    authModal.addEventListener('click', (e) => {
        if (e.target === authModal) {
            authModal.style.display = 'none';
            document.body.style.overflow = 'auto';
        }
    });
    
    // Switch between login and signup tabs
    authTabs.forEach(tab => {
        tab.addEventListener('click', () => {
            const tabName = tab.dataset.tab;
            
            // Update active tab
            authTabs.forEach(t => t.classList.remove('active'));
            tab.classList.add('active');
            
            // Update active form
            authForms.forEach(form => form.classList.remove('active'));
            document.getElementById(`${tabName}-form`).classList.add('active');
            
            // Update title
            authTitle.textContent = tabName === 'login' ? 'Login' : 'Sign Up';
        });
    });
    
    // Handle login form submission
    loginForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const email = document.getElementById('login-email').value;
        const password = document.getElementById('login-password').value;
        
        // Simple validation
        if (!email || !password) {
            showNotification('Please fill in all fields');
            return;
        }
        
        // In a real application, this would make an API call
        simulateAuth('login', { email, password });
    });
    
    // Handle signup form submission
    signupForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const name = document.getElementById('signup-name').value;
        const email = document.getElementById('signup-email').value;
        const password = document.getElementById('signup-password').value;
        const phone = document.getElementById('signup-phone').value;
        
        // Simple validation
        if (!name || !email || !password) {
            showNotification('Please fill in all required fields');
            return;
        }
        
        // In a real application, this would make an API call
        simulateAuth('signup', { name, email, password, phone });
    });
    
    // Simulate authentication (replace with real API calls)
    function simulateAuth(type, data) {
        // Show loading state
        const submitBtn = document.querySelector('.auth-submit');
        const originalText = submitBtn.textContent;
        submitBtn.textContent = 'Processing...';
        submitBtn.disabled = true;
        
        // Simulate API call delay
        setTimeout(() => {
            if (type === 'login') {
                // For demo purposes, always succeed
                showNotification('Login successful!');
                loginBtn.textContent = 'My Account';
                authModal.style.display = 'none';
                document.body.style.overflow = 'auto';
                
                // Store user session (in a real app, this would be a token)
                localStorage.setItem('user', JSON.stringify({
                    name: 'Demo User',
                    email: data.email
                }));
            } else {
                // For demo purposes, always succeed
                showNotification('Account created successfully!');
                authModal.style.display = 'none';
                document.body.style.overflow = 'auto';
                
                // Switch to login tab for next time
                authTabs[0].click();
            }
            
            // Reset form
            loginForm.reset();
            signupForm.reset();
            
            // Reset button
            submitBtn.textContent = originalText;
            submitBtn.disabled = false;
        }, 1500);
    }
    
    // Check if user is already logged in
    const user = localStorage.getItem('user');
    if (user) {
        const userData = JSON.parse(user);
        loginBtn.textContent = userData.name.split(' ')[0]; // Show first name
    }
});

// Show notification (reuse from cart.js)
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