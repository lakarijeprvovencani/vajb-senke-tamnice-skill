// Učitavanje izvajanih modela (.bin) i pravljenje lika sa sopstvenim skeletom.
import * as THREE from 'three';
import { materijalLika } from './materijal.js';

const ostava = new Map();
export function ucitajModel(ime, osnova = 'modeli/') {
  if (!ostava.has(ime)) ostava.set(ime, (async () => {
    const o = await fetch(`${ime.includes('/') ? '' : osnova}${ime}.bin`); if (!o.ok) throw new Error('Nema modela ' + ime);
    const b = await new Response(o.body.pipeThrough(new DecompressionStream('gzip'))).arrayBuffer();
    const L = new DataView(b).getUint32(0, true), z = JSON.parse(new TextDecoder().decode(new Uint8Array(b, 4, L)));
    let p = 4 + L; const { n, m, mi, ma } = z, u8 = new Uint8Array(b);
    const uzmi = (T, k, broj) => { const B = T.BYTES_PER_ELEMENT, o = new Uint8Array(broj * k * B); for (let c = 0; c < k; c++) for (let y = 0; y < B; y++) for (let i = 0; i < broj; i++) o[(i * k + c) * B + y] = u8[p++]; return new T(o.buffer); };
    const q = uzmi(Uint16Array, 3, n), P = new Float32Array(n * 3), s = [0, 0, 0];
    for (let i = 0; i < n * 3; i++) { const c = i % 3; s[c] = (s[c] + q[i]) & 65535; P[i] = mi[c] + (ma[c] - mi[c]) * s[c] / 65535; }
    const g = new THREE.BufferGeometry(), A = (ime, a, k, nor) => g.setAttribute(ime, new THREE.BufferAttribute(a, k, nor));
    A('position', P, 3); A('normal', uzmi(Int8Array, 3, n), 3, true); A('boja', uzmi(Uint8Array, 4, n), 4, true); A('svoj', uzmi(Uint8Array, 4, n), 4, true);
    A('skinIndex', uzmi(Uint8Array, 4, n), 4); A('skinWeight', uzmi(Uint8Array, 4, n), 4, true);
    const d = uzmi(Int32Array, 1, m), I = new Uint32Array(m); let l = 0; for (let i = 0; i < m; i++) I[i] = l += d[i];
    g.setIndex(new THREE.BufferAttribute(I, 1));
    g.computeBoundingBox(); g.computeBoundingSphere();
    return { ime: ime.split('/').pop(), geo: g, kosti: z.kosti, oznaka: z.oznaka };
  })());
  return ostava.get(ime);
}

export function napraviLika(model, { duh = false, mat } = {}) {
  const kosti = {}, lista = [], poz = {};
  for (const k of model.kosti) {
    const b = new THREE.Bone(); b.name = k.ime; poz[k.ime] = k; b.rotation.set(...(k.rot || [0, 0, 0]));
    kosti[k.ime] = b; lista.push(b);
    if (k.rod) kosti[k.rod].add(b);
  }
  // Položaji su zapisani u prostoru modela; pretvori ih u lokalne kroz mirni skelet.
  const koren = new THREE.Group(), R = {}, v = new THREE.Vector3(), q = new THREE.Quaternion();
  for (const k of model.kosti) {
    const b = kosti[k.ime], ro = k.rod && poz[k.rod];
    R[k.ime] = (k.rod ? R[k.rod].clone() : new THREE.Quaternion()).multiply(b.quaternion);
    if (ro) { v.set(k.poz[0] - ro.poz[0], k.poz[1] - ro.poz[1], k.poz[2] - ro.poz[2]).applyQuaternion(q.copy(R[k.rod]).invert()); b.position.copy(v); }
    else { b.position.set(...k.poz); koren.add(b); }
    b.userData.poz = b.position.clone();
  }
  koren.updateMatrixWorld(true);
  const sk = new THREE.Skeleton(lista); // inverzi se računaju iz mirnog položaja
  const m = mat || materijalLika({ duh }), mr = new THREE.SkinnedMesh(model.geo, m);
  koren.add(mr); mr.bind(sk, new THREE.Matrix4()); mr.frustumCulled = false; mr.castShadow = !duh; mr.receiveShadow = !duh;
  // posle vezivanja ruke padaju niz telo: nulti ugao = opuštena ruka
  for (const k of model.kosti) if (k.rot) kosti[k.ime].rotation.set(0, 0, 0);
  return { koren, kosti, mreza: mr, mat: m, u: m.userData.u, oznaka: model.oznaka, ime: model.ime,
    tacka(ime, van = new THREE.Vector3()) { const o = model.oznaka[ime]; if (!o) return koren.getWorldPosition(van); return kosti[o.kost].localToWorld(van.set(...o.p)); },
    otpusti() { koren.removeFromParent(); sk.dispose(); m.dispose(); } };
}
