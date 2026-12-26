// Spratovi iz semena. Jedna mreža (1 polje = 1 m) hrani koliziju, zidove, mostove, minimapu i uređivač.
import { tok } from './slucaj.js';
export const POLJE = Object.freeze({ zid: 0, pod: 1, most: 2, bezdan: 3 });
export const TIPOVI = Object.freeze(['suma', 'tamnica', 'kapela', 'katakombe', 'pecina']);
export const IMENA = { suma: 'Začarana fruškogorska šuma', tamnica: 'Drevna tvrđava', kapela: 'Viteška kapela', katakombe: 'Kamene dvorane', pecina: 'Pećina tirkizne reke' };
export const VERZIJA = 'senke-1';
export const hoda = c => c === POLJE.pod || c === POLJE.most;

// Svaki nacrt vraća sobe, veze i oblik bezdana, u metrima oko sopstvenog početka.
const NACRTI = {
  suma(R, S, V) {
    const u = S(0, 0, 4, 4, 'ulaz', 'krug'), r = S(16, 2, 6, 5, 'raskrsce', 'krug'), s = S(17, -17, 6, 5, 'cistina', 'krug'), g = S(39, -13, 8, 8, 'gazda', 'krug'), i = S(38, 9, 6, 5, 'vodenica', 'krug'), k = S(57, 6, 4, 4, 'izlaz', 'krug'), b = S(18, 20, 4, 4, 'blago', 'krug');
    V(u, r, 2, 5); V(r, s, 2, 4); V(s, g, 2, -4); V(r, i, 2, 3); V(i, g, 2, 3); V(i, k, 2, -3); V(r, b, 1, 3);
    if (R.sansa(.6)) { const x = S(0, -17, 5, 5, 'gaj', 'krug'); V(s, x, 2, 3); if (R.sansa(.5)) V(u, x, 1, -3); }
    const f = R.opseg(0, 6); return (x, z) => Math.abs(x - 27.5 - 2.4 * Math.sin(z / 7 + f)) < 3.1;
  },
  tamnica(R, S, V) {
    const A = S(0, 0, 5, 5, 'ulaz'), B = S(20, 0, 6, 5, 'strazara'), C = S(40, 0, 5, 5, 'hodnik'), D = S(0, 20, 4, 6, 'celije'), E = S(40, 20, 5, 6, 'oruzarnica'), F = S(0, 40, 5, 5, 'ostava'), G = S(20, 43, 8, 7, 'gazda'), H = S(40, 40, 5, 5, 'celije'), I = S(59, 20, 4, 4, 'izlaz'), T = S(59, 0, 4, 4, 'blago');
    for (const [a, b] of [[A, B], [B, C], [C, E], [E, H], [H, G], [G, F], [F, D], [D, A], [E, I]]) V(a, b, 2, 0, 'lakat');
    V(C, T, 1, 0, 'lakat'); V(B, G, 1, 0, 'lakat');
    const n = R.ceo(5, 6); return (x, z) => Math.max(Math.abs(x - 20), Math.abs(z - 20)) <= n;
  },
  kapela(R, S, V) {
    const u = S(0, 0, 5, 5, 'ulaz'), n1 = S(15, 0, 7, 7, 'brod'), n2 = S(32, 0, 7, 7, 'brod'), g = S(51, 0, 9, 8, 'gazda', 'osmougao'), k1 = S(14, -19, 5, 5, 'bocna'), k2 = S(32, -19, 5, 5, 'bocna'), i = S(52, -21, 4, 4, 'izlaz'), b = S(14, 19, 4, 5, 'blago', 'osmougao');
    V(u, n1, 4); V(n1, n2, 6); V(n2, g, 4); V(n1, k1, 2); V(k1, k2, 2); V(k2, n2, 2); V(k2, i, 2, 0, 'lakat'); V(n1, b, 1);
    if (R.sansa(.65)) { const x = S(32, 19, 5, 5, 'riznica', 'osmougao'); V(n2, x, 2); }
    return null;
  },
  katakombe(R, S, V) {
    const n = 8, r = 21, P = (i, q) => [Math.round(q * Math.cos(i / n * 6.28319)), Math.round(q * Math.sin(i / n * 6.28319))], o = [];
    for (let i = 0; i < n; i++) o.push(S(...P(i, r), 5, 5, i === 1 ? 'ulaz' : i === 5 ? 'izlaz' : 'dvorana', 'osmougao'));
    for (let i = 0; i < n; i++) V(o[i], o[(i + 1) % n], 2, 0);
    const p = R.ceo(2) * 2; V(o[p], o[p + 4], 1, 0);
    const g = S(...P(3, 43), 8, 8, 'gazda', 'osmougao'), b = S(...P(7, 40), 4, 4, 'blago', 'osmougao'); V(o[3], g, 2); V(o[7], b, 1);
    const q = R.opseg(10.5, 12.2); return (x, z) => Math.hypot(x, z) < q;
  },
  pecina(R, S, V) {
    const u = S(0, 0, 5, 5, 'ulaz', 'pecina'), a = S(1, 21, 6, 5, 'dvorana', 'pecina'), c = S(3, 41, 5, 5, 'dvorana', 'pecina'), e = S(37, -2, 6, 5, 'obala', 'pecina'), g = S(40, 20, 8, 8, 'gazda', 'pecina'), h = S(37, 42, 6, 5, 'obala', 'pecina'), b = S(57, -3, 4, 4, 'blago', 'pecina'), i = S(58, 41, 4, 4, 'izlaz', 'pecina');
    V(u, a, 2, 4); V(a, c, 2, -4); V(u, e, 1, 3); V(c, h, 1, -3); V(e, g, 2, 3); V(g, h, 2, -3); V(e, b, 1, 3); V(h, i, 2, 3);
    const f = R.opseg(0, 6); return (x, z) => Math.abs(x - 19.5 - 3 * Math.sin(z / 9 + f)) < 5 + .9 * Math.sin(z / 3.1 + f * 2);
  },
};

