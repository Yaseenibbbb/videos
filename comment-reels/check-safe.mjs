// Measures where the words really sit: node check-safe.mjs HO13_writing "0.6,1.8,…" → top and bottom of all lettering, and left/right margins (brief: y 250–1250)
import { createRequire } from 'module'; import http from 'http'; import fs from 'fs'; import path from 'path';
const { chromium } = createRequire(import.meta.url)('playwright'), dir = import.meta.dirname, core = path.join(dir, '../omi-shared/render');
const M = { '.html': 'text/html', '.js': 'text/javascript', '.woff2': 'font/woff2', '.webp': 'image/webp' };
const srv = http.createServer((q, r) => { const u = new URL(q.url, 'http://x').pathname, f = path.join(u.startsWith('/core/') ? core : dir, u === '/' ? 'index.html' : u); if (!fs.existsSync(f)) { r.writeHead(404); return r.end(); } r.writeHead(200, { 'content-type': M[path.extname(f)] || 'text/plain' }); fs.createReadStream(f).pipe(r); });
await new Promise(r => srv.listen(0, '127.0.0.1', r));
const b = await chromium.launch({ args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] }), p = await b.newPage({ viewport: { width: 1080, height: 1920 } });
await p.goto(`http://127.0.0.1:${srv.address().port}/?film=${process.argv[2]}`); await p.waitForFunction('window.READY'); let bad = 0;
for (const t of process.argv[3].split(',').map(Number)) {
  const r = await p.evaluate(async t => { window.render(t); const k = await import('/kit.js'); let y0 = 1e9, y1 = -1, x0 = 1e9, x1 = -1; for (const L of [k.WAX, k.TOP, k.TOPT]) { const d = L.g.getImageData(0, 0, 1080, 1920).data; for (let i = 3; i < d.length; i += 4) if (d[i] > 60) { const n = i >> 2, y = n / 1080 | 0, x = n % 1080; y0 = Math.min(y0, y); y1 = Math.max(y1, y); x0 = Math.min(x0, x); x1 = Math.max(x1, x); } } return [y0, y1, x0, x1]; }, t);
  const ok = r[0] >= 250 && r[1] <= 1250 && r[2] >= 40 && r[3] <= 1040; bad += !ok; console.log(process.argv[2], t, 'y', r[0], '–', r[1], ' x', r[2], '–', r[3], ok ? '' : ' ← outside');
}
await b.close(); srv.close(); process.exitCode = bad ? 1 : 0;
