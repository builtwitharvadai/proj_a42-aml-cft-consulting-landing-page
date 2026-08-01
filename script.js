'use strict';

/* ============================================================
 * AML/CFT Consulting Landing Page — Interactive Behaviors
 * ------------------------------------------------------------
 * Client-side enhancements: smooth in-page navigation, real-time
 * form validation, and accessible submission feedback. Written
 * as vanilla ES2015+ for broad browser compatibility.
 * ============================================================ */

(function () {
  /* ----------------------------------------------------------
   * 1. Smooth Scrolling for In-Page Navigation Links
   * ---------------------------------------------------------- */
  const navLinks = document.querySelectorAll('nav a[href^="#"]');
  navLinks.forEach((link) => {
    link.addEventListener('click', (event) => {
      const href = link.getAttribute('href');
      if (!href || href === '#') return;

      const target = document.querySelector(href);
      if (!target) return;

      event.preventDefault();
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
  });

  /* ----------------------------------------------------------
   * 2. Form Validation Helpers
   * ---------------------------------------------------------- */
  const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  const PHONE_RE = /^[\+]?[(]?[0-9]{1,4}[)]?[-\s\.]?[(]?[0-9]{1,4}[)]?[-\s\.]?[0-9]{1,9}$/;

  function validateEmail(email) {
    return EMAIL_RE.test(String(email || '').trim());
  }

  function validatePhone(phone) {
    const value = String(phone || '').trim();
    if (value === '') return true; // Phone is optional
    return PHONE_RE.test(value);
  }

  function checkRequired(value) {
    return String(value || '').trim() !== '';
  }

  /* ----------------------------------------------------------
   * 3. Error Message UI Helpers
   * ---------------------------------------------------------- */
  function errorId(input) {
    return (input.id || input.name || 'field') + '-error';
  }

  function showError(input, message) {
    if (!input) return;
    input.classList.add('invalid');
    input.setAttribute('aria-invalid', 'true');

    const id = errorId(input);
    let errorEl = document.getElementById(id);
    if (!errorEl) {
      errorEl = document.createElement('span');
      errorEl.id = id;
      errorEl.className = 'error-message';
      errorEl.setAttribute('role', 'alert');
      if (input.parentNode) {
        input.parentNode.insertBefore(errorEl, input.nextSibling);
      }
    }
    errorEl.textContent = message;

    const describedBy = input.getAttribute('aria-describedby');
    if (!describedBy || describedBy.indexOf(id) === -1) {
      input.setAttribute('aria-describedby', describedBy ? describedBy + ' ' + id : id);
    }
  }

  function clearError(input) {
    if (!input) return;
    input.classList.remove('invalid');
    input.setAttribute('aria-invalid', 'false');

    const id = errorId(input);
    const errorEl = document.getElementById(id);
    if (errorEl && errorEl.parentNode) {
      errorEl.parentNode.removeChild(errorEl);
    }

    const describedBy = input.getAttribute('aria-describedby');
    if (describedBy) {
      const remaining = describedBy.split(/\s+/).filter((token) => token && token !== id).join(' ');
      if (remaining) {
        input.setAttribute('aria-describedby', remaining);
      } else {
        input.removeAttribute('aria-describedby');
      }
    }
  }

  /* ----------------------------------------------------------
   * 4. Per-Field Validation
   * ---------------------------------------------------------- */
  function validateField(input) {
    if (!input || input.name === '_gotcha') return true;

    const value = input.value;
    const type = (input.getAttribute('type') || '').toLowerCase();
    const isRequired = input.hasAttribute('required');

    if (isRequired && !checkRequired(value)) {
      showError(input, 'This field is required.');
      return false;
    }

    if (type === 'email' && checkRequired(value) && !validateEmail(value)) {
      showError(input, 'Please enter a valid email address.');
      return false;
    }

    if (type === 'tel' && !validatePhone(value)) {
      showError(input, 'Please enter a valid phone number.');
      return false;
    }

    clearError(input);
    return true;
  }

  /* ----------------------------------------------------------
   * 5. Form Wiring: Real-Time + Submit Handling
   * ---------------------------------------------------------- */
  const form = document.querySelector('form.contact-form') || document.querySelector('form');
  if (!form) {
    return;
  }

  const fields = Array.from(form.querySelectorAll('input, textarea')).filter(
    (el) => el.name !== '_gotcha' && el.type !== 'hidden'
  );

  fields.forEach((field) => {
    field.addEventListener('blur', () => {
      validateField(field);
    });
    field.addEventListener('input', () => {
      if (field.classList.contains('invalid')) {
        clearError(field);
      }
    });
  });

  function clearFormFeedback() {
    const existing = form.querySelectorAll('.success-message, .form-error-message');
    existing.forEach((el) => {
      if (el.parentNode) el.parentNode.removeChild(el);
    });
  }

  function showFormMessage(text, variant) {
    clearFormFeedback();
    const div = document.createElement('div');
    div.className = variant === 'success' ? 'success-message' : 'form-error-message';
    div.setAttribute('role', variant === 'success' ? 'status' : 'alert');
    div.setAttribute('aria-live', 'polite');
    div.textContent = text;
    form.appendChild(div);
  }

  form.addEventListener('submit', async (event) => {
    event.preventDefault();

    // Validate all fields
    let allValid = true;
    fields.forEach((field) => {
      if (!validateField(field)) {
        allValid = false;
      }
    });

    // Honeypot: silently reject if filled
    const honeypot = form.querySelector('[name="_gotcha"]');
    if (honeypot && honeypot.value.trim() !== '') {
      return;
    }

    if (!allValid) {
      return;
    }

    const submitButton = form.querySelector('button[type="submit"]');
    const originalText = submitButton ? submitButton.textContent : '';

    if (submitButton) {
      submitButton.disabled = true;
      submitButton.setAttribute('aria-busy', 'true');
      submitButton.textContent = 'Sending...';
    }

    const action = form.getAttribute('action') || '';
    const endpointConfigured = action && action.indexOf('YOUR_FORM_ID') === -1;

    try {
      if (!endpointConfigured) {
        throw new Error('Form endpoint is not configured.');
      }

      const response = await fetch(action, {
        method: 'POST',
        body: new FormData(form),
        headers: { Accept: 'application/json' },
      });

      if (response.ok) {
        showFormMessage(
          'Thank you. Your consultation request has been received — we will follow up within 24 hours.',
          'success'
        );
        form.reset();
        fields.forEach((field) => clearError(field));
      } else {
        showFormMessage(
          'Something went wrong while submitting the form. Please try again or email us directly.',
          'error'
        );
      }
    } catch (error) {
      console.error('Form submission failed:', error);
      showFormMessage(
        'We could not submit your request right now. Please try again shortly or email us directly.',
        'error'
      );
    } finally {
      if (submitButton) {
        submitButton.disabled = false;
        submitButton.removeAttribute('aria-busy');
        submitButton.textContent = originalText;
      }
    }
  });
})();

/* ============================================================
 * 6. Mobile Navigation Menu Toggle
 * ------------------------------------------------------------
 * Hamburger button controls visibility of the primary nav on
 * small screens. Includes keyboard activation, ARIA state
 * updates, and auto-close after an in-menu link is clicked.
 * ============================================================ */
(function () {
  const mobileMenuToggle = document.querySelector('.mobile-menu-toggle');
  const navMenu = document.querySelector('nav ul');
  const navLinks = document.querySelectorAll('nav a');

  // Bail out gracefully if the required elements are not present.
  if (!mobileMenuToggle || !navMenu) {
    return;
  }

  function toggleMobileMenu() {
    // Toggle open/closed state on menu, button, and body scroll lock.
    navMenu.classList.toggle('active');
    mobileMenuToggle.classList.toggle('open');
    document.body.classList.toggle('menu-open');

    // Swap the hamburger icon between bars and close (times).
    const icon = mobileMenuToggle.querySelector('i');
    if (icon) {
      if (navMenu.classList.contains('active')) {
        icon.classList.remove('fa-bars');
        icon.classList.add('fa-times');
      } else {
        icon.classList.remove('fa-times');
        icon.classList.add('fa-bars');
      }
    }

    // Reflect open state on the toggle button for assistive tech.
    const isOpen = navMenu.classList.contains('active');
    mobileMenuToggle.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
  }

  // Click handler: primary interaction path.
  mobileMenuToggle.addEventListener('click', toggleMobileMenu);

  // Keyboard handler: Enter / Space activates the toggle for a11y.
  mobileMenuToggle.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      toggleMobileMenu();
    }
  });

  // Close the menu whenever a nav link is clicked (post-navigation cleanup).
  navLinks.forEach((link) => {
    link.addEventListener('click', () => {
      if (navMenu.classList.contains('active')) {
        toggleMobileMenu();
      }
    });
  });
})();
