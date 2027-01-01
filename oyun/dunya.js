import * as THREE from "three";
import { GLTFLoader } from "three/addons/loaders/GLTFLoader.js";
import { mergeGeometries } from "three/addons/utils/BufferGeometryUtils.js";
import { RoundedBoxGeometry } from "three/addons/geometries/RoundedBoxGeometry.js";
import { ejderha } from "./ejder.js";
import { algi } from "./algi.js";
import { mulberry, clamp, lerp, ss } from "./lib.js";
const PH = "./polyhaven/", V3 = THREE.Vector3, C = (r, g, b) => new THREE.Color(r, g, b);
const h2 = (x, y) => {
  const s = Math.sin(x * 127.1 + y * 311.7) * 43758.5453;
  return s - Math.floor(s);
};
const vn = (x, y) => {
  const i = Math.floor(x), j = Math.floor(y), a = ss(x - i), b = ss(y - j);
  return lerp(lerp(h2(i, j), h2(i + 1, j), a), lerp(h2(i, j + 1), h2(i + 1, j + 1), a), b);
};
const fb = (x, y) => vn(x, y) * 0.55 + vn(x * 2.1 + 7, y * 2.1) * 0.28 + vn(x * 4.3, y * 4.3 + 3) * 0.17;
const SUNAK = [0, -44], yolX = (s) => 1.35 * Math.sin(s * 0.27 + 0.4) * (1 - ss(clamp((s - 36) / 8))), yolZ = (s) => 4 - s;
function taban(x, z) {
  const s = 4 - z, yan = Math.abs(x - yolX(s) * 0.7), n = fb(x * 0.55 + 5, z * 0.55) - 0.5, r = Math.hypot(x - SUNAK[0], z - SUNAK[1]);
  const camur = ss(clamp((-z - 15.5 + n * 5) / 2.2)) * (1 - ss(clamp((-z - 36.6 + n * 3) / 1.8))) * (1 - ss(clamp((yan - 5.2 + n * 3.4) / 1.6)));
  const tas = 1 - ss(clamp((r - 5.6 + n * 0.8) / 0.5));
  let y = 0.1 + (fb(x * 0.3 + 2, z * 0.3) - 0.5) * 0.34 * (1 - tas) + Math.pow(clamp((yan - 5) / 7), 1.6) * 2.2;
  const duz = camur * (1 - tas);
  y = lerp(y, 0.042 + (fb(x * 0.8 + 40, z * 0.8) - 0.5) * 0.05, duz);
  const gol = 1 - ss(clamp((Math.hypot(x / 5, (z + 31.2) / 4.3) + n * 0.5 - 0.55) / 0.5));
  y = lerp(y, -0.13, gol * duz);
  const bir = ss(clamp((fb(x * 0.62 + 11, z * 0.62 + 3) - 0.585) / 0.06));
  y -= 0.1 * bir * duz * (1 - gol);
  y = lerp(y, 0.34, tas);
  return [y, (1 - camur) * (1 - 0.25 * tas), tas];
}
const BX = [-16, 32], BZ = [10, 70];
const GUR = `float gh(vec2 p){ vec3 q=fract(vec3(p.xyx)*.1031); q+=dot(q,q.yzx+33.33); return fract((q.x+q.y)*q.z); } float gn(vec2 p){ vec2 i=floor(p),f=fract(p); f=f*f*(3.-2.*f); return mix(mix(gh(i),gh(i+vec2(1,0)),f.x),mix(gh(i+vec2(0,1)),gh(i+vec2(1,1)),f.x),f.y); } float gf(vec2 p){ return gn(p)*.55+gn(p*2.1+7.)*.28+gn(p*4.3+3.)*.17; }
`;
const YER = GUR + ` uniform sampler2D tB, tI; uniform float uIz, uSu, uT;
  vec4 baz(vec2 p){ return texture2D(tB, vec2((p.x+16.)/32., (10.-p.y)/70.)); }
  vec4 izz(vec2 p){ vec2 u=vec2((p.x+7.)/14., (6.-p.y)/56.); if(u.x<0.||u.x>1.||u.y<0.||u.y>1.) return vec4(0.); return texture2D(tI,u); }
  float yuk(vec2 p){ vec4 b=baz(p), i=izz(p); float n=gf(p*1.6), kd=b.g*.19*(.7+.6*n)*(1.-i.b); float h=b.r+kd; h-=i.r*uIz*mix(.095, kd*.9, smoothstep(.2,.7,b.g))*(1.-b.b*.4*(1.-b.g)); h+=i.g*uIz*mix(.03,.055,b.g)*(1.-i.b); h+=(1.-b.g)*(1.-b.b)*(gf(p*5.)-.5)*.03; return h; }`;
