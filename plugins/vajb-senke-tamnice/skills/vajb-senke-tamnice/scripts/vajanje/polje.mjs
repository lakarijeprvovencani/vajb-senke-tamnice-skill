// Polja rastojanja (SDF) kao obične funkcije (x,y,z) → metri. Negativno je unutra.
export const steg = (v, a = 0, b = 1) => v < a ? a : v > b ? b : v;
export const mek = (a, b, v) => { const t = steg((v - a) / (b - a)); return t * t * (3 - 2 * t); };
export const mix = (a, b, t) => a + (b - a) * t;
export const duz = (a, b, t) => [mix(a[0], b[0], t), mix(a[1], b[1], t), mix(a[2], b[2], t)];

export const sfera = (cx, cy, cz, r) => (x, y, z) => Math.sqrt((x - cx) ** 2 + (y - cy) ** 2 + (z - cz) ** 2) - r;
export const elips = (cx, cy, cz, a, b, c) => (x, y, z) => {
  const X = x - cx, Y = y - cy, Z = z - cz;
  const k0 = Math.sqrt((X / a) ** 2 + (Y / b) ** 2 + (Z / c) ** 2);
  const k1 = Math.sqrt((X / (a * a)) ** 2 + (Y / (b * b)) ** 2 + (Z / (c * c)) ** 2);
  return k1 < 1e-9 ? -Math.min(a, b, c) : k0 * (k0 - 1) / k1;
};
export const kapsula = (a, b, r1, r2 = r1) => {
  const [ax, ay, az] = a, bx = b[0] - ax, by = b[1] - ay, bz = b[2] - az, L = bx * bx + by * by + bz * bz || 1e-9;
  return (x, y, z) => {
    const px = x - ax, py = y - ay, pz = z - az;
    let t = (px * bx + py * by + pz * bz) / L; t = t < 0 ? 0 : t > 1 ? 1 : t;
    return Math.sqrt((px - bx * t) ** 2 + (py - by * t) ** 2 + (pz - bz * t) ** 2) - (r1 + (r2 - r1) * t);
  };
};
export const kutija = (cx, cy, cz, hx, hy, hz, r = 0.005) => (x, y, z) => {
  const X = Math.abs(x - cx) - hx + r, Y = Math.abs(y - cy) - hy + r, Z = Math.abs(z - cz) - hz + r;
  const mx = Math.max(X, 0), my = Math.max(Y, 0), mz = Math.max(Z, 0);
  return Math.sqrt(mx * mx + my * my + mz * mz) + Math.min(Math.max(X, Y, Z), 0) - r;
};
// Valjak oko ose Y
export const valjak = (cx, cy, cz, r, h, o = 0.004) => (x, y, z) => {
  const d = Math.sqrt((x - cx) ** 2 + (z - cz) ** 2) - r + o, e = Math.abs(y - cy) - h + o;
  const a = Math.max(d, 0), b = Math.max(e, 0);
  return Math.min(Math.max(d, e), 0) + Math.sqrt(a * a + b * b) - o;
};
export const torus = (cx, cy, cz, R, r, osa = 'y', rx = 1, rz = 1) => (x, y, z) => {
  let X = x - cx, Y = y - cy, Z = z - cz;
  if (osa === 'x') [X, Y] = [Y, X]; else if (osa === 'z') [Z, Y] = [Y, Z];
  X /= rx; Z /= rz;
  return (Math.sqrt((Math.sqrt(X * X + Z * Z) - R) ** 2 + Y * Y) - r) * Math.min(rx, rz, 1);
};
// Glatka cev kroz tačke [x,y,z,r]
export const cev = (t, k = 0.012) => {
  const d = []; for (let i = 0; i < t.length - 1; i++) d.push(kapsula(t[i], t[i + 1], t[i][3], t[i + 1][3]));
  return d.length === 1 ? d[0] : stopi(k, ...d);
};
// Kriva kroz kontrolne tačke sa n uzoraka (Catmull–Rom), za rogove, repove i pramenove
export const kriva = (t, n = 10) => {
  const o = [], g = i => t[steg(i, 0, t.length - 1)];
  for (let s = 0; s <= n; s++) {
    const u = s / n * (t.length - 1), i = Math.min(Math.floor(u), t.length - 2), f = u - i;
    const a = g(i - 1), b = g(i), c = g(i + 1), d = g(i + 2);
    o.push(b.map((_, k) => 0.5 * (2 * b[k] + (c[k] - a[k]) * f + (2 * a[k] - 5 * b[k] + 4 * c[k] - d[k]) * f * f + (3 * b[k] - a[k] - 3 * c[k] + d[k]) * f ** 3)));
  }
  return o;
};
export const spoj = (...f) => (x, y, z) => { let m = 1e9; for (let i = 0; i < f.length; i++) { const d = f[i](x, y, z); if (d < m) m = d; } return m; };
export const smin = (a, b, k) => { const h = Math.max(k - Math.abs(a - b), 0) / k; return Math.min(a, b) - h * h * k * 0.25; };
export const smax = (a, b, k) => -smin(-a, -b, k);
export const stopi = (k, ...f) => (x, y, z) => { let m = f[0](x, y, z); for (let i = 1; i < f.length; i++) m = smin(m, f[i](x, y, z), k); return m; };
export const oduzmi = (a, b, k = 0.01) => (x, y, z) => smax(a(x, y, z), -b(x, y, z), k);
export const presek = (a, b, k = 0.006) => (x, y, z) => smax(a(x, y, z), b(x, y, z), k);
export const ljuska = (f, t) => (x, y, z) => Math.abs(f(x, y, z)) - t;
export const naduj = (f, r) => (x, y, z) => f(x, y, z) - r;
export const par = f => (x, y, z) => f(Math.abs(x), y, z);
export const izboci = (f, d) => (x, y, z) => { const v = f(x, y, z); return v > 0.12 || v < -0.12 ? v : v - d(x, y, z); };
export const razmera = (f, sx, sy, sz, cx = 0, cy = 0, cz = 0) => { const m = Math.min(sx, sy, sz); return (x, y, z) => f((x - cx) / sx + cx, (y - cy) / sy + cy, (z - cz) / sz + cz) * m; };
export const pomeri = (f, dx, dy, dz) => (x, y, z) => f(x - dx, y - dy, z - dz);
// Okreni polje oko tačke c za uglove XYZ (rad)
export const okreni = (f, rx, ry, rz, c = [0, 0, 0]) => {
  const m = matrica(rx, ry, rz);
  return (x, y, z) => { const X = x - c[0], Y = y - c[1], Z = z - c[2];
    return f(m[0] * X + m[3] * Y + m[6] * Z + c[0], m[1] * X + m[4] * Y + m[7] * Z + c[1], m[2] * X + m[5] * Y + m[8] * Z + c[2]); };
};
// Rotaciona matrica (po redovima) R = Rx·Ry·Rz, isti red kao Euler 'XYZ'
export function matrica(x, y, z) {
  const a = Math.cos(x), b = Math.sin(x), c = Math.cos(y), d = Math.sin(y), e = Math.cos(z), f = Math.sin(z);
  return [c * e, -c * f, d, a * f + b * e * d, a * e - b * f * d, -b * c, b * f - a * e * d, b * e + a * f * d, a * c];
}
export const mnozi = (m, v) => [m[0] * v[0] + m[1] * v[1] + m[2] * v[2], m[3] * v[0] + m[4] * v[1] + m[5] * v[2], m[6] * v[0] + m[7] * v[1] + m[8] * v[2]];
export const matmat = (A, B) => [0, 1, 2].flatMap(r => [0, 1, 2].map(c => A[r * 3] * B[c] + A[r * 3 + 1] * B[3 + c] + A[r * 3 + 2] * B[6 + c]));

