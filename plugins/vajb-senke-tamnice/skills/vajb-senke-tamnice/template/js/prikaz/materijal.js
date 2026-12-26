// Zajednički PBR materijal: mesečev šablon (vitraž, rešetke, krošnje), odsjaj na mokrom, ivično svetlo i šum.
import * as THREE from 'three';

export const U = {
  uVreme: { value: 0 }, uSum: { value: null },
  uGobo: { value: null }, uGoboM: { value: new THREE.Matrix4() }, uGoboJ: { value: 0 },
  uOdraz: { value: null }, uOdrazM: { value: new THREE.Matrix4() }, uOdrazJ: { value: 0 },
  uIvica: { value: new THREE.Color(0x5f86c8) }, uJunak: { value: new THREE.Vector3() }, uEkran: { value: new THREE.Vector2(1, 1) },
  uJunakEkran: { value: new THREE.Vector3() }, uGazdaEkran: { value: new THREE.Vector3() }, uMreza: { value: null }, uMrezaV: { value: new THREE.Vector2(1, 1) }, uKisa: { value: 0 },
};

// 3D šum: R = vrednost, GBA = gradijent. Jedno čitanje daje i oblik i nagib.
export function napraviSum(n = 48) {
  const L = [4, 8, 16].map(p => { const a = new Float32Array(p ** 3); let s = p * 7919; for (let i = 0; i < a.length; i++) { s = (Math.imul(s, 1103515245) + 12345) >>> 0; a[i] = (s >>> 8) / 16777216; } return [p, a]; });
  const v = (x, y, z) => { let r = 0, am = .56; for (const [p, a] of L) {
    const X = x * p / n, Y = y * p / n, Z = z * p / n, i = Math.floor(X), j = Math.floor(Y), k = Math.floor(Z); let u = X - i, w = Y - j, q = Z - k; u *= u * (3 - 2 * u); w *= w * (3 - 2 * w); q *= q * (3 - 2 * q);
    const g = (A, B, C) => a[(A % p) + p * ((B % p) + p * (C % p))], l = (A, B, t) => A + (B - A) * t;
    r += am * l(l(l(g(i, j, k), g(i + 1, j, k), u), l(g(i, j + 1, k), g(i + 1, j + 1, k), u), w), l(l(g(i, j, k + 1), g(i + 1, j, k + 1), u), l(g(i, j + 1, k + 1), g(i + 1, j + 1, k + 1), u), w), q); am *= .5; } return r; };
  const V = new Float32Array(n ** 3); for (let k = 0; k < n; k++) for (let j = 0; j < n; j++) for (let i = 0; i < n; i++) V[i + n * (j + n * k)] = v(i, j, k);
  const D = new Uint8Array(n ** 3 * 4), g = (i, j, k) => V[(i + n) % n + n * ((j + n) % n + n * ((k + n) % n))], b = q => Math.max(0, Math.min(255, Math.round(q * 255)));
  for (let k = 0, o = 0; k < n; k++) for (let j = 0; j < n; j++) for (let i = 0; i < n; i++, o += 4) {
    D[o] = b(g(i, j, k)); D[o + 1] = b((g(i + 1, j, k) - g(i - 1, j, k)) * 2 + .5); D[o + 2] = b((g(i, j + 1, k) - g(i, j - 1, k)) * 2 + .5); D[o + 3] = b((g(i, j, k + 1) - g(i, j, k - 1)) * 2 + .5);
  }
  const t = new THREE.Data3DTexture(D, n, n, n); t.format = THREE.RGBAFormat; t.minFilter = t.magFilter = THREE.LinearFilter; t.wrapS = t.wrapT = t.wrapR = THREE.RepeatWrapping; t.needsUpdate = true;
  return U.uSum.value = t;
}

