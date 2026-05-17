 /* =============================================
   MY PARFUMES — script.js
   ============================================= */

/* LOADER */
window.addEventListener('load', () => {
  const loader = document.getElementById('loader');
  setTimeout(() => loader.classList.add('hidden'), 1800);
});

/* STICKY HEADER */
const header = document.getElementById('header');
window.addEventListener('scroll', () => {
  header.classList.toggle('scrolled', window.scrollY > 50);
});

/* HAMBURGER */
const hamburger = document.getElementById('hamburger');
const mobileNav = document.getElementById('mobileNav');
hamburger.addEventListener('click', () => {
  hamburger.classList.toggle('open');
  mobileNav.classList.toggle('open');
});
document.querySelectorAll('.mobile-link').forEach(link => {
  link.addEventListener('click', () => {
    hamburger.classList.remove('open');
    mobileNav.classList.remove('open');
  });
});

/* SCROLL REVEAL */
const revealEls = document.querySelectorAll(
  '.product-card, .collection-header, .order-left, .order-form-card, .contact-card, .section-divider, .mid-banner-content'
);

revealEls.forEach(el => el.classList.add('reveal'));

const revealObs = new IntersectionObserver((entries) => {
  entries.forEach(e => {
    if (e.isIntersecting) {
      e.target.classList.add('visible');
      revealObs.unobserve(e.target);
    }
  });
}, { threshold: 0.1, rootMargin: '0px 0px -50px 0px' });

revealEls.forEach(el => revealObs.observe(el));

/* STAGGERED CARDS */
document.querySelectorAll('.products-grid').forEach(grid => {
  grid.querySelectorAll('.product-card').forEach((card, i) => {
    card.style.transitionDelay = `${i * 0.07}s`;
  });
});

/* ORDER MODAL */
let currentProductName = '';

function openOrder(productId, productName) {
  currentProductName = productName || productId;
  document.getElementById('modalProductRef').textContent = '📦 ' + currentProductName;
  document.getElementById('orderModal').classList.add('active');
  document.body.style.overflow = 'hidden';
}

function closeModal(event) {
  if (event.target === document.getElementById('orderModal')) {
    document.getElementById('orderModal').classList.remove('active');
    document.body.style.overflow = '';
  }
}

document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') {
    document.getElementById('orderModal').classList.remove('active');
    document.body.style.overflow = '';
  }
});

/* QUICK ORDER (MODAL) */
function confirmQuickOrder() {
  const name  = document.getElementById('m-name').value.trim();
  const phone = document.getElementById('m-phone').value.trim();
  const size  = document.getElementById('m-size').value;

  if (!name)  { shakeField('m-name');  return; }
  if (!phone) { shakeField('m-phone'); return; }

  const waNumber = '212777633464';
  const message = encodeURIComponent(
    `🌟 *New Order — My Parfumes*\n\n` +
    `👤 Name: ${name}\n` +
    `📞 Phone: ${phone}\n` +
    `🧴 Product: ${currentProductName}\n` +
    `📏 Size: ${size}`
  );

  window.open(`https://wa.me/${waNumber}?text=${message}`, '_blank');

  document.getElementById('orderModal').classList.remove('active');
  document.body.style.overflow = '';
  document.getElementById('m-name').value = '';
  document.getElementById('m-phone').value = '';

  showToast('✦ Redirecting to WhatsApp to confirm your order!');
}

/* MAIN ORDER FORM (FIXED + GOOGLE SHEETS) */
function submitOrder() {
  const name    = document.getElementById('f-name').value.trim();
  const phone   = document.getElementById('f-phone').value.trim();
  const city    = document.getElementById('f-city').value.trim();
  const product = document.getElementById('f-product').value.trim();
  const size    = document.getElementById('f-size').value;
  const qty     = document.getElementById('f-qty').value || '1';
  const notes   = document.getElementById('f-notes').value || '';

  if (!name)    { shakeField('f-name'); return; }
  if (!phone)   { shakeField('f-phone'); return; }
  if (!city)    { shakeField('f-city'); return; }
  if (!product) { shakeField('f-product'); return; }
  if (!size)    { shakeField('f-size'); return; }

  // 📊 SEND TO GOOGLE SHEETS
  fetch("https://script.google.com/macros/s/AKfycbwvocu0j0J-VPdEQr9NvQc6qH4l4YWk-dvVhJ0B5pS0K0B4PnFiwnjFg0RFq2Xuxag83w/exec", {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify({
      name,
      phone,
      city,
      product,
      size,
      qty,
      notes
    })
  });

  // 💬 WhatsApp
  const waNumber = '212777633464';
  const message = encodeURIComponent(
    `🌟 *New Order — My Parfumes*\n\n` +
    `👤 Name: ${name}\n` +
    `📞 Phone: ${phone}\n` +
    `📍 City: ${city}\n` +
    `🧴 Product: ${product}\n` +
    `📏 Size: ${size}\n` +
    `🔢 Quantity: ${qty}\n` +
    (notes ? `📝 Notes: ${notes}` : '')
  );

  window.open(`https://wa.me/${waNumber}?text=${message}`, '_blank');

  showToast('✦ Order sent successfully!');

  ['f-name','f-phone','f-city','f-product','f-qty','f-notes'].forEach(id => {
    document.getElementById(id).value = '';
  });
  document.getElementById('f-size').selectedIndex = 0;
}

/* TOAST */
function showToast(msg) {
  const toast = document.getElementById('toast');
  toast.textContent = msg;
  toast.classList.add('show');
  setTimeout(() => toast.classList.remove('show'), 4500);
}

/* SHAKE */
function shakeField(id) {
  const el = document.getElementById(id);
  if (!el) return;
  el.style.borderColor = '#c0392b';
  el.style.animation = 'shake 0.4s ease';
  el.addEventListener('animationend', () => {
    el.style.animation = '';
    el.style.borderColor = '';
  }, { once: true });
  el.focus();
}

/* ACTIVE NAV */
const sections = document.querySelectorAll('section[id]');
const navLinks = document.querySelectorAll('.nav-links a');

window.addEventListener('scroll', () => {
  let current = '';
  sections.forEach(s => {
    if (window.scrollY >= s.offsetTop - 120) current = s.getAttribute('id');
  });
  navLinks.forEach(link => {
    link.classList.toggle('active-nav', link.getAttribute('href') === `#${current}`);
  });
});

/* NAV STYLE */
const activeStyle = document.createElement('style');
activeStyle.textContent = `.nav-links a.active-nav { color: var(--gold-light) !important; }`;
document.head.appendChild(activeStyle);