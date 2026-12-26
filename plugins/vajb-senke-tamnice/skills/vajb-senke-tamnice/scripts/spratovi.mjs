// Tlocrti i masovna provera spratova.
// node spratovi.mjs svg [folder] [seme]     po jedan SVG za svaki tip
// node spratovi.mjs proveri [broj semena]   staje na prvom lošem semenu i ispisuje ga
import { mkdirSync, writeFileSync } from 'node:fs'; import { join } from 'node:path';
import { napraviNivo, TIPOVI, IMENA } from '../template/js/jezgro/nivo.js'; import { ispitaj } from '../template/js/jezgro/ispravnost.js'; import { tlocrt } from '../template/js/jezgro/svg.js';
const [sta = 'svg', a, b] = process.argv.slice(2);
if (sta === 'svg') { const kuda = a || 'tlocrti', seme = Number(b ?? 41); mkdirSync(kuda, { recursive: true }); for (const tip of TIPOVI) { const n = napraviNivo({ tip, seme }), p = ispitaj(n), f = join(kuda, `${tip}-${seme}.svg`); writeFileSync(f, tlocrt(n, p)); console.log(p.ok ? 'ok ' : 'LOŠ', f, `${n.w}×${n.h}`, `soba ${n.sobe.length}`, `petlji ${p.petlje}`, `mostova ${p.mostova}`); } }
else if (sta === 'proveri') { const N = Number(a || 500); for (const tip of TIPOVI) { const t = Date.now(); for (let seme = 0; seme < N; seme++) { const n = napraviNivo({ tip, seme }), p = ispitaj(n); if (!p.ok) { const f = `lose-${tip}-${seme}.svg`; writeFileSync(f, tlocrt(n, p)); console.error(`PRVO LOŠE SEME: ${tip} ${seme}\n  ${p.greske.join('\n  ')}\n  tlocrt: ${f}`); process.exit(1); } } console.log(`${IMENA[tip]}: ${N}/${N} ispravno, ${Date.now() - t} ms`); } }
else { console.error('Upotreba: node spratovi.mjs svg|proveri ...'); process.exit(2); }