function putanja(a, b, vijuga, stil) {
  const p = [{ x: a.x, z: a.z }], ka = (x, z) => { for (;;) { const q = p.at(-1), dx = x - q.x, dz = z - q.z; if (!dx && !dz) return; Math.abs(dx) >= Math.abs(dz) ? p.push({ x: q.x + Math.sign(dx), z: q.z }) : p.push({ x: q.x, z: q.z + Math.sign(dz) }); } };
  if (stil === 'lakat') { Math.abs(b.x - a.x) > Math.abs(b.z - a.z) ? (ravno(b.x, a.z), ravno(b.x, b.z)) : (ravno(a.x, b.z), ravno(b.x, b.z)); return p; }
  function ravno(x, z) { ka(x, z); }
  const L = Math.hypot(b.x - a.x, b.z - a.z), n = Math.ceil(L / 1.5), nx = -(b.z - a.z) / L, nz = (b.x - a.x) / L;
  for (let i = 1; i <= n; i++) { const t = i / n, s = Math.sin(t * Math.PI * (Math.abs(vijuga) > 3.5 ? 2 : 1)) * vijuga; ka(Math.round(a.x + (b.x - a.x) * t + nx * s), Math.round(a.z + (b.z - a.z) * t + nz * s)); }
  return p;
}

