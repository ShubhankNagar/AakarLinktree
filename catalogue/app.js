(function () {
  'use strict';

  const SHOP_URL = 'data/shop.json';
  const LOCAL_FABRICS_URL = 'data/fabrics.csv';
  const IMAGE_DIR = 'images/';
  const MAX_CHIPS = 7;

  const els = {
    list: document.getElementById('view-list'),
    detail: document.getElementById('view-detail'),
    chips: document.getElementById('chips'),
    grid: document.getElementById('grid'),
    status: document.getElementById('status'),
    services: document.getElementById('services'),
    faq: document.getElementById('faq'),
    visit: document.getElementById('visit'),
    cta: document.getElementById('cta'),
    ctaLabel: document.getElementById('cta-label'),
    year: document.getElementById('year')
  };

  const state = { shop: null, fabrics: [], filter: 'All', listScroll: 0 };
  const baseTitle = document.title;

  // ===== SMALL HELPERS =====
  // All content comes from an editable sheet, so it is only ever set as text.
  function h(tag, attrs, children) {
    const node = document.createElement(tag);
    Object.keys(attrs || {}).forEach(key => {
      const value = attrs[key];
      if (value === null || value === undefined || value === false) return;
      if (key === 'text') node.textContent = value;
      else if (key === 'class') node.className = value;
      else node.setAttribute(key, value === true ? '' : value);
    });
    (children || []).forEach(child => { if (child) node.appendChild(child); });
    return node;
  }

  function waLink(message) {
    return 'https://wa.me/' + state.shop.whatsapp + '?text=' + encodeURIComponent(message);
  }

  function externalLink(attrs, children) {
    return h('a', Object.assign({ target: '_blank', rel: 'noopener noreferrer' }, attrs), children);
  }

  function isYes(value) {
    return /^(yes|y|true|1)$/i.test(String(value || '').trim());
  }

  function splitList(value) {
    return String(value || '').split(/[;|]/).map(s => s.trim()).filter(Boolean);
  }

  function imageUrl(name) {
    return /^https?:\/\//i.test(name) ? name : IMAGE_DIR + name;
  }

  // Grid thumbnails follow the "<name>-t.webp" convention and fall back to the full photo.
  function thumbUrl(name) {
    if (/^https?:\/\//i.test(name)) return name;
    return IMAGE_DIR + name.replace(/\.(\w+)$/, '-t.$1');
  }

  function rupees(amount) {
    return '₹' + Number(amount).toLocaleString('en-IN');
  }

  function priceText(fabric) {
    if (!fabric.price) return '';
    if (fabric.priceTo && fabric.priceTo > fabric.price) {
      return rupees(fabric.price) + ' – ' + rupees(fabric.priceTo) + ' / metre';
    }
    return rupees(fabric.price) + ' / metre';
  }

  function enquiryMessage(fabric) {
    const label = fabric.name + ' (' + fabric.code + ')';
    return fabric.price
      ? "Hi Aakar Fabrics! I'm interested in " + label + '. Is it available?'
      : "Hi Aakar Fabrics! I'd like the price and availability of " + label + '.';
  }

  // ===== CSV =====
  // Handles quoted fields, embedded commas/newlines and "" escapes (the format Google Sheets publishes).
  function parseCsv(text) {
    const rows = [];
    let row = [], field = '', quoted = false;
    text = text.replace(/^﻿/, '');
    for (let i = 0; i < text.length; i++) {
      const c = text[i];
      if (quoted) {
        if (c === '"' && text[i + 1] === '"') { field += '"'; i++; }
        else if (c === '"') quoted = false;
        else field += c;
      } else if (c === '"') quoted = true;
      else if (c === ',') { row.push(field); field = ''; }
      else if (c === '\n' || c === '\r') {
        if (c === '\r' && text[i + 1] === '\n') i++;
        row.push(field); rows.push(row); row = []; field = '';
      } else field += c;
    }
    if (field !== '' || row.length) { row.push(field); rows.push(row); }
    return rows;
  }

  function toFabrics(rows) {
    if (!rows.length) return [];
    const header = rows[0].map(name => name.trim().toLowerCase());
    return rows.slice(1).map(cells => {
      const get = name => {
        const index = header.indexOf(name);
        return index === -1 ? '' : String(cells[index] || '').trim();
      };
      return {
        code: get('code'),
        name: get('name'),
        summary: get('summary'),
        price: parseFloat(get('price')) || 0,
        priceTo: parseFloat(get('price_to')) || 0,
        priceNote: get('price_note'),
        width: get('width'),
        colours: get('colours'),
        suits: splitList(get('suits')),
        care: get('care'),
        inStock: get('in_stock') === '' ? true : isYes(get('in_stock')),
        photos: splitList(get('photos')),
        previews: splitList(get('previews')),
        reel: get('reel'),
        hidden: isYes(get('hidden'))
      };
    }).filter(fabric => fabric.code && fabric.name && !fabric.hidden);
  }

  async function fetchText(url) {
    const response = await fetch(url, { cache: 'no-cache' });
    if (!response.ok) throw new Error(url + ' responded ' + response.status);
    return response.text();
  }

  async function loadFabrics(shop) {
    // A published Google Sheet takes priority; the bundled CSV is the fallback.
    if (shop.fabricsCsvUrl) {
      try {
        const remote = toFabrics(parseCsv(await fetchText(shop.fabricsCsvUrl)));
        if (remote.length) return remote;
      } catch (err) {
        console.error('Sheet could not be loaded, using bundled data:', err);
      }
    }
    return toFabrics(parseCsv(await fetchText(LOCAL_FABRICS_URL)));
  }

  // ===== COLLECTION VIEW =====
  function renderChips() {
    const counts = {};
    state.fabrics.forEach(fabric => fabric.suits.forEach(use => { counts[use] = (counts[use] || 0) + 1; }));
    const uses = Object.keys(counts).sort((a, b) => counts[b] - counts[a]).slice(0, MAX_CHIPS);

    els.chips.textContent = '';
    ['All'].concat(uses).forEach(use => {
      const chip = h('button', {
        type: 'button',
        class: 'chip' + (use === state.filter ? ' chip--active' : ''),
        'aria-pressed': use === state.filter ? 'true' : 'false',
        text: use
      });
      chip.addEventListener('click', () => {
        state.filter = use;
        renderChips();
        renderGrid();
      });
      els.chips.appendChild(chip);
    });
  }

  function renderGrid() {
    const visible = state.fabrics.filter(fabric =>
      state.filter === 'All' || fabric.suits.indexOf(state.filter) !== -1);

    els.grid.textContent = '';
    visible.forEach(fabric => {
      const price = priceText(fabric);
      const media = h('div', { class: 'card__media' });
      if (fabric.photos.length) {
        const img = h('img', {
          src: thumbUrl(fabric.photos[0]),
          alt: fabric.name,
          loading: 'lazy',
          decoding: 'async'
        });
        img.addEventListener('error', function onError() {
          img.removeEventListener('error', onError);
          img.src = imageUrl(fabric.photos[0]);
        });
        media.appendChild(img);
      }
      if (!fabric.inStock) media.appendChild(h('span', { class: 'badge badge--out', text: 'Sold out' }));

      els.grid.appendChild(h('a', { class: 'card', href: '#/f/' + encodeURIComponent(fabric.code) }, [
        media,
        h('div', { class: 'card__body' }, [
          h('h2', { class: 'card__name', text: fabric.name }),
          h('p', { class: 'card__price' + (price ? '' : ' card__price--ask'), text: price || 'Ask price' })
        ])
      ]));
    });

    els.status.hidden = visible.length > 0;
    if (!visible.length) els.status.textContent = 'No fabrics here yet. Message us and we will help you find one.';
  }

  function renderShopSections() {
    const shop = state.shop;

    (shop.services || []).forEach(service => {
      els.services.appendChild(h('article', { class: 'service' }, [
        h('h3', { class: 'service__title', text: service.title }),
        h('p', { class: 'service__text', text: service.text }),
        externalLink({ class: 'text-link', href: waLink(service.message), text: 'Ask on WhatsApp' })
      ]));
    });
    document.getElementById('services-block').hidden = !(shop.services || []).length;

    (shop.faqs || []).forEach(item => {
      els.faq.appendChild(h('details', { class: 'faq__item' }, [
        h('summary', { class: 'faq__q', text: item.q }),
        h('p', { class: 'faq__a', text: item.a })
      ]));
    });
    document.getElementById('faq-block').hidden = !(shop.faqs || []).length;

    els.visit.appendChild(h('p', { class: 'visit__address', text: shop.address }));
    els.visit.appendChild(h('div', { class: 'visit__actions' }, [
      externalLink({ class: 'btn btn--ghost', href: shop.mapUrl, text: 'Get directions' }),
      h('a', { class: 'btn btn--ghost', href: 'tel:' + shop.phone, text: 'Call ' + shop.phoneDisplay }),
      externalLink({ class: 'btn btn--ghost', href: shop.instagram, text: 'Instagram' })
    ]));
    document.getElementById('visit-block').hidden = false;
  }

  // ===== SINGLE FABRIC VIEW =====
  function factRow(label, value) {
    if (!value) return null;
    return h('div', { class: 'fact' }, [
      h('dt', { class: 'fact__label', text: label }),
      h('dd', { class: 'fact__value', text: value })
    ]);
  }

  function renderDetail(fabric) {
    const price = priceText(fabric);
    const slides = fabric.photos.map(name => ({ name: name, preview: false }))
      .concat(fabric.previews.map(name => ({ name: name, preview: true })));

    const gallery = h('div', { class: 'gallery', tabindex: '0', 'aria-label': 'Photos of ' + fabric.name },
      slides.map((slide, index) => h('figure', { class: 'gallery__slide' }, [
        h('img', {
          src: imageUrl(slide.name),
          alt: slide.preview ? fabric.name + ', style preview' : fabric.name,
          loading: index === 0 ? 'eager' : 'lazy',
          decoding: 'async'
        }),
        slide.preview ? h('figcaption', { class: 'badge badge--preview', text: 'Style preview' }) : null
      ])));

    const share = h('button', { type: 'button', class: 'btn btn--ghost', text: 'Share' });
    share.addEventListener('click', async () => {
      const data = { title: fabric.name + ' | Aakar Fabrics', url: window.location.href };
      try {
        if (navigator.share) await navigator.share(data);
        else {
          await navigator.clipboard.writeText(data.url);
          share.textContent = 'Link copied';
          setTimeout(() => { share.textContent = 'Share'; }, 2000);
        }
      } catch (err) {
        if (err.name !== 'AbortError') console.error('Error sharing:', err);
      }
    });

    els.detail.textContent = '';
    els.detail.appendChild(h('article', { class: 'detail' }, [
      h('a', { class: 'back-link', href: '#/', text: '← All fabrics' }),
      slides.length ? gallery : null,
      slides.length > 1 ? h('p', { class: 'gallery__hint', text: 'Swipe for more photos' }) : null,
      h('div', { class: 'detail__body' }, [
        h('p', { class: 'detail__code', text: fabric.code }),
        h('h1', { class: 'detail__name', text: fabric.name }),
        fabric.summary ? h('p', { class: 'detail__summary', text: fabric.summary }) : null,
        h('p', { class: 'detail__price' + (price ? '' : ' detail__price--ask'), text: price || 'Ask us for today\'s price' }),
        fabric.priceNote ? h('p', { class: 'detail__note', text: fabric.priceNote }) : null,
        fabric.inStock ? null : h('p', { class: 'detail__out', text: 'Currently sold out. Message us for similar fabrics.' }),
        h('dl', { class: 'facts' }, [
          factRow('Good for', fabric.suits.join(', ')),
          factRow('Width', fabric.width),
          factRow('Colours', fabric.colours),
          factRow('Care', fabric.care)
        ]),
        // The WhatsApp enquiry lives in the sticky bar, so it is always in reach.
        h('div', { class: 'detail__actions' }, [
          fabric.reel ? externalLink({ class: 'btn btn--ghost', href: fabric.reel, text: 'Watch the reel' }) : null,
          share
        ]),
        fabric.previews.length ? h('p', {
          class: 'detail__disclaimer',
          text: 'Style previews are illustrations of how this fabric can look when stitched. The actual fabric, colour and fit will vary.'
        }) : null
      ])
    ]));
  }

  // ===== ROUTING =====
  function setCta(href, label) {
    els.cta.href = href;
    els.ctaLabel.textContent = label;
  }

  function route() {
    const match = window.location.hash.match(/^#\/f\/(.+)$/);
    const code = match ? decodeURIComponent(match[1]).toLowerCase() : '';
    const fabric = code ? state.fabrics.find(item => item.code.toLowerCase() === code) : null;

    if (fabric) {
      if (!els.list.hidden) state.listScroll = window.scrollY;
      renderDetail(fabric);
      els.list.hidden = true;
      els.detail.hidden = false;
      document.title = fabric.name + ' | Aakar Fabrics';
      setCta(waLink(enquiryMessage(fabric)), priceText(fabric) ? 'Enquire on WhatsApp' : 'Ask price on WhatsApp');
      window.scrollTo(0, 0);
    } else {
      els.detail.hidden = true;
      els.list.hidden = false;
      document.title = baseTitle;
      setCta(waLink("Hi Aakar Fabrics! I'm looking at your fabric collection."), 'Chat on WhatsApp');
      window.scrollTo(0, state.listScroll);
    }
  }

  // ===== START =====
  async function start() {
    if (els.year) els.year.textContent = new Date().getFullYear();
    try {
      state.shop = JSON.parse(await fetchText(SHOP_URL));
      state.fabrics = await loadFabrics(state.shop);
    } catch (err) {
      console.error('Catalogue could not be loaded:', err);
      els.status.textContent = 'The collection could not be loaded. Please message us on WhatsApp and we will share it with you.';
      return;
    }
    renderChips();
    renderGrid();
    renderShopSections();
    window.addEventListener('hashchange', route);
    route();
  }

  start();
})();
