// ROH (Rich Off Hustling) - Shopping Cart System
// Premium cart experience for streetwear drops

class ROHCart {
  constructor() {
    this.items = [];
    this.isOpen = false;
    
    this.loadCart();
    this.init();
  }

  init() {
    this.bindEvents();
    this.updateCartDisplay();
    this.setupProductListeners();
  }

  bindEvents() {
    // Cart icon click - using the correct class selector
    const cartIcon = document.querySelector('.cart-icon');
    if (cartIcon) {
      cartIcon.addEventListener('click', () => this.toggleCart());
    }

    // Close cart
    const cartClose = document.querySelector('.cart-close');
    const cartOverlay = document.getElementById('cart-overlay');
    
    if (cartClose) {
      cartClose.addEventListener('click', () => this.closeCart());
    }
    
    if (cartOverlay) {
      cartOverlay.addEventListener('click', () => this.closeCart());
    }

    // Checkout button
    const checkoutBtn = document.getElementById('cart-checkout');
    if (checkoutBtn) {
      checkoutBtn.addEventListener('click', () => this.handleCheckout());
    }

    // Footer email signup
    const footerSubscribeBtn = document.getElementById('footerSubscribeBtn');
    if (footerSubscribeBtn) {
      footerSubscribeBtn.addEventListener('click', () => this.handleFooterEmailSignup());
    }

    // Listen for add to cart events
    document.addEventListener('addToCart', (e) => this.addToCart(e.detail));
  }

  setupProductListeners() {
    // Add to cart buttons
    const addToCartButtons = document.querySelectorAll('.add-to-cart-btn');
    addToCartButtons.forEach(button => {
      button.addEventListener('click', (e) => {
        const btn = e.target;
        const productId = parseInt(btn.dataset.productId);
        const productName = btn.dataset.productName;
        const productPrice = parseFloat(btn.dataset.productPrice);
        const productImage = btn.dataset.productImage;

        if (productId && productName && productPrice && productImage) {
          const product = {
            id: productId,
            name: productName,
            price: productPrice,
            image: productImage,
            quantity: 1
          };

          this.addToCart(product);
        }
      });
    });
  }

  addToCart(product) {
    // Create unique identifier for product variants (different sizes/colors)
    const variantId = `${product.id}_${product.selectedColor || 'default'}_${product.selectedSize || 'default'}`;
    const existingItem = this.items.find(item => item.variantId === variantId);
    const wasEmpty = this.items.length === 0;
    
    if (existingItem) {
      existingItem.quantity += product.quantity || 1;
    } else {
      this.items.push({
        id: product.id,
        variantId: variantId,
        name: product.name,
        price: product.price,
        image: product.image,
        quantity: product.quantity || 1,
        selectedSize: product.selectedSize,
        selectedColor: product.selectedColor
      });
    }

    this.saveCart();
    this.updateCartDisplay();
    this.showAddedToCartFeedback(product, wasEmpty);
    this.triggerCartAnimation();
    
    // Demo-like features: Show cart preview
    this.showCartPreview();
  }

  removeFromCart(variantId) {
    this.items = this.items.filter(item => item.variantId !== variantId);
    this.saveCart();
    this.updateCartDisplay();
  }

  updateQuantity(variantId, newQuantity) {
    const item = this.items.find(item => item.variantId === variantId);
    if (item) {
      if (newQuantity <= 0) {
        this.removeFromCart(variantId);
      } else {
        item.quantity = newQuantity;
        this.saveCart();
        this.updateCartDisplay();
      }
    }
  }

  updateCartDisplay() {
    this.updateCartIcon();
    this.updateCartDrawer();
  }

  updateCartIcon() {
    const cartIcon = document.querySelector('.cart-icon');
    const cartCount = document.querySelector('.cart-count');
    
    const totalItems = this.items.reduce((sum, item) => sum + item.quantity, 0);
    
    if (cartCount) {
      const previousCount = parseInt(cartCount.textContent) || 0;
      cartCount.textContent = totalItems;
      cartCount.classList.toggle('show', totalItems > 0);
      
      // Animate count change
      if (totalItems > previousCount) {
        this.animateCartCount();
      }
    }

    if (cartIcon) {
      cartIcon.classList.toggle('has-items', totalItems > 0);
    }
  }

  updateCartDrawer() {
    const cartItems = document.getElementById('cart-items');
    const cartTotal = document.getElementById('cart-total');

    if (!cartItems) return;

    // Clear existing items
    cartItems.innerHTML = '';

    if (this.items.length === 0) {
      // Show empty state
      cartItems.innerHTML = `
        <div class="cart-empty">
          <div class="cart-empty-icon">💼</div>
          <p>Your arsenal is empty</p>
          <p class="cart-empty-subtitle">Time to invest in your success</p>
        </div>
      `;
    } else {
      // Show items
      this.items.forEach(item => {
        const itemElement = this.createCartItemElement(item);
        cartItems.appendChild(itemElement);
      });

      // Update total
      if (cartTotal) {
        const total = this.getCartTotal();
        cartTotal.textContent = total.toFixed(2);
      }
    }
  }

