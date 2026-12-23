/* Scoring for the personality test.
   1. add up the trait points of all answers (most +, least -)  2. compare each trait with a crowd of simulated people
   3. measure how closely the profile points to each character  4. correct for characters that are easy to hit
   5. draw the questions again 300 times to see how steady the result is */
const Test = (() => {
  const KEYS = Object.keys(TT), Q = QUESTIONS.flat(), N = Q.length, SIZE = QUESTIONS[0].length;
  const parse = s => { const v = KEYS.map(() => 0); for (const w of s.split(' ').filter(Boolean)) v[KEYS.indexOf(w[0])] += +w.slice(1); return v; };
  const two = q => !!q.m, pic = q => !!q.p, opts = q => q.m || q.o || q.slice(1);
  const OPT = Q.map(q => opts(q).map(o => parse(o[1])));
  /* an answer is 0-3 (0-5 for picture questions), or for most/least questions most * 4 + least */
  const valid = (i, a) => Number.isInteger(a) && (two(Q[i]) ? a >= 0 && a < 16 && (a >> 2) !== (a & 3) : a >= 0 && a < OPT[i].length);
  const points = (i, a) => two(Q[i]) ? OPT[i][a >> 2].map((x, k) => x - OPT[i][a & 3][k]) : OPT[i][a];
  const mean = T => KEYS.map((_, k) => T.reduce((a, t) => a + t[k], 0) / T.length);
  const raw = TYPES.map(t => parse(t.v)), mid = mean(raw), VEC = raw.map(v => { const c = v.map((x, k) => x - mid[k] * .8), l = Math.hypot(...c); return c.map(x => x / l); });
  const maker = s => () => { s = s * 16807 % 2147483647; return s / 2147483647; }; let rnd = maker(9);
  const gauss = () => Math.sqrt(-2 * Math.log(rnd() + 1e-9)) * Math.cos(6.2832 * rnd());
  const add = (v, p) => { for (let k = 0; k < v.length; k++) v[k] += p[k]; return v; };
  const sum = a => a.reduce((v, x, i) => x == null ? v : add(v, points(i, x)), KEYS.map(() => 0));
  /* a simulated person: a hidden character, most people a little nicer than average, and some noise */
  const tilt = { C: .45, D: .3, H: .3, G: -.2, R: -.15 };
  const answer = (h, noise) => OPT.map((os, i) => { const s = os.map(o => o.reduce((a, x, k) => a + x * h[k], 0) / Math.hypot(...o) + gauss() * noise), hi = s.indexOf(Math.max(...s)); return two(Q[i]) ? hi * 4 + s.indexOf(Math.min(...s)) : hi; });
  const person = () => answer(KEYS.map(k => gauss() + (tilt[k] || 0)), .7);
  let mu, dev, cm, cd;
  const z = s => s.map((x, k) => (x - mu[k]) / dev[k]);
  const cos = u => { const l = Math.hypot(...u) || 1; return VEC.map(v => v.reduce((a, x, k) => a + x * u[k], 0) / l); };
  const crowd = () => { if (mu) return; rnd = maker(9); const S = Array.from({ length: 1500 }, () => sum(person())); mu = mean(S); dev = KEYS.map((_, k) => Math.sqrt(S.reduce((a, s) => a + (s[k] - mu[k]) ** 2, 0) / S.length) || 1); const C = S.map(s => cos(z(s))); cm = TYPES.map((_, i) => C.reduce((a, c) => a + c[i], 0) / C.length); cd = TYPES.map((_, i) => Math.sqrt(C.reduce((a, c) => a + (c[i] - cm[i]) ** 2, 0) / C.length)); };
  const fit = c => c.map((x, i) => (x - cm[i]) / cd[i] * .6 + x * 1.6);
  const cdf = x => 1 / (1 + Math.exp(-1.7 * x));
  const score = ans => {
    crowd(); const u = z(sum(ans)), c = cos(u), f = fit(c), rank = TYPES.map((t, i) => ({ t, s: f[i], pct: Math.max(8, Math.min(99, Math.round(50 + 49 * c[i]))) })).sort((a, b) => b.s - a.s);
    const g = k => u[KEYS.indexOf(k)], loyal = g('D') + .35 * g('C') + .3 * g('H') - .75 * g('G') - .35 * g('A') - .2 * g('R');
    return { rank, u, traits: KEYS.map((k, i) => ({ k, v: Math.round(cdf(u[i]) * 100) })), loyal };
  };
  /* how often does the same character win if the questions are drawn again at random? */
  const steady = ans => { crowd(); const top = score(ans).rank[0].t, r = maker(77), P = ans.map((a, i) => points(i, a)); let n = 0; for (let b = 0; b < 300; b++) { const v = KEYS.map(() => 0); for (let i = 0; i < N; i++) add(v, P[Math.floor(r() * N)]); const f = fit(cos(z(v))); if (TYPES[f.indexOf(Math.max(...f))] === top) n++; } return Math.round(n / 3); };
  return { N, SIZE, Q, two, pic, opts, valid, score, steady, KEYS, OPT, person, answer, VEC };
})();
