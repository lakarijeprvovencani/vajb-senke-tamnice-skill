import { kapsula, elips, sfera, kutija, valjak, torus, cev, kriva, stopi, spoj, par, oduzmi, presek, ljuska, naduj, izboci, okreni, pomeri, razmera, suknja, sum, oblak, greben, mek, mix, steg, smax, smin } from './polje.mjs';
import { ljudskeKosti, SVE_RUKE, SVE_NOGE, TRUP, ruka, trup, ruke, pesnica, uRuci, glava, oci, bojaKoze, plast, tezinePlasta, tezineSkuta, KUT } from './covek.mjs';
import { heks } from './mreza.mjs';
import { puta, prekroj, lobanja, kosturTelo, kosaka, RDJA, paukKosti } from './cudovista.mjs';
import { vitez } from './junaci.mjs';

const dlaka = (a, f) => (x, y, z) => a * (sum(x * f, y * f * .7, z * f) + .7 * sum(x * f * 2.3, y * f * 2, z * f * 2.3));
const lanac = (t, r, k = .55) => { const o = []; for (let i = 0; i < t.length - 1; i++) { const a = t[i], b = t[i + 1], n = Math.max(1, Math.round(Math.hypot(b[0] - a[0], b[1] - a[1], b[2] - a[2]) / (r * 2.1))); for (let j = 0; j < n; j++) { const p = [0, 1, 2].map(q => mix(a[q], b[q], j / n)), q = [0, 1, 2].map(q => mix(a[q], b[q], (j + 1) / n)); o.push(kapsula(p, p.map((v, i) => mix(v, q[i], .3)), r * k * (.75 + .35 * ((j + i) % 2)))); } } return spoj(...o); };