export const GLAVA_FS = /* glsl */`
uniform float uVreme, uGoboJ, uOdrazJ, uKisa; uniform highp sampler3D uSum; uniform sampler2D uGobo, uOdraz, uMreza; uniform mat4 uGoboM, uOdrazM;
uniform vec3 uIvica, uJunak, uJunakEkran, uGazdaEkran; uniform vec2 uMrezaV, uEkran; varying vec3 vSvet;
vec3 gobo(vec3 p){ if(uGoboJ<=0.) return vec3(1.); vec4 q=uGoboM*vec4(p,1.); vec3 s=texture2D(uGobo,q.xy).rgb; float o=texture(uSum,p*.55).r; s*=mix(.45,1.15,smoothstep(.28,.62,o)); return mix(vec3(1.),s,uGoboJ); }
float blizuZida(vec3 p){ return texture2D(uMreza,p.xz/uMrezaV).r; }
`;
const svetla = THREE.ShaderChunk.lights_fragment_begin.replaceAll('getDirectionalLightInfo( directionalLight, directLight );', 'getDirectionalLightInfo( directionalLight, directLight ); directLight.color *= gobo(vSvet);');

// deo: {vert, frag: {glava, boja, posle, sjaj}} dopune po materijalu
export function zakrpi(mat, deo = {}, uniforme = {}, kljuc = '') {
  mat.onBeforeCompile = s => {
    Object.assign(s.uniforms, U, uniforme); mat.userData.shader = s;
    s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nvarying vec3 vSvet;\nuniform float uVreme;\n' + (deo.vGlava || ''))
      .replace('#include <begin_vertex>', '#include <begin_vertex>\n' + (deo.vert || ''))
      .replace('#include <project_vertex>', `#include <project_vertex>
      { vec4 w=vec4(transformed,1.);
      #ifdef USE_INSTANCING
        w=instanceMatrix*w;
      #endif
      vSvet=(modelMatrix*w).xyz; }`);
    const f = deo.frag || {};
    s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>\n' + GLAVA_FS + (f.glava || ''))
      .replace('#include <lights_fragment_begin>', svetla)
      .replace('#include <color_fragment>', '#include <color_fragment>\n' + (f.boja || ''))
      .replace('#include <roughnessmap_fragment>', '#include <roughnessmap_fragment>\n' + (f.hrap || ''))
      .replace('#include <metalnessmap_fragment>', '#include <metalnessmap_fragment>\n' + (f.metal || ''))
      .replace('#include <normal_fragment_maps>', '#include <normal_fragment_maps>\n' + (f.norm || ''))
      .replace('#include <emissivemap_fragment>', '#include <emissivemap_fragment>\n' + (f.sjaj || ''))
      .replace('#include <aomap_fragment>', '#include <aomap_fragment>\n' + (f.ao || ''))
      .replace('#include <opaque_fragment>', (f.kraj || '') + '\noutgoingLight=clamp(outgoingLight,0.,24.); if(!(dot(outgoingLight,vec3(1.))<1e3)) outgoingLight=vec3(0.);\n#include <opaque_fragment>');
  };
  mat.customProgramCacheKey = () => 'st' + kljuc;
  return mat;
}
// Predmeti između kamere i junaka (ili gazde) postaju rupičasti
const PROVIDI1 = (m, od, doo) => `{ vec2 e=gl_FragCoord.xy/uEkran-${m}.xy; e.x*=uEkran.x/uEkran.y; float r=length(e*vec2(1.,.8));
 if(gl_FragCoord.z<${m}.z){ float g=fract(52.9829189*fract(dot(floor(gl_FragCoord.xy),vec2(.06711056,.00583715)))); if(g>smoothstep(${od},${doo},r)+.06) discard; } }`;
export const PROVIDI = PROVIDI1('uJunakEkran', '.09', '.2') + PROVIDI1('uGazdaEkran', '.13', '.24');

