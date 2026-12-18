/* Option 2 — Independent Ferrara-Style Static Site JS (Nav, Copy CF, Pages CMS News & Article Modal) */
(function () {
  'use strict';

  function esc(str) {
    return String(str || '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function normalizeAssetPath(p) {
    if (!p) return '';
    if (/^https?:\/\//i.test(p)) return p;
    return String(p).replace(/^\/+/, '');
  }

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

  /* 3. Article Detail Modal */
  let articleModal = null;
  function ensureArticleModal() {
    if (articleModal) return articleModal;
    const wrap = document.createElement('div');
    wrap.className = 'article-modal';
    wrap.setAttribute('role', 'dialog');
    wrap.setAttribute('aria-modal', 'true');
    wrap.setAttribute('aria-hidden', 'true');
    wrap.innerHTML =
      '<div class="article-modal__box">' +
      '  <button type="button" class="article-modal__close" data-article-close aria-label="Chiudi articolo">&times;</button>' +
      '  <div class="article-modal__media" data-article-media></div>' +
      '  <div class="article-modal__body">' +
      '    <div class="article-modal__meta" data-article-meta></div>' +
      '    <h2 data-article-title></h2>' +
      '    <div class="article-modal__text" data-article-text></div>' +
      '  </div>' +
      '</div>';
    document.body.appendChild(wrap);
    wrap.addEventListener('click', (e) => {
      if (e.target === wrap || e.target.closest('[data-article-close]')) closeArticle();
    });
    articleModal = wrap;
    return wrap;
  }

  function openArticle(item) {
    const modal = ensureArticleModal();
    const media = modal.querySelector('[data-article-media]');
    const meta = modal.querySelector('[data-article-meta]');
    const title = modal.querySelector('[data-article-title]');
    const text = modal.querySelector('[data-article-text]');
    const imgSrc = normalizeAssetPath(item.image);

    media.innerHTML = imgSrc ? '<img src="' + esc(imgSrc) + '" alt="' + esc(item.title) + '" />' : '';
    media.style.display = imgSrc ? '' : 'none';
    meta.textContent = [item.category, item.date].filter(Boolean).join(' • ');
    title.textContent = item.title || '';
    const fullText = (item.body && item.body.trim()) ? item.body : (item.summary || '');
    text.innerHTML = fullText
      .split(/\n\s*\n/)
      .map((p) => '<p>' + esc(p.trim()).replace(/\n/g, '<br>') + '</p>')
      .join('');
    modal.classList.add('is-open');
    modal.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
  }

  function closeArticle() {
    if (!articleModal) return;
    articleModal.classList.remove('is-open');
    articleModal.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
  }

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeArticle();
  });

  /* 4. Dynamic News Loader from content/notizie.json (managed via Pages CMS) */
  const newsGrid = document.querySelector('[data-news-grid]');
  if (newsGrid && window.location.protocol !== 'file:') {
    fetch('content/notizie.json', { cache: 'no-cache' })
      .then((r) => (r.ok ? r.json() : null))
      .then((data) => {
        if (!data || !Array.isArray(data.items) || !data.items.length) return;
        newsGrid.innerHTML = '';
        data.items.forEach((item) => {
          const imgSrc = normalizeAssetPath(item.image) || 'assets/img/activity-community.jpg';
          const card = document.createElement('article');
          card.className = 'news-card news-card--clickable';
          card.setAttribute('tabindex', '0');
          card.setAttribute('role', 'button');
          card.innerHTML =
            '<div class="news-card__img">' +
            '  <img src="' + esc(imgSrc) + '" alt="' + esc(item.title) + '" width="800" height="500" />' +
            '</div>' +
            '<div class="news-card__body">' +
            '  <span class="news-card__meta">' + esc([item.category, item.date].filter(Boolean).join(' • ')) + '</span>' +
            '  <h3>' + esc(item.title || '') + '</h3>' +
            '  <p>' + esc(item.summary || '') + '</p>' +
            '  <span class="news-card__more">Leggi tutto &rarr;</span>' +
            '</div>';
          card.addEventListener('click', () => openArticle(item));
          card.addEventListener('keydown', (e) => {
            if (e.key === 'Enter' || e.key === ' ') {
              e.preventDefault();
              openArticle(item);
            }
          });
          newsGrid.appendChild(card);
        });
      })
      .catch(() => {
        /* Keep static fallback HTML gracefully */
      });
  }

  /* 5. Dynamic Site Metadata from content/sito.json */
  if (window.location.protocol !== 'file:') {
    fetch('content/sito.json', { cache: 'no-cache' })
      .then((r) => (r.ok ? r.json() : null))
      .then((cfg) => {
        if (!cfg) return;
        if (cfg.codice_fiscale) {
          document.querySelectorAll('[data-site-cf]').forEach((el) => { el.textContent = cfg.codice_fiscale; });
        }
        if (cfg.indirizzo) {
          document.querySelectorAll('[data-site-address]').forEach((el) => { el.textContent = cfg.indirizzo; });
        }
        if (cfg.iban) {
          document.querySelectorAll('[data-site-iban]').forEach((el) => { el.textContent = cfg.iban; });
        }
        if (cfg.telefono) {
          document.querySelectorAll('[data-site-phone]').forEach((el) => {
            el.textContent = cfg.telefono;
            if (el.tagName === 'A') el.href = 'tel:' + cfg.telefono.replace(/\s+/g, '');
          });
        }
        if (cfg.email) {
          document.querySelectorAll('[data-site-email]').forEach((el) => {
            el.textContent = cfg.email;
            if (el.tagName === 'A') el.href = 'mailto:' + cfg.email;
          });
        }
      })
      .catch(() => {});
  }

  /* 6. Contact Form Mailto Fallback */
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
