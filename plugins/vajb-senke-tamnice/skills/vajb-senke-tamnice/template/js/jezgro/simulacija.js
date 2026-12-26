// Cela igra bez slike: 60 taktova u sekundi, isti ulaz daje isti ishod. Slika, zvuk i HUD samo čitaju S i S.dogadjaji.
import { tok } from './slucaj.js';
import { TIPOVI, POLJE } from './nivo.js';
import { pouzdanSprat, mestaPratnje } from './ispravnost.js';
import { ukrasi } from './dekor.js';
import { POTEZI, HZ, napadni, isplati } from './borba.js';
import { otkucaj, prekini } from './presuda.js';
import { KLASE, VESTINE, STVORENJA, NASELJA, PREDMETI, PLEN } from './podaci.js';
import { LEPEZA } from './ritam.js';
import { pripremiPrepreke, pomeri, zraka, vidi, pravo, poljeDaljina, nizPolje, put, polje, slobodno } from './fizika.js';

const DT = 1 / HZ, dalj = (a, b) => Math.hypot(a.x - b.x, a.z - b.z), ugaoKa = (a, b) => Math.atan2(b.x - a.x, b.z - a.z);
export const razlika = (a, b) => Math.atan2(Math.sin(b - a), Math.cos(b - a));
const okreni = (e, u, brz) => { const d = razlika(e.ugao, u); e.ugao += Math.max(-brz * DT, Math.min(brz * DT, d)); };
const javi = (S, vrsta, o = {}) => S.dogadjaji.push({ vrsta, takt: S.takt, ...o });

export function novoCuvanje(klasa = 'carobnica', seme = 41) { return { verzija: 1, klasa, seme, dubina: 1, xp: 0, nivo: 1, zlato: 0, pobedjeni: [], torba: [klasa === 'carobnica' ? 'stap' : klasa === 'hajduk' ? 'jatagani' : 'mac', 'meso', 'svitak'], oprema: { oruzje: klasa === 'carobnica' ? 'stap' : klasa === 'hajduk' ? 'jatagani' : 'mac' }, zdravlje: 2, mana: 2, sat: 0 }; }
export const tipSprata = dubina => TIPOVI[(dubina - 1) % TIPOVI.length];

export function novaIgra(cuvaj, { tip, bezNeprijatelja = false, prijavi } = {}) {
  const S = { cuvaj, takt: 0, dogadjaji: [], zastoj: 0, sat: cuvaj.sat || 0, junak: null, bezNeprijatelja, prijavi, brojac: 0 };
  S.junak = napraviJunaka(cuvaj); udjiNaSprat(S, cuvaj.dubina, 'ulaz', tip); return S;
}
export function osobine(c) {
  const K = KLASE[c.klasa], o = { hp: K.hp + (c.nivo - 1) * 5, mana: K.mana + (c.nivo - 1) * 4, moc: K.moc + (c.nivo - 1), brzina: K.brzina, izdrz: 100 };
  for (const p of Object.values(c.oprema)) { const q = PREDMETI[p]; if (!q) continue; o.hp += q.hp || 0; o.mana += q.mana || 0; o.moc += q.moc || 0; o.brzina += q.brzina || 0; o.izdrz += q.izdrz || 0; }
  return o;
}
function napraviJunaka(c) { const o = osobine(c); return { id: 'junak', klasa: c.klasa, x: 0, z: 0, ugao: 0, r: .42, visina: 1.8, hp: o.hp, maxHp: o.hp, mana: o.mana, maxMana: o.mana, izdrz: o.izdrz, maxIzdrz: o.izdrz, moc: o.moc, brzina: o.brzina, hladi: {}, radnja: null, kot: null, blok: false, bafer: null, vx: 0, vz: 0, gx: 0, gz: 0, vuca: null, hod: 0, faza: 0, neranjiv: 0, dim: 0, zavet: 0, spor: 0, put: [], ziv: true, serija: 0, bol: 0, blokT: 0 }; }
export function osvezi(S) { const o = osobine(S.cuvaj), j = S.junak, d = o.hp - j.maxHp; j.maxHp = o.hp; j.hp = Math.min(o.hp, j.hp + Math.max(0, d)); j.maxMana = o.mana; j.mana = Math.min(j.mana, o.mana); j.maxIzdrz = o.izdrz; j.moc = o.moc; j.brzina = o.brzina; }

export function udjiNaSprat(S, dubina, odakle = 'ulaz', tip = tipSprata(dubina)) {
  const { nivo } = pouzdanSprat({ tip, seme: S.cuvaj.seme + dubina * 17, dubina }, S.prijavi);
  S.nivo = nivo; S.tip = tip; S.dubina = dubina; S.cuvaj.dubina = dubina; S.dekor = ukrasi(nivo); S.kapije = S.dekor.kapije.map((k, i) => ({ ...k, id: i })); S.prepreke = pripremiPrepreke(nivo, S.dekor.predmeti);
  S.neprijatelji = []; S.hici = []; S.zone = []; S.plen = []; S.saveznici = []; S.odlozeno = []; S.presudjeno = new Set(); S.polje = null; S.gazdaBudan = false; S.fokus = null;
  S.rng = tok([nivo.kljuc, 'borba'], 'borba');
  const j = S.junak, st = S.dekor.stepenice[odakle], a = st.ugao; j.x = st.x + Math.sin(a) * 2.2; j.z = st.z + Math.cos(a) * 2.2; j.ugao = a; j.put = []; j.radnja = j.kot = j.vuca = null; j.gx = j.gz = 0;
  pomeri(S, j, 0, 0); S.kovceg = { ...S.dekor.kovceg, otvoren: S.cuvaj.pobedjeni.includes(nivo.kljuc + '|kovceg'), t: 0 };
  if (!S.bezNeprijatelja) naseli(S); S.otkriveno = new Uint8Array(nivo.w * nivo.h);
  javi(S, 'sprat', { dubina, tip });
}
export function stvori(S, vrsta, x, z, o = {}) {
  const V = STVORENJA[vrsta], k = 1 + Math.floor((S.dubina - 1) / 5) * .7, hp = Math.round(V.hp * k), e = { id: o.id || 'x' + ++S.brojac, vrsta, V, nv: Math.max(1, S.dubina + (V.gazda || V.mali ? 1 : 0)), x, z, ugao: o.ugao ?? 0, r: V.r, visina: V.vis, hp, maxHp: hp, stanje: 'spava', potez: null, cekaj: 20 + S.rng.ceo(50), gx: 0, gz: 0, hod: 0, faza: 0, f2: false, bol: 0, mrtav: 0, led: 0, osamucen: 0, dom: { x, z }, naj: 0, umor: 0, kaz: 0, k };
  S.neprijatelji.push(e); return e;
}
function naseli(S) {
  const n = S.nivo, R = tok(JSON.parse(n.kljuc), 'stvorenja'), N = NASELJA[S.tip]; let br = 0; const mrtvi = new Set(S.cuvaj.pobedjeni);
  const dodaj = (v, x, z, o = {}) => { const id = 'e' + br++; if (!mrtvi.has(n.kljuc + '|' + id)) { const e = stvori(S, v, x, z, { id, ugao: R.opseg(0, 6.28), ...o }); pomeri(S, e, 0, 0); } };
  for (const s of n.sobe) {
    if (s.uloga === 'ulaz') continue; const C = { x: s.x + .5, z: s.z + .5 };
    if (s.uloga === 'gazda') { const a = Math.PI / 4; dodaj(N.gazda, C.x, C.z, { ugao: a }); for (const p of mestaPratnje(n)) dodaj(N.pratnja, p.x + .5, p.z + .5); continue; }
    if (s.uloga === 'blago' && N.mali) { dodaj(N.mali, C.x + 1.6, C.z + 1.6); continue; }
    const k = s.uloga === 'blago' || s.uloga === 'izlaz' ? 2 : R.ceo(2, 4); for (let i = 0; i < k; i++) { const a = R.opseg(0, 6.28), q = R.opseg(1.2, Math.min(s.rx, s.rz) - 1); const v = R.izbor(N.obicni); dodaj(i && v === 'trol' ? N.pratnja : v, C.x + Math.cos(a) * q, C.z + Math.sin(a) * q); }
  }
}
export const imeProtivnika = e => e.V.gazda && e.V.ime ? e.V.ime : `Nv ${e.nv} · ${e.V.ime}`;