  createCartItemElement(item) {
    const itemDiv = document.createElement('div');
    itemDiv.className = 'cart-item';
    
    // Display size and color info if available
    let itemDetails = '';
    if (item.selectedColor && item.selectedSize) {
      itemDetails = `<div class="cart-item-details">${item.selectedColor} • Size ${item.selectedSize}</div>`;
    } else if (item.selectedColor) {
      itemDetails = `<div class="cart-item-details">${item.selectedColor}</div>`;
    } else if (item.selectedSize) {
      itemDetails = `<div class="cart-item-details">Size ${item.selectedSize}</div>`;
    }
    
    itemDiv.innerHTML = `
      <img src="${item.image}" alt="${item.name}" class="cart-item-image" />
      <div class="cart-item-info">
        <div class="cart-item-name">${item.name}</div>
        ${itemDetails}
        <div class="cart-item-price">$${item.price}</div>
      </div>
      <div class="cart-item-controls">
        <button class="quantity-btn" onclick="rohCart.updateQuantity('${item.variantId}', ${item.quantity - 1})">-</button>
        <span class="quantity-display">${item.quantity}</span>
        <button class="quantity-btn" onclick="rohCart.updateQuantity('${item.variantId}', ${item.quantity + 1})">+</button>
      </div>
    `;
    return itemDiv;
  }

  getCartTotal() {
    return this.items.reduce((total, item) => total + (item.price * item.quantity), 0);
  }

  toggleCart() {
    if (this.isOpen) {
      this.closeCart();
    } else {
      this.openCart();
    }
  }

  openCart() {
    const cartDrawer = document.getElementById('cart-drawer');
    const cartOverlay = document.getElementById('cart-overlay');

    if (cartDrawer) cartDrawer.classList.add('open');
    if (cartOverlay) cartOverlay.classList.add('show');

    this.isOpen = true;
    
    // Prevent body scroll
    document.body.style.overflow = 'hidden';
  }

  closeCart() {
    const cartDrawer = document.getElementById('cart-drawer');
    const cartOverlay = document.getElementById('cart-overlay');

    if (cartDrawer) cartDrawer.classList.remove('open');
    if (cartOverlay) cartOverlay.classList.remove('show');

    this.isOpen = false;
    
    // Restore body scroll
    document.body.style.overflow = '';
  }

  handleCheckout() {
    if (this.items.length === 0) return;

    // Create checkout data
    const checkoutData = {
      items: this.items,
      total: this.getCartTotal(),
      timestamp: Date.now()
    };

    // Store checkout data
    localStorage.setItem('roh_checkout', JSON.stringify(checkoutData));

    // Show checkout message
    this.showToast('Redirecting to secure checkout... Your gear awaits!');

    // Simulate checkout redirect (replace with actual payment integration)
    setTimeout(() => {
      // In a real implementation, redirect to Stripe/payment processor
      alert('Checkout functionality would redirect to payment processor (Stripe, etc.)');
      console.log('Checkout data:', checkoutData);
    }, 2000);
  }

  handleFooterEmailSignup() {
    const emailInput = document.getElementById('footerEmailInput');
    const email = emailInput.value.trim();

    if (this.isValidEmail(email)) {
      // Store email
      this.storeEmail(email);
      
      // Clear input
      emailInput.value = '';
      
      // Show success
      this.showToast('Welcome to the movement! You\'ll be first to access new ROH drops.');
    } else {
      this.showToast('Please enter a valid email address.');
    }
  }

  showAddedToCartFeedback(product, wasEmpty) {
    // Minimalistic thank you message
    const message = 'Thank you';
    
    this.showMinimalisticToast(message);
    
    // Subtle product card feedback - just a brief highlight
    const productCards = document.querySelectorAll('.product-card');
    productCards.forEach(card => {
      const cardId = card.dataset.productId;
      if (parseInt(cardId) === product.id) {
        // Subtle visual feedback
        card.classList.add('added-to-cart');
        
        setTimeout(() => {
          card.classList.remove('added-to-cart');
        }, 800);
      }
    });
  }

