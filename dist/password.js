// ROH (Rich Off Hustling) - Password Gate System
// Refined access control for exclusive streetwear drops

class ROHPasswordGate {
  constructor() {
    this.correctPassword = 'hustle 2025';
    this.emailSubscribers = [];
    
    this.init();
  }

  init() {
    this.bindEvents();
    this.checkExistingAccess();
  }

  bindEvents() {
    const subscribeBtn = document.getElementById('teaser-email-btn');
    const enterBtn = document.getElementById('teaser-password-btn');
    const emailInput = document.getElementById('teaser-email');
    const passwordInput = document.getElementById('teaser-password');

    // Subscribe button
    if (subscribeBtn) {
      subscribeBtn.addEventListener('click', () => this.handleEmailSubscription());
    }

    // Enter button
    if (enterBtn) {
      enterBtn.addEventListener('click', () => this.handlePasswordEntry());
    }

    // Enter key support
    if (emailInput) {
      emailInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') this.handleEmailSubscription();
      });
    }

    if (passwordInput) {
      passwordInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') this.handlePasswordEntry();
      });
    }
  }

  async handleEmailSubscription() {
    const emailInput = document.getElementById('teaser-email');
    const email = emailInput.value.trim();

    if (!this.isValidEmail(email)) {
      this.showError('INVALID EMAIL FORMAT');
      this.shakeElement(emailInput);
      return;
    }

    // Store email locally
    this.storeEmail(email);

    // Show success message and transition to password
    this.showSuccessMessage('EMAIL SECURED. ENTER ACCESS CODE.');
    
    setTimeout(() => {
      this.showPasswordSection();
    }, 1500);
  }

  handlePasswordEntry() {
    const passwordInput = document.getElementById('teaser-password');
    const password = passwordInput.value.trim().toLowerCase();

    if (password === this.correctPassword.toLowerCase()) {
      this.grantAccess();
    } else {
      this.showError('ACCESS DENIED - INVALID CODE');
      this.shakeElement(passwordInput);
      passwordInput.value = '';
    }
  }

  showPasswordSection() {
    const emailSection = document.querySelector('.refined-email-section');
    const passwordSection = document.querySelector('.refined-password-section');

    if (emailSection) {
      emailSection.style.opacity = '0';
      setTimeout(() => {
        emailSection.style.display = 'none';
      }, 300);
    }
    
    if (passwordSection) {
      passwordSection.style.display = 'flex';
      passwordSection.style.opacity = '0';
      setTimeout(() => {
        passwordSection.style.opacity = '1';
      }, 350);
    }

    // Focus password input after transition
    const passwordInput = document.getElementById('teaser-password');
    if (passwordInput) {
      setTimeout(() => passwordInput.focus(), 400);
    }
  }

  grantAccess() {
    // Store access token to prevent re-authentication during this session
    sessionStorage.setItem('roh_access_granted', 'true');
    sessionStorage.setItem('roh_access_time', Date.now().toString());
    
    // Show immediate success animation
    this.showSuccessMessage('ACCESS GRANTED - WELCOME TO THE MOVEMENT');

    // Immediate seamless transition - minimal delay for success message
    setTimeout(() => {
      this.hidePasswordGate();
      this.showStoreContent();
    }, 300); // Much faster transition for immediate feel
  }

  hidePasswordGate() {
    const passwordGate = document.getElementById('teaser-gate');
    if (passwordGate) {
      passwordGate.style.opacity = '0';
      setTimeout(() => {
        passwordGate.style.display = 'none';
      }, 300); // Faster fade out for seamless feel
    }
  }

  showStoreContent() {
    const storeContent = document.getElementById('store-content');
    const passwordGate = document.getElementById('teaser-gate');
    
    if (storeContent) {
      // Add access-granted class to override CSS security rules
      storeContent.classList.add('access-granted');
      
      // Force override the CSS !important rules with JavaScript
      storeContent.style.setProperty('display', 'block', 'important');
      storeContent.style.setProperty('visibility', 'visible', 'important');
      storeContent.style.setProperty('opacity', '0', 'important');
      
      // Also ensure password gate is completely hidden
      if (passwordGate) {
        passwordGate.style.setProperty('display', 'none', 'important');
        passwordGate.style.setProperty('visibility', 'hidden', 'important');
        passwordGate.style.setProperty('opacity', '0', 'important');
      }
      
      // Immediate fade in for seamless experience
      setTimeout(() => {
        storeContent.style.setProperty('opacity', '1', 'important');
        
        // Smooth scroll to products section for immediate engagement
        const productsSection = document.getElementById('products');
        if (productsSection) {
          productsSection.scrollIntoView({ 
            behavior: 'smooth', 
            block: 'start' 
          });
        }
      }, 50); // Reduced from 100ms for more immediate feel
    }
  }

  checkExistingAccess() {
    // Check if user has already been granted access in this session
    const hasAccess = sessionStorage.getItem('roh_access_granted');
    const accessTime = sessionStorage.getItem('roh_access_time');
    
    // If access was granted in this session, show store content immediately
    if (hasAccess === 'true' && accessTime) {
      this.hidePasswordGate();
      this.showStoreContent();
      return;
    }
    
    // Clear old/expired access tokens (but keep current session if valid)
    localStorage.removeItem('roh_access');
    localStorage.removeItem('roh_access_expires');
    localStorage.removeItem('roh_session');
    
    // Clear any browser-cached authentication
    if ('caches' in window) {
      caches.keys().then(names => {
        names.forEach(name => {
          if (name.includes('roh')) {
            caches.delete(name);
          }
        });
      });
    }
    
    // Show password gate for new users
    const passwordGate = document.getElementById('teaser-gate');
    const storeContent = document.getElementById('store-content');
    
    if (passwordGate) {
      passwordGate.style.display = 'flex';
      passwordGate.style.opacity = '1';
    }
    
    if (storeContent) {
      storeContent.classList.remove('access-granted');
      storeContent.style.setProperty('display', 'none', 'important');
      storeContent.style.setProperty('visibility', 'hidden', 'important');
      storeContent.style.setProperty('opacity', '0', 'important');
    }
    
    // Auto-focus email input for first step
    setTimeout(() => {
      const emailInput = document.getElementById('teaser-email');
      if (emailInput) {
        emailInput.focus();
      }
    }, 100);
  }

  clearAllAuthData() {
    // Clear all possible authentication-related storage
    const authKeys = [
      'roh_access', 'roh_access_expires', 'roh_session', 'roh_token',
      'access_token', 'auth_token', 'session_token', 'user_session'
    ];
    
    authKeys.forEach(key => {
      localStorage.removeItem(key);
      sessionStorage.removeItem(key);
    });
    
    // Clear any cookies that might store auth data
    document.cookie.split(";").forEach(cookie => {
      const eqPos = cookie.indexOf("=");
      const name = eqPos > -1 ? cookie.substr(0, eqPos).trim() : cookie.trim();
      if (name.toLowerCase().includes('auth') || name.toLowerCase().includes('session') || name.toLowerCase().includes('token')) {
        document.cookie = name + "=;expires=Thu, 01 Jan 1970 00:00:00 GMT;path=/";
      }
    });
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

  showError(message) {
    const errorElement = document.getElementById('accessError');
    if (errorElement) {
      errorElement.textContent = message;
      errorElement.style.display = 'block';
      
      setTimeout(() => {
        errorElement.style.display = 'none';
      }, 3000);
    }
  }

  showSuccessMessage(message) {
    // Create temporary success message
    const successDiv = document.createElement('div');
    successDiv.className = 'access-success';
    successDiv.textContent = message;
    successDiv.style.cssText = `
      color: var(--accent-red);
      font-family: 'Courier New', 'Consolas', monospace;
      font-size: 0.9rem;
      font-weight: 600;
      text-transform: uppercase;
      letter-spacing: 0.1em;
      margin-top: 1rem;
      text-align: center;
      animation: successPulse 1s ease-in-out;
    `;

    const gateContent = document.querySelector('.refined-gate-content');
    if (gateContent) {
      gateContent.appendChild(successDiv);
      
      setTimeout(() => {
        if (successDiv.parentNode) {
          successDiv.parentNode.removeChild(successDiv);
        }
      }, 2000);
    }
  }

  shakeElement(element) {
    if (element) {
      element.classList.add('shake-animation');
      setTimeout(() => {
        element.classList.remove('shake-animation');
      }, 600);
    }
  }
}

