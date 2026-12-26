// Imenovani tokovi slučajnih brojeva. Isti identitet + isto ime toka = isti niz, bez obzira na ostale tokove.
export function tok(identitet, ime) {
  const s = `${JSON.stringify(identitet)}#${ime}`; let a = 2166136261, b = 0x9e3779b9;
  for (let i = 0; i < s.length; i++) { const k = s.charCodeAt(i); a = Math.imul(a ^ k, 16777619); b = Math.imul(b ^ (k + (a >>> 7)), 0x85ebca6b); }
  a >>>= 0; b >>>= 0;
  const sledeci = () => { a = (a + 0x6d2b79f5) >>> 0; let t = Math.imul(a ^ (a >>> 15) ^ b, 1 | a); t ^= t + Math.imul(t ^ (t >>> 7), 61 | t); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
  sledeci(); sledeci();
  return { r: sledeci, ceo: (n, m) => m === undefined ? Math.floor(sledeci() * n) : n + Math.floor(sledeci() * (m - n + 1)), opseg: (n, m) => n + sledeci() * (m - n), sansa: p => sledeci() < p, izbor: l => l[Math.floor(sledeci() * l.length)],
    promesaj(l) { l = [...l]; for (let i = l.length - 1; i > 0; i--) { const j = Math.floor(sledeci() * (i + 1)); [l[i], l[j]] = [l[j], l[i]]; } return l; } };
}
