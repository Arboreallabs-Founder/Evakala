// Checks every built page: links, anchors, images, titles, descriptions, headings, structured data.
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const dir = path.join(path.dirname(fileURLToPath(import.meta.url)), 'docs');
const files = fs.readdirSync(dir, { recursive: true }).map(String).filter(f => f.endsWith('.html'));
const bad = [], titles = {}, descs = {};
let links = 0;
for (const f of files) {
  const h = fs.readFileSync(path.join(dir, f), 'utf8').replace(/<script>.*?<\/script>/g, ''), no = m => bad.push(`${f}: ${m}`);
  const refs = [...h.matchAll(/ (?:href|src|poster)="([^"]*)"/g)].map(m => m[1])
    .concat([...h.matchAll(/srcset="([^"]*)"/g)].flatMap(m => m[1].split(', ').map(s => s.split(' ')[0])));
  for (const r of refs) {
    if (!r || r === '#') { no('empty link'); continue; }
    if (/^(https?:|mailto:|tel:)/.test(r)) continue;
    links++;
    const [p, id] = r.split('#');
    let t = p ? path.join(dir, path.dirname(f), p) : path.join(dir, f);
    if (fs.existsSync(t) && fs.statSync(t).isDirectory()) t = path.join(t, 'index.html');
    if (!fs.existsSync(t)) no('broken ' + r);
    else if (id && !fs.readFileSync(t, 'utf8').includes(`id="${id}"`)) no('missing anchor ' + r);
  }
  if (h.includes('http-equiv="refresh"')) continue;
  const get = re => (h.match(re)?.[1] || '').replace(/&amp;/g, '&');
  const title = get(/<title>(.*?)<\/title>/), desc = get(/name="description" content="([^"]*)"/);
  if (!title || title.length > 65) no(`title length ${title.length}`);
  if (!h.includes('noindex')) {
    if (desc.length < 70 || desc.length > 200) no(`description length ${desc.length}`);
    if (titles[title]) no('duplicate title with ' + titles[title]);
    if (descs[desc]) no('duplicate description with ' + descs[desc]);
    titles[title] = descs[desc] = f;
    if (!h.includes('rel="canonical"')) no('no canonical');
  }
  if ((h.match(/<h1/g) || []).length !== 1) no('needs exactly one h1');
  for (const i of h.match(/<img [^>]*>/g) || []) if (!/ alt="/.test(i) || !/ width="/.test(i)) no('img without alt or size ' + i.slice(0, 90));
  for (const m of h.matchAll(/ld\+json">(.*?)<\/script>/g)) try { JSON.parse(m[1]); } catch { no('invalid structured data'); }
  const ids = [...h.matchAll(/ id="([^"]+)"/g)].map(m => m[1]);
  if (new Set(ids).size !== ids.length) no('duplicate ids');
}
console.log(`${files.length} pages, ${links} internal links checked, ${bad.length} problems`);
if (bad.length) { console.log(bad.join('\n')); process.exit(1); }
