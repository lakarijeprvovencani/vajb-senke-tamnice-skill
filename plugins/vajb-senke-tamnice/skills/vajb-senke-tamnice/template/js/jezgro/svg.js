// Tlocrt sprata iz iste mreže koju koriste kolizija i mapa. Radi u pregledaču i u Node-u.
import { POLJE, IMENA } from './nivo.js';
const BOJA = { ulaz: '#5a6a8a', izlaz: '#4a90d0', gazda: '#b0382c', blago: '#d0a030' };
export function tlocrt(n, izvestaj, k = 12) {
  const { w, h, c } = n, o = [`<svg xmlns="http://www.w3.org/2000/svg" width="${w * k}" height="${h * k + 34}" viewBox="0 0 ${w * k} ${h * k + 34}" font-family="Georgia,serif"><rect width="100%" height="100%" fill="#07080c"/>`], red = (v, b) => { for (let z = 0; z < h; z++) for (let x = 0; x < w; x++) if (c[x + z * w] === v) { let d = 1; while (x + d < w && c[x + d + z * w] === v) d++; o.push(`<rect x="${x * k}" y="${z * k}" width="${d * k}" height="${k}" fill="${b}"/>`); x += d - 1; } };
  red(POLJE.pod, '#4a4438'); red(POLJE.bezdan, '#123440'); red(POLJE.most, '#8a6434');
  for (const s of n.sobe) o.push(`<rect x="${(s.x - s.rx) * k}" y="${(s.z - s.rz) * k}" width="${(2 * s.rx + 1) * k}" height="${(2 * s.rz + 1) * k}" fill="none" stroke="${BOJA[s.uloga] || '#77705e'}" stroke-dasharray="4 3"/><text x="${(s.x + .5) * k}" y="${(s.z + .7) * k}" fill="#f0e4c4" font-size="${k}" text-anchor="middle">${s.id} ${s.uloga || ''}</text>`);
  for (const v of n.veze) o.push(`<polyline points="${v.put.map(p => `${(p.x + .5) * k},${(p.z + .5) * k}`).join(' ')}" fill="none" stroke="#e8b050" stroke-opacity=".35"/>`);
  if (izvestaj?.ruta) o.push(`<polyline points="${izvestaj.ruta.map(p => `${(p.x + .5) * k},${(p.z + .5) * k}`).join(' ')}" fill="none" stroke="#7fe08a" stroke-width="2"/>`);
  o.push(`<text x="8" y="${h * k + 22}" fill="#d9a94a" font-size="16">${IMENA[n.tip]} · seme ${n.seme ?? ''} · ${izvestaj ? izvestaj.ok ? 'ispravan' : 'GREŠKA: ' + izvestaj.greske.join('; ') : ''}</text></svg>`); return o.join('');
}
