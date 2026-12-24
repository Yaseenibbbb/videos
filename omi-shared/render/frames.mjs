// Renders a film page to JPEG frames with the pre-installed Chromium.
// node frames.mjs <project dir> --out <dir> [--query "hook=a"] [--from s] [--to s] [--fps 24] [--workers 4] [--at "1.2,3.4"] [--events file.json] [--shard i/n] [--resume 1]
import { createRequire } from 'module'; import http from 'http'; import fs from 'fs'; import path from 'path'; import { fileURLToPath } from 'url';
const { chromium } = createRequire(import.meta.url)('playwright');
const here = path.dirname(fileURLToPath(import.meta.url)), dir = path.resolve(process.argv[2]);
const arg = (k, d) => { const i = process.argv.indexOf('--' + k); return i < 0 ? d : process.argv[i + 1]; };
const out = path.resolve(arg('out', 'frames')), fps = +arg('fps', 24), nw = +arg('workers', 4); fs.mkdirSync(out, { recursive: true });
const MIME = { '.html': 'text/html', '.js': 'text/javascript', '.json': 'application/json', '.woff2': 'font/woff2', '.webp': 'image/webp', '.jpg': 'image/jpeg', '.png': 'image/png' };
const srv = http.createServer((q, r) => {
  const u = decodeURIComponent(new URL(q.url, 'http://x').pathname), root = u.startsWith('/core/') ? here : dir, f = path.join(root, u === '/' ? 'index.html' : u);
  if (!f.startsWith(root) || !fs.existsSync(f)) { r.writeHead(404); return r.end(); }
  r.writeHead(200, { 'content-type': MIME[path.extname(f)] || 'application/octet-stream' }); fs.createReadStream(f).pipe(r);
});
await new Promise(r => srv.listen(0, '127.0.0.1', r));
const url = `http://127.0.0.1:${srv.address().port}/?${arg('query', '')}`;
const browser = await chromium.launch({ args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] });
const open = async () => {
  const p = await browser.newPage({ viewport: { width: 1080, height: 1920 } });
  p.on('pageerror', e => { console.error('PAGE', e.message); process.exit(1); }); p.on('console', m => m.type() === 'error' && console.error(m.text()));
  await p.goto(url); await p.waitForFunction('window.READY', null, { timeout: 60000 }); return p;
};
const first = await open(), dur = await first.evaluate('window.DUR');
if (arg('events')) { const ev = await first.evaluate('window.EV'); fs.writeFileSync(arg('events'), JSON.stringify({ dur, ...(Array.isArray(ev) ? { ev } : ev) })); };
let jobs;
if (arg('at')) jobs = arg('at').split(',').map(t => [+t, `s_${(+t).toFixed(2).padStart(5, '0')}.jpg`]);
else { const a = Math.round(+arg('from', 0) * fps), b = Math.round(+arg('to', dur) * fps); jobs = []; for (let i = a; i < b; i++) jobs.push([i / fps, `f_${String(i).padStart(5, '0')}.jpg`]); }
if (arg('dry')) jobs = [];
if (arg('resume')) jobs = jobs.filter(([, n]) => !fs.existsSync(path.join(out, n)));
if (arg('shard')) { const [i, n] = arg('shard').split('/').map(Number); jobs = jobs.filter((_, k) => k % n === i); }   // one browser per shard: pages in one browser share a single GPU process
let k = 0; const t0 = Date.now();
await Promise.all(Array.from({ length: Math.min(nw, jobs.length) }, async (_, w) => {
  const p = w ? await open() : first;
  while (k < jobs.length) {
    const [t, name] = jobs[k++];
    const d = await p.evaluate(t => { window.render(t); return document.querySelector('canvas').toDataURL('image/jpeg', 0.96); }, t);
    fs.writeFileSync(path.join(out, name + '.part'), Buffer.from(d.slice(23), 'base64')); fs.renameSync(path.join(out, name + '.part'), path.join(out, name));
    if (k % 100 === 0) console.log(k, '/', jobs.length, ((Date.now() - t0) / 1000).toFixed(0) + 's');
  }
}));
console.log('dur', dur, 'frames', jobs.length, ((Date.now() - t0) / 1000).toFixed(1) + 's');
await browser.close(); srv.close();
