// Shared by list.js and make-ru.js: finds the texts in a file and puts translations back.
const fs=require('fs'),path=require('path'); let acorn; acorn=require('acorn')
const M=0xE000; const mark=i=>String.fromCharCode(M+i), isMark=c=>c>='\uE000'&&c<'\uF000';
const parse=s=>acorn.parse(s,{ecmaVersion:'latest',sourceType:'script'});
function kids(n){const o=[];for(const k in n){if(k==='type'||k==='start'||k==='end')continue;const v=n[k];if(Array.isArray(v))v.forEach(x=>x&&typeof x.type==='string'&&o.push([x,k]));else if(v&&typeof v.type==='string')o.push([v,k]);}return o;}
const flat=n=>n.type==='Literal'?n.value:n.quasis.map((q,i)=>q.value.cooked+(i<n.expressions.length?mark(i):'')).join('');
const INL=/^<\/?(b|i|em|strong|br|small|u|sup)\s*\/?>$/i;
const hasText=t=>/[A-Za-z]{2}/.test(t.replace(/&\w+;/g,' '))||/(^|\s)[AIa](\s|$)/.test(t)&&/[A-Za-z]/.test(t);
// segments of a text with markup: [start,end] of the parts a visitor can read
function segs(t){const out=[];let i=0;const push=(a,b)=>{while(a<b&&/[\s]/.test(t[a]))a++;while(b>a&&/[\s]/.test(t[b-1]))b--;if(b>a&&hasText(t.slice(a,b)))out.push([a,b]);};
  const rx=/<\/?[a-zA-Z][^<>]*>/g;let m;while(m=rx.exec(t)){push(i,m.index);for(const a of m[0].matchAll(/(aria-label|placeholder|title|alt|content|data-t)="([^"]*)"/g)){const s=m.index+a.index+a[1].length+2;push(s,s+a[2].length);}i=m.index+m[0].length;}
  // an unclosed tag at the start or end (texts glued together with +)
  let a=i,b=t.length;const lt=t.lastIndexOf('<');if(lt>=i&&/^<\/?[a-zA-Z][^>]*$/.test(t.slice(lt)))b=lt;push(a,b);
  return out;}
const CODE=t=>/^(#|\.[a-z]|\[data|--)/.test(t)&&!/[.!?]$/.test(t)&&!/^#\d/.test(t);
function items(file,src){const data=file.startsWith('data/'),ast=parse(src),out=[];
  const go=(n,p,k,gp)=>{ if((n.type==='Literal'&&typeof n.value==='string')||(n.type==='TemplateLiteral'&&p?.type!=='TaggedTemplateExpression')){
      const t=flat(n),key=p?.type==='Property'&&k==='key'; const txt=t.replace(/<[^>]*>/g,' ');
      let ok=hasText(t)&&!CODE(t)&&!/^(https?:|data:)/.test(t);
      if(ok&&!/\s/.test(txt.trim())&&!/^[A-Z][a-z’']/.test(txt.trim())&&!/[>]/.test(t))ok=data?'low':'low';
      if(ok){const S=data?[[0,t.length]]:segs(t);if(S.length)out.push({n,t,S,key,low:ok==='low',x:n.type==='Literal'?[]:n.expressions.map(e=>src.slice(e.start,e.end)),par:p?.type,op:p?.operator});} }
    for(const [c,ck] of kids(n))go(c,n,ck,p); };
  go(ast,null,null); return out;}
// put it back. tr(item)-> array of translated parts or null
function build(file,src,tr,miss){const it=new Map(items(file,src).map(x=>[x.n.start,x]));
  const raw=s=>s.replace(/\\/g,'\\\\').replace(/`/g,'\\`').replace(/\$\{/g,'\\${');
  const out=(n)=>{ const x=it.get(n.start); 
    if((n.type==='Literal'&&typeof n.value==='string')||n.type==='TemplateLiteral'){
      let t=flat(n),R=x&&x.n.end===n.end?tr(x):null; if(R){let r='',at=0;x.S.forEach(([a,b],i)=>{r+=t.slice(at,a)+(R[i]??t.slice(a,b)).replace(/\{(\d+)(?::([^}]*))?\}/g,(q,d,f)=>f?`\uF001${d}:${f}\uF002`:mark(+d));at=b;});t=r+t.slice(at);}
      else if(x&&x.n.end===n.end&&miss&&!x.low)miss(x);
      if(n.type==='Literal'){return R?(x.key?JSON.stringify(t):quote(t)):src.slice(n.start,n.end);}
      if(!R){let s='`';n.quasis.forEach((q,i)=>{s+=q.value.raw;if(i<n.expressions.length)s+='${'+out(n.expressions[i])+'}';});return s+'`';}
      let s='`';for(let i=0;i<t.length;i++){const c=t[i];if(c==='\uF001'){const j=t.indexOf('\uF002',i),[d,f]=[t.slice(i+1,t.indexOf(':',i)),t.slice(t.indexOf(':',i)+1,j)];s+='${plural('+out(n.expressions[+d])+','+f.split('/').map(quote).join(',')+')}';i=j;}else if(isMark(c)&&c<'\uF000')s+='${'+out(n.expressions[c.charCodeAt(0)-M])+'}';else s+=raw(c);}
      return s.replace(/\\\\?\$\{/g,m=>m)+'`';}
    const K=kids(n).filter(([c])=>c.start>=n.start&&c.end<=n.end).sort((a,b)=>a[0].start-b[0].start);let s='',at=n.start;for(const [c] of K){if(c.start<at)continue;s+=src.slice(at,c.start)+out(c);at=c.end;}return s+src.slice(at,n.end);};
  const ast=parse(src);return src.slice(0,ast.start)+out(ast)+src.slice(ast.end);}
const quote=t=>/\n/.test(t)?JSON.stringify(t):"'"+t.replace(/\\/g,'\\\\').replace(/'/g,"\\'")+"'";
const show=(x,full)=>x.S.map(([a,b])=>[...x.t.slice(a,b)].map(c=>isMark(c)?`{${c.charCodeAt(0)-M}}`:c).join('').replace(/\n/g,'⏎')).join(' | ');
const keyOf=x=>[...x.t].map(c=>isMark(c)?`{${c.charCodeAt(0)-M}}`:c).join('');
module.exports={items,build,show,keyOf,isMark,M,segs};
