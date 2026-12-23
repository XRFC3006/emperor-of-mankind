{
  const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)], view = $('#view');
  const still = matchMedia('(prefers-reduced-motion:reduce)').matches;
  const L = n => LEGIONS[n - 1], P = n => PRIMARCHS.find(p => p.n === +n), who = id => PEOPLE.find(p => p.id === id);
  const map = (a, f) => (a || []).map(f).join('');
  const light = c => { const v = parseInt(c.slice(1), 16); return (.299 * (v >> 16) + .587 * (v >> 8 & 255) + .114 * (v & 255)) > 140; };
  const pic = (sc, cls = '') => `<canvas class="pic ${cls}" data-sc="${sc}" aria-hidden="true"></canvas>`;
  const hero = (sc, inner, o = {}) => `<section class="sc hero ${o.cls || ''}">${pic(sc)}<canvas class="fx" data-fx="${SCENES[sc].fx || 'dust'}" aria-hidden="true"></canvas>${o.num ? `<div class="num" aria-hidden="true">${o.num}</div>` : ''}<div class="wrap">${inner}</div></section>`;
  const sideOf = l => ({ loyal: 'Loyal to the Emperor', traitor: 'Traitor', erased: 'Erased from history' })[l.side];
  const pLink = n => P(n) ? `<a href="#primarch-${n}" style="--k:${L(n).c}"><i></i>${P(n).name}</a>` : `<a href="#legion-${n}" style="--k:${L(n).c}"><i></i>Legion ${L(n).r}</a>`;
  const chips = l => l === 'all' ? '<div class="chips"><a href="#primarchs" style="--k:#fff"><i></i>All the Primarchs</a></div>' : l && l.length ? `<div class="chips">${map(l, pLink)}</div>` : '';
  const tl = a => `<ol class="tl">${map(a, x => `<li><span class="w">${x[0]}</span><div>${x[1]}${x[2] ? chips(x[2]) : ''}</div></li>`)}</ol>`;
  const facts = a => `<div class="facts">${map(a.filter(x => x[1]), x => `<div><small>${x[0]}</small><b>${x[1]}</b></div>`)}</div>`;
  const band = (h, body, alt) => `<section class="band${alt ? ' alt' : ''}"><div class="wrap">${h ? `<h2>${h}</h2>` : ''}${body}</div></section>`;
  const events = Object.entries(STORY).flatMap(([act, a]) => a.map(e => ({ ...e, act }))).sort((a, b) => a.y - b.y);
  const inEvent = (e, n) => e.l !== 'all' && e.l.includes(+n);
  const look = (bg, ac, lc) => { document.body.style.setProperty('--lc', lc || `color-mix(in srgb,${ac} 40%,${bg})`); document.body.style.setProperty('--bg', bg); document.body.style.setProperty('--ac', ac); };
  const PLAIN = ['#0c0909', '#ffc98a'];

  const wall = to => `<div class="wall">${map(LEGIONS, l => { const p = P(l.n), a = p ? p.name : 'Erased', b = p ? l.name : 'No name, no record', son = to === 'primarch'; return `<a class="slab${p ? '' : ' x'}" href="#${p ? to : 'legion'}-${l.n}" style="--k:${l.c};--f:${light(l.c) ? '#14100c' : '#fff8ec'}"><i>${l.r}</i><span><b>${son ? a : l.name}</b><small>${son ? b : p ? p.name : b}</small><small>${son && p ? p.st : sideOf(l)}</small></span></a>`; })}</div>`;

  const pages = {
    home() {
      look('#0d0806', '#ffcf7a');
      const door = (h, sc, t, s, w) => `<a class="door sc${w ? ' w' : ''}" href="#${h}">${pic(sc)}<span><b>${t}</b><small>${s}</small></span></a>`;
      const count = events.length, films = events.filter(e => e.big).length;
      return hero('throne', `<p class="kick">Warhammer 40,000. The whole history</p><h1 tabindex="-1">The Emperor of Mankind</h1><p class="lead">He was born by a river in a village without a name. He became the master of a million worlds. He made twenty sons, and the one he loved most killed him. He is still sitting on his throne.</p><div class="btns"><button class="btn on" type="button" data-jump="0">Read his history</button><button class="btn" data-film="0" type="button">Watch it as a film</button><a class="btn" href="#test">Who would you be?</a></div>`)
        + `<div class="figs">${map(EMPEROR.figures, f => `<div><b>${f[0]}</b><span>${f[1]}</span></div>`)}</div>`
        + `<div class="toc"><div class="wrap scroll">${map(CHAPTERS, (c, k) => `<button type="button" data-jump="${k}"><small>${c.w}</small>${c.t}</button>`)}</div></div>`
        + map(CHAPTERS, (c, k) => `<section class="sc chap${k % 2 ? ' r' : ''}" id="ch-${k}">${pic(c.sc)}<canvas class="fx" data-fx="${SCENES[c.sc].fx || 'dust'}" aria-hidden="true"></canvas><div class="wrap"><div class="tx"><p class="kick">${c.w}</p><h2>${c.t}</h2>${map(c.p, p => `<p>${p}</p>`)}<div class="chips">${c.l.length > 9 ? '<a href="#primarchs" style="--k:#fff"><i></i>All the Primarchs</a>' : map(c.l, pLink)}${map(c.see, s => `<a href="#${s}" style="--k:${who(s).ac}"><i></i>${who(s).name}</a>`)}</div></div></div></section>`)
        + `<section class="band"><div class="wrap"><h2>His twenty sons</h2><p class="lead" style="max-width:38em;margin-bottom:28px">Each of them got a number, an army and a different piece of him. Press a number to meet the son.</p></div>${wall('primarch')}</section>`
        + `<section class="sc hero short ask">${pic('caliban')}<canvas class="fx" data-fx="dust" aria-hidden="true"></canvas><div class="wrap"><h2>Who would you be in his world?</h2><p class="lead">${Test.N} questions, about ten minutes. You could be a Primarch, a saint, a traitor, or the old man who runs everything.</p><div class="btns"><a class="btn on" href="#test">Take the test</a></div></div></section>`
        + `<section class="band" style="padding-bottom:0"><div class="wrap"><h2>Beside him and against him</h2></div><div class="folk" style="margin-top:26px">${map(['malcador', 'valdor', 'custodes', 'ollanius', 'erda', 'keeler', 'erebus', 'abaddon'], (id, k) => `<a class="door sc" href="#${id}">${pic(who(id).sc).replace('data-sc', `data-seed="${k + 3}" data-sc`)}<span><b>${who(id).name}</b><small>${who(id).t}</small></span></a>`)}</div></section>`
        + `<section class="band" style="padding-bottom:0"><div class="wrap"><h2>Everything else</h2></div><div class="doors" style="margin-top:26px">${door('emperor', 'gate', 'The Emperor, up close', 'His names, powers, plan and mistakes. Was he right?', 1)}${door('chronicle', 'istvaan5', 'The chronicle', `${count} events in strict order, ${films} of them as a film.`, 1)}${door('legions', 'ullanor', 'The twenty Legions', 'Fleets, captains, war cries, history.')}${door('compare', 'nuceria2', 'Compare two sons', 'Side by side, with every duel.')}${door('people', 'palace', 'All the people', 'Saints, soldiers and traitors.')}${door('theories', 'warp', 'Fan theories', 'The famous ones, with the case for and against.', 1)}${door('primarchs', 'fenris', 'All the Primarchs', 'Before and after the fall.', 1)}</div></section>`;
    },
    legions() {
      look(...PLAIN);
      return `<section class="band"><div class="wrap"><h1 tabindex="-1">The twenty Legions</h1><p class="lead" style="max-width:38em;margin:18px 0 34px">The Emperor gave each Legion a number long before it had a name. Press a number to open everything about it.</p></div>${wall('legion')}</section>`;
    },
    legion(n) {
      const l = L(n), p = P(n); look(l.bg, l.ac, l.c);
      const prev = L(n === 1 ? 20 : n - 1), next = L(n === 20 ? 1 : n + 1), nav = `<nav class="pager" aria-label="Other Legions"><a href="#legion-${prev.n}"><small>Legion ${prev.r}</small>${prev.name}</a><a href="#legion-${next.n}"><small>Legion ${next.r}</small>${next.name}</a></nav>`;
      if (l.side === 'erased') return hero(l.sc, `<p class="kick">Legion ${l.r}. Found ${l.joined.replace(/^[AB]/, c => c.toLowerCase())}</p><h1 tabindex="-1">Erased</h1><p class="lead">${l.who}</p>`, { num: l.r }) + band('What is left', `<div class="two"><div class="lead"><p>${l.who2}</p></div><div class="note"><b>Is there an official answer?</b>No. The authors left these two Legions empty on purpose. Everything you read about them online is a fan theory. <a href="#theories">See the most famous ones</a>.</div></div>`) + nav;
      const duels = DUELS.filter(d => d.a === n || d.b === n), mine = events.filter(e => inEvent(e, n) && ['heresy', 'siege'].includes(e.act));
      return hero(l.sc, `<p class="kick">Legion ${l.r}. ${sideOf(l)}</p><h1 tabindex="-1">${l.name}</h1><p class="lead">${l.who}</p><div class="btns"><a class="btn on" href="#primarch-${n}">Meet ${p.name}</a></div>`, { num: l.r })
        + facts([['Primarch', p.name], ['Home', l.home], ['Earlier names', l.old], ['Primarch found', l.joined], ['Strength before the war', l.str], ['Colours', l.cols], ['Sigil, in words', l.sig]])
        + band('', `<div class="two"><div>${l.cry ? `<p class="cry">“${l.cry}”</p><small>${l.cryN}</small>` : `<p class="cry">No war cry</p><small>${l.cryN}</small>`}</div><p class="lead">${l.who2}</p></div>`)
        + band('The Legion through time', tl(l.time), 1)
        + band('How they fought', `<div class="dl">${map(l.how, h => `<div><h3>${h[0]}</h3><p>${h[1]}</p></div>`)}</div>`)
        + band('The fleet', `<div>${map(l.fleet, (f, i) => `<div class="ship${i ? '' : ' flag'}"><div><h3>${f[0]}</h3><small>${f[1]}</small></div><p>${f[2]}</p></div>`)}</div>`, 1)
        + band('The people of the Legion', `<div class="dl">${map(l.ppl, h => `<div><h3>${h[0]}</h3><small>${h[1]}</small><p>${h[2]}</p></div>`)}</div>`)
        + band('In the Horus Heresy', `<p class="lead" style="max-width:40em">${l.heresy}</p>${tl(mine.map(e => [e.w, `<h3>${e.t}</h3><p style="margin-top:4px">${e.s}</p>`]))}`, 1)
        + band('Afterwards', `<p class="lead" style="max-width:40em">${l.after}</p>${l.ch && l.ch.length ? `<div class="tags" style="margin-top:22px">${map(l.ch, c => `<span>${c}</span>`)}</div><p class="dim" style="margin-top:12px;font-size:16.5px">Second Founding Chapters most often listed. Official lists are not complete.</p>` : ''}`)
        + nav;
    },
    primarchs() {
      look(...PLAIN);
      return `<section class="band"><div class="wrap"><h1 tabindex="-1">The Primarchs</h1><p class="lead" style="max-width:40em;margin:18px 0 34px">Eighteen sons with a name, two without. A picture cut in two means that this son has a second form: the world that made him, and what he became.</p></div><div class="posters">${map(LEGIONS, l => { const p = P(l.n); return p ? `<a class="poster sc" href="#primarch-${l.n}">${pic(l.sc)}${p.after ? pic(p.after.sc, 'b') : ''}<i>${l.r}</i><span><b>${p.name}</b><small>${p.ep}</small><small>${p.st}</small></span></a>` : `<a class="poster sc" href="#legion-${l.n}">${pic('void')}<i>${l.r}</i><span><b>Erased</b><small>No name, no record</small></span></a>`; })}</div></section>`;
    },
    primarch(n, form) {
      const p = P(n), l = L(n), a = form && p.after, sc = a ? a.sc : l.sc; look(l.bg, l.ac, l.c);
      const r = a ? a.r : p.r, base = p.r, ids = PRIMARCHS.map(x => x.n), i = ids.indexOf(n), prev = P(ids[(i + ids.length - 1) % ids.length]), next = P(ids[(i + 1) % ids.length]);
      const duels = DUELS.filter(d => d.a === n || d.b === n), mine = events.filter(e => inEvent(e, n)), theory = THEORIES.filter(t => t.l.includes(n));
      return hero(sc, `<p class="kick">Primarch of the ${l.name}. ${a ? a.when : 'Found ' + l.joined}</p><h1 tabindex="-1">${p.name}</h1><p class="lead"><b>${a ? a.ep : p.ep}.</b> ${a ? a.look : p.look}</p>${p.after ? `<div class="btns" role="group" aria-label="Form"><a class="btn" href="#primarch-${n}" aria-pressed="${!a}" role="button">Before the fall</a><a class="btn" href="#primarch-${n}-after" aria-pressed="${!!a}" role="button">After the fall</a></div>` : ''}`, { num: l.r })
        + facts([['Legion', `<a href="#legion-${n}">${l.r} ${l.name}</a>`], ['Raised on', l.home.split('. ').pop().replace(/^.*grew up on /, '')], ['Order found', p.order === 1 ? 'First of twenty' : p.order === 20 ? 'Last of twenty' : `Number ${p.order} of twenty`], ['Status today', p.st], ['Weapons', (a ? a.arms : p.arms).join('. ') + '.']])
        + (a ? band('What he became', `<div class="two"><p class="lead">${a.t}</p><div class="dl one"><div><small>What he gained</small><p>${a.gain}</p></div><div><small>What it cost</small><p>${a.lost}</p></div></div></div>`) : '')
        + band('Character', `<div class="two"><div class="rate">${map(TRAITS, (t, k) => `<div><span>${t}</span><u><i style="width:${r[k] * 10}%"></i>${a ? `<s style="left:calc(${base[k] * 10}% - 1px)"></s>` : ''}</u><b>${r[k]}</b></div>`)}</div><div><p>Ratings out of ten.${a ? ' The white line shows him before the fall.' : ''} They are our own reading of the novels. Games Workshop has never published such a list.</p><div class="btns"><a class="btn" href="#compare-${n}${a ? 'b' : ''}-${n === 16 ? 9 : 16}">Compare him with a brother</a></div><div class="note" style="margin-top:26px"><b>Strange but true</b>${p.odd}</div></div></div>`, 1)
        + band('His story', `<div class="beats">${map(p.b, (b, k) => `<div class="beat"><h3>${BEATS[k]}</h3><p>${b}</p></div>`)}</div>`)
        + band('His father', `<p class="cry" style="font-size:clamp(23px,2.9vw,38px)">${FATHERHOOD[n]}</p><div class="btns"><a class="btn" href="#emperor">The Emperor and his sons</a></div>`)
        + band('His brothers', `<div class="dl">${map(p.bonds, b => `<div><h3><a href="#primarch-${b[0]}">${P(b[0]).name}</a></h3><small>${b[1]}</small><p>${b[2]}</p></div>`)}</div>`, 1)
        + band('When he fought a brother', duels.length ? duels.map(duel).join('') : '<p>We found no duel between him and a brother.</p>')
        + band('Where he appears in the chronicle', tl(mine.map(e => [e.w, `<b>${e.t}</b>`])), 1)
        + (theory.length ? band('Fan theories about him', `<div class="tags">${map(theory, t => `<a href="#theories">${t.t}</a>`)}</div>`) : '')
        + band('Official model and art', `<p style="max-width:44em">The pictures here are painted for this site and show his world, not his face. For the real miniatures and the Legion sigil, use the official sources.</p><div class="btns"><a class="btn" href="https://www.warhammer-community.com/en-gb/articles/0fLfQljL/we-asked-forge-world-how-they-designed-all-18-primarchs/">All 18 official models</a><a class="btn" href="https://wh40k.lexicanum.com/wiki/${encodeURIComponent(p.page)}">${p.name.split(' and ')[0]} on Lexicanum</a></div>`, theory.length)
        + `<nav class="pager" aria-label="Other Primarchs"><a href="#primarch-${prev.n}"><small>${L(prev.n).r} ${L(prev.n).name}</small>${prev.name}</a><a href="#primarch-${next.n}"><small>${L(next.n).r} ${L(next.n).name}</small>${next.name}</a></nav>`;
    },
    compare(x, y) {
      look(...PLAIN);
      const get = s => { const n = parseInt(s), p = P(n), b = /b$/.test(s) && p.after, l = L(n); return { s, n, p, l, r: b ? p.after.r : p.r, sc: b ? p.after.sc : l.sc, ep: b ? p.after.ep : p.ep, look: b ? p.after.look : p.look, arms: b ? p.after.arms : p.arms, b }; };
      const A = get(x), B = get(y), opts = s => map(PRIMARCHS, p => `<option value="${p.n}"${s === String(p.n) ? ' selected' : ''}>${p.name}</option>${p.after ? `<option value="${p.n}b"${s === p.n + 'b' ? ' selected' : ''}>${p.name}, after the fall</option>` : ''}`);
      let ca = A.l.ac, cb = B.l.ac; const rgb = c => [1, 3, 5].map(i => parseInt(c.slice(i, i + 2), 16)), far = (a, b) => Math.hypot(...rgb(a).map((v, i) => v - rgb(b)[i])); if (far(ca, cb) < 130) cb = far(ca, '#8fc7ff') > 130 ? '#8fc7ff' : '#ff9a5a';
      const side = (S, id, c) => `<div class="side sc" style="--sa:${c}">${pic(S.sc)}<label><span>${id === 'c1' ? 'First Primarch' : 'Second Primarch'}</span><select id="${id}">${opts(S.s)}</select></label><div><h2>${S.p.name}</h2><p>${S.ep}. ${S.l.r} ${S.l.name}</p></div></div>`;
      const row = (t, f) => `<div class="pair"><p>${f(A)}</p><span>${t}</span><p>${f(B)}</p></div>`, met = DUELS.filter(d => (d.a === A.n && d.b === B.n) || (d.a === B.n && d.b === A.n));
      const sum = S => S.r.reduce((a, b) => a + b, 0), best = S => { const m = Math.max(...S.r); return TRAITS.filter((_, i) => S.r[i] === m).join(', '); };
      return `<h1 tabindex="-1" class="wrap" style="padding-block:34px 22px;font-size:clamp(30px,4.4vw,58px)">Compare two sons</h1><section class="versus">${side(A, 'c1', ca)}${side(B, 'c2', cb)}</section>`
        + band('', `<div class="bars" style="--a1:${ca};--a2:${cb}">${map(TRAITS, (t, i) => `<div><b>${A.r[i]}</b><u class="${A.r[i] >= B.r[i] ? 'hi' : ''}"><i style="width:${A.r[i] * 10}%"></i></u><span>${t}</span><u class="${B.r[i] >= A.r[i] ? 'hi' : ''}"><i style="width:${B.r[i] * 10}%"></i></u><b>${B.r[i]}</b></div>`)}</div><p class="dim" style="margin-top:22px;font-size:16.5px">Ratings out of ten are our own reading of the novels, not official numbers.</p>`)
        + band('When these two fought', A.n === B.n ? '<p class="lead">The same man, before and after. He lost that fight.</p>' : met.length ? met.map(duel).join('') : `<p class="lead">We found no duel between ${A.p.name} and ${B.p.name}. You will have to argue about it like everyone else.</p>`, 1)
        + band('Side by side', row('Looks', S => S.look) + row('Weapons', S => S.arms.join('. ') + '.') + row('Raised on', S => S.l.home.split('. ').pop().replace(/^.*grew up on /, '')) + row('Found', S => S.l.joined) + row('Best at', best) + row('What drives him', S => S.p.b[2]) + row('Flagship', S => S.l.fleet[0][0]) + row('Legion strength', S => S.l.str) + row('Side', S => sideOf(S.l)) + row('Status today', S => S.p.st) + `<div class="btns"><a class="btn" href="#primarch-${A.n}${A.b ? '-after' : ''}">Open ${A.p.name}</a><a class="btn" href="#primarch-${B.n}${B.b ? '-after' : ''}">Open ${B.p.name}</a></div>`);
    },
    chronicle() {
      look(...PLAIN);
      let film = 0; const idx = new Map(events.filter(e => e.big).map((e, i) => [e, i]));
      return `<section class="band" style="padding-bottom:34px"><div class="wrap"><h1 tabindex="-1">The chronicle</h1><p class="lead" style="max-width:40em;margin:18px 0 26px">${events.length} events, strictly in order. Watch the ${idx.size} most important ones as a film, or read all of them below.</p><div class="tools"><input type="search" id="q" placeholder="Search the chronicle" aria-label="Search the chronicle"><select id="fl" aria-label="Show one Legion"><option value="">All Legions</option>${map(LEGIONS, l => `<option value="${l.n}">${l.r} ${l.name}</option>`)}</select><button class="btn on" type="button" data-film="0">Watch the story</button></div><p id="cnt" class="dim" role="status" style="margin-top:12px" hidden></p></div></section>`
        + map(ACTS, a => `<div class="actw" id="act-${a.id}"><section class="sc act">${pic(a.sc)}<div class="wrap"><p class="kick" style="margin:0 0 8px">${a.s}</p><h2>${a.t}</h2><p class="lead">${a.p}</p></div></section><div class="wrap end">${map(events.filter(e => e.act === a.id), e => `<article class="ev${e.big ? ' big' : ''}" data-l="${e.l === 'all' ? 'all' : e.l.join(' ')}"><div class="w">${e.w}</div><div><h3>${e.t}</h3><p class="s">${e.s}</p>${e.d ? `<p class="d"><b>Sources disagree.</b> ${e.d}</p>` : ''}${e.b ? `<p class="d"><b>Read it in</b> ${e.b}</p>` : ''}${chips(e.l)}</div></article>`)}</div></div>`);
    },
    emperor() {
      look('#120c06', '#ffcf7a'); const order = [...PRIMARCHS.map(p => [p.order, p.n]), [3, 2], [19, 11]].sort((a, b) => a[0] - b[0]), list = a => `<div class="dl">${map(a, x => `<div><h3>${x[0]}</h3><p>${x[1]}</p></div>`)}</div>`;
      return hero('gate', `<p class="kick">Up close</p><h1 tabindex="-1">The Emperor</h1><p class="lead">Nobody alive knows his face, his age or his real name. Here is what the books let slip.</p><div class="btns"><a class="btn on" href="#home">Read his history</a></div>`)
        + band('His names', list(EMPEROR.names)) + band('What he can do', list(EMPEROR.powers), 1) + band('What he wanted', list(EMPEROR.plan))
        + band('The father and his sons', `<p class="lead" style="max-width:40em;margin-bottom:26px">In the order in which he found them. Press a name to see what became of it.</p>${map(order, ([, n]) => `<a class="son" href="#${P(n) ? 'primarch' : 'legion'}-${n}"><i>${L(n).r}</i><b>${P(n) ? P(n).name : 'No name'}</b><p>${FATHERHOOD[n]}</p></a>`)}`, 1)
        + band('Was he right?', `<div class="two even">${map(EMPEROR.right, x => `<div><h3 style="font-size:26px;margin-bottom:10px">${x[0]}</h3><p class="lead">${x[1]}</p></div>`)}</div>`)
        + band('What is on the Throne now?', `${list(EMPEROR.now)}<p class="dim" style="margin-top:24px">The books never settle it. More guesses are on the <a href="#theories">page of theories</a>.</p>`, 1)
        + band('His things', `${list(EMPEROR.gear)}<div class="btns"><a class="btn" href="#malcador">Malcador, his oldest friend</a><a class="btn" href="#custodes">The Custodians, his guard</a></div>`);
    },
    people() {
      look(...PLAIN);
      return `<section class="band" style="padding-bottom:0"><div class="wrap"><h1 tabindex="-1">The people who mattered</h1><p class="lead" style="max-width:38em;margin-top:18px">Not everyone in this story is a Primarch. Some of the most important people did not even wear armour.</p></div></section>`
        + map(Object.entries(GROUPS), ([k, g]) => `<section class="band" style="padding-bottom:0"><div class="wrap"><h2>${g[0]}</h2><p style="margin:10px 0 22px">${g[1]}</p></div><div class="folk">${map(PEOPLE.filter(p => p.g === k), (p, i) => `<a class="door sc${k === 'throne' && i < 2 ? ' w' : ''}" href="#${p.id}">${pic(p.sc).replace('data-sc', `data-seed="${p.id.length * 7 + i}" data-sc`)}<span><b>${p.name}</b><small>${p.t}</small></span></a>`)}</div></section>`) + '<div style="height:70px"></div>';
    },
    person(p) {
      look('#0e0a09', p.ac); const i = PEOPLE.indexOf(p), a = PEOPLE[(i + PEOPLE.length - 1) % PEOPLE.length], b = PEOPLE[(i + 1) % PEOPLE.length];
      return hero(p.sc, `<p class="kick">${p.t}</p><h1 tabindex="-1">${p.name}</h1><p class="lead">${p.one}</p>`) + facts(p.facts)
        + band('', `<div class="two"><div class="lead">${map(p.p, x => `<p>${x}</p>`)}</div>${p.odd ? `<div class="note"><b>Strange but true</b>${p.odd}</div>` : ''}</div>`)
        + band(p.id === 'custodes' || p.id === 'sisters' ? 'Everything they did' : 'What happened, in order', tl(p.did), 1)
        + (p.l.length || p.see.length ? band('Connected to', `${chips(p.l)}${p.see.length ? `<div class="chips">${map(p.see, s => `<a href="#${s}" style="--k:${who(s).ac}"><i></i>${who(s).name}</a>`)}</div>` : ''}`) : '')
        + `<nav class="pager" aria-label="Other people"><a href="#${a.id}"><small>${a.t}</small>${a.name}</a><a href="#${b.id}"><small>${b.t}</small>${b.name}</a></nav>`;
    },
    test() {
      look('#0a0712', '#f0b8e8'); const n = quiz.a.filter(x => x != null).length;
      return hero('scatter', `<p class="kick">The personality test</p><h1 tabindex="-1">Who would you be?</h1><p class="lead">You wake up as a child on a strange world. ${Test.N} questions later you are standing in the last battle for Terra. Your answers decide who you were: one of eighteen Primarchs, or one of ${TYPES.length - 18} other people who changed the history of the Emperor.</p><div class="btns"><button class="btn on" type="button" data-quiz="go">${n && n < Test.N ? `Continue at question ${quiz.i + 1}` : 'Begin'}</button>${n ? '<button class="btn" type="button" data-quiz="new">Start again</button>' : ''}${n === Test.N ? `<a class="btn" href="#you-${Test.score(quiz.a).rank[0].t.id}">See my last result</a>` : ''}</div><p class="dim" style="margin-top:20px;max-width:38em">There are no right answers. Pick what you would really do, not what sounds best. It is a game and not a psychological test. Your answers stay in this browser.</p>`)
        + band('Everyone you could be', `<div class="tags">${map(TYPES, t => `<span>${typeName(t)}</span>`)}</div>`, 1);
    },
    you(t) {
      const l = t.p ? L(t.p) : null, w = !t.p && who(t.id), sc = l ? l.sc : t.sc || w.sc, name = typeName(t), sub = l ? `${P(t.p).ep}. Primarch of the ${l.name}` : t.t || w.t;
      l ? look(l.bg, l.ac, l.c) : look('#0d0a0b', w ? w.ac : '#ffcf7a');
      const done = quiz.a.every(x => x != null) && Test.score(quiz.a), mine = done && done.rank[0].t === t, link = '#' + (t.p ? 'primarch-' + t.p : t.to || t.id);
      let out = hero(sc, `<p class="kick">${mine ? `Your result. ${done.rank[0].pct}% match` : 'A result of the personality test'}</p><h1 tabindex="-1">${name}</h1><p class="lead"><b>${sub}.</b> ${t.y}</p><div class="btns">${mine ? '<button class="btn on" type="button" id="copy">Copy my result</button>' : '<a class="btn on" href="#test">Take the test yourself</a>'}<a class="btn" href="${link}">${/^(primarch|emperor)/.test(link.slice(1)) || w ? 'Read the whole story' : 'Open the Legion'}</a>${mine ? '<button class="btn" type="button" data-quiz="new">Take it again</button>' : ''}</div><p id="said" role="status" class="dim" style="min-height:1.6em;margin-top:10px"></p>`, { num: l ? l.r : '' })
        + band('', `<div class="two even"><div><p class="kick">Your gift</p><p class="cry" style="font-size:clamp(23px,2.8vw,36px)">${t.g}</p></div><div><p class="kick">Your danger</p><p class="cry" style="font-size:clamp(23px,2.8vw,36px)">${t.x}</p></div></div>`);
      if (!mine) return out;
      const V = Test.VEC[TYPES.indexOf(t)], why = Test.KEYS.map((k, i) => [k, done.u[i] * V[i], done.u[i]]).filter(x => x[1] > 0).sort((a, b) => b[1] - a[1]).slice(0, 4), pole = (k, u) => u > 0 ? TT[k][1] : TT[k][0];
      const loyal = done.loyal > .5 ? ['You would have stayed loyal.', 'Horus would have sent someone friendly to ask you. You would have said no before he finished the sentence.'] : done.loyal > -.7 ? ['It could have gone either way.', 'It would have depended on who came to talk to you first, and on what kind of day you had.'] : ['You would have listened to Horus.', 'Not because you are evil. He would have known exactly what nobody ever gave you, and he would have offered it.'];
      const card = (x, s) => { const q = x.t, z = q.p ? L(q.p).sc : q.sc || who(q.id).sc; return `<a class="door sc" href="#you-${q.id}">${pic(z)}<span><small>${s}</small><b>${typeName(q)}</b><small>${x.pct}% match</small></span></a>`; };
      return out + band('Why you match', `<div class="dl">${map(why, ([k, , u]) => `<div><h3>${pole(k, u)}</h3><p>${u > 0 ? TT[k][2] : TT[k][3]}.</p></div>`)}</div>`, 1)
        + band('Your profile', `<div class="two"><div class="poles">${map(done.traits, x => `<div><span>${TT[x.k][0]}</span><u><i style="left:${x.v}%"></i></u><span>${TT[x.k][1]}</span></div>`)}</div><div><p>Each line shows where you stand compared with the other people who could take this test. The middle is average.</p><div class="note" style="margin-top:22px"><b>On the day of the rebellion</b>${loyal[0]} ${loyal[1]}</div></div></div>`)
        + `<section class="band alt" style="padding-bottom:0"><div class="wrap"><h2>Your nearest, and your opposite</h2></div><div class="folk" style="margin-top:26px">${card(done.rank[1], 'Second')}${card(done.rank[2], 'Third')}${card(done.rank[3], 'Fourth')}${card(done.rank[done.rank.length - 1], 'Your complete opposite')}</div></section>`;
    },
    theories() {
      look('#0d0710', '#f3a6d8');
      return hero('warp', `<p class="kick">Not canon. Not yet</p><h1 tabindex="-1">Fan theories</h1><p class="lead">The famous ones, each with the best case for it and the best case against it. Everything on this page is a guess. Everything on the other pages comes from the books.</p>`, { cls: 'short' })
        + `<section class="band"><div class="wrap">${map(THEORIES, t => `<article class="th"><div><h2 style="font-size:clamp(24px,2.7vw,36px)">${t.t}</h2><span class="v k${t.k}">${t.v}</span></div><div><p class="lead">${t.c}</p><dl><dt>For</dt><dd>${t.f}</dd><dt>Against</dt><dd>${t.a}</dd></dl>${chips(t.l)}</div></article>`)}</div></section>`;
    }
  };
  const duel = d => `<div class="duel"><div><h3>${P(d.a).name.split(' and ')[0]} against ${P(d.b).name.split(' and ')[0]}</h3><small>${d.at}</small><small>${d.win ? P(d.win).name.split(' and ')[0] + ' wins' : 'No winner'}</small></div><p>${d.t}</p></div>`;

  /* paint a picture shortly before it scrolls into view, one after another, so the page never freezes */
  let line = [], busy = false;
  const brush = c => { Scenes.paint(c, c.dataset.sc, { seed: +c.dataset.seed || 0 }); c.classList.add('in'); };
  const pump = () => { const t = performance.now(); while (line.length && performance.now() - t < 20) { const c = line.shift(); if (c.isConnected && c.clientWidth) brush(c); } busy = line.length > 0; if (busy) requestAnimationFrame(pump); };
  const eye = new IntersectionObserver(es => { for (const e of es) if (e.isIntersecting) { eye.unobserve(e.target); line.push(e.target); } if (line.length && !busy) { busy = true; pump(); } }, { rootMargin: '90% 0px' });
  const paintAll = root => { if (root === view) { eye.disconnect(); line = []; } $$('canvas[data-sc]', root).forEach(c => eye.observe(c)); if (!still) $$('canvas[data-fx]', root).forEach(c => Scenes.drift(c, c.dataset.fx)); };
  let wasW = innerWidth, rt; addEventListener('resize', () => { if (Math.abs(innerWidth - wasW) < 8) return; wasW = innerWidth; clearTimeout(rt); rt = setTimeout(() => $$('canvas.in', view).forEach(c => eye.observe(c)), 220); });

  /* the personality test */
  const typeName = t => t.p ? P(t.p).name : t.name || who(t.id).name;
  const quiz = { a: Array(Test.N).fill(null), i: 0, run: false };
  const keep = () => { try { localStorage.setItem('emperor-test', JSON.stringify({ a: quiz.a, i: quiz.i })); } catch {} };
  const load = d => { if (d && Array.isArray(d.a) && d.a.length === Test.N) { quiz.a = d.a.map(x => [0, 1, 2, 3].includes(x) ? x : null); quiz.i = Math.min(Test.N - 1, Math.max(0, d.i | 0)); } };
  try { load(JSON.parse(localStorage.getItem('emperor-test'))); } catch {}
  const ask = quiet => {
    const box = $('#quiz'), i = quiz.i, k = Math.floor(i / 9), part = PARTS[k], q = Test.Q[i]; look('#0a0708', '#ffd9a0');
    if (box.dataset.k !== String(k)) { box.dataset.k = k; box.innerHTML = `<section class="sc quiz">${pic(part.sc)}<canvas class="fx" data-fx="${SCENES[part.sc].fx}" aria-hidden="true"></canvas><div class="wrap"></div></section>`; paintAll(box); }
    $('.wrap', box).innerHTML = `<div class="prog"><span>${part.t}</span><u><i style="width:${i / Test.N * 100}%"></i></u><span>${i + 1} of ${Test.N}</span></div>${i % 9 ? '' : `<p class="lead part">${part.p}</p>`}<h1 tabindex="-1">${q[0]}</h1><div class="opts">${map(q.slice(1), (o, j) => `<button type="button" data-o="${j}"${quiz.a[i] === j ? ' class="was"' : ''}><b>${j + 1}</b>${o[0]}</button>`)}</div><div class="btns"><button class="btn" type="button" data-quiz="back"${i ? '' : ' disabled'}>Back</button><button class="btn" type="button" data-quiz="stop">Stop and continue later</button></div>`;
    if (!quiet) $('h1', box).focus({ preventScroll: true });
  };
  let lock = false;
  const pick = j => { if (lock) return; lock = true; quiz.a[quiz.i] = j; const b = $(`[data-o="${j}"]`); if (b) b.classList.add('now'); setTimeout(() => { lock = false; if (quiz.i < Test.N - 1) { quiz.i++; keep(); ask(); } else { keep(); quiz.run = false; quiz.i = 0; last = null; location.hash = 'you-' + Test.score(quiz.a).rank[0].t.id; } }, still ? 0 : 260); };
  document.addEventListener('click', e => {
    const o = e.target.closest('[data-o]'), c = e.target.closest('[data-quiz]'), j = e.target.closest('[data-jump]'); if (o) return pick(+o.dataset.o);
    if (j) return $('#ch-' + j.dataset.jump).scrollIntoView({ behavior: still ? 'auto' : 'smooth' });
    if (e.target.id === 'copy') { const t = TYPES.find(x => x.id === location.hash.slice(5)), r = Test.score(quiz.a).rank[0], url = /claude/.test(location.hostname) || !/^http/.test(location.protocol) ? '' : ' ' + location.href; navigator.clipboard?.writeText(`I would be ${typeName(t)} in the history of the Emperor of Mankind (${r.pct}% match). Who would you be?${url}`).then(() => $('#said').textContent = 'Copied. Paste it anywhere.', () => $('#said').textContent = 'Your browser did not allow copying.'); return; }
    if (!c) return; const w = c.dataset.quiz;
    if (w === 'new') { quiz.a = quiz.a.map(() => null); quiz.i = 0; } if (w === 'back') { quiz.i = Math.max(0, quiz.i - 1); keep(); return ask(); }
    quiz.run = w !== 'stop'; keep(); last = null; location.hash === '#test' ? route() : location.hash = 'test'; if (!quiz.run) scrollTo(0, 0);
  });
  document.addEventListener('keydown', e => { if ($('.quiz') && !e.ctrlKey && !e.metaKey && !e.altKey && /^[1-4]$/.test(e.key)) pick(e.key - 1); });

  let last = null;
  const route = first => {
    if (location.hash !== '#test') quiz.run = false;
    const h = location.hash.slice(1), m = h.split('-'); let html, key = h, sec = m[0];
    if (m[0] === 'legion' && L(+m[1])) html = pages.legion(+m[1]), sec = 'legions';
    else if (m[0] === 'primarch' && P(m[1])) html = pages.primarch(+m[1], m[2] === 'after'), sec = 'primarchs', key = 'primarch-' + m[1];
    else if (m[0] === 'compare') { const ok = s => s && P(parseInt(s)) ? s : null; html = pages.compare(ok(m[1]) || '9', ok(m[2]) || '16b'); key = 'compare'; }
    else if (m[0] === 'you' && TYPES.find(t => t.id === m[1])) html = pages.you(TYPES.find(t => t.id === m[1])), sec = 'test';
    else if (h === 'test' && quiz.run) html = '<div id="quiz"></div>', key = 'quiz';
    else if (who(h)) html = pages.person(who(h)), sec = 'people';
    else if (['legions', 'primarchs', 'chronicle', 'emperor', 'people', 'theories', 'test'].includes(h)) html = pages[h]();
    else html = pages.home(), key = 'home', sec = 'home';
    const same = key === last, y = scrollY, foc = same && document.activeElement?.id; last = key; view.innerHTML = html;
    $$('#top nav a').forEach(a => { const on = a.hash === '#' + sec; a.classList.toggle('on', on); on ? a.setAttribute('aria-current', 'page') : a.removeAttribute('aria-current'); if (on) a.parentNode.scrollLeft = a.offsetLeft - 60; });
    if (same) { scrollTo(0, y); if (foc) document.getElementById(foc)?.focus({ preventScroll: true }); } else { scrollTo(0, 0); if (first !== true) $('h1', view)?.focus({ preventScroll: true }); }
    document.body.classList.toggle('playing', key === 'quiz'); paintAll(view); if (key === 'quiz') ask(first === true); if (key === 'chronicle') chron(); if (key === 'compare') for (const id of ['c1', 'c2']) $('#' + id).addEventListener('change', () => { location.hash = `compare-${$('#c1').value}-${$('#c2').value}`; });
  };
  const saved = { q: '', l: '' };
  const chron = () => {
    const q = $('#q'), f = $('#fl'), ev = $$('.ev').map(el => [el, el.textContent.toLowerCase(), el.dataset.l.split(' ')]);
    const go = () => { saved.q = q.value; saved.l = f.value; const w = q.value.toLowerCase().split(/\s+/).filter(Boolean); let n = 0; for (const [el, t, l] of ev) { const ok = (!f.value || l.includes(f.value)) && w.every(x => t.includes(x)); el.hidden = !ok; n += ok; } for (const a of $$('.actw')) a.hidden = !$('.ev:not([hidden])', a); $('#cnt').hidden = !(w.length || f.value); $('#cnt').textContent = n ? `${n} ${n === 1 ? 'event' : 'events'} found.` : 'Nothing found. Try another word or Legion.'; };
    q.value = saved.q; f.value = saved.l; q.addEventListener('input', go); f.addEventListener('change', go); if (saved.q || saved.l) go();
  };

  /* film mode */
  const reel = events.filter(e => e.big), film = $('#film'), A = $('#fa'), B = $('#fb'), cap = $('#cap'); let at = 0, playing = !still, left = 0, total = 1, raf, tick0, front = A, fxOn = '';
  const show = i => {
    at = Math.max(0, Math.min(reel.length - 1, i)); const e = reel[at], back = front === A ? B : A, act = ACTS.find(a => a.id === e.act);
    Scenes.paint(back, e.sc || act.sc, { w: innerWidth, h: innerHeight, seed: at }); back.classList.remove('on'); void back.offsetWidth; back.classList.add('on'); front.classList.remove('on'); front = back;
    const parts = e.s.match(/[^.!?]+[.!?]+\s*/g) || [e.s]; let d = .7; cap.innerHTML = `<small>${act.t}. ${e.w}</small><h2>${e.t}</h2><p>${map(parts, s => { const r = `<span style="animation-delay:${d.toFixed(2)}s">${s}</span>`; d += Math.max(.9, s.split(' ').length * .2); return r; })}</p>`;
    total = left = (d + 3.4) * 1000; $('#fn').textContent = `${at + 1} of ${reel.length}`; const k = SCENES[e.sc || act.sc].fx; if (!still && k !== fxOn) { const o = $('#ffx'), c = o.cloneNode(); o.replaceWith(c); Scenes.drift(c, k); fxOn = k; }
  };
  const loop = t => { if (!film.open) return; if (playing) { left -= t - tick0; if (left <= 0) { if (at < reel.length - 1) show(at + 1); else { playing = false; label(); left = 0; } } } tick0 = t; $('#fp').style.width = ((at + 1 - Math.max(0, left) / total) / reel.length * 100) + '%'; raf = requestAnimationFrame(loop); };
  const label = () => { $('#fplay').textContent = playing ? 'Pause' : 'Play'; };
  const openFilm = i => { film.showModal(); playing = !still; label(); show(i); tick0 = performance.now(); raf = requestAnimationFrame(loop); $('#fplay').focus(); };
  document.addEventListener('click', e => { const b = e.target.closest('[data-film]'); if (b) openFilm(+b.dataset.film); });
  $('#fplay').addEventListener('click', () => { if (!playing && at === reel.length - 1 && left <= 0) show(0); playing = !playing; label(); });
  $('#fprev').addEventListener('click', () => show(at - 1)); $('#fnext').addEventListener('click', () => show(at + 1)); $('#fclose').addEventListener('click', () => film.close());
  film.addEventListener('close', () => cancelAnimationFrame(raf));
  film.addEventListener('keydown', e => { if (e.key === 'ArrowRight') show(at + 1); if (e.key === 'ArrowLeft') show(at - 1); });

  addEventListener('hashchange', route);
  const start = s => { if (s) { saved.q = s.q || ''; saved.l = s.l || ''; load(s.t); quiz.run = !!s.run; } route(true); };
  window.claude?.hot?.snapshot(() => ({ ...saved, t: { a: quiz.a, i: quiz.i }, run: quiz.run }));
  window.claude?.hot?.ready ? window.claude.hot.ready(start) : start(window.claude?.hot?.data);
}
