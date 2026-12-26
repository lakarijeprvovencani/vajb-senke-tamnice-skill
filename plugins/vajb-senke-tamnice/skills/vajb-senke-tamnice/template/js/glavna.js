// Petlja igre: ulaz → 60 taktova u sekundi → slika. Presude donosi simulacija, ovde se samo čitaju stanje i događaji.
import * as THREE from 'three';
import { novaIgra, novoCuvanje, takt, udjiNaSprat, blizuRadnje, koristi, ozivi, razlika, tipSprata } from './jezgro/simulacija.js';
import { VESTINE, KLASE, STVORENJA, PREDMETI } from './jezgro/podaci.js';
import { POTEZI, HZ } from './jezgro/borba.js';
import { vidi } from './jezgro/fizika.js';
import { TIPOVI, IMENA } from './jezgro/nivo.js';
import { napraviSliku } from './prikaz/slika.js';
import { napraviSvet } from './prikaz/svet.js';
import { U } from './prikaz/materijal.js';
import { ucitajModel, napraviLika } from './prikaz/lik.js';
import { napraviAnim } from './prikaz/animacije.js';
import { napraviEfekte, BOJE } from './prikaz/efekti.js';
import { napraviHud } from './hud.js';
import * as Zv from './zvuk.js';

const Q = new URLSearchParams(location.search), DT = 1 / HZ, KLJUC = 'senke-tamnice', $ = id => document.getElementById(id);
const pamti = { uzmi() { try { const c = JSON.parse(localStorage.getItem(KLJUC)); return c?.verzija === 1 && KLASE[c.klasa] ? c : null; } catch { return null; } }, snimi(c) { try { localStorage.setItem(KLJUC, JSON.stringify(c)); } catch { /* privatni režim */ } }, op(k, v) { try { if (v === undefined) return localStorage.getItem(KLJUC + '-' + k); localStorage.setItem(KLJUC + '-' + k, v); } catch { return null; } } };
const dodir = matchMedia('(pointer:coarse)').matches, slabo = dodir || (navigator.hardwareConcurrency || 8) <= 4;
let kv = +(Q.get('kv') ?? pamti.op('kv') ?? (slabo ? 0 : 2)), autoKv = !Q.has('kv') && pamti.op('kv') === null, zvuk = +(pamti.op('zvuk') ?? .7);
const sl = napraviSliku($('platno')), hud = napraviHud($('hud'), radnja); Zv.jacina(zvuk); const mera = () => document.documentElement.style.setProperty('--k', innerWidth < 760 ? Math.max(.5, Math.min(.9, innerWidth / 650)) : Math.max(.62, Math.min(1.6, innerWidth / 1280, innerHeight / 720))); mera(); addEventListener('resize', mera); if (kv !== 2) sl.postavi(kv);
hud.ucitava(.08, 'Palimo baklje…'); const fx = await napraviEfekte(sl);
let S, sv, junak, izbor = 'carobnica', stanje = 'meni', likovi = new Map(), ostaci = [], bafT = 0, vreme = 5, pauza = false, korakPo = 0, zauzeto = false, tama = 1, tamaC = 0, bol = 0, uredjivac = null;
const maska = new THREE.MeshBasicMaterial({ colorWrite: false }), V1 = new THREE.Vector3(), V2 = new THREE.Vector3(), V3 = new THREE.Vector3();

// ————— likovi —————
async function dajLika(ime, V = {}) {
  const duh = !!V.duh || ime === 'vila', l = napraviLika(await ucitajModel(ime), { duh }), a = napraviAnim(l); l.razmera = V.razmera || (ime === 'vila' ? .82 : 1); l.koren.scale.setScalar(l.razmera); l.mreza.layers.enable(1);
  if (duh) { const m = new THREE.SkinnedMesh(l.mreza.geometry, maska); m.bind(l.mreza.skeleton, l.mreza.bindMatrix); m.frustumCulled = false; m.renderOrder = 7; l.mreza.renderOrder = 8; l.koren.add(m); }
  sl.s.add(l.koren); return Object.assign(l, { a, dt: 0, blesak: 0, pre: null, duh });
}
const cekaLik = new Set();
function likZa(e, ime, V) { const l = likovi.get(e.id); if (l) return l; if (!cekaLik.has(e.id)) { cekaLik.add(e.id); const G = S; dajLika(ime, V).then(l => { cekaLik.delete(e.id); if (G !== S || likovi.has(e.id) || !G.nivo) return l.otpusti(); likovi.set(e.id, l); }); } return null; }
const ocistiLikove = () => { for (const l of likovi.values()) l.otpusti(); likovi.clear(); };

// ————— sprat —————
async function digniSvet(prvi) {
  ocistiLikove(); fx.ocisti(); sv?.otpusti(); hud.ucitava(prvi ? .35 : .3, IMENA[S.tip]); await new Promise(r => setTimeout(r, 30));
  sv = await napraviSvet(S, { kvalitet: kv }); sl.s.add(sv.g); sl.tema(S.tip); sl.dan(S.sat); hud.ucitava(.7, 'Čuvari zauzimaju mesta…');
  if (!junak || junak.ime !== S.junak.klasa) { junak?.otpusti(); junak = await dajLika(S.junak.klasa); } junak.koren.visible = true;
  await Promise.all(S.neprijatelji.map(async e => { const l = await dajLika(e.vrsta, e.V); likovi.set(e.id, l); }));
  for (const v of ['pauk', 'vila']) ucitajModel(v); // prizvani se stvaraju usred borbe
  sl.kadar(S.junak.x, S.junak.z, 1); nacrtaj(0, 0); hud.ucitava(.9, ''); try { await sl.r.compileAsync(sl.s, sl.kam); } catch { /* nije obavezno */ } nacrtaj(0, 0); hud.ucitava(1); Zv.ambijent(S.tip);
}
async function kreni(cuvaj, o = {}) { zauzeto = true; hud.ucitava(.2, 'Krećemo u avanturu…'); await new Promise(r => setTimeout(r, 40)); S = novaIgra(cuvaj, { ...o, prijavi: g => console.warn('Odbačeno seme', g.seme, g.greske) }); window.SENKE.S = S; S.dogadjaji.length = 0; ulaz.meta = null; ulaz.idi = null; hud.traka(cuvaj.klasa); await digniSvet(true); stanje = 'igra'; hud.zatvoriPocetak(); document.body.classList.add('igra'); natpisSprata(); pamti.snimi(S.cuvaj); zauzeto = false; proslo = performance.now(); }
function natpisSprata() { hud.veliki('NIVO ' + S.dubina, IMENA[S.tip], 3.2); Zv.svira('natpis'); }
async function prelaz(p) { zauzeto = true; if (p.okno) Zv.svira('krik'); tamaC = 1; await new Promise(r => setTimeout(r, 480)); udjiNaSprat(S, p.dubina, p.odakle); S.prelaz = null; S.dogadjaji.length = 0; ulaz.meta = ulaz.idi = null; await digniSvet(false); tamaC = 0; natpisSprata(); pamti.snimi(S.cuvaj); zauzeto = false; proslo = performance.now(); }

