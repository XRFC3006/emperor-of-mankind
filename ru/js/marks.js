/* Visits, saved pages and the star on every page.
   Your own visits and your list stay in your browser. The number of all visits comes from the counter in data/site.js */
const Visits = (() => {
  const V = SITE.visits || {}, BASE = 'https://abacus.jasoncameron.dev', live = !!(V.on && location.protocol === 'https:' && location.hostname === V.home), DAY = 864e5;
  const read = k => { try { return JSON.parse(localStorage.getItem(k)) || {}; } catch { return {}; } }, keep = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch {} };
  const own = {}, all = {}; for (const [k, v] of Object.entries(read('emperor-visits'))) if (Array.isArray(v) && v[0] > 0) own[k] = [v[0] | 0, +v[1] || 0]; for (const [k, v] of Object.entries(read('emperor-counts'))) if (Array.isArray(v) && v[0] >= 0) all[k] = [v[0] | 0, +v[1] || 0];
  const name = k => { const s = String(k).replace(/[^A-Za-z0-9_.-]/g, '-').slice(0, 60); return s.length < 3 ? s + '--' : s; };
  /* the counter allows 30 questions in 10 seconds. We stay below that */
  const times = [], jobs = []; let busy = false, bad = 0;
  const run = async () => {
    if (busy) return; busy = true;
    while (jobs.length && bad < 3) {
      const now = Date.now(); while (times.length && now - times[0] > 10500) times.shift(); if (times.length >= 26) { await new Promise(r => setTimeout(r, times[0] + 10600 - now)); continue; }
      const pack = jobs.splice(0, Math.min(6, 26 - times.length)); pack.forEach(() => times.push(Date.now()));
      await Promise.all(pack.map(async j => { try { const r = await fetch(`${BASE}/${j.hit ? 'hit' : 'get'}/${V.space}/${name(j.k)}`, { credentials: 'omit', referrerPolicy: 'no-referrer', cache: 'no-store' }); if (r.status === 429) { times.push(...Array(26).fill(Date.now() - 4e3)); if (!j.again) { j.again = 1; jobs.unshift(j); return; } } const n = r.status === 404 ? 0 : r.ok ? Number((await r.json()).value) : NaN; if (Number.isFinite(n) && n >= 0) { all[j.k] = [n, Date.now()]; bad = 0; } else bad++; } catch { bad++; } j.done(); }));
    }
    if (bad >= 3) jobs.splice(0).forEach(j => j.done()); busy = false; keep('emperor-counts', all);
  };
  const wait = new Map(), ask = (k, hit) => { if (!hit && wait.has(k)) return wait.get(k); const p = new Promise(done => { const j = { k, hit, done }; hit ? jobs.unshift(j) : jobs.push(j); run(); }); if (!hit) { wait.set(k, p); p.then(() => wait.delete(k)); } return p; };
  return {
    live, since: V.since, own, get down() { return bad >= 3; },
    of: k => ({ all: live && all[k] ? all[k][0] : null, mine: own[k]?.[0] || 0, last: own[k]?.[1] || 0 }),
    /* the same person coming back within half an hour is one visit */
    async enter(k) { const o = own[k], now = Date.now(), fresh = !o || now - o[1] > 18e5, before = o ? [...o] : null; if (fresh) own[k] = [(o?.[0] || 0) + 1, now]; else o[1] = now; keep('emperor-visits', own); if (live && (fresh || !all[k] || now - all[k][1] > 6e5)) await ask(k, fresh); return before; },
    /* many pages at once, step by step. stop() is asked again and again whether somebody still wants to know */
    async load(keys, step, stop, max = 1e4) { if (!live) return; const old = keys.filter(k => !all[k] || Date.now() - all[k][1] > DAY).slice(0, max); let n = 0; for (let i = 0; i < old.length; i += 24) { if (stop() || bad >= 3) return; await Promise.all(old.slice(i, i + 24).map(k => ask(k))); n = Math.min(old.length, i + 24); step(n, old.length); } },
    /* for the votes: add one, or ask how many there are. since: a number that is older than this is asked again */
    async tick(k) { const t = Date.now(); await ask(k, true); return !!all[k] && all[k][1] >= t; },
    async sum(keys, old = 6e4) { if (!live) return null; await Promise.all(keys.filter(k => !all[k] || Date.now() - all[k][1] > old).map(k => ask(k))); return keys.every(k => all[k]) ? keys.map(k => all[k][0]) : null; },
    peek: keys => live && keys.every(k => all[k]) ? keys.map(k => all[k][0]) : null,
    missing: keys => live ? keys.filter(k => !all[k]).length : 0,
    forget() { for (const k in own) delete own[k]; keep('emperor-visits', own); }
  };
})();
const Saved = (() => {
  const KEY = 'emperor-saved', cut = (x, n) => String(x ?? '').slice(0, n); let l = []; try { l = (JSON.parse(localStorage.getItem(KEY)) || []).filter(x => x && /^[a-z0-9-]{2,90}$/.test(x.h)).map(x => ({ h: x.h, t: cut(x.t, 140), k: cut(x.k, 40), at: +x.at || 0, done: +x.done || 0 })); } catch {}
  const keep = () => { try { localStorage.setItem(KEY, JSON.stringify(l)); return true; } catch { return false; } };
  return { get list() { return l; }, has: h => l.some(x => x.h === h), add(h, t, k) { if (!l.some(x => x.h === h)) l.unshift({ h, t: cut(t, 140), k: cut(k, 40), at: Date.now(), done: 0 }); return keep(); }, drop(h) { l = l.filter(x => x.h !== h); keep(); }, read(h) { const x = l.find(x => x.h === h); if (x) x.done = x.done ? 0 : Date.now(); keep(); }, clear() { l = []; keep(); } };
})();
const MOREV = globalThis.MORE ||= [];
MOREV.push(A => {
  const { pages, hero, band, pic, map, esc, look, $, $$, ago } = A, num = n => Number(n).toLocaleString('ru-RU'), many = (n, a) => `${num(n)} ${/visit/.test(a) ? plural(n, 'посещение', 'посещения', 'посещений') : plural(n, 'страница', 'страницы', 'страниц')}`;
  const star = '<svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true"><path d="M12 2.6l2.9 6.1 6.6.9-4.8 4.6 1.2 6.6L12 17.6 6.1 20.8l1.2-6.6L2.5 9.6l6.6-.9z"/></svg>';
  const named = h => globalThis.Titles?.of(h);
  let now = '', spot = null, eye, gone = false;
  const label = on => on ? 'Сохранено' : 'Сохранить, чтобы прочитать позже';
  const paint = () => {
    const n = Saved.list.filter(x => !x.done).length, my = $('#my'); my.classList.toggle('on', !!Saved.list.length); $('b', my).textContent = n || ''; my.setAttribute('aria-label', n ? `Мои сохранённые страницы, не прочитано: ${n}` : 'Мои сохранённые страницы');
    $$('[data-star]').forEach(b => { const on = Saved.has(b.dataset.star); b.setAttribute('aria-pressed', on); const s = $('span', b); if (s) s.textContent = label(on); else b.setAttribute('aria-label', `${on ? 'Сохранено' : 'Сохранить'}: ${b.dataset.t || 'эту страницу'}`); });
  };
  let quiet; const say = (text, link) => { const t = $('#toast'); t.innerHTML = `${esc(text)}${link ? ' <a href="#saved">Показать мой список</a>' : ''}`; t.hidden = false; clearTimeout(quiet); quiet = setTimeout(() => t.hidden = true, 4200); };
  const seen = k => { const v = Visits.of(k), all = v.all, bits = []; if (all != null) bits.push(`<b>${many(Math.max(all, v.mine), 'visit', 'visits')}</b>`); bits.push(v.mine > 1 ? `Ты здесь ${num(v.mine)}-й раз` : 'Ты здесь впервые'); return bits.join('<i></i>'); };
  const where = key => { const h = location.hash.slice(1) || 'home'; return /^(event|primarch|fight|compare)-/.test(h) || !key ? h : key; };
  const title = h => named(h)?.t || $('#view h1')?.textContent.trim() || document.title;
  const bar = async key => {
    eye?.disconnect(); $('#starf').hidden = true; if (key === 'quiz' || key === 'saved') return paint();
    const h = where(key), first = $('#view').firstElementChild, b = document.createElement('div'), t = title(h), k = named(h)?.k || 'Страница'; b.className = 'pgbar'; b.innerHTML = `<div class="wrap"><button type="button" class="star" data-star="${h}" aria-pressed="false">${star}<span>${label(false)}</span></button><p id="seen"></p></div>`; Object.assign($('button', b).dataset, { t, k });
    first?.matches('.hero') ? first.after(b) : first?.before(b); const f = $('#starf'); f.dataset.star = h; f.dataset.t = t; f.dataset.k = k; paint();
    eye = new IntersectionObserver(e => { f.hidden = e[0].isIntersecting || e[0].boundingClientRect.top > 0; }); eye.observe(b);
    const show = () => { const s = $('#seen'); if (s && now === key) s.innerHTML = seen(key); }, p = Visits.enter(key); show(); await p; show();
  };
  const card = (x, i) => { const n = named(x.h) || {}; return `<article class="mine${x.done ? ' done' : ''}"><a href="#${x.h}">${pic(n.sc || 'secundus')}<span><small>${esc(n.k || x.k || 'Страница')}. ${x.done ? 'Читать' : 'Сохранено'} ${ago(x.done || x.at)}</small><b>${esc(n.t || x.t)}</b></span></a><div><button type="button" data-read="${x.h}">${x.done ? 'Вернуть' : 'Прочитано'}</button><button type="button" data-unstar="${x.h}">Убрать</button></div></article>`; };
  const pack = () => location.href.split('#')[0] + '#saved.' + Saved.list.slice(0, 60).map(x => x.h).join('~');
  pages.saved = more => {
    look('#0c0906', '#ffc977'); const l = Saved.list, todo = l.filter(x => !x.done), done = l.filter(x => x.done), known = Object.entries(Visits.own).filter(([k]) => k !== 'saved' && named(k)), late = known.sort((a, b) => b[1][1] - a[1][1]).slice(0, 12), often = [...known].sort((a, b) => b[1][0] - a[1][0]).filter(x => x[1][0] > 1).slice(0, 5);
    const add = (more || '').split('~').filter(h => /^[a-z0-9-]{2,90}$/.test(h) && named(h) && !Saved.has(h)).slice(0, 60);
    return hero('cell', `<h1 tabindex="-1">Мои сохранённые страницы</h1><p class="lead">${l.length ? `Тебя ждёт: ${many(todo.length, 'страница', 'страницы')}.${done.length ? ` Прочитано: ${num(done.length)}.` : ''}` : 'Твой список пока пуст. Нажми на звезду на любой странице, и ты найдёшь её здесь.'}</p><div class="btns">${todo.length ? `<a class="btn on" href="#${todo[todo.length - 1].h}">Открыть самую старую</a>` : '<a class="btn on" href="#library">Перейти в библиотеку</a>'}${l.length ? '<button class="btn" type="button" id="mv">Скопировать мой список ссылкой</button>' : ''}</div>`, { cls: 'short' })
      + (add.length ? band('Кто-то прислал тебе список', `<p>${many(add.length, 'page', 'pages')}: ${add.slice(0, 8).map(h => named(h).t).join(', ')}${add.length > 8 ? ' и другие' : ''}.</p><div class="btns" style="margin-top:18px"><button class="btn on" type="button" data-take="${add.join('~')}">Добавить в мой список</button><a class="btn" href="#saved">Нет, спасибо</a></div>`, 1) : '')
      + (todo.length ? band('Прочитать', `<div class="mines">${map(todo, card)}</div>`) : '') + (done.length ? band('Уже прочитано', `<div class="mines">${map(done, card)}</div>`, 1) : '')
      + (!l.length ? band('Хорошие страницы для начала', `<div class="cards">${map(['emperor', 'primarch-9', 'battle-isstvan5', 'lib-imperator', 'lib-gloriana', 'book-1', 'world-terra', 'lib-golden-throne'].filter(named), h => `<a href="#${h}"><b>${named(h).t}</b><span>${named(h).k}</span></a>`)}</div>`) : '')
      + (late.length ? band('Где ты был в последний раз', `<div class="cards">${map(late, ([k, v]) => `<a href="#${k}"><b>${named(k).t}</b><span>${ago(v[1])}, ${many(v[0], 'visit', 'visits')}</span></a>`)}</div>${often.length ? `<p style="margin-top:20px">Чаще всего ты возвращаешься сюда: ${often.map(([k, v]) => `<a href="#${k}">${named(k).t}</a> (${num(v[0])})`).join(', ')}.</p>` : ''}`, todo.length && !done.length) : '')
      + band('Полезно знать', `<p style="max-width:42em">Аккаунт не нужен. Твой список и твои визиты хранятся только в этом браузере, и никто другой их не видит. Если хочешь видеть их и на телефоне, скопируй список ссылкой и открой её там. Если удалишь данные браузера, список исчезнет.</p><p style="max-width:42em;margin-top:12px">${Visits.live ? `Все визиты считаются с ${Visits.since}, без имён и без cookie.` : 'Число всех визитов видно на публичном сайте.'}</p><div class="btns" style="margin-top:20px">${l.length ? '<button class="btn" type="button" id="wipe1">Очистить мой список</button>' : ''}<button class="btn" type="button" id="wipe2">Забыть мои визиты</button></div>`);
  };
  const redo = () => { const y = scrollY; $('#view').innerHTML = pages.saved(); A.paint($('#view')); paint(); scrollTo(0, y); };
  document.addEventListener('click', async e => {
    const b = e.target.closest('[data-star],[data-read],[data-unstar],[data-take],#mv,#wipe1,#wipe2'); if (!b) return; const d = b.dataset;
    if (d.star) { e.preventDefault(); e.stopPropagation(); if (Saved.has(d.star)) { Saved.drop(d.star); say('Убрано из твоего списка.'); } else say(Saved.add(d.star, named(d.star)?.t || d.t, named(d.star)?.k || d.k) ? 'Сохранено, чтобы прочитать позже.' : 'Пока сохранено. Твой браузер не разрешает нам хранить это.', 1); return paint(); }
    if (d.read) { Saved.read(d.read); return redo(); } if (d.unstar) { Saved.drop(d.unstar); return redo(); }
    if (d.take) { d.take.split('~').reverse().forEach(h => Saved.add(h, named(h).t, named(h).k)); location.hash = 'saved'; return; }
    if (b.id === 'mv') { const u = pack(); try { await navigator.clipboard.writeText(u); b.textContent = 'Скопировано. Открой ссылку на другом устройстве'; } catch { b.insertAdjacentHTML('afterend', `<label class="copyit">Скопировать эту ссылку<input readonly value="${esc(u)}"></label>`); $('.copyit input').select(); } return; }
    if (b.dataset.sure) { b.id === 'wipe1' ? Saved.clear() : Visits.forget(); return redo(); } b.dataset.sure = 1; b.textContent = 'Точно? Нажми ещё раз';
  }, true);
  return {
    route: h => h === 'saved' ? [pages.saved(), 'saved'] : h.startsWith('saved.') ? [pages.saved(h.slice(6)), 'saved', 'saved'] : null,
    after: key => { now = key; bar(key); }, find: put => put('Страница', 'Мои сохранённые страницы', 'звезда избранное закладки прочитать позже список история визиты saved bookmarks', 'saved', 2), repaint: paint
  };
});