// ————— jedan presuđen udarac —————
// Sve posledice (život, povlačenje, zastoj, zvuk, trešnja, brojevi) nastaju iz jednog zapisa; isti broj udarca ne može dvaput.
export function presudi(S, u) {
  if (u.br && S.presudjeno.has(u.br)) return false; if (u.br) S.presudjeno.add(u.br);
  const { ka, od } = u, junak = ka === S.junak; if (!ka || (junak ? !ka.ziv : ka.mrtav)) return false;
  if (u.ishod === 'blok') { const cena = 10 + u.osnova * 3; if (S.junak.izdrz >= cena) { S.junak.izdrz -= cena; S.zastoj = 3; javi(S, 'blok', { x: ka.x, z: ka.z, ugao: ka.ugao, tip: u.tip }); if (od && !od.V?.cvrst) od.osamucen = Math.max(od.osamucen || 0, 30); return true; } S.junak.izdrz = 0; S.junak.blok = false; u.steta = Math.ceil(u.osnova * .6); javi(S, 'probijen', { x: ka.x, z: ka.z }); }
  if (u.ishod === 'izmaknuto') { javi(S, 'izmaknuto', { x: ka.x, z: ka.z }); return false; }
  let n = u.steta || 0; const slab = !junak && ka.V.slab === u.tip; if (slab) n *= 1.5; if (!junak && ka.V.gazda) n *= ka.kaz > 0 ? 1 : .3; // gazda je čvrst dok napada, a otvoren posle promašaja
  if (junak && ka.zavet > 0) n *= .5; n = Math.max(n > 0 ? 1 : 0, Math.round(n)); ka.hp -= n; ka.bol = 12;
  if (u.vuce && od) ka.vuca = { od, t: 21, doo: 1.7 };
  if (u.gura && u.ugao !== undefined) { const m = junak ? 1 : ka.V.cvrst ? .15 : 1; ka.gx += Math.sin(u.ugao) * u.gura * m; ka.gz += Math.cos(u.ugao) * u.gura * m; }
  if (n) S.zastoj = Math.max(S.zastoj, junak ? 4 : n > 9 ? 4 : 2);
  javi(S, 'steta', { ka: ka.id, junak, n, tip: u.tip, slab, x: ka.x, z: ka.z, y: ka.visina, ugao: u.ugao ?? 0, jak: n > 8, vuce: !!u.vuce });
  if (junak) { if (ka.radnja && !['skok', 'juris', 'luk'].includes(ka.radnja.ime) && ka.radnja.t < ka.radnja.V.udar[0] * HZ && n >= 4) ka.radnja = null; if (ka.hp <= 0) { ka.hp = 0; ka.ziv = false; ka.mrtavT = 0; ka.put = []; javi(S, 'smrtJunaka', { x: ka.x, z: ka.z }); } }
  else { if (ka.stanje === 'spava') probudi(S, ka); if (!ka.V.cvrst && n >= 4 && !ka.potez) ka.osamucen = Math.max(ka.osamucen, 14); if (ka.V.gazda || !(S.gazdaBudan && S.neprijatelji.some(e => e.V.gazda && !e.mrtav))) S.fokus = ka.id; if (ka.hp <= 0) pogibe(S, ka, u); }
  return true;
}
function probudi(S, e) { e.stanje = 'budan'; e.cekaj = Math.max(e.cekaj, 25); if (e.V.gazda && !S.gazdaBudan) { S.gazdaBudan = true; S.fokus = e.id; javi(S, 'gazda', { id: e.id, ime: e.V.ime }); for (const o of S.neprijatelji) if (dalj(o, e) < 9) o.stanje = 'budan'; } }
function pogibe(S, e, u) {
  e.hp = 0; e.mrtav = 1; if (e.potez) { prekini(e.potez, 'smrt'); e.potez = null; }
  javi(S, 'smrt', { id: e.id, ko: e.vrsta, x: e.x, z: e.z, gazda: !!e.V.gazda, tip: u.tip });
  const R = S.rng, zl = Math.round(R.ceo(...e.V.zlato) * e.k), pre = S.cuvaj, nov = e.id[0] === 'e' ? isplati(pre, S.nivo.kljuc, e.id, 0, e.V.xp) : { ...pre, xp: pre.xp + 1 };
  if (nov !== pre) { Object.assign(pre, nov); ispusti(S, 'zlato', e.x, e.z, zl); if (e.V.gazda) { ispusti(S, 'zdravlje', e.x, e.z, 1); ispusti(S, 'mana', e.x, e.z, 1); ispusti(S, izaberiPlen(S), e.x, e.z, 1); if (e.vrsta === 'kljucar') ispusti(S, 'kljuc', e.x, e.z, 1); } else if (R.sansa(.2)) ispusti(S, R.sansa(.6) ? 'zdravlje' : 'mana', e.x, e.z, 1); else if (e.V.mali || R.sansa(.09)) ispusti(S, izaberiPlen(S), e.x, e.z, 1); proveriNivo(S); }
  if (e.V.gazda) for (const o of S.neprijatelji) if (o.id[0] === 'x' && !o.mrtav) { o.hp = 0; o.mrtav = 1; o.potez = null; javi(S, 'smrt', { id: o.id, ko: o.vrsta, x: o.x, z: o.z }); }
}
const izaberiPlen = S => { for (let i = 0; i < 12; i++) { const p = S.rng.izbor(PLEN), q = PREDMETI[p]; if (q.klasa && q.klasa !== S.cuvaj.klasa) continue; if (q.mesto !== 'jelo' && S.cuvaj.torba.includes(p)) continue; return p; } return 'meso'; };
function ispusti(S, vrsta, x, z, n) { const a = S.rng.opseg(0, 6.28), t = { x, z, r: .2 }; pomeri(S, t, Math.cos(a) * .9, Math.sin(a) * .9); S.plen.push({ id: ++S.brojac, vrsta, x: t.x, z: t.z, ox: x, oz: z, n, t: 0 }); javi(S, 'pad', { x: t.x, z: t.z, sta: vrsta }); }
export const trebaXp = nv => 100 + (nv - 1) * 60;
function proveriNivo(S) { const c = S.cuvaj; while (c.xp >= trebaXp(c.nivo)) { c.xp -= trebaXp(c.nivo); c.nivo++; osvezi(S); S.junak.hp = S.junak.maxHp; S.junak.mana = S.junak.maxMana; javi(S, 'napredak', { nivo: c.nivo }); } }

