const AD = ["kar0", "kar1", "kar2", "camur0", "camur1", "camur2", "tas0", "tas1", "tas2", "ruzgar", "ates", "kukre", "gok", "metal", "savur"];
async function ses() {
  const A = new (window.AudioContext || window.webkitAudioContext)(), B = {};
  await Promise.all(AD.map(async (a) => {
    B[a] = await A.decodeAudioData(await (await fetch(`./ses/${a}.mp3`)).arrayBuffer());
  }));
  const ana = A.createGain(), ortam = A.createGain(), yanki = A.createConvolver(), ya = A.createGain(), n = A.sampleRate * 2.6, ir = A.createBuffer(2, n, A.sampleRate);
  for (let k = 0; k < 2; k++) {
    const d = ir.getChannelData(k);
    for (let i = 0; i < n; i++) d[i] = i < A.sampleRate * 0.06 ? 0 : (Math.random() * 2 - 1) * Math.exp(-i / n * 6.9);
  }
  yanki.buffer = ir;
  ya.gain.value = 0.35;
  yanki.connect(ya).connect(ana);
  ortam.connect(ana);
  ana.connect(A.destination);
  ana.gain.value = 0.8;
  const r = A.createBufferSource();
  r.buffer = B.ruzgar;
  r.loop = true;
  const rg = A.createGain();
  rg.gain.value = 0.25;
  r.connect(rg).connect(ortam);
  r.start();
  return {
    cal(ad, { g = 1, hiz = 1, yer = null, vadi = false } = {}) {
      const s = A.createBufferSource(), k = A.createGain();
      s.buffer = B[ad];
      s.playbackRate.value = hiz;
      k.gain.value = g;
      s.connect(k);
      if (yer) {
        const p = A.createPanner();
        p.panningModel = "HRTF";
        p.refDistance = 6;
        p.positionX.value = yer[0];
        p.positionY.value = yer[1];
        p.positionZ.value = yer[2];
        k.connect(p).connect(ana);
      } else k.connect(ana);
      if (vadi) k.connect(yanki);
      s.start();
    },
    kis(sn) {
      const t = A.currentTime;
      ortam.gain.cancelScheduledValues(t);
      ortam.gain.setTargetAtTime(0.1, t, 0.05);
      ortam.gain.setTargetAtTime(1, t + sn, 0.4);
    },
    dinle(c) {
      const l = A.listener, f = c.getWorldDirection(c.position.clone());
      if (!l.positionX) return;
      [l.positionX.value, l.positionY.value, l.positionZ.value] = c.position.toArray();
      [l.forwardX.value, l.forwardY.value, l.forwardZ.value] = f.toArray();
    }
  };
}
export {
  ses
};
