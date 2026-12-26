// Potezi svih protivnika. Red u tabeli kaže koliko traje najava, dokle se cilja, kada stiže koji udarac i koliko traje oporavak.
// Kako se udarac presuđuje piše u presuda.js.
import { HZ, zamahni, otkucaj } from './presuda.js';
import { LANAC_TAKTOVI } from './ritam.js';
export { HZ };

// Lanac je zadat u taktovima iz ritam.js. "Zatim" je dodatni udarac druge faze i produžava potez.
function bacanjeLanca(zatim) {
  const T = LANAC_TAKTOVI, kraj = zatim ? 150 : T.popusti, odmor = zatim ? 60 : T.slobodan - T.popusti;
  const kuka = { oblik: 'zrak', vrsta: 'gvozdje', t: T.stigne / HZ, prozor: (T.zatvori - T.stigne) / HZ, domet: 6.5, ugao: .074, y: 1.05, steta: 4, vuce: 5.2 };
  return { blizu: 2.6, daleko: 6.4, zamah: T.baci / HZ, prati: T.zakljucaj / T.baci, zavrsi: kraj / HZ, oporavak: odmor / HZ, udari: zatim ? [kuka, zatim] : [kuka] };
}

// oblik: 'zrak' (uzan pravac), 'luk' (deo kruga ispred), 'krug' (oko napadača), 'tacka' (krug oko zapamćenog mesta),
//        'nalet' (telo juri pravo), 'hitac' (projektil iz usta/ruke). t se meri od početka poteza, nikad od prethodnog udarca.
export const POTEZI = Object.freeze({
  // Ključar
  lanac: bacanjeLanca(), // druga faza: isti početak, pa zakasneli zamah satarom
  lanac2: bacanjeLanca({ t: 128 / HZ, prozor: 5 / HZ, oblik: 'luk', domet: 3.5, ugao: 1, y: 1, steta: 6, gura: 5, prati: true, vrsta: 'gvozdje' }),
  satara: { zamah: .82, prati: .45, zavrsi: 1.3, oporavak: .85, blizu: 0, daleko: 3.2, udari: [{ t: .95, prozor: .1, oblik: 'luk', domet: 3.4, ugao: .85, y: 1, steta: 7, gura: 5, vrsta: 'gvozdje' }] },
  topot: { zamah: .7, prati: .2, zavrsi: 1.05, oporavak: .7, blizu: 0, daleko: 2.4, udari: [{ t: .82, prozor: .06, oblik: 'krug', domet: 2.9, y: .2, steta: 3, gura: 7, vrsta: 'zemlja' }] },
  nasrtaj: { zamah: .75, prati: .4, zavrsi: 1.5, oporavak: .9, blizu: 3, daleko: 8, nalet: { od: .78, do: 1.3, put: 4.8 }, udari: [{ t: .8, prozor: .5, oblik: 'nalet', domet: 1.5, ugao: .8, y: 1, steta: 5, gura: 8, vrsta: 'gvozdje' }] },
  // Paučara
  mreza: { zamah: .95, prati: .36, zavrsi: 1.4, oporavak: .9, blizu: 2.5, daleko: 9, udari: [{ t: 1.25, prozor: .02, oblik: 'tacka', domet: 1.92, y: .2, steta: 1, vrsta: 'mreza', zona: { r: 1.92, traje: 3.8, usporava: .42 } }] },
  ubod: { zamah: .55, prati: .5, zavrsi: 1.0, oporavak: .6, blizu: 0, daleko: 3, udari: [{ t: .68, prozor: .08, oblik: 'luk', domet: 3, ugao: .5, y: .6, steta: 5, vrsta: 'otrov' }, { t: .88, prozor: .08, oblik: 'luk', domet: 3, ugao: .5, y: .6, steta: 3, vrsta: 'otrov' }] },
  leglo: { zamah: .9, prati: 0, zavrsi: 1.3, oporavak: 1.1, blizu: 0, daleko: 12, prizovi: { t: 1.0, vrsta: 'pauk', broj: 3, najvise: 5 }, udari: [] },
  // Bledi jelen
  zalet: { zamah: 1.13, prati: .36, zavrsi: 1.75, oporavak: 1.1, blizu: 2.6, daleko: 8.5, nalet: { od: 1.13, do: 1.55, put: 4.5 }, udari: [{ t: 1.15, prozor: .4, oblik: 'nalet', domet: 1.9, ugao: .75, y: .9, steta: 8, gura: 9, vrsta: 'rog' }] },
  ritanje: { zamah: .42, prati: 0, zavrsi: .8, oporavak: .6, iza: -.72, blizu: 0, daleko: 2.7, udari: [{ t: .5, prozor: .08, oblik: 'luk', domet: 2.7, ugao: .6, y: .8, steta: 4, gura: 8, pozadi: true, vrsta: 'kopito' }] },
  rogovi: { zamah: .7, prati: .4, zavrsi: 1.85, oporavak: .9, blizu: 0, daleko: 3.2, udari: [{ t: .78, prozor: .1, oblik: 'luk', domet: 3.2, ugao: 1.1, y: 1.3, steta: 6, gura: 4, vrsta: 'rog' }, { t: 1.63, prozor: .1, oblik: 'luk', domet: 3.2, ugao: 1.1, y: .7, steta: 6, gura: 4, prati: true, vrsta: 'rog' }] },
  // Troglava Ala: munja iz desnih, vatra iz levih, mraz iz srednjih usta; pomak je uvek od PRVOG hica
  trojstvo: { zamah: 1.0, prati: 1, zavrsi: 2.6, oporavak: 1.2, blizu: 0, daleko: 15, udari: [{ t: 1.0, oblik: 'hitac', usta: 'D', vrsta: 'munja', steta: 3, brzina: 15, r: .3 }, { t: 1.52, oblik: 'hitac', usta: 'L', vrsta: 'vatra', steta: 4, brzina: 9, r: .45 }, { t: 2.37, oblik: 'hitac', usta: 'C', vrsta: 'led', steta: 3, brzina: 11, r: .38 }] },
  ujed: { zamah: .7, prati: .45, zavrsi: 1.2, oporavak: .8, blizu: 0, daleko: 4, udari: [{ t: .84, prozor: .1, oblik: 'luk', domet: 4.1, ugao: .5, y: .8, steta: 5, gura: 4, vrsta: 'zub' }] },
  talas: { zamah: .9, prati: 0, zavrsi: 1.5, oporavak: 1, blizu: 0, daleko: 4, udari: [{ t: 1.05, prozor: .08, oblik: 'krug', domet: 4.4, y: .2, steta: 4, gura: 9, vrsta: 'voda' }] },
  // Mistični čuvar
  krik: { zamah: .85, prati: .5, zavrsi: 1.3, oporavak: .9, blizu: 0, daleko: 3.4, udari: [{ t: 1.0, prozor: .1, oblik: 'krug', domet: 3.4, y: 1, steta: 5, gura: 6, vrsta: 'duh' }] },
  krhotine: { zamah: .8, prati: .8, zavrsi: 1.35, oporavak: .9, blizu: 2.5, daleko: 11, udari: [-.36, -.18, 0, .18, .36].map((skreni, i) => ({ t: .86 + i * .05, oblik: 'hitac', vrsta: 'duh', steta: 3, brzina: 10, r: .25, skreni })) },
  // Poslednja straža
  helebarda: { zamah: .8, prati: .42, zavrsi: 1.25, oporavak: .85, blizu: 0, daleko: 3.7, udari: [{ t: .92, prozor: .1, oblik: 'luk', domet: 3.7, ugao: 1.2, y: 1, steta: 6, gura: 4, vrsta: 'gvozdje' }] },
  ubodKoplja: { zamah: .9, prati: .4, zavrsi: 1.4, oporavak: .95, blizu: 1.5, daleko: 5.4, nalet: { od: .92, do: 1.1, put: 1.6 }, udari: [{ t: 1.02, prozor: .1, oblik: 'zrak', domet: 4.2, ugao: .1, y: 1, steta: 5, gura: 5, vrsta: 'gvozdje' }] },
  dvostruki: { zamah: .8, prati: .42, zavrsi: 2.2, oporavak: .9, blizu: 0, daleko: 3.7, udari: [{ t: .92, prozor: .1, oblik: 'luk', domet: 3.7, ugao: 1.2, y: 1, steta: 4, gura: 2, vrsta: 'gvozdje' }, { t: 1.75, prozor: .1, oblik: 'luk', domet: 3.9, ugao: .5, y: 1, steta: 6, gura: 6, prati: true, vrsta: 'gvozdje' }] },
  // obični
  sek: { zamah: .5, prati: .5, zavrsi: .8, oporavak: .75, blizu: 0, daleko: 1.75, udari: [{ t: .56, prozor: .08, oblik: 'luk', domet: 1.8, ugao: .7, y: 1, steta: 3, gura: 2, vrsta: 'gvozdje' }] },
  strela: { zamah: .85, prati: .75, zavrsi: 1.05, oporavak: 1.3, blizu: 3, daleko: 10, udari: [{ t: .86, oblik: 'hitac', vrsta: 'strela', steta: 3, brzina: 13, r: .14 }] },
  dodir: { zamah: .6, prati: .5, zavrsi: .95, oporavak: .8, blizu: 0, daleko: 1.8, udari: [{ t: .68, prozor: .12, oblik: 'luk', domet: 1.9, ugao: .8, y: 1, steta: 3, vrsta: 'duh' }] },
  skok: { zamah: .45, prati: .6, zavrsi: .85, oporavak: .7, blizu: 1, daleko: 3.2, nalet: { od: .45, do: .68, put: 1.9 }, udari: [{ t: .55, prozor: .16, oblik: 'nalet', domet: 1.0, ugao: .9, y: .3, steta: 1, vrsta: 'otrov' }] },
  buzdovan: { zamah: .85, prati: .42, zavrsi: 1.3, oporavak: 1.1, blizu: 0, daleko: 2.7, udari: [{ t: .97, prozor: .08, oblik: 'luk', domet: 2.8, ugao: .7, y: .8, steta: 6, gura: 7, vrsta: 'gvozdje' }] },
});