// ── šum ──
const hes = (x, y, z) => { let h = Math.imul(x, 374761393) ^ Math.imul(y, 668265263) ^ Math.imul(z, 2147483647 - 1274126177); h = Math.imul(h ^ (h >>> 13), 1274126177); return ((h ^ (h >>> 16)) >>> 0) / 4294967296; };
export function sum(x, y, z = 0) {
  const X = Math.floor(x), Y = Math.floor(y), Z = Math.floor(z); let a = x - X, b = y - Y, c = z - Z;
  a = a * a * (3 - 2 * a); b = b * b * (3 - 2 * b); c = c * c * (3 - 2 * c);
  const l = (p, q, t) => p + (q - p) * t;
  return l(l(l(hes(X, Y, Z), hes(X + 1, Y, Z), a), l(hes(X, Y + 1, Z), hes(X + 1, Y + 1, Z), a), b),
    l(l(hes(X, Y, Z + 1), hes(X + 1, Y, Z + 1), a), l(hes(X, Y + 1, Z + 1), hes(X + 1, Y + 1, Z + 1), a), b), c) * 2 - 1;
}
export const oblak = (x, y, z, n = 4) => { let s = 0, a = 0.5; for (let i = 0; i < n; i++) { s += a * sum(x, y, z); x = x * 2.03 + 11.7; y = y * 2.03 + 3.1; z = z * 2.03 + 7.9; a *= 0.5; } return s; };
export const greben = (x, y, z, n = 4) => { let s = 0, a = 0.5; for (let i = 0; i < n; i++) { s += a * (1 - Math.abs(sum(x, y, z))); x = x * 2.1 + 5; y = y * 2.1 + 9; z = z * 2.1; a *= 0.5; } return s; };

// ── tkanina ──
// Konusni omotač sa naborima. rub = poluprečnici [vrh x, vrh z, dno x, dno z]
export const suknja = ({ y0, y1, rub, cx = 0, cz0 = 0, cz1 = 0, n = 14, dub = 0.02, deb = 0.007, prorez = 0, ugao = 0, luk = Math.PI, krzav = 0, faza = 0, zvono = 1 }) => (x, y, z) => {
  const t = steg((y1 - y) / (y1 - y0)), s = Math.pow(t, zvono);
  const a = mix(rub[0], rub[2], s), b = mix(rub[1], rub[3], s), X = x - cx, Z = z - mix(cz0, cz1, t);
  const k = Math.atan2(X, Z), q = Math.sqrt((X / a) ** 2 + (Z / b) ** 2);
  const nab = dub * mek(0, 0.8, t) * (Math.sin(k * n + faza + 1.3 * Math.sin(k * 3 + 2 * t)) * 0.7 + 0.5 * Math.sin(k * n * 0.47 + 2.1 + t * 2));
  let d = Math.abs((q - 1) * Math.min(a, b) - nab) - deb * (1 + 0.45 * mek(.3, .9, t) + 0.35 * mek(0.93, 1, t));
  const dno = y0 + (krzav ? krzav * (sum(k * 5, 3.7, faza) + 0.6 * sum(k * 17, 1.1, faza)) : 0);
  d = smax(d, dno - y, 0.008); d = smax(d, y - y1, 0.008);
  let u = Math.abs(k - ugao); if (u > Math.PI) u = 2 * Math.PI - u;
  if (prorez) d = smax(d, (prorez * (0.35 + 0.65 * t) - u) * q * Math.min(a, b), 0.01);
  if (luk < Math.PI) d = smax(d, (u - luk) * q * Math.min(a, b), 0.01);
  return d * 0.8;
};
