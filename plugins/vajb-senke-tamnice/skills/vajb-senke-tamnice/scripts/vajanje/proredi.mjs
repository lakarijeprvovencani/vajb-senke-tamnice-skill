// node proredi.mjs ulaz.bin izlaz.bin brojTrouglova   Kvadrična proredba: zadržava postojeća temena, pa boja, materijal i težine kostiju ostaju tačni.
import { readFileSync } from 'node:fs'; import { gunzipSync } from 'node:zlib'; import { pathToFileURL } from 'node:url'; import { upisi } from './mreza.mjs';
export function procitaj(f) {
  const b = gunzipSync(readFileSync(f)), L = b.readUInt32LE(0), z = JSON.parse(b.subarray(4, 4 + L)); let p = 4 + L; const { n, m, mi, ma } = z;
  const uzmi = (T, k, br) => { const B = T.BYTES_PER_ELEMENT, o = new Uint8Array(br * k * B); for (let c = 0; c < k; c++) for (let y = 0; y < B; y++) for (let i = 0; i < br; i++) o[(i * k + c) * B + y] = b[p++]; return new T(o.buffer); };
  const q = uzmi(Uint16Array, 3, n), P = new Float64Array(n * 3), s = [0, 0, 0]; for (let i = 0; i < n * 3; i++) { const c = i % 3; s[c] = (s[c] + q[i]) & 65535; P[i] = mi[c] + (ma[c] - mi[c]) * s[c] / 65535; }
  const N = uzmi(Int8Array, 3, n), C = uzmi(Uint8Array, 4, n), M = uzmi(Uint8Array, 4, n), SI = uzmi(Uint8Array, 4, n), SW = uzmi(Uint8Array, 4, n), d = uzmi(Int32Array, 1, m), I = new Uint32Array(m); let l = 0; for (let i = 0; i < m; i++) I[i] = l += d[i];
  return { n, P, N, C, M, SI, SW, I, kosti: z.kosti, oznaka: z.oznaka };
}
export function proredi(g, cilj) {
  const { P, C, M, N } = g, n = g.n, T = [...Array(g.I.length / 3)].map((_, i) => ({ v: [g.I[i * 3], g.I[i * 3 + 1], g.I[i * 3 + 2]], e: [0, 0, 0], m: 0, mrtav: false })), Q = new Float64Array(n * 10);
  const nor = (a, b, c) => { const x = P[b * 3] - P[a * 3], y = P[b * 3 + 1] - P[a * 3 + 1], z = P[b * 3 + 2] - P[a * 3 + 2], u = P[c * 3] - P[a * 3], v = P[c * 3 + 1] - P[a * 3 + 1], w = P[c * 3 + 2] - P[a * 3 + 2], X = y * w - z * v, Y = z * u - x * w, Z = x * v - y * u, L = Math.hypot(X, Y, Z) || 1e-12; return [X / L, Y / L, Z / L, L]; };
  for (const t of T) { const [a, b, c, L] = nor(...t.v), d = -(a * P[t.v[0] * 3] + b * P[t.v[0] * 3 + 1] + c * P[t.v[0] * 3 + 2]), q = [a * a, a * b, a * c, a * d, b * b, b * c, b * d, c * c, c * d, d * d], w = Math.min(1, L * 2e4); for (const v of t.v) for (let i = 0; i < 10; i++) Q[v * 10 + i] += q[i] * w; }
  const gr = (i, a, b) => { const x = P[i * 3], y = P[i * 3 + 1], z = P[i * 3 + 2], q = k => Q[a * 10 + k] + Q[b * 10 + k]; return q(0) * x * x + 2 * q(1) * x * y + 2 * q(2) * x * z + 2 * q(3) * x + q(4) * y * y + 2 * q(5) * y * z + 2 * q(6) * y + q(7) * z * z + 2 * q(8) * z + q(9); };
  const osob = (a, b) => { let d = 0; for (let k = 0; k < 3; k++) d += (C[a * 4 + k] - C[b * 4 + k]) ** 2 + (M[a * 4 + k] - M[b * 4 + k]) ** 2 * .5; const L2 = (P[a * 3] - P[b * 3]) ** 2 + (P[a * 3 + 1] - P[b * 3 + 1]) ** 2 + (P[a * 3 + 2] - P[b * 3 + 2]) ** 2; const c = (N[a * 3] * N[b * 3] + N[a * 3 + 1] * N[b * 3 + 1] + N[a * 3 + 2] * N[b * 3 + 2]) / 16129; return (d / 65025 * .12 + (1 - c) * .06 + .004 + (M[a * 4 + 3] !== M[b * 4 + 3] ? .3 : 0)) * L2; };
  const cena = (a, b) => { const o = osob(a, b); return Math.min(Math.abs(gr(a, a, b)), Math.abs(gr(b, a, b))) + o; };
  // rubna temena se ne pomeraju
  const iv = new Map(); for (const t of T) for (let k = 0; k < 3; k++) { const a = t.v[k], b = t.v[(k + 1) % 3], q = a < b ? a * n + b : b * n + a; iv.set(q, (iv.get(q) || 0) + 1); } const rub = new Uint8Array(n); for (const [q, c] of iv) if (c !== 2) { rub[Math.floor(q / n)] = rub[q % n] = 1; } iv.clear();
  let zivih = T.length, L = T; const zig = new Int32Array(n);
  for (const t of T) for (let k = 0; k < 3; k++) t.e[k] = cena(t.v[k], t.v[(k + 1) % 3]);
  for (let it = 0; it < 140 && zivih > cilj; it++) {
    L = L.filter(t => !t.mrtav); const sus = Array.from({ length: n }, () => null); for (const t of L) for (const v of t.v) (sus[v] ??= []).push(t); zig.fill(0);
    const prag = 1e-10 * (it + 3) ** 3.6;
    for (const t of L) { if (t.mrtav || zivih <= cilj) continue; for (let k = 0; k < 3; k++) { if (t.e[k] > prag) continue; let a = t.v[k], b = t.v[(k + 1) % 3]; if (zig[a] || zig[b] || a === b || rub[a] || rub[b]) continue; if (Math.abs(gr(b, a, b)) < Math.abs(gr(a, a, b))) [a, b] = [b, a]; // b → a
      let lose = false; const A = new Set(sus[a].flatMap(q => q.v)), zaj = new Set(sus[b].flatMap(q => q.v).filter(v => v !== a && v !== b && A.has(v))); if (zaj.size !== 2) continue;
      for (const q of sus[b]) { if (q.mrtav || q.v.includes(a)) continue; const o = nor(...q.v), m = nor(...q.v.map(v => v === b ? a : v)); if (o[0] * m[0] + o[1] * m[1] + o[2] * m[2] < .35 || m[3] < 1e-10) { lose = true; break; } } if (lose) continue;
      for (const q of sus[b]) { if (q.mrtav) continue; if (q.v.includes(a)) { q.mrtav = true; zivih--; } else q.v = q.v.map(v => v === b ? a : v); } for (let i = 0; i < 10; i++) Q[a * 10 + i] += Q[b * 10 + i]; for (const q of [...sus[a], ...sus[b]]) for (const v of q.v) zig[v] = 1; zig[a] = zig[b] = 1;
      for (const q of [...sus[a], ...sus[b]]) if (!q.mrtav) for (let j = 0; j < 3; j++) q.e[j] = cena(q.v[j], q.v[(j + 1) % 3]); break; } }
  }
  L = L.filter(t => !t.mrtav); const nov = new Int32Array(n).fill(-1), red = [], I = []; for (const t of L) for (const v of t.v) { if (nov[v] < 0) { nov[v] = red.length; red.push(v); } I.push(nov[v]); }
  const uz = (A, k) => { const o = new Array(red.length * k); red.forEach((v, i) => { for (let j = 0; j < k; j++) o[i * k + j] = A[v * k + j]; }); return o; };
  return { P: uz(P, 3), N: uz(N, 3), C: uz(C, 4), M: uz(M, 4), SI: uz(g.SI, 4), SW: uz(g.SW, 4), I, kosti: g.kosti, oznaka: g.oznaka };
}
if (import.meta.url === pathToFileURL(process.argv[1]).href) { const [, , a, b, c] = process.argv, t = Date.now(), g = procitaj(a), r = +c < g.I.length / 3 ? proredi(g, +c) : { ...g, P: [...g.P], N: [...g.N], C: [...g.C], M: [...g.M], SI: [...g.SI], SW: [...g.SW], I: [...g.I] }, z = upisi(b, r); console.log(a.split('/').pop(), g.I.length / 3, '→', r.I.length / 3, (z.length / 1024).toFixed(0) + ' KB', Date.now() - t + ' ms'); }
