import { kapsula, elips, sfera, kutija, valjak, torus, cev, kriva, stopi, spoj, par, oduzmi, presek, ljuska, naduj, izboci, okreni, pomeri, suknja, sum, oblak, greben, mek, mix, steg, smax, smin } from './polje.mjs';
import { ljudskeKosti, SVE_RUKE, SVE_NOGE, TRUP, ruka, trup, pesnica, uRuci, plast, tezinePlasta, tezineSkuta, KUT } from './covek.mjs';
import { heks } from './mreza.mjs';
export const puta = (c, k) => c.map(q => q * k);
export const prekroj = (kosti, izm) => kosti.map(k => izm[k.ime] ? { ...k, poz: izm[k.ime][0], rep: izm[k.ime][1], r: izm[k.ime][2] || k.r } : k);

export const lobanja = (() => {
  let f = stopi(.02, elips(0, 1.715, -.012, .076, .088, .094), elips(0, 1.665, .045, .052, .045, .05), par(kapsula([.052, 1.672, .062], [.068, 1.68, .0], .0095)), par(kapsula([.012, 1.708, .086], [.05, 1.71, .07], .012)));
  f = oduzmi(f, par(elips(.031, 1.683, .09, .022, .02, .034)), .008);
  f = oduzmi(f, stopi(.006, par(elips(.007, 1.652, .098, .0065, .012, .022))), .004);
  const zubi = (y0, d) => { const o = []; for (let i = 0; i < 5; i++) { const a = .13 + i * .27; o.push(kapsula([Math.sin(a) * .037, y0, .05 + Math.cos(a) * .043], [Math.sin(a) * .036, y0 + d, .049 + Math.cos(a) * .042], .0062, .0048)); } return par(spoj(...o)); };
  const vil = stopi(.01, par(cev([[.0, 1.592, .088, .0125], [.032, 1.6, .066, .012], [.054, 1.615, .02, .0115], [.06, 1.655, -.002, .009]], .01)));
  return { gore: spoj(f, zubi(1.634, -.013)), dole: spoj(vil, zubi(1.6, .013)) };
})();
export function kosturTelo(R = .17) {
  const rebra = []; for (let i = 0; i < 8; i++) { const y = 1.435 - i * .034, w = .098 + .045 * Math.sin((i + 1) / 8 * 2.4), z = .085 + .03 * Math.sin((i + 1) / 8 * 2.2), pad = .028 + i * .006; rebra.push(cev(kriva(i < 6 ? [[.012, y + .02, -.08], [w * .75, y + .012, -.088], [w * 1.08, y - .012, -.01], [w * .8, y - pad, z * .8], [.018, y - pad * .82, z + .012]] : [[.012, y + .02, -.08], [w * .75, y + .012, -.088], [w * 1.02, y - .012, -.01], [w * .85, y - pad * .9, z * .5]], 8).map(p => [...p, .0092]), .004)); }
  const kic = []; for (let i = 0; i < 17; i++) { const y = .97 + i * .0385; const z = -.055 - .028 * Math.sin((y - .97) / .55 * 3); kic.push(stopi(.008, elips(0, y, z, .021, .0145, .021), kapsula([0, y, z - .012], [0, y - .012, z - .038], .007))); }
  const kar = spoj(oduzmi(par(elips(.066, .985, -.02, .068, .072, .06)), spoj(elips(0, 1.03, .045, .115, .085, .07), par(elips(.06, .935, .025, .026, .026, .05))), .012), elips(0, .965, -.06, .036, .052, .02));
  const grk = spoj(cev([[0, 1.43, .108, .015], [0, 1.27, .125, .012]]), par(cev([[.02, 1.445, .1, .0085], [.09, 1.47, .06, .0085], [R - .01, 1.468, 0, .0105]])), par(oduzmi(elips(.095, 1.37, -.108, .05, .075, .014), elips(.095, 1.37, -.13, .04, .06, .014))));
  const cvor = (p, r) => sfera(p[0], p[1], p[2], r);
  const ru = par(spoj(stopi(.012, cvor(ruka(0, 0, 0, R), .0265), cev([[...ruka(.02, 0, 0, R), .0155], [...ruka(.15, 0, 0, R), .0125], [...ruka(.265, 0, 0, R), .0165]]), cvor(ruka(.275, .012, 0, R), .017), cvor(ruka(.275, -.012, 0, R), .017)),
    stopi(.008, cev([[...ruka(.295, .009, .003, R), .012], [...ruka(.53, .012, .005, R), .0095]]), cvor(ruka(.53, .01, .005, R), .014)), cev([[...ruka(.285, -.011, -.01, R), .0125], [...ruka(.53, -.01, -.004, R), .009]])));
  const no = par(spoj(stopi(.014, sfera(.086, .94, 0, .028), cev([[.088, .93, 0, .018], [.118, .905, 0, .02], [.106, .72, .008, .0155], [.102, .54, .006, .0205]]), sfera(.118, .52, .0, .024), sfera(.088, .52, 0, .024)), elips(.103, .52, .036, .02, .024, .012),
    stopi(.01, cev([[.1, .49, .004, .023], [.103, .3, -.002, .0145], [.108, .1, -.012, .017]])), cev([[.128, .47, -.012, .0095], [.128, .12, -.018, .0085]]), stopi(.012, elips(.108, .045, -.035, .024, .035, .035), cev([[.108, .06, 0, .02], [.112, .035, .07, .018]])), ...[0, 1, 2, 3].map(i => cev([[.09 + i * .014, .035, .06, .009], [.086 + i * .018, .018, .135 - Math.abs(i - 1) * .008, .008], [.084 + i * .02, .014, .165 - Math.abs(i - 1) * .01, .0085]], .004))));
  return { telo: spoj(...kic, kar, grk, par(spoj(...rebra))), ruke: ru, noge: no };
}
const kostBoja = (b = 0xc9b895) => (x, y, z, n, ao, iv) => puta(heks(b), (.42 + .58 * ao) * (.85 + .3 * oblak(x * 24, y * 24, z * 24)) + .12 * iv);
export const kosaka = () => { const p = [elips(0, -.035, 0, .014, .036, .028)]; for (let i = 0; i < 4; i++) { const z = .028 - i * .019; p.push(cev([[0, -.066, z, .0085], [-.03, -.09, z, .0078], [-.045, -.07, z, .0072], [-.04, -.05, z, .0065]], .003)); } p.push(cev([[0, -.02, .032, .009], [-.032, -.045, .043, .008], [-.048, -.06, .03, .007]], .003)); return spoj(...p); };
export const RDJA = (x, y, z, n, ao, iv) => { const r = oblak(x * 26 + 3, y * 26, z * 26) + .25 * iv; return r > .02 ? { c: 0x767b82, g: .45 } : { c: puta(heks(0x44332a), .55 + .6 * ao), g: .82, me: .35 }; };
const sablja = f => (x, y, z) => { const t = steg((z - .05) / .66), w = .03 - .02 * mek(.8, 1, t) + .003 * sum(z * 60, 3.3); return smax(smax(Math.abs(y + .066 + .012 * Math.sin(t * 3)) - w, Math.abs(x - .026) - .0062, .003), Math.max(.03 - z, z - .72), .004) * .8; };
const drska = spoj(kapsula([.026, -.066, -.1], [.026, -.066, .04], .0135), kutija(.026, -.066, .046, .013, .075, .011, .005), sfera(.026, -.066, -.108, .019));

