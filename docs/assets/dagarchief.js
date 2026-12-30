/* CryptoLumora — dagarchief / day archive: alle gepubliceerde dagupdates,
   nieuwste eerst, met zoeken en filters op maand, land en onderwerp. */
{
  const CB = window.CB, esc = CB.esc, L = CB.L;
  const $ = id => document.getElementById(id);
  const days = (window.CB_DAGARCHIEF || []).slice()
    .sort((a, b) => String(b.iso || '').localeCompare(String(a.iso || '')));
  const PAGE = 14;
  let shown = PAGE;

  /* Meters in de cijferkaders, zelfde als op de nieuwspagina */
  const meter = c => {
    const label = String(c.label || ''), waarde = String(c.waarde || ''), sub = String(c.sub || '');
    if (/fear|greed/i.test(waarde + ' ' + sub) || /^(sentiment|stimmung|sentimiento)$/i.test(label.trim())) {
      const m = waarde.match(/\b(\d{1,3})\b/);
      if (!m) return '';
      const v = Math.max(0, Math.min(100, Number(m[1])));
      return `<div class="meter gauge" aria-hidden="true"><i style="left:${v}%"></i></div>`;
    }
    const m = sub.match(/([+−-])\s?(\d+(?:[.,]\d+)?)\s?%/);
    if (!m) return '';
    const p = parseFloat(m[2].replace(',', '.')) * (m[1] === '+' ? 1 : -1);
    const w = Math.min(Math.abs(p), 10) / 10 * 50;
    const left = p >= 0 ? 50 : 50 - w;
    return `<div class="meter delta" aria-hidden="true"><i class="${p >= 0 ? 'up' : 'down'}" style="left:${left}%;width:${w}%"></i></div>`;
  };
  const fig = c => `<div><small>${esc(c.label)}</small><b>${esc(c.waarde)}</b><span>${esc(c.sub)}</span>${meter(c)}</div>`;

  const norm = s => String(s || '').toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '');
  const itemText = it => norm([it.titel, it.tekst, it.waarom, CB.cat(it.cat), it.land ? CB.landName(it.land) : '',
    ...(it.bronnen || []).map(b => b.naam)].join(' '));
  const dayText = d => norm([d.datum, d.titel, d.kort,
    ...(d.cijfers || []).map(c => `${c.label} ${c.waarde} ${c.sub}`)].join(' '));

  const monthLabel = ym => {
    const [y, m] = ym.split('-').map(Number);
    try {
      return new Intl.DateTimeFormat(document.documentElement.lang || 'en',
        { month: 'long', year: 'numeric' }).format(new Date(y, m - 1, 1));
    } catch (e) { return ym; }
  };

  const fillOptions = () => {
    const months = [...new Set(days.map(d => String(d.iso || '').slice(0, 7)).filter(Boolean))];
    $('da-maand').insertAdjacentHTML('beforeend',
      months.map(m => `<option value="${esc(m)}">${esc(monthLabel(m))}</option>`).join(''));
    const lands = [...new Set(days.flatMap(d => (d.items || []).map(i => i.land).filter(Boolean)))];
    const order = ['BE', 'NL', 'FR', 'ES', 'DE', 'IT', 'AT', 'GB', 'EU'];
    lands.sort((a, b) => order.indexOf(a) - order.indexOf(b));
    $('da-land').insertAdjacentHTML('beforeend',
      lands.map(c => `<option value="${esc(c)}">${esc(CB.landName(c))}</option>`).join(''));
    const cats = [...new Set(days.flatMap(d => (d.items || []).map(i => i.cat).filter(Boolean)))];
    $('da-cat').insertAdjacentHTML('beforeend',
      cats.map(c => `<option value="${esc(c)}">${esc(CB.cat(c))}</option>`).join(''));
  };

  const filtered = () => {
    const q = norm($('da-zoek').value.trim());
    const month = $('da-maand').value, land = $('da-land').value, cat = $('da-cat').value;
    const out = [];
    for (const d of days) {
      if (month && !String(d.iso || '').startsWith(month)) continue;
      const all = d.items || [];
      let items = all.filter(it =>
        (!land || it.land === land) &&
        (!cat || it.cat === cat) &&
        (!q || itemText(it).includes(q)));
      if (!land && !cat && q && dayText(d).includes(q)) items = all;
      if (items.length) out.push({ d, items });
    }
    return out;
  };

  const renderDay = ({ d, items }) => `<article class="day" id="dag-${esc(d.iso)}">
      <div class="kicker"><time datetime="${esc(d.iso)}">${esc(d.datum)}</time></div>
      <h2>${esc(d.titel)}</h2>
      <p class="lead">${esc(d.kort)}</p>
      <div class="nfigs">${(d.cijfers || []).map(fig).join('')}</div>
      ${items.map(it => `<article class="art">
        <span class="tag ${esc(it.cat)}">${esc(CB.cat(it.cat))}</span>${it.land ? `<span class="tag land">${esc(CB.landName(it.land))}</span>` : ''}
        <h3>${esc(it.titel)}</h3>
        <p>${esc(it.tekst)}</p>
        <div class="why"><b>${L('Wat betekent dit voor jou?', 'What does this mean for you?', 'Qu’est-ce que cela signifie pour vous ?', '¿Qué significa para ti?', 'Was bedeutet das für Sie?', 'Cosa significa per te?')}</b>${esc(it.waarom)}</div>
        <div class="src">${L('Bronnen', 'Sources', 'Sources', 'Fuentes', 'Quellen', 'Fonti')}: ${(it.bronnen || []).map(b => `<a href="${esc(b.url)}" target="_blank" rel="noopener">${esc(b.naam)}</a>`).join(' · ')}</div>
      </article>`).join('')}
    </article>`;

  const render = () => {
    const list = filtered();
    const visible = list.slice(0, shown);
    $('da-list').innerHTML = visible.length ? visible.map(renderDay).join('')
      : `<p>${L('Geen dagen gevonden voor deze zoekopdracht. Probeer een ander woord of wis de filters.',
        'No days found for this search. Try another word or clear the filters.',
        'Aucun jour trouvé pour cette recherche. Essayez un autre mot ou effacez les filtres.',
        'No se han encontrado días para esta búsqueda. Prueba otra palabra o borra los filtros.',
        'Keine Tage für diese Suche gefunden. Versuchen Sie ein anderes Wort oder löschen Sie die Filter.',
        'Nessun giorno trovato per questa ricerca. Prova un’altra parola o cancella i filtri.')}</p>`;
    $('da-count').textContent = L(
      `${list.length} ${list.length === 1 ? 'dag' : 'dagen'} in het archief${visible.length < list.length ? `, ${visible.length} getoond` : ''}`,
      `${list.length} ${list.length === 1 ? 'day' : 'days'} in the archive${visible.length < list.length ? `, ${visible.length} shown` : ''}`,
      `${list.length} ${list.length === 1 ? 'jour' : 'jours'} dans les archives${visible.length < list.length ? `, ${visible.length} affichés` : ''}`,
      `${list.length} ${list.length === 1 ? 'día' : 'días'} en el archivo${visible.length < list.length ? `, ${visible.length} mostrados` : ''}`,
      `${list.length} ${list.length === 1 ? 'Tag' : 'Tage'} im Archiv${visible.length < list.length ? `, ${visible.length} angezeigt` : ''}`,
      `${list.length} ${list.length === 1 ? 'giorno' : 'giorni'} nell’archivio${visible.length < list.length ? `, ${visible.length} mostrati` : ''}`);
    $('da-more').hidden = visible.length >= list.length;
  };

  fillOptions();
  render();
  for (const id of ['da-zoek', 'da-maand', 'da-land', 'da-cat']) {
    $(id).addEventListener('input', () => { shown = PAGE; render(); });
    $(id).addEventListener('change', () => { shown = PAGE; render(); });
  }
  $('da-more').addEventListener('click', () => { shown += PAGE; render(); });
}
