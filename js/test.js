/* Scoring for the personality test.
   1. add up the trait points of all answers  2. compare each trait with a crowd of simulated people
   3. measure how close the profile points to each character  4. correct for characters that are easy to hit */
const Test = (() => {
  const KEYS = Object.keys(TT), Q = QUESTIONS.flat(), N = Q.length;
  const parse = s => { const v = KEYS.map(() => 0); for (const w of s.split(' ').filter(Boolean)) v[KEYS.indexOf(w[0])] += +w.slice(1); return v; };
  const OPT = Q.map(q => q.slice(1).map(o => parse(o[1])));
  const mean = T => KEYS.map((_, k) => T.reduce((a, t) => a + t[k], 0) / T.length);
  const raw = TYPES.map(t => parse(t.v)), mid = mean(raw), VEC = raw.map(v => { const c = v.map((x, k) => x - mid[k] * .8), l = Math.hypot(...c); return c.map(x => x / l); });
  let sd = 9; const rnd = () => { sd = sd * 16807 % 2147483647; return sd / 2147483647; }, gauss = () => Math.sqrt(-2 * Math.log(rnd() + 1e-9)) * Math.cos(6.2832 * rnd());
  const sum = a => { const v = KEYS.map(() => 0); a.forEach((o, i) => { if (o != null) OPT[i][o].forEach((x, k) => v[k] += x); }); return v; };
  /* a simulated person: a hidden character, most people a little nicer than average, and some noise */
  const tilt = { C: .45, D: .3, H: .3, G: -.3, R: -.15 };
  const person = () => { const h = KEYS.map(k => gauss() + (tilt[k] || 0)); return OPT.map(os => { let b = 0, m = -1e9; os.forEach((o, i) => { const s = o.reduce((a, x, k) => a + x * h[k], 0) / Math.hypot(...o) + gauss() * .55; if (s > m) m = s, b = i; }); return b; }); };
  let mu, dev, cm, cd;
  const z = s => s.map((x, k) => (x - mu[k]) / dev[k]);
  const cos = u => { const l = Math.hypot(...u) || 1; return VEC.map(v => v.reduce((a, x, k) => a + x * u[k], 0) / l); };
  const crowd = () => { if (mu) return; const S = Array.from({ length: 1500 }, () => sum(person())); mu = mean(S); dev = KEYS.map((_, k) => Math.sqrt(S.reduce((a, s) => a + (s[k] - mu[k]) ** 2, 0) / S.length) || 1); const C = S.map(s => cos(z(s))); cm = TYPES.map((_, i) => C.reduce((a, c) => a + c[i], 0) / C.length); cd = TYPES.map((_, i) => Math.sqrt(C.reduce((a, c) => a + (c[i] - cm[i]) ** 2, 0) / C.length)); };
  const cdf = x => 1 / (1 + Math.exp(-1.7 * x));
  const score = ans => {
    crowd(); const u = z(sum(ans)), c = cos(u), rank = TYPES.map((t, i) => ({ t, s: (c[i] - cm[i]) / cd[i] * .6 + c[i] * 1.6, pct: Math.max(8, Math.min(99, Math.round(50 + 49 * c[i] ** 1))) })).sort((a, b) => b.s - a.s);
    const g = k => u[KEYS.indexOf(k)], loyal = g('D') + .35 * g('C') + .3 * g('H') - .75 * g('G') - .35 * g('A') - .2 * g('R');
    return { rank, u, traits: KEYS.map((k, i) => ({ k, v: Math.round(cdf(u[i]) * 100) })), loyal };
  };
  return { N, Q, score, KEYS, OPT, person, VEC };
})();
