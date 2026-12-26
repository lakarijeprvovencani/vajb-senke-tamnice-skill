// Zajednički ljudski kostur i osnovne mase. +Z je napred, +X je leva strana lika, visina 1,80 m.
import { kapsula, elips, sfera, kutija, stopi, spoj, par, oduzmi, cev, kriva, mek, mix, steg, smin, smax, suknja, okreni, izboci, sum, oblak, presek, torus, ljuska } from './polje.mjs';

export function ljudskeKosti({ s = 1, rame = .19, kuk = .092, visina = 1 } = {}) {
  const a = .61; // ruke su u mirovanju otklonjene ~35°
  const k = [];
  const d = (ime, rod, poz, rep, r, rot) => k.push({ ime, rod, poz, rep, r, rot });
  d('kukovi', null, [0, .97, 0], [0, 1.03, 0], .13);
  d('kicma', 'kukovi', [0, 1.07, 0], [0, 1.18, 0], .12);
  d('grudi', 'kicma', [0, 1.22, 0], [0, 1.42, 0], .14);
  d('vrat', 'grudi', [0, 1.49, -.01], [0, 1.56, 0], .05);
  d('glava', 'vrat', [0, 1.585, .005], [0, 1.74, .01], .1);
  for (const [z, m] of [['L', 1], ['D', -1]]) {
    const L = [m * rame, 1.455, -.01], u = [m * Math.sin(a), -Math.cos(a), 0];
    const t = q => [L[0] + u[0] * q, L[1] + u[1] * q, L[2]];
    d('kljucna' + z, 'grudi', [m * .04, 1.45, 0], [m * (rame - .03), 1.46, -.005], .06);
    d('nadlaktica' + z, 'kljucna' + z, L, t(.26), .055, [0, 0, m * a]);
    d('podlaktica' + z, 'nadlaktica' + z, t(.285), t(.5), .042);
    d('saka' + z, 'podlaktica' + z, t(.54), t(.62), .045);
    d('butina' + z, 'kukovi', [m * kuk, .93, 0], [m * (kuk + .01), .54, .005], .085);
    d('potkolenica' + z, 'butina' + z, [m * (kuk + .012), .505, .01], [m * (kuk + .016), .12, -.01], .055);
    d('stopalo' + z, 'potkolenica' + z, [m * (kuk + .016), .085, -.012], [m * (kuk + .026), .03, .13], .045);
  }
  d('plast1', 'grudi', [0, 1.42, -.13], [0, 1.16, -.17], .12);
  d('plast2', 'plast1', [0, 1.12, -.17], [0, .82, -.21], .12);
  d('plast3', 'plast2', [0, .78, -.21], [0, .45, -.26], .12);
  d('skutN', 'kukovi', [0, .98, .1], [0, .5, .16], .1);
  d('skutZ', 'kukovi', [0, .98, -.1], [0, .5, -.16], .1);
  d('skutL', 'kukovi', [.12, .98, 0], [.2, .5, 0], .1);
  d('skutD', 'kukovi', [-.12, .98, 0], [-.2, .5, 0], .1);
  return k;
}
export const SVE_RUKE = ['nadlakticaL', 'podlakticaL', 'sakaL', 'nadlakticaD', 'podlakticaD', 'sakaD'];
export const SVE_NOGE = ['butinaL', 'potkolenicaL', 'stopaloL', 'butinaD', 'potkolenicaD', 'stopaloD'];
export const TRUP = ['kukovi', 'kicma', 'grudi', 'kljucnaL', 'kljucnaD', 'vrat'];

const A = .61, RS = Math.sin(A), RC = Math.cos(A);
// tačka na levoj ruci: q metara od ramena, uz pomeraj (bočno, napred)
export const ruka = (q, b = 0, z = 0, rame = .19) => [rame + RS * q + RC * b, 1.455 - RC * q + RS * b, -.01 + z];

