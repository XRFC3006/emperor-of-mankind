/* Visitor comments. Two ways to post, chosen in data/site.js:
   1. a small database (no account needed, the owner approves each comment), or
   2. GitHub Issues (a visitor needs a free GitHub account, a comment is visible at once, the owner hides it by closing the issue). */
const Talk = (() => {
  const C = SITE.comments, db = !!(C.url && C.key), REPO = `https://github.com/${SITE.repo}`, base = C.url.replace(/\/+$/, ''), KEY = 'emperor-comments', head = { apikey: C.key, Authorization: `Bearer ${C.key}` };
  const cut = (x, n) => String(x ?? '').replace(/\r/g, '').slice(0, n); let mine = [], got = null, when = 0;
  try { mine = (JSON.parse(localStorage.getItem(KEY)) || []).filter(m => m && m.topic && m.text).map(m => ({ id: +m.id || 0, topic: cut(m.topic, 40), win: cut(m.win, 40), text: cut(m.text, 1200), at: +m.at || 0 })); } catch {}
  const keep = () => { try { localStorage.setItem(KEY, JSON.stringify(mine)); return true; } catch { return false; } };
  /* all open issues whose title starts with [comment:topic], read once every three minutes */
  const issues = async fresh => {
    if (got && !fresh && Date.now() - when < 18e4) return got; const r = await fetch(`https://api.github.com/repos/${SITE.repo}/issues?state=open&per_page=100`, { headers: { Accept: 'application/vnd.github+json' } }); if (!r.ok) throw new Error('GitHub answered ' + r.status);
    got = (await r.json()).filter(i => !i.pull_request).map(i => { const m = /\[([a-z]+-[a-z0-9-]+)\]\s*$/.exec(i.title || ''); if (!m) return null; const body = cut(i.body, 3000), w = /^Winner: *(.+)$/m.exec(body); return { topic: m[1], who: i.user?.login || 'A visitor', win: w ? cut(w[1].trim(), 40) : '', text: cut(body.replace(/^Winner: *.+$/m, '').trim(), 1200), at: Date.parse(i.created_at), link: i.html_url }; }).filter(x => x && x.text); when = Date.now(); return got;
  };
  return {
    db, mine: topic => mine.filter(m => m.topic === topic),
    async list(topic, fresh) { if (!db) return (await issues(fresh)).filter(i => i.topic === topic); const r = await fetch(`${base}/rest/v1/comments?select=who,win,body,created_at&topic=eq.${encodeURIComponent(topic)}&order=created_at.desc&limit=200`, { headers: head }); if (!r.ok) throw new Error('The database answered ' + r.status); return (await r.json()).map(c => ({ who: cut(c.who, 40) || 'A visitor', win: cut(c.win, 40), text: cut(c.body, 1200), at: Date.parse(c.created_at) })); },
    save(topic, win, text) { const m = { id: Date.now(), topic, win: cut(win, 40), text: cut(text, 1200), at: Date.now() }; mine.unshift(m); m.kept = keep(); return m; },
    drop(id) { mine = mine.filter(m => m.id !== +id); keep(); },
    async send(topic, who, win, text) { const r = await fetch(`${base}/rest/v1/comments`, { method: 'POST', headers: { ...head, 'Content-Type': 'application/json', Prefer: 'return=minimal' }, body: JSON.stringify({ topic, who: cut(who, 40), win: cut(win, 40), body: cut(text, 1200) }) }); if (!r.ok) throw new Error('The database answered ' + r.status); },
    link: (m, title) => `${REPO}/issues/new?title=${encodeURIComponent(`${title} [${m.topic}]`)}&body=${encodeURIComponent(`${m.win ? `Winner: ${m.win}\n\n` : ''}${m.text}`)}`
  };
})();