// ————— ulaz —————
const ulaz = { t: new Set(), p: [], x: innerWidth / 2, y: innerHeight / 2, levi: false, desni: false, meta: null, idi: null, blokDo: 0, lebdi: null, misA: false };
const naTlu = (y = 0) => sl.naTlu(ulaz.x, ulaz.y, y, V3);
function podKursorom() { let b = null, m = 1; for (const e of S.neprijatelji) { if (e.mrtav || Math.hypot(e.x - S.junak.x, e.z - S.junak.z) > 14) continue; const a = sl.naEkran(e.x, 0, e.z), c = sl.naEkran(e.x, e.visina, e.z), h = Math.max(24, a[1] - c[1]), w = h * (e.vrsta === 'ala' || e.vrsta === 'pauk' ? .75 : .34) + (dodir ? 18 : 6), dx = Math.abs(ulaz.x - (a[0] + c[0]) / 2) / w, dy = Math.abs(ulaz.y - (a[1] + c[1]) / 2) / (h * .6), d = Math.max(dx, dy); if (d < m) { m = d; b = e; } } return b; }
const najblizi = (R = 9) => S.neprijatelji.filter(e => !e.mrtav && e.stanje !== 'spava' && Math.hypot(e.x - S.junak.x, e.z - S.junak.z) < R && vidi(S, S.junak, e)).sort((a, b) => Math.hypot(a.x - S.junak.x, a.z - S.junak.z) - Math.hypot(b.x - S.junak.x, b.z - S.junak.z))[0];
const nisan = kursor => { if (kursor) { const e = ulaz.lebdi; if (e && !e.mrtav) return { x: e.x, z: e.z }; const p = naTlu(.6); return { x: p.x, z: p.z }; } const e = (ulaz.meta && !ulaz.meta.mrtav && ulaz.meta) || najblizi(); return e ? { x: e.x, z: e.z } : { x: S.junak.x + Math.sin(S.junak.ugao) * 4, z: S.junak.z + Math.cos(S.junak.ugao) * 4 }; };
$('platno').addEventListener('pointerdown', e => { Zv.pokreni(); if (stanje !== 'igra' || pauza) return; ulaz.x = e.clientX; ulaz.y = e.clientY; ulaz.misA = e.pointerType === 'mouse'; try { $('platno').setPointerCapture(e.pointerId); } catch { /* sintetički događaj */ } ulaz.lebdi = podKursorom(); if (e.button === 2) { ulaz.desni = true; return; } ulaz.levi = true; if (e.shiftKey) { ulaz.p.push('napad'); return; } ulaz.meta = ulaz.lebdi; if (!ulaz.meta) { const p = naTlu(); ulaz.idi = { x: p.x, z: p.z }; ulaz.radi = tackaRadnje(p); fx.krug(4, p.x, p.z, .42, .35, [1.6, 1.1, .4]); } });
$('platno').addEventListener('pointermove', e => { ulaz.x = e.clientX; ulaz.y = e.clientY; ulaz.misA = e.pointerType === 'mouse'; }); for (const n of ['pointerup', 'pointercancel']) addEventListener(n, e => { if (e.button === 2) ulaz.desni = false; else ulaz.levi = false; }); $('platno').addEventListener('contextmenu', e => e.preventDefault());
addEventListener('blur', () => { ulaz.t.clear(); ulaz.levi = ulaz.desni = false; });
const tackaRadnje = p => { const D = S.dekor.stepenice; for (const [k, o, r] of [['kovceg', S.kovceg, 1.2], ['dole', D.izlaz, 1.8], ...S.kapije.map(g => ['kapija', g, 1.1])]) if (Math.hypot(o.x - p.x, o.z - p.z) < r && !(k === 'kovceg' && o.otvoren)) return k; return null; };
const TAST = { KeyF: 'napad', KeyG: 'fenjer', KeyE: 'radi', KeyR: 'zdravlje', KeyT: 'mana', Space: 'kotrljaj', Digit1: 'v0', Digit2: 'v1', Digit3: 'v2', Digit4: 'v3' };
addEventListener('keydown', e => { if (e.target.matches?.('input,select')) return; if (e.code === 'F2') { e.preventDefault(); otvoriUredjivac(); return; } if (e.code === 'F3') { e.preventDefault(); fx.sakrij(!fx.skriveno); hud.obavesti(fx.skriveno ? 'Efekti sakriveni' : 'Efekti vidljivi'); return; } if (e.code === 'F4') { e.preventDefault(); if (e.shiftKey) { pauza = false; korakPo = 0; } else { pauza = true; korakPo++; } return; }
  if (stanje !== 'igra') return; if (e.code === 'Escape') { if (!hud.H.panel.hidden) return hud.zatvoriPanel(); return meni(); } if (!hud.H.meni.hidden) return; if (['Tab', 'Space', 'ShiftLeft'].includes(e.code) || e.code.startsWith('Arrow')) e.preventDefault(); if (e.repeat && e.code !== 'KeyF') return; Zv.pokreni(); if (e.code === 'KeyI' || e.code === 'Tab') return radnja('torba'); if (e.code === 'KeyC') return radnja('torba', { k: 'lik' }); if (e.code === 'KeyM') return hud.H.mapa.classList.toggle('velika'); const p = TAST[e.code]; if (p) ulaz.p.push(p); ulaz.t.add(e.code); }); addEventListener('keyup', e => ulaz.t.delete(e.code));