function kosturOsnova(dod, { oko = 0xff7a2a, R = .17 } = {}) {
  const K = kosturTelo(R);
  return { kosti: [...ljudskeKosti({ rame: R }), { ime: 'vilica', rod: 'glava', poz: [0, 1.655, 0], rep: [0, 1.6, .08], r: .03 }], oznaka: { visina: 1.82, vrh: { kost: 'sakaD', p: [0, -.066, .7] } }, delovi: [
    { ime: 'lobanja', m: 'kost', f: lobanja.gore, boja: kostBoja(), kosti: ['glava'], kut: [-.1, 1.6, -.12, .1, 1.82, .13], rez: .0072, oss: .0018 },
    { ime: 'vilica', m: 'kost', f: lobanja.dole, boja: kostBoja(0xb8a680), kosti: ['vilica'], kut: [-.09, 1.56, -.03, .09, 1.68, .12], rez: .0066 },
    { ime: 'oci', m: 'sjaj', f: par(sfera(.031, 1.683, .062, .0125)), boja: oko, em: 1, kosti: ['glava'], kut: [-.06, 1.65, .04, .06, 1.71, .09], rez: .006 },
    { ime: 'telo', m: 'kost', f: K.telo, boja: kostBoja(), kosti: ['kukovi', 'kicma', 'grudi', 'vrat'], kut: [-.2, .88, -.17, .2, 1.62, .16], rez: .0088 },
    { ime: 'ruke', m: 'kost', f: K.ruke, boja: kostBoja(), kosti: SVE_RUKE, ostrina: 9, kut: KUT.ruke, rez: .0092 },
    { ime: 'noge', m: 'kost', f: K.noge, boja: kostBoja(), kosti: SVE_NOGE, ostrina: 9, kut: [-.18, -.01, -.09, .18, .99, .19], rez: .0095 },
    ...['D', 'L'].map(s => ({ ime: 'saka' + s, m: 'kost', f: uRuci(kosaka(), s), boja: kostBoja(), okvir: 'saka' + s, kut: [-.06, -.11, -.05, .06, .01, .06], rez: .006 })), ...dod] };
}
const krpa = (o) => suknja({ y0: .5, y1: 1.0, rub: [.145, .105, .2, .18], n: 8, dub: .03, deb: .0105, krzav: .09, ...o });
export const kostur = () => kosturOsnova([
  { ime: 'krpe', f: krpa({ prorez: .8 }), boja: (x, y, z) => puta(heks(0x5a2a22), .8 + .4 * oblak(x * 14, y * 8, z * 14)), tezine: tezineSkuta(.6, .98, .72), kut: [-.26, .36, -.24, .26, 1.02, .24], rez: .0122 },
  { ime: 'kais', m: 'koza', f: presek(ljuska(elips(0, .985, -.005, .16, .2, .122), .009), kutija(0, .985, 0, .3, .022, .3)), boja: 0x3a2416, kosti: ['kukovi'], kut: [-.19, .95, -.15, .19, 1.02, .15], rez: .0095 },
  { ime: 'slem', m: 'metal', f: oduzmi(spoj(ljuska(elips(0, 1.722, -.01, .092, .098, .11), .0065), torus(0, 1.728, -.01, .1, .0085, 'y', .96, 1.14), kutija(0, 1.69, .108, .01, .05, .006)), spoj(kutija(0, 1.6, 0, .3, .118, .3), sfera(.09, 1.8, .03, .035)), .004), boja: RDJA, kosti: ['glava'], kut: [-.13, 1.62, -.15, .13, 1.84, .14], rez: .0085 },
  { ime: 'naram', m: 'metal', f: presek(ljuska(elips(-.19, 1.46, -.005, .075, .065, .08), .0065), (x, y) => 1.44 - y), boja: RDJA, kosti: ['kljucnaD', 'nadlakticaD'], kut: [-.28, 1.42, -.1, -.1, 1.54, .1], rez: .0085 },
  { ime: 'sablja', m: 'metal', f: sablja(), boja: RDJA, okvir: 'sakaD', kut: [.0, -.13, .02, .05, -.01, .74], rez: .0058 },
  { ime: 'drska', m: 'metal', f: drska, boja: RDJA, okvir: 'sakaD', kut: [-.01, -.16, -.14, .06, .03, .07], rez: .007 },
  { ime: 'stit', m: 'drvo', f: izboci(oduzmi(stopi(.004, okreni(valjak(0, 0, 0, .21, .011), 0, 0, Math.PI / 2), okreni(torus(0, 0, 0, .205, .0135), 0, 0, Math.PI / 2), elips(.02, 0, 0, .03, .055, .055)), spoj(sfera(0, .19, .15, .085), sfera(0, -.2, -.1, .05)), .006), (x, y, z) => .0025 * Math.sin(z * 160)), boja: (x, y, z, n, ao, iv) => { const r = Math.hypot(y, z); return r > .188 || r < .06 ? RDJA(x, y, z, n, ao, iv) : puta(heks(0x5a3d26), .7 + .5 * oblak(x * 9, y * 6, z * 60)); }, okvir: 'podlakticaL', kut: [-.02, -.23, -.23, .06, .23, .23], rez: .0095 },
].map(d => d.ime === 'stit' ? { ...d, f: pomeri(d.f, .05, -.12, 0), kut: [.02, -.36, -.24, .12, .12, .24] } : d));
export const strelac = () => kosturOsnova([
  { ime: 'krpe', f: krpa({ y0: .42, prorez: .6 }), boja: (x, y, z) => puta(heks(0x37452c), .8 + .4 * oblak(x * 14, y * 8, z * 14)), tezine: tezineSkuta(.6, .98, .72), kut: [-.26, .28, -.24, .26, 1.02, .24], rez: .0122 },
  { ime: 'kapa', f: oduzmi(ljuska(stopi(.05, elips(0, 1.705, -.02, .112, .128, .13), kapsula([0, 1.75, -.08], [0, 1.68, -.2], .05, .015), elips(0, 1.52, -.02, .165, .09, .125)), .0105), stopi(.02, elips(0, 1.68, .13, .078, .1, .1), kutija(0, 1.4, 0, .4, .07, .4), elips(0, 1.52, .15, .08, .1, .09)), .012), boja: (x, y, z) => puta(heks(0x3d4c30), .8 + .4 * oblak(x * 14, y * 8, z * 14)), kosti: ['glava', 'grudi', 'vrat'], ostrina: 3, kut: [-.21, 1.44, -.26, .21, 1.86, .16], rez: .0118 },
  { ime: 'tobolac', m: 'koza', f: spoj(oduzmi(kapsula([.09, 1.1, -.13], [-.1, 1.44, -.15], .045), sfera(-.12, 1.49, -.152, .05)), ...[0, 1, 2, 3].map(i => cev([[-.09 + i * .008, 1.42, -.16 + i * .012, .005], [-.145 + i * .017, 1.55, -.165 + i * .014, .006], [-.155 + i * .017, 1.58, -.167 + i * .014, .013]], .004)), cev([[.1, 1.08, -.1, .012], [.13, 1.2, .1, .012], [-.05, 1.4, .13, .012], [-.13, 1.46, 0, .012]], .02)), boja: (x, y) => y > 1.53 ? 0xb8b0a0 : 0x4a2f1c, kosti: ['grudi', 'kicma'], kut: [-.2, 1.02, -.22, .17, 1.61, .16], rez: .0088 },
  { ime: 'luk', m: 'drvo', f: spoj(cev(kriva([[-.026, -.066 + .0, -.62, 0], [-.026, -.13, -.45, 0], [-.026, -.066, 0, 0], [-.026, -.13, .45, 0], [-.026, -.066, .62, 0]].map(p => [p[0], -p[1] - .132 - .12 * Math.abs(p[2]) , p[2], 0]), 14).map((p, i) => [p[0], p[1] - .0, p[2], .0085 + .007 * Math.sin(i / 14 * Math.PI)]), .01), kapsula([-.026, -.066 + .06, -.6], [-.026, -.006, .6], .0032)), boja: (x, y, z, n, ao, iv) => puta(heks(0x7a5430), .8 + .4 * iv), okvir: 'sakaL', kut: [-.06, -.2, -.66, .02, .06, .66], rez: .0068 },
], { oko: 0x8dff5a });