// ————— junak —————
const meta = (S, x, z, r, uz = Infinity) => S.neprijatelji.filter(e => !e.mrtav && Math.hypot(e.x - x, e.z - z) < r + e.r && dalj(e, S.junak) < uz);
function udariLuk(S, V, moc, domet, ugao, o = {}) { const j = S.junak; let k = 0; for (const e of meta(S, j.x, j.z, domet)) { const d = dalj(e, j), a = razlika(j.ugao, ugaoKa(j, e)); if (d > j.r + e.r + .3 && Math.abs(a) > ugao + Math.asin(Math.min(1, e.r / Math.max(d, e.r)))) continue; if (!vidi(S, j, e)) continue; k++; presudi(S, { od: j, ka: e, steta: V.steta + moc, tip: V.tip, ugao: ugaoKa(j, e), gura: o.gura ?? 2 }); if (o.osamuti && !e.mrtav) { const t = e.V.gazda ? .35 : 1; e.osamucen = Math.max(e.osamucen, o.osamuti * t); if (t === 1 && e.potez) { prekini(e.potez, 'zatecen'); e.potez = null; } } } return k; }
function hitac(S, o) { const h = { id: ++S.brojac, t: 0, traje: 90, r: .22, y: 1.1, pogodio: new Set(), ...o }; S.hici.push(h); return h; }
const izRuke = (j, bok = .28, nap = .75) => ({ x: j.x + Math.sin(j.ugao) * nap - Math.cos(j.ugao) * bok, z: j.z + Math.cos(j.ugao) * nap + Math.sin(j.ugao) * bok });

