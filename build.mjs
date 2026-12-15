// Builds the static site from src/ into docs/. No dependencies: node build.mjs
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import * as D from './src/data.mjs';

const ROOT = path.dirname(fileURLToPath(import.meta.url));
const OUT = path.join(ROOT, 'docs');
const read = f => fs.readFileSync(path.join(ROOT, 'src', f), 'utf8').replace(/\r\n/g, '\n');
const cfg = JSON.parse(fs.readFileSync(path.join(ROOT, 'site.config.json'), 'utf8'));
const SITE = (process.env.SITE_URL || cfg.siteUrl).replace(/\/$/, '');
const images = JSON.parse(read('content/images.json'));
const esc = s => String(s).replace(/&(?!\w+;|#)/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const plain = s => s.replace(/&amp;/g, '&');
const slugify = s => s.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
const wa = t => `https://wa.me/${cfg.whatsapp}?text=${encodeURIComponent(t)}`;
const im = n => { if (!images[n]) throw new Error('Unknown image ' + n); return `{{root}}assets/img/${n}.webp`; };
const inr = n => '₹' + n.toLocaleString('en-IN');
const MAP = 'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent('Evakala, Taj President Mumbai, 90 Cuffe Parade, Mumbai 400005');

/* ---------- templating ---------- */
const fill = (t, scope) => t
  .replace(/<sc-for list="\{\{ (\w+) \}\}" as="(\w+)">([\s\S]*?)<\/sc-for>/g, (m, list, as, body) => {
    if (!scope[list]) throw new Error('Missing list ' + list);
    return scope[list].map(item => fill(body, { ...scope, [as]: item }).trim()).join('\n');
  })
  .replace(/\{\{ ([\w.]+) \}\}/g, (m, k) => {
    const v = k.split('.').reduce((o, p) => o?.[p], scope);
    if (v === undefined) throw new Error('Missing value ' + k);
    return v;
  });
const delayed = (a, s = 0.12) => a.map((x, i) => ({ ...x, delay: (i * s).toFixed(2) + 's' }));

// Adds dimensions, responsive sources and lazy loading to every content image.
const enhance = html => {
  let marks = 0;
  return html.replace(/<img ([^>]*?)src="\{\{root\}\}assets\/img\/([\w-]+)\.webp"([^>]*)>/g, (m, a, name, b) => {
    const i = images[name];
    if (!i) throw new Error('Unknown image ' + name);
    const attrs = (a + b).replace(/ ?loading="\w+"/, '').trim();
    const mark = name.startsWith('evakala-mark');
    const hero = /class="kb"|data-hero/.test(attrs);
    const set = i.ws.length ? ` srcset="${i.ws.map(x => `{{root}}assets/img/${name}-${x}.webp ${x}w`).join(', ')}, {{root}}assets/img/${name}.webp ${i.w}w" sizes="${hero ? '100vw' : '(max-width: 760px) 100vw, 50vw'}"` : '';
    const load = hero ? ' fetchpriority="high"' : mark && marks++ === 0 ? '' : ' loading="lazy"';
    return `<img src="{{root}}assets/img/${name}.webp"${set} width="${i.w}" height="${i.h}"${load} decoding="async" ${attrs}>`;
  });
};

/* ---------- shared data ---------- */
const products = D.products.map(p => ({
  ...p, url: `product-page/${p.slug}/`, href: `{{root}}product-page/${p.slug}/`, src: im(p.img),
  group: ['Necklaces', 'Pendants'].includes(p.cat) ? 'NP' : p.cat,
  wa: wa(`Hi Evakala, I would like to know more about the ${p.name}.`)
}));
const cards = list => list.map((p, i) => ({ ...p, name: esc(p.name), cat: p.cat.toUpperCase(), img: p.src, delay: ((i % 4) * 0.12).toFixed(2) + 's' }));
const cats = D.categories.map(c => ({ ...c, href: '{{root}}' + c.href, img: im(c.img) }));
const chips = [['all', 'ALL'], ['Rings', 'RINGS'], ['Earrings', 'EARRINGS'], ['NP', 'NECKLACES &amp; PENDANTS']].map(([id, label], i) => ({
  id, label, cls: i ? '' : 'on', pressed: i ? 'false' : 'true', count: id === 'all' ? products.length : products.filter(p => p.group === id).length
}));
const igFor = (id, n) => delayed([...D.instagram].sort((a, b) => b.tags.includes(id) - a.tags.includes(id)).slice(0, n)
  .map(g => ({ ...g, img: im(g.img), label: 'View on Instagram: ' + g.alt })), 0.08);

/* ---------- pages ---------- */
const nav = [['collections/', 'COLLECTIONS'], ['rings/', 'RINGS'], ['earrings/', 'EARRINGS'], ['necklaces/', 'NECKLACES'], ['pendants/', 'PENDANTS'], ['everyday/', 'EVERYDAY'], ['the-house/', 'THE HOUSE'], ['boutique/', 'BOUTIQUE']];
const pages = [
  { id: 'home', url: '', name: 'Home', title: 'Evakala | Fine Gold &amp; Gemstone Jewellery in Mumbai', desc: 'European-inspired fine jewellery, light enough to wear every day. BIS hallmarked gold with certified gemstones and diamonds, at the Taj President, Mumbai.' },
  { id: 'collections', url: 'collections/', name: 'Collections', title: 'Art Deco, Victorian &amp; Temple Gold Jewellery | Evakala', desc: 'Explore the Evakala collections: Art Deco, Victorian, Indo-Western, Gemstones and Temple Gold. Fine jewellery handcrafted in BIS hallmarked gold.' },
  { id: 'rings', cat: 'Rings', url: 'rings/', name: 'Rings', title: 'Gemstone Eternity Rings in 18K Gold | Evakala Mumbai', desc: 'Eternity rings and bands in 18K gold set with sapphire, emerald, ruby, tanzanite and blue topaz. Slim enough to stack and wear every day.' },
  { id: 'earrings', cat: 'Earrings', url: 'earrings/', name: 'Earrings', title: 'Gemstone Earrings in 18K Gold | Evakala Mumbai', desc: 'Lightweight 18K gold earrings for everyday wear: drops, hoops and hand-carved stones, from rose quartz and blue topaz to ruby.' },
  { id: 'necklaces', cat: 'Necklaces', url: 'necklaces/', name: 'Necklaces', title: 'Ruby, Emerald &amp; Topaz Gold Necklaces | Evakala Mumbai', desc: 'Delicate 18K gold necklaces set with rubies, emeralds and blue topaz. Light enough for every day, made to be layered or worn alone.' },
  { id: 'pendants', cat: 'Pendants', url: 'pendants/', name: 'Pendants', title: 'Aquamarine &amp; Tanzanite Gold Pendants | Evakala Mumbai', desc: 'A single precious stone on a fine gold chain. Aquamarine and tanzanite pendants in 18K gold, handcrafted by Evakala in Mumbai.' },
  { id: 'everyday', url: 'everyday/', name: 'Everyday', title: 'Everyday Fine Jewellery: Lightweight 18K Gold | Evakala', desc: 'Shop lightweight Indo-Western gemstone jewellery in 18K gold. Rings to stack, chains to layer and drops to wear from morning to night.' },
  { id: 'the-house', url: 'the-house/', name: 'The House', title: 'Our Story: Handcrafted Jewellery in Mumbai | Evakala', desc: 'Meet the house of Evakala: skilled craftsmen, BIS hallmarked gold and lab-certified gemstones and diamonds, every piece made by hand.' },
  { id: 'boutique', url: 'boutique/', name: 'Boutique', title: 'Jewellery Boutique at Taj President, Cuffe Parade | Evakala', desc: 'Visit Evakala at the Taj President, 90 Cuffe Parade, Mumbai. Open every day from 11:30 am. Book a private viewing or message us on WhatsApp.' }
];
const abs = u => `${SITE}/${u}`;
const imgAbs = n => abs(`assets/img/${n}.webp`);
const crumbs = list => ({ '@type': 'BreadcrumbList', itemListElement: list.map(([name, url], i) => ({ '@type': 'ListItem', position: i + 1, name: plain(name), item: abs(url) })) });
const store = {
  '@type': 'JewelryStore', '@id': abs('#store'), name: 'Evakala', url: abs(''), image: abs('assets/img/og-evakala.jpg'), logo: abs('assets/img/icon-512.png'),
  description: 'European-inspired fine jewellery in BIS hallmarked gold with certified gemstones and diamonds.',
  telephone: '+919820732852', email: cfg.email, hasMap: MAP,
  address: { '@type': 'PostalAddress', streetAddress: 'Taj President Mumbai, IHCL SeleQtions, 90 Cuffe Parade', addressLocality: 'Mumbai', addressRegion: 'Maharashtra', postalCode: '400005', addressCountry: 'IN' },
  openingHoursSpecification: [
    { '@type': 'OpeningHoursSpecification', dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'], opens: '11:30', closes: '21:00' },
    { '@type': 'OpeningHoursSpecification', dayOfWeek: 'Sunday', opens: '11:30', closes: '17:00' }],
  contactPoint: ['+919820732852', '+919822029142'].map(telephone => ({ '@type': 'ContactPoint', telephone, contactType: 'customer service', areaServed: 'IN' })),
  sameAs: ['https://www.instagram.com/evakalaofficial/', 'https://www.facebook.com/profile.php?id=100088389709940']
};

/* ---------- layout ---------- */
const close = '<button type="button" class="iconbtn" data-close aria-label="Close"><svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.2" aria-hidden="true"><path d="M5 5l14 14M19 5L5 19"></path></svg></button>';
const panes = url => `
<dialog id="menu-pane" class="pane drawer" aria-label="Menu"><div class="in">
<div class="pane-top"><span class="cz" style="font-size: 12px; letter-spacing: .3em; color: #0F4C5C">MENU</span>${close}</div>
<nav aria-label="Menu">${[['', 'HOME'], ...nav].map(([u, n]) => `<a href="{{root}}${u}"${u === url ? ' aria-current="page"' : ''}>${n}</a>`).join('')}</nav>
<div class="more"><a href="{{root}}boutique/#appointment">Book an appointment</a><a href="{{root}}wishlist/">My wishlist</a><a href="{{root}}faq/">FAQs</a><a href="tel:+919820732852">+91 98207 32852</a><a href="https://wa.me/${cfg.whatsapp}" target="_blank" rel="noopener">Message us on WhatsApp</a></div>
</div></dialog>
<dialog id="search-pane" class="pane searchp" aria-label="Search"><div class="in">
<div class="pane-top"><label for="search-q" class="cz" style="font-size: 12px; letter-spacing: .3em; color: #0F4C5C">SEARCH EVAKALA</label>${close}</div>
<input id="search-q" type="search" autocomplete="off" placeholder="Ruby, eternity ring, pendant…" autofocus>
<p id="search-note" aria-live="polite" style="margin: 22px 0 0; font-size: 14px; color: #5E554C"></p>
<ul id="search-hits" class="hits"></ul>
</div></dialog>`;
// The 404 page is served at any depth, so it works out the site root itself.
const head404 = `<script>document.write('<base href="'+(/github\\.io$/.test(location.hostname)?'/'+location.pathname.split('/')[1]+'/':'/')+'">')</script>\n`;
const written = [], seen = new Set();

function page(pg, body, graph = []) {
  const depth = pg.url.split('/').length - 1;
  const root = depth ? '../'.repeat(depth) : './';
  const header = read('partials/header.html').replace(`class="nl" href="{{root}}${pg.url || '-'}"`, `class="nl on" href="{{root}}${pg.url}" aria-current="page"`);
  const og = pg.image ? imgAbs(pg.image) : abs('assets/img/og-evakala.jpg');
  const ld = graph.length ? `\n<script type="application/ld+json">${JSON.stringify({ '@context': 'https://schema.org', '@graph': graph }).replace(/</g, '\\u003c')}</script>` : '';
  const title = pg.title, desc = esc(pg.desc);
  const html = `<!doctype html>
<html lang="en-IN">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
${pg.is404 ? head404 : ''}<title>${title}</title>
<meta name="description" content="${desc}">
${pg.noindex ? '<meta name="robots" content="noindex, follow">' : `<meta name="robots" content="index, follow, max-image-preview:large">\n<link rel="canonical" href="${abs(pg.url)}">`}
<meta property="og:type" content="website">
<meta property="og:site_name" content="Evakala">
<meta property="og:locale" content="en_IN">
<meta property="og:title" content="${title}">
<meta property="og:description" content="${desc}">
<meta property="og:url" content="${abs(pg.url)}">
<meta property="og:image" content="${og}">
<meta property="og:image:alt" content="${esc(pg.imageAlt || 'Blue sapphire ring with diamond shoulders on gold silk')}">
<meta name="twitter:card" content="summary_large_image">
<meta name="theme-color" content="#0F4C5C">
${cfg.googleSiteVerification ? `<meta name="google-site-verification" content="${esc(cfg.googleSiteVerification)}">\n` : ''}<link rel="icon" type="image/png" sizes="32x32" href="{{root}}assets/img/favicon-32.png">
<link rel="icon" type="image/png" sizes="192x192" href="{{root}}assets/img/favicon-192.png">
<link rel="apple-touch-icon" href="{{root}}assets/img/apple-touch-icon.png">
<link rel="manifest" href="{{root}}site.webmanifest">
<link rel="preload" as="font" type="font/woff2" href="{{root}}assets/fonts/cinzel-latin.woff2" crossorigin>
<link rel="preload" as="font" type="font/woff2" href="{{root}}assets/fonts/cormorant-garamond-latin.woff2" crossorigin>
<link rel="preload" as="font" type="font/woff2" href="{{root}}assets/fonts/nunito-sans-latin.woff2" crossorigin>
<link rel="stylesheet" href="{{root}}assets/css/site.css">
<script src="{{root}}assets/js/catalog.js" defer></script>
<script src="{{root}}assets/js/site.js" defer></script>${cfg.googleAnalyticsId ? `
<script async src="https://www.googletagmanager.com/gtag/js?id=${esc(cfg.googleAnalyticsId)}"></script>
<script>window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments)}gtag('js',new Date());gtag('config','${esc(cfg.googleAnalyticsId)}')</script>` : ''}${ld}
</head>
<body data-root="${root}">
${pg.is404 ? '' : '<a class="skip" href="#main">Skip to content</a>'}
<div class="mx" style="font-family: 'Nunito Sans', system-ui, sans-serif; font-weight: 300; color: #1A1714; background: #FFFFFF; min-height: 100vh; overflow-x: clip">
${header}
<main id="main">
${body}
</main>
${read('partials/footer.html')}
</div>
${panes(pg.url)}
</body>
</html>
`;
  const done = enhance(fill(html, { year: new Date().getFullYear() })).replaceAll('{{root}}', root);
  const left = done.match(/\{\{[^}]*\}\}|dc\.html|_blob|<sc-/);
  if (left) throw new Error(`${pg.url}: leftover ${left[0]}`);
  const file = path.join(OUT, pg.is404 ? '404.html' : pg.url + 'index.html');
  fs.mkdirSync(path.dirname(file), { recursive: true });
  fs.writeFileSync(file, done);
  seen.add(pg.url);
  if (!pg.noindex) written.push(pg.url);
}

