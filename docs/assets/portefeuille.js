/* CryptoLumora — portefeuille opvolgen / portfolio tracker (alles lokaal in de browser) */
{
  const CB = window.CB, esc = CB.esc, L = CB.L, $ = id => document.getElementById(id);
  const KEY = 'cb-pf-v1';
  const VOORBEELD = [
    { id: 'bitcoin', sym: 'BTC', name: 'Bitcoin', n: 0.05, p: 60000 },
    { id: 'ethereum', sym: 'ETH', name: 'Ethereum', n: 1, p: 2400 },
    { id: 'dogecoin', sym: 'DOGE', name: 'Dogecoin', n: 2000, p: 0.12 },
    { id: 'polkadot', sym: 'DOT', name: 'Polkadot', n: 100, p: 3.5 }
  ];
  const MEME = new Set(['dogecoin', 'shiba-inu', 'pepe', 'bonk', 'dogwifcoin', 'floki', 'official-trump', 'brett', 'popcat', 'mog-coin']);
  const STABLE = new Set(['tether', 'usd-coin', 'dai', 'euro-coin', 'first-digital-usd', 'ethena-usde', 'usds', 'paypal-usd']);

  let saved = CB.store.get(KEY, null);
  let isSample = saved === null;
  let pos = saved?.pos || VOORBEELD.map(x => ({ ...x }));
  let editIdx = -1, lastDeleted = null, market = { coins: [], live: false };
  $('p-totaal').value = saved?.totaal || '';

  const save = () => { if (!isSample) CB.store.set(KEY, { pos, totaal: $('p-totaal').value }); };
  const priceOf = id => market.coins.find(c => c.id === id)?.price;
  const rankOf = id => market.coins.findIndex(c => c.id === id);
  const num = v => parseFloat(String(v).replace(',', '.'));
  const fmtN = v => new Intl.NumberFormat(CB.loc, { maximumFractionDigits: 8 }).format(v);

  const draw = () => {
    $('p-sample').classList.toggle('show', isSample);
    let waarde = 0, inleg = 0, known = 0;
    const rows = pos.map((h, i) => {
      const pr = priceOf(h.id);
      const w = pr != null ? pr * h.n : null;
      const cost = h.p * h.n;
      inleg += cost;
      if (w != null) { waarde += w; known += cost; }
      const wv = w != null ? w - cost : null;
      return { h, i, pr, w, cost, wv };
    });
    $('p-body').innerHTML = rows.length ? rows.map(r => `<tr>
      <td><div class="coin">${CB.coinIcon({ sym: r.h.sym, img: market.coins.find(c => c.id === r.h.id)?.img }, market.live)}<span>${esc(r.h.name)} <small>${esc(r.h.sym)}</small></span></div></td>
      <td class="num">${fmtN(r.h.n)}</td>
      <td class="num">${CB.eur(r.h.p)}</td>
      <td class="num">${r.pr != null ? CB.eur(r.pr) : `<span class="muted">${L('geen koers', 'no price', 'pas de cours', 'sin precio', 'kein Kurs', 'nessun prezzo')}</span>`}</td>
      <td class="num"><b>${r.w != null ? CB.eur(r.w) : '—'}</b></td>
      <td class="num">${r.wv != null ? `<span class="${r.wv >= 0 ? 'up' : 'down'}">${r.wv >= 0 ? '+' : ''}${CB.eur(r.wv)}</span><br>${CB.pct(r.wv / r.cost * 100)}` : '—'}</td>
      <td><button type="button" data-e="${r.i}">${L('Bewerken', 'Edit', 'Modifier', 'Editar', 'Bearbeiten', 'Modifica')}</button> <button type="button" data-d="${r.i}">${L('Verwijderen', 'Remove', 'Supprimer', 'Eliminar', 'Entfernen', 'Elimina')}</button></td>
    </tr>`).join('') : `<tr><td colspan="7" class="muted">${L('Nog geen munten. Voeg je eerste positie toe met het formulier hierboven.', 'No coins yet. Add your first holding with the form above.', 'Aucune crypto pour l\'instant. Ajoutez votre première position avec le formulaire ci-dessus.', 'Todavía no hay monedas. Añade tu primera posición con el formulario de arriba.', 'Noch keine Coins. Fügen Sie Ihre erste Position mit dem Formular oben hinzu.', 'Ancora nessuna moneta. Aggiungi la prima posizione con il modulo qui sopra.')}</td></tr>`;

    const wvTot = waarde - known;
    $('p-waarde').textContent = CB.eur(waarde, { dec: 2 });
    $('p-inleg').textContent = CB.eur(inleg, { dec: 2 });
    $('p-wv').innerHTML = pos.length ? `${wvTot >= 0 ? '+' : ''}${CB.eur(wvTot, { dec: 2 })}` : '—';
    $('p-wv').className = wvTot >= 0 ? 'up' : 'down';
    $('p-stress').textContent = pos.length ? `${CB.eur(waarde * 0.4, { dec: 0 })}` : '—';

    // Verdeling
    const parts = rows.filter(r => r.w).map(r => ({ sym: r.h.sym, id: r.h.id, pct: r.w / waarde * 100 })).sort((a, b) => b.pct - a.pct);
    $('p-alloc').innerHTML = parts.length ? parts.map(p => `<div class="row${p.pct > 50 ? ' hot' : ''}"><b>${esc(p.sym)}</b><div class="track"><div class="fill" style="width:${p.pct.toFixed(1)}%"></div></div><span class="num">${p.pct.toFixed(0)}%</span></div>`).join('')
      : `<p class="muted small">${L('Voeg munten toe om je verdeling te zien.', 'Add coins to see your allocation.', 'Ajoutez des cryptos pour voir votre répartition.', 'Añade monedas para ver tu reparto.', 'Fügen Sie Coins hinzu, um Ihre Aufteilung zu sehen.', 'Aggiungi monete per vedere la ripartizione.')}</p>`;

    // Spreidingscheck
    const c = [];
    if (!parts.length) c.push(['o', L('Nog niets te controleren', 'Nothing to check yet', 'Rien à vérifier pour l\'instant', 'Nada que revisar todavía', 'Noch nichts zu prüfen', 'Ancora niente da controllare'), L('Voeg posities toe om je spreiding te laten nakijken.', 'Add holdings to have your diversification checked.', 'Ajoutez des positions pour faire vérifier votre diversification.', 'Añade posiciones para revisar tu diversificación.', 'Fügen Sie Positionen hinzu, um Ihre Streuung prüfen zu lassen.', 'Aggiungi posizioni per controllare la diversificazione.')]);
    else {
      const top = parts[0];
      if (parts.length === 1) c.push(['r', L('Alles zit in één munt', 'Everything is in one coin', 'Tout est dans une seule crypto', 'Todo está en una sola moneda', 'Alles steckt in einer Coin', 'È tutto in una sola moneta'), L(`Je hele cryptoportefeuille bestaat uit ${top.sym}. Als die munt instort, verlies je alles tegelijk.`, `Your whole crypto portfolio is ${top.sym}. If that coin collapses, you lose everything at once.`, `Tout votre portefeuille crypto est en ${top.sym}. Si cette crypto s\'effondre, vous perdez tout d\'un coup.`, `Toda tu cartera cripto está en ${top.sym}. Si esa moneda se hunde, lo pierdes todo a la vez.`, `Ihr ganzes Krypto-Portfolio besteht aus ${top.sym}. Bricht diese Coin ein, verlieren Sie alles auf einmal.`, `Tutto il tuo portafoglio cripto è in ${top.sym}. Se quella moneta crolla, perdi tutto in una volta.`)]);
      else if (top.pct > 50) c.push(['r', L(`Meer dan de helft zit in ${top.sym}`, `More than half is in ${top.sym}`, `Plus de la moitié est en ${top.sym}`, `Más de la mitad está en ${top.sym}`, `Mehr als die Hälfte steckt in ${top.sym}`, `Più della metà è in ${top.sym}`), L(`${top.pct.toFixed(0)}% van je cryptogeld zit in één munt. Een tegenvaller bij ${top.sym} raakt bijna je hele portefeuille.`, `${top.pct.toFixed(0)}% of your crypto money is in one coin. A setback for ${top.sym} hits almost your entire portfolio.`, `${top.pct.toFixed(0)} % de votre argent crypto est dans une seule crypto. Un revers pour ${top.sym} touche presque tout votre portefeuille.`, `El ${top.pct.toFixed(0)} % de tu dinero cripto está en una sola moneda. Un tropiezo de ${top.sym} afecta a casi toda tu cartera.`, `${top.pct.toFixed(0)} % Ihres Krypto-Geldes stecken in einer Coin. Ein Rückschlag bei ${top.sym} trifft fast Ihr ganzes Portfolio.`, `Il ${top.pct.toFixed(0)}% del tuo denaro in cripto è in una sola moneta. Un calo di ${top.sym} colpisce quasi tutto il portafoglio.`)]);
      else if (top.pct > 30) c.push(['o', L(`Grote positie in ${top.sym}`, `Large position in ${top.sym}`, `Grosse position en ${top.sym}`, `Posición grande en ${top.sym}`, `Große Position in ${top.sym}`, `Posizione ampia in ${top.sym}`), L(`${top.pct.toFixed(0)}% zit in één munt. Wees je ervan bewust hoe afhankelijk je daarvan bent.`, `${top.pct.toFixed(0)}% sits in one coin. Be aware of how much you depend on it.`, `${top.pct.toFixed(0)} % est dans une seule crypto. Mesurez bien à quel point vous en dépendez.`, `El ${top.pct.toFixed(0)} % está en una sola moneda. Ten presente cuánto dependes de ella.`, `${top.pct.toFixed(0)} % stecken in einer Coin. Machen Sie sich bewusst, wie abhängig Sie davon sind.`, `Il ${top.pct.toFixed(0)}% è in una sola moneta. Tieni presente quanto ne dipendi.`)]);
      else c.push(['g', L('Geen enkele munt domineert', 'No single coin dominates', 'Aucune crypto ne domine', 'Ninguna moneda domina', 'Keine Coin dominiert', 'Nessuna moneta domina'), L(`Je grootste positie, ${top.sym}, is ${top.pct.toFixed(0)}% van het geheel.`, `Your largest holding, ${top.sym}, is ${top.pct.toFixed(0)}% of the total.`, `Votre plus grosse position, ${top.sym}, représente ${top.pct.toFixed(0)} % du total.`, `Tu mayor posición, ${top.sym}, es el ${top.pct.toFixed(0)} % del total.`, `Ihre größte Position, ${top.sym}, macht ${top.pct.toFixed(0)} % des Ganzen aus.`, `La tua posizione più grande, ${top.sym}, è il ${top.pct.toFixed(0)}% del totale.`)]);
      const meme = parts.filter(p => MEME.has(p.id)).reduce((s, p) => s + p.pct, 0);
      if (meme > 10) c.push(['o', `${meme.toFixed(0)}% ${L('in memecoins', 'in memecoins', 'en memecoins', 'en memecoins', 'in Memecoins', 'in memecoin')}`, L('Memecoins draaien vooral op hype. Ze kunnen in dagen 80% of meer verliezen.', 'Memecoins run mostly on hype. They can lose 80% or more in days.', 'Les memecoins vivent surtout de la hype. Ils peuvent perdre 80 % ou plus en quelques jours.', 'Las memecoins viven sobre todo del bombo. Pueden perder un 80 % o más en días.', 'Memecoins leben vor allem vom Hype. Sie können in Tagen 80 % oder mehr verlieren.', 'Le memecoin vivono soprattutto di hype. Possono perdere l\'80% o più in pochi giorni.')]);
      if (market.live) {
        const small = parts.filter(p => rankOf(p.id) < 0 || rankOf(p.id) >= 20).reduce((s, p) => s + p.pct, 0);
        if (small > 30) c.push(['o', L(`${small.toFixed(0)}% in kleinere munten`, `${small.toFixed(0)}% in smaller coins`, `${small.toFixed(0)} % en petites cryptos`, `${small.toFixed(0)} % en monedas pequeñas`, `${small.toFixed(0)} % in kleineren Coins`, `${small.toFixed(0)}% in monete minori`), L('Munten buiten de top 20 zijn vaak minder liquide en kunnen sneller instorten.', 'Coins outside the top 20 are often less liquid and can collapse faster.', 'Les cryptos hors du top 20 sont souvent moins liquides et peuvent s\'effondrer plus vite.', 'Las monedas fuera del top 20 suelen ser menos líquidas y pueden hundirse más rápido.', 'Coins außerhalb der Top 20 sind oft weniger liquide und können schneller einbrechen.', 'Le monete fuori dalle prime 20 sono spesso meno liquide e possono crollare più in fretta.')]);
      }
      const st = parts.filter(p => STABLE.has(p.id)).reduce((s, p) => s + p.pct, 0);
      if (st > 0) c.push(['g', `${st.toFixed(0)}% ${L('in stablecoins', 'in stablecoins', 'en stablecoins', 'en stablecoins', 'in Stablecoins', 'in stablecoin')}`, L('Stablecoins schommelen nauwelijks tegenover de dollar, maar hangen af van de uitgever. Een dollar-stablecoin beweegt bovendien mee met de wisselkoers euro-dollar.', 'Stablecoins barely move against the dollar but depend on their issuer. A dollar stablecoin also moves with the euro-dollar exchange rate.', 'Les stablecoins bougent à peine face au dollar, mais dépendent de leur émetteur. Un stablecoin en dollars suit aussi le taux de change euro-dollar.', 'Las stablecoins apenas se mueven frente al dólar, pero dependen de su emisor. Una stablecoin en dólares también sigue el tipo de cambio euro-dólar.', 'Stablecoins schwanken kaum gegenüber dem Dollar, hängen aber vom Herausgeber ab. Ein Dollar-Stablecoin bewegt sich zudem mit dem Euro-Dollar-Kurs.', 'Le stablecoin si muovono poco rispetto al dollaro, ma dipendono dall\'emittente. Una stablecoin in dollari segue anche il cambio euro-dollaro.')]);
      const tot = num($('p-totaal').value);
      if (tot > 0) {
        const share = waarde / tot * 100;
        const hit = waarde * 0.6 / tot * 100;
        c.push([share > 20 ? 'r' : share > 10 ? 'o' : 'g', L(`Crypto is ${share.toFixed(0)}% van je vermogen`, `Crypto is ${share.toFixed(0)}% of your wealth`, `La crypto représente ${share.toFixed(0)} % de votre patrimoine`, `La cripto es el ${share.toFixed(0)} % de tu patrimonio`, `Krypto macht ${share.toFixed(0)} % Ihres Vermögens aus`, `Le cripto sono il ${share.toFixed(0)}% del tuo patrimonio`), L(`Daalt crypto met 60%, zoals bitcoin sinds oktober 2025, dan krimpt je totale vermogen met ongeveer ${hit.toFixed(0)}%. Kun je dat dragen?`, `If crypto falls 60%, as bitcoin did after October 2025, your total wealth shrinks by about ${hit.toFixed(0)}%. Can you handle that?`, `Si la crypto baisse de 60 %, comme le bitcoin depuis octobre 2025, votre patrimoine total diminue d\'environ ${hit.toFixed(0)} %. Pouvez-vous le supporter ?`, `Si la cripto cae un 60 %, como el bitcoin desde octubre de 2025, tu patrimonio total se reduce en torno a un ${hit.toFixed(0)} %. ¿Podrías soportarlo?`, `Fällt Krypto um 60 % wie Bitcoin seit Oktober 2025, schrumpft Ihr Gesamtvermögen um etwa ${hit.toFixed(0)} %. Können Sie das tragen?`, `Se le cripto calano del 60%, come il bitcoin da ottobre 2025, il tuo patrimonio totale si riduce di circa il ${hit.toFixed(0)}%. Puoi sopportarlo?`)]);
      } else {
        c.push(['o', L('Stresstest', 'Stress test', 'Test de résistance', 'Prueba de estrés', 'Stresstest', 'Stress test'), L(`Bij een daling van 60% zou je portefeuille nog ongeveer ${CB.eur(waarde * 0.4, { dec: 0 })} waard zijn. Vul je totale vermogen in om te zien wat dat voor jou betekent.`, `After a 60% fall your portfolio would be worth about ${CB.eur(waarde * 0.4, { dec: 0 })}. Enter your total wealth to see what that means for you.`, `Après une baisse de 60 %, votre portefeuille vaudrait encore environ ${CB.eur(waarde * 0.4, { dec: 0 })}. Indiquez votre patrimoine total pour voir ce que cela signifie pour vous.`, `Tras una caída del 60 %, tu cartera valdría todavía unos ${CB.eur(waarde * 0.4, { dec: 0 })}. Indica tu patrimonio total para ver qué supone para ti.`, `Nach einem Rückgang um 60 % wäre Ihr Portfolio noch etwa ${CB.eur(waarde * 0.4, { dec: 0 })} wert. Geben Sie Ihr Gesamtvermögen ein, um zu sehen, was das für Sie bedeutet.`, `Dopo un calo del 60% il tuo portafoglio varrebbe circa ${CB.eur(waarde * 0.4, { dec: 0 })}. Inserisci il tuo patrimonio totale per vedere cosa significa per te.`)]);
      }
    }
    $('p-checks').innerHTML = c.map(([k, t, d]) => `<li class="${k}"><b>${esc(t)}</b>${esc(d)}</li>`).join('');

    $('p-body').querySelectorAll('[data-d]').forEach(b => b.onclick = () => {
      const i = +b.dataset.d;
      lastDeleted = { i, h: pos[i] };
      pos.splice(i, 1); materialize(); save(); draw();
      $('p-toast-t').textContent = L(`${lastDeleted.h.name} verwijderd.`, `${lastDeleted.h.name} removed.`, `${lastDeleted.h.name} supprimé.`, `${lastDeleted.h.name} eliminada.`, `${lastDeleted.h.name} entfernt.`, `${lastDeleted.h.name} eliminata.`);
      $('p-toast').classList.add('show');
      clearTimeout(draw.t); draw.t = setTimeout(() => $('p-toast').classList.remove('show'), 6000);
    });
    $('p-body').querySelectorAll('[data-e]').forEach(b => b.onclick = () => {
      editIdx = +b.dataset.e; const h = pos[editIdx];
      ensureOption(h);
      $('f-munt').value = h.id; $('f-aantal').value = h.n; $('f-prijs').value = h.p;
      $('f-titel').textContent = L(`${h.name} bewerken`, `Edit ${h.name}`, `Modifier ${h.name}`, `Editar ${h.name}`, `${h.name} bearbeiten`, `Modifica ${h.name}`); $('f-knop').textContent = L('Opslaan', 'Save', 'Enregistrer', 'Guardar', 'Speichern', 'Salva'); $('f-annuleer').hidden = false;
      $('f-aantal').focus();
    });
  };

  const materialize = () => { if (isSample) { isSample = false; } };
  const resetForm = () => {
    editIdx = -1; $('p-form').reset();
    $('f-titel').textContent = L('Munt toevoegen', 'Add a coin', 'Ajouter une crypto', 'Añadir una moneda', 'Coin hinzufügen', 'Aggiungi una moneta'); $('f-knop').textContent = L('Toevoegen', 'Add', 'Ajouter', 'Añadir', 'Hinzufügen', 'Aggiungi'); $('f-annuleer').hidden = true;
  };
  const ensureOption = h => {
    if (![...$('f-munt').options].some(o => o.value === h.id)) $('f-munt').insertAdjacentHTML('beforeend', `<option value="${esc(h.id)}">${esc(h.name)} (${esc(h.sym)})</option>`);
  };

  $('p-form').addEventListener('submit', e => {
    e.preventDefault();
    const id = $('f-munt').value, n = num($('f-aantal').value), p = num($('f-prijs').value);
    if (!id || !(n > 0) || !(p >= 0)) return;
    const c = market.coins.find(x => x.id === id) || pos.find(x => x.id === id) || { sym: id.toUpperCase(), name: id };
    const h = { id, sym: c.sym, name: c.name, n, p };
    if (isSample) { pos = []; isSample = false; editIdx = -1; }
    if (editIdx >= 0) pos[editIdx] = h; else pos.push(h);
    save(); resetForm(); draw();
  });
  $('f-annuleer').onclick = resetForm;
  $('p-undo').onclick = () => {
    if (lastDeleted) { pos.splice(lastDeleted.i, 0, lastDeleted.h); lastDeleted = null; save(); draw(); }
    $('p-toast').classList.remove('show');
  };
  $('p-wis-vb').onclick = () => { pos = []; isSample = false; save(); draw(); };
  $('p-wis').onclick = () => {
    const lbl = L('Alles wissen', 'Clear everything', 'Tout effacer', 'Borrar todo', 'Alles löschen', 'Cancella tutto');
    if ($('p-wis').dataset.sure) { lastDeleted = null; pos = []; isSample = false; save(); draw(); $('p-wis').textContent = lbl; delete $('p-wis').dataset.sure; }
    else { $('p-wis').dataset.sure = 1; $('p-wis').textContent = L('Klik nogmaals om alles te wissen', 'Click again to clear everything', 'Cliquez à nouveau pour tout effacer', 'Pulsa otra vez para borrarlo todo', 'Zum Löschen erneut klicken', 'Clicca di nuovo per cancellare tutto'); setTimeout(() => { $('p-wis').textContent = lbl; delete $('p-wis').dataset.sure; }, 4000); }
  };
  $('p-kopie').onclick = async () => {
    const txt = L('CryptoLumora portefeuille', 'CryptoLumora portfolio', 'Portefeuille CryptoLumora', 'Cartera CryptoLumora', 'CryptoLumora-Portfolio', 'Portafoglio CryptoLumora') + '\n' + pos.map(h => `${h.name} (${h.sym}): ${fmtN(h.n)} ${L('aan', 'at', 'à', 'a', 'zu', 'a')} ${CB.eur(h.p)}`).join('\n');
    try { await navigator.clipboard.writeText(txt); $('p-kopie').textContent = L('Gekopieerd!', 'Copied!', 'Copié !', '¡Copiado!', 'Kopiert!', 'Copiato!'); }
    catch (e) { $('p-kopie').textContent = L('Kopiëren lukte niet in deze browser', 'Copying failed in this browser', 'La copie n\'a pas fonctionné dans ce navigateur', 'No se ha podido copiar en este navegador', 'Kopieren hat in diesem Browser nicht funktioniert', 'Copia non riuscita in questo browser'); }
    setTimeout(() => $('p-kopie').textContent = L('Gegevens kopiëren als back-up', 'Copy data as a backup', 'Copier les données comme sauvegarde', 'Copiar los datos como copia de seguridad', 'Daten als Sicherung kopieren', 'Copia i dati come backup'), 2500);
  };
  $('p-totaal').addEventListener('input', () => { save(); draw(); });

  CB.market().then(m => {
    market = m;
    $('f-munt').innerHTML = m.coins.map(c => `<option value="${esc(c.id)}">${esc(c.name)} (${esc(c.sym)})</option>`).join('');
    pos.forEach(ensureOption);
    $('p-src').innerHTML = CB.sourceNote(m);
    draw();
  });
  draw();

  addEventListener('claude:export', e => e.detail.setRows('#p-body', pos.map(h => ({
    [L('Munt', 'Coin', 'Crypto', 'Moneda', 'Coin', 'Moneta')]: h.name, [L('Symbool', 'Symbol', 'Symbole', 'Símbolo', 'Symbol', 'Simbolo')]: h.sym, [L('Aantal', 'Amount', 'Quantité', 'Cantidad', 'Menge', 'Quantità')]: h.n, [L('Aankoopprijs (EUR)', 'Purchase price (EUR)', 'Prix d\'achat (EUR)', 'Precio de compra (EUR)', 'Kaufpreis (EUR)', 'Prezzo di acquisto (EUR)')]: h.p, [L('Koers nu (EUR)', 'Price now (EUR)', 'Cours actuel (EUR)', 'Precio actual (EUR)', 'Kurs jetzt (EUR)', 'Prezzo attuale (EUR)')]: priceOf(h.id) ?? '', [L('Waarde (EUR)', 'Value (EUR)', 'Valeur (EUR)', 'Valor (EUR)', 'Wert (EUR)', 'Valore (EUR)')]: priceOf(h.id) != null ? priceOf(h.id) * h.n : ''
  }))));
}
