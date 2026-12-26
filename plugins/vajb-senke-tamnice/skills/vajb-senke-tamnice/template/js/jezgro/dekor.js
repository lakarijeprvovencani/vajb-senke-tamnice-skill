// Dekor na sopstvenom toku slučajnosti: menjanje sveća nikad ne menja sobe, mostove ni neprijatelje.
import { tok } from './slucaj.js';
import { POLJE, hoda, visinaZida, ulazUSobu } from './nivo.js';
const C = { sveca: [1, .52, .2], baklja: [1, .42, .12], fenjer: [1, .6, .28], tirkiz: [.15, .8, .75], crvena: [1, .16, .06] };
export function ukrasi(n) {
  const R = tok(JSON.parse(n.kljuc), 'dekor'), { w, h, c, tip } = n, P = [], svetla = [], zidovi = [], zraci = [], kapije = [];
  const jeste = (x, z) => x >= 0 && z >= 0 && x < w && z < h && hoda(c[x + z * w]);
  const g = n.uloga.gazda, sr = s => ({ x: s.x + .5, z: s.z + .5 });
  // rastojanje svakog polja od bilo koje putanje: predmeti nikad ne stoje na dokazanom prolazu
  const put = new Float32Array(w * h).fill(99); for (const v of n.veze) for (const p of v.put) for (let j = -4; j <= 4; j++) for (let i = -4; i <= 4; i++) { const k = p.x + i + (p.z + j) * w; if (k >= 0 && k < w * h) put[k] = Math.min(put[k], Math.hypot(i, j)); }
  const zauzeto = [], sme = (x, z, r) => zauzeto.every(q => Math.hypot(q.x - x, q.z - z) > q.r + r), dodaj = (ime, x, z, o = {}) => { const p = { ime, x, z, ugao: o.ugao ?? R.opseg(0, 6.28), s: o.s ?? 1, r: o.r ?? 0, y: o.y ?? 0 }; P.push(p); zauzeto.push({ x, z, r: o.mesta ?? .7 }); return p; };
  const svetlo = (x, y, z, b, jac = 1, vrsta = 'plamen') => svetla.push({ x, y, z, b: C[b], jac, vrsta });
  // stepeništa stoje uz zadnji zid, okrenuta suprotno od ulaza u sobu
  const stepenice = {};
  for (const u of ['ulaz', 'izlaz']) { const s = n.uloga[u], a = ulazUSobu(n, s), dx = Math.sin(a), dz = Math.cos(a), uX = dx > dz, q = uX ? -(s.rx - 1.6) : 0, t = uX ? 0 : -(s.rz - 1.6); const o = stepenice[u] = { x: s.x + .5 + q, z: s.z + .5 + t, ugao: uX ? Math.PI / 2 : 0 }; zauzeto.push({ x: o.x, z: o.z, r: 2.1 }); P.push({ ime: '_stepenice', x: o.x, z: o.z, r: 1.15, s: 1, y: 0, ugao: 0 }); }
  const kov = { ...sr(n.uloga.blago), ugao: .7 }; zauzeto.push({ x: kov.x, z: kov.z, r: 1.3 });
  zauzeto.push({ ...sr(g), r: 5.1 });
  if (tip === 'tamnica') for (const s of [-1, 1]) { const x = g.x + .5 + s * 3.4, z = g.z + .5; kapije.push({ x1: x, z1: z - 1.7, x2: x, z2: z + 1.7, dole: 0, x, z }); }
  // potezi zidova okrenutih ka kameri
  for (const osa of ['z', 'x']) for (let a = 0; a < (osa === 'z' ? h : w); a++) for (let b = 0, L = 0; b <= (osa === 'z' ? w : h); b++) {
    const [x, z] = osa === 'z' ? [b, a] : [a, b], ok = x < w && z < h && c[x + z * w] === POLJE.zid && jeste(x + (osa === 'x' ? 1 : 0), z + (osa === 'z' ? 1 : 0)) && visinaZida(n, x, z) > 2.4;
    if (ok) L++; else { if (L >= 3) zidovi.push({ osa, a: a + 1, b: b - L, L }); L = 0; }
  }
  const naZid = (z, t) => z.osa === 'z' ? { x: z.b + t, z: z.a, ugao: 0 } : { x: z.a, z: z.b + t, ugao: Math.PI / 2 };
  const soba = p => n.sobe.find(s => Math.abs(p.x - s.x - .5) <= s.rx + 1.5 && Math.abs(p.z - s.z - .5) <= s.rz + 1.5);
  if (tip !== 'suma') for (const z of zidovi) {
    const k = Math.max(1, Math.floor(z.L / 3.4));
    for (let i = 0; i < k; i++) { const p = naZid(z, (i + .5) * z.L / k), s = soba(p), u = s?.uloga; const v = R.r();
      const cel = tip === 'tamnica' && (u === 'gazda' || u === 'celije' || v < .3), W = z.L / k;
      if (cel && W >= 3) { P.push({ ime: 'resetka', ...p, s: 1, r: 0, y: 0, celija: true }); const n1 = p.ugao ? [.35, 0] : [0, .35]; svetla.push({ x: p.x - n1[0], y: .9, z: p.z - n1[1], b: C.baklja, jac: u === 'gazda' ? 1.5 : .8, vrsta: 'celija' }); if (R.sansa(.6)) P.push({ ime: 'kosturLezi', x: p.x - n1[0] * 1.4, z: p.z - n1[1] * 1.4, ugao: R.opseg(0, 6), s: .9, r: 0, y: .02 }); }
      else if (i % 2 === 0 && v < (tip === 'pecina' ? .25 : .6)) { const n1 = p.ugao ? [.02, 0] : [0, .02]; P.push({ ime: 'baklja', x: p.x + n1[0], z: p.z + n1[1], ugao: p.ugao, s: 1.35, r: 0, y: 1.75 }); const q = p.ugao ? [.36, 0] : [0, .36]; svetlo(p.x + q[0], 2.22, p.z + q[1], 'baklja', 1.25); }
    }
  }
  // predmeti uz zidove sobe
  const S = { tamnica: [['bure', .4], ['kavez', .42], ['lobanje', 0], ['kosturLezi', 0], ['svece', 0], ['sljunak', 0], ['kandelabar', .25]], kapela: [['klupa', .55], ['kandelabar', .25], ['svece', 0], ['stubic', .5], ['sljunak', 0], ['sarkofag', .8]], katakombe: [['sarkofag', .8], ['lobanje', 0], ['svece', 0], ['kosturLezi', 0], ['stubic', .5], ['nadgrobnik', .4], ['lobanje', 0]], pecina: [['stalagmit', .45], ['kristali', .35], ['kamen1', .5], ['gljive', 0], ['kamen2', 0], ['kristali', .35], ['sljunak', 0]], suma: [['kamen1', .5], ['panj', .5], ['paprat', 0], ['gljive', 0], ['paprat', 0], ['kamen2', 0], ['nadgrobnik', .4]] }[tip];
  for (const s of n.sobe) {
    const p = []; for (let z = s.z - s.rz; z <= s.z + s.rz; z++) for (let x = s.x - s.rx; x <= s.x + s.rx; x++) if (c[x + z * w] === POLJE.pod && put[x + z * w] >= 2.9) { let uz = 0; for (const [i, j] of [[-1, 0], [0, -1], [1, 0], [0, 1]]) if (!jeste(x + i, z + j)) uz++; p.push({ x, z, uz }); }
    let broj = 0; const naj = Math.round(s.rx * s.rz / 4.2) + 2;
    for (const q of R.promesaj(p).sort((a, b) => !!b.uz - !!a.uz)) { if (broj >= naj) break; let [ime, r] = R.izbor(S); if (!q.uz && r > .3) [ime, r] = ['sljunak', 0]; const x = q.x + .5, z = q.z + .5, m = r ? r + .55 : .8; if (!sme(x, z, m)) continue; broj++;
      const pr = dodaj(ime, x, z, { r, mesta: m, s: R.opseg(.88, 1.15), ugao: ['klupa', 'sarkofag'].includes(ime) ? (R.sansa(.5) ? 0 : Math.PI / 2) : undefined });
      if (ime === 'svece') svetlo(x, .42, z, 'sveca', .8); if (ime === 'kandelabar') svetlo(x, 1.75 * pr.s, z, 'sveca', 1.1); if (ime === 'kristali') svetlo(x, .7, z, 'tirkiz', .8, 'kristal'); }
    // bar jedan plamen po sobi
    if (tip !== 'pecina' && !svetla.some(q => Math.abs(q.x - s.x) < s.rx + 2 && Math.abs(q.z - s.z) < s.rz + 2)) { const q = p.find(q => sme(q.x + .5, q.z + .5, .8)); if (q) { tip === 'suma' ? (dodaj('fenjer', q.x + .5, q.z + .5, { r: .15, ugao: 0 }), svetlo(q.x + .82, 1.42, q.z + .5, 'fenjer', 1.2)) : (dodaj('svece', q.x + .5, q.z + .5), svetlo(q.x + .5, .42, q.z + .5, 'sveca', .9)); } }
    if (s.uloga === 'gazda' || s.uloga === 'blago' || R.sansa(.55)) zraci.push({ x: s.x + .5 + R.opseg(-1, 1), z: s.z + .5 + R.opseg(-1, 1), s: s.uloga === 'gazda' ? 1.5 : R.opseg(.8, 1.2) });
  }
  for (const d of [-.85, .85]) { dodaj('svece', kov.x + d, kov.z - Math.abs(d) * .5, { mesta: .1 }); svetlo(kov.x + d, .42, kov.z - .45, 'sveca', .55); }
  // spoljni pojas: drveće i stenje rastu iz neprohodnih polja
  if (tip === 'suma') {
    const rub = []; for (let z = 2; z < h - 2; z++) for (let x = 2; x < w - 2; x++) { if (c[x + z * w] !== POLJE.zid) continue; let d = 9; for (let j = -5; j <= 5; j++) for (let i = -5; i <= 5; i++) if (x + i >= 0 && x + i < w && z + j >= 0 && z + j < h && c[x + i + (z + j) * w] !== POLJE.zid) d = Math.min(d, Math.hypot(i, j)); if (d < 5.5) rub.push([x + .5, z + .5, d]); }
    for (const [x, z, d] of R.promesaj(rub)) if (d >= 1.4 && R.sansa(.6) && sme(x, z, 1.15)) dodaj(R.izbor(['stablo1', 'stablo1', 'stablo2', 'suvo']), x, z, { s: R.opseg(.9, 1.35), mesta: 1.15 });
    for (const [x, z, d] of rub) if (d < 3.6 && R.sansa(.34) && sme(x, z, .3)) dodaj(R.izbor(['paprat', 'paprat', 'paprat', 'paprat', 'kamen1', 'kamen3', 'panj', 'gljive']), x, z, { s: R.opseg(.7, 1.2), mesta: .35 });
  }
  if (tip === 'pecina') for (let z = 2; z < h - 2; z++) for (let x = 2; x < w - 2; x++) { if (c[x + z * w] !== POLJE.zid || !R.sansa(.13)) continue; if (![[1, 0], [0, 1], [-1, 0], [0, -1]].some(([i, j]) => c[x + i + (z + j) * w] !== POLJE.zid)) continue; if (visinaZida(n, x, z) < .3) dodaj(R.izbor(['kamen1', 'kamen3', 'kristali']), x + .5, z + .5, { s: R.opseg(.5, .8), mesta: .3 }); }
  if (tip === 'suma' || tip === 'tamnica') { // fenjeri na uglovima mosta
    let k = 0; for (const v of n.veze) { const i = v.put.findIndex((p, i) => i && c[p.x + p.z * w] === POLJE.most && c[v.put[i - 1].x + v.put[i - 1].z * w] !== POLJE.most); if (i < 0 || k++ > 2) continue; const p = v.put[i - 1], q = v.put[i], nx = q.z - p.z, nz = q.x - p.x, R1 = v.r + .32; for (const s of [-1, 1]) { const x = p.x + .5 + nx * R1 * s, z = p.z + .5 + nz * R1 * s; if (!jeste(Math.floor(x), Math.floor(z))) continue; dodaj('fenjer', x, z, { r: .1, ugao: 0, mesta: .3 }); svetlo(x + .32, 1.42, z, 'fenjer', 1); } }
  }
  for (const s of n.stubovi) P.push({ ime: 'stub', x: s.x + .5, z: s.z + .5, ugao: 0, s: 1, r: 0, y: 0 });
  // okno usred tamnice: skok na sledeći sprat
  let okno = null; if (tip === 'tamnica') { let m = 1e9; for (let z = 1; z < h - 1; z++) for (let x = 1; x < w - 1; x++) if (c[x + z * w] === POLJE.bezdan) for (const [i, j] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) if (c[x + i + (z + j) * w] === POLJE.most) { const b = n.sobe[1], d = Math.hypot(x - b.x, z - b.z); if (d < m) { m = d; okno = { x: x + i + .5, z: z + j + .5, sx: x + .5 - i * .5, sz: z + .5 - j * .5 }; } } }
  return { predmeti: P, svetla, zidovi, zraci, kapije, stepenice, kovceg: kov, okno, kisa: tip === 'suma' };
}