export function materijalLika({ duh = false } = {}) {
  const lok = { uRastur: { value: 0 }, uBljesak: { value: 0 }, uBljesakB: { value: new THREE.Color(1, .85, .7) }, uJacina: { value: 1 }, uSjajB: { value: new THREE.Color(1, 1, 1) }, uMraz: { value: 0 }, uProz: { value: duh ? .62 : 1 } };
  const m = new THREE.MeshStandardMaterial({ roughness: 1, metalness: 1, transparent: duh, depthWrite: true });
  zakrpi(m, {
    vGlava: 'attribute vec4 boja; attribute vec4 svoj; varying vec4 vBoja; varying vec4 vSvoj; varying vec3 vMir;',
    vert: 'vBoja=boja; vSvoj=svoj; vMir=position;',
    frag: {
      glava: 'varying vec4 vBoja; varying vec4 vSvoj; varying vec3 vMir; uniform float uRastur,uBljesak,uJacina,uMraz,uProz; uniform vec3 uBljesakB,uSjajB; vec4 gSum;',
      boja: `gSum=texture(uSum,vMir*3.1); vec4 sitno=texture(uSum,vMir*17.);
        diffuseColor.rgb=pow(vBoja.rgb,vec3(2.2))*(1.0+.5*gSum.r)*(.86+.28*sitno.r);
        if(uRastur>0.){ float q=gSum.r*.7+sitno.r*.3; if(q<uRastur*1.05) discard; }
        diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.35,.62,.9),uMraz*.7);`,
      hrap: 'roughnessFactor=clamp(vSvoj.x+(sitno.r-.5)*.28,.07,1.); roughnessFactor=mix(roughnessFactor,.18,uMraz*.6);',
      metal: 'metalnessFactor=vSvoj.y*(1.-uMraz*.7);',
      norm: `{ float t=vSvoj.w*255./20.; float f=t<.5?52.:t<1.5?34.:t<2.5?11.:t<3.5?60.:30.; float k=t<.5?.34:t<1.5?.42:t<2.5?.14:t<3.5?.08:.3;
        vec3 g=texture(uSum,vMir*f*.6).gba-.5; g+=.6*(texture(uSum,vMir*f*1.7).gba-.5); normal=normalize(normal-k*(g-dot(g,normal)*normal)); }`,
      sjaj: `totalEmissiveRadiance+=pow(vBoja.rgb,vec3(2.2))*uSjajB*vSvoj.z*2.6*uJacina;
        if(uRastur>0.){ float q=gSum.r*.7+sitno.r*.3; totalEmissiveRadiance+=vec3(3.,.9,.25)*smoothstep(.06,.0,q-uRastur*1.05); }`,
      ao: 'float zak=mix(.32,1.,vBoja.a); reflectedLight.indirectDiffuse*=zak; reflectedLight.indirectSpecular*=zak; reflectedLight.directDiffuse*=mix(.72,1.,vBoja.a);',
      kraj: `{ vec3 V=normalize(vViewPosition); float fr=pow(1.-clamp(dot(normal,V),0.,1.),3.); vec3 nw=inverseTransformDirection(normal,viewMatrix);
        outgoingLight+=uIvica*fr*(.35+.65*clamp(nw.y*.6+.5-nw.x*.35-nw.z*.35,0.,1.))*mix(.3,1.,vBoja.a)*.55;
        outgoingLight+=uBljesakB*uBljesak*(.35+fr*2.);
        ${duh ? 'float d=.22+fr*1.5; float tok=texture(uSum,vMir*2.2-vec3(0.,uVreme*.22,0.)).r; outgoingLight=outgoingLight*.5+pow(vBoja.rgb,vec3(2.2))*(d*1.7+.3)*(.55+tok)*uJacina; diffuseColor.a=clamp((.3+fr*.8)*(.4+tok)*smoothstep(-.05,.5,vMir.y)*uProz*1.5,0.,1.);' : ''} }`,
    },
  }, lok, duh ? 'duh' : 'lik');
  m.userData.u = lok; return m;
}
