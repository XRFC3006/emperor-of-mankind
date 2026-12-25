# Makes the folder read/ (English) and read/ru/ (Russian): every page of the site as a small, simple text page of its own, so that search machines can find it and a link shows its own title and picture.
# It opens the real site in a browser and copies the words. Run it again whenever texts have changed:   python3 setup/make-pages.py
# Needs: pip install playwright pillow, and Google Chrome
import html, io, os, re, base64, shutil, sys
from playwright.sync_api import sync_playwright
from PIL import Image
D = os.path.dirname(os.path.dirname(os.path.abspath(__file__))); OUT = os.path.join(D, 'read'); PIC = os.path.join(OUT, 'pic')
shutil.rmtree(OUT, ignore_errors=True); os.makedirs(PIC)
LIST = """()=>{
 const H=['emperor','life','chronicle','heresy','map','primarchs','legions','people','debates','theories','test','library',...LIBRARY.map(c=>'library-'+c.id),'library-books','library-games','library-videos','library-sources','start','cup','about',
  ...PRIMARCHS.flatMap(x=>['primarch-'+x.n,...(x.after?['primarch-'+x.n+'-after']:[])]),...LEGIONS.map(l=>'legion-'+l.n),...WAR.map(w=>'battle-'+w.id),...PEOPLE.map(p=>p.id),...WORLDS.map(w=>'world-'+w.id),...LIBRARY.flatMap(c=>c.e.map(e=>'lib-'+e[0])),...NOVELS.map(b=>'book-'+b[0])];
 const all=[...H]; for(const a of Arena.NAMES)for(const b of Arena.NAMES)if(a<b)all.push(`fight-${a}-${b}`);
 return {pages:all.map(h=>({h,f:PageFile(h)})),base:PageUrl('home').split('#')[0],more:[...document.querySelectorAll('x')].length}}"""
