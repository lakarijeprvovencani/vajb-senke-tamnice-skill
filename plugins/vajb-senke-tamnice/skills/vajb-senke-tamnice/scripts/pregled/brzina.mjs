// Sličice u sekundi po spratu, bez ograničenja ekrana: node pregled/brzina.mjs [kvalitet 0–2 | auto] [spratovi]
import { otvori } from './pregledac.mjs'; const [kv = 'auto', sp = '1,2'] = process.argv.slice(2);
const { p, idi, kraj } = await otvori({ w: 1440, h: 900, dpr: 2, neograniceno: true });
for (const d of sp.split(',')) { await idi(`?klasa=vitez&d=${d}&gazda=1${kv === 'auto' ? '' : '&kv=' + kv}`); await p.waitForTimeout(kv === 'auto' ? 9000 : 1000); console.log(`nivo ${d}`, JSON.stringify(await p.evaluate(() => new Promise(r => { let n = 0, pr = performance.now(); const t0 = pr, m = [], f = t => { n++; m.push(t - pr); pr = t; if (performance.now() - t0 < 3500) return requestAnimationFrame(f); m.sort((a, b) => a - b); r({ fps: Math.round(n / 3.5), p95ms: +m[Math.floor(m.length * .95)].toFixed(1), kvalitet: SENKE.sl.K.ime, rezolucija: +SENKE.sl.skala.toFixed(2), trouglova: SENKE.sl.r.info.render.triangles }); }; requestAnimationFrame(f); })))); }
await kraj(0);
