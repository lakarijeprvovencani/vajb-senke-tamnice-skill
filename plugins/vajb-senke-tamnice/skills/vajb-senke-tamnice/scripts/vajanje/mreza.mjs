// Polje → glatka mreža (surface nets), težine kostiju, senčenje pregiba i zapis u .bin
import { gzipSync } from 'node:zlib';
import { writeFileSync } from 'node:fs';
import { matrica, mnozi, matmat, steg } from './polje.mjs';

export const VRSTA = { tkanina: 0, koza: 1, metal: 2, put: 3, kost: 4, krzno: 5, sjaj: 6, hitin: 7, kamen: 8, drvo: 9 };
const OSN = { tkanina: [.86, 0], koza: [.62, 0], metal: [.36, 1], put: [.55, 0], kost: [.7, 0], krzno: [.8, 0], sjaj: [.25, 0], hitin: [.3, .15], kamen: [.88, 0], drvo: [.8, 0] };
export const heks = h => [(h >> 16 & 255) / 255, (h >> 8 & 255) / 255, (h & 255) / 255];

function mreza(f, [ax, ay, az, bx, by, bz], h) {
  const nx = Math.ceil((bx - ax) / h) + 2, ny = Math.ceil((by - ay) / h) + 2, nz = Math.ceil((bz - az) / h) + 2;
  const B = 5, sx = nx + 1, sy = ny + 1, V = new Float32Array(sx * sy * (nz + 1)).fill(1);
  const id = (i, j, k) => i + sx * (j + sy * k), R = B * h * 0.5 * 1.7321;
  const zivi = [];
  // grubi prolaz: preskoči blokove daleko od površine
  for (let k = 0; k <= nz; k += B) for (let j = 0; j <= ny; j += B) for (let i = 0; i <= nx; i += B) {
    const d = f(ax + (i + B / 2) * h, ay + (j + B / 2) * h, az + (k + B / 2) * h);
    const van = Math.abs(d) > R * 1.7 + 0.035;
    if (!van) zivi.push([i, j, k]);
    for (let c = k; c < Math.min(k + B, nz + 1); c++) for (let b = j; b < Math.min(j + B, ny + 1); b++) for (let a = i; a < Math.min(i + B, nx + 1); a++)
      V[id(a, b, c)] = van ? d : f(ax + a * h, ay + b * h, az + c * h);
  }
  const P = [], I = [], ver = new Map(), E = [];
  for (let a = 0; a < 8; a++) for (let q = 0; q < 3; q++) if (!(a >> q & 1)) E.push([a, a | 1 << q]);
  for (const [oi, oj, ok] of zivi) for (let k = Math.max(ok - 1, 0); k < Math.min(ok + B, nz); k++) for (let j = Math.max(oj - 1, 0); j < Math.min(oj + B, ny); j++) for (let i = Math.max(oi - 1, 0); i < Math.min(oi + B, nx); i++) {
    const c = id(i, j, k); if (ver.has(c)) continue;
    const v = [V[c], V[c + 1], V[c + sx], V[c + sx + 1], V[c + sx * sy], V[c + sx * sy + 1], V[c + sx * sy + sx], V[c + sx * sy + sx + 1]];
    let m = 0; for (let q = 0; q < 8; q++) if (v[q] < 0) m |= 1 << q;
    if (!m || m === 255) continue;
    let X = 0, Y = 0, Z = 0, n = 0;
    for (const [a, b] of E) if ((v[a] < 0) !== (v[b] < 0)) {
      const t = v[a] / (v[a] - v[b]);
      X += (a & 1) + ((b & 1) - (a & 1)) * t; Y += (a >> 1 & 1) + ((b >> 1 & 1) - (a >> 1 & 1)) * t; Z += (a >> 2) + ((b >> 2) - (a >> 2)) * t; n++;
    }
    ver.set(c, P.length / 3); P.push(ax + (i + X / n) * h, ay + (j + Y / n) * h, az + (k + Z / n) * h);
  }
  const kvad = (a, b, c, d, o) => { if (a === undefined || b === undefined || c === undefined || d === undefined) return; o ? I.push(a, c, b, a, d, c) : I.push(a, b, c, a, c, d); };
  for (const c of ver.keys()) {
    const i = c % sx, j = Math.floor(c / sx) % sy, k = Math.floor(c / (sx * sy)), s = V[c] < 0;
    if (j && k && i < nx && s !== V[c + 1] < 0) kvad(ver.get(c), ver.get(c - sx), ver.get(c - sx - sx * sy), ver.get(c - sx * sy), !s);
    if (i && k && j < ny && s !== V[c + sx] < 0) kvad(ver.get(c), ver.get(c - sx * sy), ver.get(c - 1 - sx * sy), ver.get(c - 1), !s);
    if (i && j && k < nz && s !== V[c + sx * sy] < 0) kvad(ver.get(c), ver.get(c - 1), ver.get(c - 1 - sx), ver.get(c - sx), !s);
  }
  return { P, I };
}