EXTRA = "()=>['library-games','library-videos','library-books'].reduce((o,s)=>{o[s]=1;return o},{})"
READ = """h=>{
 const RU=LANG==='ru',v=document.querySelector('#view'),m=h.split('-'),N=Titles.of(h)||{},P=PRIMARCHS.find(p=>p.n===+m[1]),L=LEGIONS[m[1]-1],year=x=>x;
 const title=RU?(m[0]==='primarch'?`${P.name}, примарх (${L.name}${m[2]?', после падения':''})`:m[0]==='legion'?(P?`${L.name}, Легион ${L.r}`:`Легион ${L.r}, стёртый`):m[0]==='world'?`${N.t}, мир Warhammer 40,000`:m[0]==='lib'?`${N.t} в Warhammer 40,000`:m[0]==='book'?`${N.t}, ${N.k}`:m[0]==='battle'?`${N.t}, битва Ереси Хоруса`:m[0]==='fight'?`${SHORT[m[1]]} или ${SHORT[m[2]]}: кто победит?`:/^(game|video|series)-/.test(h)?`${N.t}. ${N.k}`:PEOPLE.some(p=>p.id===h)?`${N.t}. ${PEOPLE.find(p=>p.id===h).t}`:N.t||h):m[0]==='primarch'?`${P.name}, Primarch of the ${L.name}${m[2]?', after his fall':''}`:m[0]==='legion'?(P?`${L.name}, Legion ${L.r}`:`Legion ${L.r}, the erased Legion`):m[0]==='world'?`${N.t}, a world of Warhammer 40,000`:m[0]==='lib'?`${N.t} in Warhammer 40,000`:m[0]==='book'?`${N.t}, ${N.k}`:m[0]==='battle'?`${N.t}, a battle of the Horus Heresy`:m[0]==='fight'?`${SHORT[m[1]]} against ${SHORT[m[2]]}: who would win?`:/^(game|video|series)-/.test(h)?`${N.t}. ${N.k}`:PEOPLE.some(p=>p.id===h)?`${N.t}. ${PEOPLE.find(p=>p.id===h).t}`:N.t||h;
 let R,h1;
 if(h==='chronicle'){R=document.createElement('div');const E=Object.values(STORY).flat().sort((a,b)=>a.y-b.y);R.innerHTML=E.map(e=>`<h2>${e.t}</h2><p><b>${e.w}</b></p><p>${e.s}</p>`).join('');h1=RU?'Хроника: все события по порядку ('+E.length+')':'The chronicle: '+E.length+' events in order'}
 else if(m[0]==='fight'){const s=[...document.querySelectorAll('#ar > section.band')].find(x=>x.querySelector('.odds'));R=s.cloneNode(true);R.querySelectorAll('.duelset,.fvote,.odds>b').forEach(x=>x.remove());h1=title}
 else{R=v.cloneNode(true);h1=(R.querySelector('h1')||{}).textContent||title;R.querySelector('h1')?.remove()}
 /* hard words are buttons on the real page: here they are only words */ R.querySelectorAll('.g').forEach(x=>x.replaceWith(document.createTextNode(x.textContent)));R.querySelectorAll('summary>span').forEach(x=>x.remove());R.querySelectorAll('.facts small').forEach(x=>x.append(':'));
 R.querySelectorAll('canvas,button,form,input,select,textarea,label,dialog,svg,script,style,.pgbar,.vbox,.tabs,.sorter,.libf,#tm-say,.timeb,.mapbar,.mapgrid,#rl,.bt,.veiled,#th-guests,#fresh,#cupnow,#cuptree,.seg,.num,[aria-hidden=true],.btns:empty,nav.pager').forEach(x=>x.remove());
 const lead=(R.querySelector('.lead')||R.querySelector('p')||{}).textContent||'';
 /* only words, headings, lists and links stay */
 const KEEP={H1:'h2',H2:'h2',H3:'h3',H4:'h3',P:'p',UL:'ul',OL:'ol',LI:'li',DL:'dl',DT:'dt',DD:'dd',B:'b',STRONG:'b',A:'a',TABLE:'table',TR:'tr',TD:'td',TH:'th',TBODY:'tbody',THEAD:'thead',BR:'br',SMALL:'small',SUMMARY:'h3'},BLOCK=/^(DIV|SECTION|ARTICLE|DETAILS|ASIDE|FIELDSET|NAV)$/;
 const esc=x=>x.replace(/[&<>]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;'})[c]);
 const walk=n=>{let o='';for(const c of n.childNodes){if(c.nodeType===3){o+=esc(c.data.replace(/\\s+/g,' '));continue}if(c.nodeType!==1||c.hidden)continue;let t=KEEP[c.tagName],i=walk(c);if(!i.trim()&&t!=='br')continue;
   if(t==='a'){let u=c.getAttribute('href')||'';if(u[0]==='#'){const f=PageFile(u.slice(1));u=f?f+'.html':(RU?'../../?lang=ru':'../')+u}else if(!/^https?:/.test(u)){o+=i;continue}i=i.replace(/<\\/?(p|h2|h3|small|b)>/g,' ').replace(/\\s+/g,' ').trim();o+=` <a href="${u.replace(/&/g,'&amp;').replace(/"/g,'&quot;')}">${i}</a> `}
   else if(t)o+=t==='br'?'<br>':`<${t}>${i.trim()}</${t}>`+(/^(b|small)$/.test(t)?' ':'\\n');
   else if(BLOCK.test(c.tagName))o+=/<(p|h2|h3|ul|ol|dl|table|li|dt|dd)>/.test(i)?i:`<p>${i.trim()}</p>\\n`;else o+=i+' '}return o};
 const body=walk(R).replace(/<p>\\s*<\\/p>/g,'').replace(/ +/g,' ').replace(/ ([.,;:!?])(?=[ <]|$)/g,'$1');
 return{title,h1,body,lead:lead.replace(/\\s+/g,' ').trim(),sc:m[0]==='fight'?'nuceria':N.sc||'throne',k:N.k||''}}"""
