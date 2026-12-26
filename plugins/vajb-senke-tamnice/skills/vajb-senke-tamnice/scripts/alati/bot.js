// Automatski igrač: isti ulaz kao čovek, bez varanja. Koriste ga testovi i snimanje slika.
export function napraviBota(A, F, { izmice = true } = {}) {
  let t = 0; return S => { t++; const j = S.junak, U = { pritisci: [] }, D = e => Math.hypot(e.x - j.x, e.z - j.z), naj = S.neprijatelji.filter(e => !e.mrtav && (e.stanje !== 'spava' || D(e) < 8) && F.vidi(S, j, e)).sort((a, b) => D(a) - D(b))[0];
    if (j.hp < j.maxHp * .4 && t % 30 === 0) U.pritisci.push('zdravlje'); if (j.mana < 12 && t % 30 === 0) U.pritisci.push('mana'); if (!naj) { if (S.cilj) U.idi = S.cilj; return U; }
    U.nisan = { x: naj.x, z: naj.z }; const d = D(naj), p = naj.potez, u = p?.sat.udari[0]?.prvi ?? 99;
    if (izmice && p && p.t >= u - 9 && p.t <= u - 7 && j.izdrz > 25) { const a = Math.atan2(naj.x - j.x, naj.z - j.z) + 1.57; U.x = Math.sin(a); U.z = Math.cos(a); U.pritisci.push('kotrljaj'); return U; }
    const dom = j.klasa === 'carobnica' ? 7 : naj.r + 1.7; if (d > dom) U.idi = { x: naj.x, z: naj.z }; else if (t % 8 === 0) { const K = A.KLASE[j.klasa].vestine, v = [0, 1, 2, 3].find(i => A.mozeVestina(j, K[i]) && K[i] !== 'dim'); U.pritisci.push(v !== undefined && d < 4 + dom ? 'v' + v : A.mozeVestina(j, 'fenjer') && d < 4 ? 'fenjer' : 'napad'); } return U; };
}
