import { kapsula, elips, sfera, kutija, valjak, torus, cev, kriva, stopi, spoj, par, oduzmi, presek, ljuska, naduj, izboci, okreni, pomeri, razmera, suknja, sum, oblak, greben, mek, mix, steg, smax } from './polje.mjs';
import { ljudskeKosti, SVE_RUKE, SVE_NOGE, TRUP, ruka, trup, ruke, noge, pesnica, uRuci, glava, oci, bojaKoze, bojaOka, plast, tezinePlasta, tezineSkuta, cizme, KUT } from './covek.mjs';
import { heks } from './mreza.mjs';

const sencaj = (c, k) => c.map(q => q * k);
const ZLATO = { c: 0xd9a441, g: .3, v: 'metal' };
const nabor = (a, f = 16) => (x, y, z) => a * (Math.sin(y * f * 3 + 3 * sum(x * 9, y * 9, z * 9)) * .5 + sum(x * 22, y * 14, z * 22));
const kopca = (y, z, w = .026) => spoj(oduzmi(kutija(0, y, z, w, w * .85, .006, .004), kutija(0, y, z, w * .62, w * .5, .02, .002), .002), kapsula([0, y, z + .003], [w * .8, y, z + .003], .0035));
const kaisF = (T, y, h, d) => presek(ljuska(naduj(T, d), .008), kutija(0, y, 0, .4, h, .4, .003), .004);
const torba = (x, y, z, w = .036) => stopi(.006, elips(x, y - .01, z, w, w * 1.05, w * .7), kutija(x, y + w * .55, z + .004, w * 1.02, w * .42, w * .74, .012));

