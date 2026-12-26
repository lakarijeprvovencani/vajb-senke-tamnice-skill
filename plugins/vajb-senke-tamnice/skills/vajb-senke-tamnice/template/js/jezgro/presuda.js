// Presuda: od početka zamaha do novog napada. Jedan potez = jedan zapis `z` koji se pomera tačno jednom po taktu.
// Slika i zvuk samo čitaju `z` i njegove događaje; ovde se odlučuje ko je pogođen.
export const HZ = 60;
const SITNICA = 1e-7, PONOVO_NISANI = 14; // koliko taktova pre odloženog udarca napadač sme još jednom da se okrene
export const uTakt = sekunde => Math.ceil(sekunde * HZ - SITNICA);

// Iz reda tabele (sekunde) pravi raspored u celim taktovima.
export function raspored(red) {
  const prozor = u => { const prvi = uTakt(u.t); return { prvi, zadnji: Math.max(prvi, Math.floor((u.t + (u.prozor ?? 0)) * HZ + SITNICA)) }; };
  return { brava: uTakt(red.zamah * red.prati), pusti: uTakt(red.zamah), udari: red.udari.map(prozor), oporavak: uTakt(red.zavrsi), spreman: uTakt(red.zavrsi + red.oporavak), prizovi: red.prizovi ? uTakt(red.prizovi.t) : -1 };
}

// ——— oblici udarca ———
// Položaj mete gledan iz tačke udarca: koliko je ispred, koliko sa strane i koliko je daleko.
const izUgla = (tacka, smer, meta) => { const x = meta.x - tacka.x, z = meta.z - tacka.z, s = Math.sin(smer), c = Math.cos(smer); return { ispred: x * s + z * c, sastrane: Math.abs(x * c - z * s), daleko: Math.hypot(x, z), telo: meta.r ?? .42 }; };
const uLepezi = (u, m) => {
  if (m.daleko > u.domet + m.telo / 2) return false;
  if (m.daleko < m.telo + .35) return true; // priljubljen uz napadača: ugao više nije važan
  return Math.atan2(m.sastrane, m.ispred) <= u.ugao + Math.asin(Math.min(1, m.telo / m.daleko));
};
const cistoDo = (okolina, od, ka, popust) => { const d = Math.hypot(ka.x - od.x, ka.z - od.z); return okolina.domasaj(Math.atan2(ka.x - od.x, ka.z - od.z), od.x, od.z, d) >= d - popust; };
// zahvata: da li oblik pokriva metu. cisto: da li između nema zida ili spuštene kapije.
const OBLICI = {
  zrak: { zahvata: (u, m, doseg) => m.ispred >= 0 && m.ispred <= doseg && m.sastrane <= m.telo + m.ispred * Math.tan(u.ugao), cisto: () => true }, // zaklon je već skratio doseg
  luk: { zahvata: uLepezi }, nalet: { zahvata: uLepezi },
  krug: { zahvata: (u, m) => m.daleko <= u.domet + m.telo / 2 },
  tacka: { zahvata: (u, m) => m.daleko <= u.domet, izCilja: true, cisto: (okolina, z) => cistoDo(okolina, okolina.napadac, z.cilj, .3) },
};
const uVisini = (u, meta) => { const pod = meta.y ?? 0; return u.y >= pod && u.y <= pod + (meta.visina ?? 1.8); };

function pogodjen(z, u, i, smer, okolina) {
  const { napadac, meta } = okolina, oblik = OBLICI[u.oblik]; if (!uVisini(u, meta)) return null;
  const m = izUgla(oblik.izCilja ? z.cilj : napadac, smer, meta); if (!oblik.zahvata(u, m, z.domet[i])) return null;
  return (oblik.cisto ? oblik.cisto(okolina, z) : cistoDo(okolina, napadac, meta, m.telo)) ? m : null;
}
// Odgovor pogođenog: kotrljanje pobeđuje sve, štit važi samo kad gleda ka napadaču.
const gledaKa = (meta, n) => meta.ugao === undefined || Math.cos(Math.atan2(n.x - meta.x, n.z - meta.z) - meta.ugao) > .1;
const odgovor = (meta, napadac) => meta.neranjiv ? 'izmaknuto' : meta.blok && gledaKa(meta, napadac) ? 'blok' : 'pogodak';

