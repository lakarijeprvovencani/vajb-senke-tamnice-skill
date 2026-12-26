// Kretanje i zaklon nad istom mrežom. Zid zaustavlja i telo i hitac; bezdan zaustavlja samo telo.
import { POLJE, hoda } from './nivo.js';
const polje = (n, x, z) => { const X = Math.floor(x), Z = Math.floor(z); return X < 0 || Z < 0 || X >= n.w || Z >= n.h ? POLJE.zid : n.c[X + Z * n.w]; };
export { polje };
// Prepreke van mreže: krugovi (predmeti, r) i duži (spuštene kapije)
export function pripremiPrepreke(n, predmeti) {
  const tela = predmeti.filter(p => p.r > 0), kante = new Map(), blok = new Uint8Array(n.w * n.h);
  for (const p of tela) for (let z = Math.floor(p.z - p.r - 1); z <= p.z + p.r + 1; z++) for (let x = Math.floor(p.x - p.r - 1); x <= p.x + p.r + 1; x++) { const k = x + z * n.w; if (!kante.has(k)) kante.set(k, []); kante.get(k).push(p); if (Math.hypot(x + .5 - p.x, z + .5 - p.z) < p.r + .35) blok[k] = 1; }
  return { kante, blok };
}
export const duz = (px, pz, a) => { const dx = a.x2 - a.x1, dz = a.z2 - a.z1, t = Math.max(0, Math.min(1, ((px - a.x1) * dx + (pz - a.z1) * dz) / (dx * dx + dz * dz))); return [a.x1 + dx * t, a.z1 + dz * t]; };
export function pomeri(S, t, dx, dz) {
  const n = S.nivo, L = Math.hypot(dx, dz), k = Math.max(1, Math.ceil(L / .22)); let udario = false;
  for (let i = 0; i < k; i++) {
    t.x += dx / k; t.z += dz / k;
    for (let q = 0; q < 2; q++) {
      const r = Math.min(t.r, .82);
      for (let z = Math.floor(t.z - r); z <= Math.floor(t.z + r); z++) for (let x = Math.floor(t.x - r); x <= Math.floor(t.x + r); x++) {
        if (x >= 0 && z >= 0 && x < n.w && z < n.h && hoda(n.c[x + z * n.w])) continue;
        const cx = Math.max(x, Math.min(x + 1, t.x)), cz = Math.max(z, Math.min(z + 1, t.z)); let ox = t.x - cx, oz = t.z - cz, d = Math.hypot(ox, oz);
        if (d >= r) continue; udario = true;
        if (d < 1e-5) { const L = [[t.x - x, -1, 0], [x + 1 - t.x, 1, 0], [t.z - z, 0, -1], [z + 1 - t.z, 0, 1]].filter(e => hoda(polje(n, x + .5 + e[1], z + .5 + e[2]))).sort((a, b) => a[0] - b[0])[0]; if (L) { t.x += L[1] * (L[0] + r); t.z += L[2] * (L[0] + r); } continue; }
        t.x += ox / d * (r - d); t.z += oz / d * (r - d);
      }
      const o = (x, z, R) => { const ox = t.x - x, oz = t.z - z, d = Math.hypot(ox, oz) || 1e-4, m = R + Math.min(t.r, .6); if (d < m) { t.x += ox / d * (m - d); t.z += oz / d * (m - d); udario = true; } };
      for (const p of S.prepreke.kante.get(Math.floor(t.x) + Math.floor(t.z) * n.w) || []) o(p.x, p.z, p.r);
      for (const g of S.kapije) { if (g.dole > 0) { const [x, z] = duz(t.x, t.z, g); o(x, z, .12); } o(g.x1, g.z1, .16); o(g.x2, g.z2, .16); }
    }
  }
  return udario;
}
// Koliko je metara slobodno u pravcu: DDA kroz mrežu, pa presek sa kapijama
export function zraka(S, ugao, x, z, domet) {
  const n = S.nivo, dx = Math.sin(ugao), dz = Math.cos(ugao); let X = Math.floor(x), Z = Math.floor(z), d = domet;
  const sx = Math.sign(dx) || 1, sz = Math.sign(dz) || 1, tx = Math.abs(1 / (dx || 1e-9)), tz = Math.abs(1 / (dz || 1e-9)); let mx = (sx > 0 ? X + 1 - x : x - X) * tx, mz = (sz > 0 ? Z + 1 - z : z - Z) * tz, t = 0;
  while (t < domet) { if (mx < mz) { t = mx; mx += tx; X += sx; } else { t = mz; mz += tz; Z += sz; } if (t >= domet) break; if (X < 0 || Z < 0 || X >= n.w || Z >= n.h || n.c[X + Z * n.w] === POLJE.zid) { d = t; break; } }
  for (const g of S.kapije) if (g.dole > 0) { const ex = g.x2 - g.x1, ez = g.z2 - g.z1, D = dx * ez - dz * ex; if (Math.abs(D) < 1e-6) continue; const a = ((g.x1 - x) * ez - (g.z1 - z) * ex) / D, b = ((g.x1 - x) * dz - (g.z1 - z) * dx) / D; if (a >= 0 && a < d && b >= 0 && b <= 1) d = a; }
  return Math.max(0, d);
}
export const vidi = (S, a, b) => { const d = Math.hypot(b.x - a.x, b.z - a.z); return zraka(S, Math.atan2(b.x - a.x, b.z - a.z), a.x, a.z, d) >= d - .01; };
export const slobodno = (S, i) => hoda(S.nivo.c[i]) && !S.prepreke.blok[i];
export function pravo(S, a, b, r = .4) { const d = Math.hypot(b.x - a.x, b.z - a.z), k = Math.ceil(d / .35), nx = (b.z - a.z) / (d || 1) * r, nz = -(b.x - a.x) / (d || 1) * r; for (let i = 1; i <= k; i++) { const x = a.x + (b.x - a.x) * i / k, z = a.z + (b.z - a.z) * i / k; for (const s of [-1, 0, 1]) { const X = Math.floor(x + nx * s), Z = Math.floor(z + nz * s); if (X < 0 || Z < 0 || X >= S.nivo.w || Z >= S.nivo.h || !slobodno(S, X + Z * S.nivo.w)) return false; } } return true; }
const SUS = [[1, 0, 10], [-1, 0, 10], [0, 1, 10], [0, -1, 10], [1, 1, 14], [1, -1, 14], [-1, 1, 14], [-1, -1, 14]];
// Polje daljina do junaka: jedna poplava služi svim neprijateljima
export function poljeDaljina(S, x, z, max = 26) {
  const n = S.nivo, D = new Int16Array(n.w * n.h).fill(-1), q = [Math.floor(x) + Math.floor(z) * n.w]; D[q[0]] = 0;
  for (let h = 0; h < q.length; h++) { const i = q[h]; if (D[i] >= max) continue; for (let s = 0; s < 4; s++) { const k = i + SUS[s][0] + SUS[s][1] * n.w; if (D[k] < 0 && slobodno(S, k)) { D[k] = D[i] + 1; q.push(k); } } }
  return D;
}
export function nizPolje(S, D, x, z) { const n = S.nivo, i = Math.floor(x) + Math.floor(z) * n.w; let b = D[i] < 0 ? 1e9 : D[i], o = null; for (const [a, c] of SUS) { const k = i + a + c * n.w; if (D[k] < 0 || D[k] >= b) continue; if (a && c && (D[i + a] < 0 || D[i + c * n.w] < 0)) continue; b = D[k] - (a && c ? .5 : 0); o = { x: Math.floor(x) + a + .5, z: Math.floor(z) + c + .5 }; } return o; }
// A* za klik-kretanje, pa izbacivanje suvišnih tačaka
export function put(S, od, doo) {
  const n = S.nivo, W = n.w, a = Math.floor(od.x) + Math.floor(od.z) * W; let b = Math.floor(doo.x) + Math.floor(doo.z) * W;
  if (!(b >= 0 && b < W * n.h) || !slobodno(S, b)) { let m = 40, k = -1; for (let j = -6; j <= 6; j++) for (let i = -6; i <= 6; i++) { const X = Math.floor(doo.x) + i, Z = Math.floor(doo.z) + j; if (X < 0 || Z < 0 || X >= W || Z >= n.h || !slobodno(S, X + Z * W)) continue; const d = i * i + j * j; if (d < m) { m = d; k = X + Z * W; } } if (k < 0) return []; b = k; doo = { x: k % W + .5, z: Math.floor(k / W) + .5 }; }
  if (pravo(S, od, doo)) return [{ x: doo.x, z: doo.z }];
  const g = new Map([[a, 0]]), rod = new Map(), red = [[0, a]], bx = b % W, bz = Math.floor(b / W), h = i => { const x = Math.abs(i % W - bx), z = Math.abs(Math.floor(i / W) - bz); return 10 * Math.max(x, z) + 4 * Math.min(x, z); }, zat = new Set();
  const push = e => { red.push(e); let i = red.length - 1; while (i) { const p = (i - 1) >> 1; if (red[p][0] <= red[i][0]) break; [red[p], red[i]] = [red[i], red[p]]; i = p; } }, pop = () => { const t = red[0], l = red.pop(); if (red.length) { red[0] = l; let i = 0; for (;;) { let c = 2 * i + 1; if (c >= red.length) break; if (c + 1 < red.length && red[c + 1][0] < red[c][0]) c++; if (red[i][0] <= red[c][0]) break; [red[i], red[c]] = [red[c], red[i]]; i = c; } } return t; };
  while (red.length && zat.size < 6000) { const [, i] = pop(); if (i === b) break; if (zat.has(i)) continue; zat.add(i); for (const [x, z, c] of SUS) { const k = i + x + z * W; if (!slobodno(S, k) || (x && z && (!slobodno(S, i + x) || !slobodno(S, i + z * W)))) continue; const uz = SUS.slice(0, 4).some(([p, q]) => !slobodno(S, k + p + q * W)) ? 6 : 0, t = g.get(i) + c + uz; if (t < (g.get(k) ?? 1e9)) { g.set(k, t); rod.set(k, i); push([t + h(k), k]); } } }
  if (!rod.has(b)) return []; const p = []; for (let i = b; i !== a; i = rod.get(i)) p.push({ x: i % W + .5, z: Math.floor(i / W) + .5 }); p.reverse(); p[p.length - 1] = { x: doo.x, z: doo.z };
  const o = []; let t = od; for (let i = 0; i < p.length; i++) if (i === p.length - 1 || !pravo(S, t, p[i + 1])) { o.push(p[i]); t = p[i]; } return o;
}
