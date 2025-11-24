// Emerald Stay - Main JavaScript

// Form validation
(function() {
  'use strict';

  // Get all forms that need validation
  const forms = document.querySelectorAll('.needs-validation, #simulatorForm');

  // Loop over them and prevent submission if invalid
  Array.from(forms).forEach(function(form) {
    form.addEventListener('submit', function(event) {
      if (!form.checkValidity()) {
        event.preventDefault();
        event.stopPropagation();
      }

      form.classList.add('was-validated');
    }, false);
  });
})();

// Format number inputs
const numberInputs = document.querySelectorAll('input[type="number"]');
numberInputs.forEach(input => {
  input.addEventListener('input', function(e) {
    // Remove any non-numeric characters except decimal point
    this.value = this.value.replace(/[^\d.]/g, '');
    
    // Prevent multiple decimal points
    const parts = this.value.split('.');
    if (parts.length > 2) {
      this.value = parts[0] + '.' + parts.slice(1).join('');
    }
  });
});

// Email validation
const emailInputs = document.querySelectorAll('input[type="email"]');
emailInputs.forEach(input => {
  input.addEventListener('blur', function() {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (this.value && !emailRegex.test(this.value)) {
      this.classList.add('is-invalid');
    } else {
      this.classList.remove('is-invalid');
    }
  });
});

// Smooth scroll for anchor links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function(e) {
    const target = document.querySelector(this.getAttribute('href'));
    if (target) {
      e.preventDefault();
      target.scrollIntoView({
        behavior: 'smooth',
        block: 'start'
      });
    }
  });
});

// Add loading state to submit buttons
const submitButtons = document.querySelectorAll('button[type="submit"]');
submitButtons.forEach(button => {
  button.closest('form')?.addEventListener('submit', function() {
    button.disabled = true;
    const originalText = button.innerHTML;
    button.innerHTML = '<i class="fas fa-spinner fa-spin me-2"></i>Processing...';
    
    // Re-enable after 10 seconds as fallback
    setTimeout(() => {
      button.disabled = false;
      button.innerHTML = originalText;
    }, 10000);
  });
});

// Auto-hide alerts after 5 seconds
const alerts = document.querySelectorAll('.alert:not(.alert-permanent)');
alerts.forEach(alert => {
  setTimeout(() => {
    const bsAlert = new bootstrap.Alert(alert);
    bsAlert.close();
  }, 5000);
});

// Number formatting for display
function formatCurrency(value) {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'EUR',
    minimumFractionDigits: 2,
    maximumFractionDigits: 2
  }).format(value);
}

function formatPercentage(value) {
  return new Intl.NumberFormat('en-US', {
    style: 'percent',
    minimumFractionDigits: 2,
    maximumFractionDigits: 2
  }).format(value / 100);
}

// Real-time calculation preview (optional)
function calculatePreview() {
  const purchasePrice = parseFloat(document.getElementById('purchasePrice')?.value) || 0;
  const monthlyRent = parseFloat(document.getElementById('monthlyRent')?.value) || 0;
  const annualRentalFee = parseFloat(document.getElementById('annualRentalFee')?.value) || 0;

  if (purchasePrice > 0 && monthlyRent > 0) {
    const annualRent = monthlyRent * 12;
    const grossYield = (annualRent / purchasePrice) * 100;
    
    // You could display a preview here
    console.log('Gross Yield Preview:', grossYield.toFixed(2) + '%');
  }
}

// Add event listeners for real-time preview
const calculationInputs = ['purchasePrice', 'monthlyRent', 'annualRentalFee'];
calculationInputs.forEach(id => {
  const element = document.getElementById(id);
  if (element) {
    element.addEventListener('input', calculatePreview);
  }
});

// Add fade-in animation to elements when they come into view
const observerOptions = {
  threshold: 0.1,
  rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver(function(entries) {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('fade-in');
      observer.unobserve(entry.target);
    }
  });
}, observerOptions);

// Observe all cards and feature elements
document.querySelectorAll('.card, .feature-card, .stat-card').forEach(el => {
  observer.observe(el);
});

// Back to top button (if needed)
let backToTopButton = document.getElementById('backToTop');
if (backToTopButton) {
  window.addEventListener('scroll', function() {
    if (window.pageYOffset > 300) {
      backToTopButton.style.display = 'block';
    } else {
      backToTopButton.style.display = 'none';
    }
  });

  backToTopButton.addEventListener('click', function(e) {
    e.preventDefault();
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  });
}

// Print functionality enhancement
window.addEventListener('beforeprint', function() {
  document.body.classList.add('printing');
});

window.addEventListener('afterprint', function() {
  document.body.classList.remove('printing');
});

// Console welcome message
console.log('%cEmerald Stay 🏠', 'color: #10b981; font-size: 24px; font-weight: bold;');
console.log('%cNet Yield Return Simulator', 'color: #374151; font-size: 14px;');
console.log('%cBuilt with Node.js, Express, MongoDB & Bootstrap 5', 'color: #6b7280; font-size: 12px;');

// Export functions for use in other scripts
if (typeof module !== 'undefined' && module.exports) {
  module.exports = {
    formatCurrency,
    formatPercentage,
    calculatePreview
  };
}

