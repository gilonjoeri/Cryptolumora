/* CryptoLumora — startpagina / home page */
{
  const CB = window.CB, esc = CB.esc, L = CB.L;
  const newsPage = CB.P.news, archPage = CB.P.archive;

  // Weekoverzicht
  const wk = CB.news()[0];
  // Eigen pagina van deze week; bestaat die nog niet (site nog niet herbouwd), dan de nieuwspagina.
  const weekPage = wk ? (window.CB_WEEKS || {})[`week-${wk.week}-${wk.jaar}`] || newsPage : newsPage;
  const WK = L('Week', 'Week', 'Semaine', 'Semana', 'Woche', 'Settimana');
  const renderWeek = () => {
    document.getElementById('week-cards').innerHTML = wk.items.filter(CB.forMe).slice(0, 6).map(it =>
      `<a class="card ncard" href="${weekPage}#${CB.slug(it.titel)}"><span class="tag ${esc(it.cat)}">${esc(CB.cat(it.cat))}</span>${it.land ? `<span class="tag land">${esc(CB.landName(it.land))}</span>` : ''}<h3>${esc(it.titel)}</h3><p>${esc(it.waarom)}</p></a>`).join('');
  };
  if (wk) {
    document.querySelector('#hero-pill span').textContent = L(`Week ${wk.week} · ${wk.periode}: het overzicht staat online`, `Week ${wk.week} · ${wk.periode}: the round-up is live`, `Semaine ${wk.week} · ${wk.periode} : le résumé est en ligne`, `Semana ${wk.week} · ${wk.periode}: el resumen ya está publicado`, `Woche ${wk.week} · ${wk.periode}: der Überblick ist online`, `Settimana ${wk.week} · ${wk.periode}: il riepilogo è online`);
    document.getElementById('week-k').textContent = `${WK} ${wk.week} · ${wk.periode}`;
    document.getElementById('week-h').textContent = wk.titel;
    document.getElementById('week-kort').textContent = wk.kort;
    document.getElementById('week-figs').innerHTML = wk.cijfers.map(c =>
      `<div class="fig"><small>${esc(c.label)}</small><b>${esc(c.waarde)}</b><span>${esc(c.sub)}</span></div>`).join('');
    document.getElementById('hero-pill').href = weekPage;
    renderWeek();
    document.addEventListener('cb:country', renderWeek);
  }

  // Het jaar 2026 in maandbalken
  const ar = window.CB_ARCHIEF;
  const yr = document.getElementById('year-bars');
  if (ar && yr) {
    const months = [...ar.maanden].reverse();
    const max = Math.max(...months.map(m => Math.abs(m.btc)));
    const MN = L(['jan', 'feb', 'mrt', 'apr', 'mei', 'jun', 'jul', 'aug', 'sep', 'okt', 'nov', 'dec'], ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'], ['janv.', 'févr.', 'mars', 'avr.', 'mai', 'juin', 'juil.', 'août', 'sept.', 'oct.', 'nov.', 'déc.'], ['ene', 'feb', 'mar', 'abr', 'may', 'jun', 'jul', 'ago', 'sep', 'oct', 'nov', 'dic'], ['Jan', 'Feb', 'Mär', 'Apr', 'Mai', 'Jun', 'Jul', 'Aug', 'Sep', 'Okt', 'Nov', 'Dez'], ['gen', 'feb', 'mar', 'apr', 'mag', 'giu', 'lug', 'ago', 'set', 'ott', 'nov', 'dic']);
    yr.innerHTML = months.map(m => {
      const h = Math.max(3, Math.abs(m.btc) / max * 100), up = m.btc >= 0;
      return `<a class="yb" href="${archPage}#m-${esc(m.id)}" title="${esc(m.naam)}: ${esc(m.titel)}">
        <span class="col"><span class="u">${up ? `<b>+${m.btc}%</b><i style="height:${h}%"></i>` : ''}</span><span class="d">${up ? '' : `<i style="height:${h}%"></i><b>−${Math.abs(m.btc)}%${m.lopend ? '*' : ''}</b>`}</span></span>
        <span class="m">${MN[+m.id.slice(5) - 1]}</span></a>`;
    }).join('');
  }

  // Marktkaart
  const pick = ['bitcoin', 'ethereum', 'solana', 'ripple', 'binancecoin', 'dogecoin'];
  CB.market().then(m => {
    let list = pick.map(id => m.coins.find(c => c.id === id)).filter(Boolean);
    if (list.length < 6) list = list.concat(m.coins.filter(c => !list.includes(c)).slice(0, 6 - list.length));
    document.getElementById('mk-rows').innerHTML = list.map(c => `
      <div class="mrow">
        <div class="coin">${CB.coinIcon(c, m.live)}<span>${esc(c.name)}<br><small>${esc(c.sym)}</small></span></div>
        <div class="sp">${CB.spark(c.spark, (c.ch7 ?? 0) >= 0)}</div>
        <div class="r"><b>${CB.eur(c.price)}</b>${m.live ? CB.pct(c.ch24) : `<span class="muted">${L('indicatief', 'indicative', 'indicatif', 'indicativo', 'Richtwert', 'indicativo')}</span>`}</div>
      </div>`).join('');
    const live = document.getElementById('mk-live');
    live.classList.toggle('on', m.live);
    live.lastChild.textContent = m.live ? 'Live' : L('Momentopname', 'Snapshot', 'Instantané', 'Instantánea', 'Momentaufnahme', 'Istantanea');
    document.getElementById('mk-note').textContent = m.live ? L('Bron: CoinGecko · 24 uur', 'Source: CoinGecko · 24 hours', 'Source : CoinGecko · 24 heures', 'Fuente: CoinGecko · 24 horas', 'Quelle: CoinGecko · 24 Stunden', 'Fonte: CoinGecko · 24 ore') : `${L('Stand', 'As of', 'Situation au', 'A fecha de', 'Stand', 'Aggiornato al')} ${(CB.lang === 'nl' ? m.snap?.datum : m.snap?.['datum_' + CB.lang]) || m.snap?.datum || ''}`;
  });
}