/* ───────── KLJUČAR TAMNICE ───────── */
export function kljucar() {
  const R = .315;
  const kosti = prekroj(ljudskeKosti({ rame: R, kuk: .135 }), { kukovi: [[0, .88, 0], [0, .97, 0], .22], kicma: [[0, 1.02, .02], [0, 1.18, .02], .22], grudi: [[0, 1.24, 0], [0, 1.48, .02], .25], vrat: [[0, 1.52, .05], [0, 1.57, .09], .1], glava: [[0, 1.58, .11], [0, 1.72, .14], .12], kljucnaL: [[.1, 1.47, 0], [.28, 1.47, 0], .1], kljucnaD: [[-.1, 1.47, 0], [-.28, 1.47, 0], .1],
    butinaL: [[.135, .86, 0], [.15, .5, .02], .13], butinaD: [[-.135, .86, 0], [-.15, .5, .02], .13], potkolenicaL: [[.152, .47, .02], [.16, .12, -.01], .09], potkolenicaD: [[-.152, .47, .02], [-.16, .12, -.01], .09], stopaloL: [[.16, .09, -.01], [.175, .03, .15], .07], stopaloD: [[-.16, .09, -.01], [-.175, .03, .15], .07] });
  const K = heks(0xa8694c);
  const oziljak = (x, y, z) => Math.min(Math.abs(y - 1.38 - x * .6 + .02 * Math.sin(x * 40)) + (z < 0 ? 1 : 0), Math.abs(y - 1.18 + x * .4) + (z < 0 || x < -.02 ? 1 : 0), Math.abs(y - 1.3 - x * .5) + (z > 0 ? 1 : 0));
  const boja = (x, y, z, n, ao, iv) => { const o = mek(.02, .004, oziljak(x, y, z)), m = oblak(x * 12, y * 12, z * 12); return [0, 1, 2].map(i => mix(K[i] * (.88 + .4 * m), [.45, .1, .08][i], .75 * o + .35 * mek(.15, .45, m)) * (.5 + .5 * ao)); };
  const bora = (x, y, z) => .008 * oblak(x * 13, y * 13, z * 13) - .008 * mek(.014, .003, oziljak(x, y, z));
  const telo = izboci(stopi(.075, elips(0, 1.34, 0, .27, .22, .19), elips(0, 1.08, .07, .245, .225, .225), elips(0, .92, 0, .21, .13, .18), par(elips(.125, 1.395, .13, .135, .095, .085)), par(elips(.17, 1.5, -.02, .15, .09, .12)), par(elips(.11, 1.35, -.14, .13, .14, .07)), kapsula([0, 1.5, 0], [0, 1.6, .08], .115)), bora);
  const ru = izboci(par(stopi(.05, sfera(...ruka(0, 0, 0, R), .132), cev([[...ruka(.04, 0, 0, R), .112], [...ruka(.15, .02, .025, R), .112], [...ruka(.28, 0, 0, R), .078]], .05), cev([[...ruka(.29, 0, 0, R), .078], [...ruka(.37, .015, 0, R), .1], [...ruka(.54, 0, 0, R), .062]], .05))), bora);
  const no = izboci(par(stopi(.05, cev([[.135, .86, 0, .14], [.148, .66, .02, .125], [.152, .48, .02, .088]], .05), cev([[.152, .47, .02, .088], [.16, .33, -.02, .094], [.162, .1, -.01, .062]], .04), elips(.167, .05, .045, .075, .055, .125), ...[0, 1, 2].map(i => sfera(.12 + i * .045, .035, .16, .03)))), bora);
  // gvozdena maska preko kožne kapuljače
  const kap = stopi(.03, elips(0, 1.7, .115, .118, .135, .13), elips(0, 1.57, .07, .15, .09, .13));
  const maska = oduzmi(presek(ljuska(stopi(.03, elips(0, 1.7, .12, .124, .14, .137), elips(0, 1.62, .155, .09, .09, .1)), .009), (x, y, z) => Math.max(.125 - z, Math.abs(y - 1.685) - .115), .008), spoj(par(okreni(kutija(.047, 1.715, .25, .031, .0115, .1, .004), 0, 0, -.18, [.047, 1.715, .25])), ...[-2, -1, 0, 1, 2].map(i => kapsula([i * .021, 1.645, .2], [i * .021, 1.6, .35], .0062))), .003);
  const trake = spoj(torus(0, 1.75, .115, .128, .0115, 'y', 1, 1.08), okreni(torus(0, 1.7, .115, .142, .011, 'z', 1, 1), 0, Math.PI / 2, 0, [0, 1.7, .115]), ...[...Array(8)].map((_, i) => sfera(Math.sin(i * .5 - 1.75) * .132, 1.75, .115 + Math.cos(i * .5 - 1.75) * .142, .0125)));
  const kec = suknja({ y0: .3, y1: 1.24, rub: [.255, .295, .29, .33], cz0: .03, n: 5, dub: .025, deb: .0135, luk: 1.05, krzav: .1 });
  const zad = suknja({ y0: .48, y1: .95, rub: [.24, .2, .31, .29], n: 9, dub: .035, deb: .0135, luk: 2.3, ugao: Math.PI, krzav: .13 });
  const lan = spoj(lanac(kriva([[.34, 1.5, .02], [.18, 1.35, .24], [-.04, 1.18, .315], [-.24, 1.0, .2], [-.27, .97, 0], [-.1, 1.12, -.2], [.16, 1.4, -.2], [.32, 1.53, -.06], [.34, 1.5, .02]], 26), .03), lanac(kriva([[.26, .95, 0], [.17, .93, .22], [0, .91, .29], [-.17, .93, .22], [-.26, .95, 0], [-.18, .96, -.17], [0, .97, -.21], [.18, .96, -.17], [.26, .95, 0]], 24), .027), par(lanac(kriva([[.17, .92, .23], [.19, .74, .27], [.16, .66, .29]], 5), .024)));
  const okov = par(spoj(...[.44, .5].map(q => okreni(torus(...ruka(q, 0, 0, R), .078, .0135), 0, 0, .61, ruka(q, 0, 0, R))), okreni(ljuska(valjak(...ruka(.47, 0, 0, R), .077, .036), .007), 0, 0, .61, ruka(.47, 0, 0, R))));
  const nogok = spoj(torus(-.161, .17, -.012, .078, .016), torus(.161, .17, -.012, .078, .016), lanac([[.161, .15, .07], [.2, .05, .13], [.24, .03, .02]], .024));
  const kljuc = (p, l, a) => okreni(spoj(torus(p[0], p[1] - .02, p[2], .022, .006, 'z'), kapsula([p[0], p[1] - .04, p[2]], [p[0], p[1] - l, p[2]], .0062), kutija(p[0] + .013, p[1] - l + .008, p[2], .013, .006, .005, .001), kutija(p[0] + .013, p[1] - l + .028, p[2], .011, .005, .005, .001)), 0, 0, a, p);
  const kljucevi = spoj(torus(-.23, .85, .17, .055, .008, 'z'), kljuc([-.23, .81, .175], .15, 0), kljuc([-.2, .81, .185], .13, .35), kljuc([-.26, .81, .165], .14, -.35), kljuc([-.215, .81, .165], .17, .14));
  // satara
  const L = 1.02;
  const sat = (x, y, z) => { const Y = y + .066, t = steg((z - .24) / (L - .24)); const g = -.075 - .03 * t, d = .27 + .05 * t; const deb = .0125 * steg((d - Y) / .16 + .22) + .0015; const zar = .006 * sum(z * 26, 5.5) + .016 * mek(.6, .75, sum(z * 13, 8.2)); let q = smax(smax(Math.max(g - Y, Y - d + zar), Math.abs(x - .035) - deb, .003), Math.max(.24 - z, z - L + .03 * Y), .006); return smax(q, .032 - Math.hypot(Y + .015, z - L + .09), .004) * .8; };
  const satD = spoj(kapsula([.035, -.066, -.3], [.035, -.066, .26], .026), torus(.035, -.066, -.3, .03, .012, 'z'), torus(.035, -.066, .1, .03, .009, 'z'), kutija(.035, -.06, .25, .022, .06, .025, .008));
  const ruk18 = s => uRuci((x, y, z) => pesnica(.003)(x / 1.75, y / 1.75, z / 1.75) * 1.75, s);
  return { kosti, oznaka: { visina: 1.85, vrh: { kost: 'sakaD', p: [.0, -.3, 1.0] }, dlan: { kost: 'sakaL', p: [-.03, -.12, 0] } }, delovi: [
    { ime: 'telo', m: 'put', f: telo, boja, g: .5, kosti: TRUP, kut: [-.42, .77, -.27, .42, 1.72, .33], rez: .0125 },
    { ime: 'ruke', m: 'put', f: ru, boja, g: .5, kosti: [...SVE_RUKE, 'kljucnaL', 'kljucnaD'], kut: [-.78, .86, -.18, .78, 1.63, .18], rez: .0125 },
    { ime: 'noge', m: 'put', f: no, boja, g: .55, kosti: SVE_NOGE, kut: [-.31, -.01, -.17, .31, 1.03, .22], rez: .013 },
    { ime: 'kapa', m: 'koza', f: izboci(kap, (x, y, z) => .005 * sum(x * 26, y * 26, z * 26)), boja: (x, y, z, n, ao, iv) => puta(heks(0x3d2417), .5 + .6 * ao + .3 * iv), kosti: ['glava', 'vrat', 'grudi'], ostrina: 3, kut: [-.18, 1.46, -.09, .18, 1.86, .28], rez: .0105 },
    { ime: 'maska', m: 'metal', f: spoj(maska, trake), boja: RDJA, kosti: ['glava'], kut: [-.16, 1.54, -.06, .16, 1.86, .3], rez: .0078 },
    { ime: 'oci', m: 'sjaj', f: par(elips(.047, 1.715, .225, .018, .009, .008)), boja: 0xff5a1e, em: 1, kosti: ['glava'], kut: [-.08, 1.69, .2, .08, 1.74, .25], rez: .0065 },
    { ime: 'kecelja', m: 'koza', f: spoj(izboci(kec, (x, y, z) => .004 * sum(x * 30, y * 18, z * 30)), par(cev([[.2, 1.22, .24, .013], [.17, 1.42, .19, .013], [.1, 1.57, .02, .013]], .02))), boja: (x, y, z, n, ao, iv) => { const k = oblak(x * 7 + 3, y * 5, 2); return k > .1 ? puta([.32, .045, .035], .6 + .5 * ao) : puta(heks(0x5a3a26), .55 + .5 * ao + .3 * iv); }, tezine: (x, y, z) => y > 1.05 ? { kicma: 1 - mek(1.05, 1.25, y) * .6, grudi: mek(1.05, 1.25, y) * .6 } : (w => ({ ...w, kicma: mek(.85, 1.05, y) }))(tezineSkuta(.45, .95, .55)(x, y, z)), kut: [-.34, .15, -.05, .34, 1.62, .42], rez: .0125 },
    { ime: 'krpe', f: zad, boja: (x, y, z) => puta(heks(0x3b2a24), .7 + .5 * oblak(x * 12, y * 6, z * 12)), tezine: tezineSkuta(.6, .92, .6), kut: [-.38, .3, -.36, .38, .99, .25], rez: .0135 },
    { ime: 'lanci', m: 'metal', f: spoj(lan, okov), boja: RDJA, kosti: [...TRUP, ...SVE_RUKE], ostrina: 5, kut: [-.72, .6, -.28, .72, 1.63, .37], rez: .0105 },
    { ime: 'nogok', m: 'metal', f: nogok, boja: RDJA, kosti: SVE_NOGE, kut: [-.26, .0, -.12, .28, .22, .17], rez: .0095 },
    { ime: 'kljucevi', m: 'metal', f: kljucevi, boja: (x, y, z, n, ao, iv) => ({ c: puta(heks(0xc89a4a), .7 + .5 * iv), g: .38 }), tezine: () => ({ kukovi: .4, skutD: .6 }), kut: [-.33, .6, .13, -.13, .93, .21], rez: .0062 },
    ...['D', 'L'].map(s => ({ ime: 'saka' + s, m: 'put', f: ruk18(s), boja, okvir: 'saka' + s, kut: [-.12, -.21, -.11, .12, .04, .12], rez: .0095 })),
    { ime: 'satara', m: 'metal', f: (x, y, z) => sat(x, -.132 - y, z), boja: (x, y, z, n, ao, iv) => { const Y = -.066 - y, k = oblak(y * 16, z * 12, 7); if (Y > .2) return { c: 0xc7ccd2, g: .25 }; return k > .12 ? { c: [.35, .06, .04], g: .35, me: .3 } : RDJA(x, y, z, n, ao, iv); }, okvir: 'sakaD', kut: [.01, -.42, .22, .06, .07, 1.06], rez: .0058 },
    { ime: 'satD', m: 'metal', f: satD, boja: (x, y, z, n, ao, iv) => Math.abs(z) < .22 ? { c: puta(heks(0x3f2817), .8 + .4 * Math.sin(z * 200)), v: 'koza' } : RDJA(x, y, z, n, ao, iv), okvir: 'sakaD', kut: [-.02, -.15, -.35, .09, .02, .29], rez: .0085 } ] };
}
/* Kuka na lancu i jedna karika: pokreće ih igra */
export const kuka = () => ({ delovi: [{ m: 'metal', f: spoj(cev(kriva([[0, 0, 0], [0, 0, .12], [0, -.07, .24], [0, -.19, .22], [0, -.23, .1], [0, -.17, .02]], 14).map((p, i) => [...p, .032 - i * .0018]), .02), kapsula([0, -.17, .02], [0, -.1, -.04], .017, .003), kapsula([0, -.205, .06], [.0, -.13, .1], .012, .003), torus(0, 0, -.05, .045, .014, 'x')), boja: RDJA, kut: [-.05, -.29, -.12, .05, .06, .32], rez: .0085 }] });
export const karika = () => ({ delovi: [{ m: 'metal', f: (x, y, z) => { const Z = Math.max(Math.abs(z) - .038, 0), q = Math.hypot(y, Z) - .03; return Math.hypot(q, x) - .0125; }, boja: RDJA, kut: [-.02, -.05, -.09, .02, .05, .09], rez: .0068 }] });

