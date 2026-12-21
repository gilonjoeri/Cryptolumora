/* CryptoLumora — archief 2026 / 2026 archive */
{
  const CB = window.CB, esc = CB.esc, L = CB.L, $ = id => document.getElementById(id);
  const ar = window.CB_ARCHIEF || { maanden: [] };
  const ALL = L('Alles', 'All', 'Tout', 'Todo', 'Alle', 'Tutte');
  const MN = L(['jan', 'feb', 'mrt', 'apr', 'mei', 'jun', 'jul', 'aug', 'sep', 'okt', 'nov', 'dec'], ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'], ['janv.', 'févr.', 'mars', 'avr.', 'mai', 'juin', 'juil.', 'août', 'sept.', 'oct.', 'nov.', 'déc.'], ['ene', 'feb', 'mar', 'abr', 'may', 'jun', 'jul', 'ago', 'sep', 'oct', 'nov', 'dic'], ['Jan', 'Feb', 'Mär', 'Apr', 'Mai', 'Jun', 'Jul', 'Aug', 'Sep', 'Okt', 'Nov', 'Dez'], ['gen', 'feb', 'mar', 'apr', 'mag', 'giu', 'lug', 'ago', 'set', 'ott', 'nov', 'dic']);
  let filter = ALL;

  const months = [...ar.maanden].reverse();
  const max = Math.max(...months.map(m => Math.abs(m.btc)), 1);
  $('a-bars').innerHTML = months.map(m => {
    const h = Math.max(3, Math.abs(m.btc) / max * 100), up = m.btc >= 0;
    return `<a class="yb" href="#m-${esc(m.id)}" title="${esc(m.naam)}: ${esc(m.titel)}">
      <span class="col"><span class="u">${up ? `<b>+${m.btc}%</b><i style="height:${h}%"></i>` : ''}</span><span class="d">${up ? '' : `<i style="height:${h}%"></i><b>−${Math.abs(m.btc)}%${m.lopend ? '*' : ''}</b>`}</span></span>
      <span class="m">${MN[+m.id.slice(5) - 1]}</span></a>`;
  }).join('');
  $('a-toc').innerHTML = ar.maanden.map(m => `<a href="#m-${esc(m.id)}">${esc(m.naam)}</a>`).join('');
  $('a-noot').textContent = ar.noot || '';

  const cats = [ALL, ...new Set(ar.maanden.flatMap(m => m.items.map(i => i.cat)))];
  const draw = () => {
    $('a-filters').innerHTML = cats.map(c => `<button type="button" aria-pressed="${c === filter}" data-c="${esc(c)}">${esc(c === ALL ? c : CB.cat(c))}</button>`).join('');
    $('a-filters').querySelectorAll('button').forEach(b => b.onclick = () => { filter = b.dataset.c; draw(); });
    $('a-list').innerHTML = ar.maanden.map((m, i) => {
      const items = m.items.filter(it => CB.forMe(it) && (filter === ALL || it.cat === filter));
      const up = m.btc >= 0;
      return `<section class="month" id="m-${esc(m.id)}">
        <div class="mhead"><h2>${esc(m.naam)}</h2><span class="badge ${up ? 'pos' : 'neg'}">Bitcoin ${up ? '+' : '−'}${Math.abs(m.btc)}%${m.lopend ? L(' (tot 19 dec.)', ' (to 19 Dec)', ' (au 19 déc.)', ' (hasta el 19 dic.)', ' (bis 19. Dez.)', ' (fino al 19 dic.)') : ''}</span></div>
        <h3 class="t">${esc(m.titel)}</h3>
        <p class="kort">${esc(m.kort)}</p>
        ${items.length ? `<div class="mitems">${items.map(it => `<div class="card">
          <span class="tag ${esc(it.cat)}">${esc(CB.cat(it.cat))}</span>${it.land ? `<span class="tag land">${esc(CB.landName(it.land))}</span>` : ''}
          <h4>${esc(it.titel)}</h4>
          <p>${esc(it.tekst)}</p>
          <div class="src">${L('Bronnen', 'Sources', 'Sources', 'Fuentes', 'Quellen', 'Fonti')}: ${it.bronnen.map(b => `<a href="${esc(b.url)}" target="_blank" rel="noopener">${esc(b.naam)}</a>`).join(' · ')}</div>
        </div>`).join('')}</div>` : `<p class="muted small">${L('Geen berichten in deze categorie.', 'No stories in this category.', 'Aucun article dans cette catégorie.', 'No hay noticias en esta categoría.', 'Keine Meldungen in dieser Kategorie.', 'Nessuna notizia in questa categoria.')}</p>`}
        ${m.lopend ? `<p style="margin-top:12px"><a class="btn ghost" href="${CB.P.news}">${L('Lees het weekoverzicht', 'Read the weekly round-up', 'Lire le résumé de la semaine', 'Leer el resumen semanal', 'Zum Wochenüberblick', 'Leggi il riepilogo settimanale')}</a></p>` : ''}
      </section>` + ((i + 1) % 3 === 0 && i < ar.maanden.length - 1 ? '<div class="ad" data-slot="content"></div>' : '');
    }).join('');
    CB.fillAds($('a-list'));
  };
  draw();
  document.addEventListener('cb:country', draw);
  const first = document.getElementById(decodeURIComponent(location.hash.slice(1)));
  if (first) setTimeout(() => first.scrollIntoView(), 50);

  addEventListener('claude:export', e => e.detail.setRows('#a-list', ar.maanden.flatMap(m => m.items.map(it => ({
    [L('Maand', 'Month', 'Mois', 'Mes', 'Monat', 'Mese')]: m.naam, [L('Bitcoin in de maand', 'Bitcoin that month', 'Bitcoin sur le mois', 'Bitcoin en el mes', 'Bitcoin im Monat', 'Bitcoin nel mese')]: `${m.btc}%`, [L('Categorie', 'Category', 'Catégorie', 'Categoría', 'Kategorie', 'Categoria')]: CB.cat(it.cat),
    [L('Titel', 'Title', 'Titre', 'Título', 'Titel', 'Titolo')]: it.titel, [L('Tekst', 'Text', 'Texte', 'Texto', 'Text', 'Testo')]: it.tekst, [L('Bronnen', 'Sources', 'Sources', 'Fuentes', 'Quellen', 'Fonti')]: it.bronnen.map(b => `${b.naam}: ${b.url}`).join(' | ')
  })))));
}
