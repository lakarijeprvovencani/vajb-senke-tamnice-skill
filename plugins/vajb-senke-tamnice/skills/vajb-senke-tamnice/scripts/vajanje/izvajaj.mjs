// node scripts/vajanje/izvajaj.mjs [ime ...]   bez imena vaja sve, paralelno
import { fork } from 'node:child_process';
import { cpus } from 'node:os';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { mkdirSync } from 'node:fs';
import { izvajaj } from './mreza.mjs';
const ovde = dirname(fileURLToPath(import.meta.url)), kuda = process.env.IZLAZ || join(ovde, '../../template/modeli');
mkdirSync(kuda, { recursive: true });
const svi = {};
for (const f of ['junaci', 'cudovista', 'gazde', 'rekviziti', 'ukrasi']) try { Object.assign(svi, await import(`./${f}.mjs`)); } catch (e) { if (e.code !== 'ERR_MODULE_NOT_FOUND') throw e; }
const trazi = process.argv.slice(2).filter(a => !a.startsWith('--'));
const POMOC = ['puta', 'prekroj', 'lobanja', 'kosturTelo', 'kosaka', 'RDJA', 'paukKosti'];
const imena = trazi.length ? trazi : Object.keys(svi).filter(i => typeof svi[i] === 'function' && !POMOC.includes(i) && !/^(ik_|sova|andjeo)/.test(i)); // ukrasi se vajaju samo po imenu, za slike
if (imena.length === 1) izvajaj(imena[0], svi[imena[0]](), kuda);
else {
  const red = [...imena]; let kod = 0;
  const radi = () => { const i = red.shift(); if (!i) return; const p = fork(fileURLToPath(import.meta.url), [i]); p.on('exit', c => { if (c) { kod = 1; console.error('greška u', i); } radi(); }); };
  for (let i = 0; i < Math.max(2, cpus().length - 2); i++) radi();
  process.on('exit', () => { process.exitCode = kod; });
}