/* ───────── PAUČARA ───────── */
export function paucara() {
  const m = 1, { k, noge } = paukKosti(1, .62), ko = noge.flatMap(n => [1, 2, 3].map(i => 'noga' + n.n + i));
  // ženski trup izrasta iz prednjeg dela
  const O = [0, -.36, .2]; const pm = f => pomeri(f, ...O);
  const lj = ljudskeKosti({ rame: .165 }).filter(b => ['kicma', 'grudi', 'vrat', 'glava', 'kljucnaL', 'kljucnaD', ...SVE_RUKE].includes(b.ime)).map(b => ({ ...b, rod: b.ime === 'kicma' ? 'telo' : b.rod, poz: b.poz.map((v, i) => v + O[i]), rep: b.rep.map((v, i) => v + O[i]) }));
  k.find(b => b.ime === 'glava').ime = 'glavaP'; k.forEach(b => { if (b.rod === 'glava') b.rod = 'glavaP'; });
  const kosti = [...k, ...lj, { ime: 'veo', rod: 'glava', poz: [0, 1.32, .1], rep: [0, .8, -.05], r: .15 }];
  const H = heks(0x1f1a22), CR = heks(0x8f1326);
  const hit = (x, y, z, n, ao, iv) => { const c = puta(H, .7 + .5 * ao); return iv > .28 ? [mix(c[0], .55, .6), mix(c[1], .16, .5), mix(c[2], .2, .5)] : c; };
  const nogeF = spoj(...noge.map(({ A, B, C, D }) => { const u = (p, r) => [...p, r], sr = (p, q, t, y) => [mix(p[0], q[0], t), mix(p[1], q[1], t) + y, mix(p[2], q[2], t)];
    const B2 = [B[0], B[1] + .16, B[2]];
    return stopi(.014, cev([u(A, .034), u(sr(A, B, .5, .05), .046), u(B, .026)], .03), cev([u(B, .031), u(sr(B, C, .45, .03), .036), u(C, .018)], .02), cev([u(C, .022), u(sr(C, D, .4, .02), .017), u(D, .004)], .012), kapsula(B, [B[0] * 1.02, B[1] + .1, B[2] * 1.02], .016, .002), kapsula(sr(B, C, .5, .02), [sr(B, C, .5, .02)[0] * 1.08, sr(B, C, .5, .1)[1], sr(B, C, .5, .02)[2] * 1.04], .012, .002)); }));
  const zad = izboci(stopi(.05, elips(0, .76, -.36, .3, .27, .36), kapsula([0, .7, -.68], [0, .6, -.8], .05, .014), par(kapsula([.05, .66, -.68], [.07, .55, -.76], .022, .006))), (x, y, z) => .012 * oblak(x * 14, y * 14, z * 14) + .01 * Math.sin(z * 34));
  const zadB = (x, y, z, n, ao, iv) => { const Z = (z + .36) / .3, w = .11 * (1 - Math.abs(Math.abs(Z) - .42) * 2.1), X = Math.abs(x); if (y > .8 && w > 0 && X < w) return { c: 0xd01c30, em: .3 }; if (y > .72 && Math.abs(X - .17 - .03 * Math.sin(z * 22)) < .014) return { c: 0xb98a3c, me: .7, g: .35 }; return hit(x, y, z, n, ao, iv); };
  const pred = izboci(stopi(.05, elips(0, .62, .1, .17, .12, .2), elips(0, .68, .2, .12, .1, .1)), (x, y, z) => .008 * Math.sin(z * 60) * mek(.6, .7, y));
  const T = pm(trup(true)), tor = stopi(.05, T, pm(elips(0, 1.0, -.02, .12, .1, .1)));
  const okl = presek(oduzmi(ljuska(naduj(T, .012), .009), pm(elips(0, 1.5, .1, .06, .1, .1)), .01), (x, y, z) => Math.max(y - (1.41 + O[1]), (.98 + O[1]) - y), .01);
  const lam = spoj(...[0, 1, 2, 3].map(i => presek(ljuska(naduj(T, .022), .0075), kutija(0, 1.02 + O[1] + i * .045, O[2], .4, .011, .4), .004)));
  const ruF = pm(ruke(.042, .034, .027, .0, .165)), ruO = pm(par(spoj(cev([[...ruka(.3, 0, 0, .165), .042], [...ruka(.52, 0, 0, .165), .032]]), elips(...ruka(.0, .012, 0, .165), .07, .055, .068), ...[0, 1, 2].map(i => { const p = ruka(.32 + i * .07, .03, -.01, .165), q = ruka(.29 + i * .07, .1 - i * .015, -.03, .165); return kapsula(p, q, .013, .002); }), ...[0, 1].map(i => kapsula(ruka(-.03 + i * .03, .04, -.02 + i * .03, .165), ruka(-.13 + i * .02, .1 + i * .03, -.04 + i * .06, .165), .017, .002)))));
  const gl = pm(glava({ zensko: true, nos: .8, brada: .85 }));
  const kruna = pm(spoj(...[-3, -2, -1, 0, 1, 2, 3].map(i => { const a = i * .34; return cev(kriva([[Math.sin(a) * .078, 1.755, Math.cos(a) * .086], [Math.sin(a) * .125, 1.85 + .05 * Math.cos(a * 1.6), Math.cos(a) * .09], [Math.sin(a) * .11, 1.94 + .1 * Math.cos(a * 1.4), Math.cos(a) * .05]], 7).map((p, j) => [...p, .0125 - j * .0014]), .008); }), torus(0, 1.755, -.004, .086, .0095, 'y', .96, 1.1)));
  const kosa = pm(izboci(stopi(.02, oduzmi(elips(0, 1.72, -.012, .084, .097, .1), elips(0, 1.665, .09, .064, .09, .075), .01), suknja({ y0: 1.02, y1: 1.68, rub: [.08, .085, .17, .13], cz0: -.02, cz1: -.09, n: 13, dub: .03, deb: .014, luk: 2.0, ugao: Math.PI, krzav: .09 })), (x, y, z) => .004 * Math.sin(Math.atan2(x, z) * 34 + y * 9)));
  const kandze = () => { const o = [elips(0, -.03, 0, .017, .036, .03)]; for (let i = 0; i < 4; i++) { const z = .03 - i * .02; o.push(cev([[0, -.06, z, .0095], [-.006, -.105, z * 1.3, .008], [-.02, -.145, z * 1.45, .007], [-.05, -.19, z * 1.45, .002]], .004)); } o.push(cev([[0, -.02, .03, .0095], [-.02, -.06, .06, .008], [-.045, -.1, .055, .002]], .004)); return spoj(...o); };
  return { kosti, oznaka: { visina: 1.65, vrh: { kost: 'grudi', p: [0, .1, .25] } }, delovi: [
    { ime: 'noge', m: 'hitin', f: izboci(nogeF, dlaka(.003, 70)), boja: (x, y, z, n, ao, iv) => { const r = Math.hypot(x, z); return Math.sin(r * 30) > .72 ? puta(heks(0x9c2a22), .8 + .4 * iv) : hit(x, y, z, n, ao, iv); }, kosti: ko, ostrina: 8, kut: [-.9, -.02, -.66, .9, 1.0, .9], rez: .0125 },
    { ime: 'zadak', m: 'hitin', f: zad, boja: zadB, kosti: ['zadak'], kut: [-.35, .42, -.84, .35, 1.1, .04], rez: .0135 },
    { ime: 'pred', m: 'hitin', f: pred, boja: hit, kosti: ['telo', 'glavaP'], kut: [-.2, .46, -.13, .2, .82, .34], rez: .0125 },
    { ime: 'trup', m: 'put', f: stopi(.02, tor, ruF), boja: (x, y, z, n, ao) => { const t = mek(1.02, .66, y); return [0, 1, 2].map(i => mix([.66, .6, .66][i], H[i], t) * (.6 + .4 * ao)); }, kosti: ['telo', 'kicma', 'grudi', 'vrat', 'kljucnaL', 'kljucnaD', ...SVE_RUKE], kut: [-.6, .48, .02, .6, 1.24, .4], rez: .0105 },
    { ime: 'oklop', m: 'hitin', f: spoj(okl, lam), boja: (x, y, z, n, ao, iv) => iv > .2 ? { c: 0xc79a45, me: .9, g: .3 } : puta(CR, .45 + .5 * ao), kosti: ['kicma', 'grudi'], kut: [-.24, .58, .02, .24, 1.08, .38], rez: .009 },
    { ime: 'ruke', m: 'hitin', f: ruO, boja: hit, kosti: [...SVE_RUKE, 'kljucnaL', 'kljucnaD'], kut: [-.66, .5, .03, .66, 1.28, .34], rez: .0095 },
    { ime: 'lice', m: 'put', f: gl, boja: bojaKoze(heks(0xcabac8), { zensko: true }), kosti: ['glava'], kut: [-.1, 1.2, .07, .1, 1.47, .34], rez: .0068, oss: .0016 },
    { ime: 'oci', m: 'sjaj', f: pm(par(spoj(elips(.029, 1.6845, .083, .0125, .006, .008), sfera(.02, 1.726, .088, .0055), sfera(.038, 1.735, .078, .005)))), boja: 0xff2848, em: 1, kosti: ['glava'], kut: [-.06, 1.3, .25, .06, 1.4, .32], rez: .005 },
    { ime: 'kosa', m: 'krzno', f: kosa, boja: (x, y, z, n, ao, iv) => puta(heks(0x1b141d), .7 + .5 * ao + .5 * iv), tezine: (x, y, z) => { const t = mek(1.28, .9, y); return { glava: 1 - t, veo: t * .6, grudi: t * .4 }; }, kut: [-.23, .56, -.14, .23, 1.49, .34], rez: .0105 },
    { ime: 'kruna', m: 'metal', f: kruna, boja: (x, y, z, n, ao, iv) => ({ c: puta(heks(0xc79a45), .8 + .4 * iv), g: .28 }), kosti: ['glava'], kut: [-.16, 1.36, .07, .16, 1.73, .33], rez: .0068 },
    ...['D', 'L'].map(s => ({ ime: 'kandze' + s, m: 'hitin', f: uRuci(kandze(), s), boja: hit, okvir: 'saka' + s, kut: [-.09, -.21, -.07, .09, .02, .08], rez: .0062 })) ] };
}

