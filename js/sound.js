/* All sounds are made live in the browser. No audio files.
   They are meant to be soft: warm waves without sharp edges, dark noise, slow beginnings, a gentle filter over everything, and never the same sound ten times at once. */
const Sound = (() => {
  let ctx, out, wet, mus, beds = [], on = true, nb, warm, reed, tune = null, timer = 0; const KEY = 'emperor-sound', last = {}, rnd = (a, b) => a + Math.random() * (b - a);
  try { on = localStorage.getItem(KEY) !== '0'; } catch {}
  const LOUD = .72;
  const init = () => {
    if (ctx) return true; const A = window.AudioContext || window.webkitAudioContext; if (!A) return false; ctx = new A(); const R = ctx.sampleRate;
    /* everything goes through here: less treble, soft limits */
    out = ctx.createGain(); out.gain.value = on ? LOUD : .0001; const shelf = ctx.createBiquadFilter(), top = ctx.createBiquadFilter(), low = ctx.createBiquadFilter(), comp = ctx.createDynamicsCompressor(); shelf.type = 'highshelf'; shelf.frequency.value = 3000; shelf.gain.value = -7; top.type = 'lowpass'; top.frequency.value = 8000; top.Q.value = .4; low.type = 'highpass'; low.frequency.value = 28; comp.threshold.value = -22; comp.knee.value = 24; comp.ratio.value = 4; comp.attack.value = .01; comp.release.value = .4; out.connect(low); low.connect(shelf); shelf.connect(top); top.connect(comp); comp.connect(ctx.destination);
    /* a large dark room */
    const len = Math.round(R * 3.6), ir = ctx.createBuffer(2, len, R); for (let c = 0; c < 2; c++) { const d = ir.getChannelData(c); let y = 0; for (let i = 0; i < len; i++) { const p = i / len, k = .34 * (1 - p) ** 2 + .03; y += ((Math.random() * 2 - 1) - y) * k; d[i] = y * Math.exp(-p * 5.6) * Math.min(1, i / (R * .02)) * 1.6; } }
    const rev = ctx.createConvolver(); rev.buffer = ir; wet = ctx.createGain(); wet.gain.value = .6; wet.connect(rev); rev.connect(out); mus = ctx.createGain(); mus.gain.value = .9; mus.connect(out); const ms = ctx.createGain(); ms.gain.value = .55; mus.connect(ms); ms.connect(wet);
    /* pink noise: like rain and wind, not like a broken radio */
    nb = ctx.createBuffer(1, R * 4, R); const d = nb.getChannelData(0); let a = 0, b = 0, e = 0; for (let i = 0; i < d.length; i++) { const w = Math.random() * 2 - 1; a = .99765 * a + w * .099046; b = .963 * b + w * .2965164; e = .57 * e + w * 1.0526913; d[i] = (a + b + e + w * .1848) * .16; } for (let i = 0, n = 2000; i < n; i++) d[i] = d[i] * i / n + d[d.length - n + i] * (1 - i / n);
    const wave = h => ctx.createPeriodicWave(new Float32Array(h.length + 1), new Float32Array([0, ...h])); warm = wave([1, .42, .22, .11, .06, .03]); reed = wave([1, .05, .24, .02, .07]); return true;
  };
  const N = n => 440 * 2 ** ((n - 69) / 12), shape = (o, t) => t === 'sawtooth' ? o.setPeriodicWave(warm) : t === 'square' ? o.setPeriodicWave(reed) : o.type = t;
  const send = (n, rev) => { n.connect(dest || out); if (rev) { const s = ctx.createGain(); s.gain.value = rev; n.connect(s); s.connect(wet); } };
  const env = (g, a, d, at) => { const v = ctx.createGain(), up = Math.max(.012, a); v.gain.setValueAtTime(.0001, at); v.gain.linearRampToValueAtTime(g, at + up); v.gain.setTargetAtTime(.0001, at + up, Math.max(.03, (d - up) / 4.2)); return v; };
  const tone = (f, o = {}) => { if (!ctx || !on) return; let { to = f, t = 0, d = 1, type = 'sine', g = .2, a = .012, rev = .3, det = 0, lp } = o; const at = ctx.currentTime + t, n = ctx.createOscillator(), hi = Math.max(f, to), v = env(g * (hi > 900 ? 900 / hi : 1), a, d, at), l = ctx.createBiquadFilter(); shape(n, type); n.detune.value = det; n.frequency.setValueAtTime(f, at); if (to !== f) n.frequency.exponentialRampToValueAtTime(Math.max(16, to), at + d * .8); l.Q.value = .3; l.frequency.value = Math.min(lp ? lp * .8 : 2600, 2600); n.connect(l); l.connect(v); send(v, rev); n.start(at); n.stop(at + d + .35); };
  const noise = (o = {}) => { if (!ctx || !on) return; let { t = 0, d = 1, g = .2, a = .02, type = 'lowpass', f = 800, to = f, q = .5, rev = .4 } = o; if (type === 'highpass') { type = 'bandpass'; f = Math.min(f, 1300); g *= .5; } f = Math.min(f, 1900); to = Math.min(to, 1900); const at = ctx.currentTime + t, n = ctx.createBufferSource(), l = ctx.createBiquadFilter(), v = env(g * 1.5, Math.max(.018, a), d, at); n.buffer = nb; n.loop = true; l.type = type; l.Q.value = Math.min(q, .9); l.frequency.setValueAtTime(f, at); l.frequency.exponentialRampToValueAtTime(Math.max(30, to), at + d * .9); n.connect(l); l.connect(v); send(v, rev); n.start(at, Math.random() * 3); n.stop(at + d + .35); };
  /* one long soft note */
  const pad = (n, t, d, g, bus, bright = 620) => { const at = ctx.currentTime + t, v = ctx.createGain(), l = ctx.createBiquadFilter(); l.Q.value = .3; l.frequency.setValueAtTime(bright * .6, at); l.frequency.linearRampToValueAtTime(bright, at + d * .45); l.frequency.linearRampToValueAtTime(bright * .5, at + d); v.gain.setValueAtTime(.0001, at); v.gain.linearRampToValueAtTime(g, at + d * .36); v.gain.linearRampToValueAtTime(g * .8, at + d * .6); v.gain.linearRampToValueAtTime(.0001, at + d); for (const x of [-4, 4]) { const o = ctx.createOscillator(); o.setPeriodicWave(warm); o.frequency.value = N(n); o.detune.value = x; o.connect(l); o.start(at); o.stop(at + d + .05); } l.connect(v); v.connect(bus); return v; };
  const S0 = {
    heart(g = .9) { tone(60, { to: 40, d: .3, g: g * .8, rev: .15 }); tone(52, { to: 36, d: .34, g: g * .55, t: .26, rev: .15 }); },
    drum(g = .7, f = 78) { f *= rnd(.97, 1.03); tone(f, { to: f * .55, d: .55, g: g * .55, rev: .45 }); tone(f * 2.3, { to: f * 1.3, d: .3, g: g * .2, rev: .4 }); noise({ d: .14, g: g * .16, f: 700, to: 200 }); },
    hit(g = .8) { tone(86, { to: 38, d: 1.2, g: g * .55, rev: .6 }); tone(204, { to: 96, d: .5, g: g * .22, rev: .6 }); noise({ d: .7, g: g * .3, f: 900, to: 140, rev: .6 }); },
    boom(g = .7) { tone(70, { to: 32, d: 1.7, g: g * .5, a: .018, rev: .5 }); tone(168, { to: 70, d: .7, g: g * .2, a: .02, rev: .5 }); noise({ d: 1.9, g: g * .5, a: .035, f: 820, to: 90, rev: .55 }); },
    pop(g = .3) { tone(150, { to: 62, d: .45, g: g * .6, rev: .35 }); noise({ d: .5, g: g * .5, f: 800, to: 150, rev: .35 }); },
    thunder(g = .6) { for (let i = 0; i < 4; i++) noise({ t: i * .34 + rnd(0, .16), d: 1.8, a: .09, g: g * (.46 - i * .09), f: 560, to: 110, rev: .7 }); tone(58, { to: 38, d: 1.8, a: .05, g: g * .14, rev: .5 }); },
    whoosh(d = 1.1, g = .3) { noise({ d, g: g * .8, a: d * .45, type: 'bandpass', f: 240, to: 820, q: .8, rev: .5 }); },
    fall(d = .8, g = .12) { noise({ d, g: g * .8, a: d * .6, type: 'bandpass', f: 900, to: 320, q: .9, rev: .3 }); tone(520, { to: 170, d, g: g * .22, a: d * .5 }); },
    tear(d = 2, g = .35) { noise({ d, g: g * .7, a: d * .6, type: 'bandpass', f: 220, to: 1100, q: .8, rev: .7 }); for (const x of [0, 5]) tone(55, { to: 165, d, g: g * .22, a: d * .6, type: 'sawtooth', det: x, lp: 700, rev: .6 }); },
    bell(n = 74, g = .16) { const f = N(n > 84 ? n - 12 : n); tone(f, { d: 2.8, g: g * .8, a: .014, rev: .8 }); tone(f * 2, { d: 1.5, g: g * .16, a: .014, rev: .8 }); tone(f * 3.01, { d: .7, g: g * .06, a: .014, rev: .8 }); },
    /* steel on steel, heard from the next room */
    clash(g = .3) { const f = rnd(318, 372); [[1, 1, .6], [2.02, .5, .5], [2.96, .24, .36]].forEach(([m, k, d]) => tone(f * m, { d, g: g * .4 * k, a: .014, rev: .7 })); tone(172, { to: 92, d: .2, g: g * .42, rev: .3 }); noise({ d: .16, g: g * .22, type: 'bandpass', f: 980, to: 500, rev: .5 }); },
    laser(g = .05) { tone(rnd(560, 640), { to: 210, d: .2, g: g * .8, rev: .4 }); },
    brass(n, t = 0, d = .9, g = .11) { for (const x of [-3, 3]) tone(N(n - (n > 70 ? 12 : 0)), { t, d: d * 1.15, g: g * .5, a: .11, type: 'sawtooth', det: x, lp: 1300, rev: .6 }); tone(N(n - 12 - (n > 70 ? 12 : 0)), { t, d: d * 1.15, g: g * .36, a: .11, type: 'sawtooth', lp: 700, rev: .5 }); },
    choir(ns, d = 4, g = .05) { if (!ctx || !on) return; const bus = ctx.createGain(); bus.gain.value = 1; send(bus, .8); for (const n of ns) pad(n, 0, d * 1.15, g * .62 / Math.sqrt(ns.length / 2), bus, 900); setTimeout(() => bus.disconnect(), d * 1400 + 3500); },
    piano(n, t = 0, g = .2) { const f = N(n); [[1, 1, 3], [2, .22, 1.7], [3, .08, 1]].forEach(([m, k, d]) => tone(f * m, { t, d, g: g * k, a: .012, rev: .8 })); },
    /* small ones for buttons and pages */
    tick() { tone(392, { d: .16, g: .035, a: .014, rev: .4 }); }, page() { noise({ d: .34, g: .06, a: .1, type: 'bandpass', f: 420, to: 760, q: .7, rev: .4 }); tone(196, { d: .5, g: .035, a: .03, rev: .6 }); }
  };
  /* not too often: the same sound needs a little air, and many together become quieter */
  const GAP = { clash: .1, hit: .16, boom: .2, drum: .06, laser: .12, pop: .1, whoosh: .1, thunder: .6, fall: .12, bell: .05, tick: .05 }; let busy = 0, busyT = 0;
  const S = Object.fromEntries(Object.entries(S0).map(([k, f]) => [k, (...a) => { if (!ctx || !on) return; const now = ctx.currentTime; if (GAP[k] && now - (last[k] ?? -9) < GAP[k]) return; last[k] = now; busy = Math.max(0, busy - (now - busyT) * 7) + 1; busyT = now; const less = busy > 5 ? 5 / busy : 1, i = { whoosh: 1, fall: 1, tear: 1, bell: 1 }[k] || 0; if (less < 1 && typeof a[i] === 'number' && !['brass', 'choir', 'piano'].includes(k)) a[i] *= less; f(...a); }]));

  /* a long low note under a scene: root note, brightness, wind */
  const bed = ({ n = 38, cut = 260, g = .1, wind = .02, fire = 0, fifth = 1 } = {}) => {
    if (!ctx) return; hush(1.2); music(null, 1.2); const at = ctx.currentTime, v = ctx.createGain(), l = ctx.createBiquadFilter(), lfo = ctx.createOscillator(), lg = ctx.createGain(), ns = [], c = Math.min(cut, 620); v.gain.setValueAtTime(.0001, at); v.gain.linearRampToValueAtTime(on ? 1 : .0001, at + 2.4); l.frequency.value = c; l.Q.value = .4; lfo.frequency.value = .07; lg.gain.value = c * .3; lfo.connect(lg); lg.connect(l.frequency); lfo.start(); ns.push(lfo);
    for (const [k, x, y] of [[0, -3, 1], [0, 3, 1], [fifth ? 7 : 12, 2, .5], [12, -2, .22], [-12, 0, .8]]) { const o = ctx.createOscillator(), og = ctx.createGain(); o.setPeriodicWave(warm); o.frequency.value = N(n + k); o.detune.value = x; og.gain.value = g * y * .68; o.connect(og); og.connect(l); o.start(); ns.push(o); } l.connect(v);
    const air = (gain, f, q) => { const b = ctx.createBufferSource(), bl = ctx.createBiquadFilter(), bg = ctx.createGain(); b.buffer = nb; b.loop = true; bl.type = 'bandpass'; bl.frequency.value = f; bl.Q.value = q; bg.gain.value = gain; b.connect(bl); bl.connect(bg); bg.connect(v); b.start(); ns.push(b); return bg; }; if (wind) { const w = air(wind * 1.4, 340, .6), wl = ctx.createOscillator(), wg = ctx.createGain(); wl.frequency.value = .11; wg.gain.value = wind * .9; wl.connect(wg); wg.connect(w.gain); wl.start(); ns.push(wl); } if (fire) air(fire * .8, 620, .5);
    send(v, .35); beds.push({ v, ns });
  };
  const hush = (d = 1) => { if (!ctx) return; const at = ctx.currentTime; for (const b of beds) { b.v.gain.cancelScheduledValues(at); b.v.gain.setValueAtTime(b.v.gain.value, at); b.v.gain.linearRampToValueAtTime(.0001, at + d); b.ns.forEach(n => { try { n.stop(at + d + .1); } catch {} }); } beds = []; };

  /* quiet music that writes itself. The tunes stand in data/tunes.js: slow chords, a small melody that comes and goes, a far rhythm, the air of the place */
  let dest = null, air = null; const into = (bus, f) => { dest = bus; try { f(); } finally { dest = null; } }, fold = (n, lo) => { while (n < lo) n += 12; while (n >= lo + 12) n -= 12; return n; };
  const step = (T, n) => { const S = SCALES[T.m], k = S.length; return T.r + S[(n % k + k) % k] + 12 * Math.floor(n / k); };
  const chord = (T, i, up) => { if (T.c) return T.c[i % T.c.length].map(n => n + up); const d = T.p[i % T.p.length], q = SCALES[T.m].length === 7 ? [4, 2, 6] : [3, 1, 4]; return [fold(step(T, d) + up, 31), ...(T.thin ? [fold(step(T, d + q[0]) + up, 43)] : [fold(step(T, d + q[0]) + up, 43), fold(step(T, d + q[1]) + up, 50), fold(step(T, d + q[2]) + up, 55)])]; };
  /* one note of a melody. Every voice begins softly */
  const wood = (f, t, d, g, a, lp, type, vib = 0) => { const at = ctx.currentTime + t, o = ctx.createOscillator(), v = env(g, a, d, at), l = ctx.createBiquadFilter(); shape(o, type); o.frequency.value = f; l.frequency.value = lp; l.Q.value = .3; if (vib) { const w = ctx.createOscillator(), wg = ctx.createGain(); w.frequency.value = 4.6; wg.gain.setValueAtTime(0, at); wg.gain.linearRampToValueAtTime(vib, at + d * .5); w.connect(wg); wg.connect(o.detune); w.start(at); w.stop(at + d + .4); } o.connect(l); l.connect(v); send(v, .35); o.start(at); o.stop(at + d + .4); };
  const VOICE = {
    piano(n, t, g = 1) { const f = N(n); wood(f, t, 3.4, .036 * g, .016, 2400, 'sine'); wood(f * 2, t, 1.7, .006 * g, .016, 2600, 'sine'); },
    harp(n, t, g = 1) { const f = N(n); wood(f, t, 1.8, .034 * g, .012, 1500, 'triangle'); wood(f * 2, t, .9, .005 * g, .012, 2400, 'sine'); },
    flute(n, t, g = 1) { const f = N(n); wood(f, t, 1.9, .03 * g, .16, 1800, 'sine', 9); wood(f * 2, t, 1.5, .0035 * g, .2, 2400, 'sine', 9); },
    low(n, t, g = 1) { wood(N(n - 12), t, 3.4, .046 * g, .34, 520, 'sawtooth', 6); },
    horn(n, t, g = 1) { wood(N(n - 12), t, 3, .036 * g, .22, 760, 'sawtooth', 4); wood(N(n - 24), t, 3, .02 * g, .26, 500, 'sawtooth'); },
    choir(n, t, g = 1) { const f = N(n); for (const x of [.996, 1.004]) wood(f * x, t, 4.4, .017 * g, .8, 900, 'sawtooth', 7); },
    glass(n, t, g = 1) { const f = N(n > 72 ? n - 12 : n) * 2; wood(f, t, 3.6, .012 * g, .03, 2600, 'sine'); wood(f / 2, t, 2.6, .012 * g, .03, 2000, 'sine'); },
    echo(n, t, g = 1) { [0, .55, 1.1].forEach((x, i) => VOICE.harp(n, t + x, g * [1, .5, .22][i])); }
  };
  const taps = (L, f, g, d = .5) => L.forEach(([t, k]) => tone(f, { t, to: f * .6, d, g: g * k, a: .016, rev: .4 }));
  /* far rhythms. S: seconds of this chord */
  const BEAT = { far: (t, S) => taps([[t, 1], [t + S / 2, .7]], 62, .11, .8), march: (t, S) => { for (let i = 0; i < 4; i++) taps([[t + i * S / 4, i % 2 ? .55 : 1]], 66, .1, .6); }, engine: (t, S) => { for (let i = 0; i < S / 1.5 - 1; i++) { taps([[t + i * 1.5, i % 3 ? .5 : 1]], 52, .085, .5); noise({ t: t + i * 1.5 + .05, d: .2, g: .008, f: 420, to: 200, a: .03 }); } }, heart: (t, S) => { for (let i = 0; i < S / 1.15 - 1; i++) taps([[t + i * 1.15, 1], [t + i * 1.15 + .24, .6]], 54, .09, .36); }, drums: (t, S) => { for (let i = 0; i < 2; i++) taps([[t + i * S / 2, 1], [t + i * S / 2 + .5, .5], [t + i * S / 2 + 1.5, .7]], 74, .095, .5); }, hoof: (t, S) => { for (let i = 0; i < S / 1.6 - 2; i++) taps([[t + i * 1.6, .8], [t + i * 1.6 + .22, .5], [t + i * 1.6 + .44, .65]], 96, .03, .16); } };
  /* something that you hear now and then */
  const ding = (n, t, g, d = 4) => { const f = N(n); [[1, 1, d], [2, .22, d * .5], [3.01, .07, d * .25]].forEach(([m, k, x]) => tone(f * m, { t, d: x, g: g * k, a: .02, rev: .9 })); };
  const CALL = {
    howl(t) { for (const [x, m, g] of [[0, 1, 1], [1.5, .84, .7]]) { tone(196 * m, { t: t + x, to: 294 * m, d: 1.5, g: .02 * g, a: .5, rev: .9 }); tone(294 * m, { t: t + x + 1.1, to: 233 * m, d: 2.6, g: .022 * g, a: .5, rev: .9 }); } },
    owl(t) { tone(370, { t, to: 349, d: .4, g: .018, a: .07, rev: .8 }); tone(349, { t: t + .7, to: 330, d: 1, g: .02, a: .09, rev: .8 }); },
    bell(t) { ding(50, t, .035, 6); }, star(t, n) { ding(n + 24, t, .008, 4); }, glass(t, n, T, up) { [0, 1, 2, 4].forEach((d, i) => ding(fold(step(T, d) + up, 72), t + i * .34, .007, 2.6)); },
    iron(t) { [0, 1.3, 2.6].forEach((x, i) => { ding(43, t + x, .02 - i * .004, 1.6); noise({ t: t + x, d: .5, g: .02, f: 300, to: 120, a: .02 }); }); }, anvil(t) { [0, .55, 1.65].forEach((x, i) => { ding(67, t + x, [.013, .009, .013][i], 1.2); taps([[t + x, .5]], 80, .06, .3); }); },
    angels(t, n) { for (const x of [0, 4, 7]) VOICE.choir(fold(n, 62) + x, t + x * .16, .5); }, chant(t, n) { [0, 1, 0].forEach((x, i) => { VOICE.low(fold(n, 48) + x, t + i * 2.2, .7); VOICE.choir(fold(n, 48) + 7, t + i * 2.2, .5); }); },
    horn(t, n) { [0, 7, 12].forEach((x, i) => VOICE.horn(fold(n, 53) + x, t + i * .9, .55)); }, foghorn(t) { tone(82, { t, to: 78, d: 4.6, g: .05, a: 1.1, type: 'sawtooth', lp: 420, rev: .9 }); },
    drum(t) { taps([[t, 1], [t + .45, .6], [t + .9, 1.1]], 70, .1, .7); }, heart(t) { for (let i = 0; i < 3; i++) taps([[t + i * 1.2, 1], [t + i * 1.2 + .26, .6]], 54, .085, .36); }, wing(t) { [0, .5, .95, 1.35].forEach((x, i) => noise({ t: t + x, d: .42, a: .16, g: .03 - i * .005, type: 'bandpass', f: 420, to: 260, q: .7, rev: .7 })); },
    echo(t, n) { VOICE.echo(fold(n, 62) + 5, t, .6); }, boom(t) { noise({ t, d: 3, a: .12, g: .07, f: 320, to: 70, rev: .8 }); tone(50, { t, to: 34, d: 2.2, a: .06, g: .05, rev: .6 }); }, page(t) { noise({ t, d: .5, a: .16, g: .016, type: 'bandpass', f: 700, to: 1100, q: .6, rev: .5 }); }
  };
  const bar = () => {
    const T = TUNES[tune.name], c = chord(T, tune.i, tune.up), b = tune.bus, t = Math.max(0, tune.next - ctx.currentTime), n0 = tune.i++; tune.next = ctx.currentTime + t + T.s;
    c.forEach((n, i) => pad(n, t + i * .35, T.s * 1.42, (i ? .034 : .05) * (n > 58 ? .75 : 1), b, 480 + i * 60));
    into(b, () => {
      const up = c.filter(n => n > 48), sing = T.mel && (n0 % 4 === 0 || Math.random() < .5); if (sing) { const d0 = T.c ? 0 : T.p[n0 % T.p.length], base = T.c ? 0 : fold(step(T, d0 + T.mel[0][1]) + tune.up, 60) - step(T, d0 + T.mel[0][1]) - tune.up; for (const [x, d] of T.mel) if (Math.random() < .92) VOICE[T.v || 'piano'](T.c ? (d < up.length ? up[(d + up.length) % up.length] : up[d % up.length] + 12) : step(T, d0 + d) + tune.up + base, t + x + rnd(0, .05), rnd(.75, 1)); }
      else if (up.length) for (let x = rnd(1.4, 3.2); x < T.s - .6; x += rnd(1.3, 3.4)) if (Math.random() < (T.k ?? .34)) VOICE.piano(up[Math.random() * up.length | 0] + (Math.random() < .55 ? 12 : 0), t + x, rnd(.6, 1));
      if (T.beat) BEAT[T.beat](t, T.s); if (T.call && n0 && n0 >= tune.call) { tune.call = n0 + 2 + (Math.random() * 3 | 0); CALL[T.call](t + rnd(.5, T.s * .5), c[0], T, tune.up); }
    });
  };
  /* the air of a place: noise like wind, rain or a fire, and it always moves a little. [filter, Hz, narrow, loud, speed of the movement, how much] */
  const AIRS = { wind: [['bandpass', 330, .7, .085, .09, .6], ['bandpass', 640, 1, .02, .06, .8]], snow: [['bandpass', 420, .9, .075, .07, .75], ['bandpass', 820, 1.2, .022, .11, .9]], grass: [['bandpass', 760, .5, .03, .16, .7], ['bandpass', 260, .5, .04, .07, .5]], rain: [['bandpass', 1500, .4, .03, .05, .2], ['lowpass', 480, .3, .035, .08, .3]], sea: [['lowpass', 420, .4, .1, .1, .85], ['bandpass', 950, .5, .02, .1, .95]], fire: [['lowpass', 320, .5, .075, .42, .35], ['bandpass', 900, .7, .012, 1.3, .7]], hum: [['lowpass', 150, .6, .09, .13, .25]], cave: [['bandpass', 190, 1, .075, .05, .5]], fog: [['lowpass', 250, .4, .085, .05, .5]], sand: [['bandpass', 900, .6, .022, .11, .8], ['bandpass', 300, .6, .055, .08, .6]], ash: [['bandpass', 480, .6, .035, .08, .6], ['lowpass', 180, .5, .06, .05, .4]], storm: [['lowpass', 170, .5, .13, .13, .6], ['bandpass', 520, .5, .032, .09, .7]], void: [['bandpass', 150, 1.6, .06, .04, .5]], warp: [['bandpass', 310, 2.6, .075, .07, .7], ['bandpass', 620, 3, .02, .11, .9]], forest: [['bandpass', 520, .5, .035, .1, .6], ['bandpass', 1300, .6, .008, .17, .8]] };
  const HUM = { hum: [55, 110.5], warp: [73.4, 77.8], void: [41.2, 61.8] };
  const breathe = (name, fade = 3) => {
    if (!ctx || air?.name === name) return; const at = ctx.currentTime; if (air) { const o = air; o.v.gain.cancelScheduledValues(at); o.v.gain.setValueAtTime(o.v.gain.value, at); o.v.gain.linearRampToValueAtTime(.0001, at + fade); o.ns.forEach(n => n.stop(at + fade + .1)); setTimeout(() => o.v.disconnect(), fade * 1000 + 400); } air = null; if (!AIRS[name]) return;
    const v = ctx.createGain(), ns = []; v.gain.setValueAtTime(.0001, at); v.gain.linearRampToValueAtTime(1, at + fade); v.connect(mus);
    for (const [type, f, q, g, sp, much] of AIRS[name]) { const b = ctx.createBufferSource(), l = ctx.createBiquadFilter(), m = ctx.createGain(), w = ctx.createOscillator(), wg = ctx.createGain(); b.buffer = nb; b.loop = true; l.type = type; l.frequency.value = f; l.Q.value = q; m.gain.value = g; w.frequency.value = sp * rnd(.85, 1.15); wg.gain.value = g * much * .8; w.connect(wg); wg.connect(m.gain); b.connect(l); l.connect(m); m.connect(v); b.start(at, Math.random() * 3); w.start(at); ns.push(b, w); }
    (HUM[name] || []).forEach((f, i) => { const o = ctx.createOscillator(), m = ctx.createGain(); o.frequency.value = f; m.gain.value = i ? .008 : .014; o.connect(m); m.connect(v); o.start(at); ns.push(o); }); air = { name, v, ns };
  };
  /* up: the same tune, some half tones higher or lower, so that two pages do not sound the same */
  const music = (name, fade = 2.5, o = {}) => {
    if (!ctx) return; const T = name && TUNES[name], up = o.up || 0; breathe(T ? o.air || T.air || '' : '', Math.max(1, fade)); if (tune && T && tune.name === name && tune.up === up) return; const at = ctx.currentTime; if (tune) { const b = tune.bus; b.gain.cancelScheduledValues(at); b.gain.setValueAtTime(b.gain.value, at); b.gain.linearRampToValueAtTime(.0001, at + fade); setTimeout(() => b.disconnect(), fade * 1000 + 300); } clearInterval(timer); tune = null; if (!T) return;
    const bus = ctx.createGain(); bus.gain.setValueAtTime(.0001, at); bus.gain.linearRampToValueAtTime(T.g || 1, at + 3); bus.connect(mus); tune = { name, up, bus, i: 0, call: 1, next: at + .15 }; bar(); timer = setInterval(() => { if (tune && ctx.state === 'running' && tune.next - ctx.currentTime < 2.5) bar(); }, 500);
  };
  /* one soft sound that fits a moment of the story */
  const moment = text => { if (!ctx || !on) return; const t = String(text).toLowerCase(), later = (d, f) => setTimeout(f, d * 1000); S.page(); later(.25, () => /bomb|burn|fire|explo|destroy|ash/.test(t) ? S.boom(.26) : /throne|crown|warmaster|emperor is|father/.test(t) ? S.choir([50, 57, 62], 4, .05) : /warp|daemon|chaos|gods/.test(t) ? S.choir([45, 46, 52], 4, .045) : /war|battle|fight|attack|siege|kill|dies|death|duel/.test(t) ? (S.drum(.4), later(.55, () => S.drum(.3))) : /ship|fleet|fly|flies|travel/.test(t) ? S.whoosh(1.7, .15) : S.bell(62, .1)); };
  const set = v => { on = v; try { localStorage.setItem(KEY, v ? '1' : '0'); } catch {} if (out) { const at = ctx.currentTime; out.gain.cancelScheduledValues(at); out.gain.setValueAtTime(Math.max(.0001, out.gain.value), at); out.gain.linearRampToValueAtTime(v ? LOUD : .0001, at + .35); } if (v && ctx) ctx.resume(); };
  document.addEventListener('visibilitychange', () => { if (!ctx || !tune) return; document.hidden ? ctx.suspend() : ctx.resume(); });
  return { init, bed, hush, tone, noise, ...S, moment, music, set, bar, _next: () => tune ? tune.next : 1e9, get on() { return on; }, get tune() { return tune?.name || ''; }, get air() { return air?.name || ''; }, pause: () => { if (!tune) ctx?.suspend(); }, resume: () => ctx?.resume(), get ctx() { return ctx; }, get out() { return out; } };
})();