// Kosti: {ime, rod, poz, rep, r, rot?}. rot je mirni ugao; poze zadaju apsolutni lokalni ugao.
export function skelet(kosti) {
  const po = {}; kosti.forEach((k, i) => { k.i = i; po[k.ime] = k; });
  for (const k of kosti) {
    k.R = matmat(k.rod ? po[k.rod].R : matrica(0, 0, 0), matrica(...(k.rot || [0, 0, 0])));
    k.rep ||= k.poz; k.r ||= 0.05;
  }
  return po;
}
const odDuzi = (k, x, y, z) => {
  const b = [k.rep[0] - k.poz[0], k.rep[1] - k.poz[1], k.rep[2] - k.poz[2]], L = b[0] ** 2 + b[1] ** 2 + b[2] ** 2 || 1e-9;
  const t = steg(((x - k.poz[0]) * b[0] + (y - k.poz[1]) * b[1] + (z - k.poz[2]) * b[2]) / L);
  return Math.hypot(x - k.poz[0] - b[0] * t, y - k.poz[1] - b[1] * t, z - k.poz[2] - b[2] * t);
};

export function izvajaj(ime, { kosti, delovi, oznaka = {} }, kuda) {
  const t0 = Date.now(), po = skelet(kosti || [{ ime: 'koren', poz: [0, 0, 0] }]); kosti = Object.values(po);
  const P = [], N = [], C = [], M = [], SI = [], SW = [], I = [];
  const svetski = delovi.filter(d => !d.okvir && d.senka !== false).map(d => ({ f: d.f, k: d.kut }));
  for (const d of delovi) {
    const vr = d.m || 'tkanina', [gr, me] = OSN[vr], osn = Array.isArray(d.boja) ? d.boja : typeof d.boja === 'number' ? heks(d.boja) : null;
    const { P: p, I: idx } = mreza(d.f, d.kut, d.rez || 0.011), baza = P.length / 3, e = d.oss || 0.0025, f = d.f;
    const ok = d.okvir && po[d.okvir], kand = (d.kosti || []).map(n => { if (!po[n]) throw new Error(`${ime}: nema kosti ${n}`); return po[n]; });
    if (!p.length) console.warn('PRAZAN DEO', ime, d.ime || vr);
    for (let v = 0; v < p.length; v += 3) {
      let x = p[v], y = p[v + 1], z = p[v + 2], g;
      for (let it = 0; it < 2; it++) {
        g = [f(x + e, y, z) - f(x - e, y, z), f(x, y + e, z) - f(x, y - e, z), f(x, y, z + e) - f(x, y, z - e)];
        const L = Math.hypot(...g) || 1; const s = steg(f(x, y, z) / Math.max(L / (2 * e), .4), -0.006, 0.006); g = g.map(q => q / L);
        if (!it) { x -= g[0] * s; y -= g[1] * s; z -= g[2] * s; }
      }
      // zaklonjenost i oštrina ivice
      let ao = 0; const izv = ok ? [{ f }] : svetski;
      for (const [r, w] of [[.012, .3], [.035, .3], [.09, .25], [.2, .15]]) {
        const X = x + g[0] * r, Y = y + g[1] * r, Z = z + g[2] * r; let m = r;
        for (const s of izv) { if (s.k && (X < s.k[0] - r || X > s.k[3] + r || Y < s.k[1] - r || Y > s.k[4] + r || Z < s.k[2] - r || Z > s.k[5] + r)) continue; const q = s.f(X, Y, Z); if (q < m) m = q; }
        ao += w * steg(m / r);
      }
      const c = 0.008; const iv = steg((f(x + c, y, z) + f(x - c, y, z) + f(x, y + c, z) + f(x, y - c, z) + f(x, y, z + c) + f(x, y, z - c)) / (6 * c) * 3.2 - .15, -1, 1);
      let b = osn, G = gr, ME = me, em = 0, V2 = VRSTA[vr];
      if (typeof d.boja === 'function') { const o = d.boja(x, y, z, g, ao, iv); if (Array.isArray(o)) b = o; else if (typeof o === 'number') b = heks(o); else { b = typeof o.c === 'number' ? heks(o.c) : o.c; G = o.g ?? G; ME = o.me ?? ME; em = o.em ?? 0; if (o.v) { V2 = VRSTA[o.v]; if (o.me === undefined) ME = OSN[o.v][1]; if (o.g === undefined) G = OSN[o.v][0]; } } }
      if (d.g !== undefined) G = d.g; if (d.em) em = d.em;
      const osv = 1 + iv * (V2 === 2 ? .55 : .22); b = b.map(q => steg(q * osv));
      if (V2 === 2) G = steg(G - iv * .12, .08, 1);
      let w;
      if (ok) w = [[ok.i, 1]];
      else if (d.tezine) w = Object.entries(d.tezine(x, y, z)).map(([n, q]) => [po[n].i, q]);
      else if (kand.length) w = kand.map(k => [k.i, 1 / (Math.max(odDuzi(k, x, y, z) - k.r * .5, 0) + .012) ** (d.ostrina || 4)]);
      else w = [[0, 1]];
      w.sort((a, b) => b[1] - a[1]); w = w.slice(0, 4); const S = w.reduce((s, q) => s + q[1], 0) || 1;
      let tezb = w.map(q => Math.round(q[1] / S * 255)); tezb[0] += 255 - tezb.reduce((a, b) => a + b, 0);
      for (let q = 0; q < 4; q++) { SI.push(w[q]?.[0] ?? 0); SW.push(tezb[q] ?? 0); }
      if (ok) { const q = mnozi(ok.R, [x, y, z]); x = q[0] + ok.poz[0]; y = q[1] + ok.poz[1]; z = q[2] + ok.poz[2]; g = mnozi(ok.R, g); }
      P.push(x, y, z); N.push(...g.map(q => Math.round(q * 127)));
      C.push(...b.map(q => Math.round(q * 255)), Math.round(steg(ao) * 255));
      M.push(Math.round(G * 255), Math.round(ME * 255), Math.round(steg(em) * 255), V2 * 20);
    }
    for (const i of idx) I.push(i + baza);
  }
  const gz = upisi(`${kuda}/${ime}.bin`, { P, N, C, M, SI, SW, I, kosti, oznaka }), n = P.length / 3;
  console.log(ime.padEnd(16), n, 'temena', I.length / 3, 'trouglova', (gz.length / 1024).toFixed(0) + ' KB', Date.now() - t0 + ' ms');
}