export const napadni = (ime, meta, ugao) => zamahni(ime, POTEZI[ime], meta, ugao);

// Ogled: napadač u tački 0,0 baca lanac, a junak odgovara na jedan od pet načina. Koriste ga replay i testovi.
const sePomera = (t, od, doo, put) => put * Math.min(1, Math.max(0, (t - od) / (doo - od)));
export const ODGOVORI = Object.freeze({
  stoji: () => ({}),
  iskorak: t => ({ meta: { x: sePomera(t, 40, 58, 1.5) } }),
  kapija: t => ({ prepreka: t >= 65 ? 2 : Infinity }),
  kotrljanje: t => ({ meta: { neranjiv: t >= 66 && t < 84 } }),
  stit: t => ({ meta: { blok: t >= 40 } }),
});
export function ogled(ime = 'stoji', { razmak = 5, zid = Infinity } = {}) {
  const junak = { id: 'junak', x: 0, z: razmak, r: .48 }, z = napadni('lanac', junak);
  while (z.stanje !== 'spreman') { const { meta, prepreka = Infinity } = ODGOVORI[ime](z.t); otkucaj(z, { napadac: { x: 0, z: 0 }, meta: { ...junak, ...meta }, domasaj: (_u, _x, _z, najdalje) => Math.min(najdalje, zid, prepreka) }); }
  return z;
}
// Isplata i pobeda upisuju se zajedno i samo jednom po spratu i protivniku
export function isplati(cuvaj, sprat, id, zlato, xp = 0) { const k = `${sprat}|${id}`; if (cuvaj.pobedjeni.includes(k)) return cuvaj; if (!Number.isSafeInteger(zlato) || zlato < 0) throw new RangeError('Neispravna isplata'); return { ...cuvaj, pobedjeni: [...cuvaj.pobedjeni, k], zlato: cuvaj.zlato + zlato, xp: cuvaj.xp + xp }; }