let otvoren = null;
function meni(mrtav) { if (hud.H.meni.hidden || mrtav) { pauza = true; hud.meni({ kv, zvuk, mrtav }); otvoren = { mrtav }; } else if (!otvoren?.mrtav) { hud.zatvoriMeni(); pauza = false; proslo = performance.now(); } }
let izabran = null;
function radnja(a, d = {}) {
  Zv.pokreni(); if (a !== 'zvuk') Zv.svira('klik');
  if (a === 'klasa') { izbor = d.k; hud.pocetak(pamti.uzmi(), izbor); } else if (a === 'nova') { if (!zauzeto) kreni(novoCuvanje(izbor, +(Q.get('s') || 1 + Math.floor(Math.random() * 9000)))); } else if (a === 'nastavi') { const c = pamti.uzmi(); if (c && !zauzeto) kreni(c); }
  else if (a === 'zvuk') { zvuk = d.v; Zv.jacina(zvuk); pamti.op('zvuk', zvuk); } else if (a === 'kvalitet') { kv = +d.i; autoKv = false; pamti.op('kv', kv); sl.skala = 1; sl.postavi(kv); hud.meni({ kv, zvuk, mrtav: otvoren?.mrtav }); }
  else if (stanje !== 'igra') return; else if (a === 'meni') meni(); else if (a === 'zatvori') { hud.zatvoriPanel(); if (!hud.H.meni.hidden) meni(); } else if (a === 'torba') { if (!hud.H.panel.hidden && !d.k) return hud.zatvoriPanel(); izabran = null; hud.panel(S, d.k || 'torba'); } else if (a === 'kart') hud.panel(S, d.k); else if (a === 'izaberi') { izabran = +d.i; hud.panel(S, 'torba', izabran); }
  else if (a === 'koristi') { const g = koristi(S, +d.i); if (g) { hud.obavesti(g); Zv.svira('ne'); } hud.panel(S, 'torba', S.cuvaj.torba[+d.i] ? +d.i : null); pamti.snimi(S.cuvaj); } else if (a === 'plen') { const p = S.plen.find(p => p.id === +d.id); if (p) { ulaz.meta = null; ulaz.idi = { x: p.x, z: p.z }; ulaz.radi = 'plen'; } }
  else if (a === 'ozivi') { hud.zatvoriMeni(); otvoren = null; pauza = false; zauzeto = true; tamaC = 1; setTimeout(async () => { ozivi(S); S.dogadjaji.length = 0; bol = 0; await digniSvet(false); tamaC = 0; natpisSprata(); zauzeto = false; proslo = performance.now(); }, 500); } else if (a === 'napolje') { pamti.snimi(S.cuvaj); hud.zatvoriMeni(); otvoren = null; pauza = false; stanje = 'meni'; document.body.classList.remove('igra'); hud.pocetak(pamti.uzmi(), S.cuvaj.klasa); izbor = S.cuvaj.klasa; }
  else if (a === 'blok') ulaz.blokDo = S.takt + 70; else ulaz.p.push(a + '!');
}
function procitajUlaz() {
  const j = S.junak, T = ulaz.t, u = { pritisci: [], blok: T.has('ShiftLeft') || T.has('ShiftRight') || S.takt < ulaz.blokDo }, ek = (T.has('KeyD') || T.has('ArrowRight') ? 1 : 0) - (T.has('KeyA') || T.has('ArrowLeft') ? 1 : 0), ey = (T.has('KeyW') || T.has('ArrowUp') ? 1 : 0) - (T.has('KeyS') || T.has('ArrowDown') ? 1 : 0);
  if (ek || ey) { const L = Math.hypot(ek, ey) * Math.SQRT2; u.x = (ek - ey) / L; u.z = (-ek - ey) / L; ulaz.idi = ulaz.meta = null; ulaz.radi = null; }
  const kur = ulaz.misA; u.nisan = nisan(kur); for (const p of ulaz.p) if (p.endsWith('!')) { u.nisan = nisan(false); u.pritisci.push(p.slice(0, -1)); } else u.pritisci.push(p); ulaz.p.length = 0;
  if (ulaz.desni || T.has('KeyF')) { if (!j.radnja && S.takt % 6 === 0) u.pritisci.push('napad'); }
  const e = ulaz.meta; if (e) { if (e.mrtav) { ulaz.meta = null; ulaz.idi = null; } else { const d = Math.hypot(e.x - j.x, e.z - j.z), K = VESTINE[KLASE[j.klasa].napad], dom = K.domet ? K.domet + e.r * .6 - .35 : 7.2; if (d < dom && vidi(S, j, e)) { u.nisan = { x: e.x, z: e.z }; if (!j.radnja && !j.kot) u.pritisci.push('napad'); ulaz.idi = null; if (!ulaz.levi && dodir === false) ulaz.meta = ulaz.drzi === e.id ? e : e; } else u.idi = { x: e.x, z: e.z }; } }
  else if (ulaz.levi && !u.x && !u.z) { const p = naTlu(); if (Math.hypot(p.x - j.x, p.z - j.z) > .4) ulaz.idi = { x: p.x, z: p.z }; }
  if (ulaz.idi && !u.idi) { u.idi = ulaz.idi; const d = Math.hypot(ulaz.idi.x - j.x, ulaz.idi.z - j.z); if (ulaz.radi) { const b = blizuRadnje(S); if (b?.sta === ulaz.radi) { u.pritisci.push('radi'); ulaz.radi = null; ulaz.idi = null; } } if (d < .25) ulaz.idi = null; }
  return u;
}