  showMinimalisticToast(message) {
    // Remove existing toast
    const existingToast = document.querySelector('.roh-success-popup');
    if (existingToast) {
      existingToast.remove();
    }

    // Create elegant right-side pop-up
    const popup = document.createElement('div');
    popup.className = 'roh-success-popup';
    
    // Create inner content with subtle animation
    popup.innerHTML = `
      <div class="success-content">
        <div class="success-icon">✓</div>
        <div class="success-text">Thank you!</div>
      </div>
    `;
    
    // Elegant, minimalistic styling that matches ROH aesthetic
    popup.style.cssText = `
      position: fixed;
      top: 80px;
      right: -300px;
      background: rgba(0, 0, 0, 0.95);
      color: rgba(255, 255, 255, 0.95);
      padding: 16px 20px;
      border-radius: 2px;
      font-family: system-ui, -apple-system, sans-serif;
      z-index: 10000;
      transition: all 0.4s cubic-bezier(0.4, 0, 0.2, 1);
      pointer-events: none;
      backdrop-filter: blur(20px);
      -webkit-backdrop-filter: blur(20px);
      border: 1px solid rgba(255, 255, 255, 0.08);
      box-shadow: 0 8px 32px rgba(0, 0, 0, 0.4);
      min-width: 140px;
    `;

    // Style the inner content
    const successContent = popup.querySelector('.success-content');
    successContent.style.cssText = `
      display: flex;
      align-items: center;
      gap: 10px;
    `;

    const successIcon = popup.querySelector('.success-icon');
    successIcon.style.cssText = `
      width: 18px;
      height: 18px;
      background: rgba(255, 255, 255, 0.1);
      border-radius: 50%;
      display: flex;
      align-items: center;
      justify-content: center;
      font-size: 10px;
      font-weight: 600;
      color: rgba(255, 255, 255, 0.9);
      flex-shrink: 0;
    `;

    const successText = popup.querySelector('.success-text');
    successText.style.cssText = `
      font-size: 0.85rem;
      font-weight: 400;
      letter-spacing: 0.02em;
      color: rgba(255, 255, 255, 0.9);
    `;

    document.body.appendChild(popup);

    // Slide in from right
    setTimeout(() => {
      popup.style.right = '20px';
    }, 50);

    // Auto-hide after 2.5 seconds
    setTimeout(() => {
      popup.style.right = '-300px';
      popup.style.opacity = '0';
      
      setTimeout(() => {
        if (popup.parentNode) {
          popup.parentNode.removeChild(popup);
        }
      }, 400);
    }, 2500);
  }

  triggerCartAnimation() {
    const cartIcon = document.querySelector('.cart-icon');
    if (cartIcon) {
      cartIcon.style.animation = 'none';
      setTimeout(() => {
        cartIcon.style.animation = 'torchIgnite 0.6s ease-out';
      }, 10);
    }
  }

  showToast(message, type = 'info') {
    // Remove existing toast
    const existingToast = document.querySelector('.toast');
    if (existingToast) {
      existingToast.remove();
    }

    // Create new toast with enhanced styling
    const toast = document.createElement('div');
    toast.className = `toast toast-${type}`;
    toast.innerHTML = `
      <div class="toast-content">
        <span class="toast-message">${message}</span>
        <button class="toast-close" onclick="this.parentNode.parentNode.remove()">&times;</button>
      </div>
    `;
    
    // Enhanced toast styling
    toast.style.cssText = `
      position: fixed;
      top: 20px;
      right: 20px;
      background: ${type === 'success' ? 'linear-gradient(135deg, #228B22, #006400)' : 'linear-gradient(135deg, #DC143C, #B22222)'};
      color: white;
      padding: 16px 20px;
      border-radius: 8px;
      box-shadow: 0 8px 32px rgba(0, 0, 0, 0.3);
      z-index: 10000;
      transform: translateX(100%);
      transition: transform 0.3s cubic-bezier(0.4, 0, 0.2, 1);
      max-width: 350px;
      border: 1px solid rgba(255, 255, 255, 0.2);
    `;

    document.body.appendChild(toast);

    // Show toast with slide animation
    setTimeout(() => {
      toast.style.transform = 'translateX(0)';
    }, 100);

    // Hide toast
    setTimeout(() => {
      toast.style.transform = 'translateX(100%)';
      setTimeout(() => {
        if (toast.parentNode) {
          toast.parentNode.removeChild(toast);
        }
      }, 300);
    }, 4000);
  }

  storeEmail(email) {
    const existingEmails = JSON.parse(localStorage.getItem('roh_emails') || '[]');
    if (!existingEmails.includes(email)) {
      existingEmails.push(email);
      localStorage.setItem('roh_emails', JSON.stringify(existingEmails));
    }
  }

  isValidEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
  }

  saveCart() {
    localStorage.setItem('roh_cart', JSON.stringify(this.items));
  }

  loadCart() {
    const savedCart = localStorage.getItem('roh_cart');
    if (savedCart) {
      this.items = JSON.parse(savedCart);
    }
  }

  clearCart() {
    this.items = [];
    this.saveCart();
    this.updateCartDisplay();
  }

  showCartPreview() {
    // Show a brief preview of the cart without fully opening it
    const cartDrawer = document.getElementById('cart-drawer');
    if (cartDrawer && !this.isOpen) {
      // Quick preview animation
      cartDrawer.style.right = '-300px';
      cartDrawer.classList.add('preview');
      
      setTimeout(() => {
        cartDrawer.style.right = '-400px';
        cartDrawer.classList.remove('preview');
      }, 1500);
    }
  }

  // Enhanced cart count animation
  animateCartCount() {
    const cartCount = document.querySelector('.cart-count');
    if (cartCount) {
      cartCount.style.animation = 'none';
      setTimeout(() => {
        cartCount.style.animation = 'countPulse 0.6s ease-out';
      }, 10);
    }
  }
}

// Initialize cart globally
let rohCart;

document.addEventListener('DOMContentLoaded', () => {
  rohCart = new ROHCart();
  window.rohCart = rohCart; // Make globally accessible
  console.log('[ROH] Shopping cart system initialized');
});
