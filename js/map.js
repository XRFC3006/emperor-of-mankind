/* The map: a painted galaxy that moves. Markers are real buttons with small turning planets, the light and the ships are drawn on top.
   Chart.mount(box, { sel, old, on(id) }) puts it into a box. Chart.go(from, to) sends a ship. */
const Chart = (() => {
  const TAU = Math.PI * 2, still = matchMedia('(prefers-reduced-motion:reduce)').matches, W = 1600, H = 1000, top = () => WORLDS.filter(w => !w.in), by = id => WORLDS.find(w => w.id === id), root = w => w.in ? by(w.in) : w;
  const rng = s => () => { s |= 0; s = s + 0x6D2B79F5 | 0; let t = Math.imul(s ^ s >>> 15, 1 | s); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
  const RIFT = [[.255, .165], [.33, .255], [.42, .265], [.5, .33], [.58, .3], [.67, .26], [.76, .345], [.86, .32], [.93, .245], [1.02, .27]];
  const curve = (P, t) => { const n = P.length - 1, i = Math.min(n - 1, Math.floor(t * n)), u = t * n - i, p = k => P[Math.max(0, Math.min(n, k))], f = k => { const a = p(i - 1)[k], b = p(i)[k], c = p(i + 1)[k], d = p(i + 2)[k]; return .5 * (2 * b + (c - a) * u + (2 * a - 5 * b + 4 * c - d) * u * u + (3 * b - a - 3 * c + d) * u ** 3); }; return [f(0), f(1)]; };
  let sky;
  /* the galaxy itself, painted once: dust, arms, stars, borders */
  const paint = () => {
    if (sky) return sky; sky = document.createElement('canvas'); sky.width = W; sky.height = H; const g = sky.getContext('2d'), r = rng(41), puff = (x, y, a, b, c, o, rot = 0) => { g.save(); g.translate(x, y); g.rotate(rot); g.scale(a, b); const d = g.createRadialGradient(0, 0, 0, 0, 0, 1); d.addColorStop(0, `rgba(${c},${o})`); d.addColorStop(.5, `rgba(${c},${o * .4})`); d.addColorStop(1, `rgba(${c},0)`); g.fillStyle = d; g.fillRect(-1, -1, 2, 2); g.restore(); };
    g.fillStyle = '#05040a'; g.fillRect(0, 0, W, H); for (let i = 0; i < 1500; i++) { g.globalAlpha = r() * .5; g.fillStyle = '#cdd6ff'; const s = r() < .04 ? 2 : 1; g.fillRect(r() * W, r() * H, s, s); } g.globalAlpha = 1;
    const cx = W * .5, cy = H * .5, arm = (a, u, w) => { const q = a + u * 4.6 + w / (u + .25), R = u ** .86; return [cx + Math.cos(q) * R * W * .5, cy + Math.sin(q) * R * H * .5]; }; g.globalCompositeOperation = 'lighter';
    puff(cx, cy, W * .54, H * .54, '46,38,92', .5); puff(cx, cy, W * .3, H * .28, '150,90,60', .4); puff(cx, cy, W * .13, H * .12, '255,214,150', .75); puff(cx, cy, W * .045, H * .045, '255,244,216', .7);
    const A = [0, Math.PI, Math.PI * .5, Math.PI * 1.5]; for (let i = 0; i < 560; i++) { const u = .1 + r() ** .8 * .9, k = i % 4, [x, y] = arm(A[k], u, (r() - .5) * .2), c = ['66,92,190', '118,72,170', '60,128,170', '150,84,120'][(r() * 4) | 0], s = 26 + r() * 74; puff(x, y, s * 1.5, s * .85, c, .055 + r() * .07, u * 4.6 + A[k] + 1.6); }
    for (let i = 0; i < 9500; i++) { const u = r() ** .7, [x, y] = arm(A[(r() * 4) | 0], .04 + u * .96, (r() + r() + r() - 1.5) * .3), h = r(); g.globalAlpha = .25 + r() * .75; g.fillStyle = h < .55 ? '#dfe6ff' : h < .8 ? '#ffe2b0' : h < .93 ? '#9ab8ff' : '#ff9ac0'; const s = r() < .03 ? 2.4 : r() < .3 ? 1.5 : 1; g.fillRect(x, y, s, s); } g.globalAlpha = 1; g.globalCompositeOperation = 'source-over';
    for (let i = 0; i < 150; i++) { const u = .2 + r() * .7, [x, y] = arm(A[i % 4] + .32, u, (r() - .5) * .1), s = 20 + r() * 50; puff(x, y, s * 1.7, s * .5, '4,3,9', .3, u * 4.6 + A[i % 4] + 1.9); }
    /* borders of the five parts */
    g.strokeStyle = '#ffd98a'; g.globalAlpha = .34; g.lineWidth = 1.6; g.setLineDash([3, 9]); g.beginPath(); g.ellipse(W * .335, H * .56, W * .135, H * .165, 0, 0, TAU); g.stroke(); for (const [a, b, c, d] of [[.206, .51, .0, .33], [.24, .676, .09, 1], [.452, .64, .56, 1], [.405, .417, .505, 0]]) { g.beginPath(); g.moveTo(a * W, b * H); g.quadraticCurveTo((a + c) / 2 * W + 20, (b + d) / 2 * H - 10, c * W, d * H); g.stroke(); } g.setLineDash([]); g.globalAlpha = 1; return sky;
  };
  let box, inner, cv, g, raf = 0, prev = 0, t = 0, trips = [], waves = [], opt = {}, old = false, rift = 1, wanted = [], zoom = 1;
  const size = () => { cv.width = Math.min(W, Math.round(inner.clientWidth)); cv.height = Math.round(cv.width * H / W); };
  const dotted = {}, dot = c => dotted[c] ||= (() => { const k = document.createElement('canvas'); k.width = k.height = 64; const q = k.getContext('2d'), d = q.createRadialGradient(32, 32, 0, 32, 32, 32); d.addColorStop(0, c + 'ff'); d.addColorStop(.25, c + '88'); d.addColorStop(1, c + '00'); q.fillStyle = d; q.fillRect(0, 0, 64, 64); return k; })();
  const glow = (x, y, r, c, a = 1) => { g.globalAlpha = Math.max(0, Math.min(1, a)); g.drawImage(dot(c), x - r, y - r, r * 2, r * 2); g.globalAlpha = 1; };
  const bend = (a, b, u) => { const mx = (a.x + b.x) / 2 + (b.y - a.y) * .22, my = (a.y + b.y) / 2 - (b.x - a.x) * .22, v = 1 - u; return [v * v * a.x + 2 * v * u * mx + u * u * b.x, v * v * a.y + 2 * v * u * my + u * u * b.y]; };
  const go = (from, to, big = true, c = '#ffd98a') => { const a = by(from) && root(by(from)), b = by(to) && root(by(to)); if (!a || !b || a === b) { if (b) waves.push([b, 0, b.c]); return; } trips.push({ a, b, u: 0, d: big ? .9 : 4 + Math.random() * 4, big, c }); };
  const frame = now => {
    raf = 0; if (!box?.isConnected) return; const dt = Math.max(0, Math.min(.05, (now - prev) / 1000)); prev = now; raf = requestAnimationFrame(frame); const q = box.getBoundingClientRect(); if (q.bottom < 0 || q.top > innerHeight) return; if (!still) t += dt; const w = cv.width, h = cv.height; g.clearRect(0, 0, w, h); g.globalCompositeOperation = 'lighter'; rift += ((old ? 0 : 1) - rift) * Math.min(1, dt * 2.4);
    /* the light of Terra, a ring every few seconds */
    const T = by('terra'); for (let i = 0; i < 3; i++) { const u = (t * .16 + i / 3) % 1; g.globalAlpha = (1 - u) * .42; g.strokeStyle = '#ffd98a'; g.lineWidth = w * .0016; g.beginPath(); g.ellipse(T.x * w, T.y * h, u * w * .3, u * w * .3 * .92, 0, 0, TAU); g.stroke(); } g.globalAlpha = 1; glow(T.x * w, T.y * h, w * .05 * (1 + .06 * Math.sin(t * 2)), '#ffcf7a', .8);
    /* the Eye, and today the Great Rift */
    const e = by('eye'), big = w * (.034 + rift * .02); for (let i = 0; i < 44; i++) { const u = i / 44, a = u * 9 - t * (.9 - u * .5), r = u * big; glow(e.x * w + Math.cos(a) * r * 1.25, e.y * h + Math.sin(a) * r * .8, w * .011, i % 3 ? '#ff6ad0' : '#a04cff', .65 * (1 - u * .7)); }
    if (rift > .02) { const L = []; for (let i = 0; i <= 90 * rift; i++) { const u = i / 90, [x, y] = curve(RIFT, u); L.push([x * w, y * h]); if (i % 2 === 0) glow(x * w, y * h, w * (.026 + .012 * Math.sin(i * 1.3 + t * 1.7)), i % 4 ? '#ff5ac8' : '#8a4cff', .3); } for (let k = 0; k < 4; k++) { g.beginPath(); L.forEach(([x, y], i) => { const o = (Math.sin(i * 1.7 + k * 5 + t * (4 + k)) + Math.sin(i * .6 + k * 2 - t * 2)) * w * .0032 * (1 + k * .7); i ? g.lineTo(x, y + o) : g.moveTo(x, y + o); }); g.strokeStyle = k < 1 ? '#fff' : '#ff9ae0'; g.globalAlpha = k < 1 ? .75 : .3; g.lineWidth = w * (k < 1 ? .0018 : .001); g.stroke(); } g.globalAlpha = 1; }
    /* small ships on their way, and the one that you have sent */
    if (!still && Math.random() < dt * .8 && trips.length < 9) { const l = top(), a = l[Math.random() * l.length | 0], b = Math.random() < .5 ? T : l[Math.random() * l.length | 0]; if (a !== b) go(a.id, b.id, false, Math.random() < .7 ? '#ffe2a8' : '#a8d0ff'); }
    for (const s of trips) { s.u += dt / s.d; const n = s.big ? 26 : 12; for (let i = 0; i < n; i++) { const u = Math.min(1, s.u) - i * (s.big ? .016 : .006); if (u < 0) break; const [x, y] = bend(s.a, s.b, s.big ? u * u * (3 - 2 * u) : u); glow(x * w, y * h, w * (s.big ? .012 : .0042) * (1 - i / n), s.c, (s.big ? 1 : .7) * (1 - i / n)); } if (s.u >= 1 && s.big) waves.push([s.b, 0, s.b.c]); } trips = trips.filter(s => s.u < 1);
    for (const v of waves) { v[1] += dt * 1.5; const u = v[1]; for (const k of [1, .6]) { g.globalAlpha = Math.max(0, 1 - u) * .9; g.strokeStyle = v[2]; g.lineWidth = w * .003 * (1 - u) + .5; g.beginPath(); g.arc(v[0].x * w, v[0].y * h, w * .05 * u * k + w * .012, 0, TAU); g.stroke(); } g.globalAlpha = 1; } waves = waves.filter(v => v[1] < 1);
    /* old battlefields still flicker */
    if (!still) for (const m of WORLDS) if (!m.in && m.f.includes('war') && Math.sin(t * 1.7 + m.x * 90) > .93) glow(m.x * w + Math.sin(t * 31 + m.y * 50) * w * .012, m.y * h + Math.cos(t * 23) * w * .01, w * .008, '#ff9a5a', .8);
    g.globalCompositeOperation = 'source-over';
  };
  const mount = (el, o) => {
    box = el; opt = o; old = !!o.old; trips = []; waves = []; rift = old ? 0 : 1; const base = paint();
    el.innerHTML = `<div class="mapin"><canvas class="mapbg" aria-hidden="true"></canvas><canvas class="mapfx" aria-hidden="true"></canvas>${SEGMENTS.map(s => `<span class="seg-n" style="left:${s[1] * 100}%;top:${s[2] * 100}%">${s[0]}</span>`).join('')}${top().map(w => `<button type="button" class="wm${w.big ? ' big' : ''}" id="wm-${w.id}" data-w="${w.id}" style="left:${w.x * 100}%;top:${w.y * 100}%;--k:${w.c}"><canvas aria-hidden="true"></canvas><span>${w.name.replace(/^The /, '')}</span></button>`).join('')}</div>`;
    inner = el.firstChild; const bg = inner.querySelector('.mapbg'); bg.width = W; bg.height = H; bg.getContext('2d').drawImage(base, 0, 0); cv = inner.querySelector('.mapfx'); g = cv.getContext('2d'); size(); cancelAnimationFrame(raf); prev = performance.now(); raf = requestAnimationFrame(frame);
    /* small planets, one after another so that nothing stops */
    wanted = top().slice(); const next = () => { const w = wanted.shift(); if (!w || !inner.isConnected) return; Globe.draw(inner.querySelector(`#wm-${w.id} canvas`), w, 1); requestAnimationFrame(next); }; next();
    /* pull the map with the mouse. On a phone the finger does it by itself */
    let d = null; el.onpointerdown = e => { if (e.pointerType === 'mouse' && e.button === 0) d = [e.clientX, e.clientY, el.scrollLeft, el.scrollTop, 0]; }; el.onpointermove = e => { if (!d) return; const x = e.clientX - d[0], y = e.clientY - d[1]; if (Math.hypot(x, y) > 5) d[4] = 1; el.scrollLeft = d[2] - x; el.scrollTop = d[3] - y; }; el.onpointerup = el.onpointerleave = () => { const moved = d?.[4]; d = null; if (moved) { el.dataset.moved = 1; setTimeout(() => delete el.dataset.moved, 60); } }; el.onclick = e => { const b = e.target.closest('[data-w]'); if (b && !el.dataset.moved) o.on(b.dataset.w); };
  };
  /* at the smallest size the whole galaxy fits into the box */
  const fit = () => { inner.style.width = Math.round(Math.min(box.clientWidth, box.clientHeight * W / H) * zoom) + 'px'; };
  const setZoom = (z, id) => { if (!inner) return; const cx = (box.scrollLeft + box.clientWidth / 2) / inner.clientWidth, cy = (box.scrollTop + box.clientHeight / 2) / inner.clientHeight; zoom = Math.max(1, Math.min(4, z)); fit(); size(); const w = id && by(id) && root(by(id)); box.scrollLeft = (w ? w.x : cx) * inner.clientWidth - box.clientWidth / 2; box.scrollTop = (w ? w.y : cy) * inner.clientHeight - box.clientHeight / 2; return zoom; };
  addEventListener('resize', () => { if (inner?.isConnected) { fit(); size(); } });
  return { mount, go, setZoom, get zoom() { return zoom; }, setOld(v) { old = v; }, by, root, top };
})();
