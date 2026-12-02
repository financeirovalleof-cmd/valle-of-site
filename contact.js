/* Contatos comerciais da Valle OF. */
window.VALLE_CONTACT = {
  phone: "5561999045027",
  email: "financeirovalleof@gmail.com"
};

document.addEventListener("DOMContentLoaded", () => {
  const config = window.VALLE_CONTACT || {};
  const phoneLink = document.querySelector('[data-contact="phone"]');
  const whatsappLink = document.querySelector('.whatsapp-link');
  const emailLink = document.querySelector('[data-contact="email"]');

  if (phoneLink && config.phone) {
    phoneLink.textContent = "+55 (61) 99904-5027";
    phoneLink.href = `tel:+${config.phone}`;
  }
  if (whatsappLink && config.phone) {
    whatsappLink.href = `https://wa.me/${config.phone}`;
  }
  if (emailLink && config.email) {
    emailLink.textContent = config.email;
    emailLink.href = `mailto:${config.email}`;
  }
});
