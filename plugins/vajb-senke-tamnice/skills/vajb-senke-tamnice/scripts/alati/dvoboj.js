// Dvoboj sa Ključarem u pravoj simulaciji: soba gazde iz semena, jedan bačen lanac, izabran odgovor igrača.
import * as A from '../../template/js/jezgro/simulacija.js';
import { napadni } from '../../template/js/jezgro/borba.js';
export function dvoboj(odgovor = 'stoji', { seme = 41, klasa = 'vitez', razmak = 5, potez = 'lanac', taktova = 185 } = {}) {
  const S = A.novaIgra({ ...A.novoCuvanje(klasa, seme), dubina: 2 }), j = S.junak, e = S.neprijatelji.find(e => e.vrsta === 'kljucar'), kap = S.kapije.reduce((a, k) => k.x < a.x ? k : a);
  S.neprijatelji = [e]; e.x = kap.x - 2; e.z = kap.z; e.ugao = Math.PI / 2; e.stanje = 'budan'; e.cekaj = 999; S.gazdaBudan = true; j.x = e.x + razmak; j.z = e.z; j.ugao = -Math.PI / 2;
  const p = e.potez = napadni(potez, { id: 'junak', x: j.x, z: j.z }, e.ugao), pre = j.hp, zapis = [];
  for (let i = 0; i < taktova && e.potez === p; i++) {
    const U = { pritisci: [] };
    if (odgovor === 'iskorak' && p.t > 30 && p.t < 70) U.z = 1;
    if (odgovor === 'stit') U.blok = true;
    if (odgovor === 'kotrljanje' && p.t === 64) { U.z = 1; U.pritisci.push('kotrljaj'); }
    if (odgovor === 'kapija' && p.t === 65) kap.dole = 200;
    A.takt(S, U); for (const d of S.dogadjaji) zapis.push(d); S.dogadjaji.length = 0;
  }
  return { S, e, p, zapis, izgubljeno: pre - j.hp, razmak: Math.hypot(j.x - e.x, j.z - e.z) };
}