const trail = list => `<nav class="trail" aria-label="Breadcrumb">${list.map(([n, u]) => u === undefined ? n : `<a href="{{root}}${u}">${n}</a><span aria-hidden="true">/</span>`).join('')}</nav>`;
const top = (name, h1) => `<section class="ptop">${trail([['HOME', ''], [name.toUpperCase().replace('&AMP;', '&amp;')]])}<h1 class="cg">${h1}</h1></section>`;

/* ---------- build ---------- */
const started = Date.now() - 2000;
fs.cpSync(path.join(ROOT, 'src/static'), OUT, { recursive: true });

for (const pg of pages) {
  const list = pg.cat ? products.filter(p => p.cat === pg.cat) : pg.id === 'home' ? products.slice(0, D.homeCount) : products;
  const scope = {
    products: cards(list), chips, cats: delayed(cats),
    moreCats: delayed(cats.filter(c => c.key !== pg.cat)),
    services: delayed(D.services), servicesAll: delayed(D.servicesAll), boutiqueServices: delayed(D.boutiqueServices), values: delayed(D.values),
    collections: D.collections.map(c => ({ ...c, img: im(c.img), href: '{{root}}' + c.href })),
    igFeed: igFor(pg.id, pg.id === 'home' ? 8 : 4), email: cfg.email, mapUrl: esc(MAP)
  };
  const body = fill(read(`pages/${pg.id}.html`) + read('partials/instagram.html') + (pg.id === 'home' ? read('partials/newsletter.html') : ''), scope);
  const graph = [];
  if (pg.id === 'home') graph.push(store, { '@type': 'WebSite', '@id': abs('#website'), name: 'Evakala', url: abs(''), inLanguage: 'en-IN', publisher: { '@id': abs('#store') } });
  else graph.push(crumbs([['Home', ''], [pg.name, pg.url]]));
  if (pg.id === 'boutique') graph.push(store);
  if (pg.cat || pg.id === 'everyday') graph.push({
    '@type': 'CollectionPage', name: pg.name, url: abs(pg.url), description: pg.desc,
    mainEntity: { '@type': 'ItemList', numberOfItems: list.length, itemListElement: list.map((p, i) => ({ '@type': 'ListItem', position: i + 1, name: p.name, url: abs(p.url) })) }
  });
  page(pg, body, graph);
}