/* Utvare: isti kalup, različite glave i ukrasi */
function sablast({ boja, oci, kruna = 0, velo = 0, kandze = 1 }) {
  const kosti = ljudskeKosti({ rame: .15 });
  const B = heks(boja), tk = k => (x, y, z) => ({ c: puta(B, k * (.7 + .5 * oblak(x * 9, y * 5, z * 9))), em: .12 });
  const telo = izboci(stopi(.05, elips(0, 1.3, -.01, .15, .2, .11), kapsula([-.13, 1.44, -.02], [.13, 1.44, -.02], .058), elips(0, 1.08, 0, .115, .2, .1)), (x, y, z) => .008 * Math.sin(x * 70 + 3 * sum(x * 5, y * 4, z * 5)));
  const rep = suknja({ y0: .02, y1: 1.12, rub: [.12, .1, .34, .34], cz1: -.18, n: 9, dub: .06, deb: .0185, krzav: .16 });
  const rep2 = suknja({ y0: .2, y1: 1.1, rub: [.105, .085, .22, .22], cz1: -.1, n: 7, dub: .05, deb: .018, krzav: .16, faza: 2 });
  const kap = velo ? stopi(.05, ljuska(elips(0, 1.71, -.012, .098, .125, .118), .011), suknja({ y0: 1.02, y1: 1.72, rub: [.1, .115, .21, .19], n: 11, dub: .03, deb: .0112, luk: 2.3, ugao: Math.PI, krzav: .05 })) : ljuska(stopi(.05, elips(0, 1.7, -.02, .115, .14, .138), kapsula([0, 1.78, -.08], [0, 1.74, -.25], .05, .012), elips(0, 1.52, -.02, .17, .1, .12)), .0115);
  const kapa = oduzmi(kap, stopi(.03, elips(0, 1.68, .13, .075, .11, .105), elips(0, 1.52, .16, .05, .09, .08)), .014);
  const lice = velo ? stopi(.02, elips(0, 1.705, -.004, .07, .096, .088), elips(0, 1.63, .025, .045, .05, .055), elips(0, 1.67, .085, .01, .025, .018)) : lobanja.gore;
  const ruk = izboci(oduzmi(par(cev([[...ruka(-.01, 0, 0, .15), .058], [...ruka(.26, 0, 0, .15), .05], [...ruka(.48, -.03, 0, .15), .092]], .04)), par(cev([[...ruka(.36, -.02, 0, .15), .03], [...ruka(.56, -.035, 0, .15), .095]])), .008), (x, y, z) => .006 * sum(x * 40, y * 25, z * 40));
  const prsti = () => { const o = [elips(0, -.03, 0, .016, .036, .03)]; for (let i = 0; i < 4; i++) { const z = .03 - i * .02; o.push(cev([[0, -.06, z, .0095], [-.006, -.115, z * 1.35, .0082], [-.02, -.165, z * 1.5, .0065], [-.045, -.205, z * 1.5, .0035]], .004)); } o.push(cev([[0, -.02, .03, .0095], [-.02, -.07, .06, .0075], [-.04, -.11, .055, .0035]], .004)); return spoj(...o); };
  const d = [
    { ime: 'lice', m: 'kost', f: lice, boja: () => ({ c: puta(B, .75), em: velo ? .3 : .16 }), kosti: ['glava'], kut: [-.1, 1.56, -.12, .1, 1.82, .13], rez: .0082 },
    { ime: 'oci', m: 'sjaj', f: par(elips(.031, 1.685, velo ? .078 : .066, .013, velo ? .006 : .011, .008)), boja: oci, em: 1, kosti: ['glava'], kut: [-.06, 1.66, .04, .06, 1.71, .1], rez: .006 },
    { ime: 'telo', f: telo, boja: tk(.55), kosti: ['kukovi', 'kicma', 'grudi'], kut: [-.23, .85, -.16, .23, 1.55, .16], rez: .012 },
    { ime: 'rep', f: rep, boja: tk(.7), tezine: tezineSkuta(.1, 1.05, .55), kut: [-.48, -.16, -.62, .48, 1.15, .32], rez: .0145 },
    { ime: 'rep2', f: rep2, boja: tk(.5), tezine: tezineSkuta(.1, 1.05, .55), kut: [-.34, .0, -.42, .34, 1.13, .24], rez: .0145 },
    { ime: 'kapa', f: kapa, boja: tk(.85), kosti: ['glava', 'vrat', 'grudi'], ostrina: 3, kut: [-.27, .95, -.3, .27, 1.9, .16], rez: .0125 },
    { ime: 'rukavi', f: ruk, boja: tk(.75), kosti: SVE_RUKE, kut: [-.62, .86, -.13, .62, 1.55, .13], rez: .0125 },
    ...['D', 'L'].map(s => ({ ime: 'kandze' + s, m: 'kost', f: uRuci(prsti(), s), boja: () => ({ c: puta(B, .9), em: .3 }), okvir: 'saka' + s, kut: [-.08, -.23, -.07, .08, .02, .08], rez: .0066 })),
  ];
  if (kruna) {
    const K = []; const kr = (p, d, r, l) => K.push((x, y, z) => { const L = Math.hypot(...d), u = d.map(q => q / L), X = x - p[0], Y = y - p[1], Z = z - p[2], t = X * u[0] + Y * u[1] + Z * u[2]; const q = Math.sqrt(Math.max(0, X * X + Y * Y + Z * Z - t * t)); return smax(q - r * (1 - t / l) * (t < l * .15 ? .6 + t / l * 2.7 : 1), -t, .004) * .8; });
    for (let i = 0; i < 11; i++) { const a = -2.4 + i * .48; kr([Math.sin(a) * .1, 1.78, Math.cos(a) * .1 - .02], [Math.sin(a) * .55, 1, Math.cos(a) * .55], .028, .2 + .12 * Math.abs(Math.cos(a * 1.5))); }
    for (const s of [-1, 1]) for (let i = 0; i < 5; i++) kr([s * (.12 + i * .02), 1.45, -.06 + i * .02], [s * (.5 + i * .25), 1 - i * .12, -.45 + i * .16], .04, .36 - i * .035);
    for (let i = 0; i < 4; i++) kr([0, 1.42 - i * .1, -.1], [0, .5, -1], .04, .3 - i * .04);
    d.push({ ime: 'kristali', m: 'sjaj', f: spoj(...K), boja: (x, y, z, n) => ({ c: [mix(.5, .85, y - 1.3), .35 + .3 * n[1], 1], em: .32, g: .12 }), kosti: ['glava', 'grudi'], kut: [-.5, .98, -.46, .5, 2.12, .3], rez: .0125 });
  }
  return { kosti, oznaka: { visina: kruna ? 2.1 : 1.85 }, delovi: d };
}
export const utvara = () => sablast({ boja: 0x9fd4e8, oci: 0xffffff });
export const vila = () => sablast({ boja: 0x4dffa0, oci: 0xe8fff2, velo: 1 });
export const grobna = () => sablast({ boja: 0xb48cff, oci: 0xffe0ff, kruna: 1 });

