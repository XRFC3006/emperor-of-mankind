/* The rules of the duel, without any drawing. Both sides obey the same rules. The site plays with the same buttons as you.
   d = Duel.make('9', '12b', { level: 1, oaths: [], seed: 5 }) · d.down(0, 'strike') · d.up(0, 'strike') · d.tick(seconds) · d.log = what has happened since the last look */
const Duel = (() => {
  const rng = s => () => { s |= 0; s = s + 0x6D2B79F5 | 0; let t = Math.imul(s ^ s >>> 15, 1 | s); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
  const SCALE = .27, LEAD = .4; /* one number for the length of all fights · how long everybody draws breath before his special move */
  /* the moments of a special move that you can hit yourself: never closer together than a hand can follow */
  const marks = hits => { let last = -9; return hits.map(h => { const own = h[1] - last >= .3; if (own) last = h[1]; return [h[0], h[1] + LEAD, h[2], own ? 1 : 0]; }); };
  const clamp = (x, a = 0, b = 100) => Math.min(b, Math.max(a, x)), COST = { cut: 9, crush: 19, sweep: 8, step: 19, feint: 9 }, KIND = { c: 'cut', C: 'cut', d: 'cut', x: 'crush', s: 'sweep' };
  const make = (ida, idb, o = {}) => {
    const R = rng(o.seed ?? (Math.random() * 1e9 | 0)), lv = LEVELS[o.level ?? 1], heat = o.heat || 0, oaths = new Set(o.oaths || []), log = [], ev = (k, x = {}) => log.push({ k, ...x });
    const man = (id, i) => ({ id, i, s: KIT[id], life: 100, foot: 0, breath: 100, gift: 0, st: 'idle', t: 0, len: 0, mv: null, hold: false, guard: false, gT: 9, lock: 0, calm: 9, still: 0, chain: 0, stepT: 9, edge: 0, burn: 0, sick: 0, dark: 0, veil: 0, shells: 0, stone: 0, flow: 0, rush: 0, curse: 0, lost: 0, lostT: 0, rise: ['rise', 'twins'].includes(KIT[id].nat) ? 1 : 0, god: 0, ship: 0, deal: '', lastSt: '', stat: { parry: 0, perfect: 0, beat: 0, hits: 0, took: 0, breaks: 0, blocked: 0, gifts: 0, kinds: {} } });
    const F = [man(ida, 0), man(idb, 1)]; /* the place where they fight, see data/ground.js */ F.forEach((f, i) => { f.b = o.ground?.[i] || {}; if (f.b.start) f.gift = f.b.start; }); const d = { F, log, t: 0, act: 1, wait: 0, over: 0, win: null, offer: null, offered: false, lv, oaths, read: 0, next: [], training: o.training || null, R };
    /* nobody beats the Emperor. Whoever fights against him wins by standing long enough */
    const crown = i => KIT[F[i].id].nat === 'crown'; if (crown(1) && !crown(0) && !d.training) d.stand = [60, 75, 90][o.level ?? 1];
    if (o.life) F[0].life = o.life; const has = (f, n) => f.s.nat === n, foe = f => F[1 - f.i], bot = f => f.i === 1 && !o.human;
    const set = (f, st, len = 0) => { f.st = st; f.t = 0; f.len = len; if (st !== 'wind' && st !== 'gift') f.mv = null; };
    const free = f => f.st === 'idle' || f.st === 'link' || (f.st === 'rest' && f.t > f.len * .62);
    const pay = (f, n) => { f.breath = Math.max(0, f.breath - n); f.calm = 0; };
    const speed = f => { let k = 1; if (has(f, 'nails')) k *= 1 - Math.min(.26, f.rush * .045); if (has(f, 'storm') && f.stepT < 1.4) k *= .76; if (has(f, 'gods') && f.god === 3) k *= .82; if (f.breath < 4) k *= 1.45; return k; };

    /* starting a blow. The site shows its blows longer than a player does, so that you can answer them */
    const strike = (f, kind, more = {}) => {
      const s = f.s, bt = bot(f), tele = bt ? lv.tele * (1 - heat * .025) * (d.act === 3 ? .93 : 1) : 1; let len = s[kind] * speed(f); if (bt) len = { cut: .37 + s.cut * .95, crush: .55 + s.crush * .62, sweep: .42 + s.sweep * .95 }[kind] * tele * speed(f) * (more.quick ? .74 : 1) + (more.late ? .3 : 0); if (more.beat) len *= .88; if (more.early) len *= 1.35;
      pay(f, COST[kind] * (has(f, 'nails') ? .45 : 1)); f.guard = false; set(f, 'wind', len); f.mv = { kind, len, tired: f.breath < 4, beat: more.beat, false: more.false, feint: more.feint, late: more.late, veil: f.veil > 0 && kind === 'cut', wait: has(f, 'wait') && f.still > 1.5 }; f.still = 0; f.rush++; f.stat.kinds[kind] = (f.stat.kinds[kind] || 0) + 1; ev('wind', { f: f.i, kind, len, false: more.false, feint: more.feint, dark: foe(f).dark > 0 }); if (!bt) brain.seen(kind);
    };
    /* a button that comes a moment too early is not lost: it is kept for a quarter of a second */
    const down = (i, b) => { const ok = act(i, b), f = F[i]; if (bot(f) || d.over || d.wait > 0 || d.offer) return ok; f.buf = ok || (b === 'gift' && f.gift < 100) || b === 'guard' ? null : { b, t: .26 }; return ok; };
    const act = (i, b) => {
      const f = F[i]; if (d.over || d.wait > 0 || d.offer) return false;
      if (f.st === 'gift') { const h = !bot(f) && f.mv.hits.find(x => x[3] === 1); if (h && h[1] - f.t < .2) { h[3] = 2; f.stat.sync = (f.stat.sync || 0) + 1; ev('sync', { f: i }); return true; } if (h && h[1] - f.t < .5) { h[3] = 0; ev('early', { f: i }); return true; } return false; } if (f.curse > 0 && !bot(f)) b = b === 'guard' ? 'step' : b === 'step' ? 'guard' : b;
      if (b === 'strike') {
        if (f.st !== 'wind') f.hold = true; if (f.st === 'step' || (f.stepT < .34 && free(f))) { strike(f, 'sweep'); return true; }
        if (f.st === 'link') { const off = f.t - f.len, beat = Math.abs(off) < .075; if (off < -.075) { ev('early', { f: i }); strike(f, 'cut', { early: 1 }); } else { if (beat) { f.stat.beat++; f.flow = Math.min(6, f.flow + 1); ev('beat', { f: i }); gain(f, 3); } strike(f, 'cut', { beat }); } f.chain++; return true; }
        if (free(f)) { f.chain = 0; strike(f, 'cut'); return true; } return false;
      }
      if (b === 'guard') {
        if (f.st === 'wind' && f.t < f.mv.len * .68) { pay(f, COST.feint); ev('feint', { f: i }); if (!bot(f)) brain.feinted(); set(f, 'idle'); f.lock = .1; return true; }
        if (!free(f)) { f.want = 'guard'; return false; } f.guard = true; f.gT = f.lock > 0 ? 9 : 0; f.lock = .42; set(f, 'idle'); ev('guard', { f: i }); return true;
      }
      if (b === 'step') { const c = COST.step * (f.b.step ?? 1) * (has(f, 'storm') ? .5 : has(f, 'shadow') && f.s.deep ? .4 : 1); if (!(free(f) || f.guard) || f.breath < c * .6) { ev('nobreath', { f: i }); return false; } f.guard = false; pay(f, c); f.stepT = 0; set(f, 'step', .4); f.burn = 0; if (has(f, 'shadow')) f.veil = f.s.deep ? 1.5 : 1.15; ev('step', { f: i }); return true; }
      if (b === 'gift') { if (f.gift < 100 || oaths.has('plain') && i === 0 || !(free(f) || f.guard)) return false; f.gift = 0; f.guard = false; const H = marks(f.s.gift); set(f, 'gift', H.at(-1)[1] + .5); f.mv = { hits: H, all: H.length, dead: false }; f.stat.gifts++; ev('gift', { f: i, hits: H.map(h => [...h]), lead: LEAD }); return true; }
      return false;
    };
    const up = (i, b) => { const f = F[i]; if (f.curse > 0 && !bot(f)) b = b === 'guard' ? 'step' : b === 'step' ? 'guard' : b; if (b === 'strike') f.hold = false; if (b === 'guard') { f.want = ''; f.drop = true; } };
    const gain = (f, n) => { n *= f.b.gift ?? 1; if (f.gift < 100 && f.gift + n >= 100) ev('ready', { f: f.i }); f.gift = clamp(f.gift + n); };

    const foot = (f, n) => { if (f.st === 'broken') return; if (has(f, 'rot')) n *= .55; if (has(f, 'plates')) n *= 1.45; n *= f.b.foot ?? 1; f.foot += n; f.footT = 0; if (f.foot >= 100) { f.foot = 100; f.guard = false; set(f, 'broken', 2); foe(f).stat.breaks++; ev('broken', { f: f.i }); } };
    const wound = (f, n, why = '') => {
      const g = foe(f); if (n <= 0 || d.over) return; n *= f.b.skin ?? 1; n /= (TUNE[f.id] || [1, 1])[bot(f) ? 1 : 0]; /* before and after Chaos: here the stronger form really is stronger */ if (o.edge) n *= Math.exp((f.i ? 1 : -1) * o.edge * .15); f.life -= n; f.stat.took += n; g.stat.hits++; if (f.life < 1 && d.training) f.life = 40;
      if (f.life <= 0) { if (has(f, 'crown') && !has(g, 'crown')) { f.fell = (f.fell || 0) + 1; f.life = 36; f.foot = 0; set(f, 'idle'); set(g, 'idle'); f.guard = g.guard = false; d.wait = 1.9; brain.clear(); ev('rise', { f: f.i, crown: 1 }); return; } if (f.rise) { f.rise = 0; f.life = has(f, 'rise') ? 28 : 20; f.foot = 0; set(f, 'idle'); set(g, 'idle'); g.guard = false; d.wait = 1.9; brain.clear(); ev('rise', { f: f.i }); return; } f.life = 0; d.over = 1; d.win = g.i; ev('end', { win: g.i, why }); }
    };
    const heatUp = () => 1 + Math.max(0, d.t - 100) / 18;
    const power = (f, kind, mv) => {
      const g = foe(f); let n = f.s.d[{ cut: 0, crush: 1, sweep: 2 }[kind]] * SCALE * (bot(f) ? 1.28 * lv.dmg * (1 + heat * .03) : 1) * heatUp(); if (mv.tired) n *= .4; if (mv.beat) n *= 1.3; if (has(f, 'perfect')) n *= 1 + f.flow * .11; if (mv.wait) n *= 1.65; n *= (f.b.dmg ?? 1) * (kind === 'crush' ? f.b.crush ?? 1 : 1) * (f.b.after && f.stepT < 1 ? f.b.after : 1); if (f.edge) { n *= 1.55; f.edge = 0; }
      if (has(f, 'shells') && kind === 'crush') { n += f.shells * 2.2 * SCALE; f.shells = 0; } if (has(f, 'wall') && f.stone) { n += f.stone * 1.9 * SCALE; f.stone = 0; } if (has(f, 'order')) n *= 1 + (d.act - 1) * .12; if (has(f, 'gods') && f.god === 0) n *= 1.28; if (has(f, 'wings') && f.life < 34) n *= 1.32; if (g.dark > 0) n *= 1.18;
      if (g.st === 'broken') { n *= 1.5; if (kind === 'crush') n += 6 * SCALE; } if (has(g, 'plates') && g.st !== 'broken') n *= .68; if (has(g, 'gods') && g.god === 2) n *= .7; if (oaths.has('glass')) n *= 1.75; if (f.deal === 'rage') n *= 1.45; if (g.deal === 'rot') n *= .58; if (g.deal === 'excess') n *= 1.3; return n;
    };
    const landed = (f, g, kind, n) => { /* f hits g */
      g.flow = 0; if (has(g, 'blood')) { g.lost = Math.min(16, g.lost + n * .75); g.lostT = 2.4; } if (has(f, 'blood') && f.lost > 0) { const h = Math.min(f.lost, n * .9); f.life = clamp(f.life + h); f.lost -= h; ev('heal', { f: f.i, n: h }); }
      if (f.b.leech) { f.life = clamp(f.life + n * f.b.leech); if (n > 1.5) ev('heal', { f: f.i, n: n * f.b.leech }); } if (((f.s.fire && (kind === 'crush' || has(f, 'nails'))) || (f.b.fire && kind === 'crush')) && !g.burn) { g.burn = 3 * (f.b.fire ?? 1); ev('fire', { f: g.i }); } if (has(f, 'word') && (kind === 'crush' || kind === 'gift') && g.curse <= 0) { g.curse = f.s.deep ? 7 : 5.5; ev('curse', { f: g.i }); if (f.s.deep) f.life = clamp(f.life + 3); }
      gain(f, kind === 'crush' ? 9 : 5); gain(g, 4);
    };

    /* a blow arrives. share < 1 for the single hits of a gift */
    const impact = (f, kind, mv, share = 0, sure = 0) => {
      const g = foe(f), gift = share > 0; if (mv.false) { ev('air', { f: f.i, false: 1 }); if (!bot(g)) brain.answer(kind, g.guard ? (g.gT < .3 ? 'parry' : 'guard') : g.st === 'step' ? 'step' : 'none'); return 'false'; }
      let n = gift ? (bot(f) ? 26 * lv.dmg : sure ? 50 : 32) * SCALE * share * heatUp() * (has(f, 'order') ? 1 + (d.act - 1) * .12 : 1) * (oaths.has('glass') ? 1.6 : 1) * (g.deal === 'rot' ? .58 : 1) * (has(g, 'plates') ? .75 : 1) : power(f, kind, mv);
      const note = a => { if (!bot(g)) brain.answer(kind, a); };
      if (!sure && g.st === 'step' && g.t < .3 && kind !== 'sweep') { const best = g.t < .17; note('step'); if (best) { g.stat.perfect++; g.edge = 1; gain(g, 14); if (g.deal === 'excess') g.life = clamp(g.life + 5); if (gift) mv.dead = true; if (bot(g)) brain.punish(); ev('dodge', { f: g.i, best: 1 }); if (has(g, 'shield')) { set(f, 'reel', .85); } return 'perfect'; } ev('dodge', { f: g.i }); return 'miss'; }
      const w = (g.s.w + (bot(g) ? .02 : 0)) * (has(g, 'wings') && g.life < 34 ? 1.1 : 1), can = !sure && g.guard && ['idle', 'link', 'rest'].includes(g.st), catches = kind !== 'crush' || has(g, 'hands');
      if (can && g.gT <= w && catches && !mv.veil) { note('parry'); g.stat.parry++; gain(g, 15); g.breath = clamp(g.breath + 14); if (g.deal === 'excess') g.life = clamp(g.life + 5); foot(f, (kind === 'crush' ? 46 : gift ? 24 : 27) * (has(f, 'nails') ? .7 : 1)); if (gift) mv.dead = true; if (bot(g)) brain.punish(); ev('parry', { f: g.i, kind }); if (has(f, 'mind') || f.s.nat === 'mirror') wound(f, n * .6, 'back'); if (f.s.nat === 'arms' && !gift) wound(g, n * .3); return 'parry'; }
      if (can && !(kind === 'crush' && !has(g, 'wall')) && !mv.veil && g.breath > 0) {
        note('guard'); g.stat.blocked++; pay(g, (kind === 'cut' ? 15 : kind === 'sweep' ? 17 : 36) * (g.b.guard ?? 1) * (has(g, 'wall') ? (kind === 'crush' ? 1.1 : .25) : has(g, 'shield') ? .45 : 1) * (gift ? .7 : 1)); wound(g, n * (kind === 'crush' ? .45 : .2)); foot(g, kind === 'cut' ? 9 : 12); if (has(g, 'shells')) g.shells = Math.min(5, g.shells + 1); if (has(g, 'wall')) g.stone = Math.min(5, g.stone + 1); gain(g, 3); ev('block', { f: g.i, kind }); if (g.breath <= 0) { g.guard = false; set(g, 'reel', 1.15); ev('burst', { f: g.i }); } return 'block';
      }
      if (can && kind === 'crush') { note('guard'); g.guard = false; wound(g, n * .85); foot(g, 34); if (g.st !== 'broken') set(g, 'reel', 1); landed(f, g, 'crush', n); ev('burst', { f: g.i, crush: 1 }); return 'burst'; }
      /* both strike at the same moment */
      if (!gift && g.st === 'wind' && g.mv && !g.mv.false && kind === 'cut' && g.mv.kind === 'cut' && g.mv.len - g.t < .07) { set(g, 'link', g.s.beat[0]); foot(g, 7); foot(f, 7); ev('clash', {}); return 'clash'; }
      note(g.st === 'wind' ? 'strike' : 'none'); const armour = g.st === 'wind' && (g.t > g.mv.len * (has(g, 'nails') ? .18 : g.mv.kind === 'crush' ? has(g, 'wings') ? 0 : .6 : .5)) || g.st === 'gift' || (g.jolt || 0) >= 2; g.jolt = (g.jolt || 0) >= 2 ? 0 : (g.jolt || 0) + 1; g.joltT = 0; wound(g, n); foot(g, { cut: 8, crush: 26, sweep: 13 }[kind] * (gift ? .6 : 1)); landed(f, g, gift ? 'gift' : kind, n); ev('hit', { f: f.i, kind, n, gift, beat: mv.beat, veil: mv.veil });
      if (!armour && g.st !== 'broken' && !d.over) { g.guard = false; } if (!armour && g.st !== 'broken' && !d.over) set(g, 'reel', kind === 'crush' ? .62 : .34); if (has(f, 'arms') && !gift && kind === 'cut') wound(g, n * .35); return 'hit';
    };

    /* what the time does to both */
    const age = (f, dt) => {
      f.t += dt; f.gT += dt; f.lock -= dt; f.calm += dt; f.still += dt; f.stepT += dt; f.footT = (f.footT || 0) + dt; f.joltT = (f.joltT || 0) + dt; if (f.joltT > 1) f.jolt = 0; const g = foe(f); if (f.st === 'idle' && f.still > 1.1) f.rush = Math.max(0, f.rush - dt * 3);
      if (f.drop && f.gT > .2) { f.guard = false; f.drop = false; } if (f.guard && (has(f, 'nails') || f.deal === 'rage' || oaths.has('open') && f.i === 0 || has(f, 'wings') && f.life < 34) && f.gT > .24) f.guard = false;
      if (f.calm > .3 && !f.guard && ['idle', 'link', 'rest', 'broken'].includes(f.st)) f.breath = clamp(f.breath + f.s.br * (f.b.air ?? 1) * dt * (f.deal === 'rot' ? .45 : 1) * (f.st === 'idle' ? 1.25 : .7)); else if (f.guard && f.gT > .25) { f.breath = Math.max(0, f.breath - dt * (has(f, 'wall') || has(f, 'shield') ? .8 : 3.4)); if (f.breath <= 0) { f.guard = false; ev('nobreath', { f: f.i }); } }
      if (f.footT > 1.2 && f.st !== 'broken') f.foot = Math.max(0, f.foot - dt * (3 + f.life * .075));
      for (const k of ['veil', 'curse', 'dark', 'lostT']) f[k] = Math.max(0, f[k] - dt); if (!f.lostT) f.lost = 0; if (f.burn > 0) { f.burn = Math.max(0, f.burn - dt); wound(f, dt * .8, 'fire'); }
      if (has(f, 'mind') || f.s.nat === 'mirror') gain(f, dt * 2.1); if (has(f, 'nails') && !bot(f) && f.still > 1.9 && f.st === 'idle' && f.life > 6) wound(f, dt * .6, 'nails'); if (has(f, 'rot') && (f.s.deep || d.act > 1)) { g.sick = 1; if (g.life > 4) wound(g, dt * (.06 + .055 * d.act), 'rot'); } if (f.stone && f.gT > 1.4 && !f.guard) f.stone = Math.max(0, f.stone - dt * 1.6);
      if (f.b.flow) gain(f, dt * f.b.flow); if (f.b.heal && f.life < 55) f.life += dt * f.b.heal; if (f.b.dark) { f.dusk = (f.dusk ?? 7) - dt; if (f.dusk <= 0) { f.dusk = 15; g.dark = Math.max(g.dark, 3.4); ev('dark', { f: g.i }); } }
      if (has(f, 'fear')) { f.fearT = (f.fearT ?? 6) - dt; if (f.fearT <= 0) { f.fearT = 10.5; g.dark = 4; ev('dark', { f: g.i }); } } if (has(f, 'gods')) { f.godT = (f.godT ?? 9) - dt; if (f.godT <= 0) { f.godT = 10; f.god = (f.god + 1) % 4; ev('god', { f: f.i, god: f.god }); } }
      if (has(f, 'order')) { f.ship = (f.ship || 11) - dt; if (f.ship <= 0 && !f.shot) { f.shot = 1.25; ev('ship', { f: g.i, len: 1.25 }); } if (f.shot) { f.shot -= dt; if (f.shot <= 0) { f.shot = 0; f.ship = 13; if (g.stepT < .42) { ev('dodge', { f: g.i, ship: 1 }); gain(g, 8); } else { wound(g, 5 * (bot(f) ? lv.dmg : 1), 'ship'); foot(g, 20); ev('shot', { f: g.i }); } } } }
      /* the Emperor says one word. Whoever does not step away in time goes down on his knees */
      if (has(f, 'crown')) { f.word = (f.word ?? 6) - dt; if (f.word <= 0 && !f.said) { f.said = 1.1; ev('gaze', { f: g.i, len: 1.1 }); } if (f.said) { f.said -= dt; if (f.said <= 0) { f.said = 0; f.word = 11; if (g.stepT < .46 || g.st === 'gift' || g.st === 'broken' || has(g, 'crown') || (bot(g) && R() < .22)) { gain(g, 8); ev('proud', { f: g.i }); } else { g.guard = false; set(g, 'reel', bot(g) ? 1.35 : .85); foot(g, 16); if (bot(g)) brain.clear(); ev('kneel', { f: g.i }); } } } }
      if (has(f, 'twins')) { f.twinT = (f.twinT ?? 8) - dt; if (f.twinT <= 0) { f.twinT = 12; f.twin = 4; ev('twin', { f: f.i }); } f.twin = Math.max(0, (f.twin || 0) - dt); }
    };
    const run = (f, dt) => {
      if (f.st === 'wind') {
        const m = f.mv; if (m.kind === 'cut' && f.hold && !bot(f) && f.t > Math.min(.23, m.len * .8) && !m.beat && f.breath > 9) { m.kind = 'crush'; m.len = f.s.crush * speed(f); f.len = m.len; pay(f, 10); f.stat.kinds.crush = (f.stat.kinds.crush || 0) + 1; ev('wind', { f: f.i, kind: 'crush', len: m.len, at: f.t }); brain.seen('crush', true); }
        if (m.feint && f.t >= m.len * .6) { ev('feint', { f: f.i }); set(f, 'idle'); return; }
        if (f.t >= m.len) { const r = impact(f, m.kind, m), k = m.kind; if (d.over || d.wait > 0) return; if (r === 'parry') set(f, 'reel', k === 'crush' ? 1.05 : .72); else if (r === 'perfect') { if (f.st !== 'reel') set(f, 'rest', .8); } else if (r === 'miss' || r === 'false') set(f, 'rest', k === 'crush' ? .6 : .42); else if (r === 'clash') set(f, 'link', f.s.beat[0]); else if (k === 'cut' && f.chain < f.s.beat.length && !bot(f)) set(f, 'link', f.s.beat[f.chain]); else set(f, 'rest', bot(f) ? .16 : k === 'crush' ? .46 : .4);
          if (has(f, 'twins') && f.twin > 0 && k === 'cut' && r === 'hit') wound(foe(f), f.s.d[0] * .5); }
      } else if (f.st === 'link') { if (f.t > f.len + .17) { set(f, 'rest', .24); f.chain = 0; f.flow = Math.max(0, f.flow - 1); } }
      else if (f.st === 'gift') { while (f.mv && f.mv.hits.length && f.t >= f.mv.hits[0][1]) { const [k, , sh, own] = f.mv.hits.shift(); if (own === 2) f.mv.sure = 1; else if (own) f.mv.sure = 0; if (f.mv.dead && !f.mv.sure) continue; const r = impact(f, KIND[k], f.mv, sh, f.mv.sure); if (d.over || d.wait > 0 || !f.mv) return; if (r === 'parry' && f.mv.all === 1) { set(f, 'reel', .9); return; } } if (f.t >= f.len) set(f, 'rest', .3); }
      else if (f.st !== 'idle' && f.t >= f.len) { if (f.st === 'broken') f.foot = 0; set(f, 'idle'); if (f.want === 'guard' && !bot(f)) { f.guard = true; f.gT = .3; } f.want = ''; }
    };

    /* the brother that the site plays. He remembers what you do and looks for the habit in it */
    const brain = (() => {
      const f = F[1], me = F[0], A = { cut: {}, crush: {}, sweep: {} }, S = {}, book = f.s.book; let q = [], pause = 1.1, pend = null, last = '', answers = 0, blows = 0, passive = 0, bluff = 0;
      const add = (o, k, w = 1) => { for (const x in o) o[x] *= .86; o[k] = (o[k] || 0) + w; }, share = (o, k) => { const s = Object.values(o).reduce((a, b) => a + b, 0); return s < 1.2 ? 0 : (o[k] || 0) / s; }, top = o => Math.max(0, ...Object.keys(o).map(k => share(o, k)));
      const look = () => { const a = answers > 3 ? (top(A.cut) - .34) / .66 : 0, b = blows > 4 ? (top(S) - .4) / .6 : 0; d.read += (clamp(Math.max(a, b) * lv.read * (has(f, 'plan') || has(f, 'crown') ? 1.5 : 1), 0, 1) - d.read) * .22; };
      const plan = () => {
        const g = share(A.cut, 'guard'), s = share(A.cut, 'step'), p = share(A.cut, 'parry'), W = [...book, 'x', 's', 'f.x', 'd'].map((b, i) => { let w = i < book.length ? 1.4 : .25; const n = c => b.split(c).length - 1; w *= 1 + n('x') * (g * 3.2 + (passive > 1.4 ? 3 : 0)) + n('s') * s * 3.4 + (n('d') + n('f') * 1.2) * p * 2.6; if (d.act > 1) w *= 1 + b.replace(/\./g, '').length * .12 * d.act; if (b === last) w *= .25; if (me.breath < 26) w *= 1 + n('x'); return w; });
        let x = R() * W.reduce((a, b) => a + b, 0), k = 0; while ((x -= W[k]) > 0 && k < W.length - 1) k++; last = [...book, 'x', 's', 'f.x', 'd'][k]; q = [...last]; if (d.act === 3 && R() < .45) q.push(...(R() < .5 ? ['C'] : ['.', 'x'])); if ((f.s.nat === 'mirror' && R() < .4) || (d.lie && R() < .1)) q.unshift('F'); d.next = q.filter(c => c !== '.' && c !== 'F');
      };
      return {
        habit() { let b = '', m = .5; for (const o of [A.cut, A.crush, A.sweep]) { const s = Object.values(o).reduce((x, y) => x + y, 0); if (s < 2.5) continue; for (const k in o) { const good = (o === A.crush && k === 'step') || (o === A.sweep && k !== 'step' && k !== 'none') || k === 'parry' && share(o, k) < .75; if (!good && share(o, k) > m) { m = share(o, k); b = k; } } } return b; },
        clear() { q = []; pend = null; pause = 1; d.next = []; }, seen(k, turned) { if (turned) S.cut = Math.max(0, (S.cut || 0) - 1); add(S, k); blows++; passive = 0; look(); const base = lv.def + d.read * .42 + heat * .015 - (f.breath < 25 ? .16 : 0) - (f.dark > 0 ? .22 : 0) - (f.curse > 0 ? .16 : 0) - (me.s.nat === 'mirror' ? .1 : 0) - (me.s.nat === 'twins' && me.twin > 0 ? .15 : 0); if (['idle', 'rest', 'link', 'reel'].includes(f.st) || (f.st === 'wind' && f.mv.kind !== 'cut' && f.t < f.mv.len * .35)) { if (R() < (k === 'crush' ? base + .28 : base) * (k === 'cut' && me.chain > 0 && d.read < .5 ? .85 : 1)) pend = { t: .13 + R() * .1, k, good: R() < .45 + d.read * .45 }; else if (f.st === 'idle' && R() < .3) pend = { t: .2, k, weak: 1 }; } },
        feinted() { if (pend) bluff = .5; }, punish() { q = [...(R() < .4 ? 'Cx' : R() < .6 ? 'CC' : 'C')]; pause = .05; d.next = q.slice(); }, answer(k, a) { add(A[k], a); answers++; look(); },
        think(dt) {
          if (d.training) return; const busy = me.st === 'wind' || me.st === 'gift'; passive = busy ? 0 : passive + dt; if (f.guard && !busy && f.gT > .35 + (bluff ? .25 : 0)) { f.guard = false; bluff = 0; if (R() < .55) { q = q.length ? q : [...(R() < .5 ? 'Cx' : 'CC')]; pause = 0; } }
          if (pend) { pend.t -= dt; if (pend.t <= 0) { const p = pend; pend = null; if (me.st === 'wind' && f.st === 'reel' && f.len - f.t < me.mv.len - me.t - .05) pend = { ...p, t: f.len - f.t + .01 }; else if (me.st === 'wind' && ['idle', 'rest', 'link', 'wind'].includes(f.st)) { const k = me.mv.kind, left = me.mv.len - me.t; if (f.st === 'wind') { if (f.t < f.mv.len * .4) set(f, 'idle'); else return; } if (f.st === 'rest' || f.st === 'link') set(f, 'idle'); if (p.weak) { down(1, 'guard'); f.gT = .3; } else if (k === 'crush' && !has(f, 'hands') && !has(f, 'wall')) { if (p.good && left > .2) pend = { t: Math.max(.01, left - .1), step: 1 }; else if (R() < .5) down(1, 'step'); } else if (p.good) pend = { t: Math.max(.01, left - .08), par: 1 }; else down(1, 'guard'); if (has(f, 'nails') && !pend && f.guard) f.guard = false; } else if (p.step) down(1, 'step'); else if (p.par) { down(1, 'guard'); } } }
          if (me.st === 'reel' || me.st === 'broken') { if (f.st === 'idle' && !q.length && pause > .12) { q = [...(me.st === 'broken' ? 'Cx' : R() < .6 ? 'C' : 'CC')]; pause = .06; } }
          if (f.st !== 'idle' || f.guard || pend) return; pause -= dt; if (pause > 0) return; if (f.gift >= 100 && (me.st === 'reel' || me.breath < 45 || R() < dt * .9)) { down(1, 'gift'); q = []; pause = .5; return; } if (f.breath < 16 && R() < .9) { pause = .3; return; }
          if (!q.length) { if (pause > -.01 || passive > 3) { plan(); } else { plan(); } }
          const c = q.shift(); if (c === '.') { pause = .24; return; } if (c === 'F') { strike(f, R() < .5 ? 'cut' : 'crush', { false: 1 }); return; } d.next = q.filter(x => x !== '.' && x !== 'F'); if (c === 'f') strike(f, R() < .7 ? 'cut' : 'crush', { feint: 1 }); else strike(f, KIND[c], { quick: c === 'C', late: c === 'd' }); if (!q.length) pause = (.62 + R() * .75) * lv.rest * (1 - heat * .03) * (d.act === 3 ? .72 : d.act === 2 ? .88 : 1) * (has(f, 'nails') ? .7 : 1) * (oaths.has('full') ? .8 : 1);
        }
      };
    })();

    d.down = down; d.up = up; d.force = (k, m = {}) => { if (F[1].st === 'idle') strike(F[1], k, m); };
    d.choose = yes => { if (!d.offer) return; const f = F[0]; if (yes) { f.deal = d.offer.id; if (f.deal === 'change') d.lie = 1; f.life = clamp(f.life + 8); gain(f, 60); } else { f.breath = 100; f.foot = 0; d.refused = 1; } ev('chosen', { yes, id: d.offer.id }); d.offer = null; d.wait = .8; };
    d.tick = dt => {
      if (d.over || d.offer) return; if (d.wait > 0) { d.wait -= dt; return; } d.t += dt; if (d.stand && d.t >= d.stand) { d.over = 1; d.win = 1; d.stood = 1; ev('stood', {}); return; } for (const f of F) { age(f, dt); if (d.over || d.wait > 0) return; } const me = F[0]; if (me.buf) { me.buf.t -= dt; const b = me.buf; if (b.t <= 0) me.buf = null; else if (free(me) || me.st === 'link' || (b.b === 'strike' && me.st === 'step' && me.t > .05)) { const held = me.hold; if (act(0, b.b)) { me.buf = null; if (b.b === 'strike') me.hold = held; } } }
      brain.think(dt); for (const f of d.t * 120 % 2 < 1 ? F : [F[1], F[0]]) { run(f, dt); if (d.over || d.wait > 0) return; }
      const low = Math.min(F[0].life, F[1].life), a = oaths.has('full') ? 3 : low < 33 ? 3 : low < 66 ? 2 : 1; if (a > d.act && !d.training) { d.act = a; if (d.t > .5) { d.wait = 1.7; for (const f of F) { set(f, 'idle'); f.guard = false; f.foot *= .5; f.breath = Math.max(f.breath, 60); } brain.clear(); ev('act', { act: a }); return; } }
      if (!d.offered && !o.noOffer && !d.training && !crown(0) && F[0].life < 42 && F[0].life < F[1].life - 6 && F[0].st === 'idle') { d.offered = true; d.offer = OFFERS[R() * OFFERS.length | 0]; F[0].guard = false; ev('offer', { offer: d.offer }); }
      /* when you are far ahead, one of the four speaks to him */
      if (!d.tempted && !o.noOffer && !d.training && !o.human && !crown(1) && (o.level ?? 1) > 0 && F[1].life < 38 && F[1].life < F[0].life - 14 && F[1].st === 'idle' && !/b$/.test(idb) && !oaths.has('fair')) { d.tempted = true; const q = OFFERS[R() * OFFERS.length | 0], yes = R() < ([3, 4, 8, 12, 14, 15, 16, 17, 20].includes(parseInt(idb)) ? .72 : .12); if (yes) { F[1].deal = q.id; F[1].life = clamp(F[1].life + 7); if (q.id === 'change') d.read = Math.min(1, d.read + .35); d.fell = 1; } else { F[1].breath = 100; F[1].foot = 0; } brain.clear(); d.wait = 3; ev('tempt', { f: 1, offer: q, yes }); }
    };
    d.habit = () => brain.habit(); d.sees = () => (has(F[0], 'plan') || has(F[0], 'crown') || F[0].deal === 'change') ? d.next : null;
    d.glory = () => { const s = F[0].stat, won = d.win === 0 || !!d.stood, kinds = Object.keys(s.kinds).length; const n = (won ? 700 : 120) + s.parry * 26 + s.perfect * 30 + Math.min(40, s.beat) * 9 + s.breaks * 70 + (won ? F[0].life * 5 : 0) + (won ? kinds * 40 : 0) + (won ? Math.max(0, 120 - d.t) * 2 : 0) + (1 - d.read) * 180 + (d.refused && won ? 220 : 0) + (s.sync || 0) * 22 + (d.fell && won ? 160 : 0) - (F[0].deal ? 180 : 0) + (d.stood ? 350 + (F[1].fell || 0) * 250 : 0) - (F[0].fell || 0) * 200; return Math.round(Math.max(0, n) * lv.glory * (1 + oaths.size * .25) * (1 + heat * .06) * (won ? 1 : .5) * (crown(0) && !crown(1) ? .7 : 1)); };
    return d;
  };
  const rank = g => RANKS.filter(r => g >= r[1]).at(-1);
  return { make, rank, rng };
})();
if (typeof module !== 'undefined') module.exports = Duel;
