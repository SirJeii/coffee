// ===================================
// Philippine Coffee Expo 2026
// Forms JavaScript
// ===================================

// ===================================
// Form Validation Helper Functions
// ===================================
function validateEmail(email) {
  const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return re.test(String(email).toLowerCase());
}

function validatePhone(phone) {
  const re = /^[\d\s\-\+\(\)]+$/;
  return re.test(phone) && phone.replace(/\D/g, '').length >= 10;
}

function showError(input, message) {
  const formGroup = input.closest('.form-group');
  const errorElement = formGroup.querySelector('.error-message') || document.createElement('div');
  
  errorElement.className = 'error-message';
  errorElement.style.color = '#F44336';
  errorElement.style.fontSize = '0.875rem';
  errorElement.style.marginTop = '0.25rem';
  errorElement.textContent = message;
  
  if (!formGroup.querySelector('.error-message')) {
    formGroup.appendChild(errorElement);
  }
  
  input.style.borderColor = '#F44336';
}

function clearError(input) {
  const formGroup = input.closest('.form-group');
  const errorElement = formGroup.querySelector('.error-message');
  
  if (errorElement) {
    errorElement.remove();
  }
  
  input.style.borderColor = '#e0e0e0';
}

function showSuccess(form, message) {
  const successDiv = document.createElement('div');
  successDiv.className = 'alert alert-success';
  successDiv.style.padding = '1rem';
  successDiv.style.marginBottom = '1rem';
  successDiv.style.backgroundColor = '#4CAF50';
  successDiv.style.color = '#fff';
  successDiv.style.borderRadius = '8px';
  successDiv.textContent = message;
  
  form.insertBefore(successDiv, form.firstChild);
  
  setTimeout(() => {
    successDiv.remove();
  }, 5000);
}

function showFormError(form, message) {
  const errorDiv = document.createElement('div');
  errorDiv.className = 'alert alert-error';
  errorDiv.style.padding = '1rem';
  errorDiv.style.marginBottom = '1rem';
  errorDiv.style.backgroundColor = '#F44336';
  errorDiv.style.color = '#fff';
  errorDiv.style.borderRadius = '8px';
  errorDiv.textContent = message;
  
  form.insertBefore(errorDiv, form.firstChild);
  
  setTimeout(() => {
    errorDiv.remove();
  }, 5000);
}

// ===================================
// Contact Form Handler
// ===================================
function initContactForm() {
  const contactForm = document.getElementById('contactForm');
  
  if (!contactForm) return;
  
  contactForm.addEventListener('submit', async function(e) {
    e.preventDefault();
    
    // Get form fields
    const name = document.getElementById('name');
    const email = document.getElementById('email');
    const subject = document.getElementById('subject');
    const message = document.getElementById('message');
    
    // Clear previous errors
    [name, email, subject, message].forEach(field => clearError(field));
    
    let isValid = true;
    
    // Validate name
    if (name.value.trim() === '') {
      showError(name, 'Please enter your name');
      isValid = false;
    }
    
    // Validate email
    if (email.value.trim() === '') {
      showError(email, 'Please enter your email');
      isValid = false;
    } else if (!validateEmail(email.value)) {
      showError(email, 'Please enter a valid email address');
      isValid = false;
    }
    
    // Validate subject
    if (subject.value.trim() === '') {
      showError(subject, 'Please enter a subject');
      isValid = false;
    }
    
    // Validate message
    if (message.value.trim() === '') {
      showError(message, 'Please enter your message');
      isValid = false;
    } else if (message.value.trim().length < 10) {
      showError(message, 'Message must be at least 10 characters long');
      isValid = false;
    }
    
    if (!isValid) return;
    
    // Show loading state
    const submitButton = contactForm.querySelector('button[type="submit"]');
    const originalButtonText = submitButton.textContent;
    submitButton.disabled = true;
    submitButton.innerHTML = '<span class="spinner"></span> Sending...';
    
    // Simulate form submission (replace with actual API call)
    try {
      // Example: Using FormSpree or similar service
      // const response = await fetch('https://formspree.io/f/YOUR_FORM_ID', {
      //   method: 'POST',
      //   headers: {
      //     'Content-Type': 'application/json'
      //   },
      //   body: JSON.stringify({
      //     name: name.value,
      //     email: email.value,
      //     subject: subject.value,
      //     message: message.value
      //   })
      // });
      
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1500));
      
      // Show success message
      showSuccess(contactForm, 'Thank you for your message! We will get back to you soon.');
      
      // Reset form
      contactForm.reset();
      
      // Log to console (for demonstration)
      console.log('Contact Form Submitted:', {
        name: name.value,
        email: email.value,
        subject: subject.value,
        message: message.value,
        timestamp: new Date().toISOString()
      });
      
    } catch (error) {
      showFormError(contactForm, 'Sorry, there was an error sending your message. Please try again.');
      console.error('Form submission error:', error);
    } finally {
      submitButton.disabled = false;
      submitButton.textContent = originalButtonText;
    }
  });
  
  // Real-time validation
  const inputs = contactForm.querySelectorAll('input, textarea, select');
  inputs.forEach(input => {
    input.addEventListener('blur', function() {
      if (this.value.trim() !== '') {
        clearError(this);
      }
    });
  });
}