for (const p of products) {
  const cat = D.categories.find(c => c.key === p.cat);
  // The next pieces in the same category, wrapping round, so every piece is linked from others.
  const inCat = products.filter(x => x.cat === p.cat), at = inCat.indexOf(p);
  const related = [...inCat.slice(at + 1), ...inCat.slice(0, at), ...products.filter(x => x.cat !== p.cat)].slice(0, 4);
  const spec = [['Metal', `${p.metal} gold, BIS hallmarked`], ['Stone weight', p.stone], ['Gold weight', p.gold], ['Gross weight', p.gross]];
  const body = `<div class="pd">
${trail([['HOME', ''], [cat.name, cat.href], [esc(p.name.toUpperCase())]])}
<div class="cols">
<img data-hero src="${p.src}" alt="${esc(p.alt)}">
<div style="display: flex; flex-direction: column; gap: 22px">
<p class="cz" style="margin: 0; font-size: 12px; letter-spacing: .32em; color: #0F4C5C">${cat.name}</p>
<h1 class="cg">${esc(p.name)}</h1>
<div class="line" style="width: 64px; height: 1px; background: #E0AC47; transform-origin: 0 50%"></div>
<p style="margin: 0; font-size: 18px; line-height: 1.8; color: #4A4239">${p.desc}</p>
<table class="spec"><tbody>${spec.map(([k, v]) => `<tr><th scope="row">${k}</th><td>${v}</td></tr>`).join('')}</tbody></table>
<p style="margin: 0; font-size: 16px; line-height: 1.8; color: #4A4239">${cfg.showPrices ? `<strong style="font-size: 22px; font-weight: 400; color: #1A1714">${inr(p.price)}</strong><br>` : ''}Prices follow the prevailing gold rate. Message us for ${cfg.showPrices ? 'confirmation' : 'today’s price'} and availability.</p>
<div class="ctas"><a class="btn btn-teal cz" href="${p.wa}" target="_blank" rel="noopener">ENQUIRE ON WHATSAPP</a><button type="button" class="btn btn-line" data-wish="${p.slug}" aria-pressed="false"><span data-wish-text>SAVE TO WISHLIST</span></button></div>
<a class="cz ul" href="{{root}}boutique/#appointment" style="align-self: flex-start; font-size: 12px; letter-spacing: .26em">SEE IT AT THE BOUTIQUE</a>
</div>
</div>
</div>
<section style="background: #F7F1E9; padding: clamp(72px, 8vw, 120px) clamp(20px, 4vw, 48px)"><div style="max-width: 1360px; margin: 0 auto">
<h2 class="cg" style="margin: 0 0 44px; text-align: center; font-weight: 300; font-size: clamp(36px, 4vw, 56px); line-height: 1.05">You may <em>also like</em></h2>
<div class="grid4">${related.map(r => `<a class="mini" href="${r.href}"><img src="${r.src}" alt="${esc(r.alt)}"><span class="cg">${esc(r.name)}</span></a>`).join('')}</div>
</div></section>`;
  const graph = [crumbs([['Home', ''], [cat.key, cat.href], [p.name, p.url]])];
  // Google rejects Product markup without a price, so it is added only when prices are shown.
  if (cfg.showPrices) graph.push({ '@type': 'Product', name: p.name, description: p.desc, sku: p.slug, image: imgAbs(p.img), material: p.metal + ' gold', brand: { '@type': 'Brand', name: 'Evakala' },
    offers: { '@type': 'Offer', url: abs(p.url), priceCurrency: 'INR', price: p.price, seller: { '@type': 'JewelryStore', name: 'Evakala', url: abs('') } } });
  else graph.push({ '@type': 'ItemPage', name: p.name, description: p.desc, url: abs(p.url), primaryImageOfPage: imgAbs(p.img) });
  page({ url: p.url, title: `${esc(p.name)} in ${p.metal} Gold | Evakala`, desc: `${p.desc} Stone weight ${p.stone}. Enquire on WhatsApp or view it at our Mumbai boutique.`, image: p.img, imageAlt: p.alt }, body, graph);
}