CSS = "body{margin:0;background:#0d0a08;color:#eee3d6;font:18px/1.6 Georgia,'Times New Roman',serif}a{color:#ffcf7a}header,main,footer{max-width:46rem;margin:auto;padding:0 20px}header{padding-top:18px}header a{font:700 17px/1.2 system-ui,sans-serif;text-decoration:none}header .l{float:right;text-decoration:underline}h1{font-size:clamp(30px,6vw,46px);line-height:1.1;margin:22px 0 14px}h2{font-size:27px;line-height:1.2;margin:38px 0 8px;color:#fff}h3{font-size:20px;margin:22px 0 4px;color:#fff}p{margin:0 0 12px}img{display:block;width:100%;height:auto;max-height:340px;object-fit:cover;margin:16px 0 0}.go{display:inline-block;background:#ffcf7a;color:#140d06;padding:13px 20px;font:700 18px/1.2 system-ui,sans-serif;text-decoration:none;margin:4px 0 20px}li{margin:5px 0}small{color:#bfae9b;font-size:16px}td,th{padding:4px 10px 4px 0;text-align:left}footer{border-top:1px solid #ffffff22;margin-top:50px;padding-block:20px 50px;color:#bfae9b;font-size:16px}dt{font-weight:700;color:#fff;margin-top:12px}dd{margin:0}"
# the words around every page, in both languages
T = {
 'en': dict(site='The Emperor of Mankind', top='../', pic='pic/', css='read.css', dir='read/', open='Open this page with pictures, music and votes', openall='Open the full site with pictures, music and votes', other='Русский', foot='An unofficial fan site, not made or approved by Games Workshop, which owns Warhammer 40,000. Made by fans with the help of an AI, which can be wrong.', how='How this site is made', all='All pages', full='The full site', allh='All pages of this site', alld='All {} pages about the Emperor of Mankind, his Primarchs, their Legions, worlds, battles, weapons and books.',
  groups=['The great pages', 'The Primarchs', 'The Legions', 'Battles of the Heresy', 'Worlds', 'The library', 'The novels of the Heresy', 'More series of novels', 'Games and films', 'Official videos', 'Who would win?', 'People']),
 'ru': dict(site='Император Человечества', top='../../?lang=ru', pic='../pic/', css='../read.css', dir='read/ru/', open='Открыть эту страницу с картинками, музыкой и голосованием', openall='Открыть весь сайт с картинками, музыкой и голосованием', other='English', foot='Неофициальный сайт фанатов. Не создан и не одобрен компанией Games Workshop, которой принадлежит Warhammer 40,000. Сделано фанатами с помощью ИИ, а он может ошибаться. На русский тоже перевёл ИИ.', how='Как сделан этот сайт', all='Все страницы', full='Весь сайт', allh='Все страницы этого сайта', alld='Все страницы об Императоре Человечества, его примархах, их Легионах, мирах, битвах, оружии и книгах. Всего страниц: {}.',
  groups=['Главные страницы', 'Примархи', 'Легионы', 'Битвы Ереси', 'Миры', 'Библиотека', 'Романы Ереси', 'Другие серии романов', 'Игры и фильмы', 'Официальные видео', 'Кто победит?', 'Люди'])}
def page(lang, base, f, h, title, h1, desc, body, sc):
    e = lambda x: html.escape(x, quote=True); t = T[lang]; name = f'{f}.html' if f != 'index' else ''; url = f'{base}{t["dir"]}{name}'; o = 'ru' if lang == 'en' else 'en'; there = ('ru/' if lang == 'en' else '../') + name
    img = f'<img src="{t["pic"]}{sc}.jpg" width="1200" height="630" alt="">' if sc else ''
    return f'''<!DOCTYPE html>
<html lang="{lang}"><head><meta charset="utf-8"><title>{e(title)} | {t["site"]}</title>
<meta name="viewport" content="width=device-width,initial-scale=1"><meta name="description" content="{e(desc)}"><link rel="canonical" href="{url}">
<link rel="alternate" hreflang="en" href="{base}read/{name}"><link rel="alternate" hreflang="ru" href="{base}read/ru/{name}"><link rel="alternate" hreflang="x-default" href="{base}read/{name}">
<meta property="og:type" content="article"><meta property="og:site_name" content="{t["site"]}"><meta property="og:locale" content="{'ru_RU' if lang == 'ru' else 'en_US'}"><meta property="og:title" content="{e(title)}"><meta property="og:description" content="{e(desc)}"><meta property="og:url" content="{url}"><meta property="og:image" content="{base}read/pic/{sc or 'throne'}.jpg"><meta name="twitter:card" content="summary_large_image">
<link rel="stylesheet" href="{t["css"]}"></head>
<body><header><a href="{t["top"]}">{t["site"]}</a><a class="l" href="{there}" lang="{o}" hreflang="{o}">{t["other"]}</a>{img}</header>
<main><h1>{e(h1)}</h1>
<p><a class="go" href="{t["top"]}#{h}">{t["open"] if f != 'index' else t["openall"]}</a></p>
{body}
</main><footer><p>{t["foot"]} <a href="about.html">{t["how"]}</a></p><p><a href="./">{t["all"]}</a> <a href="{t["top"]}">{t["full"]}</a></p></footer></body></html>
'''
def short(t, n=155):
    t = re.sub(r'\s+', ' ', t).strip(); return t if len(t) <= n else t[:n].rsplit(' ', 1)[0].rstrip(',;:.') + '…'
