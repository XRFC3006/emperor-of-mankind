/* Helps for the reader: three ways to begin, the books in which a page can be checked, how this site is made, the reading list with spoiler protection, and the picture of a test result */
/* the address of the readable copy of a page (folder read/), so that a link shows its own title and picture. null if there is no copy */
const PageFile = h => {
  const s = (x, k) => String(enOf(x, k)).toLowerCase().normalize('NFD').replace(/[\u0300-\u036f’']/g, '').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, ''), m = h.split('-'), P = PRIMARCHS.find(p => p.n === +m[1]), who = PEOPLE.find(p => p.id === h);
  if (m[0] === 'primarch') return P ? s(P.name) + (m[2] === 'after' ? P.after ? '-after-the-fall' : null : '') : null;
  if (m[0] === 'legion') { const l = LEGIONS[m[1] - 1]; return l ? P ? s(l.name, 'legion').replace(/-legion$/, '') + '-legion' : 'legion-' + l.r.toLowerCase() : null; }
  if (m[0] === 'book') { const b = NOVELS[m[1] - 1]; return b ? 'book-' + s(b[1], 'book') : null; }
  if (m[0] === 'fight') { const a = +m[1], b = +m[2]; return a > 0 && b > 0 && a < b && b < 21 && SHORT[a] && SHORT[b] ? `${s(SHORT[a], 'short')}-against-${s(SHORT[b], 'short')}` : null; }
  if (who) return s(who.name);
  if (/^(home|saved|ideas|responses|quiz|arena|map-.*|compare-.*|event-.*|you-.*|library-ranking)$/.test(h)) return null;
  return globalThis.Titles?.of(h) || ['life', 'about', 'start', 'cup'].includes(h) ? h : null;
};
const PageUrl = h => { const f = PageFile(h), base = `https://xrfc3006.github.io/${SITE.repo.split('/')[1]}/`; return f ? `${base}read/ru/${f}.html` : `${base}?lang=ru#${h}`; };
const Read = (() => {
  const KEY = 'emperor-read'; let d = { n: [], hide: false }; try { const x = JSON.parse(localStorage.getItem(KEY)); if (x) d = { n: (x.n || []).filter(n => NOVELS[n - 1]).map(Number), hide: !!x.hide }; } catch {}
  const keep = () => { try { localStorage.setItem(KEY, JSON.stringify(d)); } catch {} };
  return { has: n => d.n.includes(+n), get count() { return d.n.length; }, get hide() { return d.hide; }, flip(n) { d.n = d.n.includes(+n) ? d.n.filter(x => x !== +n) : [...d.n, +n]; keep(); }, set hide(v) { d.hide = !!v; keep(); } };
})();
const MOREG = globalThis.MORE ||= [];
MOREG.push(A => {
  const { pages, hero, band, pic, map, esc, look, $, $$, gloss, P, L, who } = A, titled = h => Titles.of(h);

  /* ---- where to begin. [address, why, minutes]; the button of the first step starts the film */
  const PATHS = [
    { id: 'new', t: 'Я здесь впервые', s: 'Ты не знаешь ничего или слышал только название. После этого пути ты поймёшь любую историю на этом сайте.', sc: 'oldnight', k: '#ffcf7a', l: [['film', 'История Императора как фильм, со звуком', 4], ['lib-grimdark', 'Что это за мир и почему в нём нет по-настоящему хороших', 2], ['emperor', 'Кто такой Император и чего он хотел', 5], ['lib-warp', 'Варп. Без него ничего не понять', 2], ['primarchs', 'Двадцать его сыновей. Выбери того, чья картинка тебе нравится', 5], ['battle-isstvan3', 'День, когда братья стали врагами', 4], ['test', 'А кем был бы ты?', 12]] },
    { id: 'fan', t: 'Я знаю основы', s: 'Ты знаешь, кто такой Хорус. Теперь ты хочешь понять, почему всё это случилось.', sc: 'istvaan5', k: '#ff9a7a', l: [['primarch-16', 'Хорус. Лучший из них, и то, что его сломало', 5], ['battle-isstvan5', 'Худшее предательство войны, шаг за шагом', 5], ['primarch-14-after', 'Что бог делает из человека', 4], ['webway', 'Тайный замысел Императора и кто его разрушил', 3], ['battle-siege', 'Последняя битва на Терре', 6], ['map', 'Галактика сквозь время. Нажми «Проиграть историю» под картой', 4], ['cup', 'Голосуй: кто пройдёт в следующий раунд?', 1]] },
    { id: 'pro', t: 'Я знаю всё', s: 'Правда? Тогда ищи наши ошибки.', sc: 'warp', k: '#c9b8ff', l: [['legion-2', 'Два Легиона, которые нельзя называть', 3], ['lib-void-dragon', 'Что спит под Марсом?', 3], ['lib-men-of-iron', 'Война до всех войн', 3], ['sureka', 'Она не может умереть и читает сказки на ночь. Знаешь, какую дверь она охраняла?', 3], ['theories', 'Великие теории. Скажи, веришь ли ты в них', 8], ['chronicle', 'Каждая дата в строгом порядке. Нет ли среди них ошибочной?', 10], ['ideas', 'Скажи нам, где мы ошиблись', 2]] }
  ];
  for (const p of PATHS) p.l = p.l.map(x => x[0] === 'webway' ? ['battle-webway', ...x.slice(1)] : x);
  const been = h => h === 'film' ? !!Visits.own.film : !!Visits.own[h], time = p => p.l.reduce((a, x) => a + x[2], 0), next = p => p.l.find(x => !been(x[0]));
  const doorsStart = () => `<div class="paths">${map(PATHS, p => { const n = p.l.filter(x => been(x[0])).length; return `<a class="door sc" href="#start-${p.id}" style="--k:${p.k}">${pic(p.sc)}<span><b>${p.t}</b><small>${p.s}</small><small class="pt">${n ? `Пройдено ${n} из ${p.l.length}` : `${p.l.length} ${plural(p.l.length,'шаг','шага','шагов')}, около ${time(p)} ${plural(time(p),'минуты','минут','минут')}`}</small></span></a>`; })}</div>`;
  pages.start = id => {
    look('#0c0906', '#ffcf7a'); const p = PATHS.find(x => x.id === id) || null;
    if (!p) return hero('oldnight', `<p class="kick">С чего мне начать?</p><h1 tabindex="-1">Начни здесь</h1><p class="lead">Этой истории сорок лет, и у неё нет начала, с которым согласны все. Скажи, сколько ты знаешь, и мы возьмём тебя за руку.</p>`, { cls: 'short' }) + `<section class="band"><div class="wrap">${doorsStart()}</div></section>` + band('По одному слову за раз', `<p style="max-width:42em">Если слово на странице подчёркнуто, нажми на него и узнаешь, что оно значит. Если потерялся, нажми «Поиск» наверху. А кнопка «Назад» внизу всегда вернёт тебя туда, где ты был.</p>`, 1);
    const n = next(p), done = p.l.filter(x => been(x[0])).length;
    return hero(p.sc, `<p class="kick"><a href="#start">Начни здесь</a></p><h1 tabindex="-1">${p.t}</h1><p class="lead">${p.s}</p><div class="btns">${n ? n[0] === 'film' ? '<button class="btn on" type="button" data-show data-film>Смотреть фильм</button>' : `<a class="btn on" href="#${n[0]}">${done ? 'Дальше' : 'Начать'}</a>` : '<a class="btn on" href="#start">Ты прошёл весь путь. Выбери следующий</a>'}</div>`, { cls: 'short' })
      + `<section class="band"><div class="wrap"><div class="prog"><u><i style="width:${done / p.l.length * 100}%"></i></u><span>Пройдено ${done} из ${p.l.length}. Весь путь займёт около ${time(p)} ${plural(time(p),'минуты','минут','минут')}.</span></div><ol class="steps3" style="--k:${p.k}">${map(p.l, (x, i) => { const t = x[0] === 'film' ? { t: 'Фильм', sc: 'throne' } : titled(x[0]) || { t: x[0], sc: 'secundus' }, in2 = `${pic(t.sc)}<i>${been(x[0]) ? '✓' : i + 1}</i><span><b>${t.t}</b><small>${x[1]}</small></span><em>${x[2]} мин</em>`; return `<li class="${been(x[0]) ? 'done' : ''}">${x[0] === 'film' ? `<button type="button" data-show data-film>${in2}</button>` : `<a href="#${x[0]}">${in2}</a>`}</li>`; })}</ol></div></section>`
      + band('Другие пути', `<div class="cards">${map(PATHS.filter(x => x !== p), x => `<a href="#start-${x.id}"><b>${x.t}</b><span>${x.s}</span></a>`)}</div>`, 1);
  };
  document.addEventListener('click', e => { if (e.target.closest('[data-film]')) { Visits.own.film = [1, Date.now()]; try { localStorage.setItem('emperor-visits', JSON.stringify(Visits.own)); } catch {} } }, true);

  /* ---- all twelve chapters on one page, only to read */
  pages.life = () => { look('#0d0806', '#ffcf7a'); const u = new Set(); return hero('golden', `<p class="kick">Двенадцать глав, около десяти минут</p><h1 tabindex="-1">Жизнь Императора</h1><p class="lead">От деревни у реки до Золотого Трона. Вся история на одной странице, чтобы читать спокойно.</p>`, { cls: 'short' }) + `<section class="band"><div class="wrap life">${map(CHAPTERS, (c, i) => `<article><p class="kick">Глава ${i + 1}. ${c.w}</p><h2>${c.t}</h2>${map(c.p, p => `<p>${gloss(p, u)}</p>`)}</article>`)}<div class="btns"><a class="btn on" href="#emperor">Больше о нём</a><a class="btn" href="#heresy">Война его сыновей</a></div></div></section>`; };

  /* ---- how this site is made */
  pages.about = () => {
    look('#0c0b0a', '#d8d2c4');
    return hero('lab', `<p class="kick">Честно</p><h1 tabindex="-1">Как сделан этот сайт</h1><p class="lead">Ты должен знать, кто всё это рассказывает и насколько ему можно верить.</p>`, { cls: 'short' })
      + band('', `<div class="two even abt"><div><h2>Сделано с помощью ИИ</h2><p>Большинство текстов, нарисованные сцены, музыка и сама программа сделаны с помощью Claude, ИИ компании Anthropic. Админы этого сайта — фанаты. Они решают, что строить, и исправляют, когда кто-то находит ошибку.</p><p>ИИ может ошибаться и при этом звучать очень уверенно. Поэтому каждая страница об истории называет книги, по которым её можно проверить, и ведёт в фанатскую энциклопедию, где у фактов есть источники. Русский текст тоже перевёл ИИ, так что говори нам и о странных словах.</p><p>Здесь нет официальных картинок и текста, списанного из книг. Всё рассказано нашими словами.</p></div><div><h2>Что здесь канон, а что нет</h2><ul class="canon"><li><b>Из книг</b> Страницы о людях, Легионах, мирах, битвах, оружии и словах, а также хроника. Если две книги говорят разное, мы стараемся об этом сказать.</li><li><b>Придумано нами</b> Арена: числа, приёмы и правила мест. Тест личности. Очки за силу, скорость и прочее. Фильм берёт сцены из книг, но картинки наши.</li><li><b>Только догадки</b> Теории фанатов. Для этого они и нужны.</li><li><b>От вас</b> Голоса и комментарии. Они показывают, что думают фанаты, а не что правда.</li></ul></div></div>`)
      + band('Мы где-то ошиблись?', `<p class="lead" style="max-width:40em">Тогда скажи нам, лучше всего с названием книги. Мнение фанатов здесь важнее всего.</p><div class="btns" style="margin-top:18px"><a class="btn on" href="#ideas">Рассказать</a><a class="btn" href="#library-sources">Все наши источники</a></div>`, 1)
      + band('Мелким шрифтом', `<div class="dl"><div><h3>Неофициально</h3><p>Это неофициальный сайт фанатов. Games Workshop его не делала и не одобряла. Warhammer 40,000 и все его названия принадлежат Games Workshop. Здесь никто не зарабатывает: ни рекламы, ни товаров.</p></div><div><h3>Что мы знаем о тебе</h3><p>Ничего. Здесь нет аккаунтов и нет cookie. Твой список, твои голоса и твой тест остаются в твоём браузере. Бесплатный счётчик получает имя страницы или ответа и прибавляет единицу. Как любой сервер, он на миг видит твой интернет-адрес.</p></div><div><h3>Голоса</h3><p>Один голос на один браузер. Обмануть легко, поэтому считай эти числа просто настроением.</p></div></div>`);
  };

  /* ---- the books in which a page can be checked. It stands at the end of the page, above the links to the encyclopaedias */
  const cite = key => {
    const l = CITES[key.replace(/-after$/, '')], v = $('#view'), deep = $('.cards.deep', v); if (!l && !(key.startsWith('lib-') && deep)) return; const own = /^lib-/.test(key) && DEEP[key.slice(4)]?.b; if ($('.cites', v)) return;
    const html = `<div class="cites"><h3>Книги, по которым можно проверить эту страницу</h3>${own ? `<p>${Titles.books(own)}.</p>` : l ? `<ul>${map(l, b => `<li>${Titles.books(b)}</li>`)}</ul>` : '<p>Точную книгу мы ещё ищем. Энциклопедия ниже называет свои источники.</p>'}<p class="dim">Кодексы — это книги правил игры с историей каждой стороны. Новые выходят раз в несколько лет. Здесь что-то не так? <a href="#ideas">Скажи нам</a>. <a href="#about">Как сделан этот сайт</a></p></div>`;
    if (deep) { deep.insertAdjacentHTML('beforebegin', html); const h = $('h2', deep.closest('.band')); if (h) h.textContent = 'Проверь и узнай больше'; } else { const pg = $('.pager', v), s = document.createElement('section'); s.className = 'band alt'; s.innerHTML = `<div class="wrap">${html}</div>`; pg ? pg.before(s) : v.append(s); }
  };

  /* ---- the reading list and the spoilers */
  const hid = new Set(), list = () => {
    const ol = $('ol.novels'); if (!ol) return; let b = $('#rl'); if (!b) { b = document.createElement('div'); b.id = 'rl'; ol.before(b); $$('li', ol).forEach((li, i) => { li.lastElementChild.insertAdjacentHTML('beforeend', `<button type="button" class="tick" data-tick="${i + 1}"></button>`); }); }
    const n = Read.count, nx = NOVELS.find(x => !Read.has(x[0])); b.innerHTML = `<div class="prog"><u><i style="width:${n / NOVELS.length * 100}%"></i></u><span><b>Прочитано ${n} из ${NOVELS.length}.</b> ${n === NOVELS.length ? 'Все до единой. Мы склоняем перед тобой голову.' : n ? `Следующая: <a href="#book-${nx[0]}">${nx[1]}</a>.` : 'Отметь книгу, когда прочитаешь её.'}</span></div><label class="sw"><input type="checkbox" id="rl-h"${Read.hide ? ' checked' : ''}><i aria-hidden="true"></i><span>Скрывать, что происходит в книгах, которые я не читал<small>Это работает в этом списке и на страницах 64 романов. Все остальные страницы рассказывают историю целиком.</small></span></label>`;
    ol.classList.toggle('safe', Read.hide); $$('.tick', ol).forEach(t => { const r = Read.has(t.dataset.tick); t.setAttribute('aria-pressed', r); t.textContent = r ? '✓ Прочитано' : 'Отметить как прочитанное'; t.setAttribute('aria-label', `${NOVELS[t.dataset.tick - 1][1]}: ${r ? 'read' : 'отметить как прочитанное'}`); t.closest('li').classList.toggle('read', r); });
  };
  const bookPage = key => {
    const n = +(/^book-(\d+)$/.exec(key) || [])[1]; if (!n) return; const v = $('#view'), h = $('.hero .wrap', v); if (!$('.bt', h)) h.insertAdjacentHTML('beforeend', '<div class="btns bt"></div>'); const r = Read.has(n), veil = Read.hide && !r && !hid.has(n);
    $('.bt', h).innerHTML = `<button type="button" class="btn${r ? ' on' : ''}" data-tick="${n}" aria-pressed="${r}">${r ? '✓ Прочитано' : 'Я это прочитал'}</button><a class="btn" href="#library-books" data-bk="rl0">Мой список чтения (${Read.count} из 64)</a>`;
    v.classList.toggle('veil', veil); $('.veiled', v)?.remove(); if (veil) $('.hero', v).insertAdjacentHTML('afterend', `<div class="veiled"><div class="wrap"><p><b>Ты ещё не читал эту книгу.</b> Мы закрыли то, что в ней происходит.</p><div class="btns"><button type="button" class="btn on" data-unveil="${n}">Всё равно показать</button></div></div></div>`); $$('.band', v).forEach(b => { b.inert = veil && !$('.deep', b); });
  };
  document.addEventListener('click', e => { const t = e.target.closest('[data-tick]'), u = e.target.closest('[data-unveil]'); if (u) { hid.add(+u.dataset.unveil); bookPage('book-' + u.dataset.unveil); $('#view h1').focus({ preventScroll: true }); } if (!t) return; Read.flip(t.dataset.tick); if ($('ol.novels')) list(); else { bookPage('book-' + t.dataset.tick); $('.bt [data-tick]')?.focus({ preventScroll: true }); } });
  document.addEventListener('change', e => { if (e.target.id === 'rl-h') { Read.hide = e.target.checked; list(); $('#rl-h').focus({ preventScroll: true }); } });

  /* ---- the result of the test as a picture, 1080 x 1350 */
  const card = async o => {
    const W = 1080, H = 1350, c = document.createElement('canvas'); c.width = W; c.height = H; const g = c.getContext('2d'), a = document.createElement('canvas'); a.style.cssText = 'position:fixed;left:-3000px;top:0;width:1080px;height:760px'; document.body.append(a); try { Scenes.paint(a, o.sc, { seed: 5 }); } catch {} g.fillStyle = '#0b0706'; g.fillRect(0, 0, W, H); g.drawImage(a, 0, 0, W, 760); a.remove();
    await Promise.all(['800 90px Cinzel', '700 40px "Barlow Condensed"', '500 40px Barlow'].map(f => document.fonts.load(f).catch(() => 0))); const T = getComputedStyle(document.body), F1 = getComputedStyle($('#view h1')).fontFamily, F2 = T.fontFamily;
    let d, dry = 1;
    const lines = (t, w) => { const L = ['']; for (const x of String(t).split(' ')) { const y = L.at(-1) ? L.at(-1) + ' ' + x : x; if (g.measureText(y).width > w && L.at(-1)) L.push(x); else L[L.length - 1] = y; } return L; }, put = (t, y, size, font, col, w = W - 140, lh = 1.25, max = 9) => { let s = size, L; do { g.font = font.replace('$', s); L = lines(t, w); s -= 3; } while (L.length > max && s > 20); g.fillStyle = col; for (const x of L) { if (dry) dry = Math.max(dry, y); else g.fillText(x, 70, y); y += (s + 3) * lh; } return y; };
    /* long texts: write everything once without ink, then start as much higher as it needs */
    const text = y => {
      g.shadowBlur = dry ? 0 : 18; y = put(o.pct ? `Мой результат: совпадение ${o.pct}%` : 'А кем был бы ты?', y, 38, `600 $px ${F2}`, o.ac); y = put(o.name, y + 42, 96, `900 $px ${F1}`, '#fff', W - 140, 1.08, 2); y = put(o.sub + '.', y + 2, 42, `700 $px ${F2}`, o.ac, W - 140, 1.25, 2); g.shadowBlur = 0; y = put(o.y, y + 24, 36, `400 $px ${F2}`, '#f0e4d6', W - 140, 1.36, 4);
      y = put('Дар: ' + o.g, y + 24, 34, `600 $px ${F2}`, '#fff', W - 140, 1.3, 2); y = put('Опасность: ' + o.x, y + 8, 34, `600 $px ${F2}`, '#fff', W - 140, 1.3, 2); if (o.near) put('Совсем рядом: ' + o.near, y + 14, 30, `500 $px ${F2}`, '#c9b8a6', W - 140, 1.25, 1);
    };
    g.textBaseline = 'alphabetic'; g.shadowColor = '#000'; text(640); const up = Math.max(0, dry - 1238); dry = 0; d = g.createLinearGradient(0, 250 - up, 0, 780 - up); d.addColorStop(0, '#0b070600'); d.addColorStop(1, '#0b0706'); g.fillStyle = d; g.fillRect(0, 250 - up, W, 540 + up); g.fillStyle = o.ac; g.fillRect(0, 0, W, 12); text(640 - up);
    g.fillStyle = '#ffffff22'; g.fillRect(70, 1262, W - 140, 2); put('А кем был бы ты?  ' + 'xrfc3006.github.io/' + SITE.repo.split('/')[1], 1312, 32, `600 $px ${F2}`, o.ac, W - 140, 1.2, 1); return c;
  };
  const showCard = async o => {
    const c = await card(o), blob = await new Promise(r => c.toBlob(r, 'image/png')), url = URL.createObjectURL(blob), name = 'Я ' + o.name.replace(/[^A-Za-zА-Яа-яЁё0-9 .-]/g, '') + '.png', d = document.createElement('dialog'), file = (() => { try { return new File([blob], name, { type: 'image/png' }); } catch { return null; } })(), can = !!(file && navigator.canShare?.({ files: [file] }));
    d.id = 'cardd'; d.innerHTML = `<h2>Твоя картинка</h2><img src="${c.toDataURL('image/jpeg', .92)}" alt="Мой результат: ${esc(o.name)}, ${esc(o.sub)}"><p class="dim">Если сохранить не получается, нажми на картинку и держи или нажми правой кнопкой.</p><div class="btns"><a class="btn on" href="${url}" download="${name}">Сохранить картинку</a>${can ? '<button type="button" class="btn" data-c="s">Поделиться</button>' : ''}<button type="button" class="btn" data-c="x">Закрыть</button></div>`;
    document.body.append(d); d.onclose = () => { d.remove(); setTimeout(() => URL.revokeObjectURL(url), 4e3); }; d.onclick = async e => { const b = e.target.closest('[data-c]'); if (e.target === d || b?.dataset.c === 'x') d.close(); if (b?.dataset.c === 's') try { await navigator.share({ files: [file], text: `Мой результат: ${o.name}. А кем был бы ты?`, url: PageUrl('test') }); } catch {} }; d.showModal(); return c;
  };
  return {
    paths: PATHS, doorsStart, showCard, route: (h, m) => m[0] === 'start' && (!m[1] || PATHS.some(p => p.id === m[1])) ? [pages.start(m[1]), 'start'] : h === 'about' ? [pages.about(), 'library'] : h === 'life' ? [pages.life(), 'emperor'] : null,
    after: key => { $('#view').classList.remove('veil'); cite(key); list(); bookPage(key); },
    find: put => { put('Страница', 'Начни здесь', 'начало новичок новый первые шаги с чего начать введение гид путеводитель start beginner guide', 'start', 10); put('Страница', 'Как сделан этот сайт', 'о сайте ии claude источники канон неофициально приватность cookies кто сделал about ai', 'about', 3); put('Страница', 'Жизнь Императора', 'двенадцать глав вся история читать одной страницей', 'life', 4); put('Страница', 'Мой список чтения', 'прочитанные книги отметить прогресс спойлер спойлеры романы reading list', 'library-books', 4); }
  };
});
