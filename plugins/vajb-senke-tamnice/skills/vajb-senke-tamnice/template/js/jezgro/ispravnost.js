// Ispravnost sprata: pre nego što junak kroči unutra, sprat mora da izdrži spisak pravila.
// Svako pravilo vraća rečenicu za svaku grešku koju nađe. Prazan spisak znači da se sprat može preći.
import { POLJE, hoda, napraviNivo } from './nivo.js';

const POSEBNE = ['ulaz', 'izlaz', 'gazda', 'blago'];
const POMERAJI = [[1, 0], [0, 1], [-1, 0], [0, -1]];

// Zbirna tabela: u jednom čitanju kaže koliko polja u pravougaoniku ispunjava uslov.
function brojac(n, uslov) {
  const W = n.w + 1, zbir = new Int32Array(W * (n.h + 1));
  for (let z = 0; z < n.h; z++) for (let x = 0, red = 0; x < n.w; x++) { red += uslov(n.c[x + z * n.w]) ? 1 : 0; zbir[x + 1 + (z + 1) * W] = zbir[x + 1 + z * W] + red; }
  const kvadrat = (x, z, r) => x >= r && z >= r && x + r < n.w && z + r < n.h && zbir[x + r + 1 + (z + r + 1) * W] - zbir[x - r + (z + r + 1) * W] - zbir[x + r + 1 + (z - r) * W] + zbir[x - r + (z - r) * W] === (2 * r + 1) ** 2;
  return { ukupno: zbir.at(-1), kvadrat }; // kvadrat: da li je ceo blok poluprečnika r oko polja ispunjen
}
// Talas od jednog polja, prsten po prsten. Vraća broj koraka do svakog polja (−1 = ne može se stići).
function talas(n, sme, x0, z0) {
  const koraka = new Int32Array(n.w * n.h).fill(-1); let prsten = sme(x0, z0) ? [[x0, z0]] : [], stiglo = prsten.length; if (stiglo) koraka[x0 + z0 * n.w] = 0;
  for (let k = 1; prsten.length; k++) { const novi = []; for (const [x, z] of prsten) for (const [i, j] of POMERAJI) { const X = x + i, Z = z + j; if (X < 0 || Z < 0 || X >= n.w || Z >= n.h || koraka[X + Z * n.w] >= 0 || !sme(X, Z)) continue; koraka[X + Z * n.w] = k; novi.push([X, Z]); } stiglo += novi.length; prsten = novi; }
  return { stiglo, do: p => koraka[p.x + p.z * n.w] };
}
// Najkraći put: od cilja se silazi niz brojeve talasa do nule.
function nizTalas(t, n, cilj) { let p = { x: cilj.x, z: cilj.z }; const put = []; for (let k = t.do(p); k >= 0; k--) { put.push(p); if (k) { const [i, j] = POMERAJI.find(([i, j]) => { const X = p.x + i, Z = p.z + j; return X >= 0 && Z >= 0 && X < n.w && Z < n.h && t.do({ x: X, z: Z }) === k - 1; }); p = { x: p.x + i, z: p.z + j }; } } return put.reverse(); }
// Grupe spojenih soba: svaka veza spaja dve grupe u jednu.
function grupe(n) { const vodja = n.sobe.map((_, i) => i), nadji = i => vodja[i] === i ? i : (vodja[i] = nadji(vodja[i])); for (const v of n.veze) vodja[nadji(v.a)] = nadji(v.b); return new Set(vodja.map((_, i) => nadji(i))).size; }
const isto = (p, s) => p.x === s.x && p.z === s.z;

// Dva suva mesta 3×3 za pratnju, redom kojim ih gazda najradije zauzima.
const UZ_GAZDU = [[5, 0], [-5, 0], [0, 5], [0, -5], [4, 4], [-4, -4], [4, -4], [-4, 4]];
export function mestaPratnje(n) { const { kvadrat } = brojac(n, c => c === POLJE.pod), g = n.uloga.gazda; return UZ_GAZDU.map(([i, j]) => ({ x: g.x + i, z: g.z + j })).filter(m => kvadrat(m.x, m.z, 1)).slice(0, 2); }