// ————— događaji → efekti, zvuk, brojevi —————
const bz = t => BOJE[t] || BOJE.gvozdje, hex = b => { const m = Math.max(...b); return new THREE.Color(b[0] / m, b[1] / m, b[2] / m); };
const ZV_TIP = { munja: 'munja', vatra: 'vatra', led: 'led', duh: 'duh', svetlo: 'svetlo' }, GLAS = { zver: 'rika', zmaj: 'zmaj', jelen: 'jelen', pauk: 'pauk', duh: 'krik', kost: 'kost', gvozdje: 'rika' };
function dogadjaj(d) {
  const j = S.junak, e = d.id && S.neprijatelji.find(e => e.id === d.id), X = d.x, Z = d.z;
  switch (d.vrsta) {
    case 'steta': { const l = d.junak ? junak : likovi.get(d.ka), b = bz(d.tip), y = d.junak ? 1.1 : Math.min(1.5, d.y * .55), nz = { vx: Math.sin(d.ugao) * 2.2, vz: Math.cos(d.ugao) * 2.2 }; if (l) { l.blesak = 1; l.u.uBljesakB.value.setRGB(b[0] / 3, b[1] / 3, b[2] / 3); } hud.broj(X, d.y + .25, Z, d.junak ? '−' + d.n : d.n, d.junak ? 'mi' : d.slab ? 'slab' : d.jak ? 'jak' : '');
      const duh = l?.duh; fx.prsni(X, y, Z, b, d.jak ? 24 : 12, d.jak ? 5 : 3.4, nz); if (!duh && d.tip !== 'svetlo') { fx.prsni(X, y, Z, l?.ime === 'kostur' || l?.ime === 'strelac' ? [.9, .8, .6] : BOJE.krv, d.jak ? 26 : 12, 3.6, { ...nz, s: .9, g: 11, tr: 1.4 }); if (!['kostur', 'strelac'].includes(l?.ime)) fx.lokva(X + (Math.random() - .5), Z + (Math.random() - .5), d.jak ? 1.1 : .55); }
      sl.bljesak(X, y + .3, Z, hex(b), d.jak ? 60 : 26, .16, 6); sl.trzaj(d.junak ? .1 + d.n * .012 : d.jak ? .1 : .035); if (d.junak) { bol = Math.min(1, bol + .12 + d.n * .035); Zv.svira('bol'); } Zv.svira(d.jak ? 'jak' : ZV_TIP[d.tip] && d.tip !== 'munja' ? ZV_TIP[d.tip] : l?.ime === 'kostur' || l?.ime === 'strelac' ? 'kost' : 'meso'); break; }
    case 'blok': fx.prsni(X + Math.sin(d.ugao) * .6, 1.2, Z + Math.cos(d.ugao) * .6, BOJE.gvozdje, 30, 5); if (j.klasa === 'carobnica') fx.krug(1, X, Z, 1.6, .4, [1.2, 1, 3]); sl.bljesak(X, 1.4, Z, 0xffc890, 50, .15, 5); sl.trzaj(.07); hud.broj(X, 2, Z, 'BLOK', 'pr'); Zv.svira('stit'); break;
    case 'probijen': hud.broj(X, 2.2, Z, 'PROBIJEN BLOK', 'mi'); Zv.svira('zaklon'); sl.trzaj(.2); break;
    case 'izmaknuto': hud.broj(X, 2, Z, 'IZMAKNUTO', 'pr'); break;
    case 'smrt': { const l = likovi.get(d.id), duh = l?.duh; fx.prsni(X, .9, Z, duh ? BOJE.duh : d.tip ? bz(d.tip) : BOJE.krv, 40, 5); fx.oblak(X, .3, Z, 6, [.09, .085, .09], 1.3, 1.1, .4); if (!duh && !['kostur', 'strelac'].includes(d.ko)) for (let i = 0; i < (d.gazda ? 9 : 3); i++) fx.lokva(X + (Math.random() - .5) * 1.8, Z + (Math.random() - .5) * 1.8, 1 + Math.random()); Zv.svira(GLAS[STVORENJA[d.ko]?.zvuk] === 'kost' ? 'kost' : 'smrt'); if (d.gazda) { fx.krug(1, X, Z, 7, .9, [3, 2, .8]); sl.trzaj(.4); sl.priblizi(1); hud.veliki(STVORENJA[d.ko].rod === 'ž' ? 'POBEĐENA JE' : 'POBEĐEN JE', STVORENJA[d.ko].ime, 3.4); Zv.svira('pobeda'); } pamti.snimi(S.cuvaj); break; }
    case 'smrtJunaka': Zv.svira('smrt'); sl.trzaj(.3); ulaz.meta = ulaz.idi = null; setTimeout(() => { if (!S.junak.ziv) meni(true); }, 1700); break;
    case 'gazda': hud.veliki(STVORENJA[e.vrsta].ime, 'Gazda nivoa ' + S.dubina, 2.4); Zv.svira('gazda'); Zv.svira(GLAS[e.V.zvuk]); sl.trzaj(.16); sl.priblizi(1.12); break;
    case 'faza': fx.krug(1, X, Z, 5, .7, [3.2, .6, .3]); fx.prsni(X, 1.6, Z, [3, .5, .2], 50, 6); sl.trzaj(.24); hud.broj(X, e.visina + .6, Z, 'FAZA II', 'mi'); Zv.svira(GLAS[e.V.zvuk]); break;
    case 'primetio': if (!e.V.gazda) Zv.svira(e.V.zvuk === 'kost' ? 'kost' : GLAS[e.V.zvuk] || 'kost'); break;
    case 'zamah': { const P = POTEZI[d.potez]; if (d.potez.startsWith('lanac')) Zv.svira('lanacVrti'); else if (e.V.gazda || e.vrsta === 'trol') Zv.svira('tezakZamah'); for (const u of P.udari) if (u.oblik === 'krug') fx.krug(2, X, Z, u.domet, u.t, bz(u.vrsta).map(v => v * .5), { prati: e }); if (d.potez === 'leglo') fx.krug(0, X, Z, 2.4, 1.1, [.4, 1.6, .3]); if (d.potez === 'trojstvo' || d.potez === 'krik') Zv.svira(GLAS[e.V.zvuk]); break; }
    case 'brava': if (d.potez === 'mreza' && d.cilj) fx.krug(2, d.cilj.x, d.cilj.z, 1.92, 1.25 - .36, [1.1, 1.1, 1.3]); break;
    case 'pusti': Zv.svira(d.potez.startsWith('lanac') ? 'lanacBaci' : d.potez === 'mreza' ? 'mreza' : 'tezakZamah'); if (d.potez === 'zalet' || d.potez === 'nasrtaj') fx.oblak(X, .1, Z, 10, [.12, .11, .1], 1.2, .9, .5); break;
    case 'dodir': case 'promasaj': case 'zaklon': { const t = d.tip, u = d.oblik, r = d.domet || 2, tx = X + Math.sin(d.ugao) * r, tz = Z + Math.cos(d.ugao) * r; if (u === 'krug') { fx.krug(1, X, Z, (d.r || r) * 1.1, .55, bz(t)); fx.oblak(X, .1, Z, 14, t === 'voda' ? [.05, .12, .14] : [.13, .12, .11], 1.5, .9, .5, 2.4); sl.trzaj(.2); Zv.svira(t === 'voda' ? 'led' : t === 'duh' ? 'krik' : 'potres'); } else if (u === 'luk' && e && (e.V.gazda || e.vrsta === 'trol')) { fx.prsni(tx, .15, tz, BOJE.gvozdje, 22, 4); fx.oblak(tx, .1, tz, 7, [.13, .12, .11], 1.1, .8, .5); sl.trzaj(.12); Zv.svira('gvozdje'); } if (d.potez === 'mreza') { Zv.svira('mreza'); }
      if (d.vrsta === 'zaklon') { fx.prsni(tx, 1.05, tz, BOJE.gvozdje, 46, 6); sl.bljesak(tx, 1.2, tz, 0xffb070, 80, .2, 7); sl.trzaj(.14); hud.broj(tx, 1.8, tz, 'ZAKLON', 'pr'); Zv.svira('zaklon'); } else if (d.vrsta === 'promasaj' && d.potez.startsWith('lanac')) Zv.svira('struze'); break; }
    case 'hitacGazde': sl.bljesak(X, 2, Z, hex(bz(d.tip)), 60, .2, 8); Zv.svira(ZV_TIP[d.tip] || 'zamah'); break;
    case 'hitacKraj': fx.prsni(X, d.y, Z, bz(d.tip), d.v === 'noz' ? 5 : 14, 3); if (d.zid && (d.v === 'noz' || d.v === 'handzar')) Zv.svira('noz'); else if (ZV_TIP[d.tip] && d.zid) Zv.svira('iskra'); break;
    case 'prasak': fx.krug(1, X, Z, d.r * 1.25, .5, bz(d.tip)); fx.prsni(X, .8, Z, BOJE.vatra, 70, 7, { s: 1.4, tr: 1.3 }); fx.oblak(X, .4, Z, 12, [.05, .04, .04], 1.7, 1.2, .6, 1.8); for (let i = 0; i < 9; i++) fx.sjaj.baci(X + (Math.random() - .5) * 1.4, .4 + Math.random(), Z + (Math.random() - .5) * 1.4, 0, 1.4, 0, .35, 1.7, [2.2, .7, .12], { s2: .3 }); sl.bljesak(X, 1.2, Z, 0xff8a3a, 160, .4, 11); sl.trzaj(.18); Zv.svira('prasak'); break;
    case 'munja': junak.tacka('vrh', V1); d.krak.forEach(([a, b], i) => fx.munja(i ? { ...a } : { x: V1.x, y: V1.y, z: V1.z }, b)); { const b = d.krak.at(-1)[1]; fx.krug(0, S.junak.x, S.junak.z, 1.7, .7, [1, .7, 2.6], { prati: S.junak }); sl.bljesak(b.x, 1.6, b.z, 0xb090ff, 170, .32, 12); sl.bljesak(V1.x, V1.y, V1.z, 0xb090ff, 90, .3, 9); } sl.trzaj(.1); Zv.svira('munja'); break;
    case 'radnja': { const n = d.ime; if (['munja', 'kugla', 'led', 'duh'].includes(n)) fx.krug(0, X, Z, n === 'led' ? 2 : 1.5, .7, bz(VESTINE[n].tip || 'duh').map(v => v * .7), { prati: S.junak }); if (['rez', 'mac'].includes(n)) Zv.svira('zamah'); if (['luk', 'potres', 'juris'].includes(n)) Zv.svira('tezakZamah'); break; }
    case 'udar': { const n = d.ime, a = d.ugao; if (n === 'iskra') { Zv.svira('iskra'); junak.tacka('vrh', V1); sl.bljesak(V1.x, V1.y, V1.z, 0xb090ff, 40, .14, 6); } if (n === 'fenjer') { fx.krug(1, X, Z, 4.8, .6, BOJE.svetlo); fx.prsni(X, 1.4, Z, BOJE.svetlo, 60, 7); sl.bljesak(X, 2.4, Z, 0xffd890, 260, .6, 13); sl.trzaj(.1); Zv.svira('svetlo'); } if (n === 'kugla') Zv.svira('vatra'); if (n === 'led') { fx.krug(3, X, Z, 4, 1.3, BOJE.led); fx.krug(1, X, Z, 4.2, .5, BOJE.led); for (let i = 0; i < 60; i++) { const u = Math.random() * 6.28, q = 1 + Math.random() * 2.7; fx.sjaj.baci(X + Math.sin(u) * q, .1, Z + Math.cos(u) * q, 0, 1 + Math.random() * 2, 0, .7, .13, BOJE.led, { g: 4, tlo: true }); } sl.bljesak(X, 1.5, Z, 0x80d8ff, 150, .4, 11); sl.trzaj(.12); Zv.svira('led'); } if (n === 'lepeza') Zv.svira('noz', .012); if (n === 'handzar') Zv.svira('noz'); if (n === 'dim') { fx.oblak(X, .3, Z, 34, [.13, .135, .16], 2.2, 1.8, .8, 2); Zv.svira('dim'); }
      if (n === 'luk') { fx.krug(5, X, Z, 3.9, .55, [3.6, .35, .22], { ugao: a, y: .7 }); sl.bljesak(X, 1.3, Z, 0xff5a3a, 90, .25, 8); sl.trzaj(.12); } if (n === 'juris') { fx.oblak(X, .1, Z, 10, [.13, .12, .11], 1.2, .8, .5); Zv.svira('zamah'); } if (n === 'potres') { fx.krug(1, X, Z, 4.6, .6, BOJE.zemlja.map(v => v * 1.6)); fx.krug(3, X, Z, 3.4, .9, [2.4, 1.1, .3]); fx.oblak(X, .1, Z, 26, [.14, .125, .11], 1.8, 1.1, .6, 3.4); fx.prsni(X, .2, Z, BOJE.vatra, 40, 6); sl.trzaj(.32); Zv.svira('potres'); } if (n === 'zavet') { fx.krug(0, X, Z, 2, 1.2, [3, 2, .7], { prati: S.junak }); sl.bljesak(X, 2, Z, 0xffe0a0, 110, .6, 9); Zv.svira('zavet'); } break; }
    case 'skok': fx.oblak(d.od.x, .6, d.od.z, 16, [.12, .06, .16], 1.4, .9, .7); fx.oblak(X, .6, Z, 10, [.12, .06, .16], 1.1, .7, .6); fx.krug(1, X, Z, 1.6, .35, [1.6, .5, 2.4]); junak.pre = null; Zv.svira('dim'); break;
    case 'kotrljaj': fx.oblak(X, .1, Z, 6, [.12, .115, .11], .9, .6, .45); Zv.svira('kotrljaj'); break; case 'korak': Zv.svira('korak', .12); if (S.dekor.kisa) fx.prsni(X, .05, Z, [.35, .45, .6], 4, 1.2, { s: .6 }); break;
    case 'lek': if (d.n) hud.broj(X, 2.1, Z, '+' + Math.round(d.n), 'lek'); if (!d.tih) { fx.krug(0, X, Z, 1.2, .8, BOJE.lek, { prati: S.junak }); for (let i = 0; i < 16; i++) fx.sjaj.baci(X + (Math.random() - .5), .1, Z + (Math.random() - .5), 0, 1.6 + Math.random(), 0, .8, .09, BOJE.lek, { g: 0, tre: .6 }); Zv.svira('lek'); } break;
    case 'manaLek': fx.krug(0, X, Z, 1.2, .8, BOJE.led, { prati: S.junak }); Zv.svira('lek'); break; case 'nemaMane': hud.obavesti('Nema dovoljno mane'); Zv.svira('ne'); break;
    case 'zlato': hud.broj(X, 1.3, Z, `+${d.n} ZLATA`, 'zl'); fx.prsni(X, .3, Z, BOJE.zlato, 12, 2.4); Zv.svira('zlato'); pamti.snimi(S.cuvaj); break;
    case 'uzeto': hud.obavesti('Uzeto: ' + (PREDMETI[d.sta]?.ime || (d.sta === 'mana' ? 'Napitak mane' : 'Napitak života'))); Zv.svira('uzmi'); pamti.snimi(S.cuvaj); break; case 'punaTorba': hud.obavesti('Torba je puna'); Zv.svira('ne'); break;
    case 'kovceg': Zv.svira('kovceg'); sl.bljesak(X, 1.4, Z, 0xffb040, 130, 1.1, 9); fx.krug(1, X, Z, 2.6, .8, BOJE.zlato); setTimeout(() => fx.prsni(X, 1, Z, BOJE.zlato, 60, 5, { vy: 3, tr: 1.6 }), 380); pamti.snimi(S.cuvaj); break;
    case 'kapija': Zv.svira('kapija'); fx.oblak(X, .1, Z, 16, [.13, .125, .12], 1.3, .9, .6, 1.6); fx.prsni(X, .1, Z, BOJE.gvozdje, 26, 4); sl.trzaj(.18); break; case 'kapijaGore': Zv.svira('gvozdje'); break;
    case 'prizvan': fx.krug(0, X, Z, 1.6, 1.1, BOJE.duh); fx.prsni(X, .9, Z, BOJE.duh, 50, 3, { g: -1 }); sl.bljesak(X, 1.4, Z, 0x70ffb0, 90, .7, 8); Zv.svira('duh'); break; case 'vilaPuca': Zv.svira('iskra'); break;
    case 'leglo': fx.krug(1, X, Z, 3, .6, BOJE.otrov); fx.oblak(X, .2, Z, 12, [.08, .1, .07], 1.3, .9, .6, 2); Zv.svira('pauk'); break;
    case 'napredak': hud.broj(S.junak.x, 2.4, S.junak.z, 'NIVO ' + d.nivo, 'nv'); fx.krug(0, S.junak.x, S.junak.z, 2, 1.5, [3.4, 2.4, .8], { prati: S.junak }); sl.bljesak(S.junak.x, 2, S.junak.z, 0xffd890, 150, 1, 10); Zv.svira('napredak'); break;
  }
}