// ===================================
// Newsletter Subscription Handler
// ===================================
function initNewsletterForm() {
  const newsletterForms = document.querySelectorAll('.newsletter-form');
  
  newsletterForms.forEach(form => {
    form.addEventListener('submit', async function(e) {
      e.preventDefault();
      
      const emailInput = this.querySelector('input[type="email"]');
      const email = emailInput.value.trim();
      
      // Clear previous errors
      clearError(emailInput);
      
      // Validate email
      if (email === '') {
        showError(emailInput, 'Please enter your email');
        return;
      }
      
      if (!validateEmail(email)) {
        showError(emailInput, 'Please enter a valid email address');
        return;
      }
      
      // Show loading state
      const submitButton = this.querySelector('button[type="submit"]');
      const originalButtonText = submitButton.textContent;
      submitButton.disabled = true;
      submitButton.innerHTML = '<span class="spinner"></span>';
      
      try {
        // Simulate API call (replace with actual newsletter service)
        // Example: Mailchimp, SendGrid, etc.
        await new Promise(resolve => setTimeout(resolve, 1000));
        
        // Show success message
        showSuccess(this, 'Successfully subscribed to our newsletter!');
        
        // Reset form
        this.reset();
        
        // Log to console
        console.log('Newsletter Subscription:', {
          email: email,
          timestamp: new Date().toISOString()
        });
        
      } catch (error) {
        showFormError(this, 'Sorry, there was an error. Please try again.');
        console.error('Newsletter subscription error:', error);
      } finally {
        submitButton.disabled = false;
        submitButton.textContent = originalButtonText;
      }
    });
  });
}

// ===================================
// Exhibitor Inquiry Form Handler
// ===================================
function initExhibitorForm() {
  const exhibitorForm = document.getElementById('exhibitorForm');
  
  if (!exhibitorForm) return;
  
  exhibitorForm.addEventListener('submit', async function(e) {
    e.preventDefault();
    
    // Get form fields
    const companyName = document.getElementById('companyName');
    const contactPerson = document.getElementById('contactPerson');
    const email = document.getElementById('exhibitorEmail');
    const phone = document.getElementById('phone');
    const boothSize = document.getElementById('boothSize');
    const inquiryMessage = document.getElementById('inquiryMessage');
    
    // Clear previous errors
    const fields = [companyName, contactPerson, email, phone, boothSize, inquiryMessage];
    fields.forEach(field => clearError(field));
    
    let isValid = true;
    
    // Validate company name
    if (companyName.value.trim() === '') {
      showError(companyName, 'Please enter your company name');
      isValid = false;
    }
    
    // Validate contact person
    if (contactPerson.value.trim() === '') {
      showError(contactPerson, 'Please enter contact person name');
      isValid = false;
    }
    
    // Validate email
    if (email.value.trim() === '') {
      showError(email, 'Please enter your email');
      isValid = false;
    } else if (!validateEmail(email.value)) {
      showError(email, 'Please enter a valid email address');
      isValid = false;
    }
    
    // Validate phone
    if (phone.value.trim() === '') {
      showError(phone, 'Please enter your phone number');
      isValid = false;
    } else if (!validatePhone(phone.value)) {
      showError(phone, 'Please enter a valid phone number');
      isValid = false;
    }
    
    // Validate booth size
    if (boothSize.value === '') {
      showError(boothSize, 'Please select a booth size');
      isValid = false;
    }
    
    if (!isValid) return;
    
    // Show loading state
    const submitButton = exhibitorForm.querySelector('button[type="submit"]');
    const originalButtonText = submitButton.textContent;
    submitButton.disabled = true;
    submitButton.innerHTML = '<span class="spinner"></span> Submitting...';
    
    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1500));
      
      // Show success message
      showSuccess(exhibitorForm, 'Thank you for your inquiry! Our team will contact you within 24-48 hours.');
      
      // Reset form
      exhibitorForm.reset();
      
      // Log to console
      console.log('Exhibitor Inquiry Submitted:', {
        companyName: companyName.value,
        contactPerson: contactPerson.value,
        email: email.value,
        phone: phone.value,
        boothSize: boothSize.value,
        message: inquiryMessage.value,
        timestamp: new Date().toISOString()
      });
      
    } catch (error) {
      showFormError(exhibitorForm, 'Sorry, there was an error submitting your inquiry. Please try again.');
      console.error('Exhibitor form submission error:', error);
    } finally {
      submitButton.disabled = false;
      submitButton.textContent = originalButtonText;
    }
  });
}

// ===================================
// Initialize All Forms
// ===================================
document.addEventListener('DOMContentLoaded', function() {
  initContactForm();
  initNewsletterForm();
  initExhibitorForm();
});

// ===================================
// Export functions for use in other scripts
// ===================================
if (typeof module !== 'undefined' && module.exports) {
  module.exports = {
    validateEmail,
    validatePhone,
    showError,
    clearError,
    showSuccess,
    showFormError
  };
}
