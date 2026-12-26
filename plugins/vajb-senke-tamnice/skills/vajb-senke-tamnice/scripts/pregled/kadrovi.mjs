// Tačni kadrovi jednog poteza: node pregled/kadrovi.mjs [odgovor] [folder] [taktovi] ; --bez-efekata skriva tragove i svetla
// Primer: node pregled/kadrovi.mjs iskorak kadrovi 23,45,59,66,73,74,90,120
import { mkdirSync } from 'node:fs'; import { join } from 'node:path'; import { otvori } from './pregledac.mjs';
const a = process.argv.slice(2), bez = a.includes('--bez-efekata'), [odg = 'stoji', kuda = 'kadrovi', ts = '23,45,59,66,73,74,90,120'] = a.filter(x => !x.startsWith('--')), T = ts.split(',').map(Number); mkdirSync(kuda, { recursive: true });
const { p, greske, idi, kraj } = await otvori(); await idi('?klasa=vitez&d=2&gazda=1');
await p.evaluate(async ([odg, bez]) => { const B = await import('./js/jezgro/borba.js'); SENKE.pauziraj(true); const S = SENKE.S, j = S.junak, e = S.neprijatelji.find(e => e.vrsta === 'kljucar'), kap = S.kapije.reduce((a, k) => k.x < a.x ? k : a);
  S.neprijatelji = [e]; const stani = () => { e.x = kap.x - 2; e.z = kap.z; e.ugao = Math.PI / 2; j.x = e.x + 5; j.z = e.z; j.ugao = -Math.PI / 2; e.gx = e.gz = j.gx = j.gz = 0; }; stani(); e.stanje = 'budan'; e.cekaj = 9999; S.gazdaBudan = true; S.fokus = e.id;
  const korak = () => { SENKE.jedanTakt(); SENKE.nacrtaj(1 / 60, 1); }; SENKE.bot = () => ({ pritisci: [] }); for (let i = 0; i < 50; i++) { korak(); stani(); } if (bez) SENKE.fx.sakrij(true); const P = e.potez = B.napadni('lanac', { id: 'junak', x: j.x, z: j.z }, e.ugao); window.P = P;
  SENKE.bot = () => { const U = { pritisci: [] }; if (odg === 'iskorak' && P.t > 30 && P.t < 70) U.z = 1; if (odg === 'stit') U.blok = true; if (odg === 'kotrljanje' && P.t === 64) { U.z = 1; U.pritisci.push('kotrljaj'); } if (odg === 'kapija' && P.t === 65) kap.dole = 200; return U; };
  window.do_ = t => { while (P.t <= t && P.stanje !== 'spreman') korak(); SENKE.hud.kadar(S, .016, SENKE.sl.naEkran, 1); }; document.querySelector('#veliki').style.display = 'none'; }, [odg, bez]);
for (const t of T) { await p.evaluate(t => do_(t), t); await p.screenshot({ path: join(kuda, `${odg}-${String(t).padStart(3, '0')}.png`) }); }
const r = await p.evaluate(() => P.dogadjaji.map(d => `${d.takt} ${d.vrsta}${d.domet !== undefined ? ' ' + d.domet.toFixed(2) + ' m' : ''}`)); console.log(`${odg}: ${r.join(' · ')}\n${T.length} slika → ${kuda}/`); if (greske.length) console.error(greske.join('\n')); await kraj(greske.length ? 1 : 0);