export function napraviNivo({ tip = 'tamnica', seme = 41, dubina = 1 } = {}) {
  if (!NACRTI[tip]) throw new RangeError(`Nepoznat tip sprata: ${tip}`);
  if (!Number.isSafeInteger(seme) || !Number.isSafeInteger(dubina) || dubina < 1) throw new TypeError('Seme i dubina moraju biti celi brojevi');
  const id = [VERZIJA, tip, seme, dubina], P = tok(id, 'nacrt'), K = tok(id, 'kopanje');
  const sobe = [], veze = [], obr = { x: P.sansa(.5) ? -1 : 1, z: P.sansa(.5) ? -1 : 1, t: P.sansa(.5) };
  const okr = (x, z) => { x *= obr.x; z *= obr.z; return obr.t ? [z, x] : [x, z]; };
  const jit = tip === 'katakombe' ? 0 : 1;
  const S = (x, z, rx, rz, uloga, oblik = 'kutija') => { if (jit && uloga !== 'gazda') { x += P.ceo(-1, 1); z += tip === 'kapela' && uloga === 'brod' ? 0 : P.ceo(-1, 1); } sobe.push({ id: sobe.length, uloga, oblik, sx: x, sz: z, rx, rz }); return sobe.length - 1; };
  const V = (a, b, r, vijuga = 0, stil = 'prava') => veze.push({ a, b, r, vijuga, stil });
  const bezdan = NACRTI[tip](P, S, V);
  for (const s of sobe) { [s.x, s.z] = okr(s.sx, s.sz); if (obr.t) [s.rx, s.rz] = [s.rz, s.rx]; }
  const RUB = 12, mx = Math.min(...sobe.map(s => s.x - s.rx)) - RUB, mz = Math.min(...sobe.map(s => s.z - s.rz)) - RUB;
  const w = Math.max(...sobe.map(s => s.x + s.rx)) - mx + RUB + 1, h = Math.max(...sobe.map(s => s.z + s.rz)) - mz + RUB + 1;
  const c = new Uint8Array(w * h);
  // 1) voda i jame, 2) prolazi (preko bezdana postaju most), 3) suve sobe
  if (bezdan) for (let z = 2; z < h - 2; z++) for (let x = 2; x < w - 2; x++) { let X = x + mx, Z = z + mz; if (obr.t) [X, Z] = [Z, X]; X *= obr.x; Z *= obr.z; if (bezdan(X, Z)) c[x + z * w] = POLJE.bezdan; }
  for (const s of sobe) { s.x -= mx; s.z -= mz; delete s.sx; delete s.sz; }
  for (const v of veze) {
    v.put = putanja(sobe[v.a], sobe[v.b], v.vijuga * (obr.x * obr.z), v.stil);
    for (const p of v.put) for (let j = -v.r; j <= v.r; j++) for (let i = -v.r; i <= v.r; i++) { const k = p.x + i + (p.z + j) * w; c[k] = c[k] === POLJE.bezdan || c[k] === POLJE.most ? POLJE.most : POLJE.pod; }
  }
  for (const s of sobe) for (let j = -s.rz; j <= s.rz; j++) {
    let l = s.rx, d = s.rx; const min = s.uloga === 'gazda' ? 5 : Math.min(2, s.rx);
    if (s.oblik === 'krug' || s.oblik === 'pecina') { const q = Math.round(s.rx * Math.sqrt(Math.max(0, 1 - (j / (s.rz + .6)) ** 2))); l = q + (s.oblik === 'pecina' ? K.ceo(-1, 1) : K.ceo(0, 1)); d = q + (s.oblik === 'pecina' ? K.ceo(-1, 1) : K.ceo(0, 1)); }
    else if (s.oblik === 'osmougao') l = d = s.rx - Math.max(0, Math.abs(j) - s.rz + 3);
    l = Math.min(Math.max(l, min), s.rx); d = Math.min(Math.max(d, min), s.rx); // neprekidna traka kroz sredinu: nema ostrva
    for (let i = -l; i <= d; i++) c[s.x + i + (s.z + j) * w] = POLJE.pod;
  }
  const n = { kljuc: JSON.stringify(id), tip, seme, dubina, w, h, c, sobe, veze, stubovi: [] };
  // stubovi kapele stoje posle kopanja, van srednje staze
  if (tip === 'kapela') for (const s of sobe.filter(s => s.uloga === 'brod')) { const uz = obr.t; for (const a of [-5, 0, 5]) for (const b of [-5, 5]) { const x = s.x + (uz ? b : a), z = s.z + (uz ? a : b); const smeta = veze.some(v => v.put.some(p => Math.abs(p.x - x) <= 2 && Math.abs(p.z - z) <= 2)); if (!smeta && c[x + z * w] === POLJE.pod) { c[x + z * w] = POLJE.zid; n.stubovi.push({ x, z }); } } }
  n.uloga = Object.fromEntries(['ulaz', 'izlaz', 'gazda', 'blago'].map(u => [u, sobe.find(s => s.uloga === u)]));
  return n;
}
// Pravac od sobe ka njenom prvom prolazu (odatle ulazi junak)
export function ulazUSobu(n, s) { const v = n.veze.find(v => v.a === s.id || v.b === s.id), p = v.a === s.id ? v.put : [...v.put].reverse(), q = p[Math.min(p.length - 1, Math.max(s.rx, s.rz) + 1)]; return Math.atan2(q.x - s.x, q.z - s.z); }

// Visina zida: zadnji zidovi su visoki, a prednji se seku tako da njihova projekcija ne pada na pod po kome se hoda.
export const KAMERA = Object.freeze({ x: .7071, z: .7071, nagib: 52 * Math.PI / 180 });
export function visinaZida(n, x, z, puna = 3.4) {
  const t = Math.tan(KAMERA.nagib); let vis = puna;
  // idi od zida suprotno od kamere; prvo prohodno polje ograničava visinu
  for (let d = .5; d < puna / t + 1; d += .25) for (const s of [-.45, 0, .45]) {
    const X = Math.floor(x + .5 - KAMERA.x * d - KAMERA.z * s), Z = Math.floor(z + .5 - KAMERA.z * d + KAMERA.x * s);
    if ((X !== x || Z !== z) && X >= 0 && Z >= 0 && X < n.w && Z < n.h && hoda(n.c[X + Z * n.w])) vis = Math.min(vis, Math.max(.0, (d - .5) * t * .9));
  }
  return vis < .5 ? .0 : vis;
}
