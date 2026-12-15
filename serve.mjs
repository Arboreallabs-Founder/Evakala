// Local preview: npm start, then open http://localhost:4173
import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const dir = path.join(path.dirname(fileURLToPath(import.meta.url)), 'docs');
const types = { html: 'text/html; charset=utf-8', css: 'text/css', js: 'text/javascript', webp: 'image/webp', png: 'image/png', jpg: 'image/jpeg', mp4: 'video/mp4', woff2: 'font/woff2', ico: 'image/x-icon', xml: 'application/xml', txt: 'text/plain', webmanifest: 'application/manifest+json' };
const port = process.env.PORT || 4173;

http.createServer((req, res) => {
  let f = path.join(dir, decodeURIComponent(new URL(req.url, 'http://x').pathname)), code = 200;
  if (!f.startsWith(dir)) { res.writeHead(403).end(); return; }
  if (fs.existsSync(f) && fs.statSync(f).isDirectory()) f = path.join(f, 'index.html');
  if (!fs.existsSync(f)) { f = path.join(dir, '404.html'); code = 404; }
  const size = fs.statSync(f).size, head = { 'Content-Type': types[path.extname(f).slice(1)] || 'application/octet-stream', 'Accept-Ranges': 'bytes' };
  const range = /^bytes=(\d+)-(\d*)$/.exec(req.headers.range || '');
  let opts = {};
  if (range && +range[1] < size) { // browsers stream video in parts
    opts = { start: +range[1], end: range[2] ? Math.min(+range[2], size - 1) : size - 1 };
    head['Content-Range'] = `bytes ${opts.start}-${opts.end}/${size}`;
    code = 206;
  }
  head['Content-Length'] = range && code === 206 ? opts.end - opts.start + 1 : size;
  res.writeHead(code, head);
  const stream = fs.createReadStream(f, opts);
  res.on('close', () => stream.destroy());
  stream.pipe(res);
}).listen(port, '127.0.0.1', () => console.log(`http://localhost:${port}`));
