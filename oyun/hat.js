import * as THREE from "three";
import { FullScreenQuad } from "three/addons/postprocessing/Pass.js";
import { UnrealBloomPass } from "three/addons/postprocessing/UnrealBloomPass.js";
import { dunya, GUR } from "./dunya.js";
const VS = "varying vec2 vUv; void main(){ vUv=uv; gl_Position=vec4(position.xy,0.,1.); }";
async function hat(R, W, H, o = {}) {
  const { aoK = 2 } = o;
  R.shadowMap.enabled = true;
  R.shadowMap.type = THREE.PCFSoftShadowMap;
  R.info.autoReset = true;
  const D = await dunya(R, W, H, o), px = H / 1920, hf = { type: THREE.HalfFloatType, minFilter: THREE.LinearFilter, magFilter: THREE.LinearFilter }, ana = new THREE.WebGLRenderTarget(W, H, { ...hf, samples: 4 });
  ana.depthTexture = new THREE.DepthTexture(W, H, THREE.UnsignedIntType);
  const ara = new THREE.WebGLRenderTarget(W, H, { ...hf, depthBuffer: false }), son = [0, 1].map(() => new THREE.WebGLRenderTarget(W, H, { depthBuffer: false })), fq = new FullScreenQuad(), gec = (m, t) => {
    fq.material = m;
    R.setRenderTarget(t);
    fq.render(R);
  }, FS = (u, f) => new THREE.ShaderMaterial({ depthTest: false, depthWrite: false, uniforms: u, vertexShader: VS, fragmentShader: "varying vec2 vUv;\n" + f });
  const rA = new THREE.WebGLRenderTarget(Math.round(W / aoK), Math.round(H / aoK), { ...hf, depthBuffer: false }), aoM = FS({ tD: { value: ana.depthTexture }, iP: { value: new THREE.Matrix4() }, P: { value: new THREE.Matrix4() } }, GUR + `uniform sampler2D tD; uniform mat4 iP,P; vec3 gz(vec2 u){ vec4 q=iP*vec4(vec3(u,texture2D(tD,u).r)*2.-1.,1.); return q.xyz/q.w; }
    void main(){ vec3 p=gz(vUv); vec3 n=normalize(cross(dFdx(p),dFdy(p))); float o=0., ran=gh(gl_FragCoord.xy)*6.2832; for(int i=0;i<16;i++){ float a=float(i)*2.4+ran, r=.42*sqrt((float(i)+.5)/16.); vec2 d=vec2(cos(a),sin(a))*r*vec2(P[0][0],P[1][1])*.5/-p.z; vec3 v=gz(vUv+d)-p; float l=length(v); o+=max(dot(v/max(l,1e-4),n)-.12,0.)*smoothstep(.75,.15,l); } gl_FragColor=vec4(o/16.); }`);
  const birM = FS({ tA: { value: rA.texture }, uA: { value: new THREE.Vector2(1 / rA.width, 1 / rA.height) }, tX: { value: ana.texture }, tD: { value: ana.depthTexture }, iP: { value: new THREE.Matrix4() }, iV: { value: new THREE.Matrix4() }, P: { value: new THREE.Matrix4() }, cp: { value: new THREE.Vector3() }, uT: { value: 0 }, ao: { value: 1 }, pus: { value: 0 }, pal: { value: 0 }, sis: { value: 1 }, kar: { value: 0 }, hp: { value: new THREE.Vector3() } }, GUR + `uniform sampler2D tX,tD,tA; uniform vec2 uA; uniform mat4 iP,iV,P; uniform vec3 cp; uniform float uT,ao,pus,pal,sis,kar; uniform vec3 hp;
    vec3 gz(vec2 u){ vec4 q=iP*vec4(vec3(u,texture2D(tD,u).r)*2.-1.,1.); return q.xyz/q.w; }
    void main(){ vec3 c=texture2D(tX,vUv).rgb, p=gz(vUv); float o=0.; for(int i=-1;i<2;i++) for(int j=-1;j<2;j++) o+=texture2D(tA,vUv+vec2(i,j)*uA).r/9.; o=clamp(1.-o*2.3*ao,0.,1.); float par=max(c.r,max(c.g,c.b)); c*=mix(o,1.,smoothstep(.8,2.,par));
      vec3 w=(iV*vec4(p,1.)).xyz; float d=length(p); float y=exp(-max(w.y,0.)*.55), g=d<90.?gf(w.xz*.23+vec2(uT*.09,uT*.05)):.45; float f=1.-exp(-(max(d-pus,0.)*.028+max(d-pus,0.)*.05*y*g*(1.-.8*pal))); f=1.-pow(1.-f,sis); if(d>95.&&par>.85&&c.r>8.*c.g) f*=.10; vec3 fc=mix(vec3(.020,.030,.052)*(1.+1.2*g),vec3(.92,.88,.81),pal); c=mix(c,fc,clamp(f,0.,.94)); float yer=y*smoothstep(.42,.75,g)*.10; c=mix(c,mix(vec3(.05,.07,.11),vec3(.92,.88,.81),pal),yer*step(d,300.)); if(kar>0.){ float ic=step(d,60.); vec3 k=mix(vec3(.86,.82,.76)*(1.-.35*smoothstep(0.,1.,length(vUv-vec2(.5,.52))*1.3)),vec3(.004),ic); c=mix(c,k,kar); } gl_FragColor=vec4(c,1.); }`);
  const bl = new UnrealBloomPass(new THREE.Vector2(W * 2 / aoK, H * 2 / aoK), 0.55, 0.75, 1.25);
  const sonM = FS({ tX: { value: ara.texture }, uT: { value: 0 }, poz: { value: 1 }, sic: { value: 0 }, sol: { value: 0 }, kat: { value: 0 }, pal: { value: 0 }, iz: { value: new THREE.Vector2(W, H) } }, GUR + `uniform sampler2D tX; uniform float uT,poz,sic,sol,kat,pal; uniform vec2 iz; vec3 aces(vec3 v){ v=mat3(.59719,.076,.0284,.35458,.90834,.13383,.04823,.01566,.83777)*v; vec3 a=v*(v+.0245786)-.000090537, b=v*(.983729*v+.432951)+.238081; return clamp(mat3(1.60475,-.10208,-.00327,-.53108,1.10813,-.07276,-.07367,-.00605,1.07602)*(a/b),0.,1.); }
    void main(){ vec2 q=vUv-.5; vec3 c; if(kat>4.){ vec2 b=iz/(kat*iz.x/1080.); c=texture2D(tX,(floor(vUv*b)+.5)/b).rgb*poz; } else if(kat>1.){ vec2 b=iz/kat, g=vUv*b-.5, f=fract(g), o=(floor(g)+.5)/b, e=1./b; c=mix(mix(texture2D(tX,o).rgb,texture2D(tX,o+vec2(e.x,0.)).rgb,f.x),mix(texture2D(tX,o+vec2(0.,e.y)).rgb,texture2D(tX,o+e).rgb,f.x),f.y)*poz; } else c=texture2D(tX,vUv).rgb*poz; float l=dot(c,vec3(.2126,.7152,.0722)); float mr=smoothstep(.60,.86,(c.r-max(c.g,c.b))/max(c.r,.002))*smoothstep(.004,.03,c.r); c=mix(vec3(l),c,mix(1.12,.42,sol)); c=aces(c*1.5); c=pow(c,vec3(1./2.2)); c=mix(c,c*c*(3.-2.*c),.35*(1.-sol)); if(pal>0.){ float L=dot(c,vec3(.2126,.7152,.0722)); L=mix(L,smoothstep(.06,.92,L),.75); vec3 kb=mix(vec3(.030,.028,.032),vec3(.955,.925,.865),L), kq=vec3(pow(max(c.r,0.),1.15)), kz=mix(vec3(.10,.004,.010),vec3(.80,.035,.055),smoothstep(.10,.62,kq.r)); kz=mix(kz,vec3(.96,.20,.18),smoothstep(.86,1.25,kq.r+c.g*.9)); c=mix(c,mix(kb,kz,mr),pal); } c*=1.-dot(q,q)*mix(.75,.30,pal); c+=(gh(gl_FragCoord.xy+fract(uT)*91.)-.5)*.018; gl_FragColor=vec4(c,1.); }`);
  const karM = FS({ a: { value: son[0].texture }, b: { value: son[1].texture }, tI: { value: null }, k: { value: 1 }, orta: { value: 0 }, ay: { value: 0 }, mini: { value: new THREE.Vector4() }, mer: { value: new THREE.Vector4() }, res: { value: new THREE.Vector2(W, H) } }, `uniform sampler2D a,b,tI; uniform float k,orta,ay; uniform vec4 mini,mer; uniform vec2 res;
    void main(){ vec2 A=vUv,B=vUv; if(orta>.5){ A.x+=.5-k*.5; B.x-=k*.5; } vec3 c=vUv.x<k?texture2D(a,A).rgb:texture2D(b,B).rgb;
      if(mini.z>0.){ vec2 q=(vUv-mini.xy)/vec2(mini.z,mini.z*res.x/res.y); if(q.x>-.012&&q.x<1.012&&q.y>-.012&&q.y<1.012){ if(q.x>0.&&q.x<1.&&q.y>0.&&q.y<1.){ if(ay>.5){ vec3 g=texture2D(tI,vec2(q.x,.5+(q.y-.5)*res.x/res.y)).rgb; g=g*2.2; c=pow(g/(1.+g*.6),vec3(.4545)); } else { vec2 w=mer.xy+vec2(q.x-.5,.5-q.y)*mer.z; vec4 i=texture2D(tI,vec2((w.x+7.)/14.,(6.-w.y)/56.)); c=vec3(.03,.035,.05)+vec3(.95,.97,1.)*i.r+vec3(1.,.45,.10)*i.g*.8; } } else c=vec3(1.,.70,.28); } } gl_FragColor=vec4(c,1.); }`);
  function durum(d, t, kam, cam, hedef) {
    const dt = d.tt ?? t, p = D.kur(d, dt), m = kam(cam, p, d);
    D.yansit(cam, { x: m.x, z: m.z - 3 * (d.ol ?? 1) }, d.ol);
    if (d.kar || d.at) D.yalniz(1);
    R.setRenderTarget(ana);
    R.setClearColor(0, 1);
    R.clear();
    R.render(D.S, cam);
    if (d.kar || d.at) D.yalniz(0);
    const u = birM.uniforms;
    u.iP.value.copy(cam.projectionMatrixInverse);
    u.iV.value.copy(cam.matrixWorld);
    u.P.value.copy(cam.projectionMatrix);
    u.uT.value = t;
    u.ao.value = 1 - 0.65 * d.sol;
    u.pus.value = d.pus ?? 24;
    u.pal.value = d.pal || 0;
    u.sis.value = d.at ? 0.02 : d.sis ?? 1;
    u.kar.value = d.kar || 0;
    u.hp.value.copy(p);
    aoM.uniforms.iP.value.copy(cam.projectionMatrixInverse);
    aoM.uniforms.P.value.copy(cam.projectionMatrix);
    gec(aoM, rA);
    gec(birM, ara);
    if (d.sol < 0.99) {
      bl.strength = (d.tas ?? 0.55) * (1 - d.sol);
      const ac = R.autoClear;
      R.autoClear = false;
      bl.render(R, null, ara);
      R.autoClear = ac;
    }
    sonM.uniforms.uT.value = t;
    sonM.uniforms.poz.value = d.pozl ?? 1;
    sonM.uniforms.sol.value = d.sol || 0;
    sonM.uniforms.kat.value = d.kat || 0;
    sonM.uniforms.pal.value = d.kar ? 1 : d.pal || 0;
    gec(sonM, hedef);
  }
  return { D, ciz(A, B, o2, t, kam, cam) {
    let tek = !B || o2.k >= 0.999 || o2.k <= 1e-3, X = B && o2.k <= 1e-3 ? B : A;
    durum(X, t, kam, cam, son[0]);
    if (!tek) {
      durum(B, t, kam, cam, son[1]);
    }
    karM.uniforms.k.value = tek ? 2 : o2.k;
    karM.uniforms.orta.value = tek ? 0 : 1;
    const m = X.mini;
    karM.uniforms.tI.value = D.ayna;
    karM.uniforms.ay.value = 1;
    karM.uniforms.mini.value.set(...m || [0, 0, 0, 0]);
    if (m) karM.uniforms.mer.value.set(D.HK.g.position.x, D.HK.g.position.z + 1.2, 5, 0);
    gec(karM, null);
    R.setRenderTarget(null);
  } };
}
export {
  hat
};
