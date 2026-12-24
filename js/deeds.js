/* The five numbers on the first page. Every picture shows exactly the number that stands under it: 50 strokes, 20 lights, 18 in two camps, 100 strokes, 1,000 sparks */
const MOREN = globalThis.MORE ||= [];
MOREN.push(() => {
  const TAU = Math.PI * 2, still = matchMedia('(prefers-reduced-motion:reduce)').matches, ease = p => 1 - (1 - p) ** 3, clamp = x => Math.max(0, Math.min(1, x));
  const rnd = s => () => { s |= 0; s = s + 0x6D2B79F5 | 0; let t = Math.imul(s ^ s >>> 15, 1 | s); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
  const spot = {}, dot = c => spot[c] ||= (() => { const k = document.createElement('canvas'); k.width = k.height = 64; const q = k.getContext('2d'), d = q.createRadialGradient(32, 32, 0, 32, 32, 32); d.addColorStop(0, c + 'ff'); d.addColorStop(.3, c + '77'); d.addColorStop(1, c + '00'); q.fillStyle = d; q.fillRect(0, 0, 64, 64); return k; })();
  const glow = (g, x, y, r, c, a = 1) => { g.globalAlpha = clamp(a); g.drawImage(dot(c), x - r, y - r, r * 2, r * 2); g.globalAlpha = 1; };
  const LOST = [1, 10], BAD = [2, 3, 7, 11, 13, 14, 15, 16, 19]; /* the numbers of the Legions, counted from 0: II and XI are erased, nine are traitors */
  const DRAW = {
    /* a clock of 50 strokes, a thousand years each */
    years(g, W, H, t, p) {
      const x = W / 2, y = H * .96, R = Math.min(W * .47, H * .9); for (let i = 0; i < 50; i++) { const on = p * 50 > i, a = Math.PI + (i + .5) / 50 * Math.PI, now = i === 9, on2 = i >= 40, l = now ? .52 : i % 5 ? .72 : .66, k = on ? 1 : .12; g.globalAlpha = k * (now ? 1 : on2 ? .85 + .15 * Math.sin(t * 3 + i) : .75); g.strokeStyle = now ? '#ffffff' : on2 ? '#ff9a3c' : '#ffcf7a'; g.lineWidth = now ? 4 : 2.6; g.beginPath(); g.moveTo(x + Math.cos(a) * R * l, y + Math.sin(a) * R * l); g.lineTo(x + Math.cos(a) * R, y + Math.sin(a) * R); g.stroke(); if (now && on) glow(g, x + Math.cos(a) * R, y + Math.sin(a) * R, 16, '#ffffff', .6 + .4 * Math.sin(t * 2.4)); }
      g.globalAlpha = 1; const a = Math.PI + clamp(p) * Math.PI; g.strokeStyle = '#fff2c8'; g.lineWidth = 2; g.beginPath(); g.moveTo(x, y); g.lineTo(x + Math.cos(a) * R * .56, y + Math.sin(a) * R * .56); g.stroke(); glow(g, x, y, R * .3, '#ffb84a', .7);
    },
    /* twenty lights around one. Two are only empty rings */
    sons(g, W, H, t, p) {
      const x = W / 2, y = H * .53, R = Math.min(W * .4, H * .4); glow(g, x, y, H * .36, '#ffb84a', .55 + .15 * Math.sin(t * 1.6)); glow(g, x, y, H * .09, '#fff6dc', 1);
      for (let i = 0; i < 20; i++) { const q = ease(clamp(p * 2.2 - i * .06)), a = i / 20 * TAU - Math.PI / 2 + t * .06, r = R * q, X = x + Math.cos(a) * r * 1.35, Y = y + Math.sin(a) * r; if (q <= 0) continue; if (LOST.includes(i)) { g.globalAlpha = .55; g.strokeStyle = '#a99c8c'; g.lineWidth = 1.6; g.setLineDash([3, 3]); g.beginPath(); g.arc(X, Y, 6, 0, TAU); g.stroke(); g.setLineDash([]); g.globalAlpha = 1; } else { glow(g, X, Y, 17 + 3 * Math.sin(t * 2 + i * 1.7), '#ffcf7a', q); glow(g, X, Y, 6, '#ffffff', q); } }
    },
    /* the same sons: nine go over, and between the two camps something is burning */
    war(g, W, H, t, p) {
      const L = Array.from({ length: 20 }, (_, i) => i).filter(i => !LOST.includes(i)); let b = 0, o = 0; const mid = W / 2, fall = clamp(p * 1.6 - .5);
      for (const i of L) { const bad = BAD.includes(i), k = bad ? b++ : o++, col = k % 3, row = (k / 3) | 0, x1 = mid + (bad ? 1 : -1) * W * (.13 + col * .12), y1 = H * (.26 + row * .26), a = i / 20 * TAU, x0 = mid + Math.cos(a) * W * .17, y0 = H * .52 + Math.sin(a) * H * .27, q = ease(clamp(fall * 1.6 - (bad ? b : o) * .05)), X = x0 + (x1 - x0) * q + (q > .95 ? Math.sin(t * 1.3 + i) * 1.5 : 0), Y = y0 + (y1 - y0) * q; glow(g, X, Y, bad ? 18 + 4 * Math.sin(t * 5 + i) : 17, bad && q > .3 ? '#ff3a24' : '#ffcf7a', clamp(p * 4)); glow(g, X, Y, 6, bad && q > .3 ? '#ffd0c0' : '#ffffff', clamp(p * 4)); }
      if (fall > .4) { g.globalAlpha = clamp((fall - .4) * 2) * (.6 + .4 * Math.sin(t * 9)); g.strokeStyle = '#ff8a4a'; g.lineWidth = 2; g.beginPath(); for (let k = 0; k <= 12; k++) { const y = H * (.1 + k / 12 * .82), x = mid + Math.sin(k * 2.7 + Math.floor(t * 6) * 1.9) * 6; k ? g.lineTo(x, y) : g.moveTo(x, y); } g.stroke(); g.globalAlpha = 1; }
    },
    /* a hundred strokes, a century each, scratched into a wall in groups of five */
    throne(g, W, H, t, p) {
      const n = p * 100, gw = W * .84 / 10, x0 = W * .08, rh = H * .36; g.lineCap = 'round'; for (let i = 0; i < 100; i++) { const u = clamp(n - i); if (u <= 0) break; const q = (i / 5) | 0, k = i % 5, X = x0 + (q % 10) * gw + gw * .12, Y = H * .14 + ((q / 10) | 0) * H * .42, w = i * 7.31 % 1; g.globalAlpha = .55 + .35 * w; g.strokeStyle = i > 97 ? '#fff2c8' : '#e8b45c'; g.lineWidth = 2; g.beginPath(); if (k < 4) { const x = X + k * gw * .17; g.moveTo(x + w * 2, Y); g.lineTo(x + w * 2 + 1, Y + rh * u); } else { g.moveTo(X - gw * .08, Y + rh * .78); g.lineTo(X - gw * .08 + gw * .72 * u, Y + rh * (.78 - .56 * u)); } g.stroke(); } g.globalAlpha = 1;
      const i = Math.max(0, Math.min(99, Math.floor(n) - 1)), q = (i / 5) | 0; if (p < 1) glow(g, x0 + (q % 10) * gw + gw * .4, H * .14 + ((q / 10) | 0) * H * .42 + rh * .5, 22, '#ffcf7a', .9); else glow(g, W * (.5 + .42 * Math.sin(t * .22)), H * (.5 + .3 * Math.sin(t * .31)), H * .5, '#ff9a3c', .16);
    },
    /* a thousand sparks. They rise into the light and go out, and there are always a thousand of them */
    souls: (() => { const r = rnd(12), S = Array.from({ length: 1000 }, () => [r(), r(), .05 + r() * .09, r() * TAU]); return (g, W, H, t, p) => { const x = W / 2, y = H * .2; glow(g, x, y, H * .5, '#cfe4ff', .4 + .12 * Math.sin(t * 2.1)); glow(g, x, y, H * .13, '#ffffff', 1); const n = Math.round(p * 1000); g.fillStyle = '#e6f0ff'; for (let i = 0; i < n; i++) { const [a, b, v, w] = S[i], u = (b + t * v) % 1, q = u * u, X = a * W + (x - a * W) * q + Math.sin(t + w) * 2 * (1 - u), Y = H * 1.02 + (y - H * 1.02) * u, s = 1 + (i % 7 === 0 ? .8 : 0); g.globalAlpha = u > .93 ? (1 - u) / .07 : .35 + .5 * Math.abs(Math.sin(w + t * 1.7)); g.fillRect(X, Y, s, s); } g.globalAlpha = 1; }; })()
  };
  let raf = 0, eye; const live = new Map();
  const size = c => { const k = Math.min(devicePixelRatio || 1, 1.6), w = c.clientWidth, h = c.clientHeight; if (c.width !== Math.round(w * k)) { c.width = Math.round(w * k); c.height = Math.round(h * k); } const g = c.getContext('2d'); g.setTransform(k, 0, 0, k, 0, 0); g.clearRect(0, 0, w, h); g.globalCompositeOperation = 'lighter'; return [g, w, h]; };
  const count = (c, p) => { const b = c.parentNode.querySelector('b'), full = b.dataset.n, n = +full.replace(/\D/g, ''); b.textContent = p >= 1 ? full : Math.round(n * ease(p)).toLocaleString('en-US'); };
  const tick = now => { raf = 0; for (const [c, s] of live) { if (!c.isConnected) { live.delete(c); continue; } if (!s.on) continue; s.t += Math.min(.05, (now - (s.at || now)) / 1000); s.at = now; const p = clamp(s.t / 2.6), [g, w, h] = size(c); if (w) DRAW[c.dataset.deed](g, w, h, s.t, ease(p)); if (!s.done) { count(c, p); if (p >= 1) s.done = 1; } } if ([...live.values()].some(s => s.on)) raf = requestAnimationFrame(tick); };
  const start = () => {
    const all = [...document.querySelectorAll('[data-deed]')]; live.clear(); eye?.disconnect(); if (!all.length) return;
    if (still) { for (const c of all) { const [g, w, h] = size(c); DRAW[c.dataset.deed](g, w, h, 3, 1); } return; }
    eye = new IntersectionObserver(es => { for (const e of es) { const s = live.get(e.target); if (!s) continue; s.on = e.isIntersecting; s.at = 0; if (s.on && !s.done && !s.t) count(e.target, 0); } if (!raf) raf = requestAnimationFrame(tick); }, { threshold: .15 }); for (const c of all) { live.set(c, { t: 0, on: false }); eye.observe(c); }
  };
  return { after: key => { if (key === 'home') start(); else live.clear(); } };
});