/* ───────── PAUCI ───────── */
export function paukKosti(m = 1, tel = .34) {
  const k = [{ ime: 'telo', poz: [0, tel * m, .06 * m], rep: [0, tel * m, .14 * m], r: .1 * m }, { ime: 'glava', rod: 'telo', poz: [0, tel * m, .16 * m], rep: [0, tel * m, .24 * m], r: .06 * m }, { ime: 'zadak', rod: 'telo', poz: [0, (tel + .02) * m, -.04 * m], rep: [0, (tel + .07) * m, -.34 * m], r: .16 * m }];
  const noge = [];
  for (let i = 0; i < 4; i++) for (const s of [1, -1]) {
    const th = [.62, 1.2, 1.85, 2.55][i], c = Math.sin(th) * s, d = Math.cos(th), n = i + (s > 0 ? 'L' : 'D'), dl = [1.12, .96, .96, 1.16][i];
    const t = (r, h, w = 0) => [(c * r * dl + s * .06) * m, h * m, (d * r * dl + .1 - i * .025) * m];
    const A = t(.05, tel - .02), B = t(.3, tel + .2), C = t(.53, tel - .08), D = t(.7, 0);
    k.push({ ime: 'noga' + n + '1', rod: 'telo', poz: A, rep: B, r: .03 * m }, { ime: 'noga' + n + '2', rod: 'noga' + n + '1', poz: B, rep: C, r: .024 * m }, { ime: 'noga' + n + '3', rod: 'noga' + n + '2', poz: C, rep: D, r: .016 * m });
    noge.push({ n, A, B, C, D, i, s });
  }
  return { k, noge };
}
const nogaPauka = ({ A, B, C, D }, m, deb = 1) => { const u = (p, r) => [...p, r * m * deb], sr = (p, q, t, y = 0) => [mix(p[0], q[0], t), mix(p[1], q[1], t) + y * m, mix(p[2], q[2], t)];
  return stopi(.012 * m, cev([u(A, .024), u(sr(A, B, .5, .025), .032), u(B, .021)], .02 * m), cev([u(B, .023), u(sr(B, C, .5, .02), .024), u(C, .0145)], .015 * m), cev([u(C, .0165), u(sr(C, D, .5, .015), .0125), u(D, .0045)], .01 * m)); };
