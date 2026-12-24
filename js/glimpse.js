/* Between the chapters of the test: 39 lights in the dark. Some go out, one comes closer, and you see a place, a shape and one sentence.
   The shape is only somebody in a cloak against the light. It is never a portrait. */
const Glimpse = (() => {
  const TAU = Math.PI * 2, $ = s => document.querySelector(s);
  /* 39 places on three uneven rings */
  const SPOT = Array.from({ length: 39 }, (_, i) => { const k = i < 7 ? 0 : i < 20 ? 1 : 2, n = [7, 13, 19][k], j = i - [0, 7, 20][k], a = j / n * TAU + k * .5 + Math.sin(i * 7.1) * .1, r = [.13, .27, .41][k] + Math.sin(i * 3.7) * .018; return [.5 + Math.cos(a) * r * .92, .43 + Math.sin(a) * r * .86]; });
  const NUM = ['', 'One light', 'Two lights', 'Three lights'], words = n => NUM[n] || `${n} lights`;
  /* o: { step 1-5, t type, i index, alive [index], next [index], color(i), scene, line, extra, name, sub, panel html, tall, closed } */
  const play = o => {
    const K = Show.kit, last = o.step === 5, me = o.i, c = o.color(me), out = o.alive.filter(i => !o.next.includes(i)), dies = {}, from = 1.3, span = 2.3, D = last ? 13.5 : 12.6; out.forEach((i, n) => dies[i] = from + n / Math.max(1, out.length) * span);
    const dust = Array.from({ length: 70 }, () => [Math.random(), Math.random(), .3 + Math.random() * .7, Math.random() * TAU]), size = [0, .3, .4, .54, .72, .62][o.step] * (o.tall ? 1 : .8), REV = 5.2;
    const figure = (x, y, h, a) => { const g = K.g, sway = Math.sin(K.t * 1.1) * h * .008; g.save(); g.translate(x + sway, y); g.globalAlpha = a; g.fillStyle = '#050304'; g.beginPath(); g.ellipse(0, -h * .9, h * .062, h * .078, 0, 0, TAU); g.fill(); g.beginPath(); g.moveTo(-h * .05, -h * .85); g.bezierCurveTo(-h * .1, -h * .8, -h * .2, -h * .81, -h * .21, -h * .7); g.bezierCurveTo(-h * .24, -h * .4, -h * .25 + sway * 2, -h * .2, -h * .3 + sway * 3, 0); g.lineTo(h * .29 + sway * 3, 0); g.bezierCurveTo(h * .24 + sway * 2, -h * .2, h * .23, -h * .42, h * .21, -h * .7); g.bezierCurveTo(h * .2, -h * .81, h * .1, -h * .8, h * .05, -h * .85); g.closePath(); g.fill(); g.lineWidth = h * .006; g.strokeStyle = c; g.globalAlpha = a * .75; g.stroke(); g.beginPath(); g.ellipse(0, -h * .9, h * .062, h * .078, 0, Math.PI * .95, Math.PI * 2.05); g.stroke(); g.restore(); };
    const draw = () => {
      const { W, H, t, lite, glow, clamp, ease } = K, fly = ease(clamp((t - 4.1) / 1.1)), gone = clamp((t - REV) / .5);
      if (gone < 1) lite(() => { for (const i of o.alive) { const [x, y] = SPOT[i], d = dies[i], off = d != null ? clamp((t - d) / .35) : 0, tw = .75 + .25 * Math.sin(t * 2 + i * 1.7), mine = i === me, a = clamp((t - i * .012) / .8) * (1 - off) * (mine ? 1 : 1 - fly * .8) * tw * (1 - gone); if (a <= 0) continue; const px = (mine ? x + (.5 - x) * fly : x) * W, py = (mine ? y + (.46 - y) * fly : y) * H, r = H * (mine ? .035 + fly ** 3 * .5 : .035); glow(px, py, r, o.color(i), a); glow(px, py, r * .34, '#ffffff', a * .8); } });
      if (t > REV) {
        const p = clamp((t - REV) / 7), h = H * size * (1 + p * .16), x = W * .5, y = H * (o.step === 4 ? 1.06 : .86) , a = clamp((t - REV) / 1.4), pulse = 1 + .05 * Math.sin(t * 2.3);
        lite(() => { glow(x, y - h * .62, h * 1.05 * pulse, c, a * .85); glow(x, y - h * .66, h * .5 * pulse, '#fff4dc', a * .7); K.streak(x - W * .5 * a, y - h * .62, x + W * .5 * a, y - h * .62, H * .0025, c, .25 * a); });
        figure(x, y, h, a);
        lite(() => { for (const q of dust) { q[1] -= .0011 * q[2]; if (q[1] < 0) q[1] = 1; glow((q[0] + Math.sin(t * .5 + q[3]) * .02) * W, q[1] * H, H * .008 * q[2], c, a * .8 * q[2]); } });
        if (last && t > 8.2) lite(() => glow(x, y - h * .6, H * 1.1 * ease(clamp((t - 8.2) / 1.2)), c, .5 * (1 - clamp((t - 10.5) / 3))));
      }
    };
    const n = o.next.length, L = [[.3, ['', 'Thirty-nine lights. Every one is a person, and one of them is you.', `You are back with your ${words(o.alive.length).toLowerCase()}.`, 'Somebody is waiting here. You have come closer.', `Only ${words(o.alive.length).toLowerCase()} are still burning.`, `${words(o.alive.length)}. Nobody goes home before this is over.`][o.step]], [4, last ? 'One light.' : `${words(n)} left.`], [6.2, o.line]]; if (!last) L.push([9.9, o.extra]);
    const cues = [[.2, () => Sound.choir([45, 52, 57], 5, .03)], ...out.slice(0, 26).map((i, k) => [dies[i], () => { K.ring(SPOT[i][0] * K.W, SPOT[i][1] * K.H, o.color(i), K.H * .05, .5, .004); if (k % 3 === 0) Sound.drum(.45, 70); Sound.tone(420 - k * 9, { to: 120, d: .35, g: .03 }); }]), [4.1, () => Sound.whoosh(1.2, .2)], [REV, () => { K.shade(last ? .18 : [0, .62, .5, .4, .3][o.step]); K.blink(.5, c); K.jolt(8); K.ring(K.W / 2, K.H * .5, c, K.H * .7, 1.4, .01); Sound.boom(.5); Sound.choir([50, 57, 62, 65], 6, .04); }], [7.4, () => Sound.drum(.5, 58)], [9.9, () => Sound.drum(.5, 58)]];
    if (last) cues.push([8.2, () => { Sound.brass(62, 0, 1, .12); Sound.brass(69, .5, 1, .12); Sound.brass(74, 1, 2.4, .13); K.blink(.6, '#ffffff'); K.jolt(16); K.ring(K.W / 2, K.H * .5, c, K.H * 1.1, 1.6, .02); K.sparks(K.W / 2, K.H * .5, c, 60, K.H * .7, 1.6); K.slam(o.name, 3.2); }]);
    let shown = false; const dlg = $('#show'), end = () => { if (shown) return; shown = true; $('#fg-end').innerHTML = o.panel; dlg.classList.add('over'); $('#fg-end button')?.focus({ preventScroll: true }); }; cues.push([D - 1.4, end]);
    dlg.classList.add('glimpse'); $('#fg-end').innerHTML = ''; $('#sh-close').textContent = 'Skip'; dlg.setAttribute('aria-label', 'A glimpse');
    Show.stage({ sc: o.scene, d: D, end: true, dark: 1, bed: { n: 33, cut: 210, g: .11, wind: .03 }, cam: [[-.02, .01, 1.05], [.02, -.01, 1.24]], lines: L, cues, draw }, { key: k => k === 'Escape' ? false : (k === 'Enter' || k === ' ') && !shown ? (end(), true) : false, closed: () => { dlg.classList.remove('glimpse'); $('#sh-close').textContent = 'Close'; o.closed(); } });
    dlg.classList.remove('end');
  };
  return { play, SPOT };
})();