/* ───────── TROGLAVA ALA ───────── */
export function ala() {
  const V = { D: [[-.32, 1.15, .1], [-.75, 1.75, .0], [-1.0, 2.3, .3], [-1.05, 2.65, .8]], C: [[0, 1.35, .05], [0, 2.05, -.25], [0, 2.75, .0], [0, 3.05, .55]], L: [[.32, 1.15, .1], [.75, 1.75, .0], [1.0, 2.3, .3], [1.05, 2.65, .8]] };
  const kosti = [{ ime: 'telo', poz: [0, .4, 0], rep: [0, 1.0, 0], r: .5 }];
  const kr = {};
  for (const [s, t] of Object.entries(V)) { const q = kriva(t, 6); kr[s] = kriva(t, 18); let rod = 'telo'; for (let i = 0; i < 6; i++) { kosti.push({ ime: 'vrat' + s + i, rod, poz: q[i], rep: q[i + 1], r: .2 }); rod = 'vrat' + s + i; } const h = q[6]; kosti.push({ ime: 'glava' + s, rod, poz: h, rep: [h[0], h[1], h[2] + .55], r: .2 }, { ime: 'celjust' + s, rod: 'glava' + s, poz: [h[0], h[1] - .08, h[2] + .08], rep: [h[0], h[1] - .16, h[2] + .5], r: .1 }); }
  const rp = kriva([[0, .35, -.35], [.7, .22, -.75], [1.35, .18, -.1], [1.15, .16, .85], [.3, .14, 1.3], [-.65, .16, 1.1], [-1.35, .3, .5], [-1.6, .75, .35]], 28); let rod = 'telo';
  for (let i = 0; i < 7; i++) { kosti.push({ ime: 'rep' + i, rod, poz: rp[i * 4], rep: rp[i * 4 + 4], r: .22 }); rod = 'rep' + i; }
  const LJ = heks(0x2c4f55), TR = heks(0x9db59a);
  const krljust = (x, y, z) => { const a = Math.sin(x * 38 + z * 20) * Math.sin(y * 44) * Math.sin(z * 38 - x * 14); return .011 * Math.abs(a) + .012 * oblak(x * 6, y * 6, z * 6); };
  const bojaV = (x, y, z, n, ao, iv) => { const t = mek(.05, .75, n[2] * .8 - n[1] * .45), m = oblak(x * 5, y * 5, z * 5); return [0, 1, 2].map(i => mix(LJ[i] * (.8 + .7 * m), TR[i], t * .62) * (.42 + .58 * ao) + .12 * iv); };
  const vratF = spoj(...['D', 'C', 'L'].map(s => cev(kr[s].map((p, i) => [...p, mix(.27, .135, Math.pow(i / 18, .7))]), .09)));
  const telo = stopi(.2, elips(0, .7, 0, .52, .62, .46), par(elips(.3, 1.0, .05, .3, .36, .3)), elips(0, 1.15, .08, .3, .36, .3), ...['D', 'C', 'L'].map(s => cev(kr[s].slice(0, 5).map((p, i) => [...p, .29 - i * .014]), .1)));
  const rep = cev(rp.map((p, i) => [...p, mix(.3, .05, Math.pow(i / 28, 1.25))]), .09);
  // bodlje niz vratove i rep
  const bod = []; for (const s of ['D', 'C', 'L']) for (let i = 2; i < 18; i += 2) { const p = kr[s][i], q = kr[s][i + 1] || p, d = [q[0] - p[0], q[1] - p[1], q[2] - p[2]]; let n = [0, d[2], -d[1]]; if (n[2] > 0) n = n.map(v => -v); const L = Math.hypot(...n) || 1, r = mix(.27, .135, Math.pow(i / 18, .7)); n = n.map(v => v / L); bod.push(kapsula([p[0], p[1] + n[1] * r * .8, p[2] + n[2] * r * .8], [p[0], p[1] + n[1] * (r + .2) + .05, p[2] + n[2] * (r + .2) - .03], .042, .005)); }
  for (let i = 1; i < 26; i += 2) { const p = rp[i], r = mix(.3, .05, Math.pow(i / 28, 1.25)); bod.push(kapsula([p[0], p[1] + r * .7, p[2]], [p[0] * 1.04, p[1] + r + .2 - i * .004, p[2] * 1.04], .04, .005)); }
  const glF = s => { const [hx, hy, hz] = kriva(V[s], 6)[6]; const P = f => pomeri(f, hx, hy, hz);
    let g = stopi(.05, elips(0, .03, .02, .15, .14, .2), kapsula([0, .03, .12], [0, -.02, .5], .1, .062), elips(0, -.015, .5, .075, .052, .07), par(kapsula([.045, .1, .02], [.075, .1, .24], .045, .022)), par(elips(.105, -.02, .06, .07, .08, .12)));
    g = oduzmi(g, par(elips(.1, .065, .2, .035, .026, .05)), .015); g = oduzmi(g, par(sfera(.032, .025, .558, .014)), .01);
    g = presek(g, (x, y, z) => (z > .02 ? -.055 - y - .02 * Math.sin(z * 12) : -1), .02);
    const don = presek(stopi(.04, kapsula([0, -.07, .06], [0, -.1, .46], .085, .048), par(kapsula([.09, -.03, .02], [.05, -.1, .4], .04, .022))), (x, y, z) => y + .066, .012);
    const zub = []; for (let i = 0; i < 7; i++) { const z = .2 + i * .048, w = .083 - i * .0058, l = i === 6 || i === 3 ? .075 : .05; zub.push(kapsula([w, -.045, z], [w * .96, -.045 - l, z + .012], .0135, .002)); } const zubD = []; for (let i = 0; i < 6; i++) { const z = .19 + i * .046, w = .07 - i * .006; zubD.push(kapsula([w, -.075, z], [w * 1.02, -.025, z + .008], .012, .002)); }
    const rog = par(spoj(cev(kriva([[.07, .11, -.02], [.14, .22, -.16], [.17, .26, -.36], [.13, .36, -.52]], 9).map((p, i) => [...p, .042 - i * .0042]), .02), cev(kriva([[.13, .03, -.03], [.24, .06, -.16], [.27, .12, -.3]], 7).map((p, i) => [...p, .028 - i * .0036]), .015), kapsula([.12, -.06, .02], [.21, -.1, -.13], .024, .003)));
    const per = par((x, y, z) => { const a = Math.atan2(y + .02, x - .1), r = Math.hypot(x - .1, y + .02); const u = steg((a + .9) / 1.9); return smax(smax(Math.abs(z + .04 + r * .45) - .0135, r - .3 - .05 * Math.cos(u * 6.28 * 4), .01), Math.max(-.9 - a, a - 1.0) * r, .01) * .7; });
    return { g: P(g), don: P(don), zub: P(par(spoj(...zub))), zubD: P(par(spoj(...zubD))), rog: P(rog), per: P(per), oci: P(par(elips(.093, .068, .2, .018, .018, .028))), grlo: P(elips(0, -.05, .14, .06, .035, .1)), K: [hx - .42, hy - .36, hz - .6, hx + .42, hy + .42, hz + .62], hx, hy, hz }; };
  const EL = { D: 0xb48cff, L: 0xff7a22, C: 0x8fe8ff };
  const glD = ['D', 'C', 'L'].flatMap(s => { const G = glF(s), g = ['glava' + s]; return [
    { ime: 'glava' + s, m: 'hitin', f: izboci(G.g, (x, y, z) => .5 * krljust(x * 1.5, y * 1.5, z * 1.5)), boja: bojaV, kosti: ['glava' + s, 'vrat' + s + 5], kut: G.K, rez: .0128 },
    { ime: 'don' + s, m: 'hitin', f: G.don, boja: bojaV, kosti: ['celjust' + s], kut: G.K, rez: .0128 },
    { ime: 'zubi' + s, m: 'kost', f: G.zub, boja: 0xd9ceb0, kosti: g, kut: G.K, rez: .0098 }, { ime: 'zubD' + s, m: 'kost', f: G.zubD, boja: 0xd9ceb0, kosti: ['celjust' + s], kut: G.K, rez: .0098 },
    { ime: 'rog' + s, m: 'kost', f: G.rog, boja: (x, y, z, n, ao, iv) => puta(heks(0x7d7360), .6 + .5 * ao + .4 * iv), kosti: g, kut: G.K, rez: .0115 },
    { ime: 'per' + s, m: 'put', f: G.per, boja: (x, y, z) => ({ c: puta(heks(EL[s]), .35 + .3 * Math.abs(Math.sin(Math.atan2(y - G.hy, Math.abs(x - G.hx)) * 12))), em: .06 }), kosti: g, kut: G.K, rez: .0145 },
    { ime: 'oci' + s, m: 'sjaj', f: G.oci, boja: EL[s], em: 1, kosti: g, kut: G.K, rez: .0098 }, { ime: 'grlo' + s, m: 'sjaj', f: G.grlo, boja: EL[s], em: .45, kosti: g, kut: G.K, rez: .0128 }]; });
  const ozn = { visina: 3.4 }; for (const s of ['D', 'C', 'L']) ozn['usta' + s] = { kost: 'glava' + s, p: [0, -.06, .55] };
  const vk = ['D', 'C', 'L'].flatMap(s => [0, 1, 2, 3, 4, 5].map(i => 'vrat' + s + i)), rk = [0, 1, 2, 3, 4, 5, 6].map(i => 'rep' + i);
  return { kosti, oznaka: ozn, delovi: [
    { ime: 'telo', m: 'hitin', f: izboci(telo, krljust), boja: bojaV, kosti: ['telo', 'vratD0', 'vratC0', 'vratL0', 'vratD1', 'vratC1', 'vratL1', 'rep0'], kut: [-1.2, -.1, -.65, 1.2, 2.2, .65], rez: .024 },
    { ime: 'vratovi', m: 'hitin', f: izboci(vratF, krljust), boja: bojaV, kosti: vk, kut: [-1.4, .85, -.6, 1.4, 3.35, 1.05], rez: .02 },
    { ime: 'rep', m: 'hitin', f: izboci(rep, krljust), boja: bojaV, kosti: ['telo', ...rk], kut: [-2.0, -.2, -1.2, 1.8, 1.0, 1.7], rez: .022 },
    { ime: 'bodlje', m: 'kost', f: spoj(...bod), boja: (x, y, z, n, ao, iv) => puta(heks(0x6f7f78), .5 + .6 * ao + .4 * iv), kosti: ['telo', ...vk, ...rk], ostrina: 7, kut: [-2.0, .1, -1.3, 1.9, 3.5, 1.7], rez: .0165 }, ...glD ] };
}

