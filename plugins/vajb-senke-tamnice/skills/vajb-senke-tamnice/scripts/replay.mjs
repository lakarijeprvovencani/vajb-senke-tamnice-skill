// Isti lanac, isti sprat, drugačiji odgovor igrača. node replay.mjs [seme]
import assert from 'node:assert/strict';
import { ogled } from '../template/js/jezgro/borba.js';
import { dvoboj } from './alati/dvoboj.js';
const seme = Number(process.argv[2] ?? 41), OCEKUJ = { stoji: ['pogodak', 73, 5, 4], iskorak: ['promasaj', 81, 6.5, 0], kapija: ['zaklon', 81, 2, 0], kotrljanje: ['izmaknuto', null, null, 0], stit: ['blok', 73, null, 0] };
const kraj = p => p.dogadjaji.find(d => ['pogodak', 'promasaj', 'zaklon', 'izmaknuto', 'blok'].includes(d.vrsta)), u = (p, v) => p.dogadjaji.find(d => d.vrsta === v)?.takt;
console.log(`Ključar tamnice, seme ${seme}, 60 taktova u sekundi\n`); const red = [];
for (const [odgovor, [ishod, takt, domet, steta]] of Object.entries(OCEKUJ)) {
  const cisto = ogled(odgovor), { p, izgubljeno, zapis } = dvoboj(odgovor, { seme }), k = kraj(p);
  for (const q of [cisto, p]) { assert.equal(kraj(q).vrsta, ishod, odgovor); assert.deepEqual([u(q, 'brava'), u(q, 'pusti'), u(q, 'dodir'), u(q, 'oporavak')], [23, 59, 73, 106], odgovor); if (takt) assert.equal(kraj(q).takt, takt); if (domet) assert.ok(Math.abs(kraj(q).domet - domet) < .06, `${odgovor}: domet ${kraj(q).domet}`); }
  assert.equal(izgubljeno, steta, `${odgovor}: izgubljen život`); assert.equal(zapis.filter(d => d.vrsta === 'steta' && d.junak).length, steta ? 1 : 0);
  red.push({ odgovor, ishod, takt: k.takt, 'domet (m)': +k.domet.toFixed(2), život: izgubljeno ? '−' + izgubljeno : '0', 'prozor za udarac': ['promasaj', 'zaklon'].includes(ishod) ? `${k.takt}–${u(p, 'spreman') ?? 179}` : '' });
}
console.table(red);
const a = dvoboj('stoji', { seme }), b = dvoboj('stoji', { seme }); assert.deepEqual(a.zapis, b.zapis); console.log('Ponovljen isti ulaz daje isti zapis. REPLAY PROLAZI.');