/* ───────────── ČAROBNICA ───────────── */
export function carobnica() {
  const T = trup(true), kosti = ljudskeKosti({ rame: .172, kuk: .085 });
  const R = .172, MOD = heks(0x23418f), TAM = heks(0x16264f), PODST = heks(0x4aa3b8);
  const vez = (x, y, z, k) => Math.sin(k * 26) * Math.sin(y * 60 + Math.cos(k * 13) * 2);
  const haljina = izboci(stopi(.03, naduj(T, .014)), nabor(.0035));
  const skut = suknja({ y0: .13, y1: 1.05, rub: [.128, .1, .33, .31], n: 11, dub: .042, deb: .0108, prorez: .36, zvono: .95 });
  const donja = suknja({ y0: .26, y1: 1.04, rub: [.116, .09, .235, .225], n: 15, dub: .03, deb: .0105, faza: 1.4, prorez: .1 });
  const bojaSkut = (x, y, z, n) => {
    const k = Math.atan2(x, z), t = steg((1.05 - y) / .92), rub = .36 * (.35 + .65 * t), u = Math.abs(k) - rub;
    if (y < .165 || u * Math.hypot(x, z) < .02) return ZLATO;
    if (y < .3 && vez(x, y, z, k) > .35 + (y - .16) * 4) return ZLATO;
    const unutra = n[0] * x + n[2] * z < -.02; if (unutra) return sencaj(PODST, .55);
    return MOD.map((q, i) => mix(q, TAM[i], .55 * t) * (1 + .1 * sum(x * 30, y * 6, z * 30)));
  };
  const rukav = par(stopi(.03, cev([[...ruka(-.01, 0, 0, R), .062], [...ruka(.15, 0, 0, R), .05], [...ruka(.3, .002, 0, R), .05]]), cev([[...ruka(.3, 0, 0, R), .05], [...ruka(.42, -.006, 0, R), .06], [...ruka(.49, -.012, 0, R), .078]], .03)));
  const rukavS = oduzmi(rukav, par(cev([[...ruka(.4, -.006, 0, R), .04], [...ruka(.56, -.012, 0, R), .078]])), .008);
  const naram = par(okreni(oduzmi(ljuska(elips(.178, 1.468, -.008, .082, .066, .088), .0065), kutija(.178, 1.38, 0, .2, .062, .2), .008), 0, 0, -.25, [.178, 1.468, 0]));
  const kapuljaca = (() => {
    const sp = stopi(.05, elips(0, 1.705, -.022, .118, .142, .142), kapsula([0, 1.77, -.08], [0, 1.69, -.19], .052, .018), elips(0, 1.545, -.03, .128, .075, .115));
    let f = ljuska(sp, .0075);
    f = oduzmi(f, stopi(.03, elips(0, 1.688, .13, .079, .112, .115), elips(0, 1.58, .14, .05, .08, .09)), .012);
    f = smaxD(f, y => 1.485 - y); return izboci(f, (x, y, z) => 0.002 * Math.sin(y * 60 + z * 30 + 2 * sum(x * 12, y * 12, z * 12)));
  })();
  function smaxD(f, g) { return (x, y, z) => smax(f(x, y, z), g(y), .01); }
  const pramen = (t, r) => cev(kriva(t, 14).map((p, i) => [p[0] + .004 * Math.sin(i * 1.1), p[1], p[2], r * (i > 11 ? (15 - i) / 4 : 1)]), .01);
  const kosa = izboci(stopi(.016, oduzmi(elips(0, 1.725, -.008, .083, .098, .1), elips(0, 1.665, .09, .062, .085, .075), .012),
    par(pramen([[.03, 1.8, .055, 0], [.074, 1.74, .068, 0], [.078, 1.64, .075, 0], [.092, 1.52, .108, 0], [.082, 1.38, .128, 0], [.07, 1.22, .115, 0]], .019)),
    par(pramen([[.02, 1.805, .06, 0], [.06, 1.755, .085, 0], [.068, 1.67, .09, 0], [.063, 1.57, .1, 0], [.05, 1.45, .13, 0]], .0125))),
    (x, y, z) => .0024 * Math.sin((Math.abs(x) * 1.6 + z) * 230 + y * 10 + 1.5 * sum(x * 16, y * 4, z * 16)));
  const platno = plast({ y0: .34, sirina: .235, dub: .036, n: 9, dno: .3, dz: .33, krzav: .012, luk: 1.15 });
  const stap = (() => {
    const drvo = izboci(cev([[0, 0, -1.02, .013], [.004, .003, -.5, .015], [-.003, -.002, 0, .0165], [.003, .002, .42, .0145], [0, 0, .62, .018]], .01), (x, y, z) => .0022 * Math.sin(z * 90 + Math.atan2(y, x) * 2) + .0015 * sum(x * 80, y * 80, z * 22));
    const kandza = []; for (let i = 0; i < 4; i++) { const a = i * Math.PI / 2 + .4, c = Math.cos(a), s = Math.sin(a); kandza.push(cev(kriva([[c * .012, s * .012, .6], [c * .062, s * .062, .67], [c * .07, s * .07, .77], [c * .028, s * .028, .87]], 9).map((p, j) => [...p, .0125 - j * .0009]), .008)); }
    const prst = spoj(torus(0, 0, .6, .02, .008, 'z'), torus(0, 0, .56, .018, .005, 'z'), torus(0, 0, .16, .018, .005, 'z'), torus(0, 0, -.16, .018, .005, 'z'), torus(0, 0, -.98, .015, .007, 'z'));
    const kristal = (x, y, z) => { const Z = z - .755, h = Math.abs(Z) * (Z > 0 ? .42 : .62); let m = -1; for (let i = 0; i < 6; i++) { const a = i * Math.PI / 3; m = Math.max(m, x * Math.cos(a) + y * Math.sin(a)); } return (m + h - .048) * .8; };
    return { drvo, kandza: spoj(stopi(.01, ...kandza), prst), kristal };
  })();
  const w = p => (x, y, z) => p(x, y + .066, z); // drška prolazi kroz pesnicu
  return {
    kosti, oznaka: { vrh: { kost: 'sakaD', p: [0, -.066, .76] }, visina: 1.83 }, delovi: [
      { ime: 'lice', m: 'put', f: stopi(.02, glava({ zensko: true, nos: .82, brada: .86 }), kapsula([0, 1.5, -.01], [0, 1.62, .004], .044)), boja: bojaKoze(heks(0xffdcc6), { zensko: true }), kosti: ['glava', 'vrat', 'grudi'], kut: [-.1, 1.47, -.12, .1, 1.82, .13], rez: .0062, oss: .0016 },
      { ime: 'oci', m: 'put', f: oci(.94), boja: bojaOka(0x4fc3ff), kosti: ['glava'], kut: [-.05, 1.66, .06, .05, 1.71, .1], rez: .005 },
      { ime: 'kosa', m: 'krzno', f: kosa, boja: (x, y, z, n, ao) => sencaj(heks(0xe4ddd6), .72 + .28 * ao), kosti: ['glava', 'grudi'], kut: [-.13, 1.18, -.13, .13, 1.85, .17], rez: .0066 },
      { ime: 'haljina', f: haljina, boja: (x, y, z, n, ao, iv) => { const X = Math.abs(x); if (z > .02 && y > 1.12 && X < .006) return ZLATO; if (z > 0 && y > 1.14 && Math.abs(X - (.03 + (y - 1.14) * .22)) < .0075) return ZLATO; if (z > 0 && X < .03 + (y - 1.14) * .22) return y > 1.44 ? heks(0xe2b093) : sencaj(heks(0xcfd4dc), .62); return MOD; }, kosti: TRUP, kut: [-.26, .84, -.18, .26, 1.53, .18], rez: .0095 },
      { ime: 'skut', f: skut, boja: bojaSkut, tezine: tezineSkuta(.5, 1.0, .66), kut: [-.45, .1, -.43, .45, 1.07, .43], rez: .0118 },
      { ime: 'donja', f: donja, boja: (x, y, z) => y < .285 ? ZLATO : sencaj(heks(0x8b93ad), .5 + .15 * sum(x * 40, y * 5, z * 40)), tezine: tezineSkuta(.62, 1.0, .66), kut: [-.33, .23, -.32, .33, 1.05, .32], rez: .0118 },
      { ime: 'rukavi', f: rukavS, boja: (x, y, z) => { const q = (Math.abs(x) - R) * .573 + (1.455 - y) * .82; return q > .468 || (q > .3 && q < .312) ? ZLATO : q > .43 ? PODST : MOD; }, kosti: [...SVE_RUKE, 'kljucnaL', 'kljucnaD'], kut: KUT.ruke, rez: .0095 },
      { ime: 'narukvice', m: 'koza', f: ruke(.02, .036, .031, 0, R, .3), boja: 0x3a2418, kosti: SVE_RUKE, kut: KUT.ruke, rez: .009 },
      { ime: 'naramenice', m: 'metal', f: spoj(naram, par(sfera(.2, 1.505, .055, .012))), boja: (x, y, z, n, ao, iv) => { const X = Math.abs(x); return Math.hypot(X - .2, y - 1.505, z - .055) < .015 ? { c: 0x59d8ff, em: .5, v: 'sjaj' } : iv > .15 || Math.sin(Math.atan2(z, X - .178) * 8) * Math.sin(y * 150) > .6 ? ZLATO : heks(0x7f8ba4); }, kosti: ['kljucnaL', 'kljucnaD', 'nadlakticaL', 'nadlakticaD'], kut: [-.3, 1.38, -.12, .3, 1.56, .12], rez: .0075 },
      { ime: 'kapuljaca', f: kapuljaca, boja: (x, y, z, n) => { const u = n[0] * x + n[1] * (y - 1.68) + n[2] * (z + .02); const ivica = Math.hypot(x / .086, (y - 1.688) / .12) ; if (z > .035 && u > -.01 && ivica < 1.09 && y > 1.56) return ZLATO; return u < 0 ? sencaj(PODST, .6) : TAM.map(q => q * 1.35); }, kosti: ['glava', 'grudi', 'vrat'], ostrina: 3, kut: [-.17, 1.46, -.26, .17, 1.88, .14], rez: .0088 },
      { ime: 'plast', f: platno, boja: (x, y, z, n) => { const un = n[0] * x + n[2] * z > 0; return y < .385 ? ZLATO : un ? TAM.map(q => q * (1.25 + .12 * sum(x * 25, y * 4, z * 25))) : sencaj(PODST, .5); }, tezine: tezinePlasta, kut: [-.5, .1, -.46, .5, 1.53, .16], rez: .0122 },
      { ime: 'kais', m: 'koza', f: spoj(kaisF(T, 1.075, .024, .024), kaisF(T, 1.02, .016, .03), kapsula([.0, 1.0, .13], [.03, .72, .16], .009)), boja: (x, y, z, n, ao, iv) => iv > .3 ? heks(0x8a5a34) : heks(0x4a2c1a), kosti: ['kukovi', 'kicma'], kut: [-.22, .7, -.18, .22, 1.12, .2], rez: .0085 },
      { ime: 'torbice', m: 'koza', f: spoj(torba(.14, 1.0, .07), torba(-.15, 1.0, .05, .03), torba(-.13, .985, -.08, .034)), boja: 0x5e3a22, kosti: ['kukovi'], kut: [-.22, .9, -.15, .22, 1.06, .13], rez: .008 },
      { ime: 'bocice', m: 'sjaj', f: spoj(kapsula([.085, 1.0, .125], [.085, .965, .128], .013), kapsula([.055, 1.0, .135], [.055, .97, .137], .011)), boja: (x) => ({ c: x > .07 ? 0x3cf0b0 : 0xb070ff, em: .35 }), kosti: ['kukovi'], kut: [.03, .93, .1, .11, 1.03, .16], rez: .006 },
      { ime: 'kopce', m: 'metal', f: spoj(kopca(1.075, .118), par(oduzmi(elips(.05, 1.475, .085, .016, .016, .009), elips(.05, 1.475, .1, .009, .009, .01), .003)), cev(kriva([[-.05, 1.47, .09], [0, 1.445, .108], [.05, 1.47, .09]], 8).map(p => [...p, .004]), .004), oduzmi(elips(0, 1.405, .113, .02, .026, .01), elips(0, 1.405, .126, .012, .017, .01), .003)), boja: 0xe0ac48, kosti: ['grudi', 'kicma', 'kukovi'], kut: [-.08, 1.03, .06, .08, 1.5, .15], rez: .0055 },
      { ime: 'ogrlica', m: 'sjaj', f: elips(0, 1.405, .118, .0115, .0165, .009), boja: 0x66e0ff, em: .7, kosti: ['grudi'], kut: [-.02, 1.38, .1, .02, 1.43, .14], rez: .005 },
      { ime: 'noge', m: 'koza', f: noge(.07, .047, .034, .085), boja: 0x1d1a24, kosti: SVE_NOGE, kut: KUT.noge, rez: .0122 },
      { ime: 'cizme', m: 'koza', f: spoj(cizme(.085, .4), par(presek(ljuska((x, y, z) => Math.hypot(x - .098, (z + .008)) - .064, .006), kutija(.098, .37, 0, .1, .012, .1))), par(torus(.1, .12, -.012, .047, .007))), boja: (x, y, z, n, ao, iv) => iv > .35 ? heks(0x9a6a3c) : heks(0x3b2519), kosti: ['potkolenicaL', 'stopaloL', 'potkolenicaD', 'stopaloD'], kut: [-.2, -.01, -.13, .2, .45, .21], rez: .0095 },
      { ime: 'sakaD', m: 'koza', f: uRuci(pesnica(.002), 'D'), boja: 0x33211a, okvir: 'sakaD', kut: [-.05, -.12, -.06, .07, .02, .07], rez: .0055 },
      { ime: 'sakaL', m: 'koza', f: pesnica(.002), boja: 0x33211a, okvir: 'sakaL', kut: [-.07, -.12, -.06, .05, .02, .07], rez: .0055 },
      { ime: 'stap', m: 'drvo', f: w((x, y, z) => stap.drvo(x - .028, y, z)), boja: (x, y, z, n, ao, iv) => sencaj(heks(0x8a6a4c), .7 + .4 * iv + .2 * sum(x * 50, y * 50, z * 9)), okvir: 'sakaD', kut: [-.01, -.11, -1.06, .07, -.02, .68], rez: .0075 },
      { ime: 'kandza', m: 'metal', f: w((x, y, z) => stap.kandza(x - .028, y, z)), boja: (x, y, z, n, ao, iv) => iv > .2 ? ZLATO : heks(0xb9c4d6), okvir: 'sakaD', kut: [-.06, -.16, -1.0, .12, .03, .9], rez: .0065 },
      { ime: 'kristal', m: 'sjaj', f: w((x, y, z) => stap.kristal(x - .028, y, z)), boja: 0x7fe6ff, em: 1, okvir: 'sakaD', kut: [-.04, -.13, .65, .1, .0, .89], rez: .007 },
    ]
  };
}