// ————— slika —————
const SECIVO = { rez: 1, mac: 1, luk: 1, skok: 1, potres: 1 }, mix = (a, b, u) => a + (b - a) * u;
const kost = (l, n, v) => (l.kosti[n] || l.koren).getWorldPosition(v);
function polozaj(l, e, al) { const p = l.pre; if (!p || Math.hypot(p.x - e.x, p.z - e.z) > 1.4) return [e.x, e.z, e.ugao]; return [mix(p.x, e.x, al), mix(p.z, e.z, al), p.u + razlika(p.u, e.ugao) * al]; }
const priljubi = () => { junak && (junak.pre = { x: S.junak.x, z: S.junak.z, u: S.junak.ugao }); for (const e of [...S.neprijatelji, ...S.saveznici]) { const l = likovi.get(e.id); if (l) l.pre = { x: e.x, z: e.z, u: e.ugao }; } };
function nacrtaj(dt, al) {
  const j = S.junak, st = S.zastoj > 0, ad = st ? dt * .06 : dt, ta = st ? 0 : al - 1; vreme += dt; U.uVreme.value = vreme;
  const [jx, jz, ju] = polozaj(junak, j, al); junak.koren.position.set(jx, 0, jz); junak.koren.rotation.y = ju;
  const rt = j.radnja ? Math.max(0, (j.radnja.t + ta) / HZ) : 0; junak.a.osvezi({ t: vreme, dt: ad, hod: j.hod, faza: j.faza, noge: j.nogeUgao === undefined ? 0 : razlika(ju, j.nogeUgao), radnja: j.radnja?.ime, tr: rt, serija: j.serija, kot: j.kot ? Math.max(0, (j.kot.t + ta) / HZ) : null, blok: j.blok, bol: j.bol / 12, mrtav: j.ziv ? 0 : (j.mrtavT + 1) / HZ, ugao: ju });
  junak.blesak *= Math.exp(-dt * 14); junak.u.uBljesak.value = junak.blesak * .5 + (j.zavet > 0 ? .1 + .05 * Math.sin(vreme * 6) : 0); junak.koren.updateMatrixWorld(true);
  { const n = j.radnja?.ime, V = j.radnja?.V, z = SECIVO[n] && rt > V.udar[0] - .1 && rt < V.udar[0] + .17, lev = n === 'rez' && !(j.serija & 1) && junak.oznaka.vrhL; junak.tacka(lev ? 'vrhL' : 'vrh', V1); kost(junak, lev ? 'sakaL' : 'sakaD', V2); fx.trag('junak', V1, V2, z && !!junak.oznaka.vrh && ad > 0, n === 'luk' ? [4, .4, .25] : n === 'skok' ? [2, .8, 3] : [1.5, 1.7, 2.4]); if (j.klasa === 'carobnica' && Math.random() < dt * 22) { junak.tacka('vrh', V1); fx.sjaj.baci(V1.x, V1.y, V1.z, (Math.random() - .5) * .3, .5, (Math.random() - .5) * .3, .6, .06, [1.2, .9, 3], { tre: .5 }); } }
  const svi = [...S.neprijatelji, ...S.saveznici], ima = new Set(); let lancar = null;
  for (const e of svi) { ima.add(e.id); const V = e.V || {}, l = likZa(e, e.vrsta, V); if (!l) continue; const d = Math.hypot(e.x - jx, e.z - jz); l.koren.visible = d < 17; if (!l.koren.visible) continue; const [x, z, u] = polozaj(l, e, al); l.koren.position.set(x, 0, z); l.koren.rotation.y = u;
    const p = e.potez, tp = p ? Math.max(0, (p.t + ta) / HZ) : 0; l.a.osvezi({ t: vreme, dt: ad, hod: e.hod * (e.vrsta === 'vila' ? 3 : 1), faza: e.faza || 0, noge: 0, potez: p?.ime, tp, bol: (e.bol || 0) / 12, mrtav: e.mrtav ? e.mrtav / HZ : 0, led: e.led > 0 && !V.gazda, osamucen: e.osamucen > 5 && !e.mrtav, ugao: u });
    l.blesak *= Math.exp(-dt * 13); l.u.uBljesak.value = l.blesak * .42 + (e.kaz > 0 ? .06 + .05 * Math.sin(vreme * 9) : 0) + (ulaz.lebdi === e ? .07 : 0); l.u.uMraz.value += ((e.led > 0 ? 1 : 0) - l.u.uMraz.value) * Math.min(1, dt * 9); l.u.uJacina.value = e.stanje === 'spava' ? .7 : e.f2 ? 1.7 : 1; const mt = (e.mrtav || 0) / HZ; if (mt) { if (l.duh) l.u.uProz.value = .62 * Math.max(0, 1 - mt / 1.3); else l.u.uRastur.value = Math.max(0, Math.min(1, (mt - 6) / 2.5)); if (mt > (l.duh ? 1.3 : 8.6)) l.koren.visible = false; } else if (e.vrsta === 'vila') l.u.uProz.value = .75 * Math.min(1, e.t / 30, (e.traje - e.t) / 60);
    if (l.oznaka.vrh && e.V) { l.koren.updateMatrixWorld(true); const z = p && p.d.udari.some(u => u.oblik !== 'hitac' && u.oblik !== 'krug' && tp > u.t - .13 && tp < u.t + .14) && !p.ime.startsWith('lanac'); if (z || p) { l.tacka('vrh', V1); kost(l, 'sakaD', V2); fx.trag(e.id, V1, V2, !!z && ad > 0, e.vrsta === 'jelen' ? [2, 1.8, 1.6] : [3.2, 1.3, .45]); } }
    if (e.vrsta === 'kljucar' && p?.ime.startsWith('lanac')) lancar = [e, l]; if (e.vrsta === 'ala' && p?.ime === 'trojstvo') { l.koren.updateMatrixWorld(true); for (const [q, t, b] of [['ustaD', 1, BOJE.munja], ['ustaL', 1.52, BOJE.vatra], ['ustaC', 2.37, BOJE.led]]) if (tp > t - .6 && tp < t) { l.tacka(q, V1); const s = (tp - t + .6) / .6; fx.sjaj.baci(V1.x, V1.y, V1.z, 0, 0, 0, .09, .25 + s * .5, b.map(v => v * .6 * s), {}); } }
    if (e.vrsta === 'pauk' && p?.ime === 'skok' && Math.random() < .2) fx.oblak(x, .05, z, 1, [.12, .11, .1], .5, .4, .4); }
  for (const [id, l] of likovi) if (!ima.has(id)) { l.otpusti(); likovi.delete(id); fx.trag(id, V1, V2, false, [0, 0, 0]); }
  if (lancar) { lancar[1].koren.updateMatrixWorld(true); lancar[1].tacka('dlan', V1); fx.lanac(lancar[0], V1, ad); if (fx.lanacBuka > 0) Zv.svira('struze', .16); } else fx.lanac(null, null, dt);
  const g = S.gazdaBudan && svi.find(e => e.V?.gazda && !e.mrtav); let kx = jx, kz = jz; if (g) { const d = Math.hypot(g.x - jx, g.z - jz); if (d < 11) { kx = mix(jx, g.x, .26); kz = mix(jz, g.z, .26); } } sl.priblizi(g ? (g.vrsta === 'ala' ? 1.22 : 1.1) : 1); sl.kadar(kx, kz, dt, S.zastoj > 0 ? .25 : 1);
  sl.fenjer.position.set(jx + Math.sin(ju) * .7 + .55, 2.75, jz + Math.cos(ju) * .7 + .55); sl.svetla(sv.svetla, jx, jz, dt); sv.osvezi({ x: jx, z: jz }, dt, S); if (S.takt % 30 === 0) sl.dan(S.sat);
  V1.set(jx, 1, jz).project(sl.kam); U.uJunak.value.set(jx, 0, jz); U.uJunakEkran.value.set(V1.x * .5 + .5, V1.y * .5 + .5, V1.z * .5 + .5); { const e = S.gazdaBudan && S.neprijatelji.find(e => e.V.gazda && !e.mrtav); if (e) { V1.set(e.x, e.visina * .5, e.z).project(sl.kam); U.uGazdaEkran.value.set(V1.x * .5 + .5, V1.y * .5 + .5, V1.z * .5 + .5); } else U.uGazdaEkran.value.z = 0; }
  const m = ulaz.lebdi && !ulaz.lebdi.mrtav ? ulaz.lebdi : ulaz.meta && !ulaz.meta.mrtav ? ulaz.meta : null; fx.metaPrsten.visible = !!m && stanje === 'igra'; if (m) { fx.metaPrsten.position.set(m.x, .05, m.z); fx.metaPrsten.scale.setScalar(m.r * 1.7 + .15); }
  V2.copy(sl.kam.position).sub(sl.glad).normalize(); fx.osvezi(S, ad, al, V2, h => [h.x - Math.sin(h.ugao) * h.brzina * DT * (1 - al), h.z - Math.cos(h.ugao) * h.brzina * DT * (1 - al)]);
  bol *= Math.exp(-dt * 2.4); tama += (tamaC - tama) * Math.min(1, dt * 7); const z = sl.zav.uniforms; z.uBol.value = Math.min(1, bol + (j.ziv ? Math.max(0, .35 - j.hp / j.maxHp) * (1.1 + .3 * Math.sin(vreme * 5)) : .8)); z.uCrno.value = tama < .01 ? 0 : tama; sl.crtaj();
}

