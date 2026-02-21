// Basic Style link is handled in HTML for static compatibility


document.addEventListener('DOMContentLoaded', () => {
  setupMobileMenu();
  setupScrollAnimation();
  setupWhatsAppForms();
  injectFloatingWhatsApp();
  initDynamicShop();
});

import { getStoredProducts, getStoredPromo } from './data.js';

function initDynamicShop() {
  const shopPage = document.querySelector('body');
  // Check if we are on the shop page or homepage (for bestsellers)
  if (!window.location.pathname.includes('shop.html') && !window.location.pathname.endsWith('index.html') && !window.location.pathname.endsWith('/')) return;

  const products = getStoredProducts();
  const promo = getStoredPromo();

  // Shop Page Rendering
  if (window.location.pathname.includes('shop.html')) {
    renderGrid('grid-boulangerie', products.filter(p => p.category === 'boulangerie'), promo);
    renderGrid('grid-plats', products.filter(p => p.category === 'plats'), promo);
    renderGrid('grid-patisserie', products.filter(p => p.category === 'patisserie'), promo);

    if (promo.active && promo.text) {
      const banner = document.getElementById('promo-banner');
      const bannerText = document.getElementById('promo-text');
      if (banner && bannerText) {
        banner.style.display = 'block';
        bannerText.textContent = `🎉 ${promo.text}`;
      }
    }
  }
}

function renderGrid(containerId, items, promo) {
  const container = document.getElementById(containerId);
  if (!container) return;

  container.innerHTML = items.map(product => {
    let hasPromo = false;
    if (promo && promo.active) {
      if (promo.targetType === 'all') hasPromo = true;
      else if (promo.targetType === 'category' && promo.targetId === product.category) hasPromo = true;
      else if (promo.targetType === 'product' && promo.targetId === product.id) hasPromo = true;
    }

    const promoBadge = hasPromo ? `<div style="position: absolute; top: 1rem; right: 1rem; background: var(--color-primary); color: white; padding: 0.3rem 0.8rem; border-radius: 4px; font-weight: 700; z-index: 10; box-shadow: 0 2px 4px rgba(0,0,0,0.2);">PROMO ${promo.discount ? `-${promo.discount}%` : ''}</div>` : '';

    return `
        <article class="product-card" data-id="${product.id}" data-price="${product.price}" style="position: relative;">
            ${promoBadge}
            <img src="${product.image}" alt="${product.name}" class="product-img">
            <div class="product-info">
                <h3 class="product-title">${product.name}</h3>
                <p class="product-desc">${product.description}</p>
                <div style="display: flex; align-items: center; gap: 0.5rem; margin-bottom: 1rem;">
                    <span class="product-price" style="${hasPromo && promo.discount ? 'text-decoration: line-through; opacity: 0.5; font-size: 0.9rem;' : ''}">${product.price.toFixed(2)} €</span>
                    ${hasPromo && promo.discount ? `<span class="product-price" style="font-size: 1.2rem;">${(product.price * (1 - promo.discount / 100)).toFixed(2)} €</span>` : ''}
                </div>
                <button class="btn btn-primary add-to-cart-btn" style="width: 100%;">Ajouter au panier</button>
            </div>
        </article>
    `}).join('');
}

const ADMIN_PHONE = '212600000000'; // Replace with real number

function setupMobileMenu() {
  const menuBtn = document.querySelector('.mobile-menu-btn');
  const navLinks = document.querySelector('.nav-links');

  if (menuBtn && navLinks) {
    menuBtn.addEventListener('click', () => {
      navLinks.classList.toggle('mobile-visible');
      menuBtn.textContent = navLinks.classList.contains('mobile-visible') ? '✕' : '☰';
    });
  }
}

function setupScrollAnimation() {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('fade-in');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1 });

  document.querySelectorAll('section, .product-card, .workshop-card, .checkbox-container').forEach(el => {
    if (!el.classList.contains('fade-in')) {
      el.style.opacity = '0';
      el.style.transform = 'translateY(20px)';
      el.style.transition = 'opacity 0.6s ease-out, transform 0.6s ease-out';
      observer.observe(el);
    }
  });

  const style = document.createElement('style');
  style.innerHTML = `
    .fade-in { opacity: 1 !important; transform: translateY(0) !important; }
  `;
  document.head.appendChild(style);
}