/* ───────────── HAJDUK ───────────── */
export function hajduk() {
  const T = trup(false), kosti = ljudskeKosti();
  const ZEL = heks(0x2f5138), CRV = heks(0xa3211d), KOZ = heks(0x5b3820);
  const kosulja = izboci(stopi(.03, naduj(T, .008), par(cev([[...ruka(-.02), .064], [...ruka(.14), .066], [...ruka(.3), .058]]))), nabor(.006, 13));
  const rukavi = izboci(par(cev([[...ruka(.05), .064], [...ruka(.16, .004), .069], [...ruka(.28), .06], [...ruka(.38, -.006), .064], [...ruka(.445), .046]], .03)), nabor(.007, 14));
  // jelek bez rukava, otvoren napred
  let jelek = ljuska(naduj(T, .02), .0085);
  jelek = oduzmi(jelek, par(cev([[...ruka(-.045), .082], [...ruka(.2), .1]])), .01);
  jelek = oduzmi(jelek, (x, y, z) => z < 0 ? .1 : Math.abs(x) - .02 - Math.max(0, y - 1.2) * .2, .008);
  jelek = presek(jelek, kutija(0, 1.22, 0, .4, .275, .4), .008);
  const gajtan = (x, y, z) => { const X = Math.abs(x), r = z > 0 ? X - .02 - Math.max(0, y - 1.2) * .2 : 9; return Math.abs(r - .012) < .005 || Math.abs(r - .03) < .004 || (z > 0 && r > .036 && r < .1 && Math.abs(((y * 26) % 1 + 1) % 1 - .5) < .13) || (z < 0 && Math.abs(Math.hypot(X - .06, y - 1.32) - .035) < .005) || (z < 0 && Math.abs(X - .012 - .05 * Math.abs(Math.sin(y * 16))) < .005); };
  const pojas = izboci(presek(ljuska(naduj(T, .03), .014), kutija(0, 1.03, 0, .4, .062, .4), .012), (x, y, z) => .007 * Math.sin(y * 210 + Math.atan2(x, z) * 2.6));
  const dimije = izboci(par(stopi(.04, cev([[.09, .95, 0, .098], [.105, .78, .008, .108], [.112, .6, .008, .096], [.106, .46, 0, .062]], .05))), nabor(.011, 12));
  const suba = izboci(oduzmi(stopi(.03, elips(0, 1.775, -.012, .108, .072, .118), elips(0, 1.835, -.022, .09, .055, .1)), elips(0, 1.66, .0, .076, .1, .1), .01), (x, y, z) => .0055 * (sum(x * 95, y * 95, z * 95) + .8 * sum(x * 200, y * 120, z * 200)));
  const brk = izboci(stopi(.006, par(cev(kriva([[.002, 1.647, .112, 0], [.026, 1.643, .104, 0], [.05, 1.63, .086, 0], [.066, 1.642, .072, 0]], 8).map((p, i) => [p[0], p[1], p[2], .0095 - i * .0008]), .006)), par(kapsula([.012, 1.711, .096], [.045, 1.712, .082], .0055, .0035)), stopi(.02, elips(0, 1.605, .056, .036, .03, .036), par(elips(.05, 1.64, .03, .016, .045, .03)))), (x, y, z) => .0016 * Math.sin(x * 420 + y * 300 + 3 * sum(x * 40, y * 40, z * 40)));
  const kosa = izboci(stopi(.015, oduzmi(elips(0, 1.71, -.025, .086, .095, .1), elips(0, 1.67, .075, .09, .1, .078), .01), elips(0, 1.6, -.075, .058, .07, .03)), (x, y, z) => .004 * Math.sin(x * 190 + z * 160 + 2 * sum(x * 9, y * 9, z * 9)));
  // redenik preko grudi sa sedam noževa
  const rp = kriva([[.15, 1.475, .055], [.09, 1.4, .142], [-.02, 1.26, .152], [-.12, 1.12, .118], [-.158, 1.05, .05]], 14);
  const red = stopi(.01, cev(rp.map(p => [...p, .02]), .012), cev([[.15, 1.475, .055, .02], [.13, 1.5, -.02, .018], [.05, 1.4, -.13, .018], [-.1, 1.15, -.135, .018], [-.158, 1.05, .05, .018]], .03));
  const nozF = [], drsF = []; for (let i = 0; i < 7; i++) { const p = rp[2 + Math.round(i * 1.45)], q = [p[0] + .018, p[1] + .008, p[2] + .02], g = [.32, .86, .12]; nozF.push(kapsula([q[0] - g[0] * .055, q[1] - g[1] * .055, q[2]], [q[0], q[1], q[2]], .0085)); drsF.push(kapsula(q, [q[0] + g[0] * .038, q[1] + g[1] * .038, q[2] + .004], .0068, .0082)); }
  const jatagan = s => { const sec = (x, y, z) => { const t = steg((z - .05) / .66), yy = y + .066 - .05 * Math.sin(t * Math.PI * 1.15) * (t < .9 ? 1 : 1) + .012, w = .021 + .011 * Math.sin(t * Math.PI) - .024 * mek(.86, 1, t); const deb = .0056 * steg((w + (yy)) / (2 * w) + .4); return smax(smax(Math.abs(yy) - w, Math.abs(x) - deb, .003), Math.max(.04 - z, z - .715), .004) * .75; }; return sec; };
  const balcak = spoj(kapsula([0, -.066, -.065], [0, -.066, .045], .0135), kutija(0, -.066, .052, .011, .042, .009, .006), elips(.016, -.066, -.085, .013, .02, .02), elips(-.016, -.066, -.085, .013, .02, .02));
  const mec = { ljut: jatagan() };
  const pl = plast({ y0: .4, sirina: .28, dub: .04, n: 8, dno: .33, dz: .3, krzav: .05, luk: 1.2 });
  const opanak = spoj(cizme(.092, .1), par(cev(kriva([[.118, .035, .15], [.12, .05, .185], [.119, .085, .18]], 5).map((p, i) => [...p, .017 - i * .0022]), .01)));
  const kaisevi = par((x, y, z) => { const r = Math.hypot(x - .107, z + .01), t = steg((y - .1) / .34), R = .045 + .02 * mek(0, .7, t); const s = Math.abs((((y * 13 + Math.atan2(x - .107, z + .01) / 6.283) % 1) + 1) % 1 - .5) / 13 * 2; return smax(smax(Math.abs(r - R) - .006, s * .5 - .009, .004), Math.max(.09 - y, y - .44), .004) * .8; });
  return {
    kosti, oznaka: { vrh: { kost: 'sakaD', p: [0, -.05, .7] }, vrhL: { kost: 'sakaL', p: [0, -.05, .7] }, visina: 1.88 }, delovi: [
      { ime: 'lice', m: 'put', f: stopi(.02, glava({ nos: 1.12, brada: 1.08, mrs: 1 }), kapsula([0, 1.48, -.01], [0, 1.62, .004], .054)), boja: bojaKoze(heks(0xd9a37c)), kosti: ['glava', 'vrat', 'grudi'], kut: [-.1, 1.45, -.12, .1, 1.82, .13], rez: .0062, oss: .0016 },
      { ime: 'oci', m: 'put', f: oci(), boja: bojaOka(0x4a3018), kosti: ['glava'], kut: [-.05, 1.66, .06, .05, 1.71, .1], rez: .005 },
      { ime: 'brk', m: 'krzno', f: brk, boja: 0x2a1b13, kosti: ['glava'], kut: [-.09, 1.56, .0, .09, 1.73, .14], rez: .0055 },
      { ime: 'kosa', m: 'krzno', f: kosa, boja: 0x2a1b13, kosti: ['glava'], kut: [-.11, 1.5, -.14, .11, 1.82, .1], rez: .0085 },
      { ime: 'subara', m: 'krzno', f: suba, boja: (x, y, z, n, ao, iv) => sencaj(heks(0x4b3626), .5 + .6 * ao + .3 * iv), kosti: ['glava'], kut: [-.13, 1.68, -.15, .13, 1.91, .13], rez: .0068 },
      { ime: 'znak', m: 'metal', f: spoj(elips(0, 1.79, .107, .017, .017, .008), cev(kriva([[.02, 1.8, .1], [.04, 1.87, .075], [.03, 1.95, .02], [.01, 2.0, -.06]], 9).map((p, i) => [...p, .013 - i * .001]), .01)), boja: (x, y) => y > 1.81 ? { c: 0xb5231c, v: 'krzno' } : 0xe0ac48, kosti: ['glava'], kut: [-.03, 1.76, -.09, .07, 2.02, .13], rez: .0062 },
      { ime: 'kosulja', f: kosulja, boja: (x, y, z, n, ao) => { const v = Math.abs(x) - Math.max(0, (y - 1.3) * .28); if (z > 0 && y > 1.3 && v < 0) return { c: sencaj(heks(0xd9a37c), .6 + .35 * ao), v: 'put' }; if (z > 0 && y > 1.12 && Math.abs(v - .008) < .008) return Math.sin(y * 190) > -.2 ? CRV : ZLATO; return y > 1.5 && Math.abs(x) < .1 ? CRV : sencaj(heks(0xe6dcc6), .8 + .1 * sum(x * 20, y * 20, z * 20)); }, kosti: [...TRUP, 'nadlakticaL', 'nadlakticaD'], kut: [-.42, .86, -.2, .42, 1.55, .2], rez: .0115 },
      { ime: 'rukavi', f: rukavi, boja: (x, y, z) => { const q = (Math.abs(x) - .19) * .573 + (1.455 - y) * .82; return q > .425 && q < .44 ? CRV : sencaj(heks(0xd6c9ae), .84 + .1 * sum(x * 20, y * 20, z * 20)); }, kosti: [...SVE_RUKE, 'kljucnaL', 'kljucnaD'], kut: KUT.ruke, rez: .0098 },
      { ime: 'podlaktice', m: 'koza', f: spoj(par(cev([[...ruka(.42), .046], [...ruka(.53), .036]])), par(torus(...ruka(.0), .01, .001))), boja: (x, y, z, n, ao, iv) => Math.sin(y * 260) > .8 ? heks(0xb98a4a) : KOZ, kosti: SVE_RUKE, kut: KUT.ruke, rez: .0085 },
      { ime: 'jelek', m: 'koza', f: jelek, boja: (x, y, z) => gajtan(x, y, z) ? ZLATO : ZEL.map(q => q * (1 + .12 * sum(x * 26, y * 26, z * 26))), kosti: TRUP, kut: [-.27, .93, -.2, .27, 1.52, .21], rez: .0078 },
      { ime: 'pojas', f: pojas, boja: (x, y, z) => Math.sin(Math.atan2(x, z) * 40) > .93 ? heks(0xd7a84e) : CRV.map(q => q * (.8 + .35 * Math.sin(y * 210 + Math.atan2(x, z) * 2.6))), kosti: ['kukovi', 'kicma'], kut: [-.23, .95, -.2, .23, 1.11, .2], rez: .0085 },
      { ime: 'rese', f: izboci(cev([[-.1, 1.0, .13, .022], [-.125, .88, .15, .024], [-.13, .72, .155, .032], [-.135, .66, .155, .03]], .02), (x, y) => .006 * Math.sin(x * 260)), boja: (x, y) => y < .72 ? 0xd7a84e : 0x9c1f1b, tezine: tezineSkuta(.75, 1.0, .7), kut: [-.19, .6, .08, -.06, 1.05, .21], rez: .0082 },
      { ime: 'dimije', f: dimije, boja: (x, y, z, n, ao, iv) => heks(0x2c3446).map(q => q * (1 + .25 * iv)), kosti: [...SVE_NOGE, 'kukovi'], kut: [-.26, .38, -.16, .26, 1.03, .17], rez: .0115 },
      { ime: 'obojci', f: par(cev([[.107, .44, -.004, .06], [.108, .3, -.014, .058], [.108, .1, -.012, .042]], .03)), boja: 0xb9aa8c, kosti: ['potkolenicaL', 'stopaloL', 'potkolenicaD', 'stopaloD'], kut: [-.2, .05, -.1, .2, .5, .1], rez: .011 },
      { ime: 'kaisevi', m: 'koza', f: spoj(kaisevi, opanak), boja: (x, y, z, n, ao, iv) => iv > .3 ? heks(0x9b6a3c) : heks(0x4a2d1a), kosti: ['potkolenicaL', 'stopaloL', 'potkolenicaD', 'stopaloD'], kut: [-.2, -.01, -.13, .2, .47, .23], rez: .008 },
      { ime: 'redenik', m: 'koza', f: red, boja: (x, y, z, n, ao, iv) => iv > .3 ? heks(0x9b6a3c) : heks(0x3b2416), kosti: ['kukovi', 'kicma', 'grudi'], kut: [-.2, 1.0, -.18, .2, 1.54, .19], rez: .0088 },
      { ime: 'korice', m: 'koza', f: spoj(...nozF), boja: 0x2c1b12, kosti: ['kicma', 'grudi'], kut: [-.2, .98, .02, .16, 1.48, .21], rez: .006 },
      { ime: 'nozevi', m: 'metal', f: spoj(...drsF), boja: 0xccd3dc, kosti: ['kicma', 'grudi'], kut: [-.2, .98, .02, .19, 1.5, .22], rez: .0052 },
      { ime: 'plast', f: spoj(pl, par(sfera(.13, 1.5, .02, .001))), boja: (x, y, z, n) => { const un = n[0] * x + n[2] * z > 0; return heks(un ? 0x3a2a20 : 0x5f1c18).map(q => q * (1 + .18 * sum(x * 30, y * 5, z * 30))); }, tezine: tezinePlasta, kut: [-.45, .3, -.42, .45, 1.53, .16], rez: .0122 },
      { ime: 'krzno', m: 'krzno', f: izboci(cev(kriva([[.1, 1.485, .07], [.165, 1.5, -.03], [.08, 1.52, -.115], [-.08, 1.52, -.115], [-.165, 1.5, -.03], [-.1, 1.485, .07]], 14).map(p => [...p, .035]), .02), (x, y, z) => .009 * (sum(x * 80, y * 80, z * 80) + .6 * sum(x * 170, y * 170, z * 170))), boja: (x, y, z, n, ao, iv) => sencaj(heks(0x6b5038), .55 + .5 * ao + .35 * iv), kosti: ['grudi', 'kljucnaL', 'kljucnaD'], kut: [-.23, 1.42, -.18, .23, 1.58, .13], rez: .0085 },
      ...['D', 'L'].flatMap(s => [
        { ime: 'saka' + s, m: 'put', f: uRuci(pesnica(.001), s), boja: 0xc08660, okvir: 'saka' + s, kut: [-.07, -.12, -.06, .07, .02, .07], rez: .0055 },
        { ime: 'jatagan' + s, m: 'metal', f: (x, y, z) => mec.ljut(x + (s === 'L' ? .028 : -.028), -.132 - y, z), boja: (x, y, z, n, ao, iv) => ({ c: Math.abs(y + .056 - .0) < .004 && z < .5 ? 0x8b7340 : 0xd5dde8, g: .2 }), okvir: 'saka' + s, kut: [-.05, -.19, .03, .05, .0, .73], rez: .004, oss: .0012 },
        { ime: 'balcak' + s, m: 'metal', f: (x, y, z) => balcak(x + (s === 'L' ? .028 : -.028), y, z), boja: (x, y, z) => z < -.06 ? { c: 0xe6d9b8, v: 'kost' } : z > .035 ? 0xd9a441 : { c: 0x2a1a12, v: 'koza' }, okvir: 'saka' + s, kut: [-.08, -.13, -.12, .08, .0, .08], rez: .0055 }]),
    ]
  };
}

