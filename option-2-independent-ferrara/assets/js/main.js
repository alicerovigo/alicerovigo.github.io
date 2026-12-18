/* Option 2 — Independent Ferrara-Style Static Site JS */
(function () {
  'use strict';

  /* 1. Mobile Navigation Toggle */
  const toggleBtn = document.querySelector('[data-menu-toggle]');
  const navLinks = document.querySelector('[data-nav-links]');
  if (toggleBtn && navLinks) {
    toggleBtn.addEventListener('click', () => {
      const open = navLinks.classList.toggle('is-open');
      toggleBtn.setAttribute('aria-expanded', String(open));
    });
    navLinks.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => {
        navLinks.classList.remove('is-open');
        toggleBtn.setAttribute('aria-expanded', 'false');
      });
    });
  }

  /* 2. Copy Codice Fiscale Helper */
  const copyBtn = document.querySelector('[data-copy-cf]');
  if (copyBtn) {
    copyBtn.addEventListener('click', () => {
      const target = document.querySelector('[data-cf-value]');
      const code = target ? target.textContent.trim() : '';
      if (!code) return;
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(code).then(() => {
          const orig = copyBtn.textContent;
          copyBtn.textContent = 'Copiato!';
          window.setTimeout(() => { copyBtn.textContent = orig; }, 2200);
        });
      }
    });
  }

  /* 3. Contact Form Mailto Fallback */
  const form = document.querySelector('[data-contact-form]');
  if (form) {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const status = form.querySelector('[data-form-status]');
      const nome = (form.querySelector('#nome') || {}).value || '';
      const email = (form.querySelector('#email') || {}).value || '';
      const msg = (form.querySelector('#messaggio') || {}).value || '';
      if (status) {
        status.textContent = 'Apertura del client di posta in corso… Puoi scriverci anche a alice.rovigo@gmail.com.';
      }
      window.location.href =
        'mailto:alice.rovigo@gmail.com?subject=' +
        encodeURIComponent('[Sito A.L.I.Ce. Rovigo] Messaggio da ' + nome) +
        '&body=' +
        encodeURIComponent('Nome: ' + nome + '\nEmail: ' + email + '\n\n' + msg);
    });
  }
})();
