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
  const homeLink = (n, txt) => { const w = WORLDS.find(w => w.f.includes('home') && w.p[0] === n); return w ? `<a href="#world-${w.id}">${txt}</a>` : txt; };
  const chips = l => l === 'all' ? '<div class="chips"><a href="#primarchs" style="--k:#fff"><i></i>All the Primarchs</a></div>' : l && l.length ? `<div class="chips">${map(l, pLink)}</div>` : '';
  const tl = a => `<ol class="tl">${map(a, x => `<li><span class="w">${x[0]}</span><div>${x[1]}${x[2] ? chips(x[2]) : ''}</div></li>`)}</ol>`;
  const facts = a => `<div class="facts">${map(a.filter(x => x[1]), x => `<div><small>${x[0]}</small><b>${x[1]}</b></div>`)}</div>`;
  const band = (h, body, alt) => `<section class="band${alt ? ' alt' : ''}"><div class="wrap">${h ? `<h2>${h}</h2>` : ''}${body}</div></section>`;
  const events = Object.entries(STORY).flatMap(([act, a]) => a.map(e => ({ ...e, act }))).sort((a, b) => a.y - b.y);
  const inEvent = (e, n) => e.l !== 'all' && e.l.includes(+n);
  const look = (bg, ac, lc) => { document.body.style.setProperty('--lc', lc || `color-mix(in srgb,${ac} 40%,${bg})`); document.body.style.setProperty('--bg', bg); document.body.style.setProperty('--ac', ac); };
  const DARK = ['#0c0909', '#ffc98a'];

  const wall = to => `<div class="wall">${map(LEGIONS, l => { const p = P(l.n), a = p ? p.name : 'Erased', b = p ? l.name : 'No name, no record', son = to === 'primarch'; return `<a class="slab${p ? '' : ' x'}" href="#${p ? to : 'legion'}-${l.n}" style="--k:${l.c};--f:${light(l.c) ? '#14100c' : '#fff8ec'}"><i>${l.r}</i><span><b>${son ? a : l.name}</b><small>${son ? b : p ? p.name : b}</small><small>${son && p ? p.st : sideOf(l)}</small></span></a>`; })}</div>`;

  const slugify = x => x.toLowerCase().normalize('NFD').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
  events.forEach(e => e.id = slugify(e.t));
  const forms = WORDS.flatMap(w => w.m.map(m => [m, w])).sort((a, b) => b[0].length - a[0].length), wordRx = new RegExp('(^|[^\\w>])(' + forms.map(f => f[0]).join('|') + ')(?![\\w])', 'g');
  /* explain each hard word the first time it appears in a text */
  const gloss = (txt, used = new Set()) => txt.replace(wordRx, (all, pre, m) => { const w = forms.find(f => f[0] === m)[1]; if (used.has(w.id)) return all; used.add(w.id); return `${pre}<button type="button" class="g" data-g="${w.id}">${m}</button>`; });
  const plainYear = w => { const deep = w.match(/\d{3}\.(\d{3})\.M(\d\d)/), m = deep ? [0, '', deep[1], '', deep[2]] : w.match(/(About |Early |Mid |Late )?(\d{3})(?: (?:to|or) (\d{3}))?\.M(\d\d)/); if (!m) return ''; const f = n => ((+m[4] - 1) * 1000 + +n).toLocaleString('en-US'); return `${m[1] ? 'about ' : ''}the year ${f(m[2])}${m[3] && m[3] !== m[2] ? ` to ${f(m[3])}` : ''}`; };

  const pages = {
    home() {
      look('#0d0806', '#ffcf7a');
      const door = (h, sc, t, s, w) => `<a class="door sc${w ? ' w' : ''}" href="#${h}">${pic(sc)}<span><b>${t}</b><small>${s}</small></span></a>`;
      const count = events.length, films = events.filter(e => e.big).length;
      return hero('throne', `<p class="kick">An unofficial Warhammer 40,000 fan history</p><h1 tabindex="-1">The Emperor of Mankind</h1><p class="lead">He was born by a river in a village without a name. He became the master of a million worlds. He made twenty sons, and the one he loved most killed him. He is still sitting on his throne.</p><div class="btns"><button class="btn on" data-show type="button">Play the story</button><button class="btn" type="button" data-jump="0">Read his history</button><a class="btn" href="#test">Who would you be?</a></div>`)
        + `<div class="figs">${map(EMPEROR.figures, f => `<div><b>${f[0]}</b><span>${f[1]}</span></div>`)}</div>`
        + `<div class="toc"><div class="wrap scroll">${map(CHAPTERS, (c, k) => `<button type="button" data-jump="${k}"><small>${c.w}</small>${c.t}</button>`)}</div></div>`
        + map(CHAPTERS, (c, k) => `<section class="sc chap${k % 2 ? ' r' : ''}" id="ch-${k}">${pic(c.sc)}<canvas class="fx" data-fx="${SCENES[c.sc].fx || 'dust'}" aria-hidden="true"></canvas><div class="wrap"><div class="tx"><p class="kick">${c.w}</p><h2>${c.t}</h2>${(u => map(c.p, p => `<p>${gloss(p, u)}</p>`))(new Set())}<div class="chips">${c.l.length > 9 ? '<a href="#primarchs" style="--k:#fff"><i></i>All the Primarchs</a>' : map(c.l, pLink)}${map(c.see, s => `<a href="#${s}" style="--k:${who(s).ac}"><i></i>${who(s).name}</a>`)}</div></div></div></section>`)
        + `<section class="band"><div class="wrap"><h2>His twenty sons</h2><p class="lead" style="max-width:38em;margin-bottom:28px">Each of them got a number, an army and a different piece of him. Press a number to meet the son.</p></div>${wall('primarch')}</section>`
        + `<section class="sc hero short ask">${pic('caliban')}<canvas class="fx" data-fx="dust" aria-hidden="true"></canvas><div class="wrap"><h2>Who would you be in his world?</h2><p class="lead">${Test.N} questions, about fifteen minutes, and no obvious answers. You could be a Primarch, a saint, a traitor, or the old man who runs everything.</p><div class="btns"><a class="btn on" href="#test">Take the test</a></div></div></section>`
        + `<section class="band" style="padding-bottom:0"><div class="wrap"><h2>Beside him and against him</h2></div><div class="folk" style="margin-top:26px">${map(['malcador', 'valdor', 'custodes', 'ollanius', 'erda', 'keeler', 'erebus', 'abaddon'], (id, k) => `<a class="door sc" href="#${id}">${pic(who(id).sc).replace('data-sc', `data-seed="${k + 3}" data-sc`)}<span><b>${who(id).name}</b><small>${who(id).t}</small></span></a>`)}</div></section>`
        + `<section class="band" style="padding-bottom:0"><div class="wrap"><h2>Everything else</h2></div><div class="doors" style="margin-top:26px">${door('emperor', 'gate', 'The Emperor, up close', 'His names, powers, plan and mistakes. Was he right?', 1)}${door('map', 'fleet', 'The map', 'Planets to turn in your hand, ships, and the hole in the sky. Press a world and fly there.', 1)}${door('arena', 'nuceria', 'The arena', 'Every brother against every brother. Watch them fight, or fight yourself.', 1)}${door('chronicle', 'istvaan5', 'The chronicle', `${count} events in strict order. Play the ${films} biggest, or read them all.`, 1)}${door('primarchs', 'fenris', 'All the Primarchs', 'Before and after the fall.')}${door('legions', 'ullanor', 'The twenty Legions', 'Fleets, captains, war cries, history.')}${door('people', 'palace', 'All the people', 'Saints, soldiers and traitors.')}${door('compare', 'nuceria2', 'Compare two sons', 'Side by side, with every duel.', 1)}${door('theories', 'warp', 'Fan theories', 'The famous ones, with the case for and against.', 1)}</div></section>`;
    },
    legions() {
      look(...DARK);
      return `<section class="band"><div class="wrap"><h1 tabindex="-1">The twenty Legions</h1><p class="lead" style="max-width:38em;margin:18px 0 34px">The Emperor gave each Legion a number long before it had a name. Press a number to open everything about it.</p></div>${wall('legion')}</section>`;
    },
    legion(n) {
      const l = L(n), p = P(n); look(l.bg, l.ac, l.c);
      const prev = L(n === 1 ? 20 : n - 1), next = L(n === 20 ? 1 : n + 1), nav = `<nav class="pager" aria-label="Other Legions"><a href="#legion-${prev.n}"><small>Legion ${prev.r}</small>${prev.name}</a><a href="#legion-${next.n}"><small>Legion ${next.r}</small>${next.name}</a></nav>`;
      if (l.side === 'erased') return hero(l.sc, `<p class="kick">Legion ${l.r}. Found ${l.joined.replace(/^[AB]/, c => c.toLowerCase())}</p><h1 tabindex="-1">Erased</h1><p class="lead">${l.who}</p>`, { num: l.r }) + band('What is left', `<div class="two"><div class="lead"><p>${l.who2}</p></div><div class="note"><b>Is there an official answer?</b>No. The authors left these two Legions empty on purpose. Everything you read about them online is a fan theory. <a href="#theories">See the most famous ones</a>.</div></div>`) + nav;
      const duels = DUELS.filter(d => d.a === n || d.b === n), mine = events.filter(e => inEvent(e, n) && ['heresy', 'siege'].includes(e.act));
      return hero(l.sc, `<p class="kick">Legion ${l.r}. ${sideOf(l)}</p><h1 tabindex="-1">${l.name}</h1><p class="lead">${l.who}</p><div class="btns"><a class="btn on" href="#primarch-${n}">Meet ${p.name}</a></div>`, { num: l.r })
        + facts([['Primarch', p.name], ['Home', homeLink(l.n, l.home)], ['Earlier names', l.old], ['Primarch found', l.joined], ['Strength before the war', l.str], ['Colours', l.cols], ['Sigil, in words', l.sig]])
        + band('', `<div class="two"><div>${l.cry ? `<p class="cry">“${l.cry}”</p><small>${l.cryN}</small>` : `<p class="cry">No war cry</p><small>${l.cryN}</small>`}</div><p class="lead">${l.who2}</p></div>`)
        + band('The Legion through time', tl(l.time), 1)
        + band('How they fought', `<div class="dl">${map(l.how, h => `<div><h3>${h[0]}</h3><p>${h[1]}</p></div>`)}</div>`)
        + band('The fleet', `<div>${map(l.fleet, (f, i) => `<div class="ship${i ? '' : ' flag'}"><div><h3>${f[0]}</h3><small>${f[1]}</small></div><p>${f[2]}</p></div>`)}</div>`, 1)
        + band('The people of the Legion', `<div class="dl">${map(l.ppl, h => `<div><h3>${h[0]}</h3><small>${h[1]}</small><p>${h[2]}</p></div>`)}</div>`)
        + band('In the Horus Heresy', `<p class="lead" style="max-width:40em">${l.heresy}</p>${tl(mine.map(e => [e.w, `<h3><a href="#event-${e.id}">${e.t}</a></h3><p style="margin-top:4px">${e.s}</p>`]))}`, 1)
        + band('Afterwards', `<p class="lead" style="max-width:40em">${l.after}</p>${l.ch && l.ch.length ? `<div class="tags" style="margin-top:22px">${map(l.ch, c => `<span>${c}</span>`)}</div><p class="dim" style="margin-top:12px;font-size:16.5px">Second Founding Chapters most often listed. Official lists are not complete.</p>` : ''}`)
        + nav;
    },
    primarchs() {
      look(...DARK);
      return `<section class="band"><div class="wrap"><h1 tabindex="-1">The Primarchs</h1><p class="lead" style="max-width:40em;margin:18px 0 34px">Eighteen sons with a name, two without. A picture cut in two means that this son has a second form: the world that made him, and what he became.</p></div><div class="posters">${map(LEGIONS, l => { const p = P(l.n); return p ? `<a class="poster sc" href="#primarch-${l.n}">${pic(l.sc)}${p.after ? pic(p.after.sc, 'b') : ''}<i>${l.r}</i><span><b>${p.name}</b><small>${p.ep}</small><small>${p.st}</small></span></a>` : `<a class="poster sc" href="#legion-${l.n}">${pic('void')}<i>${l.r}</i><span><b>Erased</b><small>No name, no record</small></span></a>`; })}</div></section>`;
    },
    primarch(n, form) {
      const p = P(n), l = L(n), a = form && p.after, sc = a ? a.sc : l.sc; look(l.bg, l.ac, l.c);
      const r = a ? a.r : p.r, base = p.r, ids = PRIMARCHS.map(x => x.n), i = ids.indexOf(n), prev = P(ids[(i + ids.length - 1) % ids.length]), next = P(ids[(i + 1) % ids.length]);
      const duels = DUELS.filter(d => d.a === n || d.b === n), mine = events.filter(e => inEvent(e, n)), theory = allTheories().filter(t => t.l.includes(n));
      return hero(sc, `<p class="kick">Primarch of the ${l.name}. ${a ? a.when : 'Found ' + l.joined}</p><h1 tabindex="-1">${p.name}</h1><p class="lead"><b>${a ? a.ep : p.ep}.</b> ${a ? a.look : p.look}</p>${p.after ? `<div class="btns" role="group" aria-label="Form"><a class="btn" href="#primarch-${n}" aria-pressed="${!a}" role="button">Before the fall</a><a class="btn" href="#primarch-${n}-after" aria-pressed="${!!a}" role="button">After the fall</a></div>` : ''}`, { num: l.r })
        + facts([['Legion', `<a href="#legion-${n}">${l.r} ${l.name}</a>`], ['Raised on', homeLink(n, l.home.split('. ').pop().replace(/^.*grew up on /, ''))], ['Order found', p.order === 1 ? 'First of twenty' : p.order === 20 ? 'Last of twenty' : `Number ${p.order} of twenty`], ['Status today', p.st], ['Weapons', (a ? a.arms : p.arms).join('. ') + '.']])
        + (a ? band('What he became', `<div class="two"><p class="lead">${a.t}</p><div class="dl one"><div><small>What he gained</small><p>${a.gain}</p></div><div><small>What it cost</small><p>${a.lost}</p></div></div></div>`) : '')
        + band('Character', `<div class="two"><div class="rate">${map(TRAITS, (t, k) => `<div><span>${t}</span><u><i style="width:${r[k] * 10}%"></i>${a ? `<s style="left:calc(${base[k] * 10}% - 1px)"></s>` : ''}</u><b>${r[k]}</b></div>`)}</div><div><p>Ratings out of ten.${a ? ' The white line shows him before the fall.' : ''} They are our own reading of the novels. Games Workshop has never published such a list.</p><div class="btns"><a class="btn on" href="#fight-${n}${a ? 'b' : ''}-${({ 1: 9, 3: 9, 4: 7, 5: 14, 6: 9, 7: 4, 8: 1, 9: 12, 10: 3, 12: 9, 13: 1, 14: 5, 15: 6, 16: 9, 17: 13, 18: 8, 19: 17, 20: 7 })[n]}">See him fight</a><a class="btn" href="#compare-${n}${a ? 'b' : ''}-${n === 16 ? 9 : 16}">Compare him with a brother</a></div><div class="note" style="margin-top:26px"><b>Strange but true</b>${p.odd}</div></div></div>`, 1)
        + band('His story', `<div class="beats">${map(p.b, (b, k) => `<div class="beat"><h3>${BEATS[k]}</h3><p>${b}</p></div>`)}</div>`)
        + band('His father', `<p class="cry" style="font-size:clamp(23px,2.9vw,38px)">${FATHERHOOD[n]}</p><div class="btns"><a class="btn" href="#emperor">The Emperor and his sons</a></div>`)
        + band('His brothers', `<div class="dl">${map(p.bonds, b => `<div><h3><a href="#primarch-${b[0]}">${P(b[0]).name}</a></h3><small>${b[1]}</small><p>${b[2]}</p></div>`)}</div>`, 1)
        + band('When he fought a brother', duels.length ? duels.map(duel).join('') : '<p>We found no duel between him and a brother.</p>')
        + band('Where he appears in the chronicle', tl(mine.map(e => [e.w, `<a href="#event-${e.id}"><b>${e.t}</b></a>`])), 1)
        + (theory.length ? band('Fan theories about him', `<div class="tags">${map(theory, t => `<a href="#theories">${t.mine ? esc(t.t) : t.t}</a>`)}</div>`) : '')
        + band('Official model and art', `<p style="max-width:44em">The pictures here are painted for this site and show his world, not his face. For the real miniatures and the Legion sigil, use the official sources.</p><div class="btns"><a class="btn" href="https://www.warhammer-community.com/en-gb/articles/0fLfQljL/we-asked-forge-world-how-they-designed-all-18-primarchs/">All 18 official models</a><a class="btn" href="https://wh40k.lexicanum.com/wiki/${encodeURIComponent(p.page)}">${p.name.split(' and ')[0]} on Lexicanum</a></div>`, theory.length)
        + `<nav class="pager" aria-label="Other Primarchs"><a href="#primarch-${prev.n}"><small>${L(prev.n).r} ${L(prev.n).name}</small>${prev.name}</a><a href="#primarch-${next.n}"><small>${L(next.n).r} ${L(next.n).name}</small>${next.name}</a></nav>`;
    },
    compare(x, y) {
      look(...DARK);
      const get = s => { const n = parseInt(s), p = P(n), b = /b$/.test(s) && p.after, l = L(n); return { s, n, p, l, r: b ? p.after.r : p.r, sc: b ? p.after.sc : l.sc, ep: b ? p.after.ep : p.ep, look: b ? p.after.look : p.look, arms: b ? p.after.arms : p.arms, b }; };
      const A = get(x), B = get(y), opts = s => map(PRIMARCHS, p => `<option value="${p.n}"${s === String(p.n) ? ' selected' : ''}>${p.name}</option>${p.after ? `<option value="${p.n}b"${s === p.n + 'b' ? ' selected' : ''}>${p.name}, after the fall</option>` : ''}`);
      let ca = A.l.ac, cb = B.l.ac; const rgb = c => [1, 3, 5].map(i => parseInt(c.slice(i, i + 2), 16)), far = (a, b) => Math.hypot(...rgb(a).map((v, i) => v - rgb(b)[i])); if (far(ca, cb) < 130) cb = far(ca, '#8fc7ff') > 130 ? '#8fc7ff' : '#ff9a5a';
      const side = (S, id, c) => `<div class="side sc" style="--sa:${c}">${pic(S.sc)}<label><span>${id === 'c1' ? 'First Primarch' : 'Second Primarch'}</span><select id="${id}">${opts(S.s)}</select></label><div><h2>${S.p.name}</h2><p>${S.ep}. ${S.l.r} ${S.l.name}</p></div></div>`;
      const row = (t, f) => `<div class="pair"><p>${f(A)}</p><span>${t}</span><p>${f(B)}</p></div>`, met = DUELS.filter(d => (d.a === A.n && d.b === B.n) || (d.a === B.n && d.b === A.n));
      const sum = S => S.r.reduce((a, b) => a + b, 0), best = S => { const m = Math.max(...S.r); return TRAITS.filter((_, i) => S.r[i] === m).join(', '); };
      return `<h1 tabindex="-1" class="wrap" style="padding-block:34px 22px;font-size:clamp(30px,4.4vw,58px)">Compare two sons</h1><section class="versus">${side(A, 'c1', ca)}${side(B, 'c2', cb)}</section>${A.n === B.n ? '' : `<div class="wrap"><div class="btns"><a class="btn on" href="#fight-${A.n}${A.b ? 'b' : ''}-${B.n}${B.b ? 'b' : ''}">Let them fight</a></div></div>`}`
        + band('', `<div class="bars" style="--a1:${ca};--a2:${cb}">${map(TRAITS, (t, i) => `<div><b>${A.r[i]}</b><u class="${A.r[i] >= B.r[i] ? 'hi' : ''}"><i style="width:${A.r[i] * 10}%"></i></u><span>${t}</span><u class="${B.r[i] >= A.r[i] ? 'hi' : ''}"><i style="width:${B.r[i] * 10}%"></i></u><b>${B.r[i]}</b></div>`)}</div><p class="dim" style="margin-top:22px;font-size:16.5px">Ratings out of ten are our own reading of the novels, not official numbers.</p>`)
        + band('When these two fought', A.n === B.n ? '<p class="lead">The same man, before and after. He lost that fight.</p>' : met.length ? met.map(duel).join('') : `<p class="lead">We found no duel between ${A.p.name} and ${B.p.name}. But you can let them fight in the arena.</p>`, 1)
        + band('Side by side', row('Looks', S => S.look) + row('Weapons', S => S.arms.join('. ') + '.') + row('Raised on', S => S.l.home.split('. ').pop().replace(/^.*grew up on /, '')) + row('Found', S => S.l.joined) + row('Best at', best) + row('What drives him', S => S.p.b[2]) + row('Flagship', S => S.l.fleet[0][0]) + row('Legion strength', S => S.l.str) + row('Side', S => sideOf(S.l)) + row('Status today', S => S.p.st) + `<div class="btns"><a class="btn" href="#primarch-${A.n}${A.b ? '-after' : ''}">Open ${A.p.name}</a><a class="btn" href="#primarch-${B.n}${B.b ? '-after' : ''}">Open ${B.p.name}</a></div>`);
    },
    chronicle() {
      look(...DARK);
      const card = (a, k) => `<button type="button" class="door sc step" data-act="${a.id}">${pic(a.sc)}<span><small>${k + 1}. ${PLAIN[a.id][0]}</small><b>${a.t}</b><small>${PLAIN[a.id][1]}</small></span></button>`;
      return `<section class="band" style="padding-bottom:0"><div class="wrap"><h1 tabindex="-1">The chronicle</h1><p class="lead" style="max-width:40em;margin:18px 0 0">Everything that happened, in order. If this is new to you, read the six chapters below from left to right. That is the whole story. Then press a chapter to see what happened in it.</p><div class="btns" style="margin-bottom:34px"><button class="btn on" type="button" data-film="0">Guide me, one moment at a time</button></div></div><div class="steps">${map(ACTS, card)}</div></section>
        <section class="band" id="events" style="padding-top:0"><div class="bar"><div class="wrap"><div class="tabs scroll" role="group" aria-label="Chapter">${map(ACTS, (a, k) => `<button type="button" data-act="${a.id}">${k + 1}. ${a.t}</button>`)}</div><div class="filters"><input type="search" id="q" placeholder="Search the events" aria-label="Search the events"><select id="fl" aria-label="Show one Primarch"><option value="">Everyone</option>${map(LEGIONS, l => `<option value="${l.n}">${P(l.n) ? P(l.n).name : 'Erased'} (${l.r})</option>`)}</select><button class="btn" type="button" id="big" aria-pressed="false"></button></div></div></div><div class="wrap"><p id="cnt" class="dim" role="status"></p><div id="evs"></div></div></section>
        <section class="band alt"><div class="wrap"><h2>Words you will meet</h2><div class="dl">${map(WORDS, w => `<div id="word-${w.id}"><h3>${w.w}</h3><p>${w.d}${w.h && known(w.h) ? ` <a href="#${w.h}">More</a>` : ''}</p></div>`)}</div></div></section>`;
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
      look(...DARK);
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
      return hero('scatter', `<p class="kick">The personality test</p><h1 tabindex="-1">Who would you be?</h1><p class="lead">${Test.N} questions about small things: what you notice, what you hide, what you do first. None of them asks who you want to be. At the end you are one of ${TYPES.length} people from the history of the Emperor, and you may not like which one.</p><div class="btns"><button class="btn on" type="button" data-quiz="go">${n && n < Test.N ? `Continue at question ${quiz.i + 1}` : 'Begin'}</button>${n ? '<button class="btn" type="button" data-quiz="new">Start again</button>' : ''}${n === Test.N ? `<a class="btn" href="#you-${Test.score(quiz.a).rank[0].t.id}">See my last result</a>` : ''}</div><p class="dim" style="margin-top:20px;max-width:38em">Take the first answer that comes to you. Sometimes nothing fits, then take the one that is least wrong. The order changes every time. It is a game and not a psychological test. Your answers stay in this browser.</p>`);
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
      const st = Test.steady(quiz.a), sure = `We mixed your answers again 300 times. You came out as ${name} in ${st}% of them. ${st > 74 ? 'That is very clear.' : st > 49 ? 'That is a clear result.' : st > 29 ? 'You are a mixture, so read the second and the third as well.' : 'You are hard to catch. Several people fit you almost equally well.'}`;
      const card = (x, s) => { const q = x.t, z = q.p ? L(q.p).sc : q.sc || who(q.id).sc; return `<a class="door sc" href="#you-${q.id}">${pic(z)}<span><small>${s}</small><b>${typeName(q)}</b><small>${x.pct}% match</small></span></a>`; };
      return out + band('Why you match', `<div class="dl">${map(why, ([k, , u]) => `<div><h3>${pole(k, u)}</h3><p>${u > 0 ? TT[k][2] : TT[k][3]}.</p></div>`)}</div>`, 1)
        + band('Your profile', `<div class="two"><div class="poles">${map(done.traits, x => `<div><span>${TT[x.k][0]}</span><u><i style="left:${x.v}%"></i></u><span>${TT[x.k][1]}</span></div>`)}</div><div><p>Each line shows where you stand compared with the other people who could take this test. The middle is average.</p><div class="note" style="margin-top:22px"><b>How sure is this?</b>${sure}</div><div class="note" style="margin-top:14px"><b>On the day of the rebellion</b>${loyal[0]} ${loyal[1]}</div></div></div>`)
        + `<section class="band alt" style="padding-bottom:0"><div class="wrap"><h2>Your nearest, and your opposite</h2></div><div class="folk" style="margin-top:26px">${card(done.rank[1], 'Second')}${card(done.rank[2], 'Third')}${card(done.rank[3], 'Fourth')}${card(done.rank[done.rank.length - 1], 'Your complete opposite')}</div></section>`;
    },
    theories() {
      look('#0d0710', '#f3a6d8');
      return hero('warp', `<p class="kick">Not canon. Not yet</p><h1 tabindex="-1">Fan theories</h1><p class="lead">The famous ones, each with the best case for it and the best case against it. Everything on this page is a guess. Everything on the other pages comes from the books.</p><div class="btns"><button class="btn on" type="button" data-th="add">Add a theory</button></div>`, { cls: 'short' })
        + `<section class="band"><div class="wrap"><div id="th-form"></div><p id="th-say" role="status" class="lead"></p><div id="th-list"></div></div></section>`;
    }
  };

  /* theories: the built-in ones, plus what this visitor has added or changed in this browser */
  const REPO = 'https://github.com/XRFC3006/emperor-of-mankind';
  const VERDICTS = [['Unproven', 0], ['Hinted at in the books', 1], ['In a novel, not yet explained', 1], ['Old lore', 1], ['Old lore, half forgotten', 0], ['Almost confirmed', 2], ['Disproved', 0]];
  const esc = x => String(x ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);
  const slug = x => x.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
  const TH = { added: [], edits: {}, draft: null };
  const clean = t => ({ t: String(t.t || '').slice(0, 90), c: String(t.c || '').slice(0, 500), f: String(t.f || '').slice(0, 700), a: String(t.a || '').slice(0, 700), v: VERDICTS.some(v => v[0] === t.v) ? t.v : 'Unproven', l: (Array.isArray(t.l) ? t.l : []).map(Number).filter(n => n > 0 && n < 21) });
  const keepTh = () => { try { localStorage.setItem('emperor-theories', JSON.stringify({ added: TH.added, edits: TH.edits })); return true; } catch { return false; } };
  try { const d = JSON.parse(localStorage.getItem('emperor-theories')); if (d) { TH.added = (d.added || []).map(t => ({ ...clean(t), id: slug(String(t.id)) })); for (const k in d.edits || {}) TH.edits[k] = clean(d.edits[k]); } } catch {}
  const allTheories = () => [...TH.added.map(t => ({ ...t, mine: 'new' })), ...THEORIES.map(t => { const id = slug(t.t); return TH.edits[id] ? { ...TH.edits[id], id, mine: 'edit' } : { ...t, id }; })];
  const issue = t => `${REPO}/issues/new?title=${encodeURIComponent((t.mine === 'new' ? 'New theory: ' : 'Change to a theory: ') + t.t)}&body=${encodeURIComponent(`**${t.t}**\n\n${t.c}\n\n**For:** ${t.f || '-'}\n\n**Against:** ${t.a || '-'}\n\n**Status:** ${t.v}\n**About:** ${t.l.map(n => P(n) ? P(n).name : 'Legion ' + L(n).r).join(', ') || '-'}${t.mine === 'edit' ? `\n\nChanges the theory with the id \`${t.id}\`.` : ''}`)}`;
  const drawTh = () => {
    $('#th-list').innerHTML = map(allTheories(), t => { const x = t.mine ? esc : y => y, k = (VERDICTS.find(v => v[0] === t.v) || [0, t.k || 0])[1]; return `<article class="th" id="th-${t.id}"><div><h2 tabindex="-1" style="font-size:clamp(24px,2.7vw,36px)">${x(t.t)}</h2><span class="v k${k}">${x(t.v)}</span>${t.mine ? `<span class="v mine">${t.mine === 'new' ? 'Added by you' : 'Changed by you'}</span>` : ''}<div class="mini"><button type="button" data-th="edit" data-id="${t.id}">Edit</button>${t.mine === 'new' ? `<button type="button" data-th="del" data-id="${t.id}">Delete</button>` : ''}${t.mine === 'edit' ? `<button type="button" data-th="undo" data-id="${t.id}">Undo my changes</button>` : ''}${t.mine ? `<a href="${esc(issue(t))}" target="_blank" rel="noopener">Suggest it for everyone</a>` : ''}</div></div><div><p class="lead">${x(t.c)}</p><dl>${t.f ? `<dt>For</dt><dd>${x(t.f)}</dd>` : ''}${t.a ? `<dt>Against</dt><dd>${x(t.a)}</dd>` : ''}</dl>${chips(t.l)}</div></article>`; });
  };
  const drawForm = focus => {
    const d = TH.draft, box = $('#th-form'); if (!d) { box.innerHTML = ''; return; }
    const area = (id, label, v, max, hint) => `<label for="${id}">${label}<small>${hint}</small></label><textarea id="${id}" rows="3" maxlength="${max}">${esc(v)}</textarea>`;
    box.innerHTML = `<form class="tf" id="tf" novalidate><h2>${d.id ? 'Edit this theory' : 'Add a theory'}</h2><label for="tf-t">The theory in one line</label><input id="tf-t" type="text" maxlength="90" value="${esc(d.t)}" autocomplete="off">${area('tf-c', 'What does it say?', d.c, 500, 'Two or three sentences')}${area('tf-f', 'What speaks for it?', d.f, 700, 'Name the book, if you know it')}${area('tf-a', 'What speaks against it?', d.a, 700, 'Be fair')}<label for="tf-v">Status</label><select id="tf-v">${map(VERDICTS, v => `<option${v[0] === d.v ? ' selected' : ''}>${v[0]}</option>`)}</select><fieldset><legend>Who is it about?</legend><div class="who">${map(LEGIONS, l => `<label><input type="checkbox" id="tf-l${l.n}" value="${l.n}"${d.l.includes(l.n) ? ' checked' : ''}><span>${P(l.n) ? P(l.n).name.split(' and ')[0] : 'Legion ' + l.r}</span></label>`)}</div></fieldset><p id="tf-err" role="alert"></p><div class="btns"><button class="btn on" type="submit">Save</button><button class="btn" type="button" data-th="cancel">Cancel</button></div><p class="dim" style="margin-top:14px;font-size:16.5px">It is saved in this browser, and only you see it. After saving you can suggest it for everyone. That opens a public form on GitHub, where you need a free account.</p></form>`;
    if (focus) { box.scrollIntoView({ block: 'start' }); $('#tf-t').focus({ preventScroll: true }); }
  };
  const readForm = () => ({ id: TH.draft.id, t: $('#tf-t').value.trim(), c: $('#tf-c').value.trim(), f: $('#tf-f').value.trim(), a: $('#tf-a').value.trim(), v: $('#tf-v').value, l: $$('#tf fieldset input:checked').map(x => +x.value) });
  document.addEventListener('input', e => { if (e.target.closest('#tf')) TH.draft = readForm(); });
  document.addEventListener('submit', e => {
    if (e.target.id !== 'tf') return; e.preventDefault(); const d = readForm(); TH.draft = d;
    if (!d.t || !d.c) { $('#tf-err').textContent = !d.t ? 'Please give the theory a title.' : 'Please say what the theory claims.'; $(!d.t ? '#tf-t' : '#tf-c').focus(); return; }
    const t = clean(d); let id = d.id; if (!id) { id = 'my-' + Date.now().toString(36); TH.added.unshift({ ...t, id }); } else if (TH.added.some(x => x.id === id)) TH.added = TH.added.map(x => x.id === id ? { ...t, id } : x); else TH.edits[id] = t;
    TH.draft = null; const ok = keepTh(); drawForm(); drawTh(); $('#th-say').textContent = ok ? 'Saved in this browser.' : 'Saved for now. Your browser does not allow storage, so it will be gone when you close the page.'; const a = $('#th-' + id); a.scrollIntoView({ block: 'center' }); $('h2', a).focus({ preventScroll: true });
  });
  document.addEventListener('click', e => {
    const b = e.target.closest('[data-th]'); if (!b) return; const w = b.dataset.th, id = b.dataset.id; $('#th-say').textContent = '';
    if (w === 'add') { TH.draft = { t: '', c: '', f: '', a: '', v: 'Unproven', l: [] }; drawForm(true); }
    if (w === 'edit') { const t = allTheories().find(x => x.id === id); TH.draft = { ...clean(t), id }; if (!VERDICTS.some(v => v[0] === t.v)) TH.draft.v = 'Unproven'; drawForm(true); }
    if (w === 'cancel') { const back = TH.draft?.id; TH.draft = null; drawForm(); if (back) $('#th-' + back)?.scrollIntoView({ block: 'center' }); }
    if (w === 'del' && !b.dataset.sure) { b.dataset.sure = 1; b.textContent = 'Really delete?'; return; }
    if (w === 'del') TH.added = TH.added.filter(x => x.id !== id); if (w === 'undo') delete TH.edits[id];
    if (w === 'del' || w === 'undo') { keepTh(); drawTh(); $('#th-say').textContent = w === 'del' ? 'Deleted.' : 'The original is back.'; }
  });
  const duel = d => `<div class="duel"><div><h3>${P(d.a).name.split(' and ')[0]} against ${P(d.b).name.split(' and ')[0]}</h3><small>${d.at}</small><small>${d.win ? P(d.win).name.split(' and ')[0] + ' wins' : 'No winner'}</small></div><p>${d.t} <a href="#fight-${d.fa}-${d.fb}">Watch it in the arena</a></p></div>`;

  /* the arena: choose two brothers, watch or steer the fight, read what is known, leave a theory */
  const vs = (a, b) => `${SHORT[parseInt(a)]} against ${SHORT[parseInt(b)].replace(/^The /, 'the ')}`;
  const ar = { a: '1', b: '9', war: false, sc: '', win: '', text: '', who: '', n: 0, level: 1, oaths: [], road: null };
  /* what this visitor has done in the arena. It stays in this browser */
  const DK = 'emperor-duel', deeds = (() => { try { const d = JSON.parse(localStorage.getItem(DK)); if (d && typeof d === 'object') return { best: d.best || {}, road: d.road || {}, day: d.day || {}, seen: !!d.seen, level: d.level ?? 1 }; } catch {} return { best: {}, road: {}, day: {}, seen: false, level: 1 }; })(), keepDeeds = () => { try { localStorage.setItem(DK, JSON.stringify(deeds)); } catch {} }; ar.level = LEVELS[deeds.level] ? deeds.level : 1;
  const today = () => new Date().toISOString().slice(0, 10), daily = () => { const t = today(), r = Duel.rng([...t].reduce((a, c) => a * 31 + c.charCodeAt(0) | 0, 7)), ids = Object.keys(MEN), a = ids[r() * ids.length | 0]; let b; do b = ids[r() * ids.length | 0]; while (parseInt(a) === parseInt(b)); return { a, b, oath: OATHS[r() * OATHS.length | 0], seed: r() * 1e9 | 0, day: t }; };
  const rankTag = n => { const r = Duel.rank(n); return `<b class="rank" style="--rk:${r[2]}">${r[0]}</b>`; };
  const key2 = (x, y) => { const a = parseInt(x), b = parseInt(y); return a < b ? `${a}-${b}` : `${b}-${a}`; }, topic = () => 'fight-' + key2(ar.a, ar.b), ago = t => new Date(t).toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' });
  const formsOf = n => Object.keys(MEN).filter(k => parseInt(k) === n).sort((a, b) => a.length - b.length);
  pages.arena = m => {
    if (m[0] === 'fight') { const ok = s => MEN[s] ? s : null; ar.a = ok(m[1]) || ar.a; ar.b = ok(m[2]) || ar.b; } if (parseInt(ar.a) === parseInt(ar.b)) ar.b = parseInt(ar.a) === 9 ? '1' : '9';
    look('#0d0807', '#ffc27a'); const [A, B] = Arena.two(ar.a, ar.b), q = Arena.pair(A.n, B.n), past = Arena.met(A.n, B.n), now = Arena.real(ar.a, ar.b), c = Arena.chance(A, B, ar.war), K = key2(ar.a, ar.b);
    const side = (S, id) => `<div class="side sc" style="--sa:${S.col}">${pic(S.sc)}<label><span>${id === 'a' ? 'First brother' : 'Second brother'}</span><select id="ar-${id}">${map(Arena.NAMES, n => `<option value="${n}"${n === S.n ? ' selected' : ''}>${P(n).name}</option>`)}</select></label><div><h2>${S.name}</h2>${formsOf(S.n).length > 1 ? `<div class="forms" role="group" aria-label="Which form">${map(formsOf(S.n), f => `<button type="button" id="ar-${id}-${f}" data-form="${id}:${f}" aria-pressed="${f === S.id}">${MEN[f].l}</button>`)}</div>` : `<p>${S.form}</p>`}</div></div>`;
    const col = S => `<div style="--ac:${S.col}"><h3>${S.name}</h3><p class="dim">${S.form}</p><dl><dt>How he fights</dt><dd>${S.way}</dd><dt>Special move</dt><dd><b>${S.gift[0].replace(/([^?])$/, '$1.')}</b> ${S.gift[1]}</dd><dt>Weak point</dt><dd>${S.gap}</dd><dt>His rule in a duel</dt><dd><b>${KIT[S.id].rule[0].replace(/([^?])$/, '$1.')}</b> ${KIT[S.id].rule[1]}</dd><dt>If you fight against him</dt><dd>${KIT[S.id].tip}</dd>${S.more && !/stay dead/.test(S.more) ? `<dt>Remember</dt><dd>${S.more}</dd>` : ''}${S.turn ? `<dt>What changed</dt><dd>${S.turn}</dd>` : ''}</dl><a href="#primarch-${S.n}${/b$/.test(S.id) ? '-after' : ''}">Everything about him</a></div>`;
    const dice = DICE.filter(d => (d[0] === ar.a && d[1] === ar.b) || (d[0] === ar.b && d[1] === ar.a)), list = [...DUELS.keys()];
    return hero('nuceria', `<p class="kick">Every brother against every brother</p><h1 tabindex="-1">The arena</h1><p class="lead">Choose two brothers and the form they are in. Watch them fight, or take the place of the first one. If they fought in the books, you can see that fight too.</p>`, { cls: 'short' })
      + `<div id="ar"><section class="versus">${side(A, 'a')}${side(B, 'b')}</section><section class="band"><div class="wrap">
        <div class="setup"><div class="seg" role="group" aria-label="Kind of fight"><button type="button" id="ar-duel" data-war="0" aria-pressed="${!ar.war}">Alone</button><button type="button" id="ar-war" data-war="1" aria-pressed="${ar.war}">With their Legions</button></div><label><span class="sr">Where</span><select id="ar-sc">${map(PLACES, x => `<option value="${x[0]}"${x[0] === ar.sc ? ' selected' : ''}>${x[0] ? x[1] : 'Any battlefield'}</option>`)}</select></label></div>
        <div class="btns go"><button class="btn on" id="ar-go" type="button" data-fight="play">Fight as ${A.low}</button><button class="btn" id="ar-watch" type="button" data-fight="watch">Watch the fight</button><button class="btn" id="ar-learn" type="button" data-fight="learn">Learn to fight</button><button class="btn" id="ar-say" type="button" data-fight="say">Add your theory</button></div>
        <div class="duelset"><div class="seg lv" role="group" aria-label="How hard he fights">${map(LEVELS, (l, i) => `<button type="button" id="ar-lv${i}" data-level="${i}" aria-pressed="${i === ar.level}">${l.t}</button>`)}</div><p class="dim">${LEVELS[ar.level].s} A duel takes about a minute and a half.${deeds.best[ar.a + '>' + ar.b] ? ` Your best against ${B.low}: ${rankTag(deeds.best[ar.a + '>' + ar.b])} ${deeds.best[ar.a + '>' + ar.b]}.` : ''}</p>
        <details class="oaths"${ar.oaths.length ? ' open' : ''}><summary>Swear an oath${ar.oaths.length ? ` (${ar.oaths.length})` : ''}</summary><p class="dim">Each oath makes the duel harder and gives you a quarter more glory.</p><div>${map(OATHS, x => `<button type="button" id="oa-${x.id}" data-oath="${x.id}" aria-pressed="${ar.oaths.includes(x.id)}"><b>${x.t}</b><span>${x.s}</span></button>`)}</div></details></div>
        <div class="odds" style="--a1:${A.col};--a2:${B.col}"><b>${c}</b><div><u><i style="width:${c}%"></i></u><p>Of 100 ${ar.war ? 'wars' : 'duels'}, ${c > 50 ? A.low : c < 50 ? B.low : 'each of them'} wins ${Math.max(c, 100 - c)}. This is our guess, not canon.</p></div><b>${100 - c}</b></div>
        <p class="lead why">${q.t}</p>
        ${past.length ? `<h2>It really happened</h2>${map(past, d => `<div class="duel"><div><h3>${vs(d.a, d.b)}</h3><small>${d.at}</small><small>${d.win ? SHORT[d.win] + ' wins' : 'No winner'}</small><small class="src">${d.bk}</small></div><div><p>${d.t}</p><button class="btn" type="button" data-canon="${DUELS.indexOf(d)}">Watch it the way it happened</button></div></div>`)}${now.length ? '' : '<p class="dim">In the books they had other forms than the ones you have chosen.</p>'}` : '<h2>It never happened</h2><p>We found no fight between these two in the books. What you see here is made from their characters, their weapons and the way they lead their Legions.</p>'}
        ${dice.length ? `<div class="note"><b>Games Workshop let the dice decide</b>${map(dice, d => `In ${DICE_AT[d[4]][0]}, ${d[2] ? SHORT[d[2]] + ' won' : 'nobody won'}${d[3] ? ' ' + d[3] : ''}. <a href="${DICE_AT[d[4]][1]}">See the report</a>`)}</div>` : ''}
        <h2>How they fight</h2><div class="men">${col(A)}${col(B)}</div></div></section>
        <section class="band alt" id="ar-talk"><div class="wrap"><h2>What visitors think</h2><p class="lead">Who wins, and why? Your theory stays with this fight, and everyone who opens it can read it.</p><div id="tk-sum"></div><form id="tk" class="tf"><fieldset><legend>Who wins?</legend><div class="who">${map([[A.name, A.name], [B.name, B.name], ['Nobody', 'Nobody']], (o, i) => `<label><input type="radio" name="tk-win" id="tk-w${i}" value="${o[0]}"${ar.win === o[0] ? ' checked' : ''}><span>${o[1]}</span></label>`)}</div></fieldset><label for="tk-text">Your theory</label><textarea id="tk-text" rows="4" maxlength="1200">${esc(ar.text)}</textarea>${Talk.db ? `<label for="tk-who">Your name<small>You can leave this empty</small></label><input type="text" id="tk-who" maxlength="40" autocomplete="nickname" value="${esc(ar.who)}">` : ''}<p id="tk-err" role="alert"></p><div class="btns"><button class="btn on" type="submit">Post it</button></div><p class="dim">${Talk.db ? 'No account needed. The owner reads every comment before it appears.' : 'Comments are kept on GitHub, so anyone can read them and you need a free GitHub account to post. After you press the button, a GitHub page opens. Press “Create” there and you are done.'}</p></form><p id="tk-say" role="status"></p><div id="tk-list"><p class="dim">Loading the comments …</p></div></div></section></div>`
      + (() => { const D = daily(), done = deeds.day[D.day], best = Math.max(0, ...Object.values(deeds.road)); return band('Come back for these', `<div class="cards two"><article><h3>Duel of the day</h3><p>${vs(D.a, D.b)}. The oath for everyone today: “${D.oath.t}”.</p>${done ? `<p>Your best today: ${rankTag(done)} ${done}</p>` : '<p class="dim">The same duel for everybody, once a day. Compare your glory with your friends.</p>'}<button class="btn" type="button" data-fight="day">${done ? 'Try to beat it' : 'Take the duel'}</button></article><article><h3>The long road</h3><p>All your brothers, one after another. After every victory you get back only a part of your life, and each one is a little faster than the last.</p><p class="dim">${best ? `Your best: ${best} of 17 brothers.` : 'Nobody expects you to reach the end.'}</p><button class="btn" type="button" data-fight="road">Start as ${A.low}</button></article></div>`, 1); })()
      + band('Fights that fans ask for', `<div class="cards">${map(WISHES, w => `<a href="#fight-${w[0]}-${w[1]}"><b>${vs(w[0], w[1])}</b><span>${w[2]}</span></a>`)}</div>`)
      + band('Fights from the books', `<p>In order, from the Crusade to today. Press one to see it.</p><div class="cards">${map(list, i => { const d = DUELS[i]; return `<a href="#fight-${d.fa}-${d.fb}"><b>${vs(d.a, d.b)}</b><span>${d.at}. ${d.win ? SHORT[d.win] + ' wins' : 'No winner'}.</span></a>`; })}</div>`, 1)
      + band('All 153 pairs', `<p>Find a brother on the left and go to the right. The number says how many of 100 duels he wins, before any gods get involved. Gold fields really happened.</p><div class="scroll grid" tabindex="0" role="region" aria-label="Table of all pairs"><table><thead><tr><th></th>${map(Arena.NAMES, n => `<th scope="col" title="${P(n).name}">${L(n).r}</th>`)}</tr></thead><tbody>${map(Arena.NAMES, a => `<tr><th scope="row"><span>${SHORT[a]}</span><i>${L(a).r}</i></th>${map(Arena.NAMES, b => a === b ? '<td class="no"></td>' : `<td${Arena.met(a, b).length ? ' class="c"' : ''}><a href="#fight-${a}-${b}"${key2(a, b) === K ? ' class="now"' : ''} aria-label="${vs(a, b)}, ${Arena.pair(a, b).duel} of 100">${Arena.pair(a, b).duel}</a></td>`)}</tr>`)}</tbody></table></div>`);
  };
  const drawTalk = (all, bad) => {
    const box = $('#tk-list'); if (!box) return; const t = topic(), own = Talk.mine(t).filter(m => !(all || []).some(c => c.text.trim() === m.text.trim())), show = [...own.map(m => ({ ...m, own: 1 })), ...(all || [])], votes = {}; for (const c of all || []) if (c.win) votes[c.win] = (votes[c.win] || 0) + 1;
    const title = vs(t.split('-')[1], t.split('-')[2]), V = Object.entries(votes).sort((a, b) => b[1] - a[1]);
    $('#tk-sum').innerHTML = V.length ? `<div class="tags">${map(V, v => `<span>${esc(v[0])}: ${v[1]} ${v[1] === 1 ? 'vote' : 'votes'}</span>`)}</div>` : '';
    box.innerHTML = (bad ? '<p class="dim">The comments of other visitors could not be loaded here. They are on the public site and on GitHub.</p>' : '') + (show.length ? map(show, c => `<article class="cm"><p class="by"><b>${c.own ? 'You' : esc(c.who)}</b>${c.win ? ` <span>${esc(c.win)} wins</span>` : ''}<small>${ago(c.at)}</small></p><p>${esc(c.text).replace(/\n+/g, '<br>')}</p>${c.own ? `<p class="dim">${Talk.db ? 'Waiting for the owner. Only you can see it now.' : 'Only you can see this until you finish it on GitHub.'}</p><div class="mini">${Talk.db ? '' : `<a href="${esc(Talk.link(c, title))}" target="_blank" rel="noopener">Finish on GitHub</a>`}<button type="button" data-drop="${c.id}">Delete my copy</button></div>` : c.link ? `<div class="mini"><a href="${esc(c.link)}" target="_blank" rel="noopener">Answer on GitHub</a></div>` : ''}</article>`) : bad ? '' : '<p class="lead">Nobody has written anything about this fight. You can be the first.</p>');
  };
  const loadTalk = fresh => { const t = topic(); Talk.list(t, fresh).then(l => { if (topic() === t) drawTalk(l); }, () => { if (topic() === t) drawTalk(null, true); }); };
  const seeFight = (o = {}) => {
    const again = () => seeFight(o), canon = o.canon != null ? DUELS[o.canon] : null;
    Arena.fight(ar.a, ar.b, { war: ar.war, sc: ar.sc, canon, end(win, F) {
      const past = Arena.met(F[0].n, F[1].n), q = Arena.pair(F[0].n, F[1].n), book = canon ? `The book tells it like this. ${canon.bk}.` : past.length ? `In the books: ${map(past.slice(-1), d => `${d.win ? SHORT[d.win] + ' won' : 'nobody won'}, ${d.at}`)}.` : 'It never happened in the books.';
      endPanel(`<h2>${win ? SHORT[win] + ' wins' : 'Nobody wins'}</h2><p>${canon ? book : q.t}</p>${canon ? '' : `<p class="dim">${book}</p>`}`, [['Watch again', again], canon ? null : ['Fight as ' + F[0].low, () => play()], ['Add your theory', () => { $('#show').close(); sayIt(); }], ['Back to the arena', () => $('#show').close()]]);
    } });
  };
  const endPanel = (html, B) => { const L = B.filter(Boolean); $('#fg-end').innerHTML = `<div>${html}<div class="btns">${map(L, (b, i) => `<button class="btn ${i ? 'alt2' : 'on'}" type="button" data-end="${i}">${b[0]}</button>`)}</div></div>`; $('#fg-end .btn').focus({ preventScroll: true }); $('#fg-end').onclick = e => { const b = e.target.closest('[data-end]'); if (b) L[+b.dataset.end][1](); }; };
  const refreshArena = () => { if (/^#?(arena|fight)/.test(location.hash) || !location.hash) { const y = scrollY; route(); scrollTo(0, y); } };
  /* the duel that you play. mode: '' one duel, 'day' the duel of the day, 'road' one after another */
  const HABIT = { guard: 'You like to hold your guard. Then he crushes it.', step: 'You step away from almost everything. Then he sweeps.', parry: 'You parry a lot. Then he waits a little longer, or he feints.', none: 'You often do nothing when a blow comes. Watch the ring around you.', strike: 'You often strike when he is already striking. Wait for his pause.' };
  const play = (mode = '') => {
    const learn = mode === 'learn'; if (!deeds.seen && !learn) { deeds.seen = true; keepDeeds(); $('#ar-first')?.remove(); const d = document.createElement('dialog'); d.id = 'ar-first'; d.innerHTML = `<h2>First time here?</h2><p>This duel has rules. The training shows them to you in about a minute.</p><div class="btns"><button class="btn on" type="button">Show me</button><button class="btn" type="button">I will find out myself</button></div>`; document.body.append(d); d.showModal(); const [x, y] = $$('button', d); x.onclick = () => { d.close(); d.remove(); play('learn'); }; y.onclick = () => { d.close(); d.remove(); play(mode); }; d.onclose = () => d.remove(); return; }
    if (learn) { deeds.seen = true; keepDeeds(); Arena.clash(ar.a, ar.b, { train: true, sc: 'unity', end() { endPanel('<h2>You are ready</h2><p>Guard against gold and blue. Step away from red. Find your rhythm. And never do the same thing three times, because he watches you too.</p>', [['Fight now', () => play()], ['Train again', () => play('learn')], ['Back to the arena', () => $('#show').close()]]); $('#show').classList.add('over'); } }); return; }
    const D = mode === 'day' ? daily() : null, R = mode === 'road' ? ar.road : null, a = D ? D.a : R ? R.me : ar.a, b = D ? D.b : R ? R.list[R.i] : ar.b, level = D || R ? 1 : ar.level, oaths = D ? [D.oath.id] : R ? [] : ar.oaths.slice(), key = a + '>' + b;
    Arena.clash(a, b, { level, oaths, sc: D || R ? '' : ar.sc, seed: undefined, life: R?.life, heat: R ? R.i * .5 : 0, noOffer: false, intro: D ? `Duel of the day. The oath: “${D.oath.t}”.` : R ? `Brother ${R.i + 1} of ${R.list.length}.` : '', end(d) {
      const won = d.win === 0, glory = d.glory(), st = d.F[0].stat, A = Arena.man(a), B = Arena.man(b), rk = Duel.rank(glory), old = D ? deeds.day[D.day] || 0 : deeds.best[key] || 0, rec = glory > old; if (rec) { if (D) deeds.day = { [D.day]: glory }; else if (won) deeds.best[key] = glory; }
      const hb = d.habit(), stats = [[st.parry, 'parries'], [st.perfect, 'perfect steps'], [st.beat, 'blows on the beat'], [st.breaks, 'times off balance'], [Math.round(d.t) + ' s', 'long']], row = `<ul class="stats">${map(stats, s => `<li><b>${s[0]}</b> ${s[1]}</li>`)}</ul>`;
      const head = `<h2>${won ? 'You win' : 'You lose'}</h2><p class="glory">${rankTag(glory)} <b>${glory}</b> glory${rec && old ? ', a new best' : ''}</p>${row}<p>${won ? (hb ? 'He still found your habit. ' : '') : ''}${HABIT[hb] || (won ? `He never knew what you would do next.` : KIT[b].tip)}</p>${d.refused && won ? '<p>You said no to a god, and you won without him.</p>' : d.F[0].deal ? `<p>You accepted the offer of ${OFFERS.find(q => q.id === d.F[0].deal).who}. That costs glory.</p>` : ''}`, back = ['Back to the arena', () => $('#show').close()];
      if (R) { if (won) { R.i++; R.life = Math.min(100, d.F[0].life + 42); R.glory += glory; } deeds.road[a] = Math.max(deeds.road[a] || 0, R.i); keepDeeds(); if (won && R.i < R.list.length) endPanel(`<h2>${B.name} is down</h2><p>You have beaten ${R.i} of ${R.list.length}. Your life: ${Math.round(R.life)} of 100. Next is ${Arena.man(R.list[R.i]).low}.</p>${row}`, [['Go on', () => play('road')], ['Stop here', back[1]]]); else endPanel(`<h2>${won ? 'The end of the road' : 'The road ends here'}</h2><p>${won ? 'You have beaten every brother. Nobody in the books has ever done that.' : `${B.name} stopped you. You got past ${R.i} of ${R.list.length} brothers.`}</p><p class="glory"><b>${R.glory}</b> glory</p>${row}<p>${HABIT[hb] || KIT[b].tip}</p>`, [['Start again', () => { newRoad(); play('road'); }], ['Copy the result', share(`The long road as ${A.name}: ${R.i} of ${R.list.length} brothers, ${R.glory} glory.`, 'arena')], back]); return; }
      keepDeeds(); endPanel(head, [[won ? 'Again' : 'Revenge', () => play(mode)], ['Copy the result', share(`${D ? 'Duel of the day' : 'Duel'}: ${vs(a, b)}. ${won ? 'Won' : 'Lost'}, ${rk[0]}, ${glory} glory.`, D ? 'arena' : `fight-${a}-${b}`)], !won && level > 0 && !D ? ['Easier, please', () => { ar.level = deeds.level = level - 1; keepDeeds(); play(); }] : won && level < 2 && !D ? ['Make it harder', () => { ar.level = deeds.level = level + 1; keepDeeds(); play(); }] : null, D ? null : ['Add your theory', () => { $('#show').close(); sayIt(); }], back]);
    }, closed: () => setTimeout(refreshArena, 0) });
  };
  const share = (t, h) => () => { const url = `https://xrfc3006.github.io/emperor-of-mankind/#${h}`, b = document.activeElement, done = x => { if (b?.dataset?.end != null) b.textContent = x; }; (navigator.clipboard?.writeText(`${t} Can you beat that? ${url}`) || Promise.reject()).then(() => done('Copied'), () => done('Copying is not allowed here')); };
  const newRoad = () => { const me = ar.a, seen = new Set([parseInt(me)]), list = Object.keys(MEN).sort(() => Math.random() - .5).filter(k => { const n = parseInt(k); if (seen.has(n)) return false; seen.add(n); return true; }); list.sort((x, y) => (/[br]$/.test(x) ? 1 : 0) - (/[br]$/.test(y) ? 1 : 0)); ar.road = { me, list, i: 0, life: 100, glory: 0 }; };
  const sayIt = () => { $('#ar-talk')?.scrollIntoView({ block: 'start' }); $('#tk-text')?.focus({ preventScroll: true }); };
  document.addEventListener('click', e => {
    const f = e.target.closest('[data-form]'), w = e.target.closest('[data-war]'), g = e.target.closest('[data-fight]'), c = e.target.closest('[data-canon]'), d = e.target.closest('[data-drop]');
    if (f) { const [s, v] = f.dataset.form.split(':'); ar[s] = v; swap(`#fight-${ar.a}-${ar.b}`); } if (w) { ar.war = w.dataset.war === '1'; swap(`#fight-${ar.a}-${ar.b}`); }
    if (g) { const k = g.dataset.fight; if (k === 'say') sayIt(); else if (k === 'watch') seeFight(); else if (k === 'road') { newRoad(); play('road'); } else play(k === 'play' ? '' : k); } const lv = e.target.closest('[data-level]'), oa = e.target.closest('[data-oath]'); if (lv) { ar.level = deeds.level = +lv.dataset.level; keepDeeds(); swap(`#fight-${ar.a}-${ar.b}`); } if (oa) { const k = oa.dataset.oath; ar.oaths = ar.oaths.includes(k) ? ar.oaths.filter(x => x !== k) : [...ar.oaths, k]; swap(`#fight-${ar.a}-${ar.b}`); } if (c) seeFight({ canon: +c.dataset.canon }); if (d) { Talk.drop(d.dataset.drop); loadTalk(); }
  });
  document.addEventListener('change', e => { const i = e.target.id; if (i === 'ar-sc') ar.sc = e.target.value; if (i === 'ar-a' || i === 'ar-b') { const s = i.slice(-1), o = s === 'a' ? 'b' : 'a', old = ar[s]; ar[s] = e.target.value; if (parseInt(ar[o]) === +ar[s]) ar[o] = old; ar.win = ''; swap(`#fight-${ar.a}-${ar.b}`); } if (e.target.name === 'tk-win') ar.win = e.target.value; });
  document.addEventListener('input', e => { if (e.target.id === 'tk-text') ar.text = e.target.value; if (e.target.id === 'tk-who') ar.who = e.target.value; });
  document.addEventListener('submit', async e => {
    if (e.target.id !== 'tk') return; e.preventDefault(); const text = $('#tk-text').value.trim(), win = $('#tk input:checked')?.value || '', err = $('#tk-err'), t = topic(); err.textContent = '';
    if (text.length < 3) { err.textContent = 'Please write a few words first.'; $('#tk-text').focus(); return; }
    const done = msg => { ar.text = ''; ar.win = ''; $('#tk')?.reset(); $('#tk-text').value = ''; $('#tk-say').textContent = msg; loadTalk(); };
    if (Talk.db) { try { await Talk.send(t, $('#tk-who').value.trim(), win, text); Talk.save(t, win, text); done('Thank you. Everyone can read it as soon as the owner has approved it.'); } catch { err.textContent = 'It could not be sent. Your text is still here, please try again in a minute.'; } return; }
    const m = Talk.save(t, win, text); window.open(Talk.link(m, vs(t.split('-')[1], t.split('-')[2])), '_blank', 'noopener'); done('Saved here. Now press “Create” on the GitHub page that has just opened, and everyone can read it.');
  });

  /* the map and the worlds */
  const mp = { sel: '', old: false, f: '', seen: '' }, FILTERS = [['', 'All'], ['home', 'Homes of the sons'], ['war', 'Battlefields'], ['heart', 'Close to the Emperor'], ['lost', 'Lost to Chaos']], globe = (id, cls = '') => `<canvas class="globe ${cls}" data-globe="${id}" aria-hidden="true"></canvas>`;
  const family = w => WORLDS.filter(v => v !== w && Chart.root(v) === Chart.root(w));
  const info = () => {
    const el = $('#mp-info'), w = Chart.by(mp.sel); $$('.wm').forEach(b => { b.setAttribute('aria-pressed', !!w && b.dataset.w === Chart.root(w).id); }); if (!el) return; el.classList.toggle('on', !!w); el.classList.toggle('left', !!w && Chart.root(w).x > .5);
    if (!w) { el.innerHTML = ''; return; }
    const near = family(w); el.innerHTML = `${globe(w.id)}<div class="mi"><h2 tabindex="-1">${w.name}</h2><p class="kind">${w.kind}. ${w.where}.</p><p>${w.s}</p><p class="now"><b>Today:</b> ${w.now}.</p>${near.length ? `<p class="near"><b>In the same place:</b> ${map(near, v => `<button type="button" data-goto="${v.id}">${v.name}</button>`)}</p>` : ''}<div class="btns"><a class="btn on" href="#world-${w.id}">More about ${w.name.replace(/^The /, 'the ')}</a><button class="btn" type="button" data-goto="">Close</button></div></div>`; Globe.live($('.globe', el), w);
  };
  const dim = () => $$('.wm').forEach(b => b.classList.toggle('dim', !!mp.f && ![Chart.by(b.dataset.w), ...family(Chart.by(b.dataset.w))].some(w => w.f.includes(mp.f))));
  const visit = id => { const from = mp.sel || 'terra'; mp.sel = id; info(); if (id) { Chart.go(from, id); const w = Chart.by(id); try { history.replaceState(history.state, '', '#map-' + id); mark({ h: '#map-' + id }); } catch {} if (Chart.zoom > 1.2) Chart.setZoom(Chart.zoom, id); if (innerWidth < 900) $('#mp-info').scrollIntoView({ block: 'nearest', behavior: still ? 'auto' : 'smooth' }); } };
  pages.map = id => {
    if (id && Chart.by(id)) mp.sel = id; look('#06050a', '#ffd08a');
    return `<section class="mapsec"><div class="wrap maphead"><div><h1 tabindex="-1">The map of the Imperium</h1><p class="lead">A million worlds, and these are the ones that decided everything. Press a planet to fly there. Pull the map to move it, and switch to his time to see the sky before it broke.</p></div></div>
      <div class="wrap mapbar"><div class="seg" role="group" aria-label="Time"><button type="button" id="mp-old" data-old="1" aria-pressed="${mp.old}">In his time</button><button type="button" id="mp-new" data-old="0" aria-pressed="${!mp.old}">Today</button></div><div class="chipsel scroll" role="group" aria-label="Show">${map(FILTERS, f => `<button type="button" id="mp-f-${f[0]}" data-mf="${f[0]}" aria-pressed="${f[0] === mp.f}">${f[1]}</button>`)}</div><div class="seg zoom" role="group" aria-label="Size"><button type="button" data-zoom="-1" aria-label="Smaller">−</button><button type="button" data-zoom="1" aria-label="Bigger">+</button></div></div>
      <div class="mapgrid"><div id="mp-box" class="mapbox" tabindex="0" role="region" aria-label="Map of the galaxy"></div><aside id="mp-info" aria-live="polite"></aside></div>
      <div class="wrap"><p class="dim mapnote">The places on this map are approximate. The official maps change from book to book, and some of these worlds have never been put on one. You can compare with the <a href="https://www.warhammer-community.com/2017/04/23/new-warhammer-40000-the-galaxy-map/">official map from 2017</a>.</p></div></section>`
      + band('All the worlds', `<p>${WORLDS.length} places. Move over a planet and it starts to turn.</p><div class="planets">${map(WORLDS, w => `<a href="#world-${w.id}" data-spin="${w.id}">${globe(w.id)}<b>${w.name}</b><span>${w.kind}</span></a>`)}</div>`, 1);
  };
  pages.world = w => {
    look('#08070b', w.c); const i = WORLDS.indexOf(w), prev = WORLDS[(i + WORLDS.length - 1) % WORLDS.length], next = WORLDS[(i + 1) % WORLDS.length], near = family(w), evs = events.filter(e => w.e.includes(e.id)), fights = DUELS.filter(d => d.at.toLowerCase().includes(w.name.toLowerCase().split(' and ')[0]) || (w.id === 'isstvan5' && /isstvan v/i.test(d.at)) || (w.id === 'terra' && /palace|saturnine|gate, 014/i.test(d.at)));
    return `<section class="sc hero world">${pic(w.sc)}<canvas class="fx" data-fx="${SCENES[w.sc].fx || 'dust'}" aria-hidden="true"></canvas><div class="wrap"><div><p class="kick">${w.kind}</p><h1 tabindex="-1">${w.name}</h1><p class="lead">${gloss(w.s)}</p><div class="btns"><a class="btn on" href="#map-${w.id}">Show it on the map</a></div></div><div class="ball">${globe(w.id)}<p>Turn it with your finger or the mouse</p></div></div></section>`
      + facts([['What it is', w.kind], ['Where', w.where], ['Today', w.now], ...(near.length ? [['In the same place', map(near, (v, k) => `${k ? ', ' : ''}<a href="#world-${v.id}">${v.name}</a>`)]] : [])])
      + band('What happened here', `<div class="lead wtext">${map(w.t, x => `<p>${gloss(x)}</p>`)}</div>`)
      + (w.p.length || w.more ? band('Who belongs to this place', `<div class="chips">${map(w.p, pLink)}${w.more ? `<a href="#${w.more}" style="--k:${w.c}"><i></i>${who(w.more).name}</a>` : ''}</div>`, 1) : '')
      + (evs.length ? band('In the chronicle', tl(evs.map(e => [e.w, `<a href="#event-${e.id}"><b>${e.t}</b></a><br>${e.s}`]))) : '')
      + (fights.length ? band('Brothers who fought here', fights.map(duel).join(''), 1) : '')
      + `<nav class="pager" aria-label="Other worlds"><a href="#world-${prev.id}"><small>Before</small>${prev.name}</a><a href="#world-${next.id}"><small>Next</small>${next.name}</a></nav>`;
  };
  const ball = new IntersectionObserver(es => { for (const e of es) if (e.isIntersecting) { ball.unobserve(e.target); balls.push(e.target); } if (balls.length && !rolling) { rolling = true; roll(); } }, { rootMargin: '60% 0px' }); let balls = [], rolling = false;
  const roll = () => { const c = balls.shift(); if (c?.isConnected) Globe.draw(c, Chart.by(c.dataset.globe), 1); rolling = balls.length > 0; if (rolling) requestAnimationFrame(roll); };
  const wireMap = () => { const narrow = innerWidth < 760; Chart.mount($('#mp-box'), { old: mp.old, on: visit }); Chart.setZoom(narrow ? 2.6 : 1, mp.sel || 'terra'); dim(); info(); $$('.planets .globe').forEach(c => ball.observe(c)); };
  let spin = null; const turnIt = e => { const a = e.target.closest?.('[data-spin]'); if (a === spin?.a) return; if (spin) { spin.stop(); spin = null; } if (a) spin = { a, stop: Globe.live($('.globe', a), Chart.by(a.dataset.spin), false) }; };
  document.addEventListener('pointerover', turnIt); document.addEventListener('focusin', turnIt);
  document.addEventListener('click', e => {
    const o = e.target.closest('[data-old]'), f = e.target.closest('[data-mf]'), z = e.target.closest('[data-zoom]'), g = e.target.closest('[data-goto]');
    if (o) { mp.old = o.dataset.old === '1'; Chart.setOld(mp.old); $('#mp-old').setAttribute('aria-pressed', mp.old); $('#mp-new').setAttribute('aria-pressed', !mp.old); $('.mapgrid').classList.toggle('old', mp.old); }
    if (f) { mp.f = f.dataset.mf; $$('[data-mf]').forEach(b => b.setAttribute('aria-pressed', b === f)); dim(); } if (z) Chart.setZoom(Chart.zoom * (z.dataset.zoom === '1' ? 1.5 : 1 / 1.5), mp.sel); if (g) { visit(g.dataset.goto); if (!g.dataset.goto) $('.wm[aria-pressed=true]')?.focus(); }
  });

  /* paint a picture shortly before it scrolls into view, one after another, so the page never freezes */
  let line = [], busy = false;
  const brush = c => { Scenes.paint(c, c.dataset.sc, { seed: +c.dataset.seed || 0 }); c.classList.add('in'); };
  const pump = () => { const t = performance.now(); while (line.length && performance.now() - t < 20) { const c = line.shift(); if (c.isConnected && c.clientWidth) brush(c); } busy = line.length > 0; if (busy) requestAnimationFrame(pump); };
  const eye = new IntersectionObserver(es => { for (const e of es) if (e.isIntersecting) { eye.unobserve(e.target); line.push(e.target); } if (line.length && !busy) { busy = true; pump(); } }, { rootMargin: '90% 0px' });
  const paintAll = root => { if (root === view) { eye.disconnect(); line = []; } $$('canvas[data-sc]', root).forEach(c => eye.observe(c)); if (!still) $$('canvas[data-fx]', root).forEach(c => Scenes.drift(c, c.dataset.fx)); };
  let wasW = innerWidth, rt; addEventListener('resize', () => { if (Math.abs(innerWidth - wasW) < 8) return; wasW = innerWidth; clearTimeout(rt); rt = setTimeout(() => $$('canvas.in', view).forEach(c => eye.observe(c)), 220); });

  /* the personality test */
  const typeName = t => t.p ? P(t.p).name : t.name || who(t.id).name;
  const quiz = { a: Array(Test.N).fill(null), i: 0, run: false, seed: 1, most: null };
  const keep = () => { try { localStorage.setItem('emperor-test-2', JSON.stringify({ a: quiz.a, i: quiz.i, seed: quiz.seed })); } catch {} };
  const load = d => { if (d && Array.isArray(d.a) && d.a.length === Test.N) { quiz.a = d.a.map((x, i) => Test.valid(i, x) ? x : null); quiz.i = Math.min(Test.N - 1, Math.max(0, d.i | 0)); quiz.seed = d.seed | 0 || 1; } };
  try { localStorage.removeItem('emperor-test'); load(JSON.parse(localStorage.getItem('emperor-test-2'))); } catch {}
  /* questions inside a part and the answers of each question come in a different order for everybody */
  const mixed = (n, s) => { const a = [...Array(n).keys()]; s = (s * 48271 + 11) % 2147483647 || 7; for (let i = n - 1; i > 0; i--) { s = s * 48271 % 2147483647; const j = s % (i + 1); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  /* the picture questions stand at fixed places in each part, so that they never come right after each other */
  const real = i => { const k = Math.floor(i / Test.SIZE), P = Test.Q.slice(k * Test.SIZE, (k + 1) * Test.SIZE).map((q, j) => Test.pic(q) ? j : -1).filter(j => j >= 0), T = mixed(Test.SIZE - P.length, quiz.seed + k * 31); if (quiz.seed + k & 1) P.reverse(); P.forEach((j, n) => T.splice(2 + n * 8, 0, j)); return k * Test.SIZE + T[i % Test.SIZE]; };
  const ask = quiet => {
    const box = $('#quiz'), i = quiz.i, id = real(i), k = Math.floor(i / Test.SIZE), part = PARTS[k], q = Test.Q[id], two = Test.two(q), O = Test.opts(q), P = Test.pic(q), ord = mixed(O.length, quiz.seed + id * 97), old = quiz.a[id]; look('#0a0708', '#ffd9a0');
    if (box.dataset.k !== String(k)) { box.dataset.k = k; box.innerHTML = `<section class="sc quiz">${pic(part.sc)}<canvas class="fx" data-fx="${SCENES[part.sc].fx}" aria-hidden="true"></canvas><div class="wrap"></div></section>`; paintAll(box); }
    const head = P ? q.p : !two ? q[0] : quiz.most == null ? 'Which of these is most like you?' : 'And which is least like you?', hint = two && quiz.most == null ? '<p class="part">Two steps. First the one that fits best, then the one that fits least.</p>' : '';
    $('.wrap', box).innerHTML = `<div class="prog"><span>${part.t}</span><u><i style="width:${i / Test.N * 100}%"></i></u><span>${i + 1} of ${Test.N}</span></div>${i % Test.SIZE ? '' : `<p class="lead part">${part.p}</p>`}<h1 tabindex="-1">${head}</h1>${hint}<div class="opts${P ? ' pics' : ''}">${map(ord, (o, p) => { const used = two && quiz.most === o; return `<button type="button" data-o="${p}"${used ? ' disabled class="top"' : old != null && (two ? quiz.most != null && (old & 3) === o || quiz.most == null && (old >> 2) === o : old === o) ? ' class="was"' : ''}>${P ? (O[o][2].sc ? pic(O[o][2].sc) : `<svg viewBox="0 0 200 140" preserveAspectRatio="xMidYMid slice" aria-hidden="true" class="h${ord.indexOf(o)}">${ART[O[o][2].i]}</svg>`) + `<span><b>${p + 1}</b>${O[o][0]}</span>` : `<b>${used ? '+' : p + 1}</b>${O[o][0]}`}</button>`; })}</div>${P ? ART.defs : ''}<div class="btns"><button class="btn" type="button" data-quiz="back"${i || quiz.most != null ? '' : ' disabled'}>Back</button><button class="btn" type="button" data-quiz="stop">Stop and continue later</button></div>`;
    if (P) $$('.pics canvas', box).forEach((c, n) => setTimeout(() => c.isConnected && brush(c), 30 + n * 45));
    if (!quiet) { if (P) scrollTo(0, 0); $('h1', box).focus({ preventScroll: true }); }
  };
  let lock = false;
  const pick = p => {
    if (lock) return; const id = real(quiz.i), q = Test.Q[id], o = mixed(Test.opts(q).length, quiz.seed + id * 97)[p], b = $(`[data-o="${p}"]`); if (!b || b.disabled) return; lock = true; b.classList.add('now');
    setTimeout(() => { lock = false; if (!quiz.run) return;
      if (Test.two(q)) { if (quiz.most == null) { quiz.most = o; return ask(); } quiz.a[id] = quiz.most * 4 + o; quiz.most = null; } else quiz.a[id] = o;
      if (quiz.i < Test.N - 1) { quiz.i++; keep(); ask(); } else { keep(); quiz.run = false; quiz.i = 0; last = null; location.hash = 'you-' + Test.score(quiz.a).rank[0].t.id; } }, still ? 0 : 240);
  };
  document.addEventListener('click', e => {
    const o = e.target.closest('[data-o]'), c = e.target.closest('[data-quiz]'), j = e.target.closest('[data-jump]'); if (o) return pick(+o.dataset.o);
    if (j) return $('#ch-' + j.dataset.jump).scrollIntoView({ behavior: still ? 'auto' : 'smooth' });
    if (e.target.id === 'copy') { const t = TYPES.find(x => x.id === location.hash.slice(5)), r = Test.score(quiz.a).rank[0], url = /claude/.test(location.hostname) || !/^http/.test(location.protocol) ? '' : ' ' + location.href; navigator.clipboard?.writeText(`I would be ${typeName(t)} in the history of the Emperor of Mankind (${r.pct}% match). Who would you be?${url}`).then(() => $('#said').textContent = 'Copied. Paste it anywhere.', () => $('#said').textContent = 'Your browser did not allow copying.'); return; }
    if (!c) return; const w = c.dataset.quiz;
    if (w === 'new') { quiz.a = quiz.a.map(() => null); quiz.i = 0; quiz.seed = 1 + Math.floor(Math.random() * 2e6); }
    if (w === 'back') { if (quiz.most == null) quiz.i = Math.max(0, quiz.i - 1); quiz.most = null; keep(); return ask(); }
    quiz.most = null; if (w === 'go' && quiz.a.every(x => x == null)) quiz.seed = 1 + Math.floor(Math.random() * 2e6);
    quiz.run = w !== 'stop'; keep(); last = null; location.hash === '#test' ? route() : location.hash = 'test'; if (!quiz.run) scrollTo(0, 0);
  });
  document.addEventListener('keydown', e => { if ($('.quiz') && !e.ctrlKey && !e.metaKey && !e.altKey && /^[1-6]$/.test(e.key)) pick(e.key - 1); });

  /* going back: every visit remembers how far you had scrolled, what the page was called and which link you pressed */
  let last = null, here = null, seen = {};
  try { history.scrollRestoration = 'manual'; seen = JSON.parse(sessionStorage.getItem('emperor-places')) || {}; } catch {}
  const mark = o => { if (here != null) seen[here] = { ...seen[here], ...o }; };
  const store = () => { try { const k = Object.keys(seen); if (k.length > 80) for (const x of k.sort((a, b) => a - b).slice(0, k.length - 80)) delete seen[x]; sessionStorage.setItem('emperor-places', JSON.stringify(seen)); } catch {} };
  const tag = () => { const st = history.state; if (st && st.k != null) { const known = st.k !== here; here = st.k; return known ? 'back' : 'same'; } const k = Date.now() + Math.random(), d = (seen[here]?.d ?? -1) + 1, from = here; try { history.replaceState({ k }, ''); } catch {} here = k; seen[k] = { d, from }; return 'new'; };
  let lastY = 0; addEventListener('scroll', () => { mark({ y: scrollY }); if (Math.abs(scrollY - lastY) > 24) { $('#back').classList.toggle('away', scrollY > lastY && scrollY > 200); lastY = scrollY; } }, { passive: true }); addEventListener('pagehide', store); document.addEventListener('visibilitychange', store);
  document.addEventListener('click', e => { const a = e.target.closest('a[href^="#"]'); if (!a) return; mark({ link: a.getAttribute('href'), n: $$(`a[href="${a.getAttribute('href')}"]`).indexOf(a), y: scrollY }); if (a.getAttribute('role') === 'button') { e.preventDefault(); swap(a.hash); } });
  /* a switch on the same page (before and after the fall, the two menus of Compare) does not become an extra step back */
  const swap = h => { const me = here, d = seen[here]; history.replaceState({ k: me }, '', h); seen[me] = d; route('swap'); };
  $('#back').addEventListener('click', () => { const h = location.hash, up = seen[here]?.from; history.back(); setTimeout(() => { if (location.hash === h && up != null && seen[up]) location.hash = seen[up].h || '#home'; }, 500); });

  const route = first => {
    const way = first === 'swap' ? 'same' : tag(), place = way === 'back' ? seen[here] : null;
    if (location.hash !== '#test') quiz.run = false;
    const h = location.hash.slice(1), m = h.split('-'); let html, key = h, sec = m[0];
    if (m[0] === 'legion' && L(+m[1])) html = pages.legion(+m[1]), sec = 'legions';
    else if (m[0] === 'primarch' && P(m[1])) html = pages.primarch(+m[1], m[2] === 'after'), sec = 'primarchs', key = 'primarch-' + m[1];
    else if (m[0] === 'compare') { const ok = s => s && P(parseInt(s)) ? s : null; html = pages.compare(ok(m[1]) || '9', ok(m[2]) || '16b'); key = 'compare'; }
    else if (m[0] === 'map') html = pages.map(m[1]), sec = 'map', key = 'map';
    else if (m[0] === 'world' && Chart.by(m[1])) html = pages.world(Chart.by(m[1])), sec = 'map', key = h;
    else if (m[0] === 'arena' || m[0] === 'fight') html = pages.arena(m), sec = 'arena', key = 'arena';
    else if (m[0] === 'event' && events.some(e => 'event-' + e.id === h)) html = pages.chronicle(), sec = 'chronicle', key = 'chronicle';
    else if (m[0] === 'you' && TYPES.find(t => t.id === m[1])) html = pages.you(TYPES.find(t => t.id === m[1])), sec = 'test';
    else if (h === 'test' && quiz.run) html = '<div id="quiz"></div>', key = 'quiz';
    else if (who(h)) html = pages.person(who(h)), sec = 'people';
    else if (['legions', 'primarchs', 'chronicle', 'emperor', 'people', 'theories', 'test'].includes(h)) html = pages[h]();
    else html = pages.home(), key = 'home', sec = 'home';
    const same = key === last && way !== 'back' && first !== true && !(key === 'arena' && way === 'new'), y = scrollY, foc = same && document.activeElement?.id; last = key; view.innerHTML = html;
    $$('#top nav a').forEach(a => { const on = a.hash === '#' + sec; a.classList.toggle('on', on); on ? a.setAttribute('aria-current', 'page') : a.removeAttribute('aria-current'); if (on) a.parentNode.scrollLeft = a.offsetLeft - 60; });
    document.body.classList.toggle('playing', key === 'quiz'); paintAll(view); if (key === 'quiz') ask(first === true); if (key === 'theories') { drawTh(); drawForm(); } if (key === 'arena') loadTalk(); if (key === 'map') wireMap(); if (m[0] === 'world') Globe.live($('.ball .globe'), Chart.by(m[1])); const target = key === 'chronicle' ? chron() : null; if (key === 'compare') for (const id of ['c1', 'c2']) $('#' + id).addEventListener('change', () => swap(`#compare-${$('#c1').value}-${$('#c2').value}`));
    if (target && way !== 'back') { target.scrollIntoView({ block: 'center' }); $('summary', target).focus({ preventScroll: true }); }
    else if (same) { scrollTo(0, y); if (foc) document.getElementById(foc)?.focus({ preventScroll: true }); }
    else if (place) { scrollTo(0, place.y || 0); if (first !== true && place.link) $$(`a[href="${place.link}"]`)[Math.max(0, place.n || 0)]?.focus({ preventScroll: true }); }
    else if (m[0] === 'fight') { $('#ar').scrollIntoView({ block: 'start' }); if (first !== true) $('#ar-go').focus({ preventScroll: true }); }
    else { scrollTo(0, 0); if (first !== true) $('h1', view)?.focus({ preventScroll: true }); }
    const name = key === 'quiz' ? 'the test' : key === 'home' ? 'the history of the Emperor' : $('h1', view)?.textContent || ''; mark({ t: name, h: location.hash || '#home', y: scrollY });
    const up = seen[seen[here]?.from], bk = $('#back'); bk.hidden = !up || key === 'quiz'; bk.classList.remove('away'); if (up) $('span', bk).textContent = up.t || 'Back';
  };
  const saved = { q: '', l: '', act: 'dawn', all: false, open: [] };
  const known = h => /^(legions|primarchs|custodes|legion-\d+|primarch-\d+)$/.test(h) || (typeof WORLDS !== 'undefined' && WORLDS.some(w => 'world-' + w.id === h));
  const chron = () => {
    const q = $('#q'), f = $('#fl'), big = $('#big'), list = $('#evs');
    const row = e => { const parts = e.s.match(/^(.+?[.!?])(\s+[\s\S]+)?$/) || [0, e.s, ''], y = plainYear(e.w), u = new Set(), open = saved.open.includes(e.id); return `<details class="evt${e.big ? ' big' : ''}" id="ev-${e.id}"${open ? ' open' : ''}><summary><span class="w">${e.w}${y ? `<small>${y}</small>` : ''}</span><span class="tt"><b>${e.t}</b><span class="te">${parts[1]}</span></span></summary><div class="more"><p class="s">${gloss(e.s, u)}</p>${e.d ? `<p class="d"><b>Sources disagree.</b> ${e.d}</p>` : ''}${e.b ? `<p class="d"><b>Read it in</b> ${e.b}</p>` : ''}${chips(e.l)}</div></details>`; };
    const draw = () => {
      const w = q.value.toLowerCase().split(/\s+/).filter(Boolean), n = f.value, wide = w.length || n; saved.q = q.value; saved.l = n;
      const hit = e => (!n || e.l === 'all' || e.l.includes(+n)) && w.every(x => (e.t + ' ' + e.s + ' ' + e.w + ' ' + (e.b || '') + ' ' + (e.l === 'all' ? '' : e.l.map(k => (P(k)?.name || '') + ' ' + L(k).name).join(' '))).toLowerCase().includes(x));
      const show = events.filter(e => (wide || e.act === saved.act) && (wide || saved.all || e.big) && hit(e)), act = ACTS.find(a => a.id === saved.act), k = ACTS.indexOf(act), rest = events.filter(e => e.act === saved.act).length;
      big.textContent = saved.all ? 'Only the big moments' : `Show all ${rest} events`; big.hidden = !!wide; $$('.tabs [data-act]').forEach(b => { const on = !wide && b.dataset.act === saved.act; b.setAttribute('aria-pressed', on); if (on) b.parentNode.scrollLeft = b.offsetLeft - b.parentNode.offsetLeft - 16; });
      list.innerHTML = map(ACTS.filter(a => show.some(e => e.act === a.id)), a => `<h2 class="ah">${a.t}</h2>${wide ? '' : `<p class="lead" style="max-width:40em;margin:10px 0 22px">${PLAIN[a.id][1]}</p>`}${map(show.filter(e => e.act === a.id), row)}`) + (wide ? '' : `<div class="btns">${!saved.all && rest > show.length ? `<button class="btn" type="button" data-all="1">Show ${rest - show.length} smaller events too</button>` : ''}${ACTS[k + 1] ? `<button class="btn on" type="button" data-act="${ACTS[k + 1].id}">Next: ${ACTS[k + 1].t}</button>` : '<a class="btn on" href="#test">You know the story. Who would you be?</a>'}</div>`);
      $('#cnt').textContent = wide ? (show.length ? `${show.length} ${show.length === 1 ? 'event' : 'events'} found in all chapters.` : 'Nothing found. Try another word.') : `Press an event to open it. ${saved.all ? `All ${rest} events of this chapter.` : `The ${show.length} biggest moments of this chapter.`}`;
    };
    q.value = saved.q; f.value = saved.l; draw(); q.addEventListener('input', draw); f.addEventListener('change', draw);
    const go = (id, jump) => { saved.act = id; q.value = f.value = ''; draw(); if (jump) $('#events').scrollIntoView({ behavior: still ? 'auto' : 'smooth' }); };
    view.onclick = e => { const a = e.target.closest('[data-act]'); if (a && $('#evs')) return go(a.dataset.act, true); if (e.target.closest('#big,[data-all]') && $('#evs')) { saved.all = !saved.all; draw(); } };
    list.addEventListener('toggle', e => { const id = e.target.id?.slice(3); if (id) saved.open = e.target.open ? [...new Set([...saved.open, id])] : saved.open.filter(x => x !== id); }, true);
    const want = location.hash.match(/^#event-(.+)/); if (want) { const e = events.find(x => x.id === want[1]); if (e) { saved.act = e.act; if (!e.big) saved.all = true; saved.open = [...new Set([...saved.open, e.id])]; q.value = f.value = ''; draw(); return $('#ev-' + e.id); } }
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

  /* press a hard word to see what it means */
  const tip = $('#tip'), hideTip = () => { tip.hidden = true; $('.g[aria-expanded]')?.removeAttribute('aria-expanded'); };
  document.addEventListener('click', e => {
    const g = e.target.closest('.g'); if (!g) { if (!e.target.closest('#tip')) hideTip(); return; } e.preventDefault(); if (g.getAttribute('aria-expanded')) return hideTip(); hideTip();
    const w = WORDS.find(x => x.id === g.dataset.g), b = g.getBoundingClientRect(); tip.innerHTML = `<b>${w.w}</b><p>${w.d}</p>${w.h && known(w.h) ? `<a href="#${w.h}">Read more</a>` : ''}`; tip.hidden = false; g.setAttribute('aria-expanded', 'true');
    const W = tip.offsetWidth, H = tip.offsetHeight; tip.style.left = Math.max(12, Math.min(innerWidth - W - 12, b.left + b.width / 2 - W / 2)) + 'px'; tip.style.top = (b.top > H + 80 ? b.top - H - 10 : b.bottom + 10) + 'px';
  });
  addEventListener('scroll', () => { if (!tip.hidden) hideTip(); }, { passive: true });

  /* search the whole site */
  const flat = x => String(x || '').normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[’`]/g, "'").toLowerCase(), bare = x => String(x || '').replace(/<[^>]+>/g, '');
  let index;
  const build = () => {
    const I = [], put = (k, t, x, h, w = 0) => I.push({ k, t: bare(t), x: bare(x), h, w, T: flat(bare(t)), X: flat(bare(x)) });
    put('Page', 'The Emperor', 'names powers plan mistakes right wrong throne ' + EMPEROR.names.map(n => n[0]).join(' '), 'emperor', 4); put('Page', 'Personality test', 'quiz who would you be questions', 'test', 1); put('Page', 'Compare two Primarchs', 'ratings strongest', 'compare', 1); put('Page', 'The chronicle', 'timeline history events order dates', 'chronicle', 1); put('Page', 'Fan theories', 'guess canon', 'theories', 1); put('Page', 'The arena', 'fight duel battle war who would win versus brother against brother comments', 'arena', 3); for (const d of DUELS) put('Fight', vs(d.a, d.b), `${d.at}. ${d.t} ${d.bk}`, `fight-${d.fa}-${d.fb}`, 1);
    if (typeof WORLDS !== 'undefined') { put('Page', 'Map of the Imperium', 'galaxy planets worlds stars', 'map', 2); for (const w of WORLDS) put('World', w.name, [w.s, ...w.t, w.kind].join(' '), 'world-' + w.id, 3); }
    for (const p of PRIMARCHS) put('Primarch', p.name, [p.ep + '.', p.look, ...p.b, p.odd, p.arms.join(', ') + '.', p.after?.t].join(' '), 'primarch-' + p.n, 5);
    for (const l of LEGIONS) put('Legion', l.side === 'erased' ? `Legion ${l.r}, erased` : `${l.name} (Legion ${l.r})`, [l.who, l.who2, l.old, l.cry, l.sig, l.home, l.heresy, l.after, ...(l.ch || [])].filter(Boolean).join(' '), 'legion-' + l.n, 4);
    for (const l of LEGIONS) { for (const f of l.fleet || []) put('Ship', f[0], `${f[1]} of the ${l.name}. ${f[2]}`, 'legion-' + l.n, 2); for (const c of l.ppl || []) if (!PEOPLE.some(p => flat(c[0]).includes(flat(p.name.split(' ').pop())))) put('Person', c[0], `${c[1]}, ${l.name}. ${c[2]}`, 'legion-' + l.n, 2); for (const c of l.ch || []) put('Chapter', c, `Came from the ${l.name}`, 'legion-' + l.n, 1); }
    for (const p of PEOPLE) put('Person', p.name, [p.t, p.one, ...p.p, ...p.did.map(d => d[1]), p.odd].join(' '), p.id, 4);
    for (const e of events) put('Event', e.t, `${e.w}. ${e.s}`, 'event-' + e.id, e.big ? 2 : 1);
    for (const w of WORDS) put('Word', w.w, w.d, w.h && known(w.h) ? w.h : 'chronicle', 1);
    for (const t of allTheories()) put('Theory', t.t, `${t.c} ${t.f} ${t.a}`, 'theories', 1);
    for (const n of EMPEROR.names) put('Name', n[0], n[1], 'emperor', 1);
    return I;
  };
  const find = $('#find'), fq = $('#fq'), fr = $('#fr'); let cur = 0;
  const cut = (it, ws) => { const p = Math.max(0, Math.min(...ws.map(w => { const i = it.X.indexOf(w); return i < 0 ? 1e9 : i; }))), a = p > 1e8 || p < 50 ? 0 : it.x.lastIndexOf(' ', p - 30) + 1, t = it.x.slice(a, a + 130); let o = esc((a ? '… ' : '') + t + (it.x.length > a + 130 ? ' …' : '')); return o; };
  const hot = (html, ws) => { for (const w of ws.filter(w => w.length > 1)) html = html.replace(new RegExp('(' + w.replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + ')(?![^<]*>)', 'i'), '<mark>$1</mark>'); return html; };
  const seek = () => {
    index ||= build(); const ws = flat(fq.value).split(/\s+/).filter(Boolean); cur = 0;
    if (!ws.length) { fr.innerHTML = `<p class="dim">For example:</p><div class="tags">${map(['Horus', 'Golden Throne', 'Vengeful Spirit', 'Malcador', 'Isstvan', 'daemon', 'Molech', 'Lion'], x => `<button type="button" data-try="${x}">${x}</button>`)}</div>`; return; }
    const rank = it => { let s = 0; for (const w of ws) { if (it.T === w) s += 60; else if (it.T.startsWith(w)) s += 40; else if (new RegExp('(^|[^a-z])' + w.replace(/[^a-z0-9]/g, '.')).test(it.T)) s += 30; else if (it.T.includes(w)) s += 18; else if (it.X.includes(w)) s += 6; else return 0; } return s + it.w; };
    const got = index.map(it => [rank(it), it]).filter(x => x[0]).sort((a, b) => b[0] - a[0]), top = got.slice(0, 40);
    fr.innerHTML = top.length ? `<p class="dim" role="status">${got.length} ${got.length === 1 ? 'result' : 'results'}${got.length > 40 ? ', the best 40 first' : ''}</p>` + map(top, ([, it], i) => `<a class="hit${i ? '' : ' on'}" href="#${it.h}"><small>${it.k}</small><span><b>${hot(esc(it.t), ws)}</b><span>${hot(cut(it, ws), ws)}</span></span></a>`) : `<p role="status">Nothing found for “${esc(fq.value.trim())}”. Try a shorter word or another spelling.</p>`;
  };
  const openFind = () => { index = null; if (!find.open) find.showModal(); fq.select(); seek(); };
  $('#open-find').addEventListener('click', openFind); $('#fx').addEventListener('click', () => find.close()); fq.addEventListener('input', seek);
  find.addEventListener('click', e => { const t = e.target.closest('[data-try]'); if (t) { fq.value = t.dataset.try; fq.focus(); return seek(); } if (e.target === find || e.target.closest('.hit')) find.close(); });
  find.addEventListener('submit', e => { e.preventDefault(); $('.hit.on', fr)?.click(); });
  find.addEventListener('keydown', e => { if (!/^Arrow(Up|Down)$/.test(e.key)) return; const h = $$('.hit', fr); if (!h.length) return; e.preventDefault(); h[cur]?.classList.remove('on'); cur = (cur + (e.key === 'ArrowDown' ? 1 : -1) + h.length) % h.length; h[cur].classList.add('on'); h[cur].scrollIntoView({ block: 'nearest' }); });
  document.addEventListener('keydown', e => { const typing = /^(INPUT|TEXTAREA|SELECT)$/.test(e.target.tagName); if ((e.key === '/' && !typing) || (e.key.toLowerCase() === 'k' && (e.ctrlKey || e.metaKey))) { e.preventDefault(); openFind(); } if (e.key === 'Escape' && !tip.hidden) hideTip(); });

  addEventListener('hashchange', () => { hideTip(); route(); });
  const start = s => { if (s) { for (const k of Object.keys(saved)) if (s[k] != null) saved[k] = s[k]; load(s.t); quiz.run = !!s.run; TH.draft = s.draft || null; } route(true); };
  window.claude?.hot?.snapshot(() => ({ ...saved, t: { a: quiz.a, i: quiz.i, seed: quiz.seed }, run: quiz.run, draft: TH.draft }));
  window.claude?.hot?.ready ? window.claude.hot.ready(start) : start(window.claude?.hot?.data);
}
