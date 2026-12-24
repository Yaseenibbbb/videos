// ?hook=a|b|c picks the opening; everything after BODY0 is identical in all three cuts
import { makeComp } from './gl.js';
import { BOIL } from './crayon.js';
const comp = makeComp(document.getElementById('gl'));
await Promise.all([["500 60px 'Marhey'", 'حكاية'], ["700 60px 'Marhey'", 'حكاية'], ["700 60px 'El Messiri'", 'abc']].map(([f, s]) => document.fonts.load(f, s)));
const M = await import('./film.js'); await M.ready;
window.DUR = M.DUR; window.EV = M.EV;
window.render = t => { BOIL.step = Math.floor(t * 12 + 1e-6); M.frame(comp, t); };
window.READY = true;
