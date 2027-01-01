import * as THREE from "three";
function algi(S, taban) {
  const G = new THREE.Group();
  S.add(G);
  const V = "varying vec2 p; void main(){ p=position.xz; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }";
  const yer = (u, f) => {
    const m = new THREE.Mesh(new THREE.PlaneGeometry(2, 2, 48, 48).rotateX(-Math.PI / 2), new THREE.ShaderMaterial({ transparent: true, depthWrite: false, uniforms: u, vertexShader: V, fragmentShader: "varying vec2 p; " + f }));
    m.renderOrder = 4;
    m.frustumCulled = false;
    m.userData.p0 = m.geometry.attributes.position.array.slice();
    G.add(m);
    return m;
  };
  const otur = (m, ox, oz, r) => {
    const a = m.geometry.attributes.position, q = m.userData.p0;
    for (let i = 0; i < a.count; i++) {
      const x = q[i * 3] * r, z = q[i * 3 + 2] * r, [ty, tk] = taban(ox + x, oz + z);
      a.setXYZ(i, x, ty + tk * 0.16 + 0.07, z);
    }
    a.needsUpdate = true;
    m.position.set(ox, 0, oz);
  };
  const kM = yer({ uR: { value: 1 }, uA: { value: 0 }, uH: { value: 0.785 }, uK: { value: 1 }, uAl: { value: 0 }, uT: { value: 0 }, uD: { value: new THREE.Vector4() }, uV: { value: 0 } }, `uniform float uR,uA,uH,uK,uAl,uT,uV; uniform vec4 uD; bool ort(vec2 q){ vec2 d=q+vec2(1e-4); vec2 t1=(uD.xy-uD.zw)/d, t2=(uD.xy+uD.zw)/d; vec2 a=min(t1,t2), b=max(t1,t2); float n=max(a.x,a.y), f=min(b.x,b.y); return n<f && f>0. && n<1.; }
    void main(){ float r=length(p)/uR; float an=atan(p.x,p.y)-uA; an=atan(sin(an),cos(an)); float ka=(1.-smoothstep(uH-.025,uH,abs(an))); if(r>1.||ka<.01) discard; float s=(uV>.5&&ort(p))?.0:1.; vec3 c=mix(vec3(.02,.62,1.25),vec3(1.9,.05,.03),uAl); float ke=smoothstep(uH-.05,uH-.012,abs(an))+smoothstep(.965,.99,r); float ta=smoothstep(.90,1.,fract(r*3.-uT*.55)); gl_FragColor=vec4(c*(1.+.8*ke),clamp(uK*s*ka*(.36+.6*ke+.22*ta)*smoothstep(0.,.05,r),0.,1.)); }`);
  const hal = [0, 1, 2, 3, 4, 5].map(() => yer({ uR: { value: 1 }, uK: { value: 0 }, uAl: { value: 0 } }, "uniform float uR,uK,uAl; void main(){ float r=length(p)/uR; if(r>1.) discard; vec3 c=mix(vec3(1.7,.72,.02),vec3(1.9,.05,.03),uAl); gl_FragColor=vec4(c*1.3,clamp(uK*(smoothstep(.88,.96,r)*(1.-smoothstep(.985,1.,r))*1.2+.16*r*r),0.,1.)); }"));
  const iM = yer({ uR: { value: 1 }, uK: { value: 0 }, uT: { value: 0 } }, "uniform float uR,uK,uT; void main(){ float r=length(p)/uR; if(r>1.) discard; float a=atan(p.x,p.y)+uT*.7; float k=smoothstep(.80,.86,r)*(1.-smoothstep(.92,.98,r))*step(.35,fract(a*6./6.2832))+(1.-smoothstep(0.,.30,r))*.8; gl_FragColor=vec4(vec3(2.1,.06,.03),clamp(uK*k,0.,1.)); }");
  const sM = new THREE.MeshBasicMaterial({ transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, side: THREE.DoubleSide }), sut = new THREE.Mesh(new THREE.CylinderGeometry(0.55, 0.55, 5, 40, 1, true), new THREE.ShaderMaterial({ transparent: true, depthWrite: false, side: THREE.DoubleSide, blending: THREE.AdditiveBlending, uniforms: { uK: { value: 0 } }, vertexShader: "varying float h; void main(){ h=uv.y; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }", fragmentShader: "varying float h; uniform float uK; void main(){ gl_FragColor=vec4(vec3(1.5,.12,.05)*uK*pow(clamp(1.-h,0.,1.),2.2)*.55,1.); }" }));
  G.add(sut);
  const cz = new THREE.Mesh(new THREE.CylinderGeometry(0.022, 0.022, 1, 10), sM), uc = new THREE.Mesh(new THREE.SphereGeometry(0.1, 16, 12), sM);
  G.add(cz, uc);
  const A = new THREE.Vector3(), B = new THREE.Vector3(), U = new THREE.Vector3(0, 1, 0);
  return { G, kur(d, t, hx, hz, hy) {
    const a = d.alg;
    G.visible = !!a;
    if (!a) return;
    const k = a.koni;
    kM.visible = !!k && k.k > 0.01;
    if (kM.visible) {
      const u = kM.material.uniforms, ox = hx + k.o[0], oz = hz + k.o[1];
      otur(kM, ox, oz, k.r);
      u.uR.value = k.r;
      u.uA.value = k.y;
      u.uH.value = k.ac * Math.PI / 360;
      u.uK.value = k.k;
      u.uAl.value = k.al || 0;
      u.uT.value = t;
      u.uV.value = k.duv ? 1 : 0;
      if (k.duv) u.uD.value.set(k.duv[0] - k.o[0], k.duv[1] - k.o[1], k.duv[2], k.duv[3]);
    }
    hal.forEach((m, i) => {
      const s2 = a.ses?.[i];
      m.visible = !!s2 && s2.k > 0.01 && s2.r > 0.05;
      if (m.visible) {
        otur(m, hx + s2.o[0], hz + s2.o[1], s2.r);
        m.material.uniforms.uR.value = s2.r;
        m.material.uniforms.uK.value = s2.k;
        m.material.uniforms.uAl.value = s2.al || 0;
      }
    });
    const z = a.iz;
    iM.visible = sut.visible = !!z && z.k > 0.01;
    if (iM.visible) {
      otur(iM, hx + z.o[0], hz + z.o[1], 1.1);
      iM.material.uniforms.uR.value = 1.1;
      iM.material.uniforms.uK.value = z.k;
      iM.material.uniforms.uT.value = t;
      sut.position.set(hx + z.o[0], taban(hx + z.o[0], hz + z.o[1])[0] + 2.5, hz + z.o[1]);
      sut.material.uniforms.uK.value = z.k;
    }
    const s = a.isin;
    cz.visible = uc.visible = !!s && s.k > 0.01;
    if (cz.visible) {
      A.set(hx + s.a[0], hy + s.a[1], hz + s.a[2]);
      B.set(hx + s.b[0], hy + s.b[1], hz + s.b[2]).lerp(A, 1 - (s.u ?? 1));
      const L = A.distanceTo(B);
      cz.position.copy(A).add(B).multiplyScalar(0.5);
      cz.scale.set(1, L, 1);
      cz.quaternion.setFromUnitVectors(U, B.clone().sub(A).normalize());
      uc.position.copy(B);
      sM.color.setRGB(...s.kes ? [0.25, 1.3, 1.7] : [2.4, 0.22, 0.08]).multiplyScalar(s.k);
    }
  } };
}
export {
  algi
};
