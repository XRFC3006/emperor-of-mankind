/* Between the chapters of the test: 39 lights in the dark. Some go out, one comes closer, and you see a place, a shape and one sentence.
   The shape is only somebody in a cloak against the light. It is never a portrait. */
const Glimpse = (() => {
  const TAU = Math.PI * 2, $ = s => document.querySelector(s);
  /* 39 places on three uneven rings */
  const SPOT = Array.from({ length: TYPES.length }, (_, i) => { const k = i < 8 ? 0 : i < 23 ? 1 : 2, n = [8, 15, TYPES.length - 23][k], j = i - [0, 8, 23][k], a = j / n * TAU + k * .5 + Math.sin(i * 7.1) * .1, r = [.13, .27, .41][k] + Math.sin(i * 3.7) * .018; return [.5 + Math.cos(a) * r * .92, .43 + Math.sin(a) * r * .86]; });
  const NUM = ['', 'Один огонёк', 'Два огонька', 'Три огонька'], words = n => NUM[n] || `${n} ${plural(n,'огонёк','огонька','огоньков')}`;
  /* on a tall screen the lights stay above the text */
  const tall = y => Show.kit.W < 700 ? .03 + y * .8 : y;
  /* o: { step 1-5, t type, i index, alive [index], next [index], color(i), scene, line, extra, name, sub, panel html, tall, closed } */
  const play = o => {
    const K = Show.kit, last = o.step === 5, me = o.i, c = o.color(me), out = o.alive.filter(i => !o.next.includes(i)), dies = {}, from = 3.1, span = 3, IN = 1.9, D = last ? 16.1 : 15.4; out.forEach((i, n) => dies[i] = from + n / Math.max(1, out.length) * span);
    const dust = Array.from({ length: 70 }, () => [Math.random(), Math.random(), .3 + Math.random() * .7, Math.random() * TAU]), size = [0, .3, .4, .54, .72, .62][o.step] * (o.tall ? 1 : .8), REV = 7.7;
    const figure = (x, y, h, a) => { const g = K.g, sway = Math.sin(K.t * 1.1) * h * .008; g.save(); g.translate(x + sway, y); g.globalAlpha = a; g.fillStyle = '#050304'; g.beginPath(); g.ellipse(0, -h * .9, h * .062, h * .078, 0, 0, TAU); g.fill(); g.beginPath(); g.moveTo(-h * .05, -h * .85); g.bezierCurveTo(-h * .1, -h * .8, -h * .2, -h * .81, -h * .21, -h * .7); g.bezierCurveTo(-h * .24, -h * .4, -h * .25 + sway * 2, -h * .2, -h * .3 + sway * 3, 0); g.lineTo(h * .29 + sway * 3, 0); g.bezierCurveTo(h * .24 + sway * 2, -h * .2, h * .23, -h * .42, h * .21, -h * .7); g.bezierCurveTo(h * .2, -h * .81, h * .1, -h * .8, h * .05, -h * .85); g.closePath(); g.fill(); g.lineWidth = h * .006; g.strokeStyle = c; g.globalAlpha = a * .75; g.stroke(); g.beginPath(); g.ellipse(0, -h * .9, h * .062, h * .078, 0, Math.PI * .95, Math.PI * 2.05); g.stroke(); g.restore(); };
    const draw = () => {
      const { W, H, t, lite, glow, clamp, ease } = K, fly = ease(clamp((t - 6.6) / 1.1)), gone = clamp((t - REV) / .5);
      if (gone < 1) lite(() => { for (const i of o.alive) { const [x, y] = SPOT[i], d = dies[i], off = d != null ? clamp((t - d) / .35) : 0, tw = .75 + .25 * Math.sin(t * 2 + i * 1.7), mine = i === me, a = clamp((t - .9 - i * .012) / .9) * (1 - off) * (mine ? 1 : 1 - fly * .8) * tw * (1 - gone); if (a <= 0) continue; const px = (mine ? x + (.5 - x) * fly : x) * W, py = (mine ? tall(y) + (.46 - tall(y)) * fly : tall(y)) * H, r = H * (mine ? .035 + fly ** 3 * .5 : .035); glow(px, py, r, o.color(i), a); glow(px, py, r * .34, '#ffffff', a * .8); } });
      /* how many are still possible, big and always in the same place */
      { const live = o.alive.length - out.filter(i => t > dies[i]).length, a = clamp((t - IN) / .6) * (1 - clamp((t - 6.4) / .6)); if (a > 0) { const g = K.g, s = Math.min(H * .11, W * .16); g.globalAlpha = a; g.textAlign = 'center'; g.fillStyle = '#fff'; g.font = `800 ${s}px Cinzel,serif`; g.fillText(live, W / 2, H * tall(.43) + s * .3); g.font = `600 ${Math.max(16, s * .24)}px "Barlow Condensed",sans-serif`; g.fillText('ещё возможны', W / 2, H * tall(.43) + s * .3 + Math.max(20, s * .34)); g.globalAlpha = 1; } }
      if (t > REV) {
        const p = clamp((t - REV) / 7.4), h = H * size * (1 + p * .16), x = W * .5, y = H * (o.step === 4 ? 1.06 : .86) , a = clamp((t - REV) / 1.4), pulse = 1 + .05 * Math.sin(t * 2.3);
        lite(() => { glow(x, y - h * .62, h * 1.05 * pulse, c, a * .85); glow(x, y - h * .66, h * .5 * pulse, '#fff4dc', a * .7); K.streak(x - W * .5 * a, y - h * .62, x + W * .5 * a, y - h * .62, H * .0025, c, .25 * a); });
        figure(x, y, h, a);
        lite(() => { for (const q of dust) { q[1] -= .0011 * q[2]; if (q[1] < 0) q[1] = 1; glow((q[0] + Math.sin(t * .5 + q[3]) * .02) * W, q[1] * H, H * .008 * q[2], c, a * .8 * q[2]); } });
        if (last && t > 10.8) lite(() => glow(x, y - h * .6, H * 1.1 * ease(clamp((t - 10.8) / 1.2)), c, .5 * (1 - clamp((t - 13) / 3))));
      }
    };
    const n = o.next.length, L = [[.2, last ? 'Твои последние ответы собраны.' : 'Это не бой. Просто смотри, в кого ты превращаешься.'], [2.2, ['', 'Каждый огонёк — это один человек. Если ты совсем на него не похож, огонёк гаснет.', 'Твои новые ответы гасят новые огоньки.', 'Огоньков всё меньше. Ты приближаешься.', `Ещё горят: ${words(o.alive.length).toLowerCase()}.`, `${words(o.alive.length)}. Остаться может только один.`][o.step]], [6.5, last ? 'Один огонёк.' : 'Сейчас к тебе ближе всех этот.'], [8.6, o.line]]; if (!last) L.push([12.4, o.extra]);
    /* the name of everybody whose light goes out, for a moment */
    const bye = i => { const x = SPOT[i][0] * K.W, y = tall(SPOT[i][1]) * K.H, small = K.W < 700, s = small ? 15 : Math.max(17, K.H * .025), nm = o.who(i); K.add(small ? .9 : 1.3, p => { const g = K.g; g.font = `600 ${s}px "Barlow Condensed",sans-serif`; g.textAlign = 'center'; const w = g.measureText(nm).width / 2 + 6, xx = Math.max(w, Math.min(K.W - w, x)); g.globalAlpha = Math.min(1, (1 - p) * 2) * .95; g.fillStyle = o.color(i); g.fillText(nm, xx, y - K.H * .028 - p * 12); g.globalAlpha = 1; }); };
    const cues = [[.15, () => { const e = document.createElement('b'); e.className = 'soft'; e.innerHTML = `<small>${last ? 'После последней главы' : `После главы ${o.step} из 5`}</small>${last ? 'Последний огонёк' : 'Видение о тебе'}`; $('#sh-slam').append(e); setTimeout(() => e.remove(), 2300); Sound.choir([45, 52, 57], 5, .04); Sound.bell(57, .12); }], ...out.slice(0, 30).map((i, k) => [dies[i], () => { bye(i); K.ring(SPOT[i][0] * K.W, tall(SPOT[i][1]) * K.H, o.color(i), K.H * .05, .5, .004); Sound.piano([69, 67, 64, 62, 60, 57, 55, 52][k % 8], 0, .045); }]), [6.5, () => Sound.whoosh(1.2, .2)], [REV, () => { K.shade(last ? .18 : [0, .62, .5, .4, .3][o.step]); K.blink(.25, c); K.jolt(4); K.ring(K.W / 2, K.H * .5, c, K.H * .7, 1.4, .01); Sound.boom(.35); Sound.choir([50, 57, 62, 65], 7, .05); }], [8.6, () => Sound.drum(.4, 58)], [12.4, () => Sound.piano(62, 0, .1)]];
    if (last) cues.push([10.8, () => { Sound.brass(62, 0, 1, .12); Sound.brass(69, .5, 1, .12); Sound.brass(74, 1, 2.4, .13); K.blink(.6, '#ffffff'); K.jolt(16); K.ring(K.W / 2, K.H * .5, c, K.H * 1.1, 1.6, .02); K.sparks(K.W / 2, K.H * .5, c, 60, K.H * .7, 1.6); K.slam(o.name, 3.2); }]);
    let shown = false; const dlg = $('#show'), end = () => { if (shown) return; shown = true; $('#fg-end').innerHTML = o.panel; dlg.classList.add('over'); $('#fg-end button')?.focus({ preventScroll: true }); }; cues.push([D - 1.4, end]);
    dlg.classList.add('glimpse'); $('#fg-end').innerHTML = ''; $('#sh-close').textContent = 'Пропустить'; dlg.setAttribute('aria-label', 'Видение');
    Show.stage({ sc: o.scene, d: D, end: true, dark: 1, bed: { n: 33, cut: 210, g: .11, wind: .03 }, cam: [[-.02, .01, 1.05], [.02, -.01, 1.24]], lines: L, cues, draw }, { key: k => k === 'Escape' ? false : (k === 'Enter' || k === ' ') && !shown ? (end(), true) : false, closed: () => { dlg.classList.remove('glimpse'); $('#sh-close').textContent = 'Закрыть'; o.closed(); } });
    dlg.classList.remove('end');
  };
  return { play, SPOT };
})();