const dlaka = (a, f) => (x, y, z) => a * (sum(x * f, y * f * .7, z * f) + .7 * sum(x * f * 2.3, y * f * 2, z * f * 2.3));
export function pauk() {
  const { k, noge } = paukKosti(1), ko = noge.flatMap(n => [1, 2, 3].map(i => 'noga' + n.n + i));
  const S = (x, y, z, n, ao, iv) => puta(heks(0x3a2c24), .6 + .5 * ao + .4 * iv + .3 * sum(x * 40, y * 40, z * 40));
  return { kosti: k, oznaka: { visina: .7 }, delovi: [
    { ime: 'telo', m: 'hitin', f: izboci(stopi(.03, elips(0, .345, .09, .095, .068, .12), elips(0, .37, .15, .062, .05, .06), par(cev([[.028, .33, .2, .026], [.03, .29, .25, .021], [.026, .25, .255, .012]], .01))), dlaka(.004, 60)), boja: S, kosti: ['telo', 'glava'], kut: [-.12, .22, -.06, .12, .44, .29], rez: .0088 },
    { ime: 'zadak', m: 'krzno', f: izboci(stopi(.03, elips(0, .4, -.2, .15, .135, .19), kapsula([0, .37, -.36], [0, .34, -.41], .025, .01)), dlaka(.011, 55)), boja: (x, y, z, n, ao, iv) => { const g = Math.abs(x) < .055 * Math.abs(Math.sin((z + .2) * 22)) && y > .45; return g ? { c: 0xc4461f, em: .12 } : puta(heks(0x41332a), .5 + .5 * ao + .5 * iv); }, kosti: ['zadak'], kut: [-.19, .23, -.44, .19, .57, .02], rez: .011 },
    { ime: 'oci', m: 'sjaj', f: par(spoj(sfera(.02, .395, .204, .0125), sfera(.045, .39, .192, .01), sfera(.014, .37, .212, .009), sfera(.052, .405, .165, .008))), boja: 0xff4a20, em: .9, kosti: ['glava'], kut: [-.07, .35, .14, .07, .42, .23], rez: .0055 },
    { ime: 'noge', m: 'hitin', f: izboci(spoj(...noge.map(n => nogaPauka(n, 1))), dlaka(.0035, 90)), boja: (x, y, z, n, ao, iv) => puta(heks(Math.sin(Math.hypot(x, z) * 42) > .5 ? 0x7a5636 : 0x33261f), .7 + .4 * ao + .4 * iv), kosti: ko, ostrina: 8, kut: [-.88, -.02, -.65, .88, .62, .85], rez: .0125 } ] };
}