// Initialize immediately when script loads AND when DOM is ready
// This ensures the password gate shows as early as possible
(function() {
  // Immediate initialization to show password gate ASAP
  const immediateInit = () => {
    // Force hide store content immediately
    const storeContent = document.getElementById('store-content');
    if (storeContent) {
      storeContent.classList.remove('access-granted');
      storeContent.style.setProperty('display', 'none', 'important');
      storeContent.style.setProperty('visibility', 'hidden', 'important');
      storeContent.style.setProperty('opacity', '0', 'important');
    }
    
    // Force show password gate immediately
    const passwordGate = document.getElementById('teaser-gate');
    if (passwordGate) {
      passwordGate.style.display = 'flex';
      passwordGate.style.opacity = '1';
    }
  };
  
  // Run immediately if elements exist
  if (document.getElementById('teaser-gate') || document.getElementById('store-content')) {
    immediateInit();
  }
  
  // Also run when DOM is ready for full initialization
  document.addEventListener('DOMContentLoaded', () => {
    window.rohPasswordGate = new ROHPasswordGate();
  });
  
  // Run on page visibility change to check access (but don't force clear)
  document.addEventListener('visibilitychange', () => {
    if (!document.hidden) {
      // User returned to tab - check access status
      setTimeout(() => {
        const passwordGateInstance = window.rohPasswordGate;
        if (passwordGateInstance && typeof passwordGateInstance.checkExistingAccess === 'function') {
          passwordGateInstance.checkExistingAccess();
        }
      }, 100);
    }
  });
})();
