/* Helps for the reader: three ways to begin, the books in which a page can be checked, how this site is made, the reading list with spoiler protection, and the picture of a test result */
/* the address of the readable copy of a page (folder read/), so that a link shows its own title and picture. null if there is no copy */
const PageFile = h => {
  const s = x => String(x).toLowerCase().normalize('NFD').replace(/[\u0300-\u036f’']/g, '').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, ''), m = h.split('-'), P = PRIMARCHS.find(p => p.n === +m[1]), who = PEOPLE.find(p => p.id === h);
  if (m[0] === 'primarch') return P ? s(P.name) + (m[2] === 'after' ? P.after ? '-after-the-fall' : null : '') : null;
  if (m[0] === 'legion') { const l = LEGIONS[m[1] - 1]; return l ? P ? s(l.name).replace(/-legion$/, '') + '-legion' : 'legion-' + l.r.toLowerCase() : null; }
  if (m[0] === 'book') { const b = NOVELS[m[1] - 1]; return b ? 'book-' + s(b[1]) : null; }
  if (m[0] === 'fight') { const a = +m[1], b = +m[2]; return a > 0 && b > 0 && a < b && b < 21 && SHORT[a] && SHORT[b] ? `${s(SHORT[a])}-against-${s(SHORT[b])}` : null; }
  if (who) return s(who.name);
  if (/^(home|saved|ideas|responses|quiz|arena|map-.*|compare-.*|event-.*|you-.*|library-ranking)$/.test(h)) return null;
  return globalThis.Titles?.of(h) || ['life', 'about', 'start', 'cup'].includes(h) ? h : null;
};
const PageUrl = h => { const f = PageFile(h), base = `https://xrfc3006.github.io/${SITE.repo.split('/')[1]}/`; return f ? `${base}read/${f}.html` : `${base}#${h}`; };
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
    { id: 'new', t: 'I am new here', s: 'You know nothing, or only the name. After this you can follow every story on this site.', sc: 'oldnight', k: '#ffcf7a', l: [['film', 'The story of the Emperor as a film, with sound', 4], ['lib-grimdark', 'What kind of world this is, and why nobody in it is really good', 2], ['emperor', 'Who the Emperor is, and what he wanted', 5], ['lib-warp', 'The Warp. Without it you understand nothing', 2], ['primarchs', 'His twenty sons. Choose the one whose picture you like', 5], ['battle-isstvan3', 'The day on which the brothers became enemies', 4], ['test', 'And who would you be?', 12]] },
    { id: 'fan', t: 'I know the basics', s: 'You know who Horus is. Now you want to know why it all happened.', sc: 'istvaan5', k: '#ff9a7a', l: [['primarch-16', 'Horus. The best of them, and what broke him', 5], ['battle-isstvan5', 'The worst betrayal of the war, step by step', 5], ['primarch-14-after', 'What a god makes out of a man', 4], ['webway', 'The secret plan of the Emperor, and who destroyed it', 3], ['battle-siege', 'The last battle on Terra', 6], ['map', 'The galaxy through time. Press Play under the map', 4], ['cup', 'Vote: who goes on to the next round?', 1]] },
    { id: 'pro', t: 'I know it all', s: 'Really? Then look for our mistakes.', sc: 'warp', k: '#c9b8ff', l: [['legion-2', 'The two Legions that nobody may name', 3], ['lib-void-dragon', 'What is sleeping under Mars?', 3], ['lib-men-of-iron', 'The war before all wars', 3], ['sureka', 'She cannot die, and she reads bedtime stories. Do you know which door she kept?', 3], ['theories', 'The great theories. Say if you believe them', 8], ['chronicle', 'Every date in strict order. Is one of them wrong?', 10], ['ideas', 'Tell us what we got wrong', 2]] }
  ];
  for (const p of PATHS) p.l = p.l.map(x => x[0] === 'webway' ? ['battle-webway', ...x.slice(1)] : x);
  const been = h => h === 'film' ? !!Visits.own.film : !!Visits.own[h], time = p => p.l.reduce((a, x) => a + x[2], 0), next = p => p.l.find(x => !been(x[0]));
  const doorsStart = () => `<div class="paths">${map(PATHS, p => { const n = p.l.filter(x => been(x[0])).length; return `<a class="door sc" href="#start-${p.id}" style="--k:${p.k}">${pic(p.sc)}<span><b>${p.t}</b><small>${p.s}</small><small class="pt">${n ? `${n} of ${p.l.length} done` : `${p.l.length} steps, about ${time(p)} minutes`}</small></span></a>`; })}</div>`;
  pages.start = id => {
    look('#0c0906', '#ffcf7a'); const p = PATHS.find(x => x.id === id) || null;
    if (!p) return hero('oldnight', `<p class="kick">Where do I begin?</p><h1 tabindex="-1">Start here</h1><p class="lead">This story is forty years old and has no beginning on which everybody agrees. Tell us how much you know, and we take you by the hand.</p>`, { cls: 'short' }) + `<section class="band"><div class="wrap">${doorsStart()}</div></section>` + band('One word at a time', `<p style="max-width:42em">If a word is underlined on a page, press it, and you see what it means. If you are lost, press “Search” at the top. And the button “Back” at the bottom always takes you to the place where you were.</p>`, 1);
    const n = next(p), done = p.l.filter(x => been(x[0])).length;
    return hero(p.sc, `<p class="kick"><a href="#start">Start here</a></p><h1 tabindex="-1">${p.t}</h1><p class="lead">${p.s}</p><div class="btns">${n ? n[0] === 'film' ? '<button class="btn on" type="button" data-show data-film>Play the film</button>' : `<a class="btn on" href="#${n[0]}">${done ? 'Go on' : 'Begin'}</a>` : '<a class="btn on" href="#start">You have finished it. Take the next way</a>'}</div>`, { cls: 'short' })
      + `<section class="band"><div class="wrap"><div class="prog"><u><i style="width:${done / p.l.length * 100}%"></i></u><span>${done} of ${p.l.length} done. The whole way takes about ${time(p)} minutes.</span></div><ol class="steps3" style="--k:${p.k}">${map(p.l, (x, i) => { const t = x[0] === 'film' ? { t: 'The film', sc: 'throne' } : titled(x[0]) || { t: x[0], sc: 'secundus' }, in2 = `${pic(t.sc)}<i>${been(x[0]) ? '✓' : i + 1}</i><span><b>${t.t}</b><small>${x[1]}</small></span><em>${x[2]} min</em>`; return `<li class="${been(x[0]) ? 'done' : ''}">${x[0] === 'film' ? `<button type="button" data-show data-film>${in2}</button>` : `<a href="#${x[0]}">${in2}</a>`}</li>`; })}</ol></div></section>`
      + band('The other ways', `<div class="cards">${map(PATHS.filter(x => x !== p), x => `<a href="#start-${x.id}"><b>${x.t}</b><span>${x.s}</span></a>`)}</div>`, 1);
  };
  document.addEventListener('click', e => { if (e.target.closest('[data-film]')) { Visits.own.film = [1, Date.now()]; try { localStorage.setItem('emperor-visits', JSON.stringify(Visits.own)); } catch {} } }, true);

  /* ---- all twelve chapters on one page, only to read */
  pages.life = () => { look('#0d0806', '#ffcf7a'); const u = new Set(); return hero('golden', `<p class="kick">Twelve chapters, about ten minutes</p><h1 tabindex="-1">The life of the Emperor</h1><p class="lead">From a village at a river to the Golden Throne. The whole story on one page, to read in peace.</p>`, { cls: 'short' }) + `<section class="band"><div class="wrap life">${map(CHAPTERS, (c, i) => `<article><p class="kick">Chapter ${i + 1}. ${c.w}</p><h2>${c.t}</h2>${map(c.p, p => `<p>${gloss(p, u)}</p>`)}</article>`)}<div class="btns"><a class="btn on" href="#emperor">More about him</a><a class="btn" href="#heresy">The war of his sons</a></div></div></section>`; };

  /* ---- how this site is made */
  pages.about = () => {
    look('#0c0b0a', '#d8d2c4');
    return hero('lab', `<p class="kick">Honestly</p><h1 tabindex="-1">How this site is made</h1><p class="lead">You should know who tells you all this, and how far you can trust it.</p>`, { cls: 'short' })
      + band('', `<div class="two even abt"><div><h2>Made with an AI</h2><p>Most of the texts, the painted scenes, the music and the program were made with Claude, an AI by the company Anthropic. The admins of this site are fans. They decide what is built, and they change it when somebody finds a mistake.</p><p>An AI can be wrong and still sound very sure. That is why every page about the story names books in which you can check it, and why it has a link to a fan encyclopaedia that gives a source for its facts.</p><p>There is no official picture here and no text copied from a book. Everything is told in our own words.</p></div><div><h2>What is canon here, and what is not</h2><ul class="canon"><li><b>From the books</b> The pages about people, Legions, worlds, battles, weapons and words, and the chronicle. If two books say different things, we try to tell you.</li><li><b>Our own idea</b> The arena: the numbers, the moves and the rules of the places. The personality test. The points for strength, speed and so on. The film uses scenes from the books, but the pictures are ours.</li><li><b>Only guesses</b> The fan theories. That is what they are for.</li><li><b>From you</b> Votes and comments. They show what fans think, and not what is true.</li></ul></div></div>`)
      + band('Did we get something wrong?', `<p class="lead" style="max-width:40em">Then tell us, best with the name of the book. The opinion of the fans matters most here.</p><div class="btns" style="margin-top:18px"><a class="btn on" href="#ideas">Tell us</a><a class="btn" href="#library-sources">All our sources</a></div>`, 1)
      + band('Small print', `<div class="dl"><div><h3>Not official</h3><p>This is an unofficial site by fans. Games Workshop has not made it and has not approved it. Warhammer 40,000 and all its names belong to Games Workshop. Nobody earns money here: there is no advertising and nothing to buy.</p></div><div><h3>What we know about you</h3><p>Nothing. There are no accounts and no cookies. Your list, your votes and your test stay in your browser. A free counter gets the name of a page or of an answer, and adds one. Like every server, it sees your internet address for a moment.</p></div><div><h3>Votes</h3><p>One vote for each browser. It is easy to cheat, so please take the numbers as a mood.</p></div></div>`);
  };

  /* ---- the books in which a page can be checked. It stands at the end of the page, above the links to the encyclopaedias */
  const cite = key => {
    const l = CITES[key.replace(/-after$/, '')], v = $('#view'), deep = $('.cards.deep', v); if (!l && !(key.startsWith('lib-') && deep)) return; const own = /^lib-/.test(key) && DEEP[key.slice(4)]?.b; if ($('.cites', v)) return;
    const html = `<div class="cites"><h3>Books in which you can check this page</h3>${own ? `<p>${Titles.books(own)}.</p>` : l ? `<ul>${map(l, b => `<li>${Titles.books(b)}</li>`)}</ul>` : '<p>We are still looking for the exact book. The encyclopaedia below names its sources.</p>'}<p class="dim">Codexes are the rule books of the game, with the history of each side. A new one comes out every few years. Is something wrong here? <a href="#ideas">Tell us</a>. <a href="#about">How this site is made</a></p></div>`;
    if (deep) { deep.insertAdjacentHTML('beforebegin', html); const h = $('h2', deep.closest('.band')); if (h) h.textContent = 'Check it, and go deeper'; } else { const pg = $('.pager', v), s = document.createElement('section'); s.className = 'band alt'; s.innerHTML = `<div class="wrap">${html}</div>`; pg ? pg.before(s) : v.append(s); }
  };

  /* ---- the reading list and the spoilers */
  const hid = new Set(), list = () => {
    const ol = $('ol.novels'); if (!ol) return; let b = $('#rl'); if (!b) { b = document.createElement('div'); b.id = 'rl'; ol.before(b); $$('li', ol).forEach((li, i) => { li.lastElementChild.insertAdjacentHTML('beforeend', `<button type="button" class="tick" data-tick="${i + 1}"></button>`); }); }
    const n = Read.count, nx = NOVELS.find(x => !Read.has(x[0])); b.innerHTML = `<div class="prog"><u><i style="width:${n / NOVELS.length * 100}%"></i></u><span><b>${n} of ${NOVELS.length} read.</b> ${n === NOVELS.length ? 'All of them. We bow before you.' : n ? `Next: <a href="#book-${nx[0]}">${nx[1]}</a>.` : 'Tick a book when you have read it.'}</span></div><label class="sw"><input type="checkbox" id="rl-h"${Read.hide ? ' checked' : ''}><i aria-hidden="true"></i><span>Hide what happens in books that I have not read<small>It works on this list and on the pages of the 64 novels. All other pages tell the whole story.</small></span></label>`;
    ol.classList.toggle('safe', Read.hide); $$('.tick', ol).forEach(t => { const r = Read.has(t.dataset.tick); t.setAttribute('aria-pressed', r); t.textContent = r ? '✓ Read' : 'Mark as read'; t.setAttribute('aria-label', `${NOVELS[t.dataset.tick - 1][1]}: ${r ? 'read' : 'mark as read'}`); t.closest('li').classList.toggle('read', r); });
  };
  const bookPage = key => {
    const n = +(/^book-(\d+)$/.exec(key) || [])[1]; if (!n) return; const v = $('#view'), h = $('.hero .wrap', v); if (!$('.bt', h)) h.insertAdjacentHTML('beforeend', '<div class="btns bt"></div>'); const r = Read.has(n), veil = Read.hide && !r && !hid.has(n);
    $('.bt', h).innerHTML = `<button type="button" class="btn${r ? ' on' : ''}" data-tick="${n}" aria-pressed="${r}">${r ? '✓ I have read it' : 'I have read it'}</button><a class="btn" href="#library-books" data-bk="rl0">My reading list (${Read.count} of 64)</a>`;
    v.classList.toggle('veil', veil); $('.veiled', v)?.remove(); if (veil) $('.hero', v).insertAdjacentHTML('afterend', `<div class="veiled"><div class="wrap"><p><b>You have not read this book yet.</b> We have covered what happens in it.</p><div class="btns"><button type="button" class="btn on" data-unveil="${n}">Show it anyway</button></div></div></div>`); $$('.band', v).forEach(b => { b.inert = veil && !$('.deep', b); });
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
      g.shadowBlur = dry ? 0 : 18; y = put(o.pct ? `My result: ${o.pct}% match` : 'Who would you be?', y, 38, `600 $px ${F2}`, o.ac); y = put(o.name, y + 42, 96, `900 $px ${F1}`, '#fff', W - 140, 1.08, 2); y = put(o.sub + '.', y + 2, 42, `700 $px ${F2}`, o.ac, W - 140, 1.25, 2); g.shadowBlur = 0; y = put(o.y, y + 24, 36, `400 $px ${F2}`, '#f0e4d6', W - 140, 1.36, 4);
      y = put('Gift: ' + o.g, y + 24, 34, `600 $px ${F2}`, '#fff', W - 140, 1.3, 2); y = put('Danger: ' + o.x, y + 8, 34, `600 $px ${F2}`, '#fff', W - 140, 1.3, 2); if (o.near) put('Close behind: ' + o.near, y + 14, 30, `500 $px ${F2}`, '#c9b8a6', W - 140, 1.25, 1);
    };
    g.textBaseline = 'alphabetic'; g.shadowColor = '#000'; text(640); const up = Math.max(0, dry - 1238); dry = 0; d = g.createLinearGradient(0, 250 - up, 0, 780 - up); d.addColorStop(0, '#0b070600'); d.addColorStop(1, '#0b0706'); g.fillStyle = d; g.fillRect(0, 250 - up, W, 540 + up); g.fillStyle = o.ac; g.fillRect(0, 0, W, 12); text(640 - up);
    g.fillStyle = '#ffffff22'; g.fillRect(70, 1262, W - 140, 2); put('Who would you be?  ' + 'xrfc3006.github.io/' + SITE.repo.split('/')[1], 1312, 32, `600 $px ${F2}`, o.ac, W - 140, 1.2, 1); return c;
  };
  const showCard = async o => {
    const c = await card(o), blob = await new Promise(r => c.toBlob(r, 'image/png')), url = URL.createObjectURL(blob), name = 'I am ' + o.name.replace(/[^A-Za-z0-9 .-]/g, '') + '.png', d = document.createElement('dialog'), file = (() => { try { return new File([blob], name, { type: 'image/png' }); } catch { return null; } })(), can = !!(file && navigator.canShare?.({ files: [file] }));
    d.id = 'cardd'; d.innerHTML = `<h2>Your picture</h2><img src="${c.toDataURL('image/jpeg', .92)}" alt="My result: ${esc(o.name)}, ${esc(o.sub)}"><p class="dim">Press the picture for a long time, or with the right button, if saving does not work.</p><div class="btns"><a class="btn on" href="${url}" download="${name}">Save the picture</a>${can ? '<button type="button" class="btn" data-c="s">Share it</button>' : ''}<button type="button" class="btn" data-c="x">Close</button></div>`;
    document.body.append(d); d.onclose = () => { d.remove(); setTimeout(() => URL.revokeObjectURL(url), 4e3); }; d.onclick = async e => { const b = e.target.closest('[data-c]'); if (e.target === d || b?.dataset.c === 'x') d.close(); if (b?.dataset.c === 's') try { await navigator.share({ files: [file], text: `I am ${o.name}. Who would you be?`, url: PageUrl('test') }); } catch {} }; d.showModal(); return c;
  };
  return {
    paths: PATHS, doorsStart, showCard, route: (h, m) => m[0] === 'start' && (!m[1] || PATHS.some(p => p.id === m[1])) ? [pages.start(m[1]), 'start'] : h === 'about' ? [pages.about(), 'library'] : h === 'life' ? [pages.life(), 'emperor'] : null,
    after: key => { $('#view').classList.remove('veil'); cite(key); list(); bookPage(key); },
    find: put => { put('Page', 'Start here', 'begin beginner new first steps where do i start introduction guide', 'start', 10); put('Page', 'How this site is made', 'about ai claude sources canon unofficial privacy cookies legal imprint who made this', 'about', 3); put('Page', 'The life of the Emperor', 'twelve chapters whole story read one page', 'life', 4); put('Page', 'My reading list', 'read books tick progress spoiler spoilers novels', 'library-books', 4); }
  };
});