// ——— tok poteza ———
let redniBroj = 0;
const upisi = (z, vrsta, podaci) => { z.dogadjaji.push({ takt: z.t, vrsta, potez: z.ime, ...podaci }); };
const gotov = z => z.stanje === 'spreman' || z.stanje === 'prekinut';
const rasporedi = new WeakMap(), rasporedZa = red => rasporedi.get(red) ?? rasporedi.set(red, raspored(red)).get(red);

export function zamahni(ime, red, meta, ugao = 0) {
  if (!red) throw new Error(`Nema poteza „${ime}”`);
  return { ime, d: red, sat: rasporedZa(red), br: ++redniBroj, t: 0, stanje: 'zamah', meta: meta.id, ugao, cilj: { x: meta.x, z: meta.z }, ishod: Array(red.udari.length).fill(null), domet: red.udari.map(u => u.domet), dogadjaji: [] };
}
// Spolja prekinut napad: smrt napadača ili ošamućenost. Posle ovoga nijedan njegov udarac više ne važi.
export function prekini(z, razlog) { if (!gotov(z)) { z.stanje = 'prekinut'; z.domet = z.domet.map(() => 0); upisi(z, 'prekid', { razlog }); } return z; }

function presudiUdarac(z, u, i, okolina, tu) {
  const { prvi, zadnji } = z.sat.udari[i], { napadac, meta } = okolina;
  if (u.prati && tu && z.t === prvi - PONOVO_NISANI) z.ugao = Math.atan2(meta.x - napadac.x, meta.z - napadac.z);
  if (u.oblik === 'hitac') { // dalje ga vodi simulacija projektila
    if (z.t === prvi) { z.ishod[i] = 'ispaljen'; upisi(z, 'hitac', { udar: i, u, cilj: tu ? { x: meta.x, z: meta.z } : z.cilj }); } return;
  }
  const smer = u.pozadi ? z.ugao + Math.PI : z.ugao, prav = u.oblik === 'zrak';
  // Kuka leti od puštanja: svaki takt pamti najkraći slobodan put, pa kapija podignuta kasnije ne vraća domet.
  if (prav && z.t >= z.sat.pusti && z.t <= zadnji) z.domet[i] = Math.min(z.domet[i], okolina.domasaj(smer, napadac.x, napadac.z, u.domet));
  if (z.t < prvi || z.t > zadnji) return;
  if (z.t === prvi) upisi(z, 'dodir', { udar: i, u, domet: z.domet[i], cilj: { ...z.cilj } });
  const m = tu ? pogodjen(z, u, i, smer, okolina) : null;
  if (m) {
    const ishod = z.ishod[i] = odgovor(meta, napadac), jeste = ishod === 'pogodak' ? 1 : 0; if (prav) z.domet[i] = Math.min(m.ispred, z.domet[i]);
    upisi(z, ishod, { udar: i, u, br: `${z.br}.${i}`, domet: z.domet[i], ugao: smer, steta: jeste * u.steta, vuce: jeste * (u.vuce ?? 0), gura: jeste * (u.gura ?? 0) });
  } else if (z.t === zadnji) { z.ishod[i] = prav && z.domet[i] < u.domet ? 'zaklon' : 'promasaj'; upisi(z, z.ishod[i], { udar: i, u, domet: z.domet[i] }); }
}

// okolina: { napadac: {x, z}, meta: {id, x, z, r, visina, ugao, blok, neranjiv, ziv}, domasaj(ugao, x, z, najdalje) → slobodni metri }
export function otkucaj(z, okolina) {
  if (gotov(z)) return z;
  const { napadac, meta } = okolina, { sat, t } = z, tu = !!meta && meta.id === z.meta && meta.ziv !== false;
  if (tu && t < sat.brava) { z.ugao = Math.atan2(meta.x - napadac.x, meta.z - napadac.z); z.cilj = { x: meta.x, z: meta.z }; }
  if (t === sat.brava) upisi(z, 'brava', { ugao: z.ugao, cilj: { ...z.cilj } });
  if (t === sat.pusti) { z.stanje = 'udar'; upisi(z, 'pusti'); }
  if (t === sat.prizovi) upisi(z, 'prizovi', z.d.prizovi);
  for (const [i, u] of z.d.udari.entries()) if (!z.ishod[i]) presudiUdarac(z, u, i, okolina, tu);
  for (const faza of ['oporavak', 'spreman']) if (t === sat[faza]) { z.stanje = faza; upisi(z, faza); }
  z.t++; return z;
}