// ————— petlja —————
let proslo = performance.now(), zbir = 0, kadrova = 0, spori = 0;
function petlja(sad) {
  requestAnimationFrame(petlja); let dt = Math.max(0, Math.min(.1, (sad - proslo) / 1000)); proslo = sad; if (!S || !sv || zauzeto && tamaC < 1) return; if (zauzeto) { tama += (1 - tama) * Math.min(1, dt * 9); sl.zav.uniforms.uCrno.value = tama; sl.crtaj(); return; }
  if (stanje === 'meni') { vreme += 0; tama += (.35 - tama) * Math.min(1, dt * 3); tamaC = .35; nacrtaj(dt, 1); return; } if (tamaC === .35) tamaC = 0;
  if (pauza) { if (korakPo > 0) { korakPo--; jedanTakt(); nacrtaj(DT, 1); hud.kadar(S, DT, sl.naEkran, vreme); hud.obavesti('Takt ' + S.takt + ' · Shift+F4 nastavlja'); } return; }
  bafT += dt; let k = 0; ulaz.lebdi = ulaz.misA || ulaz.levi ? podKursorom() : null; while (bafT >= DT && k++ < 6) { bafT -= DT; jedanTakt(); if (S.prelaz) break; } if (k > 6) bafT = 0;
  nacrtaj(dt, Math.min(1, bafT / DT)); hud.kadar(S, dt, sl.naEkran, vreme); hud.radnja(blizuRadnje(S), sl.naEkran); if (S.prelaz) prelaz(S.prelaz);
  if (autoKv && !document.hidden) { zbir += dt; if (++kadrova >= 75) { const ms = zbir / kadrova * 1000; zbir = kadrova = 0; spori = ms > 19.5 ? spori + 1 : ms < 17.2 ? Math.min(0, spori) : 0; // prvo rezolucija, tek onda kvalitet
    if (spori >= 2) { spori = 0; if (sl.skala > .72) sl.skala = Math.max(.7, sl.skala - .1); else if (kv > 0 && ms > 24) { kv--; sl.skala = 1; sl.postavi(kv); hud.obavesti('Kvalitet slike: ' + ['nisko', 'srednje'][kv]); } } } }
}
function jedanTakt() { priljubi(); const u = window.SENKE.bot ? window.SENKE.bot(S) : procitajUlaz(); takt(S, u); const D = S.dogadjaji.splice(0); for (const d of D) dogadjaj(d); if (S.takt % 600 === 0) pamti.snimi(S.cuvaj); }

