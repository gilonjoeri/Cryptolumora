/* CryptoLumora — nieuwspagina.
   Alle tekst staat al in de HTML (gemaakt door build.py). Dit script doet alleen iets als
   - de nieuwsdata nieuwer is dan de pagina (site nog niet herbouwd): dan toont het de nieuwste versie;
   - iemand een oude link met #week-... of #titel-van-een-bericht opent: dan gaat het naar de weekpagina. */
{
  const CB = window.CB, esc = CB.esc, L = CB.L, weeks = CB.news();
  const $ = id => document.getElementById(id);
  const wkId = w => `week-${w.week}-${w.jaar}`;
  const pages = window.CB_WEEKS || {};

  const WHY = L('Wat betekent dit voor jou?', 'What does this mean for you?', 'Qu\'est-ce que cela signifie pour vous ?', '¿Qué significa para ti?', 'Was bedeutet das für Sie?', 'Cosa significa per te?');
  const SRC = L('Bronnen', 'Sources', 'Sources', 'Fuentes', 'Quellen', 'Fonti');
  const only = x => x.land ? ` data-only="${esc(x.land)}"` : '';
  const meter = c => {
    const waarde = String(c.waarde || ''), sub = String(c.sub || '');
    if (/fear|greed/i.test(waarde + ' ' + sub) || /^(sentiment|stimmung|sentimiento)$/i.test(String(c.label || '').trim())) {
      const m = waarde.match(/\b(\d{1,3})\b/);
      return m ? `<div class="meter gauge" aria-hidden="true"><i style="left:${Math.min(100, +m[1])}%"></i></div>` : '';
    }
    const m = sub.match(/([+\u2212-])\s?(\d+(?:[.,]\d+)?)\s?%/);
    if (!m) return '';
    const p = parseFloat(m[2].replace(',', '.')) * (m[1] === '+' ? 1 : -1), w = Math.min(Math.abs(p), 10) / 10 * 50;
    return `<div class="meter delta" aria-hidden="true"><i class="${p >= 0 ? 'up' : 'down'}" style="left:${p >= 0 ? 50 : 50 - w}%;width:${w}%"></i></div>`;
  };
  const figs = a => (a || []).map(c => `<div><small>${esc(c.label)}</small><b>${esc(c.waarde)}</b><span>${esc(c.sub)}</span>${meter(c)}</div>`).join('');
  const art = it => `<article class="art" id="${esc(CB.slug(it.titel))}"${only(it)}>
    <span class="tag ${esc(it.cat)}">${esc(CB.cat(it.cat))}</span>${it.land ? `<span class="tag land">${esc(CB.landName(it.land))}</span>` : ''}
    <h3>${esc(it.titel)}</h3><p>${esc(it.tekst)}</p>
    <div class="why"><b>${WHY}</b>${esc(it.waarom)}</div>
    <div class="src">${SRC}: ${(it.bronnen || []).map(b => `<a href="${esc(b.url)}" target="_blank" rel="noopener">${esc(b.naam)}</a>`).join(' · ')}</div></article>`;

  /* Dagupdate: alleen opnieuw tekenen als de data van een andere dag is dan de pagina */
  const d = window.CB_DAG, wrap = $('d-wrap');
  if (d && wrap && d.iso !== wrap.dataset.iso) {
    $('d-k').innerHTML = `${L('Vandaag', 'Today', 'Aujourd\'hui', 'Hoy', 'Heute', 'Oggi')} · <time datetime="${esc(d.iso)}">${esc(d.datum)}</time>`;
    $('d-h').textContent = d.titel;
    $('d-kort').textContent = d.kort;
    $('d-figs').innerHTML = figs(d.cijfers);
    $('d-list').innerHTML = (d.items || []).map(art).join('');
  }

  /* Weekoverzicht: idem, als er een nieuwere week is die nog geen eigen pagina heeft */
  const w = weeks[0], sec = $('n-week');
  if (w && sec && wkId(w) !== sec.dataset.week) {
    $('n-k').textContent = `${L('Week', 'Week', 'Semaine', 'Semana', 'Woche', 'Settimana')} ${w.week} · ${w.periode}`;
    $('n-h').textContent = w.titel;
    $('n-kort').textContent = w.kort;
    $('n-figs').innerHTML = figs(w.cijfers);
    $('n-full').hidden = true;
    $('n-list').className = '';
    $('n-list').innerHTML = w.items.map(art).join('');
    $('n-agenda').innerHTML = (w.agenda || []).map(a => `<li${only(a)}><b>${esc(a.datum)}</b><span>${esc(a.tekst)}</span></li>`).join('');
  }

  /* Oude links blijven werken */
  const volg = () => {
    const h = decodeURIComponent(location.hash.slice(1));
    if (!h) return;
    const el = document.getElementById(h);
    if (el) return el.scrollIntoView();
    const wk = weeks.find(x => wkId(x) === h || x.items.some(it => CB.slug(it.titel) === h));
    if (wk && pages[wkId(wk)]) location.replace(pages[wkId(wk)] + (h === wkId(wk) ? '' : '#' + h));
  };
  volg();
  addEventListener('hashchange', volg);
}