function izvedi(S, j, r, i) {
  const V = r.V, m = j.moc - KLASE[j.klasa].moc, c = r.cilj, p = izRuke(j); javi(S, 'udar', { ime: r.ime, i, x: j.x, z: j.z, ugao: j.ugao, cilj: c });
  switch (r.ime) {
    case 'iskra': hitac(S, { ...p, ugao: Math.atan2(c.x - p.x, c.z - p.z), brzina: 15, steta: V.steta + m, tip: 'munja', vrsta: 'iskra', nas: true, traje: 48 }); break;
    case 'rez': case 'mac': udariLuk(S, V, m, V.domet, V.ugao, { gura: 2.2 }); break;
    case 'fenjer': for (const e of meta(S, j.x, j.z, V.domet)) if (vidi(S, j, e)) { presudi(S, { od: j, ka: e, steta: V.steta + m, tip: 'svetlo', ugao: ugaoKa(j, e), gura: 3 }); if (!e.V.gazda) e.osamucen = Math.max(e.osamucen, 40); } break;
    case 'munja': { let od = { x: p.x, z: p.z, y: 2 }, bio = new Set(), lanac = []; const prvi = meta(S, j.x, j.z, V.domet).filter(e => vidi(S, j, e)).map(e => [e, Math.abs(razlika(j.ugao, ugaoKa(j, e))) * 3 + dalj(e, c) * .6]).sort((a, b) => a[1] - b[1])[0]; let e = prvi && prvi[1] < 7 ? prvi[0] : null; const krak = [];
      if (!e) { const d = Math.min(7, zraka(S, j.ugao, j.x, j.z, 7)); krak.push([od, { x: j.x + Math.sin(j.ugao) * d, z: j.z + Math.cos(j.ugao) * d, y: .1 }]); }
      for (let k = 0; e && k < 4; k++) { bio.add(e.id); lanac.push(e); krak.push([od, { x: e.x, z: e.z, y: e.visina * .55 }]); const s = e; od = { x: e.x, z: e.z, y: e.visina * .55 }; e = meta(S, s.x, s.z, 4.6).filter(q => !bio.has(q.id) && vidi(S, s, q)).sort((a, b) => dalj(a, s) - dalj(b, s))[0]; }
      javi(S, 'munja', { krak }); lanac.forEach((e, k) => presudi(S, { od: j, ka: e, steta: Math.round((V.steta + m) * (1 - k * .18)), tip: 'munja', ugao: ugaoKa(j, e), gura: 1 })); break; }
    case 'kugla': hitac(S, { ...p, ugao: Math.atan2(c.x - p.x, c.z - p.z), brzina: 11, steta: V.steta + m, tip: 'vatra', vrsta: 'kugla', nas: true, r: .34, prasak: 2.2, traje: Math.max(10, Math.min(70, Math.round(Math.hypot(c.x - p.x, c.z - p.z) / 11 * HZ))) }); break;
    case 'led': for (const e of meta(S, j.x, j.z, V.domet)) if (vidi(S, j, e)) { presudi(S, { od: j, ka: e, steta: V.steta + m, tip: 'led', ugao: ugaoKa(j, e), gura: 1 }); e.led = Math.max(e.led, e.V.gazda ? 70 : 130); } break;
    case 'duh': S.saveznici = [{ id: ++S.brojac, vrsta: 'vila', x: j.x - Math.cos(j.ugao) * 1.4, z: j.z + Math.sin(j.ugao) * 1.4, ugao: j.ugao, r: .35, t: 0, traje: 20 * HZ, puca: 40, leci: 60, hod: 0 }]; javi(S, 'prizvan', { x: S.saveznici[0].x, z: S.saveznici[0].z }); break;
    case 'lepeza': { const f = (i / (LEPEZA.broj - 1) - .5) * LEPEZA.sirina, v = LEPEZA.domet / LEPEZA.let; hitac(S, { ...izRuke(j, .2 - i * .06, .5), ugao: r.smer + f, brzina: v, steta: V.steta + m * .5, tip: 'srebro', vrsta: 'noz', i, nas: true, r: .16, traje: Math.round(LEPEZA.let * HZ) }); break; }
    case 'handzar': hitac(S, { ...p, ugao: Math.atan2(c.x - p.x, c.z - p.z), brzina: 19, steta: V.steta + m, tip: 'srebro', vrsta: 'handzar', nas: true, r: .3, kroz: true, traje: 34 }); break;
    case 'dim': j.dim = 180; S.zone.push({ id: ++S.brojac, vrsta: 'dim', x: j.x, z: j.z, r: 2.6, t: 0, traje: 180 }); for (const e of S.neprijatelji) if (e.potez && dalj(e, j) < 3 && !e.V.cvrst) { prekini(e.potez, 'zatecen'); e.potez = null; } break;
    case 'skok': { const e = meta(S, c.x, c.z, 2.6, V.domet + 1).sort((a, b) => dalj(a, c) - dalj(b, c))[0]; const od = { x: j.x, z: j.z }; if (e && vidi(S, j, e)) { const a = ugaoKa(j, e), t = { x: e.x, z: e.z, r: j.r }; pomeri(S, t, Math.sin(a) * (e.r + .8), Math.cos(a) * (e.r + .8)); j.x = t.x; j.z = t.z; j.ugao = ugaoKa(j, e); presudi(S, { od: j, ka: e, steta: V.steta + m * 1.5, tip: 'srebro', ugao: j.ugao, gura: 1 }); } else { const d = Math.min(4.5, dalj(j, c), zraka(S, j.ugao, j.x, j.z, 5) - .5); const q = { x: j.x + Math.sin(j.ugao) * d, z: j.z + Math.cos(j.ugao) * d }; if (d > 0 && slobodno(S, Math.floor(q.x) + Math.floor(q.z) * S.nivo.w)) { j.x = q.x; j.z = q.z; } } j.neranjiv = Math.max(j.neranjiv, 14); javi(S, 'skok', { od, x: j.x, z: j.z }); break; }
    case 'luk': udariLuk(S, V, m * 1.5, V.domet, V.ugao, { gura: 5 }); break;
    case 'juris': r.juri = 17; r.bio = new Set(); break;
    case 'potres': udariLuk(S, V, m, V.domet, 4, { gura: 6, osamuti: 70 }); break;
    case 'zavet': j.hp = Math.min(j.maxHp, j.hp + 10); j.zavet = 4 * HZ; javi(S, 'lek', { n: 10, x: j.x, z: j.z }); break;
  }
}
export function mozeVestina(j, ime) { const V = VESTINE[ime]; return !(j.hladi[ime] > 0) && j.mana >= (V.mana || 0); }
function kreniRadnju(S, j, ime, cilj) {
  const V = VESTINE[ime]; if (!mozeVestina(j, ime)) { if (V.mana && j.mana < V.mana && !(j.hladi[ime] > 0)) javi(S, 'nemaMane'); return false; }
  j.mana -= V.mana || 0; if (V.hladi) j.hladi[ime] = Math.round(V.hladi * HZ); const smer = Math.hypot(cilj.x - j.x, cilj.z - j.z) > .15 ? Math.atan2(cilj.x - j.x, cilj.z - j.z) : j.ugao;
  j.radnja = { ime, V, t: 0, cilj: { ...cilj }, smer, i: 0 }; if (V.hod < 1) { j.put = []; j.ugao = smer; } j.serija = ['rez', 'mac', 'iskra'].includes(ime) ? j.serija + 1 : j.serija; javi(S, 'radnja', { ime, x: j.x, z: j.z, serija: j.serija }); return true;
}
// ulaz: { x,z smer kretanja; idi tačka za klik; nisan tačka pod kursorom; blok; pritisci: ['napad','kotrljaj','v0'..'v3','fenjer','radi','zdravlje','mana'] }
function koraciJunak(S, U) {
  const j = S.junak, c = S.cuvaj; for (const k in j.hladi) if (j.hladi[k] > 0) j.hladi[k]--; for (const k of ['neranjiv', 'dim', 'zavet', 'spor', 'bol']) if (j[k] > 0) j[k]--;
  if (!j.ziv) { j.mrtavT++; return; }
  for (const p of U.pritisci || []) {
    if (p === 'zdravlje' && c.zdravlje > 0 && j.hp < j.maxHp) { c.zdravlje--; const n = Math.min(j.maxHp - j.hp, Math.round(j.maxHp * .4)); j.hp += n; javi(S, 'lek', { n, x: j.x, z: j.z }); }
    else if (p === 'mana' && c.mana > 0 && j.mana < j.maxMana) { c.mana--; j.mana = Math.min(j.maxMana, j.mana + j.maxMana * .6); javi(S, 'manaLek', { x: j.x, z: j.z }); }
    else if (p === 'radi') radi(S); else if (p !== 'zdravlje' && p !== 'mana') j.bafer = { p, t: 12, nisan: U.nisan ? { ...U.nisan } : null };
  }
  const nisan = U.nisan || { x: j.x + Math.sin(j.ugao) * 3, z: j.z + Math.cos(j.ugao) * 3 };
  j.mana = Math.min(j.maxMana, j.mana + 1.7 * DT); if (!j.blok) j.izdrz = Math.min(j.maxIzdrz, j.izdrz + 22 * DT);
  // guranje i lanac pomeraju telo bez obzira na radnju
  if (j.vuca) { const v = j.vuca, d = dalj(j, v.od), k = Math.max(0, d - v.doo); if (v.t-- <= 0 || k < .05 || v.od.mrtav) j.vuca = null; else { const a = ugaoKa(j, v.od), s = k / Math.max(1, v.t * .55); pomeri(S, j, Math.sin(a) * s, Math.cos(a) * s); } }
  if (Math.abs(j.gx) + Math.abs(j.gz) > .05) { pomeri(S, j, j.gx * DT, j.gz * DT); j.gx *= .88; j.gz *= .88; } else j.gx = j.gz = 0;
  if (j.kot) { const k = j.kot; k.t++; const s = k.t / 30, v = 3.5 * (1.7 - 1.4 * s) * 2 * DT * .95; pomeri(S, j, Math.sin(k.ugao) * v, Math.cos(k.ugao) * v); j.ugao = k.ugao; j.hod = 0; if (k.t >= 30) j.kot = null; return; }
  if (j.bafer && --j.bafer.t < 0) j.bafer = null;
  if (j.bafer?.p === 'kotrljaj' && j.izdrz >= 22 && !(j.radnja && j.radnja.ime === 'juris')) { let a = Math.hypot(U.x || 0, U.z || 0) > .1 ? Math.atan2(U.x, U.z) : j.put.length ? ugaoKa(j, j.put[0]) : j.nogeUgao ?? j.ugao; j.izdrz -= 22; j.kot = { t: 0, ugao: a }; j.neranjiv = 21; j.radnja = null; j.blok = false; j.bafer = null; j.vuca = null; javi(S, 'kotrljaj', { x: j.x, z: j.z }); return; }
  const r = j.radnja;
  if (r) {
    r.t++; const t = r.t; while (r.i < r.V.udar.length && t >= Math.round(r.V.udar[r.i] * HZ)) izvedi(S, j, r, r.i++);
    if (r.juri > 0) { r.juri--; pomeri(S, j, Math.sin(r.smer) * .25, Math.cos(r.smer) * .25); j.neranjiv = Math.max(j.neranjiv, 2); for (const e of meta(S, j.x, j.z, .95)) if (!r.bio.has(e.id)) { r.bio.add(e.id); presudi(S, { od: j, ka: e, steta: r.V.steta + j.moc - 5, tip: r.V.tip, ugao: r.smer, gura: 7 }); if (!e.mrtav) { e.osamucen = Math.max(e.osamucen, e.V.gazda ? 20 : 75); if (!e.V.gazda && e.potez) { prekini(e.potez, 'zatecen'); e.potez = null; } } } }
    if (t >= Math.round(r.V.traje * HZ)) j.radnja = null; else if (j.bafer && r.i >= r.V.udar.length && t > r.V.traje * HZ * .72) j.radnja = null;
  }
  if (!j.radnja && j.bafer) { const p = j.bafer.p, K = KLASE[j.klasa], ime = p === 'napad' ? K.napad : p === 'fenjer' ? 'fenjer' : K.vestine[+p[1]]; const cilj = j.bafer.nisan || nisan; j.bafer = null; if (ime) kreniRadnju(S, j, ime, cilj); }
  j.blok = !!U.blok && !j.radnja && j.izdrz > 4; j.blokT = j.blok ? j.blokT + 1 : 0; if (j.blok) { j.ugao += razlika(j.ugao, Math.atan2(nisan.x - j.x, nisan.z - j.z)) * .3; if (j.klasa === 'carobnica') { j.mana = Math.max(0, j.mana - .8 * DT); } }
  // kretanje
  let mx = U.x || 0, mz = U.z || 0, L = Math.hypot(mx, mz);
  if (L > .1) { mx /= Math.max(1, L); mz /= Math.max(1, L); j.put = []; j.cilj = null; }
  else { if (U.idi) { const k = `${Math.floor(U.idi.x * 2)},${Math.floor(U.idi.z * 2)}`; if (k !== j.putK || !j.put.length) { j.put = put(S, j, U.idi); j.putK = k; } } while (j.put.length && dalj(j, j.put[0]) < (j.put.length > 1 ? .3 : .12)) j.put.shift(); if (j.put.length) { const a = ugaoKa(j, j.put[0]); mx = Math.sin(a); mz = Math.cos(a); L = 1; } else L = 0; }
  if (L > .1) {
    let v = j.brzina * (j.radnja ? j.radnja.V.hod : 1) * (j.blok ? .38 : 1); if (j.spor > 0) v *= .42; const ox = j.x, oz = j.z; pomeri(S, j, mx * v * DT, mz * v * DT); const pr = Math.hypot(j.x - ox, j.z - oz) / DT;
    if (j.put.length && pr < .25) { if ((j.zapeo = (j.zapeo || 0) + 1) > 20) { j.put = []; j.zapeo = 0; } } else j.zapeo = 0;
    j.hod += (pr - j.hod) * .25; j.nogeUgao = Math.atan2(mx, mz); if (!j.blok && (!j.radnja || j.radnja.V.hod >= 1)) okreni(j, j.nogeUgao, 14); const pre = Math.floor(j.faza * 2); j.faza += pr * DT / 2.35; if (Math.floor(j.faza * 2) !== pre && pr > 1) javi(S, 'korak', { x: j.x, z: j.z });
  } else j.hod *= .8;
}
export function blizuRadnje(S) {
  const j = S.junak; if (!j.ziv) return null; const o = [], D = S.dekor;
  if (!S.kovceg.otvoren && dalj(j, S.kovceg) < 1.9) o.push([dalj(j, S.kovceg), 'kovceg', 'Otvori kovčeg', S.kovceg]);
  for (const g of S.kapije) if (!(g.dole > 0) && dalj(j, g) < 2.7) o.push([dalj(j, g), 'kapija', 'Spusti kapiju', g]);
  for (const p of S.plen) if (PREDMETI[p.vrsta] && dalj(j, p) < 1.3) o.push([dalj(j, p) - 1, 'plen', 'Uzmi: ' + PREDMETI[p.vrsta].ime, p]);
  if (dalj(j, D.stepenice.izlaz) < 2.4) o.push([dalj(j, D.stepenice.izlaz), 'dole', 'Kreni na nivo ' + (S.dubina + 1), D.stepenice.izlaz]);
  if (S.dubina > 1 && dalj(j, D.stepenice.ulaz) < 1.9) o.push([dalj(j, D.stepenice.ulaz), 'gore', 'Vrati se na nivo ' + (S.dubina - 1), D.stepenice.ulaz]);
  if (D.okno && dalj(j, D.okno) < 1.5) o.push([dalj(j, D.okno), 'okno', 'Prečica na sledeći nivo (−6 života)', { x: D.okno.sx, z: D.okno.sz }]);
  o.sort((a, b) => a[0] - b[0]); return o[0] ? { sta: o[0][1], tekst: o[0][2], na: o[0][3] } : null;
}
function radi(S) {
  const b = blizuRadnje(S), j = S.junak, c = S.cuvaj; if (!b) return;
  if (b.sta === 'kovceg') { const k = S.kovceg; k.otvoren = true; Object.assign(c, isplati(c, S.nivo.kljuc, 'kovceg', 0)); javi(S, 'kovceg', { x: k.x, z: k.z }); S.odlozeno.push({ t: 26, f: () => { for (let i = 0; i < 3; i++) ispusti(S, 'zlato', k.x, k.z, 6 + S.rng.ceo(9) + S.dubina * 2); ispusti(S, 'zdravlje', k.x, k.z, 1); ispusti(S, 'mana', k.x, k.z, 1); ispusti(S, izaberiPlen(S), k.x, k.z, 1); ispusti(S, izaberiPlen(S), k.x, k.z, 1); } }); }
  if (b.sta === 'kapija') { b.na.dole = 4 * HZ; javi(S, 'kapija', { id: b.na.id, x: b.na.x, z: b.na.z }); }
  if (b.sta === 'plen') pokupi(S, b.na);
  if (b.sta === 'dole') S.prelaz = { dubina: S.dubina + 1, odakle: 'ulaz' }; if (b.sta === 'gore') S.prelaz = { dubina: S.dubina - 1, odakle: 'izlaz' };
  if (b.sta === 'okno') { j.hp = Math.max(1, j.hp - 6); javi(S, 'pada', { x: b.na.x, z: b.na.z }); S.prelaz = { dubina: S.dubina + 1, odakle: 'ulaz', okno: true }; }
}
function pokupi(S, p) { const c = S.cuvaj; if (p.vrsta === 'zlato') { c.zlato += p.n; javi(S, 'zlato', { n: p.n, x: p.x, z: p.z }); } else if (p.vrsta === 'zdravlje' || p.vrsta === 'mana') { c[p.vrsta] += p.n; javi(S, 'uzeto', { sta: p.vrsta, x: p.x, z: p.z }); } else { if (c.torba.length >= 30) { javi(S, 'punaTorba'); return; } c.torba.push(p.vrsta); javi(S, 'uzeto', { sta: p.vrsta, x: p.x, z: p.z }); } p.uzet = true; }
export function koristi(S, i) { // klik u inventaru: nosi ili pojedi
  const c = S.cuvaj, id = c.torba[i], q = PREDMETI[id]; if (!q) return null; if (q.mesto === 'jelo') { const j = S.junak; if (j.hp >= j.maxHp) return 'Život ti je već pun.'; j.hp = Math.min(j.maxHp, j.hp + q.leci); c.torba.splice(i, 1); javi(S, 'lek', { n: q.leci, x: j.x, z: j.z }); return null; }
  if (q.mesto === 'trofej') return 'Trofej. Nosi se sa ponosom, ne na sebi.'; if (q.klasa && q.klasa !== c.klasa) return 'Ovo nosi samo ' + KLASE[q.klasa].ime.toLowerCase() + '.'; if (c.oprema[q.mesto] === id) { if (q.mesto === 'oruzje') return 'Ne ostaješ bez oružja.'; delete c.oprema[q.mesto]; } else c.oprema[q.mesto] = id; osvezi(S); javi(S, 'oprema'); return null;
}

