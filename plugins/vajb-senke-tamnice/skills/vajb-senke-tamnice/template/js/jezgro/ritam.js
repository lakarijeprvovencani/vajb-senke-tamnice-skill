// Ritam poteza: gde se telo nalazi u kom taktu, i kako se vreme sa snimka prenosi u igru.
// Sve oznake su celi taktovi (60 u sekundi), isti brojevi po kojima simulacija presuđuje.
const U_SEKUNDI = 60;

// Raspored bačenog lanca. Tabela poteza i poze Ključara čitaju ovo isto mesto, pa slika i presuda ne mogu da se raziđu.
export const LANAC_TAKTOVI = Object.freeze({ zakljucaj: 23, baci: 59, stigne: 73, zatvori: 81, popusti: 106, slobodan: 179 });

// Krivulja kroz zadate parove (x raste, y raste). Između dva para ide količnik dva kvadratna izraza:
// takav komad ne može da se vrati unazad ni da preskoči krajeve, koliko god susedne strmine bile različite.
function krivulja(parovi) {
  const komadi = [];
  for (let i = 1; i < parovi.length; i++) {
    const [x0, y0] = parovi[i - 1], [x1, y1] = parovi[i], sirina = x1 - x0, visina = y1 - y0;
    if (!(sirina > 0 && visina > 0)) throw new RangeError(`Oznaka ${i} mora biti posle prethodne i na snimku i u igri`);
    komadi.push({ x0, y0, sirina, visina, nagib: visina / sirina });
  }
  if (!komadi.length) throw new RangeError('Potrebne su bar dve oznake');
  // u zajedničkoj tački susedi dele strminu: geometrijska sredina, kraći komad ima veću težinu
  komadi.forEach((k, i) => {
    const sledeci = komadi[i + 1]; k.ulazna = i ? komadi[i - 1].izlazna : k.nagib;
    k.izlazna = sledeci ? Math.exp((Math.log(k.nagib) * sledeci.sirina + Math.log(sledeci.nagib) * k.sirina) / (k.sirina + sledeci.sirina)) : k.nagib;
  });
  return x => {
    const redni = Math.max(0, komadi.findLastIndex(k => x >= k.x0)), k = komadi[redni], p = Math.min(1, Math.max(0, (x - k.x0) / k.sirina)), q = p * (1 - p);
    const predjeno = (k.nagib * p * p + k.ulazna * q) / (k.nagib + (k.ulazna + k.izlazna - 2 * k.nagib) * q);
    return { redni, predjeno, y: k.y0 + k.visina * predjeno };
  };
}

// oznake: [{ takt, snimak }] gde je snimak sekunda na video-snimku. Vraća funkciju: takt igre → { snimak, redni, predjeno }.
export function uskladi(oznake) {
  if (oznake[0]?.takt !== 0) throw new RangeError('Prva oznaka mora biti u taktu 0');
  const f = krivulja(oznake.map(o => [o.takt, o.snimak]));
  return takt => { const { y, redni, predjeno } = f(takt); return { snimak: y, redni, predjeno }; };
}

// Poze Ključara dok baca lanac. Uglovi su u radijanima: [napred, okret, u stranu].
const T = LANAC_TAKTOVI, poza = (kicma, grudi, nadlaktica, podlaktica) => ({ kicma, grudi, nadlaktica, podlaktica });
const STOJI = poza([0, 0, 0], [0, 0, 0], [.1, 0, .22], [-.35, 0, 0]);
const NIZ = [
  ['stoji', 0, STOJI],
  ['uvija se', T.zakljucaj, poza([.05, .3, 0], [.04, .34, .06], [.55, .1, .75], [-.8, 0, 0])],
  ['ruka gore', 46, poza([-.1, .4, 0], [-.12, .46, .08], [-2.2, .3, .95], [-1.35, 0, 0])],
  ['baca', T.baci, poza([.06, .05, 0], [.05, .08, 0], [-2.3, .1, .4], [-.75, 0, 0])],
  ['kuka stiže', T.stigne, poza([.2, -.22, 0], [.2, -.3, -.02], [-1.5, -.1, .06], [-.08, 0, 0])],
  ['lanac pada', 92, poza([.24, -.24, 0], [.22, -.34, -.04], [-1.12, -.1, .02], [-.22, 0, 0])],
  ['vuče nazad', 136, poza([-.02, .2, 0], [-.04, .24, .04], [.15, .2, .5], [-1.2, 0, 0])],
  ['smiri se', T.slobodan, STOJI],
];
// Napredak nije uzet ni sa jednog snimka: meri se koliko se telo stvarno pomerilo između dve poze, uz stalni deo da mirne faze ne stanu.
const pomak = (a, b) => 1 + Math.sqrt(Object.keys(a).reduce((z, k) => z + a[k].reduce((s, v, i) => s + (v - b[k][i]) ** 2, 0), 0));
export const LANAC_POZE = Object.freeze(NIZ.reduce((niz, [ime, takt, p], i) => [...niz, Object.freeze({ ime, takt, poza: p, snimak: i ? niz[i - 1].snimak + pomak(NIZ[i - 1][2], p) : 0 })], []));
const satLanca = uskladi(LANAC_POZE);
export function pozaLanca(sekunda) {
  const { redni, predjeno } = satLanca(sekunda * U_SEKUNDI), od = LANAC_POZE[redni].poza, ka = LANAC_POZE[redni + 1].poza;
  return Object.fromEntries(Object.entries(od).map(([kost, u]) => [kost, u.map((v, osa) => v + (ka[kost][osa] - v) * predjeno)]));
}

// Lepeza noževa: jedna ruka, sedam sečiva, svako takt posle prethodnog.
export const LEPEZA = Object.freeze({ broj: 7, let: .26, domet: 7, sirina: 1.05, trag: .115 });
// Sekunda u kojoj nož sa rednim brojem i stiže do mete na toj daljini, mereno od prvog bačenog.
export const dolazakNoza = (i, daljina) => i / U_SEKUNDI + daljina * (LEPEZA.let / LEPEZA.domet);

// Tačke lanca od šake do kuke. Krajevi stoje tačno gde su zadati, a sredina se ugiba za "ugib" metara, ali ne kroz pod.
export function tackeLanca(saka, kuka, ugib, n) {
  return Array.from({ length: n + 1 }, (_, i) => {
    const u = i / n, luk = 1 - (2 * u - 1) ** 2, [x, y, z] = saka.map((v, osa) => v * (1 - u) + kuka[osa] * u);
    return [x, Math.max(.05, y - ugib * luk), z];
  });
}