export function trup(z = false, n = 0) {
  const g = z ? stopi(.07, elips(0, 1.33, -.005, .132 + n, .17 + n, .098 + n), kapsula([-.13, 1.455, -.012], [.13, 1.455, -.012], .05 + n), elips(0, 1.115, 0, .108 + n, .15 + n, .08 + n), elips(0, .97, -.005, .152 + n, .115 + n, .112 + n),
    elips(.058, 1.325, .066, .056 + n, .058 + n, .05 + n), elips(-.058, 1.325, .066, .056 + n, .058 + n, .05 + n))
    : stopi(.07, elips(0, 1.32, 0, .17 + n, .19 + n, .118 + n), kapsula([-.15, 1.46, -.01], [.15, 1.46, -.01], .062 + n), elips(0, 1.1, 0, .132 + n, .16 + n, .095 + n), elips(0, .96, 0, .15 + n, .115 + n, .115 + n),
      elips(.075, 1.36, .07, .085 + n, .065 + n, .05 + n), elips(-.075, 1.36, .07, .085 + n, .065 + n, .05 + n));
  return stopi(.04, g, kapsula([0, 1.48, -.012], [0, 1.6, .005], .05 + n * .4));
}
export const ruke = (r1 = .05, r2 = .04, r3 = .031, k = 0, rame = .19, od = 0, doo = .54) => par(stopi(.03,
  cev([[...ruka(od, 0, 0, rame), r1 * 1.12], [...ruka(.1, .004, .004, rame), r1], [...ruka(.27, 0, 0, rame), r2]]),
  cev([[...ruka(.28, 0, 0, rame), r2], [...ruka(.36, .006, .004, rame), r2 * 1.03], [...ruka(doo, 0, 0, rame), r3]])));
export const noge = (r1 = .082, r2 = .052, r3 = .036, kuk = .092) => par(stopi(.035,
  cev([[kuk, .93, 0, r1], [kuk + .004, .75, .01, r1 * .9], [kuk + .012, .51, .008, r2]]),
  cev([[kuk + .012, .5, .008, r2], [kuk + .015, .36, -.012, r2 * 1.06], [kuk + .016, .1, -.012, r3]])));
// Šaka stisnuta oko drške. Lokalno: -Y niz podlakticu, drška duž Z.
export const pesnica = (n = 0) => {
  const p = [elips(0, -.045, 0, .026 + n, .046 + n, .036 + n)];
  for (let i = 0; i < 4; i++) { const z = .031 - i * .0205; p.push(cev([[-.006, -.07, z, .0125 + n], [-.03, -.093, z, .0115 + n], [-.047, -.075, z, .011 + n], [-.043, -.055, z, .0105 + n]], .004)); }
  p.push(cev([[-.004, -.02, .036, .015 + n], [-.032, -.045, .045, .013 + n], [-.05, -.06, .03, .0115 + n]], .006));
  return stopi(.008, ...p);
};
// Za desnu ruku dlan gleda ka telu, pa se X ogleda
export const uRuci = (f, strana) => strana === 'L' ? f : (x, y, z) => f(-x, y, z);

export function glava({ zensko = false, nos = 1, brada = 1, mrs = 0 } = {}) {
  const w = zensko ? .94 : 1;
  let f = stopi(.035, elips(0, 1.705, -.004, .076 * w, .1, .094), elips(0, 1.655, .022, .06 * w, .062, .066), elips(0, 1.615, .046, .036 * w * brada, .034 * brada, .036));
  f = stopi(.018, f, par(elips(.04 * w, 1.663, .066, .021, .017, .018)), par(kapsula([.006, 1.703, .093], [.045 * w, 1.706, .078], .0105 - (zensko ? .003 : 0))));
  f = oduzmi(f, par(elips(.031 * w, 1.686, .099, .0205, .0145, .02)), .013);
  if (mrs) f = oduzmi(f, par(elips(.052, 1.635, .07, .02, .03, .018)), .02);
  f = stopi(.009, f, cev([[0, 1.697, .09, .0075], [0, 1.672, .106, .0085 * nos], [0, 1.66, .112, .0105 * nos]], .01), par(sfera(.0105, 1.657, .102, .0075 * nos)));
  f = stopi(.005, f, par(elips(.009, 1.6365, .092, .016, .0052, .0105)), elips(0, 1.6275, .0905, .0185, .0066, .0105));
  f = oduzmi(f, kapsula([-.02, 1.6325, .103], [.02, 1.6325, .103], .0022), .004);
  const kapci = par(oduzmi(elips(.031 * w, 1.686, .0785, .0172, .0142, .0162), elips(.0315 * w, 1.6842, .098, .0145, zensko ? .0046 : .0044, .012), .003));
  f = stopi(.006, f, kapci);
  return stopi(.012, f, par(okreni(elips(.077 * w, 1.678, -.008, .009, .027, .017), 0, .35, 0, [.077, 1.678, 0])));
}
export const oci = (w = 1) => par(sfera(.031 * w, 1.685, .0782, .0146));
export const bojaKoze = (o, { zensko, obrve = 0x2a1a12, duzica } = {}) => (x, y, z, n, ao) => {
  const X = Math.abs(x), t = sum(x * 60, y * 60, z * 60) * .02;
  let c = o.map(q => q * (1 + t));
  const m = (h, k) => { c = c.map((q, i) => mix(q, h[i], k)); };
  if (z > .03 && y > 1.57) {
    m([.75, .3, .24], .22 * mek(.035, .005, Math.hypot(X - .04, y - 1.655)));
    m([.62, .2, .19], (zensko ? .75 : .3) * mek(.0215, .015, Math.hypot(X, (y - 1.632) * 2.6)) * mek(.085, .092, z));
    m([.12, .07, .06], .75 * mek(.005, .002, Math.abs(y - (1.711 + (.03 - X) * (X > .03 ? .25 : -.05)))) * mek(.058, .05, X) * mek(.006, .012, X) * mek(.07, .08, z));
    m([.1, .06, .07], (zensko ? .75 : .45) * mek(.017, .012, Math.hypot(X - .031, (y - 1.6865) * 1.7)) * mek(.078, .086, z));
  }
  return c.map(q => q * (.72 + .28 * ao));
};
export const bojaOka = h => (x, y, z) => { const r = Math.hypot(Math.abs(x) - .0305, y - 1.6845); return z < .082 ? { c: 0xb8aca0, g: .2 } : r < .0036 ? { c: 0x050505, g: .1 } : r < .0082 ? { c: h, g: .1, em: .05 } : { c: 0x9c948a, g: .25 }; };