async function otvoriUredjivac() { if (stanje !== 'igra' || zauzeto) return; if (uredjivac) { uredjivac.zatvori(); uredjivac = null; pauza = false; proslo = performance.now(); return; } pauza = true; const { napraviUredjivac } = await import('./uredjivac.js'); uredjivac = napraviUredjivac($('hud'), S, { async primeni() { zauzeto = true; fx.ocisti(); await digniSvet(false); zauzeto = false; }, idi(tip, seme) { S.cuvaj.seme = seme - S.dubina * 17; zauzeto = true; udjiNaSprat(S, S.dubina, 'ulaz', tip); S.dogadjaji.length = 0; return digniSvet(false).then(() => { zauzeto = false; }); }, zatvori: otvoriUredjivac }); }

// ————— početak —————
window.SENKE = { get stanje() { return stanje; }, get sl() { return sl; }, get sv() { return sv; }, get likovi() { return likovi; }, get junak() { return junak; }, get zauzeto() { return zauzeto; }, fx, hud, ulaz, jedanTakt, nacrtaj, pauziraj(v) { pauza = v; proslo = performance.now(); }, kreni, novoCuvanje, POTEZI, bot: null, S: null };
if (Q.has('klasa')) { const c = novoCuvanje(KLASE[Q.get('klasa')] ? Q.get('klasa') : 'vitez', +(Q.get('s') || 41)); c.dubina = Math.max(1, +(Q.get('d') || 1)); await kreni(c, { bezNeprijatelja: Q.has('bez') }); if (Q.has('gazda')) { const g = S.nivo.uloga.gazda; S.junak.x = g.x + .5 + 4.5; S.junak.z = g.z + .5 + 1; S.junak.ugao = -1.8; junak.pre = null; sl.tema(S.tip); } tamaC = 0; }
else { const c = pamti.uzmi(); if (c) izbor = c.klasa; S = novaIgra(novoCuvanje(izbor, 41), { bezNeprijatelja: true }); window.SENKE.S = S; S.dogadjaji.length = 0; await digniSvet(true); hud.traka(izbor); hud.pocetak(c, izbor); }
requestAnimationFrame(petlja); document.title = 'SENKE TAMNICE · viteška avantura';
