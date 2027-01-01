import * as THREE from "three";
import { hat } from "./hat.js";
import { taban, yolX, yolZ } from "./dunya.js";
import { clamp, lerp, ss } from "./lib.js";
import { ses } from "./ses.js";
import { AYAR } from "./ayar.js";
const $ = (i) => document.getElementById(i), Q = new URLSearchParams(location.search);
const olcek = +(Q.get("olcek") || Math.min(1, Math.sqrt(13e5 / (innerWidth * innerHeight)))), W = Math.round(innerWidth * olcek), H = Math.round(innerHeight * olcek);
const R = new THREE.WebGLRenderer({ canvas: $("c"), powerPreference: "high-performance" });
R.setPixelRatio(1);
R.setSize(W, H, false);
R.toneMapping = THREE.NoToneMapping;
const cam = new THREE.PerspectiveCamera(46, W / H, 0.3, 170), hz = await hat(R, W, H);
const EJ = AYAR.ejder, SON_S = EJ ? 50 : 46.5, BAS_S = EJ ? 34 : 6, NOB = -15, DOVUS = -11;
const SURE_A = { A: 0.42, B: 0.5, C: 0.95 }, TUS = {};
let S = null, t = 0, k, d, ej, az = 0.35, el = 0.2, uz = EJ ? 8.5 : AYAR.sec === "seviye" ? 4.2 : 7, yavas = 0, don = 0, sars = 0, olum = 0, gizle = 0, fragman = 0, hud = 1, koniGor = AYAR.koni, sonAdim = 0, yakin = 0;
const acik = { ...AYAR.acik };
let kos = null, seviye = 5, tip = "tam", ikinci = 0, isikYakin = 1;
const IZ = [];
let hayalet = null;
const KILIC = [];
function bastan(yer = BAS_S) {
  k = { s: yer, v: 0, hal: "dur", an: 0, can: 5, dx: 0, vur: 0, sira: 0, buyu: null };
  ej = { can: 20, hal: "nobet", an: 0, z: NOB, sap: 0, ates: null, irkil: 0, sok: 0 };
  hayalet = IZ.length > 30 ? IZ.slice(-600) : hayalet;
  IZ.length = 0;
  yavas = don = 0;
}
bastan();
const mesaj = (m, sn = 1.6) => {
  $("mes").textContent = m;
  $("mes")._b = t + sn;
};
addEventListener("keydown", async (e) => {
  if (/Arrow|Space/.test(e.code)) e.preventDefault();
  if (!TUS[e.code]) bas(e.code);
  TUS[e.code] = 1;
  if (!S) {
    S = 1;
    S = await ses();
  }
});
addEventListener("keyup", (e) => {
  TUS[e.code] = 0;
});
addEventListener("blur", () => {
  for (const a in TUS) TUS[a] = 0;
});
document.querySelectorAll("#dok b").forEach((b) => {
  b.onpointerdown = async (e) => {
    e.stopPropagation();
    bas(b.dataset.k);
    TUS[b.dataset.k] = 1;
    if (b.dataset.k === "ShiftLeft") TUS.KeyW = 1;
    if (!S) {
      S = 1;
      S = await ses();
    }
  };
  b.onpointerup = b.onpointercancel = () => {
    TUS[b.dataset.k] = 0;
    if (b.dataset.k === "ShiftLeft") TUS.KeyW = 0;
  };
});
addEventListener("pointermove", (e) => {
  if (e.buttons || e.pointerType === "touch") {
    az -= e.movementX * 5e-3;
    el = clamp(el + e.movementY * 4e-3, 0.04, 1.2);
  }
});
addEventListener("wheel", (e) => {
  uz = clamp(uz * (1 + e.deltaY * 1e-3), 3, 26);
});
function bas(kod) {
  if (kod === "Space" && k.can > 0) saldir();
  if (kod === "KeyQ" && k.can > 0 && k.hal !== "kac") {
    k.hal = "kac";
    k.an = 0;
    if (ej.hal === "haber" && ej.an > 0.15 || ej.hal === "ates" && ej.an < 0.25) {
      yavas = 0.8;
      mesaj("Tam zamanında!");
    }
    S?.cal?.("savur", { g: 0.5, hiz: 0.8 });
  }
  if (kod === "KeyR") bastan();
  if (kod === "KeyH") {
    hud = 1 - hud;
    for (const i of ["can", "ej", "tus", "mes"]) $(i).style.visibility = hud ? "" : "hidden";
  }
  if (kod === "KeyP") gizle = 1 - gizle;
  if (kod === "KeyF" && AYAR.fragman) fragman = fragman ? 0 : t;
  if (kod === "KeyG" && AYAR.koni != null) koniGor = koniGor ? 0 : 1;
  if (kod === "KeyN" && AYAR.ikinci) {
    ikinci = 1 - ikinci;
    mesaj(ikinci ? "İkinci bölüm" : "Birinci bölüm");
  }
  const n = /^Digit([0-9])$/.exec(kod);
  if (n) AYAR.sec === "acik" ? degis(+n[1]) : AYAR.sec === "kos" ? kos = n[1] >= 1 && n[1] <= 5 ? n[1] - 1 : null : AYAR.sec === "seviye" ? seviye = clamp(+n[1] - 1, 0, 5) : AYAR.sec === "tip" ? tip = ["tam", "oyuncak", "ham", "tam"][+n[1]] || "tam" : AYAR.sec === "isik" && (isikYakin = +n[1] === 1 ? 0 : 1);
}
function degis(n) {
  const a = AYAR.liste[n - 1];
  if (a) acik[a] = acik[a] ? 0 : 1;
}
function saldir() {
  if (!EJ) {
    if (k.s > 44) {
      k.buyu = t;
      S?.kis?.(1.5);
      S?.cal?.("gok", { g: 0.9, vadi: true });
    } else mesaj("Taş çembere kadar yürü");
    return;
  }
  if (k.hal === "vur") {
    k.sonra = 1;
    return;
  }
  if (k.hal === "kac" || k.hal === "vuruldu") {
    k.sonra = 1;
    return;
  }
  k.hal = "vur";
  k.an = 0;
  k.sira = (k.sira + 1) % 3;
  k.deg = 0;
  S?.cal?.("savur", { g: 0.6, hiz: 1 + 0.1 * k.sira });
}
const uzak = () => Math.abs(ej.z + k.s - 48);
function kahraman(dt) {
  k.an += dt;
  if (k.hal === "vur") {
    const a = "ABC"[k.sira];
    k.v = 0;
    if (!k.deg && k.an > 0.12) {
      k.deg = 1;
      if (ej.can > 0 && uzak() < 9.8 && ej.hal !== "nobet") {
        const g2 = a === "C" ? 2 : 1;
        ej.can -= g2;
        ej.irkil = 1;
        ej.sok = t;
        don = a === "C" ? 0.1 : 0.05;
        sars = 0.5 * g2;
        S?.cal?.("metal", { g: 0.8, hiz: 0.8 + 0.2 * Math.random() });
        if (ej.can <= 0) {
          ej.hal = "oldu";
          ej.an = 0;
          mesaj("Ejderha yenildi · R: yeniden", 99);
          S?.cal?.("kukre", { g: 1, hiz: 0.24, vadi: true });
        }
      }
    }
    if (k.an > SURE_A[a]) {
      k.hal = "dur";
      if (k.sonra) {
        k.sonra = 0;
        saldir();
      }
    }
    return;
  }
  if (k.hal === "kac") {
    const u = clamp(k.an / 0.62);
    k.dx = -1.9 * Math.sin(Math.PI * u * 0.5) * (k.an < 0.8 ? 1 : 1 - ss(clamp((k.an - 0.8) / 0.3)));
    k.v = 0;
    if (k.an > 1.1) {
      k.hal = "dur";
      k.dx = 0;
      if (k.sonra) {
        k.sonra = 0;
        saldir();
      }
    }
    return;
  }
  if (k.hal === "vuruldu") {
    k.v = 0;
    if (k.an > 0.7) k.hal = "dur";
    return;
  }
  if (k.hal === "oldu") {
    k.v = 0;
    if (k.an > 2.6) {
      if (EJ) {
        const o = olum;
        bastan(45);
        olum = o;
        ej.hal = "uyan";
      } else bastan();
    }
    return;
  }
  const g = TUS.KeyW || TUS.ArrowUp ? 1 : 0, kosu = TUS.ShiftLeft || TUS.ShiftRight, sin = TUS.KeyC;
  k.v = g ? sin ? 0.95 : kosu ? 4.4 : 1.15 : 0;
  k.hal = !g ? sin ? "comel" : "dur" : sin ? "sin" : kosu ? "kos" : "yuru";
  const es = k.s;
  k.s = Math.min(k.s + k.v * dt, SON_S);
  if (k.s === es) {
    k.v = 0;
    if (g) k.hal = "dur";
  }
  const ad = k.hal === "kos" ? 1.25 : 0.62;
  if (k.v && Math.abs(k.s - sonAdim) > ad) {
    sonAdim = k.s;
    const [y, kar, tas] = taban(yolX(k.s), yolZ(k.s));
    S?.cal?.((tas > 0.5 ? "tas" : kar > 0.5 ? "kar" : "camur") + Math.floor(Math.random() * 3), { g: k.hal === "sin" ? 0.15 : k.hal === "kos" ? 0.8 : 0.45, hiz: 0.94 + 0.12 * Math.random() });
  }
}
const git = (h) => {
  ej.hal = h;
  ej.an = 0;
};
function ejderha(dt) {
  if (!EJ) return;
  ej.an += dt;
  ej.irkil = Math.max(0, ej.irkil - dt * 3);
  const kolay = olum >= 3 ? 1.5 : 1;
  if (ej.hal === "nobet") {
    ej.sap = 0.95 * Math.sin(t * 0.7);
    const ses_ = k.hal === "kos" ? 14 : k.hal === "yuru" ? 3.5 : 0.6, u = uzak(), gor = u < 13 && Math.abs(ej.sap) < Math.PI / 4;
    if (gor || u < ses_ + 2) {
      git("uyan");
      mesaj(gor ? "Seni gördü!" : "Seni duydu!");
      S?.kis?.(2.5);
      S?.cal?.("kukre", { g: 1, hiz: 0.32, vadi: true });
    }
    return;
  }
  ej.sap *= 1 - Math.min(1, dt * 4);
  if (ej.hal === "oldu") return;
  if (k.can <= 0) {
    ej.ates = null;
    return;
  }
  if (ej.hal === "uyan") {
    ej.z = lerp(ej.z, DOVUS, Math.min(1, dt * 1.6));
    if (ej.an > 1.8) git("acik");
  } else if (ej.hal === "acik") {
    if (ej.an > 2.2 * kolay) {
      git("haber");
      S?.kis?.(0.5 * kolay);
    }
  } else if (ej.hal === "haber") {
    if (ej.an > 0.5 * kolay) {
      git("ates");
      ej.ates = { t0: t, t1: t + 0.8 };
      ej.vurdu = 0;
      S?.cal?.("ates", { g: 1 });
    }
  } else if (ej.hal === "ates") {
    if (!ej.vurdu && ej.an > 0.2 && ej.an < 0.8 && Math.abs(k.dx) < 0.9) {
      ej.vurdu = 1;
      k.can--;
      k.an = 0;
      sars = 1;
      if (k.can <= 0) {
        k.hal = "oldu";
        olum++;
        KILIC.push({ x: yolX(k.s) - yolX(48) + 0.5, z: 48 - k.s, y: 1, e: 0.1 });
        if (KILIC.length > 9) KILIC.shift();
        mesaj(olum >= 3 ? "Ateşten kaçmadın · ejderha yavaşladı" : "Ateşten kaçmadın · Q ile yana yuvarlan", 2.6);
      } else k.hal = "vuruldu";
    }
    if (ej.an > 1.5) {
      ej.ates = null;
      git("acik");
    }
  }
}
const poz = () => {
  const a = k.an;
  return { dur: [["Sword_Idle", t, 1]], comel: [["Crouch_Idle_Loop", t, 1]], sin: [["Crouch_Fwd_Loop", t * 1.05, 1]], kos: [["Sprint_Loop", t, 1]], yuru: null, vur: [["Sword_Regular_" + "ABC"[k.sira], a + 0.12, 1]], kac: a < 0.95 ? [["Roll", a * 1.35, 1]] : [["Sword_Idle", t, 1]], vuruldu: [["Hit_Knockback", a, 1]], oldu: [["Death01", a, 1]] }[k.hal];
};
function durum() {
  const o = { iz: 1, isl: 1, su: EJ ? 0 : 1, halka: 1, yan: 1, parla: 1, ates: 1, sol: 0, ol: 1, pus: 24, rk: 1.1, run: 0.25, sr: null, ...AYAR.sabit, ...acik, s: k.s, v: k.hal === "kos" ? 2 : k.v, mil: 48, dx: k.dx, don: k.hal === "kac" && k.an < 0.62 ? Math.PI / 2 : 0, poz: poz() };
  if (!EJ) {
    const q = k.buyu == null ? -1 : t - k.buyu;
    if (q >= 0 && q < 7) Object.assign(o, { poz: ["VUR", q < 0.5 ? q / 0.5 : 1 + q - 0.5], sok: Math.max(0, q - 0.5), run: q < 0.5 ? 0.3 : 0.6, rk: q < 0.5 ? 1.1 : 0.1 + (q - 0.5) * 2.8 }, AYAR.sec === "isik" ? { buz: q > 0.5 ? q - 0.5 : null } : {});
    if (AYAR.sec === "isik") o.sr = k.s > 43 ? { tip: "cember", q: q - 0.5, ot: 8 + t, hal: 0.7, sec: isikYakin } : { tip: "takip", isik: 2.3, ot: t, hal: 0.7, sec: isikYakin };
    if (q >= 7) k.buyu = null;
    return o;
  }
  if (ikinci) Object.assign(o, { pal: 1, dev: 1, cic: 1, sis: 0.12 });
  if (kos != null) o.kos = kos;
  if (AYAR.sec === "seviye") o.zr = o.mg = seviye;
  const f = ej.hal === "acik" ? ss(clamp(ej.an / 0.5)) : 0, h = ej.hal === "haber" ? ss(clamp(ej.an / 0.4)) : ej.hal === "ates" ? 1 : 0, ol = ej.hal === "oldu" ? ss(clamp(ej.an / 1.6)) : 0, u = ej.hal === "uyan" ? Math.sin(Math.PI * clamp(ej.an / 1.8)) : 0;
  o.ej = { tip, x: 0, z: ej.z, y: 0, ry: 0, boy: 1.4, yer: 1, kat: 0.55 * (1 - u), kan: t / (u ? 1.5 : 6), gen: 0.12 + 0.7 * u, by: [0.22 + 0.25 * f - 0.1 * h - 0.3 * u - 0.25 * ej.irkil + 1.1 * ol, 0.45 * ej.sap + 0.15 * ej.irkil], cen: clamp(0.12 + 0.8 * h + 0.7 * u + 0.5 * ej.irkil), isi: h, yat: 0.05 * ol, ates: ej.ates && t < ej.ates.t1 + 0.5 ? { h: [0, 0.9, 48 - k.s], ...ej.ates } : void 0 };
  if (koniGor && ej.hal === "nobet") o.alg = { koni: { o: [0, ej.z + 4.5], y: 0.95 * Math.sin(t * 0.7), r: 13, ac: 90, k: 1, al: 0, duv: null }, ses: k.v ? [0, 1].map((i) => {
    const u2 = (t / 1.1 + i / 2) % 1, r = k.hal === "kos" ? 12 : k.hal === "yuru" ? 3.5 : 0.8;
    return { o: [yolX(k.s) - yolX(48), 48 - k.s], r: Math.max(0.1, r * u2), k: 1 - u2, al: k.hal === "kos" ? 1 : 0 };
  }) : [] };
  if (AYAR.etki && ej.sok) {
    const q = t - ej.sok;
    if (q < 1) o.vk = { o: [0, 1.5, 48 - k.s - 1.6], q, g: k.sira === 2 ? 1.5 : 1 };
  }
  if (AYAR.hayalet) {
    o.kl = KILIC;
    if (hayalet?.length) {
      const h2 = hayalet[Math.floor(t * 30) % hayalet.length];
      o.hy = [{ x: h2.x + 1.1, z: h2.z, ry: Math.PI, a: 0.8, ...h2.poz ? { poz: h2.poz } : { yur: h2.s } }];
    }
  }
  return o;
}
const hed = new THREE.Vector3();
function ciz() {
  d = durum();
  const kes = fragman ? Math.floor((t - fragman) / 0.95) % 5 : -1, F = [[0.35, 0.06, 3.2, 1.5], [2.75, 0.05, 3.6, 1.5], [0.1, 0.15, 15, 3.4], [1.1, 0.08, 6, 1.9], [0.25, 0.4, 20, 2]][kes], dv = EJ && ej.hal !== "nobet" ? 1 : 0;
  yakin += (dv - yakin) * 0.06;
  const [a, e, r, y] = F || [az, el, uz * (1 + 0.55 * yakin), EJ ? 1.9 + 1.7 * yakin : 1.1];
  hz.ciz(d, null, {}, t, (c, p) => {
    hed.set(p.x, p.y + y, p.z - (EJ ? 1.5 : 0));
    const q = sars * 0.12;
    hed.x += q * Math.sin(t * 71);
    hed.y += q * Math.sin(t * 93);
    c.position.set(hed.x + Math.sin(a) * Math.cos(e) * r, hed.y + Math.sin(e) * r, hed.z + Math.cos(a) * Math.cos(e) * r);
    const yr = taban(c.position.x, c.position.z)[0] + 0.35;
    if (c.position.y < yr) c.position.y = yr;
    c.lookAt(hed);
    c.updateProjectionMatrix();
    c.updateMatrixWorld();
    return hed;
  }, cam);
}
function adim(dt) {
  if (don > 0) {
    don -= dt;
    return;
  }
  const g = yavas > 0 ? 0.35 : 1;
  yavas -= dt;
  t += dt * g;
  kahraman(dt * g);
  ejderha(dt * g);
  sars = Math.max(0, sars - dt * 3);
  if (AYAR.hayalet && Math.floor(t * 30) !== Math.floor((t - dt) * 30)) IZ.push({ x: yolX(k.s) - yolX(48) + k.dx, z: 48 - k.s, s: k.s, poz: poz() });
}
function yaz() {
  if (EJ) {
    $("can").textContent = "♥".repeat(Math.max(0, k.can));
    $("ej").style.opacity = ej.hal === "nobet" ? 0 : 1;
    $("ej").firstChild.style.width = Math.max(0, ej.can) * 5 + "%";
  }
  if (t > ($("mes")._b ?? 0)) $("mes").textContent = "";
}
$("tus").innerHTML = ["W: yürü · Shift: koş · C: sin", EJ ? "Boşluk: vur · Q: yuvarlan" : "Boşluk: taş çemberde rünü uyandır", "Fare: kamerayı çevir, yaklaş", ...AYAR.tus, "H: yazıları gizle · P: dondur · R: baştan"].join("<br>");
let bir = performance.now();
function dongu(ms) {
  const dt = Math.min(0.05, (ms - bir) / 1e3);
  bir = ms;
  if (!gizle) adim(dt);
  ciz();
  if (S?.dinle) S.dinle(cam);
  yaz();
  requestAnimationFrame(dongu);
}
ciz();
yaz();
$("yuk").remove();
mesaj(EJ ? "Ejderha önünde. Başını çevirince yaklaş." : "Yola çık", 4);
window.OYUN = { adim(sn) {
  for (let i = 0; i < sn * 30; i++) adim(1 / 30);
  ciz();
  yaz();
}, bas, TUS, get k() {
  return k;
}, get ej() {
  return ej;
}, hazir: 1 };
if (Q.get("dur") == null) requestAnimationFrame(dongu);
