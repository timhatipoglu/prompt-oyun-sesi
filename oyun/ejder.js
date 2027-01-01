import * as THREE from "three";
import { clamp, lerp, ss } from "./lib.js";
const V3 = THREE.Vector3, C = (r, g, b) => new THREE.Color(r, g, b);
async function ejderha(S, GL, an, GUR) {
  const G = new THREE.Group(), iç = new THREE.Group();
  G.add(iç);
  S.add(G);
  const g = await GL.loadAsync("./model/ejder.glb"), B = {}, R0 = {}, Rp = {}, M = [];
  iç.add(g.scene);
  g.scene.updateMatrixWorld(true);
  g.scene.traverse((x) => {
    if (x.isBone) B[x.name] = x;
    if (x.isMesh) {
      x.castShadow = x.receiveShadow = true;
      x.frustumCulled = false;
      const m = x.material;
      for (const k of ["map", "normalMap", "roughnessMap"]) if (m[k]) m[k].anisotropy = an;
      m.side = THREE.DoubleSide;
      m.envMapIntensity = 1.4;
      m.normalScale?.set(1.3, 1.3);
      m.metalness = 0;
      const z = /kanat/.test(x.name + (x.parent?.name || ""));
      if (z) {
        m.emissive = C(0.3, 0.035, 0.01);
        m.emissiveMap = m.map;
        m.emissiveIntensity = 0.25;
      }
      M.push({ x, tam: m, ham: new THREE.MeshStandardMaterial({ color: z ? "#8b2f28" : "#6d7178", roughness: 0.5, metalness: 0.05, side: THREE.DoubleSide }), zar: z });
    }
  });
  const q = new THREE.Quaternion();
  for (const b in B) {
    R0[b] = B[b].quaternion.clone();
    B[b].parent.getWorldQuaternion(q);
    Rp[b] = q.clone();
  }
  const eu = new THREE.Euler(), dq = new THREE.Quaternion(), don = (b, x, y = 0, z = 0) => {
    if (!B[b]) throw Error("kemik yok " + b);
    dq.setFromEuler(eu.set(x, y, z));
    B[b].quaternion.copy(Rp[b]).invert().multiply(dq).multiply(Rp[b]).multiply(R0[b]);
  };
  const oy = new THREE.Group(), pm = (c) => new THREE.MeshStandardMaterial({ color: c, roughness: 0.28 }), ye = pm("#45b64a"), sa = pm("#f2c230"), ko = pm("#e2483a"), be = new THREE.MeshBasicMaterial({ color: "#fff" }), si = pm("#111");
  const ek = (p, geo, m, x, y, z, rx = 0, ry = 0, rz = 0) => {
    const a = new THREE.Mesh(geo, m);
    a.position.set(x, y, z);
    a.rotation.set(rx, ry, rz);
    a.castShadow = a.receiveShadow = true;
    p.add(a);
    return a;
  };
  ek(oy, new THREE.SphereGeometry(1, 20, 14).scale(1, 1, 1.5), ye, 0, 1.7, 0);
  ek(oy, new THREE.SphereGeometry(0.8, 20, 14).scale(0.9, 0.9, 1.35), sa, 0, 1.42, 0.12);
  ek(oy, new THREE.CylinderGeometry(0.32, 0.5, 1.5, 16), ye, 0, 2.75, 1.35, 0.6);
  ek(oy, new THREE.SphereGeometry(0.62, 20, 14), ye, 0, 3.5, 1.9);
  ek(oy, new THREE.BoxGeometry(0.7, 0.42, 0.8), ye, 0, 3.35, 2.55);
  ek(oy, new THREE.ConeGeometry(0.45, 2.8, 14), ye, 0, 1.5, -2.6, -1.75);
  for (const s of [-1, 1]) {
    ek(oy, new THREE.SphereGeometry(0.17, 14, 10), be, s * 0.3, 3.72, 2.35);
    ek(oy, new THREE.SphereGeometry(0.085, 10, 8), si, s * 0.33, 3.74, 2.49);
    ek(oy, new THREE.ConeGeometry(0.13, 0.6, 10), sa, s * 0.3, 4.2, 1.7, -0.3);
    ek(oy, new THREE.SphereGeometry(0.06, 8, 6), si, s * 0.16, 3.45, 2.96);
    for (const z of [0.8, -0.8]) ek(oy, new THREE.CylinderGeometry(0.26, 0.3, 1, 12), ye, s * 0.62, 0.5, z);
  }
  for (let i = 0; i < 5; i++) ek(oy, new THREE.ConeGeometry(0.17, 0.5, 4), ko, 0, 2.75 - Math.abs(i - 1.5) * 0.16, 0.7 - i * 0.55);
  const kn = [-1, 1].map((s) => {
    const p = new THREE.Group();
    p.position.set(s * 0.8, 2.3, 0);
    ek(p, new THREE.BoxGeometry(2.6, 0.07, 1.5), ko, s * 1.3, 0, 0);
    ek(p, new THREE.CylinderGeometry(0.08, 0.08, 2.6, 8), ye, s * 1.3, 0.04, 0.75, 0, 0, Math.PI / 2);
    oy.add(p);
    return p;
  });
  iç.add(oy);
  const goz = [-1, 1].map((s) => {
    const m = new THREE.Mesh(new THREE.SphereGeometry(0.052, 12, 10), new THREE.MeshBasicMaterial({ color: C(7, 1.7, 0.15) })), w = new V3(s * 0.285, 4.62 + 0.125, 4.75 + 0.515);
    m.position.copy(B.bas.worldToLocal(w));
    B.bas.add(m);
    return m;
  }), ag = new THREE.Object3D();
  ag.position.copy(B.bas.worldToLocal(new V3(0, 4.42, 6.25)));
  B.bas.add(ag);
  const bo = new THREE.Object3D();
  bo.position.copy(B.bas.worldToLocal(new V3(0, 4.45, 4.95)));
  B.bas.add(bo);
  const aL = new THREE.PointLight("#ff7a22", 0, 60, 1.5);
  S.add(aL);
  const spot = (c, ac) => {
    const l = new THREE.SpotLight(c, 0, 90, ac, 0.7, 2);
    S.add(l, l.target);
    return l;
  }, onL = spot("#ffb184", 0.62), arL = spot("#86b0ff", 0.7);
  const NP = 9e3, pg = new THREE.BufferGeometry(), r = new Float32Array(NP * 3);
  {
    let a = 7;
    const rn = () => (a = a * 16807 % 2147483647) / 2147483647;
    for (let i = 0; i < NP * 3; i++) r[i] = rn();
  }
  pg.setAttribute("position", new THREE.BufferAttribute(r, 3));
  const aM = new THREE.ShaderMaterial({ transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, uniforms: { uT: { value: 0 }, t0: { value: 0 }, t1: { value: 1e9 }, uO: { value: new V3() }, uD: { value: new V3() }, uL: { value: 12 }, uPx: { value: 1 }, uB: { value: 1 } }, vertexShader: GUR + `uniform float uT,t0,t1,uL,uPx,uB; uniform vec3 uO,uD; varying float k,s,n; void main(){ vec3 q=position; float om=.55+.35*q.z, age=fract(q.x*7.31+uT/om)*om, dg=uT-age; k=age/om; s=step(t0,dg)*step(dg,t1); float an=q.y*6.2832, rr=sqrt(fract(q.z*31.7)); vec3 X=normalize(cross(uD,vec3(0.,1.,0.))), Y=cross(X,uD); float u=1.-pow(1.-k,1.6); vec3 p=uO+uD*uL*u*(.75+.4*fract(q.x*57.)); float w=(.10+1.9*u*u*uB)*rr; p+=(X*cos(an)+Y*sin(an))*w; vec3 e=vec3(gn(p.xy*.9+uT*3.),gn(p.yz*.9-uT*2.7),gn(p.zx*.9+uT*2.))-.5; p+=e*2.2*u*uB; p.y+=u*u*1.1*uB; p.y=max(p.y,.12+fract(q.y*9.)*.4); n=fract(q.y*77.); vec4 v=viewMatrix*vec4(p,1.); gl_Position=projectionMatrix*v; gl_PointSize=clamp((.16+1.25*u*uB)*(.5+n)*projectionMatrix[1][1]*960.*uPx/-v.z,1.,420.*uPx); }`, fragmentShader: GUR + "varying float k,s,n; void main(){ if(s<.5) discard; vec2 c=gl_PointCoord-.5; float r=length(c)*2.; float g=gn(gl_PointCoord*4.+n*40.); float a=smoothstep(1.,.15,r+(g-.5)*.8); vec3 h=mix(vec3(1.9,1.05,.32),vec3(1.7,.30,.02),smoothstep(.0,.45,k)); h=mix(h,vec3(.30,.03,.01),smoothstep(.45,1.,k)); a*=smoothstep(1.,.6,k)*smoothstep(0.,.05,k)*.009; gl_FragColor=vec4(h*a,1.); }" });
  const aP = new THREE.Points(pg, aM);
  aP.frustumCulled = false;
  aP.renderOrder = 6;
  S.add(aP);
  const goM = new THREE.MeshBasicMaterial({ colorWrite: false, depthWrite: false });
  return { G, B, agiz: () => ag.getWorldPosition(new V3()), kur(d, t, H, hx, hz, hy) {
    const e = d.ej;
    G.visible = !!e;
    aP.visible = false;
    aL.intensity = onL.intensity = arL.intensity = 0;
    if (!e) return;
    const f = e.kan ?? t / 1.5, A = e.gen ?? 1, kt = e.kat || 0, yr = e.yer || 0, dl = e.dal ?? 1;
    G.position.set(hx + (e.x || 0), hy + (e.y || 0), hz + (e.z || 0));
    G.rotation.set(0, e.ry || 0, 0);
    G.scale.setScalar(e.boy ?? 1.4);
    const oyn = e.tip === "oyuncak", ph = f * Math.PI * 2, sn = Math.sin(ph);
    oy.visible = oyn;
    g.scene.visible = !oyn;
    iç.rotation.set(e.yat || 0, 0, e.yan || 0, "YXZ");
    iç.position.y = oyn ? 0 : -Math.sin(ph - 0.5) * 0.22 * A * (1 - yr);
    if (oyn) {
      kn.forEach((k, i) => {
        k.rotation.z = (i ? 1 : -1) * 0.75 * sn * A;
      });
      oy.position.y = 0.12 * Math.abs(sn) * A;
      return;
    }
    for (const m of M) m.x.material = e.gol ? goM : e.tip === "ham" ? m.ham : m.tam;
    for (const x of goz) x.visible = e.tip !== "ham" && !e.gol;
    const asa = -Math.cos(ph) > 0 ? 1 : 0, vu = 0.62 * sn + 0.1, bk = clamp(Math.cos(ph) * 0.5 + 0.5);
    for (const y of ["l", "r"]) {
      const s = y === "l" ? 1 : -1, op = 1 - kt;
      don("kol_" + y, 0.1 * Math.cos(ph) * A * op, s * lerp(0.05 + 0.16 * bk * A, 0.95, kt), s * lerp(vu * A, 0.42, kt));
      don("onkol_" + y, 0, s * lerp(-0.25 * bk * A, -2.05, kt), s * lerp((0.42 * Math.sin(ph - 0.75) - 0.1) * A, -0.05, kt));
      for (let j = 1; j <= 4; j++) {
        don(`parmak${j}_${y}`, 0, s * lerp(0.16 * bk * A * (1 - j * 0.1), 2.35 - (j - 1) * 0.34, kt), s * lerp(0.34 * Math.sin(ph - 1.25 - j * 0.05) * A, -0.1 + 0.03 * j, kt));
        don(`uc${j}_${y}`, 0, s * lerp(0, 0.12, kt), s * lerp(0.3 * Math.sin(ph - 1.75) * A, 0, kt));
      }
      const uc = 1 - yr;
      don("arka1_" + y, 1.15 * uc + 0.06 * Math.sin(ph) * uc, 0, 0);
      don("arka2_" + y, -0.35 * uc);
      don("arka3_" + y, 0.9 * uc);
      don("on1_" + y, 0.95 * uc);
      don("on2_" + y, -1.25 * uc);
      don("on3_" + y, 0.8 * uc);
    }
    const [be2, bs] = e.by || [0, 0], nf = Math.sin(t * 1.3) * 0.03 * dl;
    don("kok", 0.02 * Math.sin(ph) * A * (1 - yr));
    don("gogus", nf * 0.5);
    for (let i = 1; i <= 5; i++) don("boyun" + i, be2 / 5 + nf * (i - 2) * 0.5 + (1 - yr) * [0.14, 0.16, 0.1, -0.12, -0.16][i - 1] + 0.03 * Math.sin(ph - 0.5 - i * 0.3) * A * (1 - yr), bs / 5 + 0.03 * Math.sin(t * 0.8 + i * 0.5) * dl);
    don("bas", (e.bas || 0) - 0.12 * (e.cen || 0), bs * 0.15, 0.04 * Math.sin(t * 0.9) * dl);
    don("cene", 0.04 + 0.62 * (e.cen || 0));
    for (let i = 1; i <= 5; i++) don("kuyruk" + i, (0.05 * Math.sin(ph - i * 0.6) * A + 0.02) * (1 - yr) + yr * (i > 2 ? 0.02 : 0), 0.16 * Math.sin(t * 1.1 - i * 0.75) * dl + (e.kuy || 0) / 5);
    G.updateMatrixWorld(true);
    if (!e.gol) {
      const b = G.scale.x / 1.4, h = B.gogus.getWorldPosition(new V3()), y = new THREE.Vector3(0, 1, 0), of = (l, x, yy, z, i) => {
        l.position.set(x * b, yy * b, z * b).applyAxisAngle(y, e.ry || 0).add(h);
        l.target.position.copy(h);
        l.target.position.y += 1.6 * b;
        l.target.updateMatrixWorld();
        l.intensity = i * b * b;
      };
      of(onL, -10, 3.5, 15, 1500 * (e.isk ?? 1) * (1 - 0.6 * (d.pal || 0)));
      of(arL, 11, 13, -9, 1700 * (e.isk ?? 1));
    }
    const a = clamp(e.isi ?? (e.ates ? 1 : 0));
    if (a > 0) {
      const w = bo.getWorldPosition(new V3());
      aL.position.copy(w);
      aL.intensity = 26 * a * (1 + 0.15 * Math.sin(t * 23));
      aL.distance = 30;
    }
    if (e.ates) {
      const o = this.agiz(), h = new V3(...e.ates.h).add(new V3(hx, hy, hz)), D = h.clone().sub(o), L = D.length();
      aP.visible = true;
      const u = aM.uniforms;
      u.uT.value = t;
      u.t0.value = e.ates.t0;
      u.t1.value = e.ates.t1 ?? 1e9;
      u.uO.value.copy(o);
      u.uD.value.copy(D.normalize());
      u.uL.value = L * 1.12;
      u.uPx.value = H / 1920;
      const k = clamp((t - e.ates.t0) / 0.35) * (1 - clamp((t - (e.ates.t1 ?? 1e9)) / 0.5));
      aL.position.copy(o).lerp(h, 0.55);
      aL.position.y += 1.2;
      aL.distance = 60;
      aL.intensity = 16 * k * (1 + 0.16 * Math.sin(t * 27) + 0.1 * Math.sin(t * 41));
    }
  } };
}
export {
  ejderha
};
