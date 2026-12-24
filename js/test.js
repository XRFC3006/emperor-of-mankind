/* Scoring for the personality test.
   1. add up the trait points of all answers (most +, least -; the friend counts a third; a contradiction is decided by you)
   2. compare each trait with a crowd of simulated people who got the same questions   3. measure how closely the profile points to each character
   4. correct for characters that are easy to hit   5. draw the answers again 300 times to see how steady the result is */
const Test = (() => {
  const KEYS = Object.keys(TT), parse = s => { const v = KEYS.map(() => 0); for (const w of s.split(' ').filter(Boolean)) v[KEYS.indexOf(w[0])] += +w.slice(1); return v; };
  const Q = MIRROR.flat(), CH = MIRROR.map((p, c) => p.map((_, j) => MIRROR.slice(0, c).reduce((a, x) => a + x.length, 0) + j)), SIZE = 8, N = STAGES.length * SIZE, LEAST = 24;
  const kind = q => q.m ? 'two' : q.l ? 'line' : q.p ? 'pic' : 'ask', opts = q => q.m || q.o || [];
  /* a line has four places: 0 and 3 are strong, 1 and 2 are half */
  const OPT = Q.map(q => q.l ? [1, .5, -.5, -1].map(k => parse(q.w[k > 0 ? 0 : 1]).map(x => x * Math.abs(k))) : opts(q).map(o => parse(o[1])));
  const valid = (i, a) => Number.isInteger(a) && !!Q[i] && (Q[i].m ? a >= 0 && a < 16 && (a >> 2) !== (a & 3) : a >= 0 && a < OPT[i].length);
  const points = (i, a) => Q[i].m ? OPT[i][a >> 2].map((x, k) => (x - OPT[i][a & 3][k]) * .8) : OPT[i][a];
  const mean = T => KEYS.map((_, k) => T.reduce((a, t) => a + t[k], 0) / T.length), raw = TYPES.map(t => parse(t.v)), mid = mean(raw), VEC = raw.map(v => { const c = v.map((x, k) => x - mid[k] * .8), l = Math.hypot(...c); return c.map(x => x / l); });
  const maker = s => () => { s = s * 16807 % 2147483647; return s / 2147483647; }, scale = (v, w) => v.map(x => x * w), add = (v, p) => { for (let k = 0; k < v.length; k++) v[k] += p[k]; return v; };
  /* s: { ids: [...], a: { id: answer }, fr: { id: friend }, re: [{ x, y, win }] } becomes a list of points */
  const list = s => { const L = []; for (const i of s.ids) { const a = s.a[i]; if (a == null) continue; const f = s.fr?.[i]; L.push({ i, p: f != null && f !== a ? add(scale(points(i, a), .68), scale(points(i, f), .4)) : scale(points(i, a), f != null ? 1.15 : 1) }); } for (const r of s.re || []) if (r.win != null) { const w = r.win, o = w === r.x ? r.y : r.x; L.push({ i: w, p: add(scale(points(w, s.a[w]), .7), scale(points(o, s.a[o]), -.5)) }); } return L; };
  const tilt = { C: .45, D: .3, H: .3, G: -.2, R: -.15 }, cache = new Map();
  const answer = (h, noise, ids, g) => ids.map(i => { const s = OPT[i].map(o => o.reduce((a, x, k) => a + x * h[k], 0) / (Math.hypot(...o) || 1) + g() * noise), hi = s.indexOf(Math.max(...s)); return Q[i].m ? hi * 4 + s.indexOf(Math.min(...s)) : hi; });
  const gen = seed => { const r = maker(seed), g = () => Math.sqrt(-2 * Math.log(r() + 1e-9)) * Math.cos(6.2832 * r()); return { r, g }; };
  const cos = u => { const l = Math.hypot(...u) || 1; return VEC.map(v => v.reduce((a, x, k) => a + x * u[k], 0) / l); };
  const crowd = ids => { const key = ids.slice().sort((a, b) => a - b).join(); if (cache.has(key)) return cache.get(key); const { g } = gen(9), S = Array.from({ length: 700 }, () => { const h = KEYS.map(k => g() + (tilt[k] || 0)), a = answer(h, .7, ids, g); return ids.reduce((v, i, n) => add(v, points(i, a[n])), KEYS.map(() => 0)); }), mu = mean(S), dev = KEYS.map((_, k) => Math.sqrt(S.reduce((a, s) => a + (s[k] - mu[k]) ** 2, 0) / S.length) || 1), z = s => s.map((x, k) => (x - mu[k]) / dev[k]), C = S.map(s => cos(z(s))), cm = TYPES.map((_, i) => C.reduce((a, c) => a + c[i], 0) / C.length), cd = TYPES.map((_, i) => Math.sqrt(C.reduce((a, c) => a + (c[i] - cm[i]) ** 2, 0) / C.length) || 1), o = { mu, dev, z, cm, cd }; if (cache.size > 40) cache.clear(); cache.set(key, o); return o; };
  const fit = (c, w) => c.map((x, i) => (x - w.cm[i]) / w.cd[i] * .6 + x * 1.6), cdf = x => 1 / (1 + Math.exp(-1.7 * x));
  const done = s => s.ids.filter(i => s.a[i] != null);
  const score = s => {
    const ids = done(s), w = crowd(ids), L = list(s), u = w.z(L.reduce((v, x) => add(v, x.p), KEYS.map(() => 0))), c = cos(u), f = fit(c, w), rank = TYPES.map((t, i) => ({ t, i, s: f[i], pct: Math.max(8, Math.min(99, Math.round(50 + 49 * c[i]))) })).sort((a, b) => b.s - a.s);
    const g = k => u[KEYS.indexOf(k)], loyal = g('D') + .35 * g('C') + .3 * g('H') - .75 * g('G') - .35 * g('A') - .2 * g('R'); return { rank, u, traits: KEYS.map((k, i) => ({ k, v: Math.round(cdf(u[i]) * 100) })), loyal, dev: w.dev };
  };
  const steady = s => { const ids = done(s), w = crowd(ids), top = score(s).rank[0].i, r = maker(77), P = list(s).map(x => x.p); let n = 0; for (let b = 0; b < 300; b++) { const v = KEYS.map(() => 0); for (let i = 0; i < P.length; i++) add(v, P[Math.floor(r() * P.length)]); const f = fit(cos(w.z(v)), w); if (f.indexOf(Math.max(...f)) === top) n++; } return Math.round(n / 3); };
  /* the questions of a chapter. From the third on: those that separate your nearest candidates */
  const choose = (c, s, seed) => {
    const { r } = gen(seed * 13 + c * 101 + 1), mix = a => a.map(x => [r(), x]).sort((x, y) => x[0] - y[0]).map(x => x[1]); let L = CH[c].slice(); if (L.length > SIZE) {
      const near = score(s).rank.slice(0, 7).map(x => VEC[x.i]), worth = i => { const P = near.map(v => { const e = OPT[i].map(o => Math.exp(2.1 * o.reduce((a, x, k) => a + x * v[k], 0))), t = e.reduce((a, b) => a + b, 0); return e.map(x => x / t); }), H = p => -p.reduce((a, x) => a + (x > 1e-9 ? x * Math.log(x) : 0), 0), M = P[0].map((_, j) => P.reduce((a, p) => a + p[j], 0) / P.length); return H(M) - P.reduce((a, p) => a + H(p), 0) / P.length + r() * .02; };
      const best = k => L.filter(i => kind(Q[i]) === k).map(i => [worth(i) + (Q[i].friend ? 9 : 0), i]).sort((a, b) => b[0] - a[0]).map(x => x[1]); L = [...best('ask').slice(0, 5), ...best('line').slice(0, 1), ...best('pic').slice(0, 1), ...best('two').slice(0, 1)];
    }
    const pic = L.filter(i => kind(Q[i]) === 'pic'), rest = mix(L.filter(i => kind(Q[i]) !== 'pic')); const f = rest.findIndex(i => kind(Q[i]) === 'ask'); [rest[0], rest[f]] = [rest[f], rest[0]]; rest.splice(3, 0, ...pic); return rest;
  };
  /* two answers that pull hard in opposite directions. says(i, a) is what you said */
  const clash = s => { const ids = done(s).filter(i => !Q[i].m && !(s.re || []).some(r => r.x === i || r.y === i)), now = ids.slice(-SIZE); let best = null; for (const y of now) for (const x of ids) { if (x === y || ids.indexOf(x) >= ids.indexOf(y)) continue; const a = points(x, s.a[x]), b = points(y, s.a[y]), d = a.reduce((t, v, k) => t + Math.min(0, v * b[k]), 0) + .25 * a.reduce((t, v, k) => t + Math.max(0, v * b[k]), 0); if (d <= -3 && (!best || d < best.d)) best = { x, y, d, k: KEYS[a.reduce((m, v, k) => v * b[k] < a[m] * b[m] ? k : m, 0)] }; } return best; };
  const says = (i, a) => Q[i].l ? Q[i].l[a < 2 ? 0 : 1] : Q[i].m ? Q[i].m[a >> 2][0] : opts(Q[i])[a][0], asks = i => Q[i].h || Q[i].p || 'Which of these is closer to you?', friend = (i, a) => Q[i].f.o[a], count = s => done(s).length;
  /* the answers that pointed most clearly to one character */
  const proof = (s, t) => { const V = VEC[TYPES.indexOf(t)], w = crowd(done(s)); return done(s).map(i => ({ i, a: s.a[i], v: points(i, s.a[i]).reduce((t2, x, k) => t2 + x * V[k] / w.dev[k], 0) })).sort((a, b) => b.v - a.v); };
  return { N, SIZE, LEAST, CH, Q, kind, opts, OPT, valid, score, steady, choose, clash, says, asks, friend, count, proof, points, KEYS, VEC, answer, gen };
})();