/* ───────────── VITEZ ───────────── */
export function vitez() {
  const T = trup(false), kosti = ljudskeKosti({ rame: .2 }), CEL = heks(0x98a3b3), CRV = heks(0x9e1a1c);
  const celik = (x, y, z, n, ao, iv) => iv > .42 ? ZLATO : { c: CEL.map(q => q * (.86 + .2 * oblak(x * 14, y * 14, z * 14))), g: .3 + .22 * steg(oblak(x * 30, y * 30, z * 30) + .3) };
  let prsluk = stopi(.03, naduj(T, .024), elips(0, 1.33, .055, .15, .16, .1), par(elips(.07, 1.36, .078, .085, .07, .068)));
  prsluk = presek(prsluk, kutija(0, 1.29, 0, .4, .19, .4), .015);
  prsluk = oduzmi(prsluk, par(cev([[...ruka(-.03, 0, 0, .2), .07], [...ruka(.2, 0, 0, .2), .09]])), .012);
  prsluk = stopi(.006, prsluk, presek(ljuska(naduj(T, .03), .005), spoj(kutija(0, 1.12, 0, .4, .009, .4), kutija(0, 1.475, 0, .13, .009, .4)), .004));
  const obruci = spoj(...[0, 1, 2, 3].map(i => suknja({ y0: 1.03 - i * .043, y1: 1.095 - i * .043, rub: [.148 + i * .012, .118 + i * .01, .166 + i * .014, .136 + i * .012], n: 1, dub: 0, deb: .0055 })));
  const naram = par(spoj(...[0, 1, 2, 3].map(i => {
    const c = ruka(.0 + i * .043, .012 - i * .004, .002, .2), r = .094 - i * .0085, D = -.2;
    const kapa = elips(c[0], c[1], c[2], r, .07, r * 1.02), rez = (x, y) => (c[1] - (i ? .034 : .02)) - y;
    return okreni(spoj(presek(ljuska(kapa, .0065), rez, .004), torus(c[0], c[1] - (i ? .03 : .016), c[2], r * .93, .0085, 'y', 1, 1.02)), 0, 0, .42 + i * .05, c);
  })));
  const uvratnik = par(okreni(kutija(.15, 1.545, -.01, .006, .04, .075, .005), 0, 0, -.3, [.15, 1.52, 0]));
  const lakat = par(stopi(.01, sfera(...ruka(.285, 0, -.004, .2), .056), okreni(elips(...ruka(.285, .03, -.03, .2), .02, .05, .05), 0, 0, .6, ruka(.285, 0, 0, .2))));
  const podl = par(spoj(cev([[...ruka(.33, 0, 0, .2), .053], [...ruka(.52, 0, 0, .2), .042]]), cev([[...ruka(.47, 0, 0, .2), .05], [...ruka(.545, 0, 0, .2), .062]])));
  const nadl = par(cev([[...ruka(.06, 0, 0, .2), .058], [...ruka(.24, 0, 0, .2), .05]]));
  const nog = par(spoj(cev([[.095, .88, .004, .096], [.103, .72, .012, .09], [.106, .57, .012, .069]], .02), cev([[.106, .45, .004, .064], [.108, .33, -.01, .067], [.109, .12, -.01, .05]], .02),
    stopi(.012, sfera(.106, .515, .022, .066), elips(.15, .515, .01, .016, .055, .05), elips(.106, .52, .078, .02, .03, .018)), presek(cizme(.092, .13, .008), kutija(.11, .07, .03, .1, .08, .3))));
  const ploc = par(spoj(...[0, 1, 2, 3].map(i => torus(.116, .046, .05 + i * .032, .034 - i * .003, .008, 'z', 1.25, 1))));
  const tunika = suknja({ y0: .43, y1: 1.0, rub: [.175, .15, .235, .22], n: 9, dub: .026, deb: .0105, prorez: 0 });
  let tun = (x, y, z) => { const u = Math.abs(Math.sin(Math.atan2(x, z))); return smax(tunika(x, y, z), (u - .74) * .2, .01); };
  const kacigaF = (() => {
    let f = stopi(.02, elips(0, 1.725, -.004, .104, .128, .122), elips(0, 1.64, .01, .092, .078, .105));
    f = stopi(.012, f, okreni(elips(0, 1.665, .085, .052, .075, .062), 0, 0, 0));
    f = oduzmi(f, par(kutija(.045, 1.695, .14, .036, .0065, .06, .004)), .004);
    for (let i = 0; i < 4; i++) f = oduzmi(f, par(kapsula([.018 + i * .012, 1.64 - i * .003, .2], [.018 + i * .012, 1.605 - i * .001, .1], .0035)), .002);
    f = presek(f, (x, y, z) => 1.565 - y, .01);
    const greb = cev(kriva([[0, 1.74, .118], [0, 1.86, .06], [0, 1.862, -.05], [0, 1.74, -.13]], 10).map(p => [...p, .0095]), .01);
    const viz = torus(0, 1.725, -.004, .112, .007, 'y', 1, 1.12);
    return spoj(stopi(.006, f, greb), okreni(viz, .12, 0, 0, [0, 1.72, 0]), par(okreni(valjak(.108, 1.72, .0, .021, .01), 0, 0, Math.PI / 2, [.108, 1.72, 0])));
  })();
  const perj = izboci(cev(kriva([[0, 1.86, -.02], [0, 1.97, -.045], [0, 2.02, -.13], [0, 1.95, -.24], [0, 1.78, -.3], [0, 1.6, -.29]], 16).map((p, i) => [...p, .022 + .022 * Math.sin(i / 16 * Math.PI)]), .02), (x, y, z) => .007 * sum(x * 120, y * 45, z * 45) + .004 * Math.sin(Math.atan2(x, 1.0 - Math.hypot(y - 1.72, z + .13) * 4) * 60));
  const mecF = (x, y, z) => { const Z = z - .06, t = steg(Z / .84), w = .03 - .007 * t - .023 * mek(.88, 1, t), Y = Math.abs(y + .066), X = Math.abs(x); return smax(smax(X + Y * .17 - .0078, Y - w, .002) + (Y < .008 && t < .7 ? .0018 : 0), Math.max(-Z, Z - .84), .004) * .8; };
  const drzac = spoj(kapsula([0, -.066, -.12], [0, -.066, .045], .0145), cev(kriva([[0, -.066 - .125, .085], [0, -.066 - .07, .057], [0, -.066, .05], [0, -.066 + .07, .057], [0, -.066 + .125, .085]], 8).map((p, i) => [...p, .0115]), .004), sfera(0, -.066, -.14, .026));
  // štit: lokalno na levoj podlaktici, lice ka +X
  const stitS = (y, z) => { const Y = y + .1, h = Y > 0 ? 0 : Y; const w = .235 * Math.sqrt(Math.max(0.0001, 1 - (Math.max(-Y, 0) / .5) ** 2.1)) ; return Math.max(Math.abs(z) - w, Y - .27 + .15 * z * z * 4, -Y - .5) ; };
  const stitF = (o, d, ob) => (x, y, z) => { const X = x - .075 + (z * z) * .9 + (y + .1) ** 2 * .22; return smax(Math.abs(X - o) - d, stitS(y, z) + (ob || 0), .007) * .75; };
  const obod = (x, y, z) => { const X = x - .075 + (z * z) * .9 + (y + .1) ** 2 * .22; return (Math.hypot(X, stitS(y, z) + .008) - .0135) * .75; };
  const grb = (y, z) => { const Y = y + .06, r = Math.hypot(Y, z), a = Math.atan2(z, Y); return r < .03 || (r < .125 && Math.abs(Math.cos(a * 4)) > .35 + r * 4.4 && r > .04) || Math.abs(r - .145) < .006; };
  const pl = plast({ y0: .24, sirina: .27, dub: .042, n: 9, dno: .34, dz: .33, krzav: .03, luk: 1.2 });
  const vL = '';
  return {
    kosti, oznaka: { vrh: { kost: 'sakaD', p: [0, -.066, .88] }, visina: 1.95 }, delovi: [
      { ime: 'veriga', m: 'metal', f: stopi(.03, naduj(T, .012), ruke(.054, .045, .036, 0, .2), noge(.085, .055, .042), kapsula([0, 1.5, 0], [0, 1.62, 0], .07)), boja: (x, y, z) => ({ c: .5 + .5 * Math.sin(y * 420) * Math.sin((Math.abs(x) + z) * 420) > .5 ? 0x6b7380 : 0x23262c, g: .5 }), kosti: [...TRUP, ...SVE_RUKE, ...SVE_NOGE], kut: [-.62, .06, -.2, .62, 1.62, .2], rez: .0135 },
      { ime: 'prsluk', m: 'metal', f: prsluk, boja: (x, y, z, n, ao, iv) => { const X = Math.abs(x); if (z > 0 && (Math.abs(X - .055 - .05 * mek(1.2, 1.45, y)) < .0042 || Math.abs(Math.hypot(X, y - 1.36) - .034) < .005)) return ZLATO; return celik(x, y, z, n, ao, iv); }, kosti: ['kicma', 'grudi'], kut: [-.26, 1.08, -.2, .26, 1.5, .22], rez: .0088 },
      { ime: 'obruci', m: 'metal', f: obruci, boja: celik, kosti: ['kukovi', 'kicma'], kut: [-.24, .88, -.21, .24, 1.12, .21], rez: .0088 },
      { ime: 'naramenice', m: 'metal', f: spoj(naram, uvratnik), boja: celik, kosti: ['kljucnaL', 'kljucnaD', 'nadlakticaL', 'nadlakticaD'], ostrina: 3, kut: [-.42, 1.2, -.14, .42, 1.62, .14], rez: .0078 },
      { ime: 'ruke', m: 'metal', f: spoj(lakat, podl, nadl), boja: celik, kosti: SVE_RUKE, ostrina: 9, kut: KUT.ruke, rez: .0088 },
      { ime: 'noge', m: 'metal', f: spoj(nog, ploc), boja: celik, kosti: SVE_NOGE, ostrina: 9, kut: [-.24, -.01, -.13, .24, .99, .22], rez: .0095 },
      { ime: 'tunika', f: tun, boja: (x, y, z, n) => { const k = Math.atan2(x, Math.abs(z)); return y < .47 || Math.abs(Math.sin(k)) > .69 ? ZLATO : z > 0 && Math.hypot(x, (y - .68)) < .055 && Math.hypot(x, y - .68) > .042 ? ZLATO : CRV.map(q => q * (1 + .14 * sum(x * 30, y * 5, z * 30))); }, tezine: tezineSkuta(.6, .98, .7), kut: [-.28, .4, -.28, .28, 1.02, .28], rez: .0115 },
      { ime: 'kais', m: 'koza', f: spoj(presek(ljuska((x, y, z) => (Math.hypot(x / .19, z / .162) - 1) * .162, .009), kutija(0, .955, 0, .4, .02, .4)), kopca(.955, .176, .03)), boja: (x, y, z) => z > .168 && Math.abs(x) < .035 ? ZLATO : 0x3c2417, kosti: ['kukovi'], kut: [-.23, .92, -.2, .23, .99, .21], rez: .008 },
      { ime: 'kaciga', m: 'metal', f: kacigaF, boja: (x, y, z, n, ao, iv) => ao < .28 && z > .05 ? { c: 0x050506, g: 1, me: 0 } : (Math.abs(x) < .009 && z > .08 && y > 1.6 && y < 1.75) ? ZLATO : celik(x, y, z, n, ao, iv), kosti: ['glava'], kut: [-.15, 1.54, -.16, .15, 1.9, .17], rez: .0065, oss: .0018 },
      { ime: 'oci', m: 'sjaj', f: par(kutija(.04, 1.695, .092, .022, .004, .006, .003)), boja: 0xffc46b, em: .4, kosti: ['glava'], kut: [-.08, 1.68, .07, .08, 1.71, .11], rez: .004 },
      { ime: 'perjanica', m: 'krzno', f: perj, boja: (x, y, z, n, ao, iv) => CRV.map(q => q * (.75 + .5 * ao + .4 * iv)), kosti: ['glava'], kut: [-.07, 1.5, -.37, .07, 2.1, .04], rez: .0085 },
      { ime: 'plast', f: pl, boja: (x, y, z, n) => { const un = n[0] * x + n[2] * z > 0; return y < .285 ? ZLATO : heks(un ? 0x7d1517 : 0x2b1214).map(q => q * (1 + .15 * sum(x * 28, y * 4, z * 28))); }, tezine: tezinePlasta, kut: [-.5, .1, -.46, .5, 1.53, .16], rez: .0122 },
      { ime: 'rukD', m: 'metal', f: uRuci(stopi(.006, pesnica(.007), kutija(.014, -.035, 0, .015, .045, .042, .012)), 'D'), boja: celik, okvir: 'sakaD', kut: [-.06, -.13, -.07, .08, .03, .08], rez: .006 },
      { ime: 'rukL', m: 'metal', f: stopi(.006, pesnica(.007), kutija(.014, -.035, 0, .015, .045, .042, .012)), boja: celik, okvir: 'sakaL', kut: [-.08, -.13, -.07, .06, .03, .08], rez: .006 },
      { ime: 'mec', m: 'metal', f: (x, y, z) => mecF(x - .028, y, z), boja: (x, y, z) => Math.abs(y + .066) < .006 && z < .62 && Math.sin(z * 110) > .2 ? { c: 0x8a6a2c, g: .35 } : { c: 0xd9e2ee, g: .17 }, okvir: 'sakaD', kut: [-.0, -.12, .04, .06, -.01, .92], rez: .005, oss: .0012 },
      { ime: 'balcak', m: 'metal', f: (x, y, z) => drzac(x - .028, y, z), boja: (x, y, z) => z < .035 && z > -.115 ? { c: 0x32190f, v: 'koza' } : Math.hypot(y + .066, z + .14) < .014 ? { c: 0xff3b2a, v: 'sjaj', em: .4 } : ZLATO, okvir: 'sakaD', kut: [-.01, -.22, -.18, .07, .09, .11], rez: .006 },
      { ime: 'stit', m: 'metal', f: stitF(0, .008), boja: (x, y, z, n) => n[0] < -.2 ? { c: 0x4a3220, v: 'drvo' } : grb(y, z) ? ZLATO : { c: Math.abs(z) < .012 ? 0xd9a441 : (z > 0) === (y > -.06) ? 0x274a8c : 0x9e1a1c, g: .42, me: .35 }, okvir: 'podlakticaL', kut: [-.02, -.63, -.26, .12, .2, .26], rez: .0085 },
      { ime: 'obod', m: 'metal', f: spoj(obod, elips(.092, -.06, 0, .024, .036, .036), par2(sfera(.066, .06, .16, .011))), boja: (x, y, z, n, ao, iv) => Math.hypot(y + .06, z) < .04 ? ZLATO : { c: 0xc6cdd8, g: .28 }, okvir: 'podlakticaL', kut: [-.04, -.64, -.27, .13, .21, .27], rez: .0075 },
    ]
  };
}
function par2(f) { return (x, y, z) => f(x, y, Math.abs(z)); }
