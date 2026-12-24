// ?film=lies|visits|table|forgotten|unsent
import { makeComp } from './gl.js';
import { BOIL } from './crayon.js';
const comp = makeComp(document.getElementById('gl'));
await Promise.all([["500 60px 'Marhey'", 'حكاية'], ["700 60px 'Marhey'", 'حكاية'], ["700 60px 'El Messiri'", 'hikaytomi.com']].map(([f, s]) => document.fonts.load(f, s)));
const K = await import('./kit.js'); await K.ready;
const { default: film } = await import(`./films/${new URLSearchParams(location.search).get('film') || 'lies'}.js`);
window.DUR = film.dur; window.EV = K.events(film);
window.render = t => { BOIL.step = Math.floor(t * 12 + 1e-6); K.frame(comp, film, t); };
window.READY = true;