const HEADS = new Set(['Complimentary Shipping', 'Exchange & Return Policy', 'Return Policy', 'Damages', 'BIS Hallmarked and Certified Diamonds', 'Handcrafted', 'Product Identification', 'In-store Pick up', 'Cancellation Policy', 'Links']);
const text = name => read(`content/${name}.txt`).trim().split('\n').slice(1).map(l => {
  const caps = l.length < 90 && l === l.toUpperCase() && /[A-Z]{4}/.test(l);
  if (HEADS.has(l) || caps) return `<h2 id="${slugify(l)}">${esc(caps ? l[0] + l.slice(1).toLowerCase() : l)}</h2>`;
  return `<p>${esc(l).replace('Click Here', '<a href="{{root}}boutique/#appointment">book here</a>')
    .replace(/contact@evakala\.com/g, '<a href="mailto:contact@evakala.com">contact@evakala.com</a>')
    .replace('https://razorpay.com', '<a href="https://razorpay.com" rel="noopener">razorpay.com</a>')}</p>`;
}).join('\n');
const doc = (url, name, title, desc, body, graph = []) => page({ url, title, desc }, top(name, name) + `\n<div class="prose">\n${body}\n</div>`, [crumbs([['Home', ''], [name, url]]), ...graph]);
doc('store-policy/', 'Store policy', 'Shipping, Exchange &amp; Returns Policy | Evakala', 'How Evakala handles complimentary shipping in India, lifetime exchange, returns, damages, in-store pickup and cancellations.', text('policies'));
doc('privacy-policy/', 'Privacy policy', 'Privacy Policy | Evakala', 'How Evakala collects, uses and protects your personal information, and how to contact us about your data.', text('privacy'));
doc('terms-and-conditions/', 'Terms &amp; conditions', 'Terms &amp; Conditions | Evakala', 'The terms and conditions that apply when you use the Evakala website or buy Evakala jewellery.', text('terms'));
doc('faq/', 'FAQs', 'FAQs: Delivery, Sizing, Custom Jewellery | Evakala', 'Answers about Evakala delivery, in-store pickup, custom orders, re-sizing, repairs and our Mumbai store.',
  D.faqs.map(([q, a]) => `<details><summary>${q}</summary><p>${a}</p></details>`).join('\n') + `\n<div class="ctas" style="margin-top: 48px"><a class="btn btn-teal cz" href="https://wa.me/${cfg.whatsapp}" target="_blank" rel="noopener">ASK ON WHATSAPP</a><a class="btn btn-line cz" href="{{root}}boutique/#contact">CONTACT US</a></div>`,
  [{ '@type': 'FAQPage', mainEntity: D.faqs.map(([name, t]) => ({ '@type': 'Question', name, acceptedAnswer: { '@type': 'Answer', text: t } })) }]);