// .bin: gzip( dužina zaglavlja, JSON, pa kolone razdvojene po bajtovima )
export function upisi(putanja, { P, N, C, M, SI, SW, I, kosti, oznaka }) {
  const n = P.length / 3, mi = [1e9, 1e9, 1e9], ma = [-1e9, -1e9, -1e9];
  P.forEach((v, i) => { mi[i % 3] = Math.min(mi[i % 3], v); ma[i % 3] = Math.max(ma[i % 3], v); });
  const Q = new Uint16Array(n * 3), pr = [0, 0, 0]; // delta zapis se bolje pakuje
  for (let i = 0; i < n * 3; i++) { const q = Math.round((P[i] - mi[i % 3]) / (ma[i % 3] - mi[i % 3] || 1) * 65535); Q[i] = q - pr[i % 3]; pr[i % 3] = q; }
  const D = new Int32Array(I.length); let l = 0; I.forEach((v, i) => { D[i] = v - l; l = v; });
  const razdvoji = (a, k) => { const u = new Uint8Array(a.buffer, a.byteOffset, a.byteLength), b = a.BYTES_PER_ELEMENT, m = a.length / k, o = new Uint8Array(u.length); let q = 0; for (let c = 0; c < k; c++) for (let y = 0; y < b; y++) for (let i = 0; i < m; i++) o[q++] = u[(i * k + c) * b + y]; return o; };
  const blok = [razdvoji(Q, 3), razdvoji(Int8Array.from(N), 3), razdvoji(Uint8Array.from(C), 4), razdvoji(Uint8Array.from(M), 4), razdvoji(Uint8Array.from(SI), 4), razdvoji(Uint8Array.from(SW), 4), razdvoji(D, 1)];
  const zag = Buffer.from(JSON.stringify({ n, m: I.length, mi, ma, oznaka, kosti: kosti.map(k => ({ ime: k.ime, rod: k.rod, poz: k.poz, rot: k.rot })) }));
  const duzina = Buffer.alloc(4); duzina.writeUInt32LE(zag.length);
  const gz = gzipSync(Buffer.concat([duzina, zag, ...blok]), { level: 9 });
  writeFileSync(putanja, gz); return gz;
}
