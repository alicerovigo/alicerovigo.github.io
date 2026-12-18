/* Option 1 — National Template Replica JS (Carousel, Drawer, Search, Pages CMS Dynamic News & Article Modal) */
(function () {
  'use strict';

  function esc(str) {
    return String(str || '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  /* 1. Mobile Navigation Drawer */
  const openDrawerBtn = document.querySelector('[data-drawer-open]');
  const closeDrawerBtn = document.querySelector('[data-drawer-close]');
  const drawer = document.querySelector('[data-drawer]');
  const backdrop = document.querySelector('[data-drawer-backdrop]');

  function setDrawer(open) {
    if (!drawer || !backdrop) return;
    drawer.classList.toggle('is-open', open);
    backdrop.classList.toggle('is-open', open);
    drawer.setAttribute('aria-hidden', String(!open));
    document.body.style.overflow = open ? 'hidden' : '';
  }
  if (openDrawerBtn) openDrawerBtn.addEventListener('click', () => setDrawer(true));
  if (closeDrawerBtn) closeDrawerBtn.addEventListener('click', () => setDrawer(false));
  if (backdrop) backdrop.addEventListener('click', () => setDrawer(false));

  /* 2. Hero Carousel */
  const carousel = document.querySelector('[data-carousel]');
  if (carousel) {
    const track = carousel.querySelector('[data-carousel-track]');
    const slides = Array.from(carousel.querySelectorAll('.hero-slide'));
    const prevBtn = carousel.querySelector('[data-carousel-prev]');
    const nextBtn = carousel.querySelector('[data-carousel-next]');
    const dotsWrap = document.querySelector('[data-carousel-dots]');
    let index = 0;
    let timer = null;

    const dots = slides.map((_, i) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'carousel-dot' + (i === 0 ? ' is-active' : '');
      btn.setAttribute('aria-label', 'Vai alla slide ' + (i + 1));
      btn.addEventListener('click', () => goTo(i));
      if (dotsWrap) dotsWrap.appendChild(btn);
      return btn;
    });

    function goTo(i) {
      index = (i + slides.length) % slides.length;
      track.style.transform = 'translateX(-' + index * 100 + '%)';
      dots.forEach((d, idx) => d.classList.toggle('is-active', idx === index));
    }
    function startAuto() {
      stopAuto();
      timer = window.setInterval(() => goTo(index + 1), 6500);
    }
    function stopAuto() {
      if (timer) window.clearInterval(timer);
    }

    if (prevBtn) prevBtn.addEventListener('click', () => { goTo(index - 1); startAuto(); });
    if (nextBtn) nextBtn.addEventListener('click', () => { goTo(index + 1); startAuto(); });
    carousel.addEventListener('mouseenter', stopAuto);
    carousel.addEventListener('mouseleave', startAuto);
    startAuto();
  }

  /* 3. Article Detail Modal (created dynamically so every page supports clicking news cards) */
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
      '    <span class="badge-green" data-article-cat></span>' +
      '    <div class="article-modal__date" data-article-date></div>' +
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

  function normalizeAssetPath(p) {
    if (!p) return '';
    if (/^https?:\/\//i.test(p)) return p;
    return String(p).replace(/^\/+/, '');
  }

  function openArticle(item) {
    const modal = ensureArticleModal();
    const media = modal.querySelector('[data-article-media]');
    const cat = modal.querySelector('[data-article-cat]');
    const date = modal.querySelector('[data-article-date]');
    const title = modal.querySelector('[data-article-title]');
    const text = modal.querySelector('[data-article-text]');
    const imgSrc = normalizeAssetPath(item.image);

    media.innerHTML = imgSrc
      ? '<img src="' + esc(imgSrc) + '" alt="' + esc(item.title) + '" />'
      : '';
    media.style.display = imgSrc ? '' : 'none';
    cat.textContent = item.category || 'Notizie';
    date.textContent = item.date || '';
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

  /* 4. Dynamic News Loader from content/notizie.json (managed via Pages CMS) */
  const CATEGORY_KEY = {
    'Progetti territoriali': 'progetti',
    'Riabilitazione': 'riabilitazione',
    'Eventi e Prevenzione': 'prevenzione',
    'Argomento del mese': 'prevenzione'
  };

  function buildNewsCard(item, idx) {
    const catSlug = CATEGORY_KEY[item.category] || 'prevenzione';
    const imgSrc = normalizeAssetPath(item.image) || 'assets/img/news-community.jpg';
    const el = document.createElement('article');
    el.className = 'post-box post-box--clickable';
    el.setAttribute('tabindex', '0');
    el.setAttribute('role', 'button');
    el.setAttribute('data-category', catSlug);
    el.setAttribute('data-news-index', String(idx));
    el.innerHTML =
      '<div class="post-box__media">' +
      '  <img src="' + esc(imgSrc) + '" alt="' + esc(item.title) + '" width="640" height="400" />' +
      '  <div class="post-box__tags"><span>' + esc(item.category || 'Notizie') + '</span></div>' +
      '</div>' +
      '<div class="post-box__body">' +
      '  <span class="post-box__date">' + esc(item.date || '') + '</span>' +
      '  <h3>' + esc(item.title || '') + '</h3>' +
      '  <p>' + esc(item.summary || '') + '</p>' +
      '  <span class="post-box__more">Leggi tutto &rarr;</span>' +
      '</div>';
    el.addEventListener('click', () => openArticle(item));
    el.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        openArticle(item);
      }
    });
    return el;
  }

  function bindFilters() {
    const filterBtns = document.querySelectorAll('[data-filter]');
    const newsItems = document.querySelectorAll('[data-category]');
    if (!filterBtns.length || !newsItems.length) return;
    filterBtns.forEach((btn) => {
      btn.onclick = () => {
        const cat = btn.getAttribute('data-filter');
        filterBtns.forEach((b) => b.classList.toggle('is-active', b === btn));
        document.querySelectorAll('[data-category]').forEach((card) => {
          const show = cat === 'all' || card.getAttribute('data-category') === cat;
          card.style.display = show ? '' : 'none';
        });
      };
    });
  }
  bindFilters();

  const homeNewsGrid = document.querySelector('[data-news-home]');
  const archiveNewsGrid = document.querySelector('[data-news-archive]');
  let dynamicSearchItems = [];

  if ((homeNewsGrid || archiveNewsGrid) && window.location.protocol !== 'file:') {
    fetch('content/notizie.json', { cache: 'no-cache' })
      .then((r) => (r.ok ? r.json() : null))
      .then((data) => {
        if (!data || !Array.isArray(data.items) || !data.items.length) return;
        const items = data.items;
        dynamicSearchItems = items.map((it) => ({
          title: it.title,
          url: 'notizie.html',
          desc: (it.date ? it.date + ' — ' : '') + (it.summary || '')
        }));

        if (homeNewsGrid) {
          const featured = items.filter((it) => it.featured !== false).slice(0, 3);
          const list = featured.length ? featured : items.slice(0, 3);
          homeNewsGrid.innerHTML = '';
          list.forEach((it, idx) => homeNewsGrid.appendChild(buildNewsCard(it, idx)));
        }

        if (archiveNewsGrid) {
          archiveNewsGrid.innerHTML = '';
          items.forEach((it, idx) => archiveNewsGrid.appendChild(buildNewsCard(it, idx)));
          bindFilters();
        }
      })
      .catch(() => {
        /* Keep static fallback HTML gracefully */
      });
  }

  /* 5. Dynamic Site Metadata from content/sito.json (optional overrides via Pages CMS) */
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
        if (cfg.facebook_url) {
          document.querySelectorAll('[data-site-facebook]').forEach((el) => { el.href = cfg.facebook_url; });
        }
      })
      .catch(() => {});
  }

  /* 6. Client-Side Site Search Modal */
  const SEARCH_INDEX = [
    { title: 'Home — A.L.I.Ce. Rovigo ODV', url: 'index.html', desc: "Associazione per la Lotta all'Ictus Cerebrale — Sezione provinciale di Rovigo." },
    { title: 'Chi siamo, Organigramma, Statuto e Bilancio', url: 'chi-siamo.html', desc: 'Storia, missione, consiglio direttivo, statuto ODV e trasparenza L. 124/2017.' },
    { title: 'Progetto "Passo a prenderti"', url: 'servizi.html#passo-a-prenderti', desc: 'Servizio di trasporto attrezzato con la Croce Rossa verso musicoterapia e AFA a Villanova del Ghebbo.' },
    { title: 'Ritmo, melodia e arte in corsia (Trecenta)', url: 'servizi.html#trecenta', desc: "Musicoterapia, arteterapia e teatro-terapia all'Ospedale San Luca di Trecenta (ULSS 5 Polesana)." },
    { title: 'Attività Fisica Adattata (AFA) e Musicoterapia', url: 'servizi.html#afa', desc: "Percorsi motori e vocali post-ictus per il recupero funzionale e contro l'afasia." },
    { title: 'Centri Ictus (Stroke Unit Rovigo) e Riabilitazione', url: 'servizi.html#centri-ictus', desc: 'Riferimenti clinici in Polesine: Ospedale Santa Maria della Misericordia e Ospedale San Luca.' },
    { title: 'Notizie ed Eventi in Polesine', url: 'notizie.html', desc: "Screening gratuiti, Giornata Mondiale contro l'Ictus, convegni e progetti sul territorio." },
    { title: 'Sostienici — 5 per mille, Donazioni, Diventa Socio', url: 'sostienici.html', desc: 'Come destinare il 5x1000, sostenere i progetti tramite CSV Padova e Rovigo o diventare volontario.' },
    { title: 'Contatti e Sportello di Ascolto', url: 'contatti.html', desc: 'Telefono 347 788 3228, email alice.rovigo@gmail.com e modulo di contatto.' },
    { title: 'Privacy Policy e Cookie Policy', url: 'privacy.html', desc: 'Informativa GDPR sul trattamento dei dati personali per A.L.I.Ce. Rovigo ODV.' }
  ];

  const searchModal = document.querySelector('[data-search-modal]');
  const searchInput = document.querySelector('[data-search-input]');
  const searchList = document.querySelector('[data-search-results]');
  const openSearchBtns = document.querySelectorAll('[data-search-open]');
  const closeSearchBtn = document.querySelector('[data-search-close]');

  function renderResults(q) {
    if (!searchList) return;
    const term = q.trim().toLowerCase();
    if (!term) {
      searchList.innerHTML = '';
      return;
    }
    const allEntries = SEARCH_INDEX.concat(dynamicSearchItems);
    const matches = allEntries.filter(
      (item) => item.title.toLowerCase().includes(term) || item.desc.toLowerCase().includes(term)
    );
    if (!matches.length) {
      searchList.innerHTML = '<li style="padding:0.75rem 0;color:#666;">Nessun risultato trovato per &ldquo;' + esc(term) + '&rdquo;.</li>';
      return;
    }
    searchList.innerHTML = matches
      .map((m) => '<li><a href="' + esc(m.url) + '"><strong>' + esc(m.title) + '</strong><span>' + esc(m.desc) + '</span></a></li>')
      .join('');
  }

  function setSearch(open) {
    if (!searchModal) return;
    searchModal.classList.toggle('is-open', open);
    if (open && searchInput) {
      searchInput.value = '';
      renderResults('');
      window.setTimeout(() => searchInput.focus(), 50);
    }
  }
  openSearchBtns.forEach((btn) => btn.addEventListener('click', (e) => { e.preventDefault(); setSearch(true); }));
  if (closeSearchBtn) closeSearchBtn.addEventListener('click', () => setSearch(false));
  if (searchModal) {
    searchModal.addEventListener('click', (e) => {
      if (e.target === searchModal) setSearch(false);
    });
  }
  if (searchInput) searchInput.addEventListener('input', (e) => renderResults(e.target.value));
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      setSearch(false);
      setDrawer(false);
      closeArticle();
    }
  });

  /* 7. Contact Form Static Handler */
  const contactForm = document.querySelector('[data-contact-form]');
  if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const status = contactForm.querySelector('[data-form-status]');
      const nome = (contactForm.querySelector('#nome') || {}).value || '';
      const email = (contactForm.querySelector('#email') || {}).value || '';
      const oggetto = (contactForm.querySelector('#oggetto') || {}).value || 'Richiesta dal sito web';
      const messaggio = (contactForm.querySelector('#messaggio') || {}).value || '';
      const mailto =
        'mailto:alice.rovigo@gmail.com?subject=' +
        encodeURIComponent('[Sito A.L.I.Ce. Rovigo] ' + oggetto) +
        '&body=' +
        encodeURIComponent('Nome: ' + nome + '\nEmail: ' + email + '\n\nMessaggio:\n' + messaggio);
      if (status) {
        status.textContent = 'Apertura del tuo programma di posta in corso… In alternativa scrivi a alice.rovigo@gmail.com.';
      }
      window.location.href = mailto;
    });
  }
})();
