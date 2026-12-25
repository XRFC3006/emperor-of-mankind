/* Russian edition. This file is loaded first. setup/ru/make-ru.js puts the names (N) and the texts of index.html (PAGE) into it */
const RU = true, N = {/*N*/}, PAGE = {/*PAGE*/};
/* 1 голос, 2 голоса, 5 голосов */
const plural = (n, a, b, c) => { n = Math.abs(parseInt(String(n).replace(/[^\d]/g, '')) || 0) % 100; const d = n % 10; return n > 10 && n < 20 ? c : d === 1 ? a : d > 1 && d < 5 ? b : c; };
/* the English name behind a Russian one. Addresses, votes and links to English encyclopaedias need it. kind: when one Russian name stands for two things (a brother and a novel) */
const enOf = (x, kind) => (kind && N[kind]?.[x]) ?? N.all[x] ?? x, ruOf = (() => { let m; return x => { m ||= new Map(Object.entries(N.all).map(([r, e]) => [e, r])); return m.get(x) ?? x; }; })();
/* a pattern that finds a name in all its cases: Тёмные Ангелы, Тёмных Ангелов */
const stemOf = t => t.replace(/[«»„“().]/g, '').trim().split(/\s+/).map(w => /^[А-ЯЁа-яё’-]{4,}$/.test(w) ? w.replace(/(?:[ыиоа]й|[ыие]е|[ая]я|ое|[аяоеёиыйьую])$/, '').replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + '[а-яё]*' : w.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')).join('[ «»]+');
/* the underlined words that the site explains, in all their cases */
const CASES = '(?:а|у|е|ом|ы|и|ов|ам|ами|ах)?', WORD_RU = {
  warp: 'Варп(?:а|у|е|ом)?', chaos: 'Бог(?:и|ов|ам|ами|ах) Хаоса|Хаос(?:а|у|е|ом)?|четыр(?:е|ёх|ём|ьмя) бог(?:а|ов|ам|ами|ах)|Кхорн(?:а|у|е|ом)?|Тзинч(?:а|у|е|ем)?|Нургл(?:а|у|е|ом)?|Слаанеш',
  daemon: '[Дд]емон' + CASES, psyker: '[Пп]сайкер' + CASES + '|[Кк]олдовств(?:о|а|у|ом|е)', primarch: '[Пп]римарх' + CASES, marine: '[Кк]осмодесантник' + CASES, legion: 'Легион' + CASES, chapter: 'Орден(?:ы|ов|ам|ами|ах)', terra: 'Терр(?:а|ы|е|у|ой)', webway: 'Паутин(?:а|ы|е|у|ой)',
  throne: 'Золот(?:ой|ого|ому|ом|ым) Трон(?:а|у|е|ом)?|Трон(?:а|у|е|ом)?', warmaster: 'Воител(?:ь|я|ю|е|ем)', heresy: 'Ерес(?:ь|и|ью)(?: Хоруса)?', thunder: 'Громов(?:ые|ых|ым|ыми) воин(?:ы|ов|ам|ами|ах)', custodian: 'Кустоди(?:й|я|ю|ем|и|ев|ям|ями|ях)|золот(?:ые|ых|ым|ыми) страж(?:и|ей|ам|ами|ах)',
  perpetual: 'Вечны(?:й|е|х|м|ми)', eye: 'Ок(?:о|а|у|е|ом)(?: Ужаса)?', aeldari: '[Аа]эльдари', orks: '[Оо]рк' + CASES, titan: 'титан' + CASES, fallen: 'Падш(?:ие|их|им|ими|ий|его)', mechanicum: '[Жж]рец(?:а|у|ом|ы|ов|ам|ами|ах)? Марса|[Тт]ехножрец(?:а|у|ом|ы|ов|ам|ами|ах)?',
  blackrage: 'Чёрн(?:ая|ой|ую) Ярост(?:ь|и|ью)', astronomican: 'Астрономикон(?:а|у|е|ом)?|свет(?:а|у|е|ом)? Терры'
};
/* the texts that stand in index.html itself */
(() => {
  const D = document, t = x => PAGE[x.replace(/\s+/g, ' ').trim()], walk = D.createTreeWalker(D.body, NodeFilter.SHOW_TEXT | NodeFilter.SHOW_ELEMENT);
  for (let n = walk.currentNode; n; n = walk.nextNode()) {
    if (n.nodeType === 3) { const r = t(n.data); if (r != null) n.data = n.data.replace(/^(\s*)[\s\S]*?(\s*)$/, (m, a, b) => a + r + b); }
    else for (const a of ['aria-label', 'placeholder', 'title']) { const v = n.getAttribute(a), r = v && t(v); if (r != null) n.setAttribute(a, r); }
  }
  D.querySelectorAll('a[href$="/read/"]').forEach(a => { a.href += 'ru/'; });
  D.title = t(D.title) || D.title; const d = D.querySelector('meta[name=description]'); if (d && t(d.content)) d.content = t(d.content);
  D.documentElement.classList.remove('boot');
})();
