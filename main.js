// =============================================
// PLATINUM POWER WASH — Shared JS
// =============================================

// --- Mobile Nav ---
const menuToggle = document.querySelector('.menu-toggle');
const mobileNav = document.querySelector('.mobile-nav');
if (menuToggle && mobileNav) {
  menuToggle.addEventListener('click', () => {
    mobileNav.classList.toggle('open');
    menuToggle.setAttribute('aria-expanded', mobileNav.classList.contains('open'));
  });
}

// --- Active nav link ---
const currentPath = window.location.pathname.split('/').pop() || 'index.html';
document.querySelectorAll('.nav a, .mobile-nav a').forEach(a => {
  if (a.getAttribute('href') === currentPath) a.classList.add('active');
});

// --- FAQ Accordion ---
document.querySelectorAll('.faq-q').forEach(btn => {
  btn.addEventListener('click', () => {
    const answer = btn.nextElementSibling;
    const isOpen = btn.classList.contains('open');
    // Close all
    document.querySelectorAll('.faq-q').forEach(b => {
      b.classList.remove('open');
      b.nextElementSibling.classList.remove('open');
    });
    // Open clicked if it was closed
    if (!isOpen) {
      btn.classList.add('open');
      answer.classList.add('open');
    }
  });
});

// --- Lead Form Submission ---
function initLeadForm(formId) {
  const form = document.getElementById(formId);
  if (!form) return;

  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    const btn = form.querySelector('.form-submit');
    const successMsg = form.querySelector('.success-msg') || form.nextElementSibling;

    const name = form.querySelector('[name="name"]')?.value?.trim();
    const phone = form.querySelector('[name="phone"]')?.value?.trim();
    const service = form.querySelector('[name="service"]')?.value || '';
    const address = form.querySelector('[name="address"]')?.value?.trim() || '';
    const message = form.querySelector('[name="message"]')?.value?.trim() || '';

    if (!name || !phone) {
      alert('Please enter your name and phone number.');
      return;
    }

    btn.textContent = 'Sending...';
    btn.disabled = true;

    try {
      await fetch('https://platinumpowerwash.app.n8n.cloud/webhook/ppw-site-quote-form', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name, phone, service, address, message,
          source: 'organic_website',
          timestamp: new Date().toISOString()
        })
      });
    } catch (_) {}

    // Show success regardless (fire-and-forget)
    form.style.display = 'none';
    if (successMsg && successMsg.classList.contains('success-msg')) {
      successMsg.style.display = 'block';
    }
  });
}

// --- Smooth scroll for anchor links ---
document.querySelectorAll('a[href^="#"]').forEach(a => {
  a.addEventListener('click', e => {
    const target = document.querySelector(a.getAttribute('href'));
    if (target) {
      e.preventDefault();
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  });
});

// --- Sticky header shadow ---
const header = document.querySelector('.site-header');
if (header) {
  window.addEventListener('scroll', () => {
    header.style.boxShadow = window.scrollY > 10
      ? '0 4px 24px rgba(0,0,0,.3)' : 'none';
  });
}

// --- Phone number formatting ---
document.querySelectorAll('input[type="tel"]').forEach(input => {
  input.addEventListener('input', () => {
    const digits = input.value.replace(/\D/g, '').substring(0, 10);
    if (digits.length >= 7) {
      input.value = `(${digits.slice(0,3)}) ${digits.slice(3,6)}-${digits.slice(6)}`;
    } else if (digits.length >= 4) {
      input.value = `(${digits.slice(0,3)}) ${digits.slice(3)}`;
    } else if (digits.length > 0) {
      input.value = digits;
    }
  });
});

// --- Init all forms ---
['lead-form', 'contact-form', 'hero-form'].forEach(initLeadForm);
