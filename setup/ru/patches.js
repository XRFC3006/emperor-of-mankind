/* Places in the program where the English language is built in, and how they look in Russian.
   [file, what stands there, what comes instead]. A text or a pattern. If something is not found any more, make-ru.js says so. */
const FORMS = { vote: ['голос', 'голоса', 'голосов'], answer: ['ответ', 'ответа', 'ответов'], comment: ['комментарий', 'комментария', 'комментариев'], connection: ['связь', 'связи', 'связей'], visit: ['посещение', 'посещения', 'посещений'], minute: ['минуту', 'минуты', 'минут'], result: ['результат', 'результата', 'результатов'] };
const forms = w => FORMS[w].map(x => `'${x}'`).join(', ');
const COUNT = [/([\w.]+) === 1 \? '(vote|answer|comment|connection|visit|minute|result)' : '\2s'/g, (m, n, w) => `plural(${n}, ${forms(w)})`], LOCALE = [/'en-(US|GB)'/g, "'ru-RU'"], AND = [/\.split\(' and '\)/g, ".split(' и ')"];
module.exports = {
  'data/emperor.js': [["'50,000'", "'50\u00a0000'"], ["'10,000'", "'10\u00a0000'"], ["'1,000'", "'1000'"]],
  'js/app.js': [
    LOCALE, COUNT, ['“${l.cry}”', '«${l.cry}»'], ["Math.round(d.t) + ' s'", "Math.round(d.t) + ' с'"],
    ["events.forEach(e => e.id = slugify(e.t))", "events.forEach(e => e.id = slugify(enOf(e.t, 'event')))"],
    ["'video-' + slugify(v[0])", "'video-' + slugify(enOf(v[0], 'video'))"],
    ["const id = slug(t.t); return TH.edits", "const id = slug(enOf(t.t, 'theory')); return TH.edits"],
    ["wordRx = new RegExp('(^|[^\\\\w>])(' + forms.map(f => f[0]).join('|') + ')(?![\\\\w])', 'g')", "GL = WORDS.map(w => [new RegExp('^(?:' + WORD_RU[w.id] + ')$'), w]), wordRx = new RegExp('(^|[^а-яёА-ЯЁa-zA-Z>«-])(' + Object.values(WORD_RU).join('|') + ')(?![а-яёА-ЯЁ-])', 'g')"],
    ["const w = forms.find(f => f[0] === m)[1]; if (used", "const w = GL.find(f => f[0].test(m))[1]; if (used"],
    [/const plainYear = w => \{[\s\S]*?\n/, "const plainYear = w => { const deep = w.match(/\\d{3}\\.(\\d{3})\\.M(\\d\\d)/), m = deep ? [0, '', deep[1], '', deep[2]] : w.match(/(Около |Начало |Середина |Конец |примерно |около )?(\\d{3})(?:(?: ?[–-] ?| или | до )(\\d{3}))?\\.M(\\d\\d)/); if (!m) return ''; const f = n => ((+m[4] - 1) * 1000 + +n).toLocaleString('ru-RU'); return `${m[1] ? 'примерно ' : ''}${f(m[2])}${m[3] && m[3] !== m[2] ? `–${f(m[3])}` : ''} год`; };\n"],
    ["deeper(p.name.split(' and ')[0]", "deeper(enOf(p.name).split(' and ' )[0]"],
    ["deeper(l.name,", "deeper(enOf(l.name, 'legion'),"], ["deeper(w.name.split(' and ').pop()", "deeper(enOf(w.name, 'world').split(' and ' ).pop()"],
    AND, [/\.join\(' and '\)/g, ".join(' и ')"],
    [/\/\^\.\*grew up on \/, ''/g, "/^.*вырос(?:ла|ли)? на /, ''"],
    ["fights = DUELS.filter(d => d.at.toLowerCase().includes(w.name.toLowerCase().split(' и ')[0]) || (w.id === 'isstvan5' && /isstvan v/i.test(d.at)) || (w.id === 'terra' && /palace|saturnine|gate, 014/i.test(d.at)))", "fights = DUELS.filter(d => rx.test(d.at) || (w.id === 'terra' && /[Дд]вор(?:ец|ц)|Сатурн|врат[а-я]*, 014/.test(d.at)))"],
    [/([\w.[\]]+)\.fell === 1 \? 'once' : \1\.fell \+ ' times'/g, "$1.fell + plural($1.fell, ' раз', ' раза', ' раз')"],
    ["'wars' : 'duels'", "'войн' : 'дуэлей'"], [/' wins'/g, "' побеждает'"], [/' won'/g, "' победил'"], ["'much' : 'a little'", "'заметно' : 'немного'"],
    [/k === 1 \? 'one question' : k \+ ' questions'/g, "String(k)"], ["(k === 1 ? 'it' : 'them') + ' now?'", "''"], ["${k === 1 ? 'it' : 'them'} now", "${k} now"],
    /* the search: Russian letters, all cases, and the English names too */
    [/const I = \[\], put = [\s\S]*?\n/, "const I = [], put = (k, t, x, h, w = 0) => I.push({ k, t: bare(t), x: bare(x), h, w, T: flat(bare(t)), X: flat(bare(x)), E: flat(enOf(bare(t))) });\n"],
    ["const SAME = {", "const SAME = { эльдар: 'аэльдари', эльдары: 'аэльдари', 'темные эльдары': 'друкари', гвардия: 'астра милитарум', 'имперская гвардия': 'астра милитарум', кустодес: 'кустодии', истваан: 'исстван', истван: 'исстван', гиллиман: 'жиллиман', жилиман: 'жиллиман', гилиман: 'жиллиман', робаут: 'жиллиман', курц: 'керз', курзе: 'керз', керц: 'керз', 'ночнои призрак': 'керз', тау: \"т'ау\", гор: 'хорус', луперкаль: 'хорус', воитель: 'хорус', разоритель: 'абаддон', ангел: 'сангвинии', ниды: 'тираниды', нидов: 'тираниды', скваты: 'вотанн', роботы: 'некроны', сороритас: 'сестры битвы', астартес: 'космодесант', лион: 'лев', леман: 'русс', джагатаи: 'хан', корвус: 'коракс', перт: 'пертурабо', мортарион: 'мортарион', книга: 'библиотека книг', сшк: 'сшк', вархаммер: 'warhammer', "],
    ["words ||= [...new Set(index.flatMap(i => i.T.split(/[^a-z0-9]+/)).filter(w => w.length > 3))]", "words ||= [...new Set(index.flatMap(i => (i.T + ' ' + i.E).split(/[^a-z0-9а-я]+/)).filter(w => w.length > 3))]"],
    ["if (w.length < 4 || index.some(i => i.X.includes(w))) return w;", "const s = stem(w); if (w.length < 4 || index.some(i => i.X.includes(s) || i.E.includes(w))) return s;"],
    ["return b || w; });", "return b || w; }); else ws = ws.map(stem);"],
    ["const seek = () => {", "const stem = w => { const s = w.replace(/(?:ыми|ими|ого|его|ому|ему|ами|ями|ыи|ии|ои|еи|ые|ие|ая|яя|ое|ее|ую|юю|ых|их|ым|им|ом|ем|ам|ям|ах|ях|ов|ев|а|я|о|е|и|ы|у|ю|ь)$/, ''); return /[а-я]/.test(w) && s.length > 2 ? s : w; };\n  const seek = () => {"],
    ["const one = (it, w) => it.T === w ? 60 :", "const one = (it, w) => it.T === w || it.E === w ? 60 : it.E.startsWith(w) ? 38 : w.length > 2 && it.E.includes(w) ? 18 :"],
    ["best.push([s + it.w, it])", "best.push([s + it.w + (it.T === raw ? 45 : 0), it])"],
    ["new RegExp('(^|[^a-z])' + w.replace(/[^a-z0-9]/g, '.')).test(it.T)", "new RegExp('(^|[^a-zа-я])' + w.replace(/[^a-z0-9а-я]/g, '.')).test(it.T)"], ["new RegExp('(^|[^a-z])' + w.replace(/[^a-z0-9]/g, '.')).test(it.X)", "new RegExp('(^|[^a-zа-я])' + w.replace(/[^a-z0-9а-я]/g, '.')).test(it.X)"],
    ["(it.T + ' ' + it.X).split(/[^a-z0-9]+/)", "(it.T + ' ' + it.X).split(/[^a-z0-9а-я]+/)"], ["new RegExp('(^|[^a-z])' + w).test(i.T)", "new RegExp('(^|[^a-zа-я])' + w).test(i.T)"], ["new RegExp('(^|[^a-z])' + w + '([^a-z]|$)').test(i.X)", "new RegExp('(^|[^a-zа-я])' + w + '([^a-zа-я]|$)').test(i.X)"],
    [/\.split\(\/\[\^a-z0-9\]\+\/\)/g, ".split(/[^a-z0-9а-я]+/)"],
    ["|space|imperial)$/", "|space|imperial|легион|легиона|мира|миры|война|воины|темные|темныи|черные|черныи|белые|космические|космическии|железные|кровавые|имперские|имперскии|первыи|первая|великии|великая|орден|дети|тысяча|сынов|сыны|сестры|сестер|битвы|смерти|хаоса|императора|император|меча|корабли|корабль|оружие|броня|машины|люди|сегодня|старая|последнии)$/"],
    ["w.replace(/[.*+?^${}()|[\\]\\\\]/g, '\\\\$&') + ')(?![^<]*>)'", "w.replace(/[.*+?^${}()|[\\]\\\\]/g, '\\\\$&').replace(/е/g, '[её]').replace(/и/g, '[ий]') + ')(?![^<]*>)'"]
  ],
  'js/arena.js': [['“${q.say}”', '«${q.say}»'], ["/<b>(Guard|Step|Strike|Hold|Ultimate)<\\/b>/g, (m, k) => `${m} <i>(${HANDS[k]})</i>`", "/<b>(Защита|Шаг|Удар|Держи|Ультимейт)<\\/b>/g, (m, k) => `${m} <i>(${HANDS[{ Защита: 'Guard', Шаг: 'Step', Удар: 'Strike', Держи: 'Hold', Ультимейт: 'Ultimate' }[k]]})</i>`"]],
  'js/deeds.js': [LOCALE],
  'js/map.js': [['${k},000<', '${k}\u00a0000<'], LOCALE],
  'js/show.js': [LOCALE, AND],
  'js/heresy.js': [["A.deeper(w.t.", "A.deeper(enOf(w.t, 'battle')."]],
  'js/guide.js': [
    ["const s = x => String(x).toLowerCase()", "const s = (x, k) => String(enOf(x, k)).toLowerCase()"], ["s(l.name)", "s(l.name, 'legion')"], ["s(b[1])", "s(b[1], 'book')"], [/s\(SHORT\[(\w)\]\)/g, "s(SHORT[$1], 'short')"],
    ["return f ? `${base}read/${f}.html` : `${base}#${h}`", "return f ? `${base}read/ru/${f}.html` : `${base}?lang=ru#${h}`"],
    ["name = 'I am ' + o.name.replace(/[^A-Za-z0-9 .-]/g, '')", "name = 'Я ' + o.name.replace(/[^A-Za-zА-Яа-яЁё0-9 .-]/g, '')"]
  ],
  'js/library.js': [
    LOCALE, COUNT,
    ["c ? 'entries' : { books: 'books', games: 'games and films', videos: 'videos', sources: 'sources' }[id]", "c ? 'записей' : { books: 'книг', games: 'игр и фильмов', videos: 'видео', sources: 'источников' }[id]"],
    ["const slugs = t => String(t)", "const slugs = t => String(enOf(t, 'work'))"],
    [/const rx = e => \{[\s\S]*?\n/, "const rx = e => { const n = e[1], last = n.split(' ').pop(); return new RegExp('(?:^|[^А-ЯЁа-яё])(?:' + (ALSO[e[0]] || [stemOf(n), ...(by(e[0]).c.id === 'heroes' && n.includes(' ') && last.length > 3 ? [stemOf(last)] : [])].join('|')) + ')'); };\n"],
    ["deeper(e[1].replace(", "deeper(enOf(e[1], 'entry').replace("], ["deeper(b[1].replace(", "deeper(enOf(b[1], 'book').replace("], [/deeper\(s\[0\]\.replace\(/g, "deeper(enOf(s[0], 'work').replace("],
    ["encodeURIComponent('Warhammer official ' + (ep ? 'Loremasters ' : '') + s[0].replace(", "encodeURIComponent('Warhammer official ' + (ep ? 'Loremasters ' : '') + enOf(s[0], 'work').replace("],
    ["/^Siege of Terra \\d+(, \\w+ part)?\\. /", "/^Осада Терры \\d+(, [а-яё]+ часть)?\\. /"], ["/stor/i.test(m[1])", "/рассказ|повест/i.test(m[1])"],
    ["['First published', String(m[0])]", "['First published', String(m[0])], ['В оригинале', enOf(b[1], 'book')]"],
    ["'(^|[^\\\\w’>#-])('", "'(^|[^а-яёА-ЯЁ\\\\w’>#-])('"], ["')(?![\\\\w’])', 'g')", "')(?![а-яёА-ЯЁ\\\\w’])', 'g')"],
    ["data-x=\"${fold(b.slice(1).join(' '))}\"", "data-x=\"${fold(b.slice(1).join(' ') + ' ' + enOf(b[1], 'book'))}\""],
    ["data-x=\"${fold([e[1], e[2],", "data-x=\"${fold([e[1], enOf(e[1], 'entry'), e[2],"]
  ],
  'js/marks.js': [LOCALE, ["many = (n, a, b) => `${num(n)} ${n === 1 ? a : b}`", "many = (n, a) => `${num(n)} ${/visit/.test(a) ? plural(n, 'посещение', 'посещения', 'посещений') : plural(n, 'страница', 'страницы', 'страниц')}`"]],
  'js/vote.js': [LOCALE, COUNT],
  'js/social.js': [
    COUNT, ["['theory', 'Theory']", "['theory', 'Теория']"], ["/^A new|^An idea/", "/^Нов|^Идея/"]
  ],
  'js/talk.js': [
    [/'emperor-issues'/g, "'emperor-issues-ru'"], ["win: cut(m.win, 60), text: cut(m.text, 1200), at: +m.at || 0", "win: ruOf(cut(m.win, 60)), text: cut(m.text, 1200), at: +m.at || 0"], ["JSON.stringify(mine)", "JSON.stringify(mine.map(m => ({ ...m, win: enOf(m.win) })))"],
    ["win: w ? cut(w[1].trim(), 60) : ''", "win: w ? ruOf(cut(w[1].trim(), 60)) : ''"], ["`Vote: ${m.win}\\n\\n`", "`Vote: ${enOf(m.win)}\\n\\n`"]
  ],
  'js/ties.js': [[/const NAME = \{[\s\S]*?\n/, "const NAME = {/*WORLDS*/}, rx = w => NAME[w.id] ||= new RegExp('(?:^|[^А-ЯЁа-яё])(?:' + stemOf(w.name) + ')');\n"]],
  'js/sound.js': [
    ["/bomb|burn|fire|explo|destroy|ash/", "/бомб|гор(?:ит|ел|ят)|огон|огн|взрыв|уничтож|пеп[ел]|сжёг|сжиг|сгор/"], ["/throne|crown|warmaster|emperor is|father/", "/трон|корон|воител|император|отец|отц/"], ["/warp|daemon|chaos|gods/", "/варп|демон|хаос|бог/"],
    ["/war|battle|fight|attack|siege|kill|dies|death|duel/", "/войн|битв|бой|бои|сраж|атак|осад|уби|смерт|погиб|дуэл/"], ["/ship|fleet|fly|flies|travel/", "/корабл|флот|лет(?:ит|ят|ел)/"]
  ]
};
