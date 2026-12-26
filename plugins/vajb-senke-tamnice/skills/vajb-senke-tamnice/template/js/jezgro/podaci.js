// Klase, veštine, stvorenja i predmeti. Samo podaci: brojevi se menjaju ovde, ne u petlji igre.
export const KLASE = Object.freeze({
  carobnica: { ime: 'Čarobnica', zvanje: 'Zazivačica oluje', hp: 22, mana: 62, brzina: 4.5, moc: 4, blok: 'Zaštitni krug', oruzje: 'Štap Zvezdopad',
    opis: 'Grana munju kroz gomilu, pali, ledi i zove šumskog duha u pomoć.', vestine: ['munja', 'kugla', 'led', 'duh'], napad: 'iskra', slaba: 'Krhka izbliza' },
  hajduk: { ime: 'Hajduk', zvanje: 'Gorski vuk', hp: 25, mana: 48, brzina: 5.1, moc: 4, blok: 'Ukršteni jatagani', oruzje: 'Dva jatagana',
    opis: 'Sedam noževa u jednom dahu, dim za izmicanje i skok iza protivnika.', vestine: ['lepeza', 'handzar', 'dim', 'skok'], napad: 'rez', slaba: 'Tanak oklop' },
  vitez: { ime: 'Vitez', zvanje: 'Zavetnik', hp: 32, mana: 40, brzina: 4.2, moc: 5, blok: 'Štit', oruzje: 'Srebrni mač',
    opis: 'Drži štit, probija red i grimiznim lukom razbija svaki obruč.', vestine: ['luk', 'juris', 'potres', 'zavet'], napad: 'mac', slaba: 'Spor korak' },
});
// traje, udar (jedan ili više trenutaka), hod = koliko brzine ostaje nogama. Vreme je u sekundama.
export const VESTINE = Object.freeze({
  iskra: { ime: 'Iskra', traje: .44, udar: [.2], hod: .35, ikona: 'ik_stap', tip: 'munja', steta: 4, opis: 'Brz hitac iz kristala.' },
  rez: { ime: 'Rez', traje: .36, udar: [.15], hod: .5, ikona: 'ik_jatagan', tip: 'srebro', steta: 4, domet: 2.1, ugao: 1.05 },
  mac: { ime: 'Mač', traje: .5, udar: [.22], hod: .3, ikona: 'ik_mac', tip: 'srebro', steta: 5, domet: 2.5, ugao: 1.15 },
  fenjer: { ime: 'Sunčev fenjer', traje: .62, udar: [.28], hod: .2, mana: 10, hladi: 5, ikona: 'ik_fenjer', tip: 'svetlo', steta: 9, domet: 4.6, opis: 'Prasak dnevnog svetla koji zaslepi čuvare.' },
  munja: { ime: 'Razgranata munja', traje: .6, udar: [.28], hod: 0, mana: 11, hladi: 2, ikona: 'v_munja', tip: 'munja', steta: 11, domet: 9.5, opis: 'Pogađa metu i preskače na još tri.' },
  kugla: { ime: 'Vatrena kugla', traje: .55, udar: [.26], hod: .2, mana: 13, hladi: 3.2, ikona: 'v_vatra', tip: 'vatra', steta: 12, opis: 'Rasprskava se u krugu od dva metra.' },
  led: { ime: 'Ledeni prsten', traje: .6, udar: [.3], hod: 0, mana: 14, hladi: 6, ikona: 'v_led', tip: 'led', steta: 6, domet: 3.8, opis: 'Zaledi sve oko tebe na dve sekunde.' },
  duh: { ime: 'Šumski duh', traje: .8, udar: [.5], hod: 0, mana: 18, hladi: 9.3, ikona: 'v_duh', opis: 'Vila leči i gađa neprijatelje 20 sekundi.' },
  lepeza: { ime: 'Lepeza noževa', traje: .72, udar: [.2, 1, 2, 3, 4, 5, 6].map((v, i) => .2 + i / 60), hod: 1, mana: 12, hladi: 3, ikona: 'ik_noz', tip: 'srebro', steta: 3, opis: 'Sedam sečiva, svako kadar posle prethodnog. Noge ne staju.' },
  handzar: { ime: 'Bačeni handžar', traje: .45, udar: [.2], hod: .6, mana: 8, hladi: 2.4, ikona: 'v_handzar', tip: 'srebro', steta: 10, opis: 'Prolazi kroz sve u pravcu.' },
  dim: { ime: 'Dim', traje: .4, udar: [.16], hod: .8, mana: 10, hladi: 9, ikona: 'v_dim', opis: 'Tri sekunde te niko ne vidi.' },
  skok: { ime: 'Hajdučki skok', traje: .5, udar: [.24], hod: 0, mana: 12, hladi: 5.5, ikona: 'v_skok', tip: 'srebro', steta: 13, domet: 7, opis: 'Preskočiš protivnika i udariš s druge strane.' },
  luk: { ime: 'Grimizni luk', traje: .7, udar: [.32], hod: .15, mana: 9, hladi: 2.6, ikona: 'v_luk', tip: 'srebro', steta: 13, domet: 3.7, ugao: 2.3, opis: 'Širok viteški zamah kroz pola kruga.' },
  juris: { ime: 'Juriš štitom', traje: .62, udar: [.12], hod: 0, mana: 8, hladi: 4.5, ikona: 'ik_stit', tip: 'gvozdje', steta: 7, opis: 'Četiri metra napred, ošamuti koga stigne.' },
  potres: { ime: 'Potres', traje: .8, udar: [.42], hod: 0, mana: 12, hladi: 7, ikona: 'v_potres', tip: 'zemlja', steta: 9, domet: 4.2, opis: 'Udar u tlo zatrese sve unaokolo.' },
  zavet: { ime: 'Zavet', traje: .7, udar: [.4], hod: 0, mana: 14, hladi: 14, ikona: 'v_zavet', opis: 'Vraća 10 života i četiri sekunde deli štetu napola.' },
});
export const SLABOST = { srebro: 'srebro', svetlo: 'sunce', munja: 'munju', vatra: 'vatru', led: 'led' };
// r = poluprečnik tela, razmera = veličina modela
export const STVORENJA = Object.freeze({
  kostur: { ime: 'Stari stražar', rod: 'm', hp: 14, brzina: 2.6, r: .42, vis: 1.8, potezi: ['sek'], xp: 7, zlato: [2, 5], slab: 'svetlo', zvuk: 'kost' },
  strelac: { ime: 'Stari strelac', rod: 'm', hp: 10, brzina: 2.3, r: .42, vis: 1.8, potezi: ['strela'], drzi: 6, xp: 8, zlato: [2, 5], slab: 'svetlo', zvuk: 'kost' },
  utvara: { ime: 'Magleni čuvar', rod: 'm', hp: 13, brzina: 2.2, r: .42, vis: 1.8, potezi: ['dodir'], xp: 8, zlato: [2, 4], slab: 'svetlo', duh: true, zvuk: 'duh' },
  pauk: { ime: 'Šumski pauk', rod: 'm', hp: 6, brzina: 3.5, r: .45, vis: .7, potezi: ['skok'], xp: 4, zlato: [1, 3], slab: 'vatra', zvuk: 'pauk' },
  trol: { ime: 'Planinski trol', rod: 'm', hp: 38, brzina: 1.9, r: .68, vis: 2.6, razmera: 1.5, potezi: ['buzdovan'], xp: 20, zlato: [5, 11], slab: 'vatra', zvuk: 'zver', cvrst: true },
  grobna: { ime: 'Mistični čuvar', rod: 'm', hp: 36, brzina: 2.1, r: .5, vis: 2.1, razmera: 1.12, potezi: ['krik', 'krhotine'], xp: 35, zlato: [12, 20], slab: 'svetlo', duh: true, mali: true, zvuk: 'duh', cvrst: true },
  straza: { ime: 'Poslednja straža', rod: 'ž', hp: 74, brzina: 2.5, r: .55, vis: 2.2, razmera: 1.15, potezi: ['helebarda', 'ubodKoplja'], faza2: ['dvostruki', 'ubodKoplja', 'helebarda'], xp: 60, zlato: [22, 34], slab: 'srebro', gazda: true, zvuk: 'gvozdje', cvrst: true },
  kljucar: { ime: 'Ključar tamnice', rod: 'm', hp: 114, brzina: 1.9, r: .8, vis: 3.2, razmera: 1.74, potezi: ['lanac', 'satara', 'topot'], faza2: ['lanac2', 'satara', 'nasrtaj', 'topot'], xp: 80, zlato: [30, 44], slab: 'svetlo', gazda: true, zvuk: 'zver', cvrst: true },
  paucara: { ime: 'Paučara', rod: 'ž', hp: 88, brzina: 2.6, r: .85, vis: 2.4, razmera: 1.45, potezi: ['mreza', 'ubod', 'leglo'], faza2: ['mreza', 'ubod', 'leglo', 'ubod'], xp: 60, zlato: [22, 34], slab: 'vatra', gazda: true, zvuk: 'pauk', cvrst: true },
  ala: { ime: 'Troglava Ala', rod: 'ž', hp: 108, brzina: 1.2, r: 1.25, vis: 3.4, razmera: 1.12, potezi: ['trojstvo', 'ujed', 'talas'], faza2: ['trojstvo', 'talas', 'ujed', 'trojstvo'], xp: 90, zlato: [34, 50], slab: 'munja', gazda: true, zvuk: 'zmaj', cvrst: true },
  jelen: { ime: 'Bledi jelen', rod: 'm', hp: 98, brzina: 2.9, r: .8, vis: 2.6, razmera: 1.32, potezi: ['zalet', 'rogovi'], faza2: ['zalet', 'rogovi', 'zalet'], uvek: ['ritanje'], xp: 80, zlato: [28, 42], slab: 'munja', gazda: true, zvuk: 'jelen', cvrst: true },
});
export const NASELJA = Object.freeze({
  suma: { gazda: 'paucara', pratnja: 'pauk', obicni: ['pauk', 'pauk', 'trol', 'utvara'] },
  tamnica: { gazda: 'kljucar', pratnja: 'kostur', obicni: ['kostur', 'kostur', 'strelac', 'trol'] },
  kapela: { gazda: 'straza', pratnja: 'kostur', obicni: ['kostur', 'utvara', 'strelac'], mali: 'grobna' },
  katakombe: { gazda: 'jelen', pratnja: 'utvara', obicni: ['kostur', 'utvara', 'strelac', 'kostur'] },
  pecina: { gazda: 'ala', pratnja: 'pauk', obicni: ['pauk', 'trol', 'utvara', 'pauk'] },
});
// Predmeti: mesto = gde se nosi. Boja retkosti: obican, redak, starinski
export const PREDMETI = Object.freeze({
  stap: { ime: 'Štap Zvezdopad', ikona: 'ik_stap', mesto: 'oruzje', klasa: 'carobnica', moc: 0, retkost: 'obican', opis: 'Kristal i dalje pamti nebo.' },
  stap2: { ime: 'Hrastov gromovnik', ikona: 'ik_stap', mesto: 'oruzje', klasa: 'carobnica', moc: 2, retkost: 'redak', opis: 'Drvo koje je grom već jednom izabrao.' },
  jatagani: { ime: 'Dva jatagana', ikona: 'ik_jatagan', mesto: 'oruzje', klasa: 'hajduk', moc: 0, retkost: 'obican', opis: 'Par, jer jedan nikad nije dosta.' },
  jatagani2: { ime: 'Jatagani od mesečine', ikona: 'ik_jatagan', mesto: 'oruzje', klasa: 'hajduk', moc: 2, retkost: 'redak', opis: 'Posrebrena ivica peva pri zamahu.' },
  mac: { ime: 'Srebrni mač', ikona: 'ik_mac', mesto: 'oruzje', klasa: 'vitez', moc: 0, retkost: 'obican', opis: 'Kaljen za velike podvige.' },
  mac2: { ime: 'Mač Zavetnika', ikona: 'ik_mac', mesto: 'oruzje', klasa: 'vitez', moc: 2, retkost: 'redak', opis: 'Reč data nad njim ne gasi se.' },
  slem: { ime: 'Šlem stare straže', ikona: 'ik_slem', mesto: 'glava', hp: 4, retkost: 'redak', opis: 'Udubljen, ali nikad probijen.' },
  subara: { ime: 'Vučja šubara', ikona: 'ik_subara', mesto: 'glava', hp: 2, izdrz: 10, retkost: 'obican', opis: 'Greje i kad duva sa planine.' },
  jelek: { ime: 'Vezeni jelek', ikona: 'ik_jelek', mesto: 'telo', hp: 3, mana: 6, retkost: 'redak', opis: 'Zlatovez za sreću na putu.' },
  prsluk: { ime: 'Kožni prsluk', ikona: 'ik_prsluk', mesto: 'telo', hp: 4, retkost: 'obican', opis: 'Miriše na dim i kišu.' },
  rukavica: { ime: 'Gvozdena rukavica', ikona: 'ik_ruka', mesto: 'ruke', moc: 1, retkost: 'obican', opis: 'Čvršći stisak, teži udarac.' },
  cizme: { ime: 'Čizme brzog koraka', ikona: 'ik_cizme', mesto: 'noge', brzina: .35, retkost: 'redak', opis: 'Trag im se teško nalazi.' },
  prsten: { ime: 'Zmajev prsten', ikona: 'ik_prsten', mesto: 'prsten', mana: 12, retkost: 'starinski', opis: 'Zagreje se kad je izazov blizu.' },
  naramenica: { ime: 'Naramenica od obruča', ikona: 'ik_naram', mesto: 'ramena', hp: 3, retkost: 'obican', opis: 'Skovana od starog bureta.' },
  jabuka: { ime: 'Zlatna jabuka', ikona: 'ik_jabuka', mesto: 'jelo', leci: 14, retkost: 'starinski', opis: 'Iz bašte o kojoj pevaju stare pesme.' },
  meso: { ime: 'Suvo meso', ikona: 'ik_meso', mesto: 'jelo', leci: 7, retkost: 'obican', opis: 'Slano kao dug put.' },
  kljuc: { ime: 'Ključarev ključ', ikona: 'ik_kljuc', mesto: 'trofej', retkost: 'starinski', opis: 'Uspomena na pobedu nad Ključarem.' },
  knjiga: { ime: 'Knjiga basmi', ikona: 'ik_knjiga', mesto: 'amajlija', moc: 1, mana: 6, retkost: 'redak', opis: 'Stare reči koje čuvaju putnika.' },
  svitak: { ime: 'Mapa rudnika', ikona: 'ik_svitak', mesto: 'trofej', retkost: 'obican', opis: 'Put je ucrtan ugljem.' },
  kuka: { ime: 'Slomljena kuka', ikona: 'ik_kuka', mesto: 'trofej', retkost: 'obican', opis: 'Na njoj je ostala jedna karika.' },
  lobanja: { ime: 'Amajlija vidioca', ikona: 'ik_lobanja', mesto: 'amajlija', moc: 1, retkost: 'redak', opis: 'Čuva mudrost starih junaka.' },
});
export const PLEN = ['stap2', 'jatagani2', 'mac2', 'slem', 'subara', 'jelek', 'prsluk', 'rukavica', 'cizme', 'prsten', 'naramenica', 'jabuka', 'meso', 'meso', 'knjiga', 'lobanja', 'svitak', 'kuka'];
