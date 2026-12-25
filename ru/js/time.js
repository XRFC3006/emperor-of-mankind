/* The time slider on the map: fifteen steps from the first fleet to today. It works on the map of js/map.js */
const MORET = globalThis.MORE ||= [];
MORET.push(A => {
  const { map, $, $$, Chart } = A, still = matchMedia('(prefers-reduced-motion:reduce)').matches, N = ERAS.length; let at = -1, timer = 0;
  const has = id => at < 0 || ERAS[at].on.includes(id);
  const bar = () => `<div class="wrap timeb"><div class="timec"><button type="button" class="btn on" id="tm-play">Проиграть историю</button><button type="button" class="stp" id="tm-b" aria-label="Шаг назад">‹</button><div class="timer"><input type="range" id="tm" min="0" max="${N - 1}" step="1" value="${at < 0 ? N - 1 : at}" aria-label="Время"><div class="ticks" aria-hidden="true">${map(ERAS, (e, i) => `<i style="left:${i / (N - 1) * 100}%"></i>`)}</div></div><button type="button" class="stp" id="tm-f" aria-label="Шаг вперёд">›</button></div><div id="tm-say" aria-live="polite"></div></div>`;
  const say = () => {
    const el = $('#tm-say'); if (!el) return; $('.mapsec').classList.toggle('timing', at >= 0); const e = ERAS[at]; $('.timeb').classList.toggle('on', at >= 0); $('#tm-play').textContent = timer ? 'Стоп' : at >= 0 && at < N - 1 ? 'Дальше' : 'Проиграть историю';
    el.innerHTML = e ? `<p class="tmw">${e.w}</p><div><h2>${e.t}</h2><p>${e.s}</p><div class="chips">${map(e.see.filter(h => Titles.of(h)), h => `<a href="#${h}"><i></i>${Titles.of(h).t}</a>`)}<button type="button" class="lnk" id="tm-x">Снова показать все миры</button></div></div>` : '<p class="dim">Двигай ползунок или нажми «Проиграть» и смотри на галактику от первого флота до наших дней.</p>';
    $('#tm').value = at < 0 ? N - 1 : at; $('#tm').setAttribute('aria-valuetext', e ? `${e.w}, ${e.t}` : 'Сегодня'); $('.timer')?.style.setProperty('--p', (at < 0 ? 1 : at / (N - 1)) * 100 + '%');
  };
  const show = (i, quiet) => {
    at = Math.max(-1, Math.min(N - 1, i)); const e = at < 0 ? null : ERAS[at]; Chart.era(e); globalThis.MapTime?.(e ? !e.rift : null); $$('.wm').forEach(b => { b.classList.toggle('past', !has(b.dataset.w)); b.classList.toggle('fire', !!e?.fire.includes(b.dataset.w)); });
    if (e && innerWidth < 760 && !quiet) Chart.setZoom(2.2, e.at); say();
    /* map and slider together on the screen */
    if (e && !quiet) { const q = $('.timeb').getBoundingClientRect(), m = $('#mp-box').getBoundingClientRect(); if (q.bottom > innerHeight + 4 || m.top < 0) scrollBy({ top: Math.min(q.bottom - innerHeight + 10, m.top - $('#top').offsetHeight), behavior: still ? 'auto' : 'smooth' }); }
  };
  const stop = () => { clearInterval(timer); timer = 0; say(); };
  const play = () => { if (timer) return stop(); if (at < 0 || at >= N - 1) show(0); timer = setInterval(() => { if (!$('#tm')) { clearInterval(timer); timer = 0; return; } if (document.hidden) return; if (at >= N - 1) return stop(); show(at + 1); }, 6500); say(); };
  document.addEventListener('input', e => { if (e.target.id === 'tm') { if (timer) stop(); show(+e.target.value); } });
  document.addEventListener('click', e => { const id = e.target.closest('button')?.id; if (id === 'tm-play') play(); if (id === 'tm-b') { if (timer) stop(); show(at < 0 ? N - 2 : at - 1 < 0 ? 0 : at - 1); } if (id === 'tm-f') { if (timer) stop(); show(at < 0 ? 0 : at + 1); } if (id === 'tm-x' || e.target.closest('[data-old]')) { if (timer) stop(); if (at >= 0) { show(-1); } } });
  return { timeBar: bar, after: key => { if (timer) { clearInterval(timer); timer = 0; } if (key === 'map') show(at, 1); else at = -1; }, find: put => map(ERAS, e => { put('Страница', 'Карта сквозь время: ' + e.t, `${e.w} ${e.s} хронология ползунок история карта timeline`, 'map', 1); return ''; }) };
});