// ————— protivnici —————
function misli(S, e) {
  const j = S.junak, V = e.V; if (e.mrtav) { e.mrtav++; return; }
  for (const k of ['bol', 'kaz', 'umor']) if (e[k] > 0) e[k]--; if (e.osamucen > 0 && !e.potez) e.osamucen--;
  if (Math.abs(e.gx) + Math.abs(e.gz) > .05) { pomeri(S, e, e.gx * DT, e.gz * DT); e.gx *= .86; e.gz *= .86; }
  if (e.led > 0) { e.led--; if (!V.gazda || e.led % 2) { e.hod *= .7; return; } } // gazde led samo usporava
  const d = dalj(e, j), vid = j.ziv && !(j.dim > 0 && d > 1.4) && d < 16;
  if (e.stanje === 'spava') { if (vid && d < (V.gazda ? 7.5 : 8.5) && vidi(S, e, j)) { probudi(S, e); javi(S, 'primetio', { id: e.id, x: e.x, z: e.z }); } return; }
  if (!e.f2 && V.faza2 && e.hp <= e.maxHp / 2) { e.f2 = true; javi(S, 'faza', { id: e.id, x: e.x, z: e.z }); e.cekaj = 30; }
  if (e.potez) {
    const p = e.potez, pre = p.dogadjaji.length; otkucaj(p, { napadac: e, meta: { id: 'junak', x: j.x, z: j.z, r: j.r, visina: 1.8, ugao: j.ugao, blok: j.blok, neranjiv: j.neranjiv > 0, ziv: j.ziv }, domasaj: (a, x, z, dm) => zraka(S, a, x, z, dm) });
    okreni(e, p.ugao, p.t < p.sat.brava ? 7 : 12); const N = p.d.nalet, s = p.t / HZ; if (N && s >= N.od && s < N.do) pomeri(S, e, Math.sin(p.ugao) * N.put / (N.do - N.od) * DT, Math.cos(p.ugao) * N.put / (N.do - N.od) * DT);
    for (const x of p.dogadjaji.slice(pre)) obradi(S, e, p, x); if (e.potez && (p.stanje === 'spreman' || p.stanje === 'prekinut')) { e.potez = null; e.kaz = Math.min(e.kaz, 1); e.cekaj = V.gazda ? (e.f2 ? 10 : 20) + S.rng.ceo(18) : 16 + S.rng.ceo(34); } e.hod *= .8; return;
  }
  if (e.osamucen > 0) { e.hod *= .7; return; } if (e.cekaj > 0) e.cekaj--; if (!vid && !(V.gazda && j.ziv)) { e.hod *= .8; if (!j.ziv) return; }
  const L = [...(e.f2 ? V.faza2 : V.potezi), ...(V.uvek || [])], lini = vidi(S, e, j);
  if (e.cekaj <= 0 && vid && lini) {
    const iza = Math.cos(razlika(e.ugao, ugaoKa(e, j))), o = L.filter((p, i) => { const q = POTEZI[p]; if (q.iza !== undefined) return iza < q.iza && d < q.daleko; if (d < q.blizu || d > q.daleko + (V.r - .4)) return false; if (q.prizovi && (S.neprijatelji.filter(x => !x.mrtav && x.vrsta === q.prizovi.vrsta).length >= q.prizovi.najvise || e.umor > 0)) return false; return true; });
    if (o.length) { let p = o.find(p => POTEZI[p].iza !== undefined) || o[S.rng.ceo(o.length)]; if (o.length > 1 && p === e.zadnji && POTEZI[p].iza === undefined) p = o[(o.indexOf(p) + 1) % o.length]; e.zadnji = p; if (POTEZI[p].prizovi) e.umor = 11 * HZ; e.potez = napadni(p, { id: 'junak', x: j.x, z: j.z }, e.ugao); javi(S, 'zamah', { id: e.id, potez: p, x: e.x, z: e.z }); return; }
  }
  // kretanje: pravo kad je čisto, inače niz polje daljina
  let v = V.brzina * (e.led > 0 ? .5 : 1), c = null; const drzi = V.drzi || (V.gazda ? e.r + 1.4 : e.r + .85);
  if (V.drzi && lini && d < V.drzi - 1.5) { const a = ugaoKa(j, e); c = { x: e.x + Math.sin(a), z: e.z + Math.cos(a) }; v *= .7; } else if (d > drzi || !lini) c = lini && pravo(S, e, j, Math.min(e.r, .45)) ? j : nizPolje(S, S.polje, e.x, e.z);
  if (c && d < 24) { const a = ugaoKa(e, c), ox = e.x, oz = e.z; let bx = 0, bz = 0; for (const o of S.neprijatelji) if (o !== e && !o.mrtav) { const q = dalj(o, e), m = o.r + e.r + .25; if (q < m && q > .01) { bx += (e.x - o.x) / q * (m - q) * 3; bz += (e.z - o.z) / q * (m - q) * 3; } } pomeri(S, e, (Math.sin(a) * v + bx) * DT, (Math.cos(a) * v + bz) * DT); const pr = Math.hypot(e.x - ox, e.z - oz) / DT; e.hod += (pr - e.hod) * .2; e.faza += pr * DT / (2.1 * (V.razmera || 1)); okreni(e, lini && d < 6 ? ugaoKa(e, j) : a, 6); }
  else { e.hod *= .8; okreni(e, ugaoKa(e, j), V.gazda ? 3.2 : 5); }
}
function obradi(S, e, p, x) {
  const V = e.V, base = { id: e.id, potez: p.ime, x: e.x, z: e.z, ugao: p.ugao };
  if (['brava', 'pusti', 'dodir', 'promasaj', 'zaklon'].includes(x.vrsta)) javi(S, x.vrsta, { ...base, udar: x.udar, domet: x.domet, tip: x.u?.vrsta, oblik: x.u?.oblik, cilj: x.cilj, r: x.u?.domet });
  if (x.vrsta === 'dodir' && x.u.zona && vidiTacku(S, e, x.cilj)) { S.zone.push({ id: ++S.brojac, vrsta: 'mreza', x: x.cilj.x, z: x.cilj.z, r: x.u.zona.r, t: 0, traje: Math.round(x.u.zona.traje * HZ) }); }
  if (['promasaj', 'zaklon'].includes(x.vrsta) && x.udar === p.d.udari.length - 1) e.kaz = p.sat.spreman - p.t; // promašaj = siguran prozor za kaznu
  if (['pogodak', 'blok', 'izmaknuto'].includes(x.vrsta)) presudi(S, { od: e, ka: S.junak, ishod: x.vrsta, steta: Math.round(x.steta * e.k), osnova: x.u.steta, tip: x.u.vrsta, br: x.br, vuce: x.vuce, gura: x.gura, ugao: ugaoKa(e, S.junak) });
  if (x.vrsta === 'prizovi') { for (let i = 0; i < x.broj; i++) { const a = i / x.broj * 6.28 + S.rng.r(), q = stvori(S, 'pauk', e.x, e.z); pomeri(S, q, Math.sin(a) * 2, Math.cos(a) * 2); q.stanje = 'budan'; q.hp = q.maxHp = 4; q.gx = Math.sin(a) * 3; q.gz = Math.cos(a) * 3; } javi(S, 'leglo', base); }
  if (x.vrsta === 'hitac') { const u = x.u, bok = { D: -1.0, C: 0, L: 1.0 }[u.usta] ?? 0, nap = u.usta ? 1.5 : .6, X = e.x + Math.sin(p.ugao) * nap + Math.cos(p.ugao) * bok, Z = e.z + Math.cos(p.ugao) * nap - Math.sin(p.ugao) * bok; const a = Math.atan2(x.cilj.x - X, x.cilj.z - Z) + (u.skreni || 0);
    // zaklon se proverava kad baš TA usta ispale, ne na početku najave
    javi(S, 'hitacGazde', { ...base, usta: u.usta, tip: u.vrsta, zaklonjen: !vidi(S, { x: X, z: Z }, x.cilj) }); hitac(S, { x: X, z: Z, ugao: a, brzina: u.brzina, steta: Math.round(u.steta * e.k), osnova: u.steta, tip: u.vrsta, vrsta: u.vrsta, r: u.r, y: u.usta ? 1.4 : 1.2, traje: Math.round(16 / u.brzina * HZ), od: e, br: `${p.br}.${x.udar}`, ystart: u.usta ? 2.4 : 1.2 }); }
}
const vidiTacku = (S, a, b) => vidi(S, a, b);