/* ───────── BLEDI JELEN ───────── */
export function jelen() {
  const kosti = []; const d = (ime, rod, poz, rep, r) => kosti.push({ ime, rod, poz, rep, r });
  d('kicma', null, [0, 1.12, -.12], [0, 1.14, .1], .22); d('kukovi', 'kicma', [0, 1.12, -.3], [0, 1.08, -.52], .2); d('grudi', 'kicma', [0, 1.13, .2], [0, 1.12, .42], .22);
  d('vrat1', 'grudi', [0, 1.22, .48], [0, 1.45, .66], .13); d('vrat2', 'vrat1', [0, 1.47, .68], [0, 1.68, .8], .1); d('glava', 'vrat2', [0, 1.74, .83], [0, 1.6, 1.12], .09); d('rep', 'kukovi', [0, 1.14, -.66], [0, .95, -.74], .05);
  for (const [s, m] of [['L', 1], ['D', -1]]) {
    d('pred' + s + '1', 'grudi', [m * .12, 1.0, .4], [m * .13, .7, .36], .1); d('pred' + s + '2', 'pred' + s + '1', [m * .13, .67, .36], [m * .13, .34, .39], .05); d('pred' + s + '3', 'pred' + s + '2', [m * .13, .31, .39], [m * .13, .03, .4], .04);
    d('zad' + s + '1', 'kukovi', [m * .12, 1.02, -.46], [m * .14, .68, -.42], .13); d('zad' + s + '2', 'zad' + s + '1', [m * .14, .65, -.42], [m * .14, .4, -.62], .06); d('zad' + s + '3', 'zad' + s + '2', [m * .14, .38, -.63], [m * .14, .03, -.56], .04); }
  const telo = izboci(stopi(.09, elips(0, 1.1, .32, .185, .25, .26), elips(0, 1.13, -.02, .165, .2, .32), elips(0, 1.1, -.42, .18, .21, .24), elips(0, 1.27, .36, .1, .12, .2), cev([[0, 1.18, .42, .16], [0, 1.42, .62, .12], [0, 1.66, .8, .085]], .08)), (x, y, z) => .007 * oblak(x * 16, y * 16, z * 16) + (Math.abs(x) > .07 && y > .95 && y < 1.24 ? .012 * Math.sin(z * 58) * mek(.3, .12, Math.abs(z - .02)) : 0) + .006 * sum(x * 60, y * 60, z * 22));
  const griva = izboci(stopi(.04, cev([[0, 1.02, .46, .13], [0, 1.24, .62, .12], [0, 1.45, .74, .085]], .06), ...[...Array(11)].map((_, i) => { const a = (i - 5) * .24, y = 1.26 - Math.abs(i % 3) * .11; return cev(kriva([[Math.sin(a) * .1, y + .1, .56 + Math.cos(a) * .06], [Math.sin(a) * .15, y - .1, .6 + Math.cos(a) * .08], [Math.sin(a) * .13, y - .34 - .05 * (i % 2), .58 + Math.cos(a) * .06]], 6).map((p, j) => [...p, .034 - j * .0048]), .02); })), (x, y, z) => .01 * Math.sin(x * 90 + z * 60 + 3 * sum(x * 9, y * 6, z * 9)));
  const nog = izboci(par(spoj(stopi(.03, cev([[.115, 1.02, .39, .1], [.13, .82, .37, .068], [.13, .67, .36, .042]], .05), cev([[.13, .67, .36, .042], [.13, .5, .375, .029], [.13, .33, .39, .031], [.13, .12, .4, .024]], .02), elips(.13, .04, .415, .037, .045, .05)),
    stopi(.03, cev([[.11, 1.03, -.45, .135], [.14, .8, -.41, .088], [.14, .65, -.42, .05]], .06), cev([[.14, .65, -.42, .05], [.14, .52, -.53, .033], [.14, .39, -.625, .033]], .02), cev([[.14, .39, -.625, .035], [.14, .24, -.595, .026], [.14, .1, -.57, .025]], .02), elips(.14, .04, -.55, .037, .045, .05)))), (x, y, z) => .003 * sum(x * 50, y * 50, z * 50));
  let gl = stopi(.03, elips(0, 1.74, .86, .075, .085, .11), kapsula([0, 1.72, .92], [0, 1.6, 1.13], .056, .036), elips(0, 1.585, 1.145, .037, .032, .036), par(elips(.05, 1.7, .93, .03, .04, .06)));
  gl = oduzmi(gl, par(elips(.066, 1.74, .925, .02, .018, .026)), .01); gl = oduzmi(gl, par(sfera(.022, 1.595, 1.172, .011)), .006);
  const usi = par(okreni(oduzmi(elips(.13, 1.79, .81, .075, .03, .02), elips(.13, 1.79, .83, .055, .018, .015), .006), 0, .3, .2, [.07, 1.78, .82]));
  const G = [[.04, 1.81, .84], [.16, 1.98, .72], [.36, 2.14, .58], [.5, 2.38, .56], [.5, 2.68, .64], [.4, 2.9, .74]], gk = kriva(G, 18).map((p, i) => [...p, .036 - i * .0014]);
  const gr = (i, t) => { const p = gk[i]; return cev(kriva([p.slice(0, 3), ...t], 7).map((q, j) => [...q, p[3] * .85 - j * .0034]), .012); };
  const rog = par(stopi(.012, cev(gk, .014), gr(2, [[.1, 1.98, .98], [.12, 2.12, 1.08]]), gr(5, [[.28, 2.12, .86], [.3, 2.32, .96]]), gr(8, [[.56, 2.24, .72], [.66, 2.4, .8]]), gr(9, [[.42, 2.4, .4], [.36, 2.58, .32]]), gr(12, [[.64, 2.62, .6], [.76, 2.78, .62]]), gr(13, [[.38, 2.72, .54], [.3, 2.88, .52]]), gr(15, [[.52, 2.86, .74], [.58, 3.0, .8]])));
  const kr = (x, y, z, n, ao, iv) => { const m = oblak(x * 8, y * 8, z * 8); return puta([mix(.86, .62, m + .3), mix(.84, .62, m + .3), mix(.78, .6, m + .3)], (.5 + .5 * ao) * (y < .3 ? .45 + y * 1.8 : 1) + .1 * iv); };
  const sve = ['kicma', 'kukovi', 'grudi', 'vrat1', 'vrat2'], nk = ['L', 'D'].flatMap(s => [1, 2, 3].flatMap(i => ['pred' + s + i, 'zad' + s + i]));
  return { kosti, oznaka: { visina: 2.6, vrh: { kost: 'glava', p: [0, .5, .3] } }, delovi: [
    { ime: 'telo', m: 'krzno', f: telo, boja: kr, kosti: [...sve, 'predL1', 'predD1', 'zadL1', 'zadD1'], kut: [-.27, .78, -.72, .27, 1.82, .95], rez: .013 },
    { ime: 'noge', m: 'krzno', f: nog, boja: (x, y, z, n, ao, iv) => y < .075 ? { c: 0x1d1a18, g: .4, v: 'hitin' } : kr(x, y, z, n, ao, iv), kosti: [...nk, 'grudi', 'kukovi'], ostrina: 6, kut: [-.29, -.01, -.72, .29, 1.2, .54], rez: .0115 },
    { ime: 'griva', m: 'krzno', f: griva, boja: (x, y, z, n, ao, iv) => puta(heks(0xe9e4d4), .42 + .5 * ao + .35 * iv), kosti: ['grudi', 'vrat1', 'vrat2'], kut: [-.24, .68, .38, .24, 1.56, .9], rez: .0105 },
    { ime: 'glava', m: 'krzno', f: spoj(gl, usi), boja: (x, y, z, n, ao, iv) => y < 1.6 && z > 1.12 ? 0x2a2422 : kr(x, y, z, n, ao, iv), kosti: ['glava', 'vrat2'], kut: [-.25, 1.52, .72, .25, 1.88, 1.2], rez: .0085 },
    { ime: 'oci', m: 'sjaj', f: par(sfera(.062, 1.741, .925, .0145)), boja: 0xfff0b0, em: 1, kosti: ['glava'], kut: [-.09, 1.71, .9, .09, 1.77, .95], rez: .006 },
    { ime: 'rogovi', m: 'kost', f: izboci(rog, (x, y, z) => .003 * Math.sin(Math.atan2(z - .7, x) * 30 + y * 40)), boja: (x, y, z, n, ao, iv) => { const t = mek(2.1, 2.95, y); return { c: [mix(.55, .95, t), mix(.46, .9, t), mix(.33, .72, t)], em: .1 * t }; }, kosti: ['glava'], kut: [-.84, 1.74, .25, .84, 3.08, 1.16], rez: .0112 },
    { ime: 'mahovina', f: par(spoj(...[3, 6, 9, 11, 14].map((i, j) => { const p = gk[i]; return izboci(cev([[p[0], p[1], p[2], .02], [p[0] + .01, p[1] - .12 - j * .02, p[2], .018], [p[0], p[1] - .22 - .04 * (j % 2), p[2], .005]], .02), dlaka(.012, 60)); }))), boja: 0x5e7a4a, kosti: ['glava'], kut: [-.62, 1.65, .4, .62, 2.9, .95], rez: .0112 },
    { ime: 'rep', m: 'krzno', f: izboci(cev([[0, 1.16, -.62, .05], [0, 1.02, -.71, .055], [0, .9, -.72, .02]], .03), dlaka(.01, 60)), boja: kr, kosti: ['rep', 'kukovi'], kut: [-.09, .85, -.8, .09, 1.24, -.55], rez: .0105 } ] };
}

