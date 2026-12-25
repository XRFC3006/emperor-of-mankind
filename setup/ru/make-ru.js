/* Builds the Russian edition: node setup/ru/make-ru.js
   It reads js/ and data/, puts the texts of dictionary.json into them and writes ru/js and ru/data. Run it again after every change of a text.
   dictionary.json: "English text": "Русский текст". Empty = stays English. In js/ the parts of a text between HTML tags are divided by |
   {0}, {1} are places where the program puts in something. {0:голос/голоса/голосов} is the right form of a word for the number {0}
   Needs once: npm install acorn */
const fs = require('fs'), path = require('path'), vm = require('vm'), { items, build, keyOf } = require('./lib.js'), ROOT = path.join(__dirname, '../../'), D = JSON.parse(fs.readFileSync(__dirname + '/dictionary.json', 'utf8')), PATCH = require('./patches.js');
const html = fs.readFileSync(ROOT + 'index.html', 'utf8'), order = [...html.match(/const FILES = '([^']+)'/)[1].split(' ')].map(f => f.replace('*', '') + '.js'), miss = {}, warn = [];
const read = f => fs.readFileSync(ROOT + f, 'utf8'), put = (f, t) => { fs.mkdirSync(path.dirname(ROOT + f), { recursive: true }); fs.writeFileSync(ROOT + f, t); };
const pack = k => k.replace(/[\uE000-\uF000]/g, c => `{${c.charCodeAt(0) - 0xE000}}`);
const make = f => {
  let src = read(f); const isD = f.startsWith('data/'), dict = isD ? D.data : D[f] || {}, here = isD ? D[f] || {} : {}, at = {};
  for (const [a, b] of PATCH[f] || []) { const n = typeof a === 'string' ? src.split(a).length - 1 : (src.match(new RegExp(a.source, a.flags.replace('g', '') + 'g')) || []).length; if (!n) warn.push(`${f}: a patch finds nothing: ${String(a).slice(0, 90)}`); src = typeof a === 'string' ? src.split(a).join(b) : src.replace(a, b); }
  const tr = x => { const k = pack(keyOf(x)); let t = here[k]; if (t != null) { at[k] = (at[k] || 0) + 1; if (Array.isArray(t)) t = t[at[k] - 1]; } t ??= dict[k]; if (t == null || t === '') { if (t == null && !x.low) (miss[f] ||= []).push(k); return null; } const P = isD || x.S.length === 1 ? [t] : t.split('|'); if (P.length !== x.S.length) { warn.push(`${f}: ${x.S.length} parts are needed, ${P.length} are there: ${k.slice(0, 80)}`); return null; } return P; };
  return build(f, src, tr);
};
const out = Object.fromEntries(order.map(f => [f, make(f)]));
/* the names in both languages, found by walking through both editions side by side */
const world = src => { const c = vm.createContext({ console, SCENES: {}, Math, Date, document: {}, window: {}, matchMedia: () => ({}) }); for (const f of order.filter(f => f.startsWith('data/'))) vm.runInContext(src(f), c, { filename: f }); return vm.runInContext('({STORY,PRIMARCHS,LEGIONS,PEOPLE,PEOPLE_MORE,ONE_PERSON,WORLDS,WAR,WORDS,THEORIES,LIBRARY,NOVELS,SERIES,GAMES,VIDEOS,STARTERS,EMPEROR,SHORT,MEN,DEBATES,BOOKED})', c); };
const E = world(read), R = world(f => out[f]), N = { all: {}, legion: {}, book: {}, work: {}, entry: {}, event: {}, theory: {}, video: {}, battle: {}, world: {}, short: {} };
const pair = (kind, e, r) => { if (typeof e !== 'string' || e === r) return; if (kind && N[kind][r] && N[kind][r] !== e) warn.push(`${kind}: two English names for «${r}»: ${N[kind][r]}, ${e}`); if (kind) N[kind][r] = e; N.all[r] ??= e; };
const each = (a, b, f) => a.forEach((x, i) => f(x, b[i]));
each(E.PRIMARCHS, R.PRIMARCHS, (e, r) => pair('', e.name, r.name)); for (const k in E.SHORT) pair('short', E.SHORT[k], R.SHORT[k]);
each(E.LEGIONS, R.LEGIONS, (e, r) => { pair('legion', e.name, r.name); each(e.fleet || [], r.fleet || [], (a, b) => pair('', a[0], b[0])); each(e.ch || [], r.ch || [], (a, b) => pair('', a, b)); each(e.ppl || [], r.ppl || [], (a, b) => pair('', a[0], b[0])); });
each(E.PEOPLE, R.PEOPLE, (e, r) => pair('', e.name, r.name)); each(E.WORLDS, R.WORLDS, (e, r) => pair('world', e.name, r.name)); each(E.WAR, R.WAR, (e, r) => pair('battle', e.t, r.t));
for (const a in E.STORY) each(E.STORY[a], R.STORY[a], (e, r) => pair('event', e.t, r.t)); each(E.THEORIES, R.THEORIES, (e, r) => pair('theory', e.t, r.t));
each(E.LIBRARY, R.LIBRARY, (c, d) => each(c.e, d.e, (e, r) => pair('entry', e[1], r[1]))); each(E.NOVELS, R.NOVELS, (e, r) => pair('book', e[1], r[1]));
for (const k of ['SERIES', 'GAMES']) each(E[k], R[k], (g, h) => each(g[1], h[1], (e, r) => { pair('work', e[0], r[0]); if (k === 'SERIES') each(e[3], r[3], (a, b) => pair('', a, b)); })); each(E.VIDEOS, R.VIDEOS, (g, h) => each(g[1], h[1], (e, r) => { pair('video', e[0], r[0]); if (!N.work[r[0]] && e[0] !== r[0]) N.work[r[0]] = e[0]; else if (N.work[r[0]] && N.work[r[0]] !== e[0]) warn.push('video and work: ' + r[0]); }));
each(E.WORDS, R.WORDS, (e, r) => pair('', e.w, r.w)); each(E.PEOPLE_MORE, R.PEOPLE_MORE, (e, r) => pair('', e[0], r[0])); each(E.EMPEROR.names, R.EMPEROR.names, (e, r) => pair('', e[0], r[0])); each(E.DEBATES, R.DEBATES, (e, r) => each(e.o, r.o, (a, b) => pair('', a[0], b[0])));
for (const [r, e] of [['Никто', 'Nobody'], ['Я в это верю', 'I believe it'], ['Я в это не верю', 'I do not believe it']]) N.all[r] = e;
/* what is the same in the general list does not need its own list */
for (const k in N) if (k !== 'all') for (const r in N[k]) if (N.all[r] === N[k][r]) delete N[k][r]; for (const k in N) if (!Object.keys(N[k]).length) delete N[k];
const WX = require('./worlds.js'), ids = E.WORLDS.map(w => w.id); for (const id of ids) if (!WX[id]) warn.push('worlds.js: no pattern for ' + id);
out['js/ties.js'] = out['js/ties.js'].replace('/*WORLDS*/', ids.map(id => `'${id}': ${WX[id]}`).join(', '));
const P = D['index.html']; out['js/lang.js'] = read('setup/ru/lang.js').replace('{/*N*/}', () => JSON.stringify(N)).replace('{/*PAGE*/}', () => JSON.stringify(P));
fs.rmSync(ROOT + 'ru/js', { recursive: true, force: true }); fs.rmSync(ROOT + 'ru/data', { recursive: true, force: true }); const same = []; let size = 0;
for (const f in out) { try { new vm.Script(out[f], { filename: f }); } catch (e) { warn.push(f + ' does not run: ' + e.message); } if (f !== 'js/lang.js' && out[f] === read(f)) { same.push(f); continue; } size += out[f].length; put('ru/' + f, out[f]); }
const want = order.filter(f => out[f] !== read(f)).map(f => f.replace(/\.js$/, '')), have = html.match(/const FILES = '([^']+)'/)[1].split(' ').filter(f => f.endsWith('*')).map(f => f.slice(0, -1)); if (want.join() !== have.join()) warn.push('index.html: these files need a star: ' + want.join(' '));
for (const x of html.replace(/<head>[\s\S]*?<body[^>]*>/, '').replace(/<script[\s\S]*?<\/script>/g, '').match(/>[^<>]+</g) || []) { const t = x.slice(1, -1).replace(/&[a-z]+;/g, ' ').replace(/\s+/g, ' ').trim(); if (/[A-Za-z]{2}/.test(t) && P[t] == null) warn.push('index.html without Russian: ' + t); }
for (const f in miss) console.log(`${f}: ${miss[f].length} without Russian\n  ` + miss[f].slice(0, 12).map(x => x.slice(0, 140).replace(/\n/g, '⏎')).join('\n  '));
console.log(warn.length ? warn.join('\n') : 'No warnings'); console.log(`${Object.keys(out).length - same.length} files, ${(size / 1e6).toFixed(2)} million letters. The same in both languages: ${same.join(' ')}`);
