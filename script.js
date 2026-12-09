(() => {
  'use strict';

  const menuButton = document.querySelector('.menu-toggle');
  const nav = document.querySelector('#site-nav');

  const closeMenu = () => {
    if (!menuButton || !nav) return;
    menuButton.setAttribute('aria-expanded', 'false');
    menuButton.setAttribute('aria-label', 'Abrir menu');
    nav.classList.remove('is-open');
  };

  if (menuButton && nav) {
    menuButton.addEventListener('click', () => {
      const isOpen = menuButton.getAttribute('aria-expanded') === 'true';
      menuButton.setAttribute('aria-expanded', String(!isOpen));
      menuButton.setAttribute('aria-label', isOpen ? 'Abrir menu' : 'Fechar menu');
      nav.classList.toggle('is-open', !isOpen);
    });

    nav.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', closeMenu);
    });

    document.addEventListener('keydown', (event) => {
      if (event.key === 'Escape') closeMenu();
    });

    document.addEventListener('click', (event) => {
      if (nav.classList.contains('is-open') &&
          !nav.contains(event.target) &&
          !menuButton.contains(event.target)) {
        closeMenu();
      }
    });

    window.addEventListener('resize', () => {
      if (window.matchMedia('(min-width: 721px)').matches) closeMenu();
    });
  }

  const contact = window.VALLE_CONTACT;
  if (contact) {
    const digits = String(contact.phoneDigits || '').replace(/\D/g, '');
    const message = encodeURIComponent(contact.whatsappMessage || 'Olá! Gostaria de conhecer os serviços da Valle OF.');

    if (digits) {
      document.querySelectorAll('[data-whatsapp]').forEach((link) => {
        link.href = `https://wa.me/${digits}?text=${message}`;
      });
    }

    if (contact.email) {
      document.querySelectorAll('[data-email]').forEach((link) => {
        link.href = `mailto:${contact.email}`;
        link.textContent = contact.email;
      });
    }

    if (contact.phoneDisplay) {
      document.querySelectorAll('[data-phone]').forEach((element) => {
        element.textContent = contact.phoneDisplay;
      });
    }

    document.querySelectorAll('[data-whatsapp-plan]').forEach((link) => {
      const planName = link.getAttribute('data-whatsapp-plan');
      if (digits && planName) {
        const planMessage = encodeURIComponent(`Olá! Gostaria de receber informações sobre o plano ${planName} da Valle OF.`);
        link.href = `https://wa.me/${digits}?text=${planMessage}`;
      }
    });
  }

  const year = document.querySelector('#current-year');
  if (year) year.textContent = String(new Date().getFullYear());
})();