/* ───────── TROL ───────── */
export function trol() {
  const R = .3;
  const kosti = prekroj(ljudskeKosti({ rame: R, kuk: .13 }), { kukovi: [[0, .86, -.02], [0, .95, -.02], .2], kicma: [[0, 1.0, -.02], [0, 1.15, 0], .2], grudi: [[0, 1.2, .0], [0, 1.45, .03], .24], vrat: [[0, 1.48, .1], [0, 1.52, .16], .1], glava: [[0, 1.53, .19], [0, 1.66, .25], .12], kljucnaL: [[.1, 1.45, .02], [.27, 1.46, 0], .1], kljucnaD: [[-.1, 1.45, .02], [-.27, 1.46, 0], .1],
    butinaL: [[.13, .84, 0], [.15, .5, .03], .12], butinaD: [[-.13, .84, 0], [-.15, .5, .03], .12], potkolenicaL: [[.15, .46, .03], [.16, .12, -.02], .09], potkolenicaD: [[-.15, .46, .03], [-.16, .12, -.02], .09], stopaloL: [[.16, .09, -.02], [.175, .03, .15], .07], stopaloD: [[-.16, .09, -.02], [-.175, .03, .15], .07] });
  const K = heks(0x5f7355), bora = (x, y, z) => .011 * oblak(x * 14, y * 14, z * 14) + .012 * mek(.62, .8, greben(x * 9 + 4, y * 9, z * 9, 2)) * mek(.0, .3, sum(x * 3, y * 3, z * 3 + 9));
  const boja = (x, y, z, n, ao, iv) => { const s = mek(-.1, .5, n[2]) * mek(1.45, 1.1, y) * mek(.25, .1, Math.abs(x)); return [0, 1, 2].map(i => mix(K[i], [.62, .58, .42][i], s * .7) * (.55 + .45 * ao) * (.9 + .3 * oblak(x * 11, y * 11, z * 11)) + .1 * iv); };
  const telo = izboci(stopi(.07, elips(0, 1.33, -.02, .27, .23, .2), elips(0, 1.06, .06, .22, .22, .2), elips(0, .9, -.01, .2, .13, .16), par(elips(.12, 1.37, .11, .13, .09, .08)), par(elips(.17, 1.47, -.05, .15, .1, .12)), elips(0, 1.44, -.13, .2, .13, .1), kapsula([0, 1.45, .04], [0, 1.54, .16], .11)), bora);
  const ru = izboci(par(stopi(.05, sfera(...ruka(.0, 0, 0, R), .125), cev([[...ruka(.05, 0, 0, R), .1], [...ruka(.15, .02, .02, R), .098], [...ruka(.28, 0, 0, R), .07]], .05), cev([[...ruka(.29, 0, 0, R), .07], [...ruka(.38, .012, 0, R), .09], [...ruka(.54, 0, 0, R), .06]], .05))), bora);
  const no = izboci(par(stopi(.05, cev([[.13, .84, 0, .13], [.145, .66, .03, .115], [.15, .47, .03, .08]], .05), cev([[.15, .46, .03, .08], [.158, .33, -.01, .086], [.16, .1, -.02, .058]], .04), elips(.165, .05, .04, .078, .055, .13), ...[0, 1, 2].map(i => sfera(.115 + i * .05, .035, .165, .032)))), bora);
  const gl = izboci(stopi(.025, elips(0, 1.6, .2, .1, .105, .12), elips(0, 1.535, .265, .088, .06, .08), par(kapsula([.01, 1.635, .305], [.075, 1.63, .27], .02)), elips(0, 1.585, .335, .03, .036, .04), par(sfera(.022, 1.572, .335, .018)), par(okreni(elips(.14, 1.61, .17, .055, .035, .016), 0, .5, .35, [.11, 1.6, .17]))), (x, y, z) => .004 * oblak(x * 40, y * 40, z * 40));
  const glav = oduzmi(oduzmi(gl, par(elips(.043, 1.61, .32, .022, .014, .03)), .01), kapsula([-.05, 1.532, .35], [.05, 1.532, .35], .0075), .008);
  const buz = izboci(cev([[.028, -.066, -.16, .024], [.028, -.066, .25, .034], [.028, -.066, .55, .066], [.028, -.066, .8, .092], [.028, -.066, .92, .07]], .05), (x, y, z) => .012 * sum(x * 30, y * 30, z * 9) + .006 * Math.sin(Math.atan2(y + .066, x - .028) * 9 + 2 * sum(z * 6, 1.2)));
  const klinci = []; for (let i = 0; i < 14; i++) { const a = i * 2.4, z = .5 + i * .029; klinci.push(kapsula([.028 + Math.cos(a) * .06, -.066 + Math.sin(a) * .06, z], [.028 + Math.cos(a) * .135, -.066 + Math.sin(a) * .135, z], .013, .002)); }
  return { kosti, oznaka: { visina: 1.75, vrh: { kost: 'sakaD', p: [0, -.066, .9] } }, delovi: [
    { ime: 'telo', m: 'put', f: telo, boja, g: .62, kosti: TRUP, kut: [-.4, .74, -.28, .4, 1.68, .32], rez: .0135 },
    { ime: 'ruke', m: 'put', f: ru, boja, g: .62, kosti: [...SVE_RUKE, 'kljucnaL', 'kljucnaD'], kut: [-.78, .84, -.16, .78, 1.62, .17], rez: .0135 },
    { ime: 'noge', m: 'put', f: no, boja, g: .62, kosti: SVE_NOGE, kut: [-.3, -.01, -.17, .3, 1.0, .23], rez: .0135 },
    { ime: 'glava', m: 'put', f: glav, boja, g: .55, kosti: ['glava', 'vrat'], kut: [-.22, 1.44, .06, .22, 1.73, .4], rez: .0088 },
    { ime: 'kljove', m: 'kost', f: spoj(par(cev(kriva([[.045, 1.52, .33], [.056, 1.545, .362], [.06, 1.6, .365]], 5).map((p, i) => [...p, .0135 - i * .002]), .006)), par(cev(kriva([[.07, 1.68, .18], [.115, 1.74, .15], [.12, 1.8, .19]], 6).map((p, i) => [...p, .022 - i * .0032]), .01)), ...[0, 1, 2, 3, 4].map(i => par(cev([[.03 + i * .02, 1.53 - i * .07, -.2 + i * .012, .02], [.035 + i * .024, 1.56 - i * .07, -.27 + i * .012, .004]], .01)))), boja: kostBoja(0xd8c79c), kosti: ['glava', 'grudi', 'kicma'], kut: [-.2, 1.15, -.3, .2, 1.85, .4], rez: .0088 },
    { ime: 'oci', m: 'sjaj', f: par(sfera(.042, 1.609, .296, .0125)), boja: 0xffb52a, em: .9, kosti: ['glava'], kut: [-.07, 1.58, .27, .07, 1.63, .32], rez: .006 },
    { ime: 'krpe', m: 'krzno', f: izboci(suknja({ y0: .52, y1: .96, rub: [.235, .2, .29, .26], cz0: .0, n: 7, dub: .03, deb: .017, krzav: .1 }), dlaka(.01, 50)), boja: (x, y, z, n, ao, iv) => puta(heks(0x4d3826), .6 + .4 * ao + .4 * iv), tezine: tezineSkuta(.65, .92, .66), kut: [-.36, .38, -.33, .36, .99, .33], rez: .0135 },
    { ime: 'kais', m: 'koza', f: spoj(torus(0, .945, .01, .23, .022, 'y', 1, .88), cev([[.24, 1.5, .05, .022], [.0, 1.3, .22, .022], [-.21, 1.0, .13, .022]], .05), cev([[.24, 1.5, .05, .022], [.1, 1.42, -.2, .022], [-.15, 1.1, -.18, .022], [-.21, 1.0, .1, .022]], .05), pomeri(lobanja.gore, .0, -.78, .19)), boja: (x, y, z, n, ao, iv) => z > .2 && y < 1.04 && Math.abs(x) < .09 ? { c: puta(heks(0xc9b895), .5 + .5 * ao), v: 'kost' } : 0x3f2817, kosti: ['kukovi', 'kicma', 'grudi'], kut: [-.3, .82, -.26, .3, 1.58, .35], rez: .0105 },
    ...['D', 'L'].map(s => ({ ime: 'saka' + s, m: 'put', f: uRuci((x, y, z) => pesnica(.002)(x / 1.75, y / 1.75, z / 1.75) * 1.75, s), boja, okvir: 'saka' + s, kut: [-.12, -.21, -.11, .12, .04, .12], rez: .0098 })),
    { ime: 'buzdovan', m: 'drvo', f: buz, boja: (x, y, z, n, ao, iv) => puta(heks(0x6b4a2e), .6 + .4 * ao + .4 * iv), okvir: 'sakaD', kut: [-.1, -.2, -.2, .16, .07, 1.02], rez: .0115 },
    { ime: 'klinci', m: 'metal', f: spoj(...klinci), boja: RDJA, okvir: 'sakaD', kut: [-.13, -.22, .46, .18, .09, .93], rez: .0088 } ] };
}