/* ───────── POSLEDNJA STRAŽA ───────── */
export function straza() {
  const V = vitez(), K = kosturTelo(.2), uzmi = i => ({ ...V.delovi.find(d => d.ime === i) }), rdj = { boja: RDJA };
  const slem = oduzmi(spoj(ljuska(elips(0, 1.735, -.01, .097, .105, .112), .0072), (x, y, z) => { const r = Math.hypot(x, z * .9); return smax(Math.abs(y - 1.735 + (r - .1) * .45) - .0072, Math.max(r - .19, .09 - r), .006) * .85; }, kapsula([0, 1.83, 0], [0, 1.9, -.01], .014, .004)), kutija(0, 1.55, 0, .3, .13, .3), .004);
  const hel = { kop: spoj(kapsula([.028, -.066, -.95], [.028, -.066, .98], .0155), ...[-.9, -.3, .3, .78].map(z => torus(.028, -.066, z, .018, .006, 'z'))), gl: (x, y, z) => { const X = Math.abs(x - .028), Y = y + .066, Z = z - .98; const kopl = smax(X * 1.6 + Math.abs(Y) - .036 * (1 - steg(Z / .36)), Math.max(-Z, Z - .36), .004); const a = Math.hypot(Y - .06, z - .92), sek = smax(smax(Math.max(a - .2, .135 - Math.hypot(Y + .06, z - .92)), X - .0045 - .006 * steg((.2 - a) / .08), .003), .01 - Y, .004); const kl = kapsula([.028, -.08, .93], [.028, -.066 - .17, .86], .017, .003)(x, y, z); return Math.min(kopl, sek, kl) * .75; } };
  const pl = plast({ y0: .22, sirina: .27, dub: .045, n: 8, dno: .35, dz: .33, krzav: .13, luk: 1.25 });
  const pl2 = oduzmi(pl, (x, y, z) => .16 - Math.abs(sum(x * 11, y * 8, z * 11 + 4)) > 0 ? .02 : .62 - sum(x * 11, y * 8, z * 11 + 4) * 1.05 - .0, .01);
  return { kosti: [...V.kosti, { ime: 'vilica', rod: 'glava', poz: [0, 1.655, 0], rep: [0, 1.6, .08], r: .03 }], oznaka: { visina: 1.95, vrh: { kost: 'sakaD', p: [0, -.066, 1.2] } }, delovi: [
    { ime: 'lobanja', m: 'kost', f: lobanja.gore, boja: (x, y, z, n, ao) => puta(heks(0xb9a988), .4 + .6 * ao), kosti: ['glava'], kut: [-.1, 1.6, -.12, .1, 1.82, .13], rez: .0072 }, { ime: 'vil', m: 'kost', f: lobanja.dole, boja: (x, y, z, n, ao) => puta(heks(0xa8987a), .4 + .6 * ao), kosti: ['vilica'], kut: [-.09, 1.56, -.03, .09, 1.68, .12], rez: .0066 },
    { ime: 'oci', m: 'sjaj', f: par(sfera(.031, 1.683, .062, .0125)), boja: 0x7fd0ff, em: 1, kosti: ['glava'], kut: [-.06, 1.65, .04, .06, 1.71, .09], rez: .006 },
    { ime: 'telo', m: 'kost', f: spoj(K.telo, K.ruke), boja: (x, y, z, n, ao) => puta(heks(0x9a8a6c), .35 + .6 * ao), kosti: ['kukovi', 'kicma', 'grudi', 'vrat', ...SVE_RUKE], ostrina: 7, kut: [-.62, .86, -.17, .62, 1.62, .16], rez: .0112 },
    { ime: 'slem', m: 'metal', f: slem, ...rdj, kosti: ['glava'], kut: [-.21, 1.66, -.23, .21, 1.93, .23], rez: .0085 },
    { ...uzmi('prsluk'), ...rdj }, { ...uzmi('obruci'), ...rdj }, { ...uzmi('naramenice'), ...rdj }, { ...uzmi('ruke'), ...rdj }, { ...uzmi('noge'), ...rdj }, { ...uzmi('kais') },
    { ...uzmi('tunika'), boja: (x, y, z) => puta(heks(0x2f4a5c), .6 + .6 * oblak(x * 9, y * 6, z * 9)) },
    { ime: 'plast', f: pl, boja: (x, y, z) => puta(heks(0x34424f), .55 + .7 * oblak(x * 8, y * 5, z * 8)), tezine: tezinePlasta, kut: [-.46, .05, -.44, .46, 1.53, .16], rez: .013 },
    { ...uzmi('rukD'), ...rdj }, { ...uzmi('rukL'), ...rdj },
    { ime: 'kop', m: 'drvo', f: hel.kop, boja: (x, y, z, n, ao, iv) => puta(heks(0x5e4228), .7 + .5 * iv), okvir: 'sakaD', kut: [0, -.1, -.98, .06, -.03, 1.0], rez: .0085 },
    { ime: 'sek', m: 'metal', f: (x, y, z) => hel.gl(x, -.132 - y, z), boja: (x, y, z, n, ao, iv) => iv > .3 ? { c: 0xcdd6e0, g: .22 } : RDJA(x, y, z, n, ao, iv), okvir: 'sakaD', kut: [0, -.35, .68, .06, .13, 1.36], rez: .0055 } ] };
}