// Ogrtač iza leđa; težine idu niz tri kosti plašta
export const plast = ({ y0 = .22, y1 = 1.485, sirina = .27, dub = .035, n = 11, luk = 1.35, krzav = .02, dno = .36, dz = .3 } = {}) => {
  const p = suknja({ y0, y1, rub: [sirina * .78, .128, dno, dz], cz0: -.004, cz1: -.03, n, dub, deb: .0108, luk, ugao: Math.PI, krzav, zvono: 1.15 });
  const ovr = presek(ljuska(elips(0, 1.41, -.012, sirina * .92, .125, .152), .0105), (x, y, z) => Math.max(1.41 - .05 * mek(-.05, -.12, z) - y, z - .055 - Math.max(0, y - 1.46)), .01);
  return stopi(.02, p, oduzmi(ovr, elips(0, 1.52, .03, .1, .1, .11), .01));
};
export const tezinePlasta = (x, y, z) => {
  const t = steg((1.46 - y) / 1.2) * 3.4, w = {};
  w.grudi = steg(1 - t); w.plast1 = steg(1 - Math.abs(t - 1)); w.plast2 = steg(1 - Math.abs(t - 2)); w.plast3 = steg(t - 2);
  return w;
};
// Skuti kaputa ili haljine: gore kukovi, niže butine i četiri viseće kosti
export const tezineSkuta = (jac = .55, y1 = 1, y2 = .72) => (x, y, z) => {
  const t = steg((y1 - y) / (y1 - y2)), l = Math.hypot(x, z) || 1, L = mek(-.08, .08, x), s = t * t * (3 - 2 * t);
  const w = { kukovi: 1 - s, butinaL: s * jac * L, butinaD: s * jac * (1 - L) }, o = s * (1 - jac);
  const N = Math.max(z / l, 0) ** 2, Z = Math.max(-z / l, 0) ** 2, X = (x / l) ** 2;
  w.skutN = o * N; w.skutZ = o * Z; w[x > 0 ? 'skutL' : 'skutD'] = o * X; return w;
};
export const cizme = (kuk = .092, vrh = .42, n = 0) => par(stopi(.02,
  cev([[kuk + .013, vrh, -.004, .06 + n], [kuk + .014, .3, -.012, .058 + n], [kuk + .016, .12, -.012, .044 + n]], .03),
  oduzmi(stopi(.03, elips(kuk + .017, .055, -.025, .042 + n, .05, .052 + n), elips(kuk + .024, .04, .085, .044 + n, .04, .092 + n)), (x, y, z) => y - .004, .004)));
export const KUT = { trup: [-.27, .8, -.2, .27, 1.62, .2], glava: [-.1, 1.56, -.13, .1, 1.83, .14], ruke: [-.62, .88, -.12, .62, 1.56, .12], noge: [-.25, -.01, -.16, .25, 1.06, .2] };
