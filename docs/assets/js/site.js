(function () {
  'use strict';
  var C = window.EVAKALA || { products: [], pages: [] };
  var root = document.body.getAttribute('data-root') || '';
  var $ = function (s, e) { return (e || document).querySelector(s); };
  var $$ = function (s, e) { return Array.prototype.slice.call((e || document).querySelectorAll(s)); };
  var el = function (tag, attrs, kids) {
    var n = document.createElement(tag);
    Object.keys(attrs || {}).forEach(function (k) { n.setAttribute(k, attrs[k]); });
    (kids || []).forEach(function (k) { n.append(k); });
    return n;
  };
  var wa = function (text) { return 'https://wa.me/' + C.whatsapp + '?text=' + encodeURIComponent(text); };
  var track = function (name, data) { if (window.gtag) window.gtag('event', name, data || {}); };

  /* Menu and search */
  $$('[data-open]').forEach(function (b) {
    b.addEventListener('click', function () {
      var d = document.getElementById(b.getAttribute('data-open') + '-pane');
      if (d && d.showModal) d.showModal();
    });
  });
  $$('dialog.pane').forEach(function (d) {
    d.addEventListener('click', function (e) {
      if (e.target === d || e.target.closest('[data-close]') || e.target.closest('a')) d.close();
    });
  });
  var q = $('#search-q'), hits = $('#search-hits'), note = $('#search-note');
  var search = function () {
    var words = q.value.toLowerCase().split(/\s+/).filter(Boolean);
    var match = function (x) {
      var hay = (x.name + ' ' + x.cat + ' ' + (x.kw || '')).toLowerCase();
      return words.every(function (w) { return hay.indexOf(w) >= 0 || (w.length > 3 && w.slice(-1) === 's' && hay.indexOf(w.slice(0, -1)) >= 0); });
    };
    var found = words.length ? C.products.concat(C.pages).filter(match) : C.products.slice(0, 6);
    hits.textContent = '';
    found.forEach(function (x) {
      var kids = x.img ? [el('img', { src: root + x.img, alt: '', width: 64, height: 64 })] : [];
      var t = el('span', {}, [el('b', {}, [x.name]), el('small', {}, [x.cat.toUpperCase()])]);
      hits.append(el('li', {}, [el('a', { href: root + x.url }, kids.concat(t))]));
    });
    note.textContent = !words.length ? 'Popular pieces' : found.length ? found.length + (found.length === 1 ? ' result' : ' results') : 'Nothing matched. Try “ruby”, “ring” or “appointment”.';
  };
  if (q) { q.addEventListener('input', search); search(); }

  /* Wishlist, kept in this browser */
  var KEY = 'evakala-wishlist';
  var read = function () {
    try {
      var v = JSON.parse(localStorage.getItem(KEY));
      return Array.isArray(v) ? v.filter(function (s) { return C.products.some(function (p) { return p.slug === s; }); }) : [];
    } catch (e) { return []; }
  };
  var list = read();
  var save = function () { try { localStorage.setItem(KEY, JSON.stringify(list)); } catch (e) { /* private mode: kept for this page only */ } };
  var paint = function () {
    $$('[data-wish]').forEach(function (b) {
      var on = list.indexOf(b.getAttribute('data-wish')) >= 0;
      b.setAttribute('aria-pressed', on);
      var t = $('[data-wish-text]', b);
      if (t) t.textContent = on ? 'SAVED TO WISHLIST' : 'SAVE TO WISHLIST';
    });
    $$('[data-wish-count]').forEach(function (n) { n.textContent = list.length; n.hidden = !list.length; });
    var page = $('#wishlist-items');
    if (!page) return;
    page.textContent = '';
    var chosen = list.map(function (s) { return C.products.find(function (p) { return p.slug === s; }); });
    chosen.forEach(function (p) {
      var rm = el('button', { type: 'button', class: 'linkbtn', 'aria-label': 'Remove ' + p.name }, ['Remove']);
      rm.addEventListener('click', function () { toggle(p.slug); });
      page.append(el('div', {}, [
        el('a', { class: 'mini', href: root + p.url }, [el('img', { src: root + p.img, alt: p.alt, width: 640, height: 640 }), el('span', { class: 'cg' }, [p.name])]),
        el('div', { style: 'text-align:center' }, [rm])
      ]));
    });
    $('#wishlist-empty').hidden = !!list.length;
    $('#wishlist-actions').hidden = !list.length;
    $('#wishlist-enquire').href = wa('Hi Evakala, I would like to know more about: ' + chosen.map(function (p) { return p.name; }).join(', ') + '.');
  };
  var toggle = function (s) {
    var i = list.indexOf(s);
    if (i >= 0) list.splice(i, 1); else { list.push(s); track('add_to_wishlist', { item_id: s }); }
    save(); paint();
  };
  document.addEventListener('click', function (e) {
    var b = e.target.closest('[data-wish]');
    if (b) toggle(b.getAttribute('data-wish'));
    var a = e.target.closest('a[href*="wa.me"],a[href^="tel:"],a[href^="mailto:"]');
    if (a) track('contact', { method: a.href.split(':')[0] === 'https' ? 'whatsapp' : a.href.split(':')[0] });
  });
  window.addEventListener('storage', function (e) { if (e.key === KEY) { list = read(); paint(); } });
  window.addEventListener('pageshow', function (e) { if (e.persisted) { list = read(); paint(); } });
  paint();

  /* Carousel */
  $$('[data-carousel]').forEach(function (b) {
    b.addEventListener('click', function () {
      var t = $('[data-track]');
      t.scrollBy({ left: b.getAttribute('data-carousel') * Math.max(280, t.clientWidth * 0.7) });
    });
  });

  /* Everyday filter */
  $$('[data-filter]').forEach(function (b) {
    b.addEventListener('click', function () {
      var f = b.getAttribute('data-filter');
      $$('[data-filter]').forEach(function (x) { x.classList.toggle('on', x === b); x.setAttribute('aria-pressed', x === b); });
      $$('[data-group]').forEach(function (c) { c.hidden = f !== 'all' && c.getAttribute('data-group') !== f; });
    });
  });

  /* Forms. With an endpoint set in site.config.json they post there; otherwise they open WhatsApp or email. */
  var say = function (form, text, err, link) {
    var m = $('.fmsg', form) || form.parentElement.querySelector('.fmsg');
    m.className = 'fmsg' + (err ? ' err' : '');
    m.textContent = text;
    if (link) m.append(' ', el('a', { href: link, target: '_blank', rel: 'noopener' }, ['Open it again']));
  };
  var post = function (form, url, done) {
    var b = $('[type=submit]', form);
    b.disabled = true;
    fetch(url, { method: 'POST', headers: { Accept: 'application/json' }, body: new FormData(form) })
      .then(function (r) { if (!r.ok) throw new Error(r.status); form.reset(); say(form, done); })
      .catch(function () { say(form, 'Sorry, that did not go through. Please message us on WhatsApp or write to ' + C.email + '.', true); })
      .finally(function () { b.disabled = false; });
  };
  var appt = $('[data-form=appointment]');
  if (appt) {
    var now = new Date();
    appt.date.min = new Date(now - now.getTimezoneOffset() * 60000).toISOString().slice(0, 10);
    var hours = function () {
      var sunday = appt.date.value && new Date(appt.date.value + 'T00:00').getDay() === 0;
      appt.time.max = sunday ? '17:00' : '21:00';
    };
    appt.date.addEventListener('change', hours);
    appt.addEventListener('submit', function (e) {
      e.preventDefault();
      if (C.appointmentEndpoint) { post(appt, C.appointmentEndpoint, 'Thank you. We will confirm your appointment by phone or WhatsApp.'); track('book_appointment'); return; }
      var day = new Date(appt.date.value + 'T00:00').toLocaleDateString('en-IN', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' });
      var url = wa(['Hi Evakala, I would like to book an appointment.', 'Name: ' + appt.elements.name.value.trim(), 'Phone: ' + appt.phone.value.trim(), 'Date: ' + day,
        appt.time.value && 'Time: ' + appt.time.value, appt.note.value.trim() && 'I would like to see: ' + appt.note.value.trim()].filter(Boolean).join('\n'));
      window.open(url, '_blank', 'noopener');
      say(appt, 'Your request is ready in WhatsApp. Press send there and we will confirm your appointment.', false, url);
      track('book_appointment');
    });
  }
  var news = $('[data-form=newsletter]');
  if (news) news.addEventListener('submit', function (e) {
    e.preventDefault();
    track('sign_up', { method: 'newsletter' });
    if (C.newsletterEndpoint) { post(news, C.newsletterEndpoint, 'Thank you. You are on the list.'); return; }
    location.href = 'mailto:' + C.email + '?subject=' + encodeURIComponent('Newsletter subscription') + '&body=' + encodeURIComponent('Please add ' + news.email.value.trim() + ' to the Evakala mailing list.');
    say(news, 'Your email app should now be open with a ready-made request. Press send to subscribe, or write to ' + C.email + '.');
  });

  /* Motion, as in the original design */
  var mx = $('.mx');
  var still = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var vid = $('.hero-video');
  if (vid) {
    vid.muted = true;
    if (still) { vid.removeAttribute('autoplay'); vid.pause(); }
    else { var pr = vid.play(); if (pr && pr.catch) pr.catch(function () {}); }
  }
  var par = still ? [] : $$('[data-speed]');
  if (!still && 'IntersectionObserver' in window) {
    mx.classList.add('anim');
    var io = new IntersectionObserver(function (ents) {
      ents.forEach(function (en) {
        if (!en.isIntersecting) return;
        io.unobserve(en.target);
        if (en.target.matches('.rv:not(.clip), .line')) en.target.classList.add('in');
        Array.prototype.forEach.call(en.target.children, function (c) { if (c.matches('.rv.clip')) c.classList.add('in'); });
      });
    }, { threshold: 0.01, rootMargin: '0px 0px -6% 0px' });
    // Browsers treat a fully clipped element as off screen, so clipped images are revealed through their parent.
    $$('.rv, .line', mx).forEach(function (n) { io.observe(n.classList.contains('clip') ? n.parentElement : n); });
  }
  var hdr = $('.hdr'), ticking = false;
  var update = function () {
    ticking = false;
    var vh = window.innerHeight;
    par.forEach(function (n) {
      var r = n.parentElement.getBoundingClientRect();
      if (r.bottom < -200 || r.top > vh + 200) return;
      n.style.transform = 'translate3d(0,' + ((r.top + r.height / 2 - vh / 2) * -n.getAttribute('data-speed')).toFixed(1) + 'px,0) scale(' + (n.getAttribute('data-scale') || 1) + ')';
    });
    hdr.classList.toggle('scrolled', window.scrollY > 60);
  };
  var tick = function () { if (!ticking) { ticking = true; requestAnimationFrame(update); } };
  window.addEventListener('scroll', tick, { passive: true });
  window.addEventListener('resize', tick);
  update();
})();