page({ url: 'wishlist/', noindex: true, title: 'My Wishlist | Evakala', desc: 'The Evakala pieces you have saved.' }, top('My wishlist', 'My <em>wishlist</em>') + `
<div class="pd" style="padding-top: 64px">
<div id="wishlist-empty" style="text-align: center"><p style="font-size: 18px; margin: 0 0 28px">You have not saved any pieces yet. Tap the heart on a piece to keep it here.</p><div class="ctas" style="justify-content: center"><a class="btn btn-teal cz" href="{{root}}everyday/">SHOP ALL JEWELLERY</a></div></div>
<div id="wishlist-items" class="grid4"></div>
<div id="wishlist-actions" hidden style="margin-top: 56px; text-align: center"><div class="ctas" style="justify-content: center"><a id="wishlist-enquire" class="btn btn-teal cz" href="https://wa.me/${cfg.whatsapp}" target="_blank" rel="noopener">ENQUIRE ABOUT THESE PIECES</a><a class="btn btn-line cz" href="{{root}}boutique/#appointment">SEE THEM IN PERSON</a></div><p style="font-size: 14px; color: #5E554C; margin: 24px 0 0">Your wishlist is kept in this browser only.</p></div>
</div>`);
page({ url: 'account/', noindex: true, title: 'My Evakala', desc: 'Help with Evakala orders, appointments and saved pieces.' }, top('My Evakala', 'My <em>Evakala</em>') + `
<div class="prose"><h2>Your orders</h2><p>Message us with your name and phone number for an update, an exchange or a repair.</p><div class="ctas"><a class="btn btn-teal cz" href="${wa('Hi Evakala, I would like help with my order.')}" target="_blank" rel="noopener">ASK ABOUT AN ORDER</a></div>
<h2>Your saved pieces</h2><p>Everything you have marked with a heart on this device.</p><div class="ctas"><a class="btn btn-line cz" href="{{root}}wishlist/">VIEW MY WISHLIST</a></div>
<h2>Your appointments</h2><p>Book a private viewing at the Taj President, Mumbai.</p><div class="ctas"><a class="btn btn-line cz" href="{{root}}boutique/#appointment">BOOK AN APPOINTMENT</a></div></div>`);
page({ url: '', is404: true, noindex: true, title: 'Page not found | Evakala', desc: 'This page could not be found.' }, top('Not found', 'This page has <em>moved on</em>') + `
<div class="prose" style="text-align: center"><p>We could not find the page you were looking for.</p><div class="ctas" style="justify-content: center; margin-top: 28px"><a class="btn btn-teal cz" href="{{root}}collections/">DISCOVER THE COLLECTIONS</a><a class="btn btn-line cz" href="./">GO TO THE HOME PAGE</a></div></div>`);