function hiciZone(S) {
  const j = S.junak;
  for (const h of S.hici) {
    h.t++; const v = h.brzina * DT, k = Math.max(1, Math.ceil(v / .25)); let kraj = h.t >= h.traje, zid = false;
    for (let i = 0; i < k && !h.gotov && !zid; i++) {
      const sl = zraka(S, h.ugao, h.x, h.z, v / k); h.x += Math.sin(h.ugao) * Math.min(sl, v / k); h.z += Math.cos(h.ugao) * Math.min(sl, v / k); if (sl < v / k - 1e-6) { zid = true; break; }
      if (h.nas) { for (const e of S.neprijatelji) { if (e.mrtav || h.pogodio.has(e.id) || Math.hypot(e.x - h.x, e.z - h.z) > e.r + h.r) continue; h.pogodio.add(e.id); if (h.prasak) { kraj = true; break; } presudi(S, { od: j, ka: e, steta: h.steta, tip: h.tip, ugao: h.ugao, gura: 1.5 }); if (!h.kroz) { h.gotov = true; break; } } if (kraj && h.prasak) break; }
      else if (j.ziv && Math.hypot(j.x - h.x, j.z - h.z) < j.r + h.r) { const blok = j.blok && Math.cos(h.ugao + Math.PI - j.ugao) > .1, ishod = j.neranjiv > 0 ? 'izmaknuto' : blok ? 'blok' : 'pogodak'; if (ishod !== 'izmaknuto') { presudi(S, { od: h.od, ka: j, ishod, steta: h.steta, osnova: h.osnova, tip: h.tip, ugao: h.ugao, gura: 2, br: h.br + 'h' }); if (h.tip === 'led' && ishod === 'pogodak') j.spor = Math.max(j.spor, 80); h.gotov = true; } }
    }
    if (h.prasak && (zid || kraj)) { h.gotov = true; javi(S, 'prasak', { x: h.x, z: h.z, r: h.prasak, tip: h.tip }); for (const e of meta(S, h.x, h.z, h.prasak)) if (vidi(S, { x: h.x - Math.sin(h.ugao) * .3, z: h.z - Math.cos(h.ugao) * .3 }, e)) presudi(S, { od: j, ka: e, steta: h.steta, tip: h.tip, ugao: Math.atan2(e.x - h.x, e.z - h.z), gura: 5 }); }
    else if (zid || h.gotov || kraj) { h.gotov = true; javi(S, 'hitacKraj', { x: h.x, z: h.z, tip: h.tip, v: h.vrsta, zid, y: h.y }); }
  }
  S.hici = S.hici.filter(h => !h.gotov);
  for (const z of S.zone) { z.t++; if (z.vrsta === 'mreza' && Math.hypot(j.x - z.x, j.z - z.z) < z.r && !j.kot) j.spor = Math.max(j.spor, 4); } S.zone = S.zone.filter(z => z.t < z.traje);
  for (const a of S.saveznici) { a.t++; const d = dalj(a, j); if (d > 2) { const u = ugaoKa(a, j); pomeri(S, a, Math.sin(u) * Math.min(5, d * 1.6) * DT, Math.cos(u) * Math.min(5, d * 1.6) * DT); if (d > 14) { a.x = j.x; a.z = j.z; } a.hod = 1; } else a.hod = 0; const m = S.neprijatelji.filter(e => !e.mrtav && e.stanje !== 'spava' && dalj(e, a) < 8 && vidi(S, a, e)).sort((p, q) => dalj(p, a) - dalj(q, a))[0]; if (m) okreni(a, ugaoKa(a, m), 8); else okreni(a, j.ugao, 4); if (--a.puca <= 0 && m) { a.puca = 66; hitac(S, { x: a.x, z: a.z, ugao: ugaoKa(a, m), brzina: 10, steta: 3 + S.cuvaj.nivo * .5, tip: 'duh', vrsta: 'duh', nas: true, r: .3, traje: 60 }); javi(S, 'vilaPuca', { x: a.x, z: a.z }); } if (--a.leci <= 0) { a.leci = 150; if (j.hp < j.maxHp && j.ziv) { j.hp = Math.min(j.maxHp, j.hp + 1); javi(S, 'lek', { n: 1, x: j.x, z: j.z, tih: true }); } } } S.saveznici = S.saveznici.filter(a => a.t < a.traje);
  for (const p of S.plen) { p.t++; if (p.t > 26 && !PREDMETI[p.vrsta] && j.ziv && dalj(p, j) < 1.1) pokupi(S, p); } S.plen = S.plen.filter(p => !p.uzet);
}
export function takt(S, U = {}) {
  S.takt++; S.sat = (S.sat + DT / 60) % 24; S.cuvaj.sat = S.sat;
  if (S.zastoj > 0) { S.zastoj--; for (const p of U.pritisci || []) (S.cekaU ??= []).push(p); return S; } // zastoj zamrzne obe strane, pa taktovi poteza ostaju isti
  if (S.cekaU) { U = { ...U, pritisci: [...S.cekaU, ...(U.pritisci || [])] }; S.cekaU = null; }
  const j = S.junak, pk = Math.floor(j.x) + Math.floor(j.z) * S.nivo.w; koraciJunak(S, U); if (!S.polje || pk !== S.poljeK || S.takt % 30 === 0) { S.polje = poljeDaljina(S, j.x, j.z); S.poljeK = pk; }
  for (const e of S.neprijatelji) misli(S, e); for (const e of S.neprijatelji) if (!e.mrtav && j.ziv && !j.kot) { const d = dalj(e, j), m = e.r + j.r - .06; if (d < m && d > .01) { const a = ugaoKa(e, j), g = m - d, k = e.V.cvrst ? 1 : .5; pomeri(S, j, Math.sin(a) * g * k, Math.cos(a) * g * k); if (k < 1) pomeri(S, e, -Math.sin(a) * g * .5, -Math.cos(a) * g * .5); } }
  S.neprijatelji = S.neprijatelji.filter(e => e.mrtav < 60 * 14); hiciZone(S); for (const g of S.kapije) if (g.dole > 0 && --g.dole === 0) javi(S, 'kapijaGore', { x: g.x, z: g.z, id: g.id });
  for (const o of S.odlozeno) if (--o.t <= 0) o.f(); S.odlozeno = S.odlozeno.filter(o => o.t > 0); if (S.kovceg.otvoren && S.kovceg.t < 60) S.kovceg.t++;
  if (S.takt % 12 === 0) { const n = S.nivo, X = Math.floor(j.x), Z = Math.floor(j.z); for (let z = -9; z <= 9; z++) for (let x = -9; x <= 9; x++) if (x * x + z * z < 85 && X + x >= 0 && X + x < n.w && Z + z >= 0 && Z + z < n.h) S.otkriveno[X + x + (Z + z) * n.w] = 1; }
  return S;
}
export function ozivi(S) { const j = S.junak; Object.assign(j, { ziv: true, hp: j.maxHp, mana: j.maxMana, izdrz: j.maxIzdrz, radnja: null, kot: null, vuca: null, spor: 0 }); S.cuvaj.zlato = Math.floor(S.cuvaj.zlato * .8); udjiNaSprat(S, S.dubina, 'ulaz', S.tip); }
export { POLJE, VESTINE, KLASE, PREDMETI, STVORENJA };