function setupWhatsAppForms() {
  // Workshop Form
  const workshopForm = document.getElementById('workshop-form');
  if (workshopForm) {
    workshopForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const formData = new FormData(workshopForm);
      const data = Object.fromEntries(formData.entries());

      const message = `📍 *Nouvelle réservation Atelier*
👤 Nom : ${data.fullName}
📞 Téléphone : ${data.phone}
🍽 Atelier : ${data.workshopType}
📅 Date : ${data.date}
👥 Participants : ${data.participants}
📝 Message : ${data.message || 'Aucun'}`;

      // Save for local dashboard demo
      saveToDashboard({
        timestamp: Date.now(),
        type: 'Atelier',
        name: data.fullName,
        phone: data.phone,
        summary: `${data.workshopType} (${data.participants} pers.)`
      });

      window.open(`https://wa.me/${ADMIN_PHONE}?text=${encodeURIComponent(message)}`, '_blank');
    });
  }

  // Order Form
  const orderForm = document.getElementById('order-form');
  if (orderForm) {
    // Show qty input when checkbox is checked
    const checkboxes = orderForm.querySelectorAll('input[type="checkbox"]');
    checkboxes.forEach(cb => {
      cb.addEventListener('change', (e) => {
        const qtyInput = e.target.parentElement.querySelector('.qty-input');
        if (qtyInput) {
          qtyInput.style.display = e.target.checked ? 'inline-block' : 'none';
          if (e.target.checked) qtyInput.focus();
        }
      });
    });

    orderForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const formData = new FormData(orderForm);

      const products = [];
      const checkboxes = orderForm.querySelectorAll('input[name="products"]:checked');

      checkboxes.forEach((cb) => {
        // Find the quantity input sibling
        const qtyInput = cb.parentElement.querySelector('.qty-input');
        const qty = qtyInput ? qtyInput.value : 1;
        products.push(`- ${qty}x ${cb.value}`);
      });

      if (products.length === 0) {
        alert('Veuillez sélectionner au moins un produit.');
        return;
      }

      const message = `📍 *Nouvelle commande Délices*
👤 Nom : ${formData.get('fullName')}
📞 Téléphone : ${formData.get('phone')}
🏠 Adresse : ${formData.get('address')}

🛒 *Commande :*
${products.join('\n')}

📝 Notes : ${formData.get('notes') || 'Aucune'}
🚚 Livraison : 5€ (à confirmer)`;

      // Save for local dashboard demo
      saveToDashboard({
        timestamp: Date.now(),
        type: 'Commande',
        name: formData.get('fullName'),
        phone: formData.get('phone'),
        summary: `${products.length} articles`
      });

      window.open(`https://wa.me/${ADMIN_PHONE}?text=${encodeURIComponent(message)}`, '_blank');
    });
  }
}

function saveToDashboard(item) {
  // Simulation logic: store in localStorage to be read by admin.html
  const existing = JSON.parse(localStorage.getItem('admin_orders') || '[]');
  existing.push(item);
  localStorage.setItem('admin_orders', JSON.stringify(existing));
}

function injectFloatingWhatsApp() {
  const btn = document.createElement('a');
  btn.href = `https://wa.me/${ADMIN_PHONE}`;
  btn.target = '_blank';
  btn.className = 'floating-whatsapp';
  btn.innerHTML = `
      <svg width="32" height="32" viewBox="0 0 24 24" fill="white" xmlns="http://www.w3.org/2000/svg">
        <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z"/>
      </svg>
    `;
  document.body.appendChild(btn);

  const style = document.createElement('style');
  style.innerHTML = `
        .floating-whatsapp {
            position: fixed;
            bottom: 2rem;
            right: 2rem;
            background-color: #25D366;
            color: white;
            width: 60px;
            height: 60px;
            border-radius: 50%;
            display: flex;
            justify-content: center;
            align-items: center;
            box-shadow: 0 4px 10px rgba(0,0,0,0.3);
            z-index: 9999;
            transition: all 0.3s;
        }
        .floating-whatsapp:hover {
            transform: scale(1.1);
            background-color: #128C7E;
        }
    `;
  document.head.appendChild(style);
}