for (const [from, to] of Object.entries(D.redirects)) {
  const rel = '../'.repeat(from.split('/').length) + to, dir = path.join(OUT, from);
  if (seen.has(from + '/')) throw new Error('Redirect clashes with page ' + from);
  fs.mkdirSync(dir, { recursive: true });
  fs.writeFileSync(path.join(dir, 'index.html'), `<!doctype html><html lang="en-IN"><head><meta charset="utf-8"><title>Moved | Evakala</title><link rel="canonical" href="${abs(to.split('#')[0])}"><meta http-equiv="refresh" content="0; url=${rel}"></head><body><a href="${rel}">This page has moved</a></body></html>\n`);
}

const catalog = {
  whatsapp: cfg.whatsapp, email: cfg.email, newsletterEndpoint: cfg.newsletterEndpoint, appointmentEndpoint: cfg.appointmentEndpoint,
  products: products.map(p => ({ slug: p.slug, name: p.name, cat: p.cat, url: p.url, alt: p.alt, img: `assets/img/${p.img}${images[p.img].ws.length ? '-640' : ''}.webp`, kw: p.desc + ' ' + p.alt })),
  pages: [...pages.filter(p => p.url).map(p => ({ name: p.name, cat: 'Page', url: p.url, kw: plain(p.desc) })),
    { name: 'Book an appointment', cat: 'Boutique', url: 'boutique/#appointment', kw: 'visit viewing' },
    { name: 'Contact us', cat: 'Boutique', url: 'boutique/#contact', kw: 'phone whatsapp email address hours enquiry' },
    { name: 'FAQs', cat: 'Client care', url: 'faq/', kw: 'help size sizing delivery custom repair' },
    { name: 'Store policy', cat: 'Client care', url: 'store-policy/', kw: 'shipping returns exchange refund cancellation damages' },
    ...D.collections.map(c => ({ name: c.title, cat: 'Collection', url: 'collections/#' + c.id, kw: c.copy }))]
};
fs.writeFileSync(path.join(OUT, 'assets/js/catalog.js'), 'window.EVAKALA=' + JSON.stringify(catalog) + ';\n');
fs.writeFileSync(path.join(OUT, 'sitemap.xml'), `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${written.map(u => `<url><loc>${abs(u)}</loc></url>`).join('\n')}\n</urlset>\n`);
fs.writeFileSync(path.join(OUT, 'robots.txt'), `User-agent: *\nAllow: /\n\nSitemap: ${abs('sitemap.xml')}\n`);
fs.writeFileSync(path.join(OUT, 'site.webmanifest'), JSON.stringify({ name: 'Evakala', short_name: 'Evakala', start_url: './', display: 'browser', background_color: '#FFFFFF', theme_color: '#0F4C5C', icons: [192, 512].map(s => ({ src: `assets/img/${s === 192 ? 'favicon-192' : 'icon-512'}.png`, sizes: `${s}x${s}`, type: 'image/png' })) }, null, 2) + '\n');
fs.writeFileSync(path.join(OUT, '.nojekyll'), '');
// Nothing is deleted automatically: pages left over from removed products are listed instead.
const stale = fs.readdirSync(OUT, { recursive: true }).map(String).filter(f => f.endsWith('.html') && fs.statSync(path.join(OUT, f)).mtimeMs < started);
if (stale.length) console.log('No longer built, remove by hand if unwanted:\n  ' + stale.join('\n  '));
console.log(`Built ${written.length} indexed pages and ${Object.keys(D.redirects).length} redirects for ${SITE}`);
