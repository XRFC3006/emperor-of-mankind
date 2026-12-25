/* One-click votes without an account, and the Primarchs' Cup.
   Every answer has its own number at the free counter of data/site.js. A click adds one. Only the number is kept, not who voted.
   One vote for each browser. Somebody who really wants to can cheat, so these numbers are a mood and not a proof */
const Vote = (() => {
  const KEY = 'emperor-votes', hash = s => [...s].reduce((a, c) => a * 33 + c.charCodeAt(0) >>> 0, 5381).toString(36); let mine = {};
  try { for (const [k, v] of Object.entries(JSON.parse(localStorage.getItem(KEY)) || {})) if (Array.isArray(v) && v[0] >= 0) mine[k] = [v[0] | 0, +v[1] || 0, v[2] ? 1 : 0]; } catch {}
  const keep = () => { try { localStorage.setItem(KEY, JSON.stringify(mine)); } catch {} }, id = (t, i) => `v${i}-${t.length > 50 ? t.slice(0, 40) + '-' + hash(t) : t}`, ids = (t, n) => Array.from({ length: n }, (_, i) => id(t, i));
  const send = async t => { const m = mine[t]; if (!m || m[2] || !Visits.live) return; m[2] = 1; keep(); if (!await Visits.tick(id(t, m[0]))) { m[2] = 0; keep(); } };
  return {
    live: Visits.live, of: t => mine[t] ? mine[t][0] : -1, sent: t => !!mine[t]?.[2],
    async cast(t, i) { if (mine[t]?.[2]) return; mine[t] = [i, Date.now(), 0]; keep(); await send(t); },
    count: (t, n, old) => Visits.sum(ids(t, n), old), peek: (t, n) => Visits.peek(ids(t, n)),
    /* votes that did not get through last time */
    again() { for (const t of Object.keys(mine).slice(-6)) if (!mine[t][2]) send(t); }
  };
})();
const MOREC = globalThis.MORE ||= [];
MOREC.push(A => {
  const { pages, hero, band, pic, map, esc, look, $, $$, L } = A, num = n => Number(n).toLocaleString('ru-RU'), many = n => `${num(n)} ${plural(n, 'голос', 'голоса', 'голосов')}`, shown = {};
  /* a box to vote in. opts: [text, small text, colour] */
  const inside = (t, opts) => {
    const slim = /^theory-/.test(t), n = opts.length, me = Vote.of(t), c = Vote.peek(t, n), sum = c ? c.reduce((a, b) => a + b, 0) : 0, show = me >= 0 || shown[t];
    return `<div class="vrow">${map(opts, (o, i) => { const p = sum ? n === 2 && i ? 100 - Math.round(c[0] / sum * 100) : Math.round(c[i] / sum * 100) : 0; return `<button type="button" data-v="${i}" aria-pressed="${me === i}"${Vote.sent(t) ? ' aria-disabled="true"' : ''} style="--k:${o[2] || 'var(--ac)'}"><u style="width:${show ? p : 0}%"></u><b>${o[0]}</b>${o[1] ? `<small>${o[1]}</small>` : ''}${show && c ? `<i>${p}%</i>` : ''}</button>`; })}</div><p class="vsay" role="status">${me >= 0 ? Vote.live ? c ? `${Vote.sent(t) ? 'Твой голос учтён. Спасибо.' : 'Твой голос уже в пути.'} Уже ${many(sum)}.` : 'Твой голос сохранён. Числа сейчас загрузить не удалось.' : 'Сохранено. Эта копия сайта не умеет считать голоса. На публичном сайте каждый голос считается для всех.' : c ? sum ? `Уже ${many(sum)}.${slim ? '' : ' Хватит одного нажатия, аккаунт не нужен.'}${show ? '' : ` <button type="button" class="lnk" data-vshow>Показать результат</button>`}` : slim ? '' : 'Ещё никто не голосовал. Ты можешь стать первым. Хватит одного нажатия, аккаунт не нужен.' : slim ? '' : 'Хватит одного нажатия, аккаунт не нужен.'}</p>`;
  };
  const reg = {}, box = (t, opts, cls = '') => { reg[t] = opts; return `<div class="vbox ${cls}" data-vt="${esc(t)}">${inside(t, opts)}</div>`; };
  const redraw = b => { const t = b.dataset.vt, f = b.contains(document.activeElement) ? document.activeElement.dataset.v : null; if (!reg[t]) return; b.innerHTML = inside(t, reg[t]); if (f != null) $(`[data-v="${f}"]`, b)?.focus({ preventScroll: true }); };
  const load = async b => { const t = b.dataset.vt; if (!Vote.live || !reg[t]) return; await Vote.count(t, reg[t].length); if (b.isConnected) redraw(b); };
  /* ask for the numbers only when a box comes into view */
  const eye = new IntersectionObserver(es => { for (const e of es) if (e.isIntersecting) { eye.unobserve(e.target); load(e.target); } }, { rootMargin: '200px' });
  document.addEventListener('click', async e => {
    const s = e.target.closest('[data-vshow]'), b = e.target.closest('.vbox [data-v]'), w = e.target.closest('.vbox'); if (!w || !(s || b)) return; const t = w.dataset.vt;
    if (s) { shown[t] = 1; return redraw(w); } if (Vote.sent(t)) return; const p = Vote.cast(t, +b.dataset.v); redraw(w); await p; if (Vote.live) await Vote.count(t, reg[t].length, 0); if (w.isConnected) redraw(w); document.dispatchEvent(new CustomEvent('voted', { detail: t }));
  });

  /* ---- the Primarchs' Cup. A new round every Monday (UTC), a new cup after the final. Nobody has to press anything:
     who meets whom follows from the number of the cup and from the votes of the rounds before */
  const T0 = Date.UTC(2026, 11, 21), WEEK = 6048e5, ROUNDS = ['Первые две дуэли', 'Последние шестнадцать', 'Четвертьфинал', 'Полуфинал', 'Финал'], DUR = ROUNDS.length * WEEK, KEEP = 'emperor-cup';
  const now = () => { const t = Math.max(0, Date.now() - T0), c = Math.floor(t / DUR), r = Math.floor(t % DUR / WEEK); return { c, r, end: T0 + c * DUR + (r + 1) * WEEK }; };
  const draw = c => { const r = Duel.rng(c * 7919 + 40), a = [...Arena.NAMES]; for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(r() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const topic = (c, r, a, b) => `cup${c}-${r}-${Math.min(a, b)}-${Math.max(a, b)}`, sure = (a, b) => Arena.pair(a, b).duel >= 50 ? a : b;
  let old = {}; try { old = JSON.parse(localStorage.getItem(KEEP)) || {}; } catch {}
  /* all duels of all rounds up to today: [{ a, b, n: [votes, votes] or null, win }] */
  const plan = async (c, upTo) => {
    const o = draw(c), out = []; let list = [[o[0], o[1]], [o[2], o[3]]], ok = true;
    for (let r = 0; r <= upTo; r++) {
      const done = r < upTo, M = await Promise.all(list.map(async ([a, b]) => { const t = topic(c, r, a, b), lo = Math.min(a, b); let n = done && old[t]; if (!Array.isArray(n)) { n = Vote.live ? await Vote.count(t, 2, done ? 0 : 6e4) : null; if (n && done) { old[t] = n; try { localStorage.setItem(KEEP, JSON.stringify(old)); } catch {} } } if (!n && Vote.live) ok = false; const x = n ? a === lo ? n : [n[1], n[0]] : null; return { a, b, t, n: x, win: done ? x && x[0] !== x[1] ? x[0] > x[1] ? a : b : sure(a, b) : 0, even: done && x && x[0] === x[1] }; }));
      out.push(M); const w = M.map(m => m.win); if (r === 0) { const rest = o.slice(4); list = [[w[0], rest[0]], [w[1], rest[1]], ...Array.from({ length: 6 }, (_, i) => [rest[2 + i * 2], rest[3 + i * 2]])]; } else list = Array.from({ length: list.length / 2 }, (_, i) => [w[i * 2], w[i * 2 + 1]]);
    }
    return { M: out, ok };
  };
  const face = n => L(n).ac, left = end => { const h = Math.max(0, Math.ceil((end - Date.now()) / 36e5)); return h > 48 ? `Осталось ${Math.round(h / 24)} ${plural(Math.round(h / 24),'день','дня','дней')}` : h > 1 ? `Осталось ${h} ${plural(h,'час','часа','часов')}` : 'Последний час'; };
  const duelBox = m => `<article class="cupd" style="--a1:${face(m.a)};--a2:${face(m.b)}"><div class="cupp">${pic(L(m.a).sc)}${pic(L(m.b).sc)}<span>VS</span></div>${box(m.t, m.a < m.b ? [[SHORT[m.a], L(m.a).name, face(m.a)], [SHORT[m.b], L(m.b).name, face(m.b)]] : [[SHORT[m.b], L(m.b).name, face(m.b)], [SHORT[m.a], L(m.a).name, face(m.a)]])}<p class="dim"><a href="#fight-${m.a}-${m.b}">Сначала пусть сразятся на арене</a></p></article>`;
  pages.cup = () => {
    look('#0e0907', '#ffc27a'); const { c, r, end } = now();
    return hero('nuceria', `<p class="kick">Кубок примархов, номер ${c + 1}</p><h1 tabindex="-1">Победителя выбираешь ты</h1><p class="lead">Восемнадцать братьев, пять недель, остаётся один. На этот раз решают не кубики, не числа и не книга. Только голоса фанатов.</p>`, { cls: 'short' })
      + `<section class="band"><div class="wrap"><h2>${ROUNDS[r]}</h2><p class="lead cupt"><b>${left(end)}.</b> Раунд заканчивается в воскресенье, ${new Date(end - 1).toLocaleDateString('ru-RU', { day: 'numeric', month: 'long', timeZone: 'UTC' })}, в полночь по Лондону. Потом сам начнётся следующий.</p><div id="cupnow"><p class="dim">Загрузка …</p></div></div></section>`
      + band('Путь к финалу', '<div id="cuptree"><p class="dim">Загрузка …</p></div>', 1)
      + band('Как это работает', `<div class="dl"><div><h3>Одно нажатие, один голос</h3><p>Аккаунт не нужен. В каждой дуэли у тебя один голос, и забрать его назад нельзя.</p></div><div><h3>Новый раунд каждый понедельник</h3><p>Сначала две малые дуэли, потому что восемнадцать неудобное число для кубка. Потом шестнадцать, восемь, четыре и финал.</p></div><div><h3>Если ничья</h3><p>Если у двух братьев поровну голосов, дальше идёт тот, кто сильнее на нашей арене.</p></div><div><h3>Честно</h3><p>Мы считаем голоса, а не людей. Имён мы не знаем, поэтому кто-то может проголосовать с двух устройств. Считай это игрой.</p></div></div>`);
  };
  const drawCup = async () => {
    const at = now(), a = $('#cupnow'), b = $('#cuptree'), card = $('#cuphome'); if (!a && !card) return; const P = await plan(at.c, at.r), M = P.M[at.r];
    /* without the counter we do not know who has won the rounds before, so we do not guess */
    if (Vote.live && !P.ok && at.r > 0) { const no = '<p class="lead">Счётчик сейчас не отвечает, поэтому мы не знаем, кто ещё в кубке. Загляни через несколько минут.</p>'; if (card?.isConnected) card.innerHTML = no; if (a?.isConnected) { a.innerHTML = no; b.innerHTML = ''; } return; }
    if (card?.isConnected) { const m = M[Math.floor(Date.now() / 864e5) % M.length]; card.innerHTML = duelBox(m); A.paint(card); $$('.vbox', card).forEach(x => eye.observe(x)); }
    if (!a?.isConnected) return;
    a.innerHTML = `${P.ok ? '' : '<p class="dim">Счётчик сейчас не отвечает. Твой голос сохранён и будет отправлен позже.</p>'}<div class="cups n${M.length}">${map(M, duelBox)}</div>`;
    b.innerHTML = `${Vote.live ? '' : '<p class="dim">Эта копия сайта не может загрузить голоса. Здесь показана наша догадка.</p>'}<div class="tree">${map(ROUNDS, (t, r) => `<div><h3>${t}</h3>${r <= at.r ? map(P.M[r], m => `<p style="--a1:${face(m.a)};--a2:${face(m.b)}">${map([[m.a, 0], [m.b, 1]], ([n, i]) => `<span class="${m.win === n ? 'w' : m.win ? 'l' : ''}" style="--k:${face(n)}"><b>${SHORT[n]}</b>${m.n && (m.win || Vote.of(m.t) >= 0) ? `<i>${num(m.n[i])}</i>` : ''}</span>`)}${m.even ? '<small>Голосов поровну. Решила арена.</small>' : ''}</p>`) : `<p class="soon">С ${new Date(T0 + at.c * DUR + r * WEEK).toLocaleDateString('ru-RU', { day: 'numeric', month: 'long', timeZone: 'UTC' })}</p>`}</div>`)}</div>`;
    A.paint(a); $$('.vbox', a).forEach(x => eye.observe(x));
  };
  document.addEventListener('voted', e => { if (/^cup/.test(e.detail) && $('#cuptree')) { const y = scrollY; plan(now().c, now().r).then(() => scrollTo(0, y)); } });
  /* the votes on a fight. The form counts: the man and the daemon prince are two different fighters */
  const fightKey = (a, b) => { const s = [a, b].sort((x, y) => parseInt(x) - parseInt(y) || x.length - y.length); return [`fight-${s[0]}-${s[1]}`, s]; };
  const fight = (a, b) => { if (a === b) return ''; const [t, s] = fightKey(a, b), S = s.map(k => Arena.man(k)), two = S[0].n === S[1].n; return box(t, [...S.map(x => [two ? MEN[x.id].l : x.name, two ? x.name : x.form, x.col]), ['Никто', 'Он закончился без победителя', '#a89c90']]); };
  return {
    voteBox: box, voteFight: fight, voteCount: (t, n) => Vote.peek(t, n), route: h => h === 'cup' ? [pages.cup(), 'arena'] : null,
    after: () => { $$('.vbox').forEach(b => eye.observe(b)); drawCup(); }, find: put => put('Страница', 'Кубок примархов', 'турнир голосование сетка раунд финал кто победит лучший примарх cup vote', 'cup', 8)
  };
});
Vote.again();