const PRAVILA = [
  function* veze({ n }) {
    const vidjene = new Set();
    for (const { a, b, put } of n.veze) {
      const ime = `${a}–${b}`, par = Math.min(a, b) + '|' + Math.max(a, b);
      if (a === b || vidjene.has(par)) yield `veza ${ime} je suvišna`; vidjene.add(par);
      if (!isto(put[0], n.sobe[a]) || !isto(put.at(-1), n.sobe[b])) yield `prolaz ${ime} ne spaja sredine svojih soba`;
      for (let i = 1; i < put.length; i++) if (Math.abs(put[i].x - put[i - 1].x) + Math.abs(put[i].z - put[i - 1].z) !== 1) { yield `prolaz ${ime} preskače polje`; break; }
    }
  },
  function* razmakSoba({ n }) { for (const [i, a] of n.sobe.entries()) for (const b of n.sobe.slice(i + 1)) if (Math.abs(a.x - b.x) <= a.rx + b.rx && Math.abs(a.z - b.z) <= a.rz + b.rz) yield `sobe ${a.id} i ${b.id} zauzimaju isto mesto`; },
  function* raspored({ n, soba, petlje }) {
    if (grupe(n) > 1) yield 'neke sobe nemaju vezu sa ostalima';
    if (petlje < 1) yield 'nema kružnog puta';
    if (n.veze.filter(v => v.a === soba.blago.id || v.b === soba.blago.id).length !== 1) yield 'do blaga mora voditi samo jedan put';
  },
  function* dostupnost({ n, tacka, prohodno }) {
    if (tacka.stiglo === prohodno.ukupno) return;
    const i = n.c.findIndex((c, i) => hoda(c) && tacka.do({ x: i % n.w, z: Math.floor(i / n.w) }) < 0); yield `do polja ${i % n.w},${Math.floor(i / n.w)} se ne može doći`;
  },
  function* sirina({ n, telo }) {
    for (const s of n.sobe) if (telo.do(s) < 0) yield `junak ne može da uđe u sobu ${s.id} (${s.uloga})`;
    for (const v of n.veze) { const usko = v.put.find(p => telo.do(p) < 0); if (usko) yield `prolaz ${v.a}–${v.b} je preuzak kod ${usko.x},${usko.z}`; }
  },
  function* voda({ n, most, bezdan, mostova }) {
    if (n.tip !== 'kapela' && !(most && bezdan)) yield 'sprat nema ponor ili most preko njega';
    if (n.tip === 'pecina' && mostova !== 2) yield `reka traži dva mosta, a ima ih ${mostova}`;
  },
  function* gazda({ n, soba, suvo }) {
    if (!suvo.kvadrat(soba.gazda.x, soba.gazda.z, 3)) yield 'oko gazde nema 7×7 suvih polja';
    if (mestaPratnje(n).length < 2) yield 'pratnja gazde nema gde da stane';
    for (const u of ['ulaz', 'izlaz']) if (Math.hypot(soba[u].x - soba.gazda.x, soba[u].z - soba.gazda.z) <= 17) yield `${u} je preblizu gazdi`;
  },
];

export function ispitaj(n) {
  const nedostaje = POSEBNE.filter(u => n.sobe.filter(s => s.uloga === u).length !== 1); if (nedostaje.length) return { ok: false, greske: nedostaje.map(u => `soba „${u}” mora postojati tačno jednom`) };
  const soba = Object.fromEntries(POSEBNE.map(u => [u, n.sobe.find(s => s.uloga === u)])), prohodno = brojac(n, hoda), broj = v => n.c.reduce((z, c) => z + (c === v), 0), { x, z } = soba.ulaz;
  const nalaz = {
    n, soba, prohodno, suvo: brojac(n, c => c === POLJE.pod), most: broj(POLJE.most), bezdan: broj(POLJE.bezdan), petlje: n.veze.length - n.sobe.length + 1,
    mostova: n.veze.filter(v => v.put.filter(p => n.c[p.x + p.z * n.w] === POLJE.most).length >= 3).length,
    tacka: talas(n, (x, z) => hoda(n.c[x + z * n.w]), x, z), telo: talas(n, (x, z) => prohodno.kvadrat(x, z, 1), x, z), // telo traži slobodan blok 3×3
  };
  const greske = PRAVILA.flatMap(pravilo => [...pravilo(nalaz)]), { petlje, most, bezdan, mostova } = nalaz;
  return { ok: greske.length === 0, greske, ruta: nizTalas(nalaz.telo, n, soba.izlaz), petlje, prohodno: prohodno.ukupno, most, bezdan, mostova };
}

const KORAK_SEMENA = 1009, NAJVISE_POKUSAJA = 20;
// Kreće od traženog semena i ide dalje dok ne nađe ispravan sprat. Svako odbačeno seme se prijavi, da može da se ponovi.
export function pouzdanSprat(opis, prijavi) {
  for (let pokusaj = 0; pokusaj < NAJVISE_POKUSAJA; pokusaj++) { const probni = { ...opis, seme: opis.seme + pokusaj * KORAK_SEMENA }, nivo = napraviNivo(probni), izvestaj = ispitaj(nivo); if (izvestaj.ok) return { nivo, izvestaj }; prijavi?.({ ...probni, greske: izvestaj.greske }); }
  throw new Error(`Posle ${NAJVISE_POKUSAJA} pokušaja od semena ${opis.seme} nema ispravnog sprata`);
}
