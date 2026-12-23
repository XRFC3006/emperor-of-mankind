/* All sounds are made live in the browser. No audio files. */
const Sound = (() => {
  let ctx, out, wet, beds = [], on = true, nb;
  const init = () => {
    if (ctx) return true; const A = window.AudioContext || window.webkitAudioContext; if (!A) return false;
    ctx = new A(); out = ctx.createGain(); out.gain.value = .85; const comp = ctx.createDynamicsCompressor(); comp.threshold.value = -16; comp.ratio.value = 6; comp.attack.value = .004; comp.release.value = .3; out.connect(comp); comp.connect(ctx.destination);
    const len = ctx.sampleRate * 3.4, ir = ctx.createBuffer(2, len, ctx.sampleRate); for (let c = 0; c < 2; c++) { const d = ir.getChannelData(c); for (let i = 0; i < len; i++) d[i] = (Math.random() * 2 - 1) * (1 - i / len) ** 3.2; }
    const rev = ctx.createConvolver(); rev.buffer = ir; wet = ctx.createGain(); wet.gain.value = .55; wet.connect(rev); rev.connect(out);
    nb = ctx.createBuffer(1, ctx.sampleRate * 3, ctx.sampleRate); const d = nb.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1; return true;
  };
  const send = (n, rev) => { n.connect(out); if (rev) { const s = ctx.createGain(); s.gain.value = rev; n.connect(s); s.connect(wet); } };
  const env = (g, a, d, at) => { const v = ctx.createGain(); v.gain.setValueAtTime(.0001, at); v.gain.linearRampToValueAtTime(g, at + a); v.gain.exponentialRampToValueAtTime(.0001, at + Math.max(a + .02, d)); return v; };
  const tone = (f, o = {}) => { if (!ctx || !on) return; const { to = f, t = 0, d = 1, type = 'sine', g = .2, a = .008, rev = .3, det = 0, lp } = o, at = ctx.currentTime + t, n = ctx.createOscillator(), v = env(g, a, d, at); n.type = type; n.detune.value = det; n.frequency.setValueAtTime(f, at); n.frequency.exponentialRampToValueAtTime(Math.max(12, to), at + d * .8); if (lp) { const l = ctx.createBiquadFilter(); l.frequency.value = lp; n.connect(l); l.connect(v); } else n.connect(v); send(v, rev); n.start(at); n.stop(at + d + .1); };
  const noise = (o = {}) => { if (!ctx || !on) return; const { t = 0, d = 1, g = .2, a = .005, type = 'lowpass', f = 800, to = f, q = .7, rev = .4 } = o, at = ctx.currentTime + t, n = ctx.createBufferSource(), l = ctx.createBiquadFilter(), v = env(g, a, d, at); n.buffer = nb; n.loop = true; l.type = type; l.Q.value = q; l.frequency.setValueAtTime(f, at); l.frequency.exponentialRampToValueAtTime(Math.max(20, to), at + d * .9); n.connect(l); l.connect(v); send(v, rev); n.start(at, Math.random() * 2); n.stop(at + d + .1); };
  const N = n => 440 * 2 ** ((n - 69) / 12);
  const S = {
    heart(g = .9) { tone(62, { to: 38, d: .26, g, rev: .15 }); tone(54, { to: 34, d: .3, g: g * .7, t: .24, rev: .15 }); noise({ d: .06, g: g * .08, f: 200 }); },
    drum(g = .7, f = 78) { tone(f, { to: f * .45, d: .55, g, rev: .5 }); noise({ d: .09, g: g * .3, f: 900, to: 200 }); },
    hit(g = .8) { tone(92, { to: 30, d: 1.5, g, rev: .7 }); noise({ d: .5, g: g * .4, f: 1800, to: 120, rev: .7 }); tone(46, { to: 28, d: 2, g: g * .6, type: 'triangle', rev: .5 }); },
    boom(g = .7) { tone(74, { to: 24, d: 2.2, g, rev: .5 }); noise({ d: 1.9, g: g * .75, f: 1100, to: 60, rev: .6 }); noise({ d: .1, g: g * .4, type: 'highpass', f: 1500, rev: .2 }); },
    pop(g = .3) { tone(120, { to: 40, d: .5, g, rev: .3 }); noise({ d: .55, g: g * .8, f: 1500, to: 120, rev: .35 }); },
    thunder(g = .6) { noise({ d: .22, g, type: 'highpass', f: 900, to: 300, rev: .8 }); for (let i = 0; i < 6; i++) noise({ t: .12 + i * .24 + Math.random() * .18, d: 1.1, g: g * (.75 - i * .1), f: 420, to: 60, rev: .7 }); },
    whoosh(d = 1.1, g = .3) { noise({ d, g, a: d * .45, type: 'bandpass', f: 240, to: 2200, q: 1.2, rev: .5 }); },
    fall(d = .8, g = .12) { noise({ d, g, a: d * .7, type: 'bandpass', f: 2600, to: 500, q: 2.5, rev: .3 }); tone(900, { to: 180, d, g: g * .3, type: 'sawtooth', lp: 1200, a: d * .6 }); },
    tear(d = 2, g = .35) { noise({ d, g, a: d * .7, type: 'bandpass', f: 300, to: 5200, q: 1.6, rev: .7 }); for (const x of [0, 9, -14]) tone(55, { to: 330, d, g: g * .28, a: d * .8, type: 'sawtooth', det: x, lp: 1600, rev: .6 }); },
    bell(n = 74, g = .16) { const f = N(n); tone(f, { d: 2.6, g, rev: .8 }); tone(f * 2.76, { d: 1.4, g: g * .4, rev: .8 }); tone(f * 5.4, { d: .6, g: g * .2, rev: .8 }); },
    clash(g = .3) { for (const x of [1, 1.51, 2.23, 3.17, 4.31]) tone(310 * x, { d: 1.6 / x + .3, g: g / x, type: 'triangle', rev: .8 }); noise({ d: .25, g: g * .9, type: 'highpass', f: 2400, rev: .6 }); S.drum(g * 1.8, 90); },
    laser(g = .05) { tone(1500, { to: 170, d: .2, g, type: 'sawtooth', lp: 2600, rev: .4 }); },
    brass(n, t = 0, d = .9, g = .11) { for (const x of [-7, 6]) tone(N(n), { t, d, g, a: .05, type: 'sawtooth', det: x, lp: 1500, rev: .6 }); tone(N(n - 12), { t, d, g: g * .8, a: .05, type: 'sawtooth', lp: 700, rev: .5 }); },
    choir(ns, d = 4, g = .05) { if (!ctx || !on) return; const at = ctx.currentTime; for (const n of ns) for (const x of [-9, 0, 8]) { const o = ctx.createOscillator(), v = ctx.createGain(), a = ctx.createBiquadFilter(), b = ctx.createBiquadFilter(), vib = ctx.createOscillator(), vg = ctx.createGain(); o.type = 'sawtooth'; o.frequency.value = N(n); o.detune.value = x; vib.frequency.value = 4.6 + Math.random(); vg.gain.value = 5; vib.connect(vg); vg.connect(o.detune); a.type = b.type = 'bandpass'; a.frequency.value = 620; a.Q.value = 3; b.frequency.value = 1080; b.Q.value = 5; v.gain.setValueAtTime(.0001, at); v.gain.linearRampToValueAtTime(g, at + d * .35); v.gain.linearRampToValueAtTime(.0001, at + d); o.connect(a); o.connect(b); a.connect(v); b.connect(v); send(v, .9); o.start(at); vib.start(at); o.stop(at + d + .1); vib.stop(at + d + .1); } },
    piano(n, t = 0, g = .2) { const f = N(n); [1, 2, 3, 4].forEach((h, i) => tone(f * h, { t, d: 3.2 / h, g: g / (h * h * .8), type: i ? 'sine' : 'triangle', rev: .8 })); }
  };
  /* a long low note under a scene: root note, brightness, wind */
  const bed = ({ n = 38, cut = 260, g = .1, wind = .02, fire = 0, fifth = 1 } = {}) => {
    if (!ctx) return; hush(1.2); const at = ctx.currentTime, v = ctx.createGain(), l = ctx.createBiquadFilter(), lfo = ctx.createOscillator(), lg = ctx.createGain(), ns = []; v.gain.setValueAtTime(.0001, at); v.gain.linearRampToValueAtTime(on ? 1 : .0001, at + 1.6); l.frequency.value = cut; l.Q.value = 2; lfo.frequency.value = .09; lg.gain.value = cut * .45; lfo.connect(lg); lg.connect(l.frequency); lfo.start(); ns.push(lfo);
    for (const [k, x, y] of [[0, -8, 1], [0, 7, 1], [fifth ? 7 : 12, 4, .5], [-12, 0, 1.1]]) { const o = ctx.createOscillator(), og = ctx.createGain(); o.type = 'sawtooth'; o.frequency.value = N(n + k); o.detune.value = x; og.gain.value = g * y; o.connect(og); og.connect(l); o.start(); ns.push(o); } l.connect(v);
    const air = (gain, f, q, type) => { const b = ctx.createBufferSource(), bl = ctx.createBiquadFilter(), bg = ctx.createGain(); b.buffer = nb; b.loop = true; bl.type = type; bl.frequency.value = f; bl.Q.value = q; bg.gain.value = gain; b.connect(bl); bl.connect(bg); bg.connect(v); b.start(); ns.push(b); return bg; }; if (wind) { const w = air(wind, 420, 1.4, 'bandpass'), wl = ctx.createOscillator(), wg = ctx.createGain(); wl.frequency.value = .16; wg.gain.value = wind * .6; wl.connect(wg); wg.connect(w.gain); wl.start(); ns.push(wl); } if (fire) air(fire, 1400, .6, 'bandpass');
    send(v, .35); beds.push({ v, ns });
  };
  const hush = (d = 1) => { if (!ctx) return; const at = ctx.currentTime; for (const b of beds) { b.v.gain.cancelScheduledValues(at); b.v.gain.setValueAtTime(b.v.gain.value, at); b.v.gain.linearRampToValueAtTime(.0001, at + d); b.ns.forEach(n => { try { n.stop(at + d + .1); } catch {} }); } beds = []; };
  return { init, bed, hush, tone, noise, ...S, set(v) { on = v; if (out) out.gain.linearRampToValueAtTime(v ? .85 : .0001, ctx.currentTime + .2); if (v && ctx) ctx.resume(); }, get on() { return on; }, pause: () => ctx?.suspend(), resume: () => ctx?.resume(), get ctx() { return ctx; }, get out() { return out; } };
})();
