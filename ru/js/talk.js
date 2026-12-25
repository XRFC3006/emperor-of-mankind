/* What visitors write and vote. Everything is kept in the GitHub Issues of this project: open issues whose title ends in [topic] are shown to everybody.
   A visitor needs a free GitHub account to post. The owner hides something by closing the issue. Nobody can change the site itself this way.
   Later a small database can take over: fill in data/site.js and nothing else changes. */
const Talk = (() => {
  const C = SITE.comments, db = !!(C.url && C.key), REPO = `https://github.com/${SITE.repo}`, API = `https://api.github.com/repos/${SITE.repo}`, base = C.url.replace(/\/+$/, ''), KEY = 'emperor-comments', head = { apikey: C.key, Authorization: `Bearer ${C.key}` };
  const cut = (x, n) => String(x ?? '').replace(/\r/g, '').slice(0, n); let mine = [], got = null, when = 0, busy = null;
  try { mine = (JSON.parse(localStorage.getItem(KEY)) || []).filter(m => m && m.topic && (m.text || m.win)).map(m => ({ id: +m.id || 0, topic: cut(m.topic, 80), win: ruOf(cut(m.win, 60)), text: cut(m.text, 1200), at: +m.at || 0 })); } catch {}
  try { const s = JSON.parse(sessionStorage.getItem('emperor-issues-ru')); if (s && Array.isArray(s.l) && Date.now() - s.t < 18e4) { got = s.l; when = s.t; } } catch {}
  const keep = () => { try { localStorage.setItem(KEY, JSON.stringify(mine.map(m => ({ ...m, win: enOf(m.win) })))); return true; } catch { return false; } };
  const parse = i => {
    const m = /^([\s\S]*?)\s*\[([a-z]+-[a-z0-9-]+)\]\s*$/.exec(i.title || ''); if (!m || i.pull_request) return null; const body = cut(i.body, 4000), w = /^(?:Winner|Vote): *(.+)$/m.exec(body), text = cut(body.replace(/^(?:Winner|Vote): *.+$/m, '').trim(), 2400);
    return { n: i.number, title: cut(m[1].trim(), 140), topic: m[2], who: cut(i.user?.login || 'Посетитель', 40), win: w ? ruOf(cut(w[1].trim(), 60)) : '', text, at: Date.parse(i.created_at) || 0, link: String(i.html_url || ''), up: i.reactions?.['+1'] | 0, down: i.reactions?.['-1'] | 0, ans: i.comments | 0 };
  };
  const ask = async path => { const r = await fetch(API + path, { headers: { Accept: 'application/vnd.github+json' } }); if (!r.ok) throw new Error('GitHub ответил ' + r.status); return r.json(); };
  /* everything at once, at most every three minutes. GitHub allows 60 questions an hour without an account */
  const all = fresh => {
    if (got && !fresh && Date.now() - when < 18e4) return Promise.resolve(got); if (busy) return busy;
    return busy = (async () => { const l = []; for (let p = 1; p <= 5; p++) { const a = await ask(`/issues?state=open&per_page=100&page=${p}`); l.push(...a); if (a.length < 100) break; } got = l.map(parse).filter(Boolean); when = Date.now(); try { sessionStorage.setItem('emperor-issues-ru', JSON.stringify({ t: when, l: got })); } catch {} return got; })().finally(() => { busy = null; });
  };
  /* one vote for each account: the newest one counts */
  const count = l => { const by = {}; for (const x of l.slice().sort((a, b) => a.at - b.at)) if (x.win) by[x.who.toLowerCase()] = x.win; const o = {}; for (const w of Object.values(by)) o[w] = (o[w] || 0) + 1; return o; };
  const url = (title, topic, body) => `${REPO}/issues/new?title=${encodeURIComponent(`${title} [${topic}]`)}&body=${encodeURIComponent(body)}`;
  return {
    db, REPO, all, count, url, mine: topic => mine.filter(m => m.topic === topic), vote: topic => mine.find(m => m.topic === topic && m.win)?.win || '',
    async list(topic, fresh) { if (!db) return (await all(fresh)).filter(i => i.topic === topic && (i.text || i.win)); const r = await fetch(`${base}/rest/v1/comments?select=who,win,body,created_at&topic=eq.${encodeURIComponent(topic)}&order=created_at.desc&limit=200`, { headers: head }); if (!r.ok) throw new Error('База данных ответила ' + r.status); return (await r.json()).map(c => ({ who: cut(c.who, 40) || 'Посетитель', win: cut(c.win, 40), text: cut(c.body, 1200), at: Date.parse(c.created_at) })); },
    /* the answers under one comment, only when somebody wants to read them */
    async answers(n) { return (await ask(`/issues/${+n}/comments?per_page=50`)).map(c => ({ who: cut(c.user?.login || 'Посетитель', 40), text: cut(c.body, 1200), at: Date.parse(c.created_at) || 0 })); },
    save(topic, win, text) { const m = { id: Date.now(), topic, win: cut(win, 60), text: cut(text, 1200), at: Date.now() }; mine = mine.filter(x => !(x.topic === topic && !x.text)); mine.unshift(m); m.kept = keep(); return m; },
    drop(id) { mine = mine.filter(m => m.id !== +id); keep(); },
    async send(topic, who, win, text) { const r = await fetch(`${base}/rest/v1/comments`, { method: 'POST', headers: { ...head, 'Content-Type': 'application/json', Prefer: 'return=minimal' }, body: JSON.stringify({ topic, who: cut(who, 40), win: cut(win, 40), body: cut(text, 1200) }) }); if (!r.ok) throw new Error('База данных ответила ' + r.status); },
    link: (m, title) => url(title, m.topic, `${m.win ? `Vote: ${enOf(m.win)}\n\n` : ''}${m.text}`)
  };
})();