async function dunya(R, W, H, { ND = 40, LN = 8, hepIsik = false } = {}) {
  const S = new THREE.Scene(), TL = new THREE.TextureLoader(), GL = new GLTFLoader(), an = R.capabilities.getMaxAnisotropy(), rnd = mulberry(18);
  const tex = async (f, c) => {
    const t = await TL.loadAsync(PH + f);
    t.wrapS = t.wrapT = THREE.RepeatWrapping;
    t.anisotropy = an;
    if (c) t.colorSpace = THREE.SRGBColorSpace;
    return t;
  };
  const [tK, tKn, tT, tTn, tM, tMn, tMr] = await Promise.all([tex("rocky_terrain_02_diff.jpg", 1), tex("rocky_terrain_02_nor.jpg"), tex("forrest_ground_01_diff.jpg", 1), tex("forrest_ground_01_nor.jpg"), tex("medieval_blocks_02_diff.jpg", 1), tex("medieval_blocks_02_nor.jpg"), tex("medieval_blocks_02_rough.jpg")]);
  const G = {};
  await Promise.all(["boulder_01", "dead_tree_trunk", "island_tree_02", "fir_sapling", "rock_moss_set_01", "tree_stump_01", "shrub_02"].map(async (a) => {
    G[a] = (await GL.loadAsync(`${PH}${a}/${a}.gltf`)).scene;
  }));
  const MD = new URL("./model/", import.meta.url).href, [I1, I2, GI] = await Promise.all(["insan1", "insan2", "giyim_e"].map((a) => GL.loadAsync(MD + a + ".glb")));
  const bw = 384, bh = 840, bd = new Float32Array(bw * bh * 4);
  for (let j = 0; j < bh; j++) for (let i = 0; i < bw; i++) {
    const x = -16 + (i + 0.5) / bw * 32, z = 10 - (j + 0.5) / bh * 70, [y, k, t] = taban(x, z), o = (j * bw + i) * 4;
    bd[o] = y;
    bd[o + 1] = k;
    bd[o + 2] = t;
    bd[o + 3] = 1;
  }
  const tB = new THREE.DataTexture(bd, bw, bh, THREE.RGBAFormat, THREE.FloatType);
  tB.minFilter = tB.magFilter = THREE.LinearFilter;
  tB.needsUpdate = true;
  const IW = 1792, IH = 7168, rI = new THREE.WebGLRenderTarget(IW, IH, { type: THREE.HalfFloatType, depthBuffer: false, minFilter: THREE.LinearFilter, magFilter: THREE.LinearFilter }), sI = new THREE.Scene(), kI = new THREE.OrthographicCamera(0, 1, 1, 0, -1, 1), NA = 260;
  const iG = new THREE.InstancedBufferGeometry();
  iG.setAttribute("position", new THREE.BufferAttribute(new Float32Array([-1, -1, 0, 1, -1, 0, 1, 1, 0, -1, 1, 0]), 3));
  iG.setIndex([0, 1, 2, 0, 2, 3]);
  const iA = new THREE.InstancedBufferAttribute(new Float32Array(NA * 4), 4), iB = new THREE.InstancedBufferAttribute(new Float32Array(NA * 4), 4);
  iG.setAttribute("a", iA);
  iG.setAttribute("b", iB);
  const iM = new THREE.ShaderMaterial({
    transparent: true,
    depthTest: false,
    depthWrite: false,
    side: THREE.DoubleSide,
    blending: THREE.CustomBlending,
    blendEquation: THREE.MaxEquation,
    blendSrc: THREE.OneFactor,
    blendDst: THREE.OneFactor,
    uniforms: {},
    vertexShader: "attribute vec4 a,b; varying vec2 v; varying vec4 vb; void main(){ v=position.xy*b.y; vb=b; float c=cos(a.z),s=sin(a.z); vec2 p=a.xy+vec2(v.x*c+v.y*s,-v.x*s+v.y*c); vec2 u=vec2((p.x+7.)/14.,(6.-p.y)/56.); gl_Position=vec4(u*2.-1.,0.,1.); }",
    fragmentShader: GUR + `varying vec2 v; varying vec4 vb; float el(vec2 p, vec2 r){ return (length(p/r)-1.)*min(r.x,r.y); }
    void main(){ float g=vb.x; if(vb.z>1.5){ float r=length(v), n=gf(v*2.2); float R0=vb.w, m=smoothstep(R0,R0-.5,r+n*.9), k=exp(-pow((r+n*.9-R0)/.28,2.)); gl_FragColor=vec4(0.,k*g*1.6,m*g,1.); return; }
      if(vb.z>.5){ float w=abs(v.x), u=smoothstep(1.,.45,abs(v.y)/vb.y); float n=gn(v*7.+vb.w)*.05; gl_FragColor=vec4(smoothstep(.27,.08,w+n)*.30*u*g, exp(-pow((w+n-.31)/.075,2.))*.28*u*g,0.,1.); return; }
      vec2 p=v; p.x*=1.+.0*p.y; float n=(gn(p*24.+vb.w*9.)-.5)*.022; float d=min(el(p-vec2(0.,-.055),vec2(.062,.105)),el(p-vec2(.006*vb.w,.105),vec2(.047,.055)))+n; d=min(d,el(p-vec2(0.,.03),vec2(.040,.10))+n); float r=smoothstep(.012,-.022,d); float tr=.5+.5*sin(p.y*120.); r*=1.-.035*tr*smoothstep(-.012,-.03,d); float k=exp(-pow((d-.034)/.026,2.)); gl_FragColor=vec4(r*g,k*g,0.,1.); }`
  });
  {
    const m = new THREE.Mesh(iG, iM);
    m.frustumCulled = false;
    sI.add(m);
  }
  const U = { tB: { value: tB }, tI: { value: rI.texture }, uIz: { value: 1 }, uSu: { value: 0 }, uT: { value: 0 }, uIsl: { value: 1 }, uRun: { value: 0 }, uRk: { value: 0 }, tR: { value: null }, uOl: { value: 1 }, uKah: { value: new V3() }, uKs: { value: 1 }, uOrt: { value: new THREE.Vector2() }, uKil: { value: new THREE.Vector4() }, uRc: { value: new V3(0.1, 0.55, 1.6) } };
  {
    const c = document.createElement("canvas");
    c.width = c.height = 2048;
    const x = c.getContext("2d");
    x.translate(1024, 1024);
    x.strokeStyle = x.fillStyle = "#fff";
    const hal = (r, w) => {
      x.lineWidth = w;
      x.beginPath();
      x.arc(0, 0, r, 0, 7);
      x.stroke();
    };
    hal(960, 10);
    hal(925, 4);
    hal(760, 8);
    hal(430, 6);
    hal(395, 12);
    const q = mulberry(5), run = (s) => {
      x.lineWidth = s * 0.13;
      x.lineCap = "round";
      x.beginPath();
      x.moveTo(0, -s / 2);
      x.lineTo(0, s / 2);
      for (let i = 0; i < 2 + q() * 2; i++) {
        const a = (q() - 0.5) * s * 0.8, b = a + (q() - 0.5) * s * 0.9, k = q() < 0.5 ? -1 : 1;
        x.moveTo(0, a);
        x.lineTo(k * s * 0.32, b);
        if (q() < 0.5) x.lineTo(k * s * 0.1, b + s * 0.22);
      }
      x.stroke();
    };
    for (let i = 0; i < 28; i++) {
      x.save();
      x.rotate(i / 28 * Math.PI * 2);
      x.translate(0, -842);
      run(110);
      x.restore();
    }
    for (let i = 0; i < 12; i++) {
      x.save();
      x.rotate((i + 0.5) / 12 * Math.PI * 2);
      x.translate(0, -500);
      run(80);
      x.restore();
    }
    for (const o of [0, Math.PI / 4]) {
      x.lineWidth = 7;
      x.beginPath();
      for (let i = 0; i <= 4; i++) {
        const a = o + i * Math.PI / 2;
        x[i ? "lineTo" : "moveTo"](Math.sin(a) * 760, Math.cos(a) * 760);
      }
      x.stroke();
    }
    const t = new THREE.CanvasTexture(c);
    t.anisotropy = an;
    U.tR.value = t;
  }
  const zg = new THREE.PlaneGeometry(26, 34, 620, 810).rotateX(-Math.PI / 2), zm = new THREE.MeshStandardMaterial({ roughness: 1, metalness: 0 });
  zm.onBeforeCompile = (s) => {
    Object.assign(s.uniforms, U, { tT: { value: tT }, tK: { value: tK }, tM: { value: tM } });
    s.vertexShader = YER + "uniform vec2 uOrt; uniform float uOl; varying vec3 vP;\n" + s.vertexShader.replace("#include <begin_vertex>", "vec3 transformed=position; transformed.xz=transformed.xz*uOl+uOrt; transformed.y=yuk(transformed.xz); vP=transformed;");
    s.fragmentShader = YER + `uniform sampler2D tT,tK,tM,tR; uniform float uIsl,uRun,uRk; uniform vec3 uRc; varying vec3 vP; float zS, zW, zP; vec3 zE;
      float det(vec2 p, vec4 b){ float a=dot(texture2D(tT,p*.42).rgb,vec3(.33))*.05*(1.-b.g)*(1.-b.b)+dot(texture2D(tM,p*.3).rgb,vec3(.33))*.05*b.b*(1.-b.g); return a+b.g*((gn(p*38.)-.5)*.0035+(gn(p*11.)-.5)*.010); }
      float tam(vec2 p){ vec4 b=baz(p); vec4 i=izz(p); b.g*=1.-i.b; return yuk(p)+det(p,b); }
` + s.fragmentShader.replace("#include <map_fragment>", `vec2 p=vP.xz; vec4 b=baz(p), iz=izz(p); iz.rg*=uIz; float kn=gf(p*1.6); zS=smoothstep(.30,.62,b.g*(1.-iz.b)+(gn(p*9.)-.5)*.3-iz.r*.12*(1.-smoothstep(.75,1.,b.g)));
        vec3 cT=texture2D(tT,p*.42).rgb, cM=mix(vec3(dot(cT,vec3(.33))),cT,.45)*vec3(.80,.72,.62)*.85, cK=texture2D(tM,p*.3).rgb*vec3(.62,.66,.74)*.7; zW=uIsl*(1.-b.b)*(.55+.45*smoothstep(.35,.6,gf(p*2.3+9.))); zW=max(zW,uIsl*iz.r); vec3 zem=mix(cM,cK,b.b); zem*=mix(1.,.42,zW); zem*=1.-.35*iz.r;
        vec3 kr=mix(vec3(.50,.57,.67),vec3(.66,.72,.80),kn); kr=mix(kr,vec3(.24,.32,.47),iz.r*.75); kr=mix(kr,cM*.8,.35*smoothstep(.85,.5,b.g)); diffuseColor.rgb=mix(zem,kr,zS); zP=iz.r;`).replace("#include <roughnessmap_fragment>", "float roughnessFactor=mix(mix(.96,.30+.25*gn(vP.xz*13.),zW),.72,zS);").replace("#include <normal_fragment_maps>", `{ vec2 fw=fwidth(vP.xz); float px=max(fw.x,fw.y); vec2 e=vec2(max(.012,px*1.6),0.); float h0=tam(vP.xz), hx=tam(vP.xz+e.xy), hz=tam(vP.xz+e.yx); vec3 nw=normalize(vec3(h0-hx,e.x,h0-hz)); normal=normalize((viewMatrix*vec4(nw,0.)).xyz); }`).replace("#include <emissivemap_fragment>", `{ vec2 r=(vP.xz-vec2(0.,-44.))/5.0; float q=length(r); float m=q<1.?texture2D(tR,r*.5+.5).r:0.; m*=smoothstep(uRk,uRk-.12,q); totalEmissiveRadiance+=uRc*m*uRun*6.*(.85+.15*sin(uT*7.+q*9.)); vec2 c=floor(vP.xz*190.); float g=gh(c); vec3 V=normalize(cameraPosition-vP); float gl=step(.9965,g)*pow(.5+.5*sin(g*6283.+dot(V,vec3(41.,17.,29.))*3.),12.)*zS*(1.-zP); totalEmissiveRadiance+=gl*vec3(.55,.75,1.)*.55; }`).replace("#include <aomap_fragment>", "reflectedLight.indirectDiffuse*=1.-.55*zP; reflectedLight.directDiffuse*=1.-.18*zP;");
  };
  const zemin = new THREE.Mesh(zg, zm);
  zemin.frustumCulled = false;
  zemin.receiveShadow = true;
  S.add(zemin);
  const karli = (m, o = {}) => {
    m.onBeforeCompile = (s) => {
      s.uniforms.uKa = { value: o.kar ?? 1 };
      s.uniforms.uKah = U.uKah;
      s.uniforms.uKs = U.uKs;
      s.vertexShader = "varying vec3 vWp, vWn;\n" + s.vertexShader.replace("#include <project_vertex>", `#include <project_vertex>
 vec4 wq=vec4(transformed,1.); vec3 wn=objectNormal;
#ifdef USE_INSTANCING
 wq=instanceMatrix*wq; wn=mat3(instanceMatrix)*wn;
#endif
 vWp=(modelMatrix*wq).xyz; vWn=normalize(mat3(modelMatrix)*wn);`);
      s.fragmentShader = GUR + "varying vec3 vWp, vWn; uniform float uKa,uKs; uniform vec3 uKah; uniform sampler2D tUc; float kS;\n" + s.fragmentShader.replace("#include <clipping_planes_fragment>", "#include <clipping_planes_fragment>\n { vec3 a=uKah-cameraPosition, b=vWp-cameraPosition; float L=length(a); a/=L; float q=dot(b,a), r=length(b-a*q); float m=smoothstep(2.3,1.2,r)*smoothstep(L-.9,L-1.8,q)*uKs; if(m>gh(floor(gl_FragCoord.xy))*.98+.01) discard; }").replace("#include <map_fragment>", o.uc ? `{ vec3 a=pow(abs(vWn),vec3(4.)); a/=a.x+a.y+a.z; vec3 t=texture2D(tUc,vWp.zy*${o.uc}).rgb*a.x+texture2D(tUc,vWp.xz*${o.uc}).rgb*a.y+texture2D(tUc,vWp.xy*${o.uc}).rgb*a.z; diffuseColor.rgb*=mix(vec3(dot(t,vec3(.33))),t,.3)*1.25; }` : "#include <map_fragment>").replace("#include <roughnessmap_fragment>", "#include <roughnessmap_fragment>\n { vec3 nw=normalize(vWn); kS=uKa*smoothstep(.42,.72,nw.y+(gf(vWp.xz*3.+vWp.y)-.5)*.5); diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.62,.68,.77),kS); roughnessFactor=mix(roughnessFactor,.75,kS); }").replace("#include <metalnessmap_fragment>", "#include <metalnessmap_fragment>\n metalnessFactor*=1.-kS;");
      if (o.uc) s.uniforms.tUc = { value: o.t || tM };
    };
    m.customProgramCacheKey = () => JSON.stringify([o.uc || 0]);
    return m;
  };
  const mb = (m, k = 1) => {
    const x = new THREE.Mesh(m[0], m[1]);
    x.castShadow = x.receiveShadow = true;
    return x;
  }, cok = (g, m, L, golge = true) => {
    const x = new THREE.InstancedMesh(g, m, L.length), o = new THREE.Object3D();
    L.forEach((p, i) => {
      o.position.set(...p.p);
      o.rotation.set(...p.r || [0, 0, 0]);
      const s = p.s ?? 1;
      Array.isArray(s) ? o.scale.set(...s) : o.scale.setScalar(s);
      o.updateMatrix();
      x.setMatrixAt(i, o.matrix);
    });
    x.castShadow = golge;
    x.receiveShadow = true;
    x.frustumCulled = false;
    S.add(x);
    return x;
  };
  const yy = (x, z) => {
    const [y, k] = taban(x, z);
    return y + k * 0.16;
  };
  const parca = (ad, sec) => {
    const L = [];
    G[ad].updateMatrixWorld(true);
    G[ad].traverse((x) => {
      if (x.isMesh && (!sec || sec(x))) {
        const g = x.geometry.clone();
        L.push([g.applyMatrix4(new THREE.Matrix4().extractRotation(x.matrixWorld).scale(new V3().setFromMatrixScale(x.matrixWorld))), x.material]);
      }
    });
    return L;
  };
  const yerles = (n, f) => {
    const L = [];
    let k = 0;
    while (L.length < n && k++ < 4e3) {
      const p = f();
      if (p) L.push(p);
    }
    return L;
  };
  const yanda = (a, b, z0 = 6, z1 = -54) => {
    const x = (rnd() < 0.5 ? -1 : 1) * lerp(a, b, rnd()), z = lerp(z0, z1, rnd()), r = Math.hypot(x, z + 44);
    return r < 7.2 && Math.abs(x) < 6.4 ? null : [x + yolX(4 - z) * 0.7, z];
  };
  {
    const T = parca("island_tree_02", (x) => !/leaves/.test(x.material.name)), L = [[-6.6, -3.5, 1.7], [6.8, -9, 1.8], [-7, -15.5, 1.8], [7.4, -21.5, 1.9], [-7.4, -29.5, 1.8], [10.5, -36.5, 1.9], [-8.6, -41, 2.1], [8.6, -48, 2.1], [-6.2, -52, 1.9]].map(([x, z, s], i) => ({ p: [x, yy(x, z) - 0.15, z], s, r: [0, i * 2.1, 0] }));
    for (const [g, m] of T) {
      const k = karli(m.clone());
      k.color.set("#4a4440");
      k.side = THREE.DoubleSide;
      cok(g, k, L);
    }
  }
  {
    const L = yerles(26, () => {
      const p = yanda(7.4, 13);
      return p && { p: [p[0], yy(...p) - 0.15, p[1]], s: lerp(3.2, 6.2, rnd()), r: [0, rnd() * 7, 0] };
    });
    ["a", "b", "c"].forEach((h, q) => {
      const T = [];
      G.fir_sapling.traverse((x) => {
        if (x.isMesh && (x.name + (x.parent?.name || "")).includes("sapling_" + h)) T.push([x.geometry, x.material]);
      });
      for (const [g, m] of T) {
        const k = karli(m.clone(), { kar: 0.85 });
        k.color.set("#5f7468");
        cok(g, k, L.filter((_, i) => i % 3 === q));
      }
    });
  }
  {
    const T = parca("rock_moss_set_01"), m = karli(T[0][1].clone());
    m.color.set("#6f7480");
    T.forEach(([g], q) => cok(g, m, yerles(11, () => {
      const p = yanda(3.1, 9);
      return p && { p: [p[0], yy(...p) - 0.18, p[1]], s: lerp(0.35, 1.15, rnd() ** 2), r: [rnd() * 0.4, rnd() * 7, rnd() * 0.4] };
    })));
    const [[bg, bm]] = parca("boulder_01"), k = karli(bm.clone());
    k.color.set("#7a8090");
    cok(bg, k, yerles(12, () => {
      const p = yanda(4.6, 11);
      return p && { p: [p[0], yy(...p) - 0.2, p[1]], s: lerp(0.9, 2.4, rnd()), r: [0, rnd() * 7, 0] };
    }));
  }
  {
    const [[g, m]] = parca("dead_tree_trunk"), k = karli(m.clone());
    cok(g, k, [{ p: [-3.6, yy(-3.6, -8) + 0.05, -8], s: 1.25, r: [0, 0.7, 0] }, { p: [3.7, 0.06, -25], s: 1.35, r: [0, -0.6, 0] }]);
    const [[h, n]] = parca("tree_stump_01"), l = karli(n.clone());
    cok(h, l, [{ p: [3.4, yy(3.4, -4.2) - 0.05, -4.2], s: 0.9 }, { p: [-3.9, 0.02, -21.6], s: 0.8, r: [0, 2, 0] }]);
  }
  {
    const [[g0, m0]] = parca("shrub_02"), k = karli(m0.clone(), { kar: 0.5 });
    k.color.set("#6b5a44");
    cok(g0, k, yerles(34, () => {
      const p = yanda(2.6, 7);
      return p && { p: [p[0], yy(...p) - 0.08, p[1]], s: lerp(0.4, 0.8, rnd()), r: [0, rnd() * 7, 0] };
    }));
  }
  const tas = karli(new THREE.MeshStandardMaterial({ color: "#8d93a0", roughness: 0.92 }), { uc: ".55" }), boz = (g, a, f = 3) => {
    const p = g.attributes.position, v = new V3();
    for (let i = 0; i < p.count; i++) {
      v.fromBufferAttribute(p, i);
      const q = a * (fb(v.x * f + v.y * 1.7, v.z * f + v.y * f) - 0.5);
      p.setXYZ(i, v.x + q, v.y + q * 0.6, v.z + q);
    }
    g.computeVertexNormals();
    return g;
  };
  const sutun = (h) => {
    const L = [new RoundedBoxGeometry(1.05, 0.35, 1.05, 5, 0.06).translate(0, 0.17, 0).deleteAttribute("uv"), new THREE.CylinderGeometry(0.44, 0.5, 0.22, 24, 2).translate(0, 0.45, 0), new THREE.CylinderGeometry(0.33, 0.37, h, 24, 30).translate(0, 0.5 + h / 2, 0)].map((x) => {
      x.deleteAttribute("uv");
      return x.index ? x.toNonIndexed() : x;
    });
    const g = mergeGeometries(L), p = g.attributes.position;
    for (let i = 0; i < p.count; i++) {
      const x = p.getX(i), y = p.getY(i), z = p.getZ(i);
      if (y > h * 0.8 + 0.5) p.setY(i, y - fb(x * 3 + h * 9, z * 3) * 1.1 * ((y - h * 0.8 - 0.5) / (h * 0.2)));
    }
    return boz(g, 0.07);
  };
  {
    const L = [];
    for (let i = 0; i < 9; i++) {
      const a = (i + 0.5) / 9 * Math.PI * 2;
      if (Math.cos(a) > 0.72) continue;
      L.push([Math.sin(a) * 6.1, -44 + Math.cos(a) * 6.1, [3.4, 1.5, 2.6, 4.1, 1.1, 3.8, 2.2, 3, 1.7][i]]);
    }
    L.push([-3.1, -13.4, 2.6], [3.2, -13, 1.3], [-4.3, -34.8, 1.6], [4.6, -30.6, 2.4]);
    for (const [x, z, h] of L) {
      const m = mb([sutun(h), tas]);
      m.position.set(x, yy(x, z) - 0.2, z);
      m.rotation.y = x * 3;
      S.add(m);
    }
  }
  {
    const kem = (w, h, d) => {
      const s = new THREE.Shape();
      s.moveTo(-w / 2 - 0.5, 0);
      s.lineTo(-w / 2 - 0.5, h * 0.62);
      s.quadraticCurveTo(-w / 2 - 0.4, h * 1.05, 0, h * 1.34);
      s.quadraticCurveTo(w / 2 + 0.4, h * 1.05, w / 2 + 0.5, h * 0.62);
      s.lineTo(w / 2 + 0.5, 0);
      s.lineTo(w / 2, 0);
      s.lineTo(w / 2, h * 0.6);
      s.quadraticCurveTo(w / 2 - 0.1, h * 0.92, 0, h * 1.14);
      s.quadraticCurveTo(-w / 2 + 0.1, h * 0.92, -w / 2, h * 0.6);
      s.lineTo(-w / 2, 0);
      return new THREE.ExtrudeGeometry(s, { depth: d, bevelSize: 0.05, bevelThickness: 0.05, bevelSegments: 2, curveSegments: 14 }).translate(0, 0, -d / 2);
    };
    const m = mb([boz(kem(3.4, 3.6, 0.7), 0.05), tas]);
    m.position.set(0, 0.25, -51.2);
    for (const [x, z, r] of [[-7.4, -46.5, 0.9], [7.2, -42.2, -1.1]]) {
      const k = mb([boz(kem(2.2, 3, 0.6), 0.05), tas]);
      k.position.set(x, yy(x, z) - 0.3, z);
      k.rotation.y = r;
      S.add(k);
    }
  }
  const SIP = new THREE.Group();
  S.add(SIP);
  {
    const duvar = (n, h) => {
      const L = [];
      for (let i = 0; i < n; i++) for (let j = 0; j < h; j++) {
        if (j > h * (0.35 + 0.65 * h2(i * 3.1, n))) continue;
        L.push(new RoundedBoxGeometry(0.68, 0.335, 0.46, 4, 0.055).rotateY((h2(i, j) - 0.5) * 0.09).translate((i + j % 2 * 0.5 - n / 2) * 0.7, j * 0.35 + 0.17, (h2(j, i) - 0.5) * 0.06));
      }
      return boz(mergeGeometries(L), 0.09, 5);
    };
    for (const [x, z, r, n, h] of [[-4.4, -4.8, 0.75, 6, 5], [4.6, -15.6, -0.7, 7, 6], [-5.3, -24.4, 0.8, 6, 5], [5.6, -26.2, -0.8, 6, 4], [-5.2, -37.6, 0.6, 7, 6], [5.4, -38.4, -0.6, 6, 7]]) {
      const m = mb([duvar(n, h), tas]);
      m.position.set(x, yy(x, z) - 0.22, z);
      m.rotation.y = r;
      S.add(m);
    }
    for (const [x, n, h] of [[-0.1, 5, 6], [0.9, 3, 5]]) {
      const m = mb([duvar(n, h), tas]);
      m.position.set(x, -0.12, x > 0.5 ? 0.42 : 0);
      m.rotation.y = x > 0.5 ? 0.25 : 0.04;
      SIP.add(m);
    }
  }
  {
    const s = new THREE.Shape();
    s.moveTo(-0.3, 0);
    s.lineTo(-0.3, 0.72);
    s.quadraticCurveTo(-0.3, 1.02, 0, 1.02);
    s.quadraticCurveTo(0.3, 1.02, 0.3, 0.72);
    s.lineTo(0.3, 0);
    const g = boz(new THREE.ExtrudeGeometry(s, { depth: 0.14, bevelSize: 0.025, bevelThickness: 0.025, bevelSegments: 2 }).translate(0, 0, -0.07), 0.05, 6), hc = mergeGeometries([new THREE.BoxGeometry(0.16, 1.3, 0.14, 3, 12, 3).translate(0, 0.65, 0), new THREE.BoxGeometry(0.72, 0.16, 0.14, 8, 3, 3).translate(0, 0.95, 0)]);
    const L = [], K = [];
    for (let i = 0; i < 15; i++) {
      const x = (i % 2 ? 1 : -1) * lerp(2.7, 5.2, rnd()), z = lerp(1.5, -12.5, i / 14), o = { p: [x, yy(x, z) - 0.12, z], r: [(rnd() - 0.5) * 0.3, (rnd() - 0.5) * 0.6, (rnd() - 0.5) * 0.28], s: lerp(0.85, 1.2, rnd()) };
      (i % 4 === 3 ? K : L).push(o);
    }
    cok(g, tas, L);
    cok(boz(hc, 0.04, 6), tas, K);
  }
  const demir = karli(new THREE.MeshStandardMaterial({ color: "#2a2622", roughness: 0.55, metalness: 0.8 }), { kar: 0.4 }), ATES = [[-2.3, -5.6], [2.7, -10.6], [-2.7, -17.4], [2.6, -23], [-3.2, -28], [3.3, -33.6], [-3.9, -40.6], [3.9, -40.6], [-3.6, -48.2], [3.6, -48.2]].map(([x, z]) => [x, yy(x, z) - 0.1, z]);
  {
    const g = mergeGeometries([new THREE.CylinderGeometry(0.34, 0.2, 0.24, 20, 1, true).translate(0, 1.22, 0), new THREE.CylinderGeometry(0.2, 0.2, 0.03, 20).translate(0, 1.11, 0), new THREE.TorusGeometry(0.345, 0.028, 8, 28).rotateX(Math.PI / 2).translate(0, 1.34, 0), ...[0, 1, 2].map((i) => new THREE.CylinderGeometry(0.022, 0.03, 1.35, 8).translate(0, -0.675, 0).rotateX(0.3).rotateY(i * 2.094).translate(0, 1.28, 0))].map((x) => x.index ? x.toNonIndexed() : x));
    demir.side = THREE.DoubleSide;
    cok(g, demir, ATES.map((p) => ({ p })));
    cok(new THREE.IcosahedronGeometry(0.1, 1), new THREE.MeshBasicMaterial({ color: C(3.2, 0.75, 0.12) }), ATES.flatMap((p, i) => [0, 1, 2, 3, 4].map((j) => ({ p: [p[0] + Math.sin(j * 1.26 + i) * 0.16, p[1] + 1.27, p[2] + Math.cos(j * 1.26 + i) * 0.16], r: [j, i, 0], s: 0.9 }))), false);
  }
  const LA = ATES.map((p) => {
    const l = new THREE.PointLight("#ff7424", 0, 11, 1.7);
    l.position.set(p[0], p[1] + 1.95, p[2]);
    S.add(l);
    return l;
  });
  const alevM = new THREE.ShaderMaterial({ transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, side: THREE.DoubleSide, uniforms: { uT: U.uT, uP: { value: 1 } }, vertexShader: "varying vec2 v; varying float k; void main(){ v=uv; k=float(gl_InstanceID); vec4 c=modelViewMatrix*instanceMatrix*vec4(0.,position.y,0.,1.); c.x+=position.x; gl_Position=projectionMatrix*c; }", fragmentShader: GUR + "varying vec2 v; varying float k; uniform float uT,uP; void main(){ vec2 p=vec2((v.x-.5)*2.,v.y); float n=gf(vec2(p.x*2.2+k*7.,p.y*2.4-uT*2.9)), m=gf(vec2(p.x*5.+k,p.y*5.-uT*4.6)); float w=(1.-p.y)*.62*smoothstep(0.,.12,p.y); float a=smoothstep(w,w*.25,abs(p.x+(n-.5)*.9*p.y))*smoothstep(.98,.35,p.y+m*.45); vec3 c=mix(vec3(1.8,.28,.03),vec3(4.2,1.9,.5),smoothstep(.25,.9,a*(1.2-p.y))); gl_FragColor=vec4(c*a*uP,1.); }" });
  {
    const x = new THREE.InstancedMesh(new THREE.PlaneGeometry(0.95, 1.35).translate(0, 0.67, 0), alevM, ATES.length), m = new THREE.Matrix4();
    ATES.forEach((p, i) => x.setMatrixAt(i, m.makeTranslation(p[0], p[1] + 1.22, p[2])));
    x.frustumCulled = false;
    S.add(x);
  }
  const yW = Math.round(W / 2), yH = Math.round(H / 2), rY = new THREE.WebGLRenderTarget(yW, yH, { type: THREE.HalfFloatType, samples: 2 }), kY = new THREE.PerspectiveCamera(), HAL = Array.from({ length: 12 }, () => new THREE.Vector3(0, 0, -1));
  const suM = new THREE.ShaderMaterial({
    transparent: true,
    depthWrite: false,
    uniforms: { ...U, tY: { value: rY.texture }, mY: { value: new THREE.Matrix4() }, uH: { value: HAL }, uPat: { value: new THREE.Vector3(0, 0, -1) }, uHa: { value: 1 }, uYa: { value: 1 } },
    vertexShader: "varying vec3 vP; uniform vec3 uPat; void main(){ vec4 w=modelMatrix*vec4(position,1.); if(uPat.z>=0.){ float r=length(w.xz-uPat.xy), c=r-uPat.z*5.5; w.y+=.42*exp(-c*c*1.1)*exp(-uPat.z*.5)*smoothstep(8.,5.,abs(w.x)); } vP=w.xyz; gl_Position=projectionMatrix*viewMatrix*w; }",
    fragmentShader: YER + `varying vec3 vP; uniform sampler2D tY; uniform mat4 mY; uniform vec3 uH[12], uPat; uniform float uHa,uYa;
    float dal(vec2 p){ float h=0.; if(uPat.z>=0.){ float r=length(p-uPat.xy), c=r-uPat.z*5.5; h+=(exp(-c*c*1.1)*.42+sin(c*9.)*exp(-c*c*.5)*.03)*1.*exp(-uPat.z*.7); } h+=(gn(p*3.+uT*.5)+gn(p*7.-uT*.8)*.5-.75)*.0035; for(int i=0;i<12;i++){ float a=uH[i].z; if(a<0.) continue; float r=length(p-uH[i].xy), c=r-a*1.05; h+=sin(c*26.)*exp(-c*c*9.)*exp(-a*.95)*exp(-r*.35)*.017*uHa*step(0.,a); } return h; }
    void main(){ vec2 p=vP.xz; float d=uSu-yuk(p); if(d<=0.) discard; vec2 e=vec2(.02,0.); float h=dal(p); vec3 n=normalize(vec3(h-dal(p+e.xy),e.x,h-dal(p+e.yx))); vec3 V=normalize(cameraPosition-vP); vec4 q=mY*vec4(vP,1.); vec2 u=q.xy/q.w*.5+.5; u+=n.xz*vec2(.55,.55)*.9; vec3 yan=texture2D(tY,clamp(u,.002,.998)).rgb; float f=.07+.93*pow(1.-max(dot(n,V),0.),5.); f=mix(f,1.,.34);
      vec3 derin=vec3(.010,.016,.022); vec3 c=mix(derin,yan*2.1,f*uYa); c+=(1.-uYa)*vec3(.045,.06,.075); vec3 Lm=normalize(vec3(-.55,.62,-.56)); float sp=pow(max(dot(reflect(-V,n),Lm),0.),220.); c+=vec3(.6,.75,1.)*sp*2.2*uYa; c+=vec3(.35,.5,.7)*min(max(0.,h),uPat.z>=0.?.006:.03)*9.*uHa; if(uPat.z>=0.){ float r=length(p-uPat.xy), q=r-uPat.z*5.5; float kp=exp(-pow((q-.25)*1.6,2.))*exp(-uPat.z*.5); float ko=smoothstep(.45,.8,gf(p*4.+vec2(0.,uT))*.6+gn(p*17.)*.45); c+=vec3(.02,.05,.08)*kp+vec3(.42,.52,.62)*kp*ko; } float a=smoothstep(0.,.018,d)*mix(.62,.93,smoothstep(0.,.12,d)); gl_FragColor=vec4(c,a); }`
  });
  const su = new THREE.Mesh(new THREE.PlaneGeometry(15, 26, 110, 200).rotateX(-Math.PI / 2).translate(0, 0, -27), suM);
  su.renderOrder = 3;
  S.add(su);
  const celik = karli(new THREE.MeshStandardMaterial({ color: "#59616d", roughness: 0.36, metalness: 0.92 }), { kar: 0 }), deri = new THREE.MeshStandardMaterial({ color: "#2b211b", roughness: 0.8 }), bronz = new THREE.MeshStandardMaterial({ color: "#8a6432", roughness: 0.4, metalness: 0.9 }), kurk = new THREE.MeshStandardMaterial({ color: "#4b4038", roughness: 1 });
  const dovme = (m, k = 1) => {
    m.onBeforeCompile = (s) => {
      s.vertexShader = "varying vec3 vOp;\n" + s.vertexShader.replace("#include <begin_vertex>", "#include <begin_vertex>\nvOp=position;");
      s.fragmentShader = GUR + "varying vec3 vOp; float dv(vec3 p){ return gn(p.xy*34.+p.z*21.)*.6+gn(p.zy*80.+p.x*37.)*.3; }\n" + s.fragmentShader.replace("#include <map_fragment>", "float dq=dv(vOp), dk=gf(vOp.xy*9.+vOp.z*13.); diffuseColor.rgb*=mix(.35,1.15,smoothstep(.25,.7,dk));").replace("#include <roughnessmap_fragment>", `float roughnessFactor=clamp(roughness+.35*(1.-smoothstep(.2,.65,dk))+.16*(dq-.4),.12,1.);`).replace("#include <normal_fragment_maps>", `{ vec3 a=dFdx(vViewPosition), b=dFdy(vViewPosition); float hx=dFdx(dq), hy=dFdy(dq); vec3 r1=cross(b,normal), r2=cross(normal,a); float dt=dot(a,r1); normal=normalize(abs(dt)*normal-sign(dt)*(hx*r1+hy*r2)*${(0.011 * k).toFixed(4)}); }`);
    };
    return m;
  };
  dovme(celik);
  dovme(bronz, 0.7);
  dovme(deri, 0.6);
  const { clone } = await import("three/addons/utils/SkeletonUtils.js");
  const kisi = (mat, giyM) => {
    const g = new THREE.Group(), k = clone(I1.scene), B = {};
    k.traverse((x) => {
      if (x.isBone) B[x.name] = x;
      if (x.isMesh) {
        x.material = mat;
        x.castShadow = x.receiveShadow = true;
        x.frustumCulled = false;
      }
    });
    g.add(k);
    g.updateMatrixWorld(true);
    const mx = new THREE.AnimationMixer(k), hr = {};
    for (const a of [...I1.animations, ...I2.animations]) hr[a.name] ||= a;
    const poz = (L) => {
      mx.stopAllAction();
      for (const [ad, t, w] of L) {
        const a = mx.clipAction(hr[ad]);
        a.play();
        a.weight = w;
        a.time = t;
      }
      mx.update(0);
    };
    return { g, k, B, poz, hr, wp: (b) => B[b].getWorldPosition(new V3()) };
  };
  const tak = (K, b, m) => {
    m.updateMatrixWorld(true);
    m.castShadow = m.receiveShadow = true;
    const q = new THREE.Matrix4().copy(K.B[b].matrixWorld).invert().multiply(m.matrixWorld);
    q.decompose(m.position, m.quaternion, m.scale);
    m.frustumCulled = false;
    K.B[b].add(m);
    return m;
  };
  const boru = (K, a, b, r0, r1, mat, u0 = 0.05, u1 = 0.95, k = a) => {
    const p = K.wp(a), q = K.wp(b), d = q.clone().sub(p), L = d.length() * (u1 - u0), m = new THREE.Mesh(new THREE.CylinderGeometry(r1, r0, L, 18, 3), mat);
    m.position.copy(p).addScaledVector(d, (u0 + u1) / 2);
    m.quaternion.setFromUnitVectors(new V3(0, 1, 0), d.normalize());
    return tak(K, k, m);
  };
  const HK = kisi(deri), kilM = new THREE.MeshStandardMaterial({ color: "#aab6c6", roughness: 0.22, metalness: 1, emissive: C(0.1, 0.52, 1.5), emissiveIntensity: 0 });
  const DAL = (s) => {
    const L = [], tup = (P, r) => {
      const e = new THREE.CatmullRomCurve3(P.map(([x, y, z]) => new V3(s * x, y, z))), n = 18, g = new THREE.TubeGeometry(e, n, r, 9), q = g.attributes.position;
      for (let i = 0; i < q.count; i++) {
        const u = Math.floor(i / 10) / n, c = e.getPointAt(Math.min(1, u)), k = (1 - u * 0.9) * (1 + 0.22 * (fb(q.getX(i) * 31 + r * 90, q.getY(i) * 27 + q.getZ(i) * 19) - 0.5));
        q.setXYZ(i, c.x + (q.getX(i) - c.x) * k, c.y + (q.getY(i) - c.y) * k, c.z + (q.getZ(i) - c.z) * k);
      }
      g.computeVertexNormals();
      L.push(g);
    };
    tup([[0.02, 0, 0], [0.15, 0.1, -0.05], [0.33, 0.24, -0.1], [0.47, 0.5, -0.07], [0.47, 0.8, 0.05], [0.37, 1.02, 0.15]], 0.036);
    tup([[0.15, 0.1, -0.05], [0.2, 0.2, 0.1], [0.19, 0.36, 0.22]], 0.024);
    tup([[0.32, 0.23, -0.1], [0.3, 0.42, -0.06], [0.24, 0.62, 0.02]], 0.024);
    tup([[0.44, 0.42, -0.09], [0.62, 0.56, -0.12], [0.72, 0.78, -0.06]], 0.023);
    tup([[0.48, 0.62, -0.04], [0.36, 0.76, -0.02], [0.29, 0.92, 0.04]], 0.018);
    tup([[0.47, 0.8, 0.05], [0.6, 0.92, 0.06], [0.66, 1.08, 0.12]], 0.017);
    return mergeGeometries(L);
  };
  const zirh = (K, celik2, bronz2, deri2, kurk2, bnM, gozM) => {
    K.boyn = [];
    const top = (r, sx, sy, sz, m, y0 = 0, a = Math.PI / 2) => {
      const x = new THREE.Mesh(new THREE.SphereGeometry(r, 28, 16, 0, 7, y0, a), m);
      x.scale.set(sx, sy, sz);
      return x;
    };
    window.KEM = Object.fromEntries(Object.keys(K.B).map((b) => [b, K.wp(b).toArray().map((x) => +x.toFixed(3))]));
    for (const y of ["l", "r"]) {
      const p = K.wp("upperarm_" + y), s = Math.sign(p.x);
      for (let i = 0; i < 3; i++) {
        const o = top(0.128 - i * 0.01, 1.08, 0.74, 1.1, i ? celik2 : bronz2);
        o.scale.multiplyScalar(i ? 1 : 1.03);
        o.position.set(p.x + s * (0.012 + i * 0.034), p.y + 0.028 - i * 0.046, p.z);
        o.rotation.z = -s * (0.35 + i * 0.22);
        tak(K, "upperarm_" + y, o);
      }
      const d = new THREE.Mesh(new THREE.ConeGeometry(0.022, 0.12, 10), celik2);
      d.position.set(p.x + s * 0.07, p.y + 0.155, p.z);
      d.rotation.z = -s * 0.4;
      tak(K, "upperarm_" + y, d);
      boru(K, "lowerarm_" + y, "hand_" + y, 0.068, 0.052, celik2, 0.12, 0.92);
      boru(K, "lowerarm_" + y, "hand_" + y, 0.072, 0.072, bronz2, 0.08, 0.17);
      boru(K, "calf_" + y, "foot_" + y, 0.088, 0.066, celik2, 0.06, 0.95);
      boru(K, "thigh_" + y, "calf_" + y, 0.112, 0.088, deri2, 0.15, 0.95);
      const z = top(0.082, 1, 1.05, 1.05, bronz2, 0, Math.PI), q = K.wp("calf_" + y);
      z.position.set(q.x, q.y, q.z + 0.025);
      tak(K, "calf_" + y, z);
    }
    const g3 = K.wp("spine_03"), g1 = K.wp("spine_01"), pv = K.wp("pelvis"), bs = K.wp("Head");
    const gog = new THREE.Mesh(new THREE.SphereGeometry(0.2, 32, 24), celik2);
    gog.scale.set(1, 1.12, 0.78);
    gog.position.set(0, g3.y + 0.05, g3.z + 0.015);
    tak(K, "spine_03", gog);
    const kr = new THREE.Mesh(new THREE.CylinderGeometry(0.165, 0.175, 0.2, 28), deri2);
    kr.scale.z = 0.82;
    kr.position.set(0, g1.y + 0.07, g1.z);
    tak(K, "spine_01", kr);
    const ke = new THREE.Mesh(new THREE.TorusGeometry(0.172, 0.026, 10, 36), bronz2);
    ke.rotation.x = Math.PI / 2;
    ke.scale.set(1, 0.84, 1.3);
    ke.position.set(0, pv.y + 0.07, pv.z);
    tak(K, "pelvis", ke);
    for (let i = 0; i < 7; i++) {
      const a = i / 7 * Math.PI * 2 + 0.45, e = new THREE.Mesh(new THREE.BoxGeometry(0.135, 0.27, 0.02, 3, 4, 1), i % 2 ? celik2 : deri2);
      e.position.set(Math.sin(a) * 0.185, pv.y - 0.07, pv.z + Math.cos(a) * 0.155);
      e.rotation.set(-0.16, a, 0, "YXZ");
      tak(K, "pelvis", e);
    }
    for (let i = 0; i < 26; i++) {
      const a = i / 26 * Math.PI * 2, t = new THREE.Mesh(new THREE.ConeGeometry(0.045, 0.17, 6), kurk2);
      t.position.set(Math.sin(a) * 0.185, g3.y + 0.185 + 0.02 * Math.sin(i * 7), g3.z - 0.015 + Math.cos(a) * 0.135);
      t.rotation.set(1.9, a, 0.2 * Math.sin(i * 3), "YXZ");
      tak(K, "spine_03", t);
    }
    const mg = top(0.128, 0.95, 1.16, 1.12, celik2, 0, 2.05);
    mg.position.set(0, bs.y + 0.085, bs.z + 0.012);
    tak(K, "Head", mg);
    const vi = new THREE.Mesh(new THREE.BoxGeometry(0.028, 0.22, 0.03), bronz2);
    vi.position.set(0, bs.y + 0.1, bs.z + 0.146);
    tak(K, "Head", vi);
    for (const s of [-1, 1]) {
      const go = new THREE.Mesh(new THREE.BoxGeometry(0.052, 0.012, 0.012), gozM);
      go.position.set(s * 0.042, bs.y + 0.082, bs.z + 0.143);
      go.rotation.y = s * 0.3;
      tak(K, "Head", go);
      const eg = new THREE.CatmullRomCurve3([[0.1, 0.12, 0], [0.19, 0.15, -0.01], [0.25, 0.24, 0.01], [0.235, 0.36, 0.05]].map(([x, y, z]) => new V3(s * x, bs.y + y, bs.z + z))), bn = new THREE.TubeGeometry(eg, 24, 0.034, 10), p = bn.attributes.position;
      for (let i = 0; i < p.count; i++) {
        const u = Math.floor(i / 11) / 24, c = eg.getPointAt(u), k = 1 - u * 0.93;
        p.setXYZ(i, c.x + (p.getX(i) - c.x) * k, c.y + (p.getY(i) - c.y) * k, c.z + (p.getZ(i) - c.z) * k);
      }
      bn.computeVertexNormals();
      K.boyn.push(tak(K, "Head", new THREE.Mesh(bn, bnM)));
      const dl = new THREE.Mesh(DAL(s), bnM);
      dl.position.set(s * 0.075, bs.y + 0.15, bs.z + 0.01);
      (K.dal ||= []).push(tak(K, "Head", dl));
      dl.userData.s = dl.scale.clone();
    }
    S.add(K.g);
  };
  zirh(HK, celik, bronz, deri, kurk, new THREE.MeshStandardMaterial({ color: "#8b7f6b", roughness: 0.55 }), new THREE.MeshBasicMaterial({ color: C(0.5, 1.6, 3.6) }));
  const eskiB = { mg: HK.B.Head.children.filter((x) => x.isMesh), zr: ["spine_03", "upperarm_l", "upperarm_r", "lowerarm_l", "lowerarm_r"].flatMap((b) => HK.B[b].children.filter((x) => x.isMesh)) }, PAR = [], kilX = new THREE.MeshStandardMaterial({ color: "#b9b4ab", roughness: 0.62 }), celX = new THREE.MeshStandardMaterial({ color: "#8b919b", roughness: 0.34, metalness: 0.7 }), kilF = Object.assign(kilX.clone(), { flatShading: true }), celF = Object.assign(celX.clone(), { flatShading: true }), telM = new THREE.MeshBasicMaterial({ color: C(1.6, 0.55, 0.08), wireframe: true, transparent: true, opacity: 0.55 });
  {
    const YER_ = [["migfer", "Head", "mg"], ["boynuz", "Head", "mg"], ["kurk", "spine_03", "zr"], ["gogus", "spine_03", "zr"], ["omuz_l", "upperarm_l", "zr"], ["omuz_r", "upperarm_r", "zr"], ["upperarm_l__", "upperarm_l", "zr"], ["upperarm_r__", "upperarm_r", "zr"], ["kol_l", "lowerarm_l", "zr"], ["kol_r", "lowerarm_r", "zr"], ["lowerarm_l__", "lowerarm_l", "zr"], ["lowerarm_r__", "lowerarm_r", "zr"]];
    const F = ["5_kahraman"], GG = await Promise.all(F.map((f) => GL.loadAsync("./model/" + f + ".glb")));
    GG.forEach((g, i) => {
      i = 4;
      const L = [];
      g.scene.updateMatrixWorld(true);
      g.scene.traverse((x) => x.isMesh && L.push(x));
      for (const x of L) {
        let ad = x.name, p = x.parent;
        while (p && !YER_.some((y2) => ad.includes(y2[0]))) {
          ad = p.name;
          p = p.parent;
        }
        const y = YER_.find((y2) => ad.includes(y2[0]));
        if (!y) {
          console.error("parça yeri yok " + x.name);
          continue;
        }
        const m = new THREE.Mesh(x.geometry, x.material);
        x.matrixWorld.decompose(m.position, m.quaternion, m.scale);
        if (y[0] === "kurk") m.material = new THREE.MeshStandardMaterial({ color: "#2a221d", roughness: 0.95, side: THREE.DoubleSide });
        else if (i < 1) m.material = y[2] === "mg" ? kilF : celF;
        else if (i < 4) m.material = y[2] === "mg" ? kilX : celX;
        else {
          for (const k of ["map", "normalMap", "roughnessMap", "metalnessMap"]) if (m.material[k]) m.material[k].anisotropy = an;
          m.material.envMapIntensity = 1.5;
          m.material.normalScale?.set(1.35, 1.35);
        }
        tak(HK, y[1], m);
        const w = new THREE.Mesh(x.geometry, telM);
        m.add(w);
        w.frustumCulled = false;
        PAR.push({ p0: m.position.clone(), q0: m.quaternion.clone(), m, w, tip: y[2], as: i + 1, kurk: y[0] === "kurk" });
      }
    });
  }
  const gozX = [-1, 1].map((s) => {
    const g = new THREE.Mesh(new THREE.SphereGeometry(0.0105, 14, 10), new THREE.MeshBasicMaterial({ color: C(0.6, 2.2, 5) })), p = HK.wp("Head");
    g.position.set(p.x + s * 0.066, p.y + 0.094, p.z + 0.118);
    return tak(HK, "Head", g);
  });
  const izg = new THREE.Mesh(new THREE.PlaneGeometry(60, 60).rotateX(-Math.PI / 2), new THREE.ShaderMaterial({ transparent: true, depthWrite: false, vertexShader: "varying vec3 p; void main(){ vec4 w=modelMatrix*vec4(position,1.); p=w.xyz; gl_Position=projectionMatrix*viewMatrix*w; }", fragmentShader: "varying vec3 p; float cz(vec2 q,float w){ vec2 f=abs(fract(q-.5)-.5)/fwidth(q); return 1.-min(min(f.x,f.y)/w,1.); } void main(){ vec2 q=p.xz-vec2(0.,-44.); float r=length(q), a=max(cz(q*4.,1.)*.22,cz(q,1.4)*.5); vec3 c=vec3(.20); vec2 e=abs(q)/fwidth(q); if(e.y<1.6){ c=vec3(.75,.06,.10); a=.9; } if(e.x<1.6){ c=vec3(.18,.55,.06); a=.9; } gl_FragColor=vec4(c,a*exp(-r*.28)); }" }));
  izg.visible = false;
  S.add(izg);
  const kenL = new THREE.DirectionalLight("#ff5a3c", 0);
  S.add(kenL, kenL.target);
  const yontu = (d) => {
    const mg = d.mg || 0, zr = d.zr || 0;
    if (mg) for (const x of [...eskiB.mg, ...HK.boyn, ...HK.dal]) x.visible = false;
    else for (const x of eskiB.mg) if (!HK.boyn.includes(x) && !HK.dal.includes(x)) x.visible = true;
    for (const x of eskiB.zr) x.visible = !zr;
    for (const p2 of PAR) {
      const s = p2.tip === "mg" ? mg : zr;
      p2.m.visible = p2.kurk ? zr >= 4 : s === p2.as;
      p2.w.visible = !!d.tel && !p2.kurk && (d.telP ? d.telP === p2.tip : true);
      if (p2.tip === "mg") {
        const Q = new THREE.Quaternion().setFromEuler(new THREE.Euler(0.1 * (d.egik || 0), 0.55 * (d.egik || 0), 0.38 * (d.egik || 0)));
        p2.m.position.copy(p2.p0).applyQuaternion(Q);
        p2.m.quaternion.copy(Q).multiply(p2.q0);
      }
    }
    telM.opacity = 0.5 * (d.tel || 0);
    for (const g of gozX) {
      g.visible = mg >= 1 && !!d.goz;
      g.material.color.setRGB(...d.pal > 0.5 ? [5, 0.1, 0.08] : [0.6, 2.2, 5]);
    }
    izg.visible = !!d.at;
    izg.position.z = -44;
    kilic.visible = !d.at;
    S.environmentIntensity = 0.6;
    kenL.intensity = d.at ? d.ken ?? 2.6 : d.ken || 0;
    const p = HK.g.position;
    kenL.position.set(p.x - 3, p.y + 2.6, p.z + 4);
    kenL.target.position.set(p.x, p.y + 1.4, p.z);
    kenL.target.updateMatrixWorld();
    kenL.color.set(d.oyn ? "#ff4a30" : "#cfe0ff");
    if (d.at) {
      izg.position.y = p.y + 0.01;
      S.background.setRGB(...d.oyn ? [6e-3, 7e-3, 0.01] : [0.042, 0.044, 0.048]);
      ay.position.set(p.x + 3.4 + (d.isx || 0), p.y + 4.4, p.z - 4.4);
      ay.target.position.set(p.x, p.y + 1.3, p.z);
      ay.target.updateMatrixWorld();
      ay.color.set(d.oyn ? "#ffd9b0" : "#ffffff");
      ay.intensity = d.oyn ? 3.4 : 2.4;
      hemi.color.set("#aab4c8");
      hemi.groundColor.set("#4a4440");
      hemi.intensity = d.oyn ? 0.25 : 0.8;
      for (const l of LA) l.intensity = 0;
      kL.intensity *= 0.04;
      kilM.emissiveIntensity *= 0.12;
      dL.position.set(p.x - 1.8, p.y + 1.6, p.z - 2.4);
      dL.intensity = d.oyn ? 1.6 : 7;
      S.environmentIntensity = d.oyn ? 0.6 : 1.5;
    }
  };
  const kilic = new THREE.Group();
  {
    const s = new THREE.Shape();
    s.moveTo(-0.052, 0);
    s.lineTo(-0.046, 1.02);
    s.lineTo(0, 1.2);
    s.lineTo(0.046, 1.02);
    s.lineTo(0.052, 0);
    const n = new THREE.ExtrudeGeometry(s, { depth: 8e-3, bevelSize: 0.018, bevelThickness: 0.012, bevelSegments: 2 }).translate(0, 0.1, -4e-3), c = document.createElement("canvas");
    c.width = 128;
    c.height = 1024;
    const x = c.getContext("2d"), q = mulberry(9);
    x.fillStyle = "#000";
    x.fillRect(0, 0, 128, 1024);
    x.strokeStyle = "#fff";
    x.lineWidth = 9;
    x.lineCap = "round";
    for (let i = 0; i < 9; i++) {
      const y = 70 + i * 100;
      x.beginPath();
      x.moveTo(64, y - 34);
      x.lineTo(64, y + 34);
      for (let j = 0; j < 3; j++) {
        const k = q() < 0.5 ? -1 : 1, a = (q() - 0.5) * 56;
        x.moveTo(64, y + a);
        x.lineTo(64 + k * 26, y + a + (q() - 0.5) * 40);
      }
      x.stroke();
    }
    const t = new THREE.CanvasTexture(c);
    const uv = n.attributes.uv, p = n.attributes.position;
    for (let i = 0; i < uv.count; i++) uv.setXY(i, (p.getX(i) + 0.07) / 0.14, (p.getY(i) - 0.08) / 1.24);
    kilM.emissiveMap = t;
    kilic.add(new THREE.Mesh(n, kilM), new THREE.Mesh(new THREE.BoxGeometry(0.34, 0.05, 0.06).translate(0, 0.085, 0), bronz), new THREE.Mesh(new THREE.CylinderGeometry(0.018, 0.02, 0.26, 12).translate(0, -0.05, 0), deri), new THREE.Mesh(new THREE.OctahedronGeometry(0.04, 1).translate(0, -0.2, 0), bronz));
    kilic.traverse((o) => {
      o.castShadow = true;
      o.frustumCulled = false;
    });
  }
  const elP = HK.wp("hand_r"), elO = HK.wp("middle_01_r");
  kilic.position.copy(elP).lerp(elO, 0.85);
  {
    const d = elO.clone().sub(elP).normalize(), yan = new V3(0, 0, 1);
    kilic.quaternion.setFromUnitVectors(new V3(0, 1, 0), yan.addScaledVector(d, 0.12).normalize());
  }
  kilic.updateMatrixWorld(true);
  {
    const q = new THREE.Matrix4().copy(HK.B.hand_r.matrixWorld).invert().multiply(kilic.matrixWorld);
    q.decompose(kilic.position, kilic.quaternion, kilic.scale);
    HK.B.hand_r.add(kilic);
    kilic.userData.s = kilic.scale.clone();
  }
  const devM = karli(new THREE.MeshStandardMaterial({ color: "#6d6a68", roughness: 0.95, side: THREE.DoubleSide }), { uc: ".34", kar: 0.9 }), DEV = kisi(devM), devG = new THREE.Group();
  zirh(DEV, devM, devM, devM, devM, devM, new THREE.MeshBasicMaterial({ color: C(4.5, 0.12, 0.08) }));
  for (const b of DEV.boyn) b.visible = false;
  S.remove(DEV.g);
  devG.add(DEV.g);
  S.add(devG);
  {
    const L = [new THREE.BoxGeometry(0.13, 1.9, 0.035, 6, 40, 2).translate(0, 0.95, 0), new THREE.BoxGeometry(0.62, 0.075, 0.09, 16, 3, 3).translate(0, 1.92, 0), new THREE.CylinderGeometry(0.028, 0.032, 0.42, 14, 8).translate(0, 2.14, 0), new THREE.SphereGeometry(0.06, 14, 10).translate(0, 2.38, 0)].map((x) => x.toNonIndexed()), g = mergeGeometries(L), q = g.attributes.position;
    for (let i = 0; i < q.count; i++) {
      const x = q.getX(i), y = q.getY(i), z = q.getZ(i);
      q.setXYZ(i, x + 0.05 * (fb(y * 9 + z * 40, x * 30) - 0.5) * (Math.abs(x) > 0.04 ? 1 : 0.2), y, z);
    }
    g.computeVertexNormals();
    const m = new THREE.Mesh(g, devM);
    m.position.set(0, -0.75, 0.56);
    DEV.kl = m;
    devG.add(m);
  }
  const gunes = new THREE.Mesh(new THREE.CircleGeometry(15, 96), new THREE.MeshBasicMaterial({ color: C(1.05, 0.012, 0.016), fog: false }));
  gunes.position.set(0, 15, -132);
  S.add(gunes);
  const uzak = new THREE.Mesh(new THREE.PlaneGeometry(420, 260, 60, 60).rotateX(-Math.PI / 2).translate(0, -0.45, -150), new THREE.MeshStandardMaterial({ color: "#c4ccd6", roughness: 1 }));
  {
    const q = uzak.geometry.attributes.position;
    for (let i = 0; i < q.count; i++) {
      const x = q.getX(i), z = q.getZ(i), u = ss(clamp((-z - 62) / 14));
      q.setY(i, -0.45 + u * (5.5 * fb(x * 0.045 + 3, z * 0.05) - 1.2) + 2.6 * Math.exp(-((x + 10.5) ** 2 / 190 + (z + 82) ** 2 / 60)));
    }
    uzak.geometry.computeVertexNormals();
  }
  S.add(uzak);
  const orman = new THREE.Group();
  {
    const L = [];
    for (let i = 0; i < 70; i++) {
      const x = lerp(-60, 60, h2(i, 41)), z = lerp(-66, -108, h2(i, 42));
      if (Math.hypot(x + 10.5, z + 84) < 11 || Math.abs(x + 10) < 9 && z > -84) continue;
      L.push({ p: [x, -0.8 + 3 * fb(x * 0.045 + 3, z * 0.05), z], s: lerp(7, 13, h2(i, 43)), r: [0, i * 1.7, 0] });
    }
    ["a", "b", "c"].forEach((h, k) => G.fir_sapling.traverse((x) => {
      if (x.isMesh && (x.name + (x.parent?.name || "")).includes("sapling_" + h)) {
        const m = karli(x.material.clone(), { kar: 0.7 });
        m.color.set("#5f7468");
        const y = cok(x.geometry, m, L.filter((_, i) => i % 3 === k), false);
        orman.add(y);
      }
    }));
    S.add(orman);
  }
  const cicG = (() => {
    const L = [], renk = (g, r, gg, b) => {
      const n = g.attributes.position.count, a = new Float32Array(n * 3);
      for (let i = 0; i < n; i++) a.set([r, gg, b], i * 3);
      g.setAttribute("color", new THREE.BufferAttribute(a, 3));
      return g;
    };
    L.push(renk(new THREE.CylinderGeometry(7e-3, 0.01, 0.72, 5, 3).translate(0, 0.36, 0).toNonIndexed(), 0.012, 0.01, 0.01));
    for (let k = 0; k < 7; k++) {
      const a = k / 7 * Math.PI * 2, g = new THREE.PlaneGeometry(0.1, 1, 2, 7), q = g.attributes.position;
      for (let i = 0; i < q.count; i++) {
        const v = q.getY(i) + 0.5, w = q.getX(i) * Math.sin(Math.PI * Math.min(1, v * 0.93 + 0.07)) ** 0.7, r = 0.02 + 0.27 * Math.sin(v * 2.1), y = 0.7 + 0.2 * Math.sin(v * 2.5) - 0.1 * v * v * v;
        q.setXYZ(i, w, y + Math.abs(w) * 0.3, r);
      }
      g.rotateY(a);
      g.computeVertexNormals();
      L.push(renk(g.toNonIndexed(), 0.62, 8e-3, 0.014));
    }
    for (let k = 0; k < 6; k++) {
      const a = (k + 0.5) / 6 * Math.PI * 2;
      L.push(renk(new THREE.CylinderGeometry(3e-3, 4e-3, 0.3, 3, 1).translate(0, 0.15, 0).rotateX(0.75).rotateY(a).translate(0, 0.72, 0).toNonIndexed(), 0.9, 0.02, 0.03));
    }
    for (const g of L) g.deleteAttribute("uv");
    return mergeGeometries(L);
  })();
  const cicM = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.7, side: THREE.DoubleSide, emissive: C(0.03, 1e-3, 1e-3) }), NC = 3400, cicI = new THREE.InstancedMesh(cicG, cicM, NC);
  cicI.frustumCulled = false;
  cicI.castShadow = cicI.receiveShadow = true;
  S.add(cicI);
  const HLK = [];
  {
    const q = mulberry(63);
    for (let i = 0; i < 1500; i++) {
      const r = 1.55 + 7.6 * Math.sqrt((i + 0.5) / 1500), a = i * 2.39996 + q() * 0.5, x = Math.sin(a) * r, z = -44 + Math.cos(a) * r;
      HLK.push([x, taban(x, z)[0] + 0.02, z, r, lerp(0.42, 0.85, q()), q(), q() * 6.28]);
    }
  }
  const dL = new THREE.PointLight("#cfdcff", 5, 7, 1.6);
  S.add(dL);
  const kL = new THREE.PointLight("#3f9dff", 0, 9, 1.6);
  S.add(kL);
  const PU = 22, PV = 26, pg = new THREE.PlaneGeometry(1, 1, PU, PV), pelM = new THREE.MeshStandardMaterial({ color: "#7a161e", roughness: 0.88, side: THREE.DoubleSide });
  pelM.onBeforeCompile = (s) => {
    s.uniforms.uKir = U.uIsl;
    s.fragmentShader = GUR + s.fragmentShader.replace("#include <map_fragment>", "float vv=1.-vUv.y; float yr=gn(vec2(vUv.x*17.,3.)); if(vv>.90+.10*yr) discard; diffuseColor.rgb*=.75+.5*gn(vUv*vec2(60.,14.)); diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.055,.038,.026),smoothstep(.55,.95,vv+.25*(yr-.5)));");
    s.fragmentShader = "varying vec2 vPu;\n" + s.fragmentShader.replaceAll("vUv", "vPu").replaceAll("vPuv", "vUv");
    s.vertexShader = "varying vec2 vPu;\n" + s.vertexShader.replace("#include <begin_vertex>", "#include <begin_vertex>\nvPu=uv;");
  };
  const pel = new THREE.Mesh(pg, pelM);
  pel.castShadow = pel.receiveShadow = true;
  pel.frustumCulled = false;
  S.add(pel);
  const YUR = "Walk_Loop", yd = HK.hr[YUR].duration, OL = { l: [], r: [] };
  for (let i = 0; i < 60; i++) {
    HK.poz([[YUR, i / 60 * yd, 1]]);
    HK.g.updateMatrixWorld(true);
    for (const y of ["l", "r"]) {
      const p = HK.wp("ball_" + y);
      OL[y].push([p.z, p.y]);
    }
  }
  const bas = {};
  let boy = 0;
  for (const y of ["l", "r"]) {
    const L = OL[y], mn = Math.min(...L.map((a) => a[1]));
    let en = 0;
    for (let i = 0; i < 60; i++) if (L[i][0] > L[en][0]) en = i;
    let v = 0, c = 0;
    for (let i = 0; i < 60; i++) {
      const a = L[i], b = L[(i + 1) % 60];
      if (a[1] < mn + 0.025 && b[1] < mn + 0.025 && b[0] < a[0]) {
        v += a[0] - b[0];
        c++;
      }
    }
    boy += v / Math.max(1, c) * 60 / 2;
    const j = L.findIndex((_, k) => L[(en + k) % 60][1] < mn + 0.03);
    const q = (en + Math.max(0, j)) % 60;
    bas[y] = { f: q / 60, on: L[q][0], x: HK.wp("ball_" + y).x };
  }
  window.OLCU = { boy, bas, yd };
  const ADIMLAR = [];
  for (let k = -2; k < 60; k++) for (const y of ["l", "r"]) {
    const s0 = (k + bas[y].f) * boy;
    ADIMLAR.push({ s: s0, y, p: s0 + bas[y].on });
  }
  ADIMLAR.sort((a, b) => a.s - b.s);
  const yon = (s) => {
    const a = yolX(s + 0.05) - yolX(s - 0.05), b = yolZ(s + 0.05) - yolZ(s - 0.05);
    return Math.atan2(a, b);
  };
  const adimYer = (a) => {
    const r = yon(a.p), sd = a.y === "l" ? 1 : -1;
    return [yolX(a.p) + Math.cos(r) * 0.1 * sd, yolZ(a.p) - Math.sin(r) * 0.1 * sd, r];
  };
  const VC = "Sword_Attack", vd = HK.hr[VC].duration;
  let vAn = 0;
  {
    let en = 9;
    for (let i = 0; i < 60; i++) {
      HK.poz([[VC, i / 60 * vd, 1]]);
      HK.g.updateMatrixWorld(true);
      const y = kilic.localToWorld(new V3(0, 1.2, 0)).y;
      if (y < en) {
        en = y;
        vAn = i / 60 * vd;
      }
    }
    OLCU.vur = [vd, vAn, en];
    OLCU.kl = Object.keys(HK.hr).filter((a) => /Sword|TreeCh|Kneel/.test(a)).map((a) => {
      let e = 9, f = 0;
      for (let i = 0; i < 60; i++) {
        HK.poz([[a, i / 60 * HK.hr[a].duration, 1]]);
        HK.g.updateMatrixWorld(true);
        const y = kilic.localToWorld(new V3(0, 1.2, 0)).y;
        if (y < e) {
          e = y;
          f = i / 60 * HK.hr[a].duration;
        }
      }
      return [a, +HK.hr[a].duration.toFixed(2), +f.toFixed(2), +e.toFixed(2)];
    });
  }
  const pasM = dovme(new THREE.MeshStandardMaterial({ color: "#5a4a40", roughness: 0.6, metalness: 0.8 }), 0.8), kemM = new THREE.MeshStandardMaterial({ color: "#8d8069", roughness: 0.7 });
  const SURU = Array.from({ length: ND }, (_, i) => {
    const ton = h2(i, 3), kul = dovme(new THREE.MeshStandardMaterial({ color: C(0.03 + ton * 0.02, 0.026 + ton * 0.012, 0.028), roughness: 0.9 }), 0.7), cul = new THREE.MeshStandardMaterial({ color: new THREE.Color().setHSL(0.02 + 0.06 * h2(i, 5), 0.22, 0.055 + 0.05 * h2(i, 6)), roughness: 1, side: THREE.DoubleSide }), K = (dovme(cul, 0.75), kisi(kul)), bs = K.wp("Head"), g3 = K.wp("spine_03"), pv = K.wp("pelvis");
    K.M = [kul, cul];
    const tip = i % 4;
    if (tip < 2) {
      const ka = new THREE.Mesh(new THREE.SphereGeometry(0.15, 20, 12, 0.55 + Math.PI / 2, Math.PI * 2 - 1.1, 0, 2.2), cul);
      {
        const p2 = ka.geometry.attributes.position;
        for (let j = 0; j < p2.count; j++) {
          const x = p2.getX(j), y = p2.getY(j), z = p2.getZ(j), k = 1 + 0.07 * Math.sin(Math.atan2(x, z) * 8 + y * 22 + i) * (y < 0.08 ? 1 : 0.3) + 0.1 * (fb(x * 14 + i, z * 14 + y * 9) - 0.5), u = Math.max(0, y - 0.03) / 0.12;
          p2.setXYZ(j, x * k * (1 - 0.28 * u), y + 0.055 * u * u, z * k - 0.05 * u);
        }
        ka.geometry.computeVertexNormals();
      }
      ka.scale.set(1, 1.2, 1.15);
      ka.position.set(0, bs.y + 0.09, bs.z);
      tak(K, "Head", ka);
    } else {
      const mg = new THREE.Mesh(new THREE.SphereGeometry(0.13, 20, 12, 0, 7, 0, 1.75), pasM);
      mg.scale.set(0.95, 1.16, 1.12);
      mg.position.set(0, bs.y + 0.09, bs.z + 0.01);
      tak(K, "Head", mg);
      for (const q of [-1, 1]) {
        const b = new THREE.Mesh(new THREE.ConeGeometry(0.026, tip === 2 ? 0.26 : 0.14, 9), kemM);
        b.position.set(q * 0.13, bs.y + (tip === 2 ? 0.24 : 0.2), bs.z);
        b.rotation.z = -q * (tip === 2 ? 0.45 : 1);
        tak(K, "Head", b);
      }
    }
    const cb = new THREE.Mesh(new THREE.CylinderGeometry(0.19, 0.3, 0.85, 24, 6, true), cul), p = cb.geometry.attributes.position;
    for (let j = 0; j < p.count; j++) if (p.getY(j) < -0.2) p.setY(j, p.getY(j) - 0.22 * h2(j % 25, i));
    cb.scale.z = 0.8;
    cb.position.set(0, pv.y - 0.22, pv.z);
    tak(K, "pelvis", cb);
    const om = new THREE.Mesh(new THREE.CylinderGeometry(0.12, 0.25, 0.62, 24, 5, true), cul);
    om.scale.z = 0.86;
    om.position.set(0, g3.y - 0.04, g3.z);
    tak(K, "spine_03", om);
    if (tip) for (const y of tip === 1 ? ["l"] : ["l", "r"]) {
      const u = K.wp("upperarm_" + y), o = new THREE.Mesh(new THREE.SphereGeometry(0.125, 18, 10, 0, 7, 0, 1.6), pasM);
      o.scale.set(1.05, 0.8, 1.1);
      o.position.set(u.x + Math.sign(u.x) * 0.02, u.y + 0.01, u.z);
      o.rotation.z = -Math.sign(u.x) * 0.45;
      tak(K, "upperarm_" + y, o);
    }
    for (const q of [-1, 1]) {
      const e = new THREE.Mesh(new THREE.SphereGeometry(0.017, 8, 6), new THREE.MeshBasicMaterial({ color: C(5, 0.7, 0.1) }));
      e.position.set(q * 0.04, bs.y + 0.09, bs.z + 0.135);
      tak(K, "Head", e);
    }
    K.g.scale.setScalar(0.94 + 0.16 * h2(i, 9));
    S.add(K.g);
    return K;
  });
  const ZY = "Zombie_Walk_Fwd_Loop", zd = SURU[0].hr[ZY].duration;
  let zboy = 0;
  {
    const K = SURU[0], T = [];
    for (let i = 0; i < 60; i++) {
      K.poz([[ZY, i / 60 * zd, 1]]);
      K.g.updateMatrixWorld(true);
      T.push(["l", "r"].map((y) => {
        const p = K.wp("ball_" + y);
        return [p.z, p.y];
      }));
    }
    let v = 0, c = 0;
    for (let i = 0; i < 60; i++) {
      const a = T[i], b = T[(i + 1) % 60], y = a[0][1] < a[1][1] ? 0 : 1;
      if (b[y][0] < a[y][0]) {
        v += a[y][0] - b[y][0];
        c++;
      }
    }
    zboy = v / Math.max(1, c) * 60 / K.g.scale.x;
    OLCU.z = [zd, zboy, c];
  }
  const ENG = [...ATES.map((p) => [p[0], p[2], 0.75]), ...Array.from({ length: 9 }, (_, i) => (i + 0.5) / 9 * Math.PI * 2).filter((a) => Math.cos(a) <= 0.72).map((a) => [Math.sin(a) * 6.1, -44 + Math.cos(a) * 6.1, 1]), [-5.2, -37.6, 2.3], [5.4, -38.4, 2.5], [-4.3, -34.8, 0.9], [4.4, -36, 0.9], [-7.4, -46.5, 1.6], [7.2, -42.2, 1.6], [10.5, -36.5, 1], [-8.6, -41, 1.2], [8.6, -48, 1.2], [-6.2, -52, 1.2], [-1.9, -51.2, 1.1], [1.9, -51.2, 1.1]];
  const CEM = [];
  {
    const q = mulberry(77);
    let k = 0;
    while (CEM.length < ND && k++ < 6e4) {
      const a = q() * Math.PI * 2, r = 2.5 + 5.6 * (k / 6e4) ** 0.5 + q() * 1.6, bos = [0, 0.6, 1.2].every((e) => {
        const x = Math.sin(a) * (r + e), z = -44 + Math.cos(a) * (r + e);
        return ENG.every((o) => Math.hypot(x - o[0], z - o[1]) > o[2]);
      });
      if (bos && CEM.every((c) => Math.hypot(Math.sin(a) * r - Math.sin(c.a) * c.r, Math.cos(a) * r - Math.cos(c.a) * c.r) > 0.98)) CEM.push({ a, r });
    }
    CEM.sort((x, y) => x.r - y.r);
    OLCU.cem = [CEM.length, CEM.at(-1).r];
  }
  const sapG = new THREE.CylinderGeometry(0.022, 0.028, 0.52, 10).translate(0, 0.06, 0), sapI = new THREE.InstancedMesh(sapG, new THREE.MeshStandardMaterial({ color: "#3a2a1c", roughness: 0.9 }), ND), alI = new THREE.InstancedMesh(new THREE.PlaneGeometry(0.36, 0.56).translate(0, 0.25, 0), new THREE.ShaderMaterial({ transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, side: THREE.DoubleSide, uniforms: { uT: U.uT, uP: { value: 1 } }, vertexShader: alevM.vertexShader.replace("position.y,0.,1.", "position.y,0.,1."), fragmentShader: alevM.fragmentShader }), ND), kozI = new THREE.InstancedMesh(new THREE.IcosahedronGeometry(0.045, 1), new THREE.MeshBasicMaterial({ color: C(4.2, 1.2, 0.2) }), ND);
  sapI.castShadow = true;
  for (const x of [sapI, alI, kozI]) {
    x.frustumCulled = false;
    S.add(x);
  }
  const LS = Array.from({ length: hepIsik ? ND : LN }, () => {
    const l = new THREE.PointLight("#ff7a2a", 0, 4.6, 1.6);
    S.add(l);
    return l;
  });
  const halG = new THREE.RingGeometry(0.93, 1, 72).rotateX(-Math.PI / 2), halI = new THREE.InstancedMesh(halG, new THREE.MeshBasicMaterial({ color: "#ffffff", transparent: true, opacity: 0.9, depthTest: false, depthWrite: false, blending: THREE.AdditiveBlending }), ND);
  halI.frustumCulled = false;
  halI.renderOrder = 8;
  S.add(halI);
  const NB = 220, BUZ = [];
  {
    const q = mulberry(31);
    for (let i = 0; i < NB; i++) {
      const r = 0.9 + 4.6 * Math.sqrt((i + 0.5) / NB), a = i * 2.39996 + q() * 0.4;
      BUZ.push({ r, a, b: lerp(0.55, 1.5, q()) * lerp(1.15, 0.55, i / NB), e: q(), y: lerp(0.1, 0.55, q()) });
    }
  }
  const buzG = (() => {
    const g = new THREE.CylinderGeometry(0, 0.13, 1, 6, 5).toNonIndexed(), p = g.attributes.position;
    g.deleteAttribute("uv");
    for (let i = 0; i < p.count; i++) {
      const y = p.getY(i) + 0.5, a = Math.round(Math.atan2(p.getX(i), p.getZ(i)) / 1.0472), k = 1 + 0.5 * (h2(a, Math.round(y * 5)) - 0.5);
      p.setXYZ(i, p.getX(i) * k + y * y * 0.05, y, p.getZ(i) * k);
    }
    g.computeVertexNormals();
    return g;
  })();
  const buzM = new THREE.MeshStandardMaterial({ color: "#9fd0ee", roughness: 0.12, metalness: 0, envMapIntensity: 2.2 });
  buzM.onBeforeCompile = (s) => {
    s.vertexShader = "varying float vY;\n" + s.vertexShader.replace("#include <begin_vertex>", "#include <begin_vertex>\nvY=position.y;");
    s.fragmentShader = "varying float vY;\n" + s.fragmentShader.replace("#include <emissivemap_fragment>", "{ float f=pow(1.-abs(dot(normalize(vNormal),normalize(vViewPosition))),2.); totalEmissiveRadiance+=mix(vec3(.02,.10,.22),vec3(.18,.55,1.05),f)*(.35+.9*vY*vY); }").replace("#include <color_fragment>", "diffuseColor.rgb*=mix(vec3(.25,.45,.7),vec3(1.),smoothstep(0.,.8,vY));");
  };
  const buzI = new THREE.InstancedMesh(buzG, buzM, NB);
  buzI.frustumCulled = false;
  buzI.castShadow = buzI.receiveShadow = true;
  S.add(buzI);
  const mO = new THREE.Object3D(), SIF = new THREE.Matrix4().makeScale(0, 0, 0), renkO = new THREE.Color();
  const parcM = (o) => new THREE.ShaderMaterial({ transparent: true, depthWrite: false, blending: o.ek ? THREE.AdditiveBlending : THREE.NormalBlending, uniforms: { uT: U.uT, uO: { value: new V3() }, uA: { value: 1 }, uPx: { value: H / 1920 }, uK: { value: 0 }, uC: { value: new V3(1, 1, 1) } }, vertexShader: o.v, fragmentShader: `varying float a; uniform float uA; uniform vec3 uC; void main(){ float r=length(gl_PointCoord-.5); gl_FragColor=vec4(${o.c}*uC,smoothstep(.5,${o.y || ".1"},r)*a*uA); }` });
  const nokta = (n, m) => {
    const g = new THREE.BufferGeometry(), a = new Float32Array(n * 3), q = mulberry(n);
    for (let i = 0; i < n * 3; i++) a[i] = q();
    g.setAttribute("position", new THREE.BufferAttribute(a, 3));
    const x = new THREE.Points(g, m);
    x.frustumCulled = false;
    x.renderOrder = 5;
    S.add(x);
    return x;
  };
  const karY = nokta(5200, parcM({ c: "vec3(.80,.88,1.)*.9", v: "uniform float uT,uPx; uniform vec3 uO; varying float a; void main(){ vec3 q=position; vec3 p=vec3(q.x*20.,mod(q.y*11.-uT*(.7+q.z*.7),11.),mod(q.z*17.31,1.)*28.); p.x+=sin(uT*.8+q.y*30.)*.4+uT*.35; p.x=mod(p.x,20.)-10.; p.z-=14.; p+=vec3(uO.x,0.,uO.z); vec4 v=viewMatrix*vec4(p,1.); gl_Position=projectionMatrix*v; float d=-v.z; gl_PointSize=(.022+.03*fract(q.x*91.))*projectionMatrix[1][1]*960.*uPx/d; a=.55; }" }));
  const koz = nokta(520, parcM({ ek: 1, c: "vec3(5.,1.6,.3)", v: `uniform float uT,uPx; varying float a; uniform vec3 uO; void main(){ vec3 q=position; float i=floor(q.x*10.), f=fract(q.y*7.+uT*(.22+.2*q.z)); vec3 b[10]; ${ATES.map((p, i) => `b[${i}]=vec3(${p.map((x) => x.toFixed(3)).join(",")});`).join(" ")} vec3 p=b[int(i)]+vec3((fract(q.x*77.)-.5)*.4+sin(uT*1.7+q.z*40.)*.35*f,1.4+f*2.9,(fract(q.z*55.)-.5)*.4+cos(uT*1.3+q.y*40.)*.3*f+f*.4); vec4 v=viewMatrix*vec4(p,1.); gl_Position=projectionMatrix*v; gl_PointSize=.028*projectionMatrix[1][1]*960.*uPx/-v.z; a=(1.-f)*smoothstep(0.,.08,f); }` }));
  const sac = nokta(5200, parcM({ y: ".0", c: "vec3(.66,.78,.98)", v: "uniform float uPx,uK; uniform vec3 uO; varying float a; void main(){ vec3 q=position; float an=q.x*6.2832, v0=3.2+6.*q.y, vy=1.6+5.4*fract(q.z*13.7), k=uK; float r=.5+v0*(1.-exp(-k*1.7))/1.7; float y=vy*k-4.9*k*k*.62+.05; vec3 p=uO+vec3(sin(an)*r,max(y,.02),cos(an)*r); vec4 v=viewMatrix*vec4(p,1.); gl_Position=projectionMatrix*v; gl_PointSize=(.035+.12*fract(q.z*91.)*(1.+k*1.6))*projectionMatrix[1][1]*960.*uPx/-v.z; a=k<=0.?0.:.42*smoothstep(1.9,.2,k)*step(.0,y+.02); }" }));
  const ay = new THREE.DirectionalLight("#8fb0ff", 1.55);
  ay.castShadow = true;
  ay.shadow.mapSize.set(4096, 4096);
  Object.assign(ay.shadow.camera, { left: -13, right: 13, top: 15, bottom: -15, near: 1, far: 60 });
  ay.shadow.bias = -4e-4;
  ay.shadow.normalBias = 0.03;
  ay.shadow.radius = 4;
  S.add(ay, ay.target);
  const hemi = new THREE.HemisphereLight("#5570a8", "#1d1713", 0.34);
  S.add(hemi);
  {
    const s = new THREE.Scene(), g = new THREE.Mesh(new THREE.SphereGeometry(10, 24, 16), new THREE.ShaderMaterial({ side: THREE.BackSide, vertexShader: "varying vec3 p; void main(){p=normalize(position);gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}", fragmentShader: "varying vec3 p; void main(){ vec3 c=mix(vec3(.05,.045,.05),vec3(.10,.15,.27),smoothstep(-.2,.9,p.y)); c+=vec3(1.6,2.1,3.2)*pow(max(dot(p,normalize(vec3(-.55,.62,-.56))),0.),60.); c+=vec3(.9,.35,.08)*exp(-pow((p.y-.05)*7.,2.))*pow(.5+.5*sin(atan(p.x,p.z)*3.),6.); gl_FragColor=vec4(c,1.); }" }));
    s.add(g);
    S.environment = new THREE.PMREMGenerator(R).fromScene(s, 0.02).texture;
    S.environmentIntensity = 0.6;
  }
  S.background = C(6e-3, 9e-3, 0.016);
  const o3 = new V3();
  function kur(d, t) {
    U.uT.value = t;
    U.uIz.value = d.iz;
    U.uIsl.value = d.isl;
    U.uSu.value = lerp(-0.4, 0, d.su);
    suM.uniforms.uHa.value = d.halka;
    suM.uniforms.uYa.value = d.yan;
    su.position.y = U.uSu.value;
    su.visible = d.su > 0.01;
    suM.uniforms.uPat.value.set(0, -38, d.pat ?? -1);
    const s = d.s, hx = yolX(s) + (d.dx || 0), hz = yolZ(s), [ty, tk] = taban(hx, hz), hy = ty + tk * lerp(0.18, 0.035, d.iz) - (1 - tk) * 0.03 * d.iz, ry = yon(s);
    HK.g.position.set(hx, hy, hz);
    HK.g.rotation.y = ry + (d.don || 0);
    const f = (s / boy % 1 + 1) % 1;
    HK.poz(d.poz ? d.poz[0] === "VUR" ? [[VC, d.poz[1] <= 1 ? d.poz[1] * vAn : Math.min(vAn + (d.poz[1] - 1) * 0.12, vd - 0.01), 1]] : d.poz.map(([a, b, c]) => {
      const u = HK.hr[a].duration;
      return [a, /Loop|Idle/.test(a) ? (b % u + u) % u : clamp(b, 0, u - 0.02), c];
    }) : d.v > 0.01 ? [[YUR, f * yd, 1]] : [["Idle_Loop", t % HK.hr.Idle_Loop.duration, 1]]);
    HK.g.updateMatrixWorld(true);
    let n = 0;
    const yaz = (x, z, r, g, b, tip, w) => {
      if (n >= NA) return;
      iA.setXYZW(n, x, z, r, 0);
      iB.setXYZW(n, g, b, tip, w);
      n++;
    };
    let hi = 0;
    HAL.forEach((h) => {
      h.z = -1;
    });
    for (const a of ADIMLAR) {
      if (a.s > s || a.p < (d.s0 ?? -9)) continue;
      const [x, z, r] = adimYer(a), yas = d.v > 0.01 ? (s - a.s) / d.v : 9, k = clamp(yas / 0.12), kap = d.yag ? 1 - 0.93 * ss(clamp((yas - 0.8) / d.yag)) : 1;
      yaz(x, z, r, k * kap, 0.22, 0, a.y === "l" ? 1 : -1);
      if (taban(x, z)[1] > 0.5) yaz(yolX(a.p - boy / 4), yolZ(a.p - boy / 4), yon(a.p - boy / 4), k * kap * 0.8, 0.62, 1, a.p);
      if (yas < 3.2 && taban(x, z)[0] < 0.05 && hi < 12) HAL[hi++].set(x, z, yas);
    }
    if (d.sok > 0) {
      yaz(0, -44, 0, 1, 7, 2, 0.6 + 6 * (1 - Math.exp(-d.sok * 2.1)));
      if (d.sok < 4) HAL[11].set(0, -44, d.sok * 1.3);
    }
    iG.instanceCount = n;
    iA.needsUpdate = iB.needsUpdate = true;
    const esk = R.getRenderTarget(), ec = R.getClearColor(new THREE.Color()), ea = R.getClearAlpha();
    R.setRenderTarget(rI);
    R.setClearColor(0, 0);
    R.clear();
    R.render(sI, kI);
    R.setRenderTarget(esk);
    R.setClearColor(ec, ea);
    const HK_SIL = d.sil || 0;
    const sl = HK.wp("upperarm_l"), sr = HK.wp("upperarm_r"), sp = HK.wp("spine_03"), geri = new V3(-Math.sin(ry), 0, -Math.cos(ry)), hz2 = clamp(d.v / 1.5) + (d.sav || 0), p = pg.attributes.position;
    for (let j = 0; j <= PV; j++) for (let i = 0; i <= PU; i++) {
      const u = i / PU, v = j / PV, w = (u - 0.5) * 2, ac = 1 + v * 0.42;
      o3.copy(sl).lerp(sr, 0.5 + (u - 0.5) * 0.92 * ac);
      o3.y = lerp((sl.y + sr.y) / 2, sp.y, 0.1) + 0.1 * (1 - Math.abs(w)) + 0.02 - v * (1.24 + 0.22 * HK_SIL) * (1 - 0.1 * hz2) - w * w * 0.03;
      const g = 0.165 + 0.05 * v + v * v * (0.16 + 0.34 * hz2 + 0.55 * HK_SIL) + (Math.sin(w * 7 + 1.2) * 0.035 + Math.sin(u * 9 - t * 4.6 + v * 5) * 0.045 * (0.35 + hz2)) * v - w * w * 0.1 * (1 - v * 0.6);
      o3.addScaledVector(geri, g);
      o3.x += Math.sin(t * 2.2 + v * 3) * 0.03 * v;
      const yr = taban(o3.x, o3.z)[0] + 0.06;
      if (o3.y < yr) o3.y = yr;
      p.setXYZ(j * (PU + 1) + i, o3.x, o3.y, o3.z);
    }
    p.needsUpdate = true;
    pg.computeVertexNormals();
    const par = d.parla;
    LA.forEach((l, i) => {
      l.intensity = 15 * (1 + 0.16 * Math.sin(t * 11 + i * 2.3) + 0.1 * Math.sin(t * 23.7 + i)) * Math.max(d.ates ?? 1, 0);
    });
    kilM.emissiveIntensity = 7 * par;
    const uc = kilic.localToWorld(new V3(0, 0.75, 0));
    kL.position.copy(uc);
    kL.intensity = 4.2 * par * (1 + 0.08 * Math.sin(t * 17)) + (d.sok > 0 ? (d.buz != null ? 34 : 110) * Math.exp(-d.sok * 3.2) : 0);
    if (d.sok > 0) kL.position.y += 0.8;
    dL.position.set(hx + 1.3, hy + 2.7, hz + 2.6);
    dL.intensity = lerp(15, 7, d.sol || 0);
    kL.distance = d.sok > 0 ? 18 : 9;
    U.uRun.value = d.run || 0;
    U.uRk.value = d.rk ?? 1.1;
    alevM.uniforms.uP.value = d.ates ?? 1;
    HK.sil = d.sil || 0;
    suruKur(d, t, hx, hz);
    kimlik(d, t);
    cicekKur(d, t);
    ay.position.set(hx - 11, 13.5, hz - 13);
    ay.target.position.set(hx, 0, hz - 1);
    ay.target.updateMatrixWorld();
    for (const x of [karY]) x.material.uniforms.uO.value.set(d.ox ?? hx, 0, d.oz ?? hz - 2);
    const sk = d.pat != null ? d.pat + 0.12 : d.sok || 0;
    sac.material.uniforms.uK.value = sk;
    sac.material.uniforms.uO.value.set(0, d.pat != null ? 0 : 0.4, d.pat != null ? -32.5 : -44);
    sac.visible = sk > 0 && sk < 2;
    sac.material.uniforms.uC.value.set(...d.cic ? [1.2, 0.02, 0.025] : [1, 1, 1]);
    sac.material.uniforms.uA.value = d.pat != null ? 0.5 : d.buz != null ? 0.45 : 1;
    sac.material.uniforms.uPx.value = H / 1920 * (d.pat != null ? 0.3 : 1);
    yontu(d);
    const M = d.mil ?? 48, mx = yolX(M), mz = yolZ(M), my = taban(mx, mz)[0];
    EJ.kur(d, t, H, mx, mz, my);
    ALG.kur(d, t, mx, mz, my);
    SIP.visible = !!d.sip;
    if (d.sip) {
      const [x, z] = d.sip;
      SIP.position.set(mx + x, taban(mx + x, mz + z)[0], mz + z);
    }
    {
      const u = d.ej && !d.at ? 1 : 0, sc = ay.shadow.camera, w = u ? 42 : 14;
      if (sc.right !== w) {
        Object.assign(sc, { left: -w, right: w, top: w, bottom: -w, near: 1, far: u ? 150 : 60 });
        sc.updateProjectionMatrix();
      }
      if (u) {
        ay.position.set(hx - 34, 42.5, hz - 37);
        ay.shadow.normalBias = 0.06;
      } else ay.shadow.normalBias = 0.03;
    }
    return d.kamM ? new V3(mx, my, mz) : HK.g.position;
  }
  function cicekKur(d, t) {
    let n = 0;
    const dik = (x, y, z, b, g, e, r) => {
      if (n >= NC || g <= 0) return;
      const u = clamp(g), h = b * (1 - Math.exp(-g * 5) * Math.cos(g * 9)), sl = 0.1 * Math.sin(t * 1.7 + x * 1.3 + z);
      mO.position.set(x, y, z);
      mO.rotation.set(0.12 * Math.sin(r * 3) + sl, r, 0.12 * Math.cos(r * 5) + sl * 0.5);
      mO.scale.set(b * ss(u), Math.max(1e-3, h), b * ss(u));
      mO.updateMatrix();
      cicI.setMatrixAt(n++, mO.matrix);
    };
    if (d.cic) {
      for (let j = 0; j < ADIMLAR.length; j++) {
        const a = ADIMLAR[j];
        if (a.s > d.s || Math.abs(a.p - d.s) > 17) continue;
        const [x, z] = adimYer(a), yas = Math.min(d.v > 0.01 ? (d.s - a.s) / d.v : 9, (d.cicT ?? 99) - Math.abs(d.s - a.p) * 0.07);
        for (let i = 0; i < 8; i++) {
          const e = h2(j, i), f = h2(i, j + 3), an2 = i * 0.785 + e, rr = 0.13 + 0.34 * f, X = x + Math.sin(an2) * rr, Z = z + Math.cos(an2) * rr, [y, k] = taban(X, Z);
          if (y < 0.02 && k < 0.4) continue;
          dik(X, y + k * 0.07, Z, lerp(0.34, 0.66, e), (yas - 0.22 - 0.5 * f) / 0.55, e, an2 + e * 5);
        }
      }
      if (d.sok > 0) for (const [x, y, z, r, b, e, a] of HLK) dik(x, y, z, b, (d.sok - (r - 0.7) / 9 - e * 0.16) / 0.5, e, a);
    }
    cicI.count = n;
    cicI.visible = n > 0;
    cicI.instanceMatrix.needsUpdate = true;
  }
  let gizli = [];
  const yalniz = (a) => {
    for (const [x, v] of gizli) x.visible = v;
    gizli = [];
    if (a) {
      for (const x of S.children) if (x !== HK.g && x !== pel && x !== izg && x !== EJ.G && !x.isLight) {
        gizli.push([x, x.visible]);
        x.visible = false;
      }
    }
  };
  const Bn = new THREE.Color(), kr_ = (a, b, u) => Bn.set(a).lerp(new THREE.Color(b), u), MAV = C(0.1, 0.52, 1.5), KIR = C(1.7, 0.03, 0.03);
  function kimlik(d, t) {
    const p = d.pal || 0, s = d.sil || 0, v = d.dev || 0;
    ay.color.copy(kr_("#8fb0ff", "#fff6e8", p));
    ay.intensity = lerp(1.55, 2.5, p);
    hemi.color.copy(kr_("#5570a8", "#f3eee6", p));
    hemi.groundColor.copy(kr_("#1d1713", "#8a8580", p));
    hemi.intensity = lerp(0.34, 1.05, p);
    S.background.setRGB(lerp(6e-3, 0.92, p), lerp(9e-3, 0.88, p), lerp(0.016, 0.81, p));
    kilM.emissive.copy(MAV).lerp(KIR, p);
    if (p > 0.5) kilM.emissiveIntensity = 2.4;
    pelM.color.set(p > 0.5 ? "#c4141f" : "#7a161e");
    kL.color.set(p > 0.5 ? "#ff5a48" : "#3f9dff");
    if (p > 0.5) kL.intensity *= 0.16;
    U.uRc.value.set(lerp(0.1, 1.5, p), lerp(0.55, 0.02, p), lerp(1.6, 0.02, p));
    for (const l of LA) {
      l.color.set(p > 0.5 ? "#ffe9d2" : "#ff7424");
      l.intensity *= 1 - 0.7 * p;
    }
    for (const l of LS) {
      l.color.set(p > 0.5 ? "#ffe9d2" : "#ff7a2a");
      l.intensity *= 1 - 0.7 * p;
    }
    for (const b of HK.boyn) b.visible = s < 0.02;
    for (const b of HK.dal) {
      b.visible = s >= 0.02;
      b.scale.copy(b.userData.s).multiplyScalar(lerp(0.35, 1, s));
    }
    kilic.scale.copy(kilic.userData.s).multiplyScalar(lerp(1, 1.6, s));
    devG.visible = v > 1e-3;
    gunes.visible = v > 1e-3;
    uzak.visible = orman.visible = true;
    if (devG.visible) {
      devG.scale.setScalar(10.5);
      devG.position.set(d.devX ?? -10.5, lerp(-19, 0.4, ss(v)), -84);
      devG.rotation.y = 0;
      gunes.position.set((d.devX ?? -10.5) * 1.62, lerp(-16, 15, ss(v)), -132);
    }
  }
  const devPoz = (P) => {
    DEV.poz(P[0]);
    devG.updateMatrixWorld(true);
    const q = new THREE.Quaternion(), w = new THREE.Quaternion();
    for (const [b, x, y, z] of P[1]) {
      const B = DEV.B[b];
      q.setFromEuler(new THREE.Euler(x, y || 0, z || 0));
      B.parent.getWorldQuaternion(w);
      B.quaternion.premultiply(w.clone().invert().multiply(q).multiply(w));
      B.updateMatrixWorld(true);
    }
  };
  devPoz([[["Fixing_Kneeling", 0.9, 1]], [["spine_01", -0.7], ["spine_02", -0.3], ["Head", 0.5], ["upperarm_l", -0.7], ["upperarm_r", -0.7]]]);
  function suruKur(d, t, hx, hz) {
    const r = d.sr, uz = [], q = r ? r.q ?? -9 : -9;
    alI.material.uniforms.uP.value = 1;
    SURU.forEach((K, i) => {
      const var_ = r && i < (r.n ?? ND);
      K.g.visible = !!var_;
      if (!var_) {
        for (const x2 of [sapI, alI, kozI, halI]) x2.setMatrixAt(i, SIF);
        return;
      }
      let x, z, ry, yol, ol = -1;
      const fz = h2(i, 21);
      if (r.tip === "takip") {
        const sira = Math.floor(i / 5), se = d.s - 2 - sira * 1.12 - 0.5 * fz, lat = (i % 5 - 2) * 0.98 + (sira % 2 ? 0.4 : -0.1) + (h2(i, 8) - 0.5) * 0.3, a = yon(se);
        x = yolX(se) + Math.cos(a) * lat;
        z = yolZ(se) - Math.sin(a) * lat;
        ry = a;
        yol = d.s;
      } else {
        const c = CEM[i], hiz = 0.55;
        yol = (r.ot ?? 0) * hiz;
        const gel = Math.max(0, -(q < 0 ? q : 0)) * hiz * (r.don ? 0 : 1), rr = c.r + Math.min(gel, 1.2);
        ol = q > 0 ? q - Math.max(0, rr - 0.8) / 8.5 : -1;
        const it = ol > 0 ? 0.9 * (1 - Math.exp(-ol * 4)) * (rr < 5.4 ? 1 : 0.35) : 0;
        x = Math.sin(c.a) * (rr + it);
        z = -44 + Math.cos(c.a) * (rr + it);
        ry = c.a + Math.PI;
        if (q > 0) yol = ((r.ot ?? 0) - q + Math.min(q, Math.max(0, rr - 0.8) / 8.5)) * hiz;
      }
      const [ty, tk] = taban(x, z), uzk = Math.hypot(x - hx, z - hz), yakin = uzk < (r.sinir ?? 4.2);
      K.g.position.set(x, ty + tk * 0.05, z);
      K.g.rotation.y = ry;
      let f = ((yol / (zboy * K.g.scale.x) + fz) % 1 + 1) % 1, ad = ZY, an2 = f * zd;
      if (ol > 0) {
        const dus = CEM[i].r < 5.4 || r.hep;
        ad = dus ? "Death01" : "Hit_Knockback";
        an2 = Math.min(K.hr[ad].duration - 0.02, ol * (dus ? 1.45 : 1));
      }
      if (r.kis && !yakin) an2 = Math.floor(an2 * 7.5) / 7.5;
      if (r.atla) {
        const y = r.yarat;
        if (y != null && i > y) {
          K.g.visible = false;
          for (const x2 of [sapI, alI, kozI, halI]) x2.setMatrixAt(i, SIF);
          return;
        }
      }
      K.poz([[ad, an2, 1]]);
      K.g.updateMatrixWorld(true);
      const rk = r.renk || 0;
      renkO.setRGB(...yakin ? [0.03, 0.42, 0.12] : [0.55, 0.2, 0.01]);
      for (const m of K.M) m.emissive.copy(renkO).multiplyScalar(rk);
      const e = K.B.hand_r.getWorldPosition(new V3()), son = ol > 0 && ad === "Death01" ? clamp(1 - ol / 0.7) : 1;
      mO.position.copy(e);
      mO.rotation.set(0.25 * Math.cos(ry) * 1, 0, -0.25 * Math.sin(ry) + 0.06 * Math.sin(i));
      if (son < 1) mO.rotation.x += (1 - son) * 1.5;
      mO.scale.setScalar(1);
      mO.updateMatrix();
      sapI.setMatrixAt(i, mO.matrix);
      const uc = new V3(0, 0.33, 0).applyMatrix4(mO.matrix);
      mO.position.copy(uc);
      mO.rotation.set(0, 0, 0);
      mO.scale.setScalar(Math.max(1e-3, son));
      mO.updateMatrix();
      alI.setMatrixAt(i, mO.matrix);
      kozI.setMatrixAt(i, mO.matrix);
      uz.push([uzk + i * 1e-4, uc, son, i, x, z, ty + tk * 0.18]);
    });
    uz.sort((a, b2) => a[0] - b2[0]);
    const esik = uz[LS.length]?.[0] ?? 99;
    LS.forEach((l, k) => {
      const u = uz[k];
      if (!u) {
        l.intensity = 0;
        l.position.set(0, -50, 0);
        return;
      }
      l.position.copy(u[1]);
      l.position.y += 0.15;
      l.intensity = (r.isik ?? 3.4) * u[2] * clamp((esik - u[0]) / 0.5) * (1 + 0.14 * Math.sin(t * 13 + u[3] * 2.1));
    });
    const hl = r?.hal || 0;
    halI.visible = hl > 0.01;
    if (hl > 0.01) uz.forEach((u, k) => {
      const sec = r.sec ?? 0, ac = k < LS.length ? 1 : 1 - sec, s = 1.25 * hl * Math.max(1e-3, ac);
      mO.position.set(u[4], u[6] + 0.12, u[5]);
      mO.rotation.set(0, 0, 0);
      mO.scale.set(s, 1, s);
      mO.updateMatrix();
      halI.setMatrixAt(u[3], mO.matrix);
      halI.setColorAt(u[3], renkO.setRGB(...k < LS.length && sec > 0.5 ? [0.1, 0.95, 0.3] : [1, 0.3, 0.05]));
    });
    if (halI.instanceColor) halI.instanceColor.needsUpdate = true;
    const b = d.buz;
    buzI.visible = b != null && b > 0 && !d.cic;
    if (buzI.visible) BUZ.forEach((p, i) => {
      const g = b - (p.r - 0.8) / 8.5 - p.e * 0.05, bat = clamp((b - (d.buzS ?? 1.7) - p.e * 0.5) / 0.6), h = p.b * (g <= 0 ? 0 : 1 - Math.exp(-g * 11) * Math.cos(g * 16)) * (1 - ss(bat)), x = Math.sin(p.a) * p.r, z = -44 + Math.cos(p.a) * p.r;
      mO.position.set(x, taban(x, z)[0] - 0.06, z);
      mO.rotation.set(p.y * 0.9, p.a, 0, "YXZ");
      const w = h > 1e-3 ? 0.75 + p.b * 0.5 : 0;
      mO.scale.set(w, Math.max(h, 1e-4), w);
      mO.updateMatrix();
      buzI.setMatrixAt(i, mO.matrix);
    });
    for (const x of [sapI, alI, kozI, halI, buzI]) x.instanceMatrix.needsUpdate = true;
  }
  const EJ = await ejderha(S, GL, an, GUR), ALG = algi(S, taban);
  const yns = new THREE.Matrix4().makeScale(1, -1, 1);
  function yansit(cam, hed, ol = 1) {
    const a = 0.042;
    U.uOl.value = ol;
    U.uKah.value.copy(HK.g.position).y += 1;
    U.uOrt.value.set(Math.round(hed.x / a) * a, Math.round(hed.z / a) * a);
    if (!su.visible) return;
    const y = U.uSu.value;
    kY.copy(cam);
    kY.position.set(cam.position.x, 2 * y - cam.position.y, cam.position.z);
    const f = cam.getWorldDirection(new V3()), h = cam.position.clone().add(f);
    kY.up.set(0, -1, 0);
    kY.lookAt(h.x, 2 * y - h.y, h.z);
    kY.up.set(0, 1, 0);
    kY.projectionMatrix.copy(cam.projectionMatrix);
    kY.updateMatrixWorld();
    suM.uniforms.mY.value.multiplyMatrices(kY.projectionMatrix, kY.matrixWorldInverse);
    zemin.visible = su.visible = karY.visible = false;
    const sv = sac.visible;
    sac.visible = false;
    const g = R.shadowMap.autoUpdate;
    R.setRenderTarget(rY);
    R.clear();
    R.render(S, kY);
    R.setRenderTarget(null);
    zemin.visible = su.visible = karY.visible = true;
    sac.visible = sv;
  }
  return { EJ, S, kur, yalniz, yansit, HK, boy, iz: rI.texture, ayna: rY.texture, SURU, suruKur, buzG, buzM, LS, ND, kL, buzI, sac, DEV, devG, gunes };
}
export {
  GUR,
  SUNAK,
  dunya,
  taban,
  yolX,
  yolZ
};
