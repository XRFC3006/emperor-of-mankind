/* What connects two worlds: people who were on both, wars, occasions, and the brothers who grew up there. Everything comes from data/ties.js and the data of the site. */
const Ties = (() => {
  const by = id => WORLDS.find(w => w.id === id), P = n => PRIMARCHS.find(p => p.n === n), L = n => LEGIONS[n - 1], cache = {}, plain = w => w.name.replace(/^The /, 'the ');
  const NAME = { terra: /\bTerra\b|\bthe Palace\b/, eye: /Eye of Terror|\bthe Eye\b/, ullanor: /Ullanor|Armageddon/, signus: /Signus/, isstvan3: /Isstvan III/, isstvan5: /Isstvan V\b/, plague: /Plague Planet/, sorcerers: /Planet of the Sorcerers/, rift: /Great Rift|Cicatrix/, maelstrom: /Maelstrom/, hadex: /Hadex/, tau: /T[’']au/, ophelia: /Ophelia/ }, rx = w => NAME[w.id] || new RegExp('\\b' + w.name.replace(/^The /, '') + '\\b');
  const home = w => w.f.includes('home') ? w.p[0] : 0, man = k => { if (/^\d+$/.test(k)) { const p = P(+k); return { name: SHORT[+k] || p.name, href: `#primarch-${k}`, ac: L(+k).ac, top: 1 }; } if (k === 'emperor') return { name: 'The Emperor', href: '#emperor', ac: '#ffcf7a', top: 1 }; const p = PEOPLE.find(x => x.id === k); return p && { name: p.name, href: '#' + k, ac: p.ac, top: 0 }; };
  let events = []; const feed = e => { events = e; };
  const pair = (x, y) => {
    const [i, j] = [x, y].sort(), k = i + '+' + j; if (cache[k]) return cache[k]; const a = by(i), b = by(j), ra = ROLE[i] || {}, rb = ROLE[j] || {}, na = home(a), nb = home(b), T = TIE.find(t => (t[0] === i && t[1] === j) || (t[0] === j && t[1] === i));
    const people = Object.keys(ra).filter(q => rb[q]).map(q => ({ k: q, ...man(q), a: ra[q], b: rb[q] })).filter(p => p.name).sort((p, q) => q.top - p.top);
    const hit = (w, e) => w.e.includes(e.id) || rx(w).test(e.t + ' ' + e.s), moments = events.filter(e => e.id && hit(a, e) && hit(b, e)).sort((p, q) => (q.big ? 1 : 0) - (p.big ? 1 : 0)).slice(0, 4).sort((p, q) => p.y - q.y);
    /* the sons of one world in a battle on the other */
    const wars = []; for (const [h, w, n] of [[a, b, na], [b, a, nb]]) if (n) for (const f of WAR) if (f.wd === w.id && (f.l.includes(n) || f.tr.includes(n))) wars.push({ href: '#battle-' + f.id, t: f.t, s: `The ${L(n).name}, the sons of ${plain(h)}, fought here${f.l.includes(n) && f.tr.includes(n) ? ' on both sides' : f.l.includes(n) ? ' for the Emperor' : ' for Horus'}.` });
    let kin = null; if (na && nb && na !== nb) { const q = P(na).bonds.find(z => z[0] === nb) || P(nb).bonds.find(z => z[0] === na), both = WAR.filter(f => [...f.l, ...f.tr].includes(na) && [...f.l, ...f.tr].includes(nb)), against = both.filter(f => f.l.includes(na) !== f.l.includes(nb)), duel = DUELS.filter(d => (d.a === na && d.b === nb) || (d.a === nb && d.b === na)); kin = { a: SHORT[na], b: SHORT[nb], t: q && q[1], s: q && q[2], against, side: both.filter(f => !against.includes(f)), duel: duel[0] }; }
    const same = (a.in || a.id) === (b.in || b.id), n = (T ? 4 : 0) + people.reduce((s, p) => s + (p.top ? 2 : 1.2), 0) + wars.length * 2 + moments.length * 1.5 + (kin?.t ? 2 : 0) + (kin?.duel ? 1.5 : 0) + (kin ? Math.min(2, kin.against.length * .5) : 0) + (same ? 1 : 0), war = (T?.[2] === 'w' ? 3 : 0) + wars.length * 2 + (kin?.against.length || 0) * .5 + (kin?.duel ? 1.5 : 0), folk = people.length * 1.6, occ = (T?.[2] === 'o' ? 3 : 0) + moments.length * 1.2;
    return cache[k] = { a, b, tie: T ? T[3] : '', people, wars, moments, kin, same, n, main: !n ? '' : war >= folk && war >= occ ? 'war' : folk >= occ ? 'folk' : 'occ', count: (T ? 1 : 0) + people.length + wars.length + moments.length + (kin && (kin.t || kin.duel || kin.against.length) ? 1 : 0) };
  };
  /* the strongest connections of one world */
  const best = (id, m = 6) => WORLDS.filter(w => w.id !== id).map(w => ({ w, n: pair(id, w.id).n })).filter(x => x.n >= 2).sort((p, q) => q.n - p.n).slice(0, m).map(x => x.w);
  /* no direct connection? then the shortest way over other worlds */
  const way = (x, y) => { const from = { [x]: null }, Q = [x]; while (Q.length) { const c = Q.shift(); if (c === y) break; for (const w of WORLDS.map(w => [w.id, pair(c, w.id).n]).filter(q => q[1] >= 2 && !(q[0] in from)).sort((p, q) => q[1] - p[1])) { from[w[0]] = c; Q.push(w[0]); } } if (!(y in from)) return null; const R = [y]; while (from[R[0]]) R.unshift(from[R[0]]); return R; };
  /* one short reason for a step on that way */
  const why = (x, y) => { const p = pair(x, y); return p.tie || (p.people[0] ? `${p.people[0].name} was on both worlds.` : p.wars[0] ? p.wars[0].s : p.moments[0] ? p.moments[0].t + '.' : p.kin?.t ? `${p.kin.a} and ${p.kin.b}: ${p.kin.t.toLowerCase()}.` : ''); };
  const all = ids => { const R = ids.map(i => ROLE[i] || {}); return Object.keys(R[0] || {}).filter(k => R.every(r => r[k])).map(k => ({ k, ...man(k), s: R.map(r => r[k]) })).filter(p => p.name); };
  return { pair, best, way, why, all, feed, by, plain, rx };
})();
