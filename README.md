# Evakala website

Static website for Evakala, fine jewellery at the Taj President, Mumbai. The finished site is in `docs/` and runs on any static host. There is nothing to install.

## Change something

You need [Node.js](https://nodejs.org) 18 or later.

| To change | Edit |
| --- | --- |
| Products, collections, FAQs, Instagram tiles, old-address redirects | `src/data.mjs` |
| Page text and layout | `src/pages/`, `src/partials/` |
| Policies | `src/content/*.txt` |
| Domain, email, WhatsApp number, form endpoints, Google tags, prices on or off | `site.config.json` |
| Styles and behaviour | `src/static/assets/` |

Then run:

```
npm run build    # rebuild docs/
npm run check    # links, anchors, titles, descriptions, structured data
npm start        # preview at http://localhost:4173
```

Do not edit `docs/` by hand. The next build overwrites it.

## Publish

- **GitHub Pages:** Settings > Pages > Deploy from a branch > `main`, folder `/docs`.
- **Vercel or Netlify:** import the repository. `vercel.json` and `netlify.toml` hold the settings.

## Settings worth knowing

- `siteUrl` is used in canonical links, the sitemap and social previews. It must match the domain the site runs on.
- `newsletterEndpoint` and `appointmentEndpoint` accept a form service address such as Formspree. While they are empty, the newsletter form opens an email to Evakala and the appointment form opens WhatsApp with the details filled in.
- `showPrices` shows the prices in `src/data.mjs` and adds Google product markup. Check the prices before turning it on.
- `googleSiteVerification` and `googleAnalyticsId` add the matching tags when filled in.

## Moving evakala.com to this site

Product pages keep their old `/product-page/...` addresses, and other old pages forward to their new place, so existing links and search results keep working. After the domain points here, submit `https://www.evakala.com/sitemap.xml` in Google Search Console.
