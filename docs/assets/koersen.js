/* CryptoLumora — koersenpagina / prices page */
{
  const CB = window.CB, esc = CB.esc, L = CB.L, $ = id => document.getElementById(id);
  let fav = new Set(CB.store.get('cb-fav', ['bitcoin', 'ethereum']));
  let view = 'all', data = { coins: [] };

  const sorters = {
    cap: (a, b) => (b.cap ?? 0) - (a.cap ?? 0),
    ch24: (a, b) => (b.ch24 ?? -1e9) - (a.ch24 ?? -1e9),
    ch24a: (a, b) => (a.ch24 ?? 1e9) - (b.ch24 ?? 1e9),
    ch7: (a, b) => (b.ch7 ?? -1e9) - (a.ch7 ?? -1e9),
    price: (a, b) => (b.price ?? 0) - (a.price ?? 0),
    name: (a, b) => a.name.localeCompare(b.name, CB.loc)
  };

  const draw = () => {
    const q = $('k-zoek').value.trim().toLowerCase();
    const rank = new Map(data.coins.map((c, i) => [c.id, i + 1]));
    let list = data.coins.filter(c => !q || c.name.toLowerCase().includes(q) || c.sym.toLowerCase().includes(q));
    if (view === 'fav') list = list.filter(c => fav.has(c.id));
    list = [...list].sort(sorters[$('k-sort').value] || sorters.cap);
    $('t-fav').textContent = `${L('Volglijst', 'Watchlist', 'Ma liste', 'Mi lista', 'Merkliste', 'Preferiti')} (${data.coins.filter(c => fav.has(c.id)).length})`;
    if (!list.length) {
      $('k-body').innerHTML = `<tr><td colspan="8" class="muted">${view === 'fav'
        ? L('Je volglijst is leeg. Klik op een ster bij een munt om ze toe te voegen.', 'Your watchlist is empty. Click a star next to a coin to add it.', 'Votre liste est vide. Cliquez sur l\'étoile d\'une crypto pour l\'ajouter.', 'Tu lista está vacía. Pulsa la estrella de una moneda para añadirla.', 'Ihre Merkliste ist leer. Klicken Sie auf einen Stern neben einer Coin, um sie hinzuzufügen.', 'La tua lista è vuota. Clicca sulla stella accanto a una moneta per aggiungerla.')
        : L('Geen munt gevonden met die zoekterm.', 'No coin found for that search.', 'Aucune crypto trouvée pour cette recherche.', 'No se ha encontrado ninguna moneda con esa búsqueda.', 'Keine Coin zu diesem Suchbegriff gefunden.', 'Nessuna moneta trovata con questa ricerca.')}</td></tr>`;
      return;
    }
    $('k-body').innerHTML = list.map(c => `<tr>
      <td><button class="star" type="button" data-id="${esc(c.id)}" aria-pressed="${fav.has(c.id)}" aria-label="${esc(c.name)} ${fav.has(c.id) ? L('uit volglijst halen', 'remove from watchlist', 'retirer de ma liste', 'quitar de mi lista', 'von der Merkliste entfernen', 'rimuovi dai preferiti') : L('aan volglijst toevoegen', 'add to watchlist', 'ajouter à ma liste', 'añadir a mi lista', 'zur Merkliste hinzufügen', 'aggiungi ai preferiti')}">${fav.has(c.id) ? '★' : '☆'}</button></td>
      <td class="muted">${rank.get(c.id)}</td>
      <td><div class="coin">${CB.coinIcon(c, data.live)}<span>${esc(c.name)} <small>${esc(c.sym)}</small></span></div></td>
      <td class="num"><b>${CB.eur(c.price)}</b></td>
      <td class="num">${CB.pct(c.ch24)}</td>
      <td class="num">${CB.pct(c.ch7)}</td>
      <td class="num">${CB.big(c.cap)}</td>
      <td>${CB.spark(c.spark, (c.ch7 ?? 0) >= 0) || `<span class="muted small">${L('live op je eigen domein', 'live on your own domain', 'en direct sur votre propre domaine', 'en directo en tu propio dominio', 'live auf Ihrer eigenen Domain', 'in tempo reale sul tuo dominio')}</span>`}</td>
    </tr>`).join('');
    $('k-body').querySelectorAll('.star').forEach(b => b.onclick = () => {
      const id = b.dataset.id;
      fav.has(id) ? fav.delete(id) : fav.add(id);
      CB.store.set('cb-fav', [...fav]);
      draw();
    });
  };

  const conv = () => {
    const c = data.coins.find(x => x.id === $('c-munt').value);
    const v = parseFloat(String($('c-bedrag').value).replace(',', '.'));
    if (!c || !c.price || isNaN(v)) { $('c-uit').textContent = '—'; return; }
    $('c-uit').textContent = $('c-richting').value === 'e2c'
      ? new Intl.NumberFormat(CB.loc, { maximumSignificantDigits: 6 }).format(v / c.price) + ' ' + c.sym
      : CB.eur(v * c.price);
  };

  $('k-zoek').addEventListener('input', draw);
  $('k-sort').addEventListener('change', draw);
  $('t-all').onclick = () => { view = 'all'; $('t-all').setAttribute('aria-pressed', 'true'); $('t-fav').setAttribute('aria-pressed', 'false'); draw(); };
  $('t-fav').onclick = () => { view = 'fav'; $('t-fav').setAttribute('aria-pressed', 'true'); $('t-all').setAttribute('aria-pressed', 'false'); draw(); };
  ['c-bedrag', 'c-munt', 'c-richting'].forEach(id => $(id).addEventListener('input', conv));

  CB.market().then(m => {
    data = m;
    $('k-src').innerHTML = CB.sourceNote(m);
    $('c-munt').innerHTML = m.coins.map(c => `<option value="${esc(c.id)}">${esc(c.name)} (${esc(c.sym)})</option>`).join('');
    draw(); conv();
    if (!m.live) $('s-cap2').textContent = L('live op je eigen domein', 'live on your own domain', 'en direct sur votre propre domaine', 'en directo en tu propio dominio', 'live auf Ihrer eigenen Domain', 'in tempo reale sul tuo dominio');
  });
  CB.global().then(g => {
    if (!g) return;
    $('s-cap').textContent = CB.big(g.cap);
    $('s-cap2').innerHTML = `${CB.pct(g.ch)} ${L('in 24 uur', 'in 24 hours', 'sur 24 heures', 'en 24 horas', 'in 24 Stunden', 'in 24 ore')}`;
    $('s-dom').textContent = CB.num(g.btcDom) + '%';
  });
  CB.fng().then(f => {
    if (!f) { $('s-fng').textContent = L('Extreme angst (dec.)', 'Extreme fear (Dec)', 'Peur extrême (déc.)', 'Miedo extremo (dic.)', 'Extreme Angst (Dez.)', 'Paura estrema (dic.)'); $('s-fng-i').style.left = '5%'; return; }
    $('s-fng').textContent = `${f.v} · ${f.label}`;
    $('s-fng-i').style.left = f.v + '%';
  });

  addEventListener('claude:export', e => e.detail.setRows('#k-body', data.coins.map((c, i) => ({
    [L('Rang', 'Rank', 'Rang', 'Puesto', 'Rang', 'Pos.')]: i + 1, [L('Munt', 'Coin', 'Crypto', 'Moneda', 'Coin', 'Moneta')]: c.name, [L('Symbool', 'Symbol', 'Symbole', 'Símbolo', 'Symbol', 'Simbolo')]: c.sym, [L('Prijs (EUR)', 'Price (EUR)', 'Prix (EUR)', 'Precio (EUR)', 'Preis (EUR)', 'Prezzo (EUR)')]: c.price,
    [L('24 uur %', '24 hours %', '24 heures %', '24 horas %', '24 Std. %', '24 ore %')]: c.ch24 ?? '', [L('7 dagen %', '7 days %', '7 jours %', '7 días %', '7 Tage %', '7 giorni %')]: c.ch7 ?? '', [L('Marktwaarde', 'Market cap', 'Capitalisation', 'Capitalización', 'Marktkapitalisierung', 'Capitalizzazione')]: c.cap ?? '',
    [L('Volglijst', 'Watchlist', 'Ma liste', 'Mi lista', 'Merkliste', 'Preferiti')]: fav.has(c.id) ? L('ja', 'yes', 'oui', 'sí', 'ja', 'sì') : L('nee', 'no', 'non', 'no', 'nein', 'no')
  }))));
}
