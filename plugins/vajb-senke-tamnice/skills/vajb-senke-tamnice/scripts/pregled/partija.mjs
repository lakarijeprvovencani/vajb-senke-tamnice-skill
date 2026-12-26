// Slike iz prave partije koju igra bot: node pregled/partija.mjs "?klasa=hajduk&d=1&gazda=1" izlaz.png 2,4,6
import { readFileSync } from 'node:fs'; import { otvori } from './pregledac.mjs';
const [q = '?klasa=vitez&d=2&gazda=1', izlaz = 'partija.png', ts = '3,6,9'] = process.argv.slice(2), { p, greske, idi, kraj } = await otvori(); await idi(q);
await p.evaluate(async src => { const u = URL.createObjectURL(new Blob([src], { type: 'text/javascript' })), { napraviBota } = await import(u), A = await import('./js/jezgro/simulacija.js'), F = await import('./js/jezgro/fizika.js'); const g = SENKE.S.nivo.uloga.gazda; SENKE.S.cilj = { x: g.x + .5, z: g.z + .5 }; SENKE.bot = napraviBota(A, F); }, readFileSync(new URL('../alati/bot.js', import.meta.url), 'utf8'));
let pre = 0; for (const [i, t] of ts.split(',').map(Number).entries()) { await p.waitForTimeout((t - pre) * 1000); pre = t; await p.screenshot({ path: izlaz.replace('.png', `-${i + 1}.png`) }); }
console.log(greske.length ? greske.join('\n') : 'bez grešaka'); await kraj(greske.length ? 1 : 0);
