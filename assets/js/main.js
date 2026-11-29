/* =====================================================================
   WEBZO — main.js  (vanilla JS, no dependencies)
   Sections:
     1. Helpers
     2. Render editable content (metrics, process, case studies)
     3. Navbar: scroll state, active link, mobile menu
     4. Motion: split-text, count-up, spotlight cards, magnet buttons,
        cursor glow   (ideas ported from React Bits, reactbits.dev)
     5. Tabs + process timeline
     6. Modals (case studies, privacy policy)
     7. Inquiry form (Web3Forms / FormSubmit)
     8. Floating quick-connect
   All animation writes go through transform / opacity and are batched
   with requestAnimationFrame. Everything respects reduced motion.
   ===================================================================== */
(() => {
  'use strict';

  /* ---------- 1. Helpers ---------- */
  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => Array.from(el.querySelectorAll(s));
  const esc = (v) => String(v).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
  const C = window.WEBZO_CONTENT || { metrics: [], process: [], caseStudies: [] };
  // Concept projects are labelled as such everywhere they appear (honest, not past client work).
  const conceptTag = (item) => (item && item.concept)
    ? '<span class="concept-tag" title="A demonstration of our approach, not a past client engagement">Concept project</span>' : '';
  const arrow = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg>';

  /* ---------- 2. Render editable content ---------- */
  const fmt = (n, d) => n.toLocaleString('en-IN', { minimumFractionDigits: d, maximumFractionDigits: d });

  const metricsEl = $('#hero-metrics');
  if (metricsEl) {
    metricsEl.innerHTML = C.metrics.map((m) => `
      <div class="metric">
        <dt>${esc(m.label)}</dt>
        <dd>${esc(m.prefix || '')}<span data-count="${esc(m.value)}" data-decimals="${esc(m.decimals || 0)}">${fmt(m.value, m.decimals || 0)}</span><span class="unit">${esc(m.suffix || '')}</span></dd>
      </div>`).join('');
  }

  // Case study cover art: small generated SVG scenes in the orbital style, one per card.
  const caseArt = (i) => {
    const arts = [
      // conversion: rising bars + orbit
      '<svg viewBox="0 0 400 150" preserveAspectRatio="xMidYMid slice"><g fill="#00D8E8">' +
        [30, 48, 40, 64, 58, 86, 104].map((h, k) => `<rect x="${40 + k * 34}" y="${130 - h}" width="20" height="${h}" rx="4" fill-opacity="${0.25 + k * 0.1}"/>`).join('') +
        '</g><path d="M40 112 C120 100 180 80 300 30" fill="none" stroke="#111419" stroke-width="2" stroke-dasharray="4 6" stroke-opacity=".6"/><circle cx="300" cy="30" r="7" fill="#111419"/><circle cx="330" cy="72" r="42" fill="none" stroke="#00D8E8" stroke-opacity=".5"/></svg>',
      // global: globe rings + nodes
      '<svg viewBox="0 0 400 150" preserveAspectRatio="xMidYMid slice"><g fill="none" stroke="#00D8E8" stroke-opacity=".45"><circle cx="200" cy="80" r="62"/><ellipse cx="200" cy="80" rx="62" ry="22"/><ellipse cx="200" cy="80" rx="26" ry="62"/></g><g fill="#111419"><circle cx="160" cy="58" r="4"/><circle cx="238" cy="96" r="4"/><circle cx="214" cy="38" r="4"/></g><path d="M160 58 Q200 20 214 38 M214 38 Q260 60 238 96" fill="none" stroke="#00D8E8" stroke-width="2"/><circle cx="96" cy="40" r="10" fill="#00D8E8" fill-opacity=".25"/><circle cx="318" cy="118" r="14" fill="#00D8E8" fill-opacity=".18"/></svg>',
      // AI: document + node network
      '<svg viewBox="0 0 400 150" preserveAspectRatio="xMidYMid slice"><rect x="70" y="26" width="84" height="104" rx="8" fill="#FFFFFF" stroke="#94A3B8" stroke-opacity=".4"/><g stroke="#94A3B8" stroke-opacity=".5" stroke-width="4" stroke-linecap="round"><path d="M86 50h52M86 66h40M86 82h52M86 98h30"/></g><g stroke="#00D8E8" stroke-opacity=".6" fill="none"><path d="M154 78 L230 50 L300 78 L230 108 Z M230 50 L230 108 M300 78 L350 60"/></g><g fill="#00D8E8"><circle cx="230" cy="50" r="6"/><circle cx="230" cy="108" r="6"/><circle cx="300" cy="78" r="9"/></g><circle cx="350" cy="60" r="5" fill="#111419"/></svg>'
    ];
    return arts[i % arts.length];
  };

  const caseGrid = $('#case-grid');
  if (caseGrid) {
    caseGrid.innerHTML = C.caseStudies.map((cs, i) => `
      <article class="card case spotlight">
        <div class="case__art" aria-hidden="true">${caseArt(i)}</div>
        <div class="case__body">
          <div class="case__top"><span class="case__sector">${esc(cs.sector)}</span>${conceptTag(cs)}</div>
          <h3>${esc(cs.title)}</h3>
          <div class="case__metric"><strong>${esc(cs.metric)}</strong><span>${esc(cs.metricLabel)}</span></div>
          <p>${esc(cs.summary)}</p>
          <button class="case__btn" type="button" data-case="${i}" aria-haspopup="dialog">View case study ${arrow}</button>
        </div>
      </article>`).join('');
  }

  // Work page: full concept write-ups rendered in the page (no modal needed).
  const caseDetail = $('#case-detail');
  if (caseDetail) {
    caseDetail.innerHTML = C.caseStudies.map((cs, i) => `
      <article class="concept" id="concept-${i + 1}">
        <div class="concept__art" aria-hidden="true">${caseArt(i)}</div>
        <div class="concept__body">
          <div class="case__top"><span class="case__sector">${esc(cs.sector)}</span>${conceptTag(cs)}</div>
          <h2>${esc(cs.title)}</h2>
          <p class="concept__lead">${esc(cs.summary)}</p>
          <div class="cm__grid">
            <div class="cm__block"><h3>The challenge</h3><p>${esc(cs.problem)}</p></div>
            <div class="cm__block"><h3>Our approach</h3><p>${esc(cs.solution)}</p></div>
          </div>
          <h3 class="cm__h">Targets we design for</h3>
          <div class="cm__results">${cs.results.map(([v, l]) => `<div><strong>${esc(v)}</strong><span>${esc(l)}</span></div>`).join('')}</div>
          <ul class="tags">${cs.stack.map((t) => `<li>${esc(t)}</li>`).join('')}</ul>
        </div>
      </article>`).join('');
  }

  /* ---------- 3. Navbar ---------- */
  const nav = $('.nav');
  let ticking = false;
  const onScroll = () => {
    if (ticking) return;
    ticking = true;
    requestAnimationFrame(() => { nav.classList.toggle('is-scrolled', window.scrollY > 8); ticking = false; });
  };
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  // Active nav link is set per page at build time (aria-current="page").

  // Mobile menu
  const toggle = $('.nav__toggle');
  const menu = $('#mobile-menu');
  const setMenu = (open) => {
    menu.hidden = !open;
    toggle.setAttribute('aria-expanded', String(open));
    toggle.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
    document.body.classList.toggle('menu-open', open);
    if (open) { const first = $('a', menu); if (first) first.focus({ preventScroll: true }); }
  };
  toggle.addEventListener('click', () => setMenu(menu.hidden));
  $$('a', menu).forEach((a) => a.addEventListener('click', () => setMenu(false)));
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && !menu.hidden) { setMenu(false); toggle.focus(); } });
  window.matchMedia('(min-width: 1025px)').addEventListener('change', (e) => { if (e.matches) setMenu(false); });

  /* ---------- 4. Motion ---------- */
  // 4a. Split-text headline (React Bits "SplitText"/"BlurText" idea; opacity + transform only, no filter).
  const splitEl = $('.blur-text');
  if (splitEl && !reduceMotion) {
    // Keeps <br> line breaks and non-breaking spaces so the lines never reflow.
    const parts = []; let n = 0;
    splitEl.childNodes.forEach((node) => {
      if (node.nodeName === 'BR') { parts.push('<br>'); return; }
      node.textContent.split(/[ \n\t]+/).filter(Boolean).forEach((w) => parts.push(`<span class="word" aria-hidden="true" style="--i:${n++}">${esc(w)}</span>`));
    });
    splitEl.setAttribute('aria-label', splitEl.textContent.replace(/\s+/g, ' ').trim());
    splitEl.innerHTML = parts.join(' ');
    splitEl.classList.add('split-ready');
  }

  // 4b. Count-up (React Bits "CountUp" idea). Text width is fixed by tabular numerals, so no layout shift.
  const countUp = (el) => {
    const end = parseFloat(el.dataset.count);
    const dec = parseInt(el.dataset.decimals, 10) || 0;
    if (reduceMotion || !isFinite(end)) return;
    const dur = 1600; let t0 = null;
    const step = (t) => {
      if (t0 === null) t0 = t;
      const p = Math.min(1, (t - t0) / dur);
      const eased = 1 - Math.pow(1 - p, 3);
      el.textContent = fmt(end * eased, dec);
      if (p < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  };
  $$('[data-count]').forEach((el) => setTimeout(() => countUp(el), 350));

  // 4c. Spotlight cards (React Bits "SpotlightCard"): glow element moved with translate3d.
  const bindSpotlight = (card) => {
    if (!finePointer || reduceMotion) return;
    const spot = document.createElement('span');
    spot.className = 'spot';
    spot.setAttribute('aria-hidden', 'true');
    card.prepend(spot);
    let raf = 0;
    card.addEventListener('pointermove', (e) => {
      const r = card.getBoundingClientRect();
      const x = e.clientX - r.left, y = e.clientY - r.top;
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => { spot.style.transform = `translate3d(${x}px, ${y}px, 0)`; });
    });
  };
  $$('.spotlight').forEach(bindSpotlight);

  // 4d. Magnet buttons (React Bits "Magnet"): small pull toward the pointer.
  if (finePointer && !reduceMotion) {
    $$('.magnet').forEach((btn) => {
      let raf = 0;
      btn.addEventListener('pointermove', (e) => {
        const r = btn.getBoundingClientRect();
        const dx = (e.clientX - (r.left + r.width / 2)) * 0.18;
        const dy = (e.clientY - (r.top + r.height / 2)) * 0.28;
        cancelAnimationFrame(raf);
        raf = requestAnimationFrame(() => { btn.style.transform = `translate3d(${dx}px, ${dy}px, 0)`; });
      });
      btn.addEventListener('pointerleave', () => { cancelAnimationFrame(raf); btn.style.transform = ''; });
    });
  }

  // 4e. Cursor glow: one fixed radial gradient following the pointer.
  const glow = $('.cursor-glow');
  if (glow && finePointer && !reduceMotion) {
    let gx = 0, gy = 0, raf = 0;
    window.addEventListener('pointermove', (e) => {
      gx = e.clientX; gy = e.clientY;
      if (!raf) raf = requestAnimationFrame(() => { glow.style.transform = `translate3d(${gx}px, ${gy}px, 0)`; raf = 0; });
      glow.classList.add('is-on');
    }, { passive: true });
    document.addEventListener('pointerleave', () => glow.classList.remove('is-on'));
  }

  // 4f. Landscape parallax: each [data-depth] layer of the hero illustration shifts with
  //     scroll (and a little with the pointer). One rAF per frame, transform only, and it
  //     stops working once the hero has scrolled out of view.
  // Home hero: the floating UI cards tilt in 3D with the pointer, over the WebGL scene.
  const tiltEl = $('.hero__visual');
  if (tiltEl && finePointer && !reduceMotion) {
    let tiltRaf = 0, rx = 0, ry = 0;
    window.addEventListener('pointermove', (e) => {
      ry = ((e.clientX / window.innerWidth) * 2 - 1) * 7;
      rx = -((e.clientY / window.innerHeight) * 2 - 1) * 5;
      if (!tiltRaf) tiltRaf = requestAnimationFrame(() => {
        tiltRaf = 0;
        if (window.scrollY < 900) tiltEl.style.transform = `perspective(1100px) rotateX(${rx.toFixed(2)}deg) rotateY(${ry.toFixed(2)}deg)`;
      });
    }, { passive: true });
  }

  const depthLayers = $$('.scape [data-depth]');
  if (depthLayers.length && !reduceMotion) {
    const scapeHost = depthLayers[0].closest('.hero, .page-hero') || document.body;
    let px = 0, raf = 0;
    const paint = () => {
      raf = 0;
      const y = window.scrollY;
      if (y > scapeHost.offsetHeight + 200) return;
      depthLayers.forEach((l) => {
        const d = parseFloat(l.dataset.depth) || 0;
        l.style.transform = `translate3d(${(px * d * -40).toFixed(1)}px, ${(y * d).toFixed(1)}px, 0)`;
      });
    };
    const queue = () => { if (!raf) raf = requestAnimationFrame(paint); };
    window.addEventListener('scroll', queue, { passive: true });
    if (finePointer) {
      window.addEventListener('pointermove', (e) => { px = (e.clientX / window.innerWidth) * 2 - 1; queue(); }, { passive: true });
    }
    paint();
  }

  // 4g. Gentle scroll reveal for cards and section headings (opacity + translate only).
  //     Content is only hidden once JS is running and IntersectionObserver exists.
  if ('IntersectionObserver' in window && !reduceMotion) {
    const targets = $$('.section__head, .card, .steps__item, .rhythm li, .faq details, .concept, .svc, .cta, .tabs, .timeline, .contact__item, .facts div');
    const io = new IntersectionObserver((entries) => {
      entries.forEach((en) => { if (en.isIntersecting) { en.target.classList.add('is-in'); io.unobserve(en.target); } });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.08 });
    targets.forEach((el) => {
      const sibs = Array.from(el.parentElement.children).filter((c) => targets.includes(c));
      el.style.setProperty('--rd', Math.min(sibs.indexOf(el), 5));
      el.classList.add('reveal');
      io.observe(el);
    });
    document.documentElement.classList.add('reveal-on');
  }

  /* ---------- 5. Tabs + timeline ---------- */
  // Accessible tabs (WAI-ARIA pattern): click, arrow keys, Home/End.
  $$('[data-tabs]').forEach((root) => {
    const tabs = $$('[role="tab"]', root);
    const select = (tab, focus) => {
      tabs.forEach((t) => {
        const on = t === tab;
        t.setAttribute('aria-selected', String(on));
        t.tabIndex = on ? 0 : -1;
        const panel = document.getElementById(t.getAttribute('aria-controls'));
        if (panel) panel.hidden = !on;
      });
      if (focus) tab.focus();
    };
    tabs.forEach((t, i) => {
      t.addEventListener('click', () => select(t));
      t.addEventListener('keydown', (e) => {
        const map = { ArrowRight: i + 1, ArrowDown: i + 1, ArrowLeft: i - 1, ArrowUp: i - 1, Home: 0, End: tabs.length - 1 };
        if (!(e.key in map)) return;
        e.preventDefault();
        select(tabs[(map[e.key] + tabs.length) % tabs.length], true);
      });
    });
  });

  // Process timeline: fills content from site-content.js and animates the track with scaleX.
  const tl = $('[data-timeline]');
  if (tl && C.process.length) {
    const btns = $$('[data-step]', tl);
    const panel = $('.timeline__panel', tl);
    const show = (idx, focus) => {
      const s = C.process[idx];
      btns.forEach((b, i) => {
        b.setAttribute('aria-selected', String(i === idx));
        b.tabIndex = i === idx ? 0 : -1;
        b.classList.toggle('is-done', i < idx);
      });
      tl.style.setProperty('--progress', btns.length > 1 ? idx / (btns.length - 1) : 1);
      $('[data-step-title]', tl).textContent = s.title;
      $('[data-step-desc]', tl).textContent = s.desc;
      $('[data-step-list]', tl).innerHTML = s.deliverables.map((d) => `<li>${esc(d)}</li>`).join('');
      $('[data-step-time]', tl).textContent = s.time;
      panel.classList.remove('is-swapping'); void panel.offsetWidth; panel.classList.add('is-swapping');
      if (focus) btns[idx].focus();
    };
    btns.forEach((b, i) => {
      b.addEventListener('click', () => show(i));
      b.addEventListener('keydown', (e) => {
        const map = { ArrowRight: i + 1, ArrowDown: i + 1, ArrowLeft: i - 1, ArrowUp: i - 1, Home: 0, End: btns.length - 1 };
        if (!(e.key in map)) return;
        e.preventDefault();
        show((map[e.key] + btns.length) % btns.length, true);
      });
    });
    show(0);
    panel.classList.remove('is-swapping');
  }

  /* ---------- 5b. More motion (transform / opacity only; skipped for reduced motion) ---------- */
  if (!reduceMotion) {
    // Headlines rise in word by word when they scroll into view.
    const heads = $$('.section__head h2, h2.h2, .page-hero h1, .cta h2, .contact__info h1').filter((h) => !h.children.length);
    heads.forEach((h) => {
      const txt = h.textContent.trim();
      h.setAttribute('aria-label', txt);
      h.innerHTML = txt.split(/\s+/).map((w, i) => `<span class="w" aria-hidden="true" style="--i:${i}">${esc(w)}</span>`).join(' ');
      h.classList.add('words');
    });
    if ('IntersectionObserver' in window) {
      const wio = new IntersectionObserver((en) => en.forEach((e) => { if (e.isIntersecting) { e.target.classList.add('is-in'); wio.unobserve(e.target); } }), { threshold: 0.2 });
      heads.forEach((h) => wio.observe(h));
    } else heads.forEach((h) => h.classList.add('is-in'));

    // Cards lean toward the pointer in 3D.
    if (finePointer) {
      $$('.card, .steps__item, .rhythm li, .contact__item').forEach((c) => {
        let r = 0;
        c.addEventListener('pointermove', (e) => {
          const b = c.getBoundingClientRect();
          const x = (e.clientX - b.left) / b.width - 0.5, y = (e.clientY - b.top) / b.height - 0.5;
          cancelAnimationFrame(r);
          r = requestAnimationFrame(() => { c.style.transform = `perspective(900px) rotateX(${(-y * 5).toFixed(2)}deg) rotateY(${(x * 6).toFixed(2)}deg) translateY(-4px)`; });
        });
        c.addEventListener('pointerleave', () => { cancelAnimationFrame(r); c.style.transform = ''; });
      });
    }

    // Tabs and the process timeline play through on their own while in view,
    // pause on hover, and stop for good once the visitor clicks or uses the keyboard.
    const autoplay = (root, getBtns, ms) => {
      let timer = 0, stopped = false;
      const tick = () => { const b = getBtns(); const i = b.findIndex((x) => x.getAttribute('aria-selected') === 'true'); b[(i + 1) % b.length].click(); };
      const run = () => { clearInterval(timer); if (!stopped) timer = setInterval(tick, ms); };
      const stop = () => { stopped = true; clearInterval(timer); };
      root.addEventListener('pointerdown', stop);
      root.addEventListener('keydown', stop);
      root.addEventListener('pointerenter', () => clearInterval(timer));
      root.addEventListener('pointerleave', run);
      new IntersectionObserver((en) => { if (en[0].isIntersecting) run(); else clearInterval(timer); }, { threshold: 0.4 }).observe(root);
    };
    $$('[data-tabs]').forEach((r) => autoplay(r, () => $$('[role="tab"]', r), 5000));
    if (tl) autoplay(tl, () => $$('[data-step]', tl), 4500);
  }

  /* ---------- 6. Modals ---------- */
  let lastFocus = null;
  const openModal = (dlg) => {
    lastFocus = document.activeElement;
    if (typeof dlg.showModal === 'function') dlg.showModal(); else dlg.setAttribute('open', '');
    document.body.style.overflow = 'hidden';
    const box = $('.modal__box', dlg); if (box) box.scrollTop = 0;
  };
  const closeModal = (dlg) => {
    if (typeof dlg.close === 'function') dlg.close(); else dlg.removeAttribute('open');
  };
  $$('dialog.modal').forEach((dlg) => {
    dlg.addEventListener('close', () => { document.body.style.overflow = ''; if (lastFocus) lastFocus.focus({ preventScroll: true }); });
    dlg.addEventListener('click', (e) => { if (e.target === dlg || e.target.closest('[data-close]')) closeModal(dlg); });
  });
  document.addEventListener('click', (e) => {
    const opener = e.target.closest('[data-open]');
    if (opener) { const dlg = document.getElementById(opener.dataset.open); if (dlg) openModal(dlg); }
  });

  const caseModal = $('#case-modal');
  const caseBody = $('#case-modal-body');
  document.addEventListener('click', (e) => {
    const btn = e.target.closest('[data-case]');
    if (!btn) return;
    const i = Number(btn.dataset.case);
    const cs = C.caseStudies[i];
    if (!cs) return;
    caseBody.innerHTML = `
      <div class="cm__art" aria-hidden="true">${caseArt(i)}</div>
      <div class="case__top"><span class="case__sector">${esc(cs.sector)}</span>${conceptTag(cs)}</div>
      <h2 class="cm__title" id="case-modal-title">${esc(cs.title)}</h2>
      <div class="cm__grid">
        <div class="cm__block"><h3>The challenge</h3><p>${esc(cs.problem)}</p></div>
        <div class="cm__block"><h3>Our approach</h3><p>${esc(cs.solution)}</p></div>
      </div>
      <h3 class="cm__h">Targets we design for</h3>
      <div class="cm__results">${cs.results.map(([v, l]) => `<div><strong>${esc(v)}</strong><span>${esc(l)}</span></div>`).join('')}</div>
      <ul class="tags">${cs.stack.map((t) => `<li>${esc(t)}</li>`).join('')}</ul>
      ${cs.concept ? '<p class="cm__note">Concept project: a demonstration of how we would approach this problem. Figures are design targets, not results from a past client.</p>' : ''}
      <div style="margin-top:24px"><a class="btn btn--primary" href="contact.html#inquiry" data-close>Discuss a similar project ${arrow}</a></div>`;
    openModal(caseModal);
  });

  /* ---------- 7. Inquiry form ---------- */
  const form = $('#inquiry');
  if (form) {
    const status = $('.form__status', form);
    const success = $('.form__success', form);
    const PLACEHOLDER_KEY = 'YOUR_WEB3FORMS_ACCESS_KEY';
    const LIVE_HOSTS = ['webzo.co.in', 'www.webzo.co.in'];

    const rules = {
      name: (v) => v.trim().length >= 2 || 'Please enter your full name.',
      email: (v) => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.trim()) || 'Please enter a valid email address.',
      phone: (v) => v.replace(/\D/g, '').length >= 8 || 'Please enter a valid phone number with country code.',
      service: (v) => !!v || 'Please choose a service.',
      budget: (v) => !!v || 'Please choose a budget range.',
      message: (v) => v.trim().length >= 20 || 'Please add a few more details (20 characters or more).'
    };
    const validateField = (input) => {
      const rule = rules[input.name];
      if (!rule) return true;
      const res = rule(input.value);
      const field = input.closest('.field');
      const err = $('.field__err', field);
      const ok = res === true;
      field.classList.toggle('is-invalid', !ok);
      input.setAttribute('aria-invalid', String(!ok));
      if (err) { err.textContent = ok ? '' : res; if (err.id) input.setAttribute('aria-describedby', err.id); }
      return ok;
    };
    Object.keys(rules).forEach((name) => {
      const input = form.elements[name];
      input.addEventListener('blur', () => { if (input.value) validateField(input); });
      input.addEventListener('input', () => { if (input.closest('.field').classList.contains('is-invalid')) validateField(input); });
      input.addEventListener('change', () => validateField(input));
    });

    const setStatus = (html, isError) => { status.innerHTML = html; status.classList.toggle('is-error', !!isError); };
    const showSuccess = (msg, title) => {
      if (msg) $('[data-success-msg]', success).textContent = msg;
      if (title) $('h3', success).textContent = title;
      success.hidden = false;
      $('button', success).focus();
    };
    const fallback = 'Please email us at <a href="mailto:contact@webzo.co.in">contact@webzo.co.in</a> or message us on <a href="https://wa.me/916353002399" target="_blank" rel="noopener">WhatsApp</a>.';

    form.addEventListener('submit', async (e) => {
      e.preventDefault();
      setStatus('');
      const inputs = Object.keys(rules).map((n) => form.elements[n]);
      const results = inputs.map((inp) => validateField(inp));
      const firstBad = inputs[results.indexOf(false)];
      if (firstBad) { firstBad.focus(); setStatus('Please fix the highlighted fields.', true); return; }

      // Honeypot: if a bot ticked the hidden box, pretend success and send nothing.
      if (form.elements.botcheck && form.elements.botcheck.checked) { showSuccess(); return; }

      const data = Object.fromEntries(new FormData(form).entries());
      delete data.botcheck;
      data.replyto = data.email;

      const keyMissing = 'access_key' in data && data.access_key === PLACEHOLDER_KEY;
      form.classList.add('is-loading');

      if (keyMissing) {
        // The Web3Forms key has not been added yet. Never fake a send on the live domain.
        await new Promise((r) => setTimeout(r, 900));
        form.classList.remove('is-loading');
        if (LIVE_HOSTS.includes(location.hostname)) {
          setStatus('Our form is being set up right now. ' + fallback, true);
        } else {
          showSuccess('Nothing was sent. Add your Web3Forms access key in index.html and inquiries will arrive at contact@webzo.co.in.', 'Preview mode: form not connected yet');
        }
        return;
      }

      try {
        const res = await fetch(form.action, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
          body: JSON.stringify(data)
        });
        const json = await res.json().catch(() => ({}));
        if (!res.ok || json.success === false || json.success === 'false') throw new Error(json.message || 'Request failed');
        form.reset();
        $$('.field', form).forEach((f) => f.classList.remove('is-invalid'));
        showSuccess();
      } catch (err) {
        setStatus('Sorry, your message could not be sent. ' + fallback, true);
      } finally {
        form.classList.remove('is-loading');
      }
    });

    $('[data-reset-form]', form).addEventListener('click', () => {
      success.hidden = true;
      form.reset();
      setStatus('');
      form.elements.name.focus();
    });
  }

  /* ---------- 8. Floating quick-connect ---------- */
  const quick = $('[data-quick]');
  if (quick) {
    const qBtn = $('.quick__btn', quick);
    const qMenu = $('#quick-menu');
    const setQuick = (open) => { qMenu.hidden = !open; qBtn.setAttribute('aria-expanded', String(open)); };
    qBtn.addEventListener('click', (e) => { e.stopPropagation(); setQuick(qMenu.hidden); });
    $$('a', qMenu).forEach((a) => a.addEventListener('click', () => setQuick(false)));
    document.addEventListener('click', (e) => { if (!qMenu.hidden && !quick.contains(e.target)) setQuick(false); });
    document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && !qMenu.hidden) { setQuick(false); qBtn.focus(); } });
  }
})();