def collect(b, lang):
    pg = b.new_page(viewport={'width': 1200, 'height': 900}, reduced_motion='reduce'); pg.route('https://**', lambda r: r.abort()); pg.goto('file://' + D + '/index.html?lang=' + lang); pg.wait_for_timeout(1200)
    info = pg.evaluate(LIST); pages = info['pages']
    # series, games and videos: their addresses stand on the shelves
    for s in ('library-books', 'library-games', 'library-videos'):
        pg.evaluate("h=>location.hash=h", s); pg.wait_for_timeout(500); pages += [{'h': h, 'f': h} for h in pg.evaluate("()=>[...new Set([...document.querySelectorAll('#view [data-page]')].map(x=>x.dataset.page))].filter(h=>/^(series|game|video)-/.test(h)&&Titles.of(h))")]
    seen, out, scenes = {}, [], set()
    for q in pages:
        h, f = q['h'], q['f']
        if not f or f in seen:
            if f: print('two pages with the same name:', f, h, seen[f])
            else: print('no name:', h)
            continue
        seen[f] = h; pg.evaluate("h=>location.hash=h", h); pg.wait_for_timeout(45); r = pg.evaluate(READ, h); scenes.add(r['sc']); r['f'] = f; r['h'] = h; out.append(r)
    return pg, info['base'], out, scenes
def write(lang, base, out, have):
    t = T[lang]; O = os.path.join(OUT, 'ru') if lang == 'ru' else OUT; os.makedirs(O, exist_ok=True); bad = set()
    for r in out:
        def link(m):
            if m[1] in have: return m[0]
            bad.add(m[1]); return f'href="{t["top"]}"'
        r['body'] = re.sub(r'href="([a-z0-9-]+)\.html"', link, r['body'])
        open(os.path.join(O, r['f'] + '.html'), 'w', encoding='utf8').write(page(lang, base, r['f'], r['h'], r['title'], r['h1'], short(r['lead'] or r['title']), r['body'], r['sc']))
    big = lambda h: h in ('emperor', 'life', 'chronicle', 'heresy', 'map', 'primarchs', 'legions', 'people', 'debates', 'theories', 'test', 'start', 'cup', 'about') or h.startswith('library'); st = lambda x: lambda h: h.startswith(x)
    # which pages belong to a group, and whether they stay in their own order
    G = [(big, 1), (st('primarch-'), 1), (st('legion-'), 1), (st('battle-'), 0), (st('world-'), 0), (st('lib-'), 0), (st('book-'), 1), (st('series-'), 0), (st('game-'), 0), (st('video-'), 0), (st('fight-'), 0), (lambda h: True, 0)]
    left, body = list(out), ''
    for name, (ok, own) in zip(t['groups'], G):
        l = [r for r in left if ok(r['h'])]; left = [r for r in left if not ok(r['h'])]
        if not own: l.sort(key=lambda r: r['title'].strip('«').replace('Ё', 'Е'))
        if l: body += f'<h2>{name}</h2>\n<ul>' + ''.join(f'<li><a href="{r["f"]}.html">{html.escape(r["title"])}</a></li>\n' for r in l) + '</ul>\n'
    open(os.path.join(O, 'index.html'), 'w', encoding='utf8').write(page(lang, base, 'index', 'home', t['all'], t['allh'], t['alld'].format(len(out)), body, 'throne'))
    return bad
with sync_playwright() as p:
    b = p.chromium.launch(executable_path=os.environ.get('CHROME', '/usr/bin/google-chrome'))
    pr, _, ru, s2 = collect(b, 'ru'); pr.close(); pg, base, out, scenes = collect(b, 'en'); scenes |= s2
    for sc in sorted(scenes):
        u = pg.evaluate("""async sc=>{const c=document.createElement('canvas');c.style.cssText='position:fixed;left:0;top:0;width:1200px;height:630px';document.body.append(c);Scenes.paint(c,sc,{seed:3});const o=document.createElement('canvas');o.width=1200;o.height=630;o.getContext('2d').drawImage(c,0,0,1200,630);c.remove();return o.toDataURL('image/png')}""", sc)
        Image.open(io.BytesIO(base64.b64decode(u.split(',')[1]))).convert('RGB').save(os.path.join(PIC, sc + '.jpg'), quality=72, optimize=True, progressive=True)
    b.close()
A, B = {r['f'] for r in out}, {r['f'] for r in ru}
if A != B: print('only in one language:', sorted(A ^ B)[:20])
bad = write('en', base, out, A) | write('ru', base, ru, B)
open(os.path.join(OUT, 'read.css'), 'w').write(CSS)
open(os.path.join(D, 'sitemap.xml'), 'w').write('<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n' + ''.join(f'<url><loc>{base}{x}</loc></url>\n' for x in ['', 'read/', 'read/ru/'] + [f'read/{r["f"]}.html' for r in out] + [f'read/ru/{r["f"]}.html' for r in ru]) + '</urlset>\n')
size = sum(os.path.getsize(os.path.join(a, x)) for a, _, l in os.walk(OUT) for x in l)
print(len(out), '+', len(ru), 'pages,', len(scenes), 'pictures,', round(size / 1048576, 1), 'MB. Links to pages that do not exist:', sorted(bad)[:10])
