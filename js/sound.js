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
  const send = (n, rev) => { n.connect(out); if (rev) { const s = ctx.createGain(); s.gain.value = rev; n.connect(s); s.connect(wet); } };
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

  /* quiet music that writes itself: slow chords, now and then one note of a piano. s: seconds for a chord, k: how often a note, pulse: a far drum */
  const TUNES = {
    hall: { s: 10, k: .5, c: [[38, 45, 53, 60], [34, 46, 53, 62], [41, 48, 57, 60], [36, 43, 55, 62]] },
    mirror1: { s: 10, k: .62, c: [[38, 45, 53, 60, 64], [34, 41, 53, 57, 62], [41, 48, 52, 57, 60], [36, 43, 55, 59, 62]] },
    mirror2: { s: 10, k: .56, c: [[40, 47, 55, 59], [36, 43, 55, 59], [45, 52, 55, 60], [38, 45, 54, 57]] },
    mirror3: { s: 11, k: .5, c: [[43, 50, 58, 62], [39, 46, 55, 58], [36, 48, 55, 63], [38, 45, 57, 62]] },
    mirror4: { s: 11, k: .44, pulse: .1, c: [[36, 43, 51, 58], [32, 44, 51, 55], [41, 48, 56, 60], [31, 43, 50, 58]] },
    mirror5: { s: 12, k: .36, pulse: .12, c: [[38, 45, 50, 57], [34, 41, 50, 58], [31, 43, 50, 53], [33, 45, 49, 57]] },
    dawn: { s: 12, k: .4, c: [[38, 45, 50, 57], [36, 43, 50, 55], [34, 46, 53, 57], [38, 45, 52, 57]] },
    crusade: { s: 9, k: .5, pulse: .1, c: [[41, 48, 57, 60], [38, 45, 57, 62], [34, 46, 53, 62], [36, 48, 55, 64]] },
    heresy: { s: 10, k: .36, pulse: .14, c: [[38, 45, 53, 57], [34, 41, 50, 53], [31, 43, 46, 55], [33, 45, 49, 52]] },
    siege: { s: 9, k: .3, pulse: .18, c: [[36, 43, 51, 55], [32, 44, 48, 51], [41, 44, 48, 56], [31, 43, 47, 50]] },
    after: { s: 12, k: .5, c: [[45, 52, 57, 60], [41, 48, 57, 60], [36, 48, 55, 64], [40, 47, 55, 59]] },
    now: { s: 11, k: .4, c: [[40, 47, 54, 59], [36, 43, 52, 59], [33, 45, 52, 60], [35, 47, 54, 57]] }
  };
  const bar = () => {
    const T = TUNES[tune.name], c = T.c[tune.i++ % T.c.length], b = tune.bus, t = Math.max(0, tune.next - ctx.currentTime); tune.next = ctx.currentTime + t + T.s;
    c.forEach((n, i) => pad(n, t + i * .35, T.s * 1.42, (i ? .034 : .05) * (n > 58 ? .75 : 1), b, 480 + i * 60)); const up = c.filter(n => n > 48);
    for (let x = rnd(1.4, 3.2); x < T.s - .6; x += rnd(1.3, 3.4)) if (Math.random() < T.k) { const n = up[Math.random() * up.length | 0] + (Math.random() < .55 ? 12 : 0), f = N(n), at = ctx.currentTime + t + x; for (const [m, k, d] of [[1, 1, 3.6], [2, .16, 1.8]]) { const o = ctx.createOscillator(), v = env(.036 * k * rnd(.6, 1), .018, d, at); o.frequency.value = f * m; o.connect(v); v.connect(b); o.start(at); o.stop(at + d + .4); } }
    if (T.pulse) for (const x of [0, T.s / 2]) { const o = ctx.createOscillator(), at = ctx.currentTime + t + x, v = env(T.pulse, .02, .9, at); o.frequency.setValueAtTime(64, at); o.frequency.exponentialRampToValueAtTime(40, at + .6); o.connect(v); v.connect(b); o.start(at); o.stop(at + 1.3); }
  };
  const music = (name, fade = 2.5) => {
    if (!ctx) return; if (tune && tune.name === name) return; const at = ctx.currentTime; if (tune) { const b = tune.bus; b.gain.cancelScheduledValues(at); b.gain.setValueAtTime(b.gain.value, at); b.gain.linearRampToValueAtTime(.0001, at + fade); setTimeout(() => b.disconnect(), fade * 1000 + 300); } clearInterval(timer); tune = null; if (!name || !TUNES[name]) return;
    const bus = ctx.createGain(); bus.gain.setValueAtTime(.0001, at); bus.gain.linearRampToValueAtTime(1, at + 3); bus.connect(mus); tune = { name, bus, i: 0, next: at + .15 }; bar(); timer = setInterval(() => { if (tune && ctx.state === 'running' && tune.next - ctx.currentTime < 2.5) bar(); }, 500);
  };
  /* one soft sound that fits a moment of the story */
  const moment = text => { if (!ctx || !on) return; const t = String(text).toLowerCase(), later = (d, f) => setTimeout(f, d * 1000); S.page(); later(.25, () => /bomb|burn|fire|explo|destroy|ash/.test(t) ? S.boom(.26) : /throne|crown|warmaster|emperor is|father/.test(t) ? S.choir([50, 57, 62], 4, .05) : /warp|daemon|chaos|gods/.test(t) ? S.choir([45, 46, 52], 4, .045) : /war|battle|fight|attack|siege|kill|dies|death|duel/.test(t) ? (S.drum(.4), later(.55, () => S.drum(.3))) : /ship|fleet|fly|flies|travel/.test(t) ? S.whoosh(1.7, .15) : S.bell(62, .1)); };
  const set = v => { on = v; try { localStorage.setItem(KEY, v ? '1' : '0'); } catch {} if (out) { const at = ctx.currentTime; out.gain.cancelScheduledValues(at); out.gain.setValueAtTime(Math.max(.0001, out.gain.value), at); out.gain.linearRampToValueAtTime(v ? LOUD : .0001, at + .35); } if (v && ctx) ctx.resume(); };
  document.addEventListener('visibilitychange', () => { if (!ctx || !tune) return; document.hidden ? ctx.suspend() : ctx.resume(); });
  return { init, bed, hush, tone, noise, ...S, moment, music, set, get on() { return on; }, get tune() { return tune?.name || ''; }, pause: () => { if (!tune) ctx?.suspend(); }, resume: () => ctx?.resume(), get ctx() { return ctx; }, get out() { return out; } };
})();
