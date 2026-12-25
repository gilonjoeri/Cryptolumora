/* CryptoLumora — nieuwspagina / news page */
{
  const CB = window.CB, esc = CB.esc, L = CB.L, weeks = CB.news();
  const $ = id => document.getElementById(id);
  const wkId = w => `week-${w.week}-${w.jaar}`;
  const ALL = L('Alles', 'All', 'Tout', 'Todo', 'Alle', 'Tutte');
  const WK = L('Week', 'Week', 'Semaine', 'Semana', 'Woche', 'Settimana');
  let filter = ALL;

  /* Meters in de cijferkaders (puur visueel, afgeleid uit de bestaande teksten) */
  const meter = c => {
    const label = String(c.label || ''), waarde = String(c.waarde || ''), sub = String(c.sub || '');
    if (/fear|greed/i.test(waarde + ' ' + sub) || /^(sentiment|stimmung|sentimiento)$/i.test(label.trim())) {
      const m = waarde.match(/\b(\d{1,3})\b/);
      if (!m) return '';
      const v = Math.max(0, Math.min(100, Number(m[1])));
      return `<div class="meter gauge" aria-hidden="true"><i style="left:${v}%"></i></div>`;
    }
    const m = sub.match(/([+\u2212-])\s?(\d+(?:[.,]\d+)?)\s?%/);
    if (!m) return '';
    const p = parseFloat(m[2].replace(',', '.')) * (m[1] === '+' ? 1 : -1);
    const w = Math.min(Math.abs(p), 10) / 10 * 50;
    const left = p >= 0 ? 50 : 50 - w;
    return `<div class="meter delta" aria-hidden="true"><i class="${p >= 0 ? 'up' : 'down'}" style="left:${left}%;width:${w}%"></i></div>`;
  };
  const fig = c => `<div><small>${esc(c.label)}</small><b>${esc(c.waarde)}</b><span>${esc(c.sub)}</span>${meter(c)}</div>`;

  const pickWeek = () => {
    const h = decodeURIComponent(location.hash.slice(1));
    return weeks.find(w => wkId(w) === h) || weeks.find(w => w.items.some(it => CB.slug(it.titel) === h)) || weeks[0];
  };

  const renderDaily = () => {
    const d = window.CB_DAG, wrap = $('d-wrap');
    if (!d || !wrap) return;
    wrap.hidden = false;
    const vandaag = L('Vandaag', 'Today', 'Aujourd’hui', 'Hoy', 'Heute', 'Oggi');
    $('d-k').innerHTML = /^\d{4}-\d{2}-\d{2}$/.test(d.iso || '')
      ? `${esc(vandaag)} · <time datetime="${esc(d.iso)}">${esc(d.datum)}</time>`
      : esc(`${vandaag} · ${d.datum}`);
    /* Structured data: vertelt Google expliciet dat dit de dagupdate van
       deze datum is (alleen met een geldige iso-datum uit de data). */
    if (/^\d{4}-\d{2}-\d{2}$/.test(d.iso || '') && !document.getElementById('d-ld')) {
      const lang = document.documentElement.lang || 'en';
      const ld = document.createElement('script');
      ld.type = 'application/ld+json'; ld.id = 'd-ld';
      ld.textContent = JSON.stringify({
        '@context': 'https://schema.org', '@type': 'NewsArticle',
        headline: d.titel, description: d.kort, inLanguage: lang,
        datePublished: d.iso, dateModified: d.iso,
        author: { '@type': 'Organization', name: 'CryptoLumora', url: 'https://www.cryptolumora.com/' },
        publisher: { '@type': 'Organization', name: 'CryptoLumora', url: 'https://www.cryptolumora.com/',
          logo: { '@type': 'ImageObject', url: 'https://www.cryptolumora.com/assets/icon-512.png' } },
        image: `https://www.cryptolumora.com/assets/og-image-${lang}.jpg`,
        mainEntityOfPage: location.href.split('#')[0], isAccessibleForFree: true
      });
      document.head.appendChild(ld);
    }
    $('d-h').textContent = d.titel;
    $('d-kort').textContent = d.kort;
    $('d-figs').innerHTML = (d.cijfers || []).map(fig).join('');
    $('d-list').innerHTML = (d.items || []).filter(CB.forMe).map(it => `<article class="art">
        <span class="tag ${esc(it.cat)}">${esc(CB.cat(it.cat))}</span>${it.land ? `<span class="tag land">${esc(CB.landName(it.land))}</span>` : ''}
        <h2>${esc(it.titel)}</h2>
        <p>${esc(it.tekst)}</p>
        <div class="why"><b>${L('Wat betekent dit voor jou?', 'What does this mean for you?', 'Qu’est-ce que cela signifie pour vous ?', '¿Qué significa para ti?', 'Was bedeutet das für Sie?', 'Cosa significa per te?')}</b>${esc(it.waarom)}</div>
        <div class="src">${L('Bronnen', 'Sources', 'Sources', 'Fuentes', 'Quellen', 'Fonti')}: ${it.bronnen.map(b => `<a href="${esc(b.url)}" target="_blank" rel="noopener">${esc(b.naam)}</a>`).join(' · ')}</div>
      </article>`).join('');
  };

  const render = () => {
    renderDaily();
    const w = pickWeek();
    if (!w) { $('n-list').innerHTML = `<p>${L('Nog geen weekoverzicht beschikbaar.', 'No weekly round-up available yet.', 'Pas encore de résumé hebdomadaire.', 'Todavía no hay resumen semanal.', 'Noch kein Wochenüberblick verfügbar.', 'Nessun riepilogo settimanale disponibile.')}</p>`; return; }
    $('n-k').textContent = `${WK} ${w.week} · ${w.periode} · ${L('gepubliceerd', 'published', 'publié le', 'publicado el', 'veröffentlicht am', 'pubblicato il')} ${w.gepubliceerd}`;
    $('n-h').textContent = w.titel;
    $('n-kort').textContent = w.kort;
    $('n-figs').innerHTML = (w.cijfers || []).map(fig).join('');

    const mine = w.items.filter(CB.forMe);
    const cats = [ALL, ...new Set(mine.map(i => i.cat))];
    if (!cats.includes(filter)) filter = ALL;
    $('n-filters').innerHTML = cats.map(c => `<button type="button" aria-pressed="${c === filter}" data-c="${esc(c)}">${esc(c === ALL ? c : CB.cat(c))}</button>`).join('');
    $('n-filters').querySelectorAll('button').forEach(b => b.onclick = () => { filter = b.dataset.c; render(); });

    const items = mine.filter(i => filter === ALL || i.cat === filter);
    const base = CB.canon().split('#')[0];
    const copyTxt = L('Link naar dit bericht kopiëren', 'Copy link to this story', 'Copier le lien vers cet article', 'Copiar el enlace a esta noticia', 'Link zu dieser Meldung kopieren', 'Copia il link a questa notizia');
    $('n-list').innerHTML = items.map((it, i) => {
      const id = CB.slug(it.titel);
      const art = `<article class="art" id="${esc(id)}">
        <span class="tag ${esc(it.cat)}">${esc(CB.cat(it.cat))}</span>${it.land ? `<span class="tag land">${esc(CB.landName(it.land))}</span>` : ''}
        <h2>${esc(it.titel)}</h2>
        <p>${esc(it.tekst)}</p>
        <div class="why"><b>${L('Wat betekent dit voor jou?', 'What does this mean for you?', 'Qu\'est-ce que cela signifie pour vous ?', '¿Qué significa para ti?', 'Was bedeutet das für Sie?', 'Cosa significa per te?')}</b>${esc(it.waarom)}</div>
        <div class="src">${L('Bronnen', 'Sources', 'Sources', 'Fuentes', 'Quellen', 'Fonti')}: ${it.bronnen.map(b => `<a href="${esc(b.url)}" target="_blank" rel="noopener">${esc(b.naam)}</a>`).join(' · ')}</div>
        <div class="mini"><button type="button" data-copy="${esc(base + '#' + id)}">${copyTxt}</button></div>
      </article>`;
      return art + ((i === 2 || i === 6) && i < items.length - 1 ? '<div class="ad" data-slot="content"></div>' : '');
    }).join('');
    CB.fillAds($('n-list'));
    $('n-list').querySelectorAll('[data-copy]').forEach(b => b.onclick = async () => {
      try { await navigator.clipboard.writeText(b.dataset.copy); b.textContent = L('Link gekopieerd!', 'Link copied!', 'Lien copié !', '¡Enlace copiado!', 'Link kopiert!', 'Link copiato!'); }
      catch (e) { b.textContent = b.dataset.copy; }
      setTimeout(() => b.textContent = copyTxt, 2500);
    });

    $('n-agenda').innerHTML = (w.agenda || []).filter(CB.forMe).map(a => `<li><b>${esc(a.datum)}</b><span>${esc(a.tekst)}</span></li>`).join('');
    $('n-archive').innerHTML = weeks.map(x => `<a href="#${wkId(x)}"${x === w ? ' aria-current="true"' : ''}>${WK} ${x.week} · ${esc(x.periode)}</a>`).join('')
      + `<a href="${CB.P.archive}">${L('Het cryptojaar 2026, maand per maand', 'The 2026 crypto year, month by month', 'L\'année crypto 2026, mois par mois', 'El año cripto 2026, mes a mes', 'Das Krypto-Jahr 2026, Monat für Monat', 'L\'anno cripto 2026, mese per mese')} &rarr;</a>`;
    document.title = L(`Cryptonieuws week ${w.week} (${w.periode}) | CryptoLumora`, `Crypto news week ${w.week} (${w.periode}) | CryptoLumora`, `Actualité crypto semaine ${w.week} (${w.periode}) | CryptoLumora`, `Noticias cripto semana ${w.week} (${w.periode}) | CryptoLumora`, `Krypto-News Woche ${w.week} (${w.periode}) | CryptoLumora`, `Notizie cripto settimana ${w.week} (${w.periode}) | CryptoLumora`);
  };

  render();
  document.addEventListener('cb:country', render);
  addEventListener('hashchange', () => { render(); document.getElementById(decodeURIComponent(location.hash.slice(1)))?.scrollIntoView(); });
  const first = document.getElementById(decodeURIComponent(location.hash.slice(1)));
  if (first) setTimeout(() => first.scrollIntoView(), 50);

  addEventListener('claude:export', e => e.detail.setRows('#n-list', weeks.flatMap(w => w.items.map(it => ({
    Week: `${w.week} (${w.periode})`, [L('Categorie', 'Category', 'Catégorie', 'Categoría', 'Kategorie', 'Categoria')]: CB.cat(it.cat), [L('Titel', 'Title', 'Titre', 'Título', 'Titel', 'Titolo')]: it.titel, [L('Samenvatting', 'Summary', 'Résumé', 'Resumen', 'Zusammenfassung', 'Sintesi')]: it.tekst,
    [L('Wat betekent dit', 'What it means', 'Ce que cela signifie', 'Qué significa', 'Was es bedeutet', 'Cosa significa')]: it.waarom, [L('Bronnen', 'Sources', 'Sources', 'Fuentes', 'Quellen', 'Fonti')]: it.bronnen.map(b => `${b.naam}: ${b.url}`).join(' | ')
  })))));
}
