/* CryptoLumora — rekentools, checklist en zelftest / calculators, checklist and self-test */
{
  const CB = window.CB, esc = CB.esc, L = CB.L, $ = id => document.getElementById(id);
  const num = id => { const v = parseFloat(String($(id)?.value ?? '').replace(',', '.')); return isNaN(v) ? 0 : v; };
  const eur0 = v => CB.eur(v, { dec: 0 });

  /* ---------- Belastingcalculators per land (vereenvoudigde schattingen) ---------- */
  const bars = (a, b) => { const t = a + b; const p = t ? a / t * 100 : 100; $('t-bar1').style.width = p + '%'; $('t-bar2').style.width = (100 - p) + '%'; };
  const live = (ids, fn) => { ids.forEach(id => $(id)?.addEventListener('input', fn)); ids.forEach(id => $(id)?.addEventListener('change', fn)); fn(); };

  /* België 2026: 10% op gerealiseerde meerwaarden boven €10.000 per jaar (+ overgedragen vrijstelling tot €5.000) */
  if ($('t-winst')) live(['t-winst', 't-ander', 't-verlies', 't-overdracht'], () => {
    const netto = Math.max(0, num('t-winst') + num('t-ander') - num('t-verlies'));
    const vrijMax = 10000 + Math.min(5000, Math.max(0, num('t-overdracht')));
    const vrij = Math.min(netto, vrijMax), bel = netto - vrij;
    $('t-netto').textContent = eur0(netto);
    $('t-vrij').textContent = eur0(vrij);
    $('t-belastbaar').textContent = eur0(bel);
    $('t-taks').textContent = CB.eur(bel * 0.1, { dec: 2 });
    bars(vrij, bel);
  });

  /* Nederland 2026, box 3: forfaitair rendement 6,00% op beleggingen (ook crypto) en 1,28% op spaargeld (voorlopig),
     heffingsvrij vermogen €59.357 per persoon, tarief 36%. Peildatum 1 januari. */
  if ($('nl-crypto')) live(['nl-crypto', 'nl-overig', 'nl-spaar', 'nl-partner'], () => {
    const cr = Math.max(0, num('nl-crypto')), ov = Math.max(0, num('nl-overig')), sp = Math.max(0, num('nl-spaar'));
    const grond = cr + ov + sp;
    const rend = (cr + ov) * 0.06 + sp * 0.0128;
    const vrijMax = 59357 * ($('nl-partner').checked ? 2 : 1);
    const heffing = Math.max(0, grond - vrijMax);
    const voordeel = grond ? heffing * rend / grond : 0;
    const taks = voordeel * 0.36;
    $('nl-grond').textContent = eur0(grond);
    $('nl-vrij').textContent = eur0(Math.min(grond, vrijMax));
    $('nl-voordeel').textContent = eur0(voordeel);
    $('nl-taks').textContent = CB.eur(taks, { dec: 2 });
    const cryptoDeel = grond && rend ? taks * (cr * 0.06) / rend : 0;
    $('nl-aandeel').textContent = CB.eur(cryptoDeel, { dec: 2 });
    bars(Math.min(grond, vrijMax), heffing);
  });

  /* Frankrijk 2026: flat tax 31,4% (12,8% IR + 18,6% PS) op de netto meerwaarde; vrijgesteld als de verkopen
     in het jaar samen niet meer dan €305 bedragen. */
  if ($('fr-pv')) live(['fr-cessions', 'fr-pv'], () => {
    const ces = Math.max(0, num('fr-cessions')), pv = Math.max(0, num('fr-pv'));
    const exo = ces <= 305;
    const base = exo ? 0 : pv;
    $('fr-exo').textContent = exo ? L('Ja (≤ €305)', 'Yes (≤ €305)', 'Oui (≤ 305 €)', 'Sí (≤ 305 €)', 'Ja (≤ 305 €)', 'Sì (≤ 305 €)') : L('Nee', 'No', 'Non', 'No', 'Nein', 'No');
    $('fr-ir').textContent = CB.eur(base * 0.128, { dec: 2 });
    $('fr-ps').textContent = CB.eur(base * 0.186, { dec: 2 });
    $('fr-taks').textContent = CB.eur(base * 0.314, { dec: 2 });
    bars(pv - base, base);
  });

  /* Spanje 2026: spaarbasis (base del ahorro) 19% tot €6.000, 21% tot €50.000, 23% tot €200.000,
     27% tot €300.000 en 30% daarboven. Cryptowinst komt bovenop ander spaarinkomen. */
  if ($('es-gan')) {
    const SCALE = [[6000, 0.19], [50000, 0.21], [200000, 0.23], [300000, 0.27], [Infinity, 0.30]];
    const tax = b => { let t = 0, prev = 0; for (const [top, r] of SCALE) { if (b > prev) t += (Math.min(b, top) - prev) * r; prev = top; } return t; };
    const marg = b => (SCALE.find(([top]) => b <= top) || SCALE[SCALE.length - 1])[1];
    live(['es-gan', 'es-otros'], () => {
      const g = Math.max(0, num('es-gan')), o = Math.max(0, num('es-otros'));
      const cuota = tax(g + o) - tax(o);
      $('es-base').textContent = eur0(g + o);
      $('es-cuota').textContent = CB.eur(cuota, { dec: 2 });
      $('es-tipo').textContent = g ? CB.num(cuota / g * 100, 1, 1) + '%' : '—';
      $('es-marg').textContent = Math.round(marg(g + o) * 100) + '%';
      bars(g - cuota, cuota);
    });
  }

  /* Duitsland 2026: verkoop binnen één jaar = privates Veräußerungsgeschäft (§ 23 EStG), belast tegen het persoonlijke tarief,
     maar alleen als de winst uit alle privéverkopen samen 1.000 € of meer is (Freigrenze). Na één jaar belastingvrij. */
  if ($('de-kurz')) live(['de-kurz', 'de-lang', 'de-andere', 'de-satz'], () => {
    const kurz = Math.max(0, num('de-kurz')), lang = Math.max(0, num('de-lang')), andere = Math.max(0, num('de-andere'));
    const satz = Math.min(45, Math.max(0, num('de-satz'))) / 100;
    const privat = kurz + andere;
    const pflicht = privat >= 1000 ? privat : 0;
    const frei = lang + (privat - pflicht);
    $('de-frei').textContent = eur0(frei);
    $('de-pflicht').textContent = eur0(pflicht);
    $('de-taks').textContent = CB.eur(pflicht * satz, { dec: 2 });
    $('de-status').textContent = privat >= 1000
      ? L('Boven de vrijgrens', 'Above the exemption limit', 'Au-dessus du seuil', 'Por encima del límite', 'Freigrenze überschritten', 'Oltre la soglia')
      : L('Onder de vrijgrens', 'Below the exemption limit', 'Sous le seuil', 'Por debajo del límite', 'Unter der Freigrenze', 'Sotto la soglia');
    bars(frei, pflicht);
  });

  /* Italië 2026: imposta sostitutiva 33% op meerwaarden uit crypto; 26% voor e-money tokens in euro. Geen vrijstelling meer. */
  if ($('it-pv')) live(['it-pv', 'it-emt'], () => {
    const pv = Math.max(0, num('it-pv'));
    const r = $('it-emt').checked ? 0.26 : 0.33;
    $('it-aliq').textContent = Math.round(r * 100) + '%';
    $('it-taks').textContent = CB.eur(pv * r, { dec: 2 });
    $('it-netto').textContent = eur0(pv * (1 - r));
    bars(pv * (1 - r), pv * r);
  });

  /* Oostenrijk 2026: bijzonder tarief 27,5% op gerealiseerde cryptowinst; verliezen alleen
     verrekenbaar met gelijksoortig belaste kapitaalinkomsten in hetzelfde jaar. */
  if ($('at-winst')) live(['at-winst', 'at-verlies', 'at-ander'], () => {
    const winst = Math.max(0, num('at-winst')), verlies = Math.max(0, num('at-verlies')), ander = Math.max(0, num('at-ander'));
    const bel = Math.max(0, winst + ander - verlies);
    const taks = bel * 0.275;
    $('at-belastbaar').textContent = eur0(bel);
    $('at-taks').textContent = CB.eur(taks, { dec: 2 });
    $('at-netto').textContent = eur0(Math.max(0, winst + ander - taks));
    bars(Math.max(0, winst + ander - taks), taks);
  });


  /* Verenigd Koninkrijk 2026/27: Capital Gains Tax 18% binnen de basisschijf, 24% daarboven;
     jaarlijkse vrijstelling £3.000 voor alle kapitaalwinsten samen. Bedragen in pond. */
  if ($('gb-winst')) {
    const gbp = (v, dec) => '£' + Number(v).toLocaleString('en-GB', { minimumFractionDigits: dec, maximumFractionDigits: dec });
    live(['gb-winst', 'gb-verlies', 'gb-ander', 'gb-tarief'], () => {
      const winst = Math.max(0, num('gb-winst')), verlies = Math.max(0, num('gb-verlies')), ander = Math.max(0, num('gb-ander'));
      const rate = (parseFloat($('gb-tarief').value) || 18) / 100;
      const netto = Math.max(0, winst + ander - verlies);
      const bel = Math.max(0, netto - 3000);
      const taks = bel * rate;
      $('gb-belastbaar').textContent = gbp(bel, 0);
      $('gb-rate').textContent = Math.round(rate * 100) + '%';
      $('gb-taks').textContent = gbp(taks, 2);
      $('gb-netto').textContent = gbp(Math.max(0, winst + ander - taks), 0);
      bars(Math.max(0, winst + ander - taks), taks);
    });
  }

  /* ---------- DCA-calculator ---------- */
  if ($('d-bedrag')) {
    const paths = {
      dip: t => 100 - 60 * Math.sin(Math.PI * t) + 8 * Math.sin(t * 19),
      up: t => 100 + 110 * t + 9 * Math.sin(t * 17),
      side: t => 100 + 28 * Math.sin(t * 9.5) + 10 * Math.sin(t * 23),
      crash: t => 100 * Math.pow(0.3, t) + 6 * Math.sin(t * 21),
      bubble: t => t < 0.45 ? 100 + 260 * (t / 0.45) ** 2 : 360 - 290 * Math.min(1, (t - 0.45) / 0.35) + 10 * Math.sin(t * 25)
    };
    const svg = $('dca-chart');
    let last = null;
    const run = () => {
      const m = Math.max(2, Math.min(120, Math.round(num('d-maanden')) || 24));
      const amt = Math.max(0, num('d-bedrag'));
      const fee = Math.min(5, Math.max(0, num('d-kost'))) / 100;
      const f = paths[$('d-scenario').value] || paths.dip;
      const prices = Array.from({ length: m }, (_, i) => Math.max(5, f(m === 1 ? 0 : i / (m - 1))));
      let units = 0, inv = 0;
      const val = [], invs = [];
      prices.forEach(p => { inv += amt; units += amt * (1 - fee) / p; val.push(units * p); invs.push(inv); });
      const end = prices[m - 1];
      const lumpUnits = amt * m * (1 - fee) / prices[0];
      const dcaV = units * end, lumpV = lumpUnits * end;
      $('d-in').textContent = eur0(inv);
      $('d-dca').innerHTML = `${eur0(dcaV)} <span class="small ${dcaV >= inv ? 'up' : 'down'}">${dcaV >= inv ? '+' : ''}${((dcaV / inv - 1) * 100).toFixed(0)}%</span>`;
      $('d-lump').innerHTML = `${eur0(lumpV)} <span class="small ${lumpV >= inv ? 'up' : 'down'}">${lumpV >= inv ? '+' : ''}${((lumpV / inv - 1) * 100).toFixed(0)}%</span>`;
      const avg = inv * (1 - fee) / units;
      const meanP = prices.reduce((s, p) => s + p, 0) / m;
      const f1 = v => CB.num(v);
      $('d-avg').innerHTML = `${f1(avg)} <span class="small muted">${L('gem. koers', 'avg. price', 'prix moyen', 'precio medio', 'Ø-Kurs', 'prezzo medio')} ${f1(meanP)}</span>`;
      const beter = dcaV > lumpV ? L('spreiden in de tijd', 'spreading over time', 'étaler dans le temps', 'repartir en el tiempo', 'zeitlich gestreut', 'a rate nel tempo') : L('alles ineens', 'all at once', 'tout en une fois', 'todo de una vez', 'alles auf einmal', 'tutto subito');
      const sc = $('d-scenario').value;
      $('d-uitleg').textContent = L(`In dit scenario eindigt "${beter}" het hoogst. `, `In this scenario "${beter}" ends highest. `, `Dans ce scénario, « ${beter} » termine le plus haut. `, `En este escenario, «${beter}» termina más alto. `, `In diesem Szenario liegt „${beter}“ am Ende vorn. `, `In questo scenario «${beter}» finisce più in alto. `) + (
        sc === 'up' ? L('Bij een gestage stijging wint alles ineens bijna altijd: je koopt dan meteen aan de laagste prijs. DCA ruilt een deel van dat rendement in voor minder spijt bij slechte timing.', 'In a steady rise, all at once almost always wins: you buy straight away at the lowest price. DCA trades some of that return for less regret about bad timing.', 'Dans une hausse régulière, tout investir en une fois gagne presque toujours : vous achetez tout de suite au prix le plus bas. Le DCA échange une partie de ce rendement contre moins de regrets en cas de mauvais timing.', 'En una subida constante, invertir todo de una vez gana casi siempre: compras enseguida al precio más bajo. El DCA cambia parte de esa rentabilidad por menos arrepentimiento si eliges mal el momento.', 'Bei stetigem Anstieg gewinnt „alles auf einmal“ fast immer: Sie kaufen sofort zum niedrigsten Preis. Ein Sparplan tauscht einen Teil dieser Rendite gegen weniger Reue bei schlechtem Timing.', 'In una salita costante, investire tutto subito vince quasi sempre: compri subito al prezzo più basso. Il PAC rinuncia a parte di quel rendimento in cambio di meno rimpianti se sbagli il momento.') :
        sc === 'crash' ? L('Bij een daling zonder herstel verlies je met beide methodes. DCA beperkt het verlies, maar beschermt niet tegen een munt die blijft zakken.', 'In a fall without recovery you lose with both methods. DCA limits the loss but does not protect you from a coin that keeps falling.', 'Dans une baisse sans reprise, vous perdez avec les deux méthodes. Le DCA limite la perte, mais ne protège pas d\'une crypto qui continue de baisser.', 'En una caída sin recuperación pierdes con los dos métodos. El DCA limita la pérdida, pero no te protege de una moneda que sigue bajando.', 'Bei einem Rückgang ohne Erholung verlieren Sie mit beiden Methoden. Ein Sparplan begrenzt den Verlust, schützt aber nicht vor einer Coin, die weiter fällt.', 'In un calo senza ripresa perdi con entrambi i metodi. Il PAC limita la perdita, ma non ti protegge da una moneta che continua a scendere.') :
        sc === 'bubble' ? L('Na een zeepbel en crash ligt je gemiddelde aankoopprijs met DCA hoog, omdat je ook op de top bleef kopen. Spreiding in de tijd is geen garantie.', 'After a bubble and crash your average DCA price is high, because you kept buying at the top too. Spreading over time is no guarantee.', 'Après une bulle et un krach, votre prix moyen en DCA est élevé, car vous avez aussi acheté au sommet. Étaler dans le temps n\'est pas une garantie.', 'Tras una burbuja y un desplome, tu precio medio con DCA es alto, porque también compraste en la cima. Repartir en el tiempo no es ninguna garantía.', 'Nach Blase und Crash ist Ihr Durchschnittspreis mit Sparplan hoch, weil Sie auch auf dem Gipfel gekauft haben. Zeitlich streuen ist keine Garantie.', 'Dopo una bolla e un crollo il tuo prezzo medio con il PAC è alto, perché hai comprato anche sul picco. Distribuire nel tempo non è una garanzia.') :
        L('DCA koopt automatisch meer munten als de koers laag staat. Daardoor ligt je gemiddelde aankoopprijs onder de gemiddelde koers.', 'DCA automatically buys more coins when the price is low. That puts your average purchase price below the average price.', 'Le DCA achète automatiquement plus de cryptos quand le cours est bas. Votre prix d\'achat moyen est donc inférieur au cours moyen.', 'El DCA compra automáticamente más monedas cuando el precio está bajo. Por eso tu precio medio de compra queda por debajo del precio medio.', 'Ein Sparplan kauft automatisch mehr Coins, wenn der Kurs niedrig ist. So liegt Ihr Durchschnittspreis unter dem Durchschnittskurs.', 'Il PAC compra automaticamente più monete quando il prezzo è basso. Così il tuo prezzo medio di acquisto resta sotto il prezzo medio.'));
      last = { prices, val, invs };
      draw();
    };
    const draw = () => {
      if (!last) return;
      const W = svg.clientWidth || 600, H = svg.clientHeight || 260, pl = 8, pr = 44, pt = 12, pb = 22;
      svg.setAttribute('viewBox', `0 0 ${W} ${H}`);
      const n = last.prices.length;
      const x = i => pl + i / (n - 1) * (W - pl - pr);
      const vmax = Math.max(...last.val, ...last.invs) * 1.08 || 1;
      const pmax = Math.max(...last.prices) * 1.08;
      const yv = v => pt + (1 - v / vmax) * (H - pt - pb);
      const yp = v => pt + (1 - v / pmax) * (H - pt - pb);
      const line = (arr, y) => arr.map((v, i) => `${i ? 'L' : 'M'}${x(i).toFixed(1)},${y(v).toFixed(1)}`).join('');
      const grid = [0.25, 0.5, 0.75, 1].map(g => `<line x1="${pl}" x2="${W - pr}" y1="${yp(pmax * g / 1.08)}" y2="${yp(pmax * g / 1.08)}" stroke="var(--line)"/><text x="${W - pr + 6}" y="${yp(pmax * g / 1.08) + 4}" font-size="12" fill="var(--muted)">${(pmax * g / 1.08).toFixed(0)}</text>`).join('');
      svg.innerHTML = grid +
        `<path d="${line(last.prices, yp)}" fill="none" stroke="var(--muted)" stroke-width="2" stroke-dasharray="4 4"/>` +
        `<path d="${line(last.invs, yv)}" fill="none" stroke="var(--up)" stroke-width="2.5"/>` +
        `<path d="${line(last.val, yv)}" fill="none" stroke="var(--brand2)" stroke-width="3"/>` +
        `<text x="${pl}" y="${H - 4}" font-size="12" fill="var(--muted)">${L('maand', 'month', 'mois', 'mes', 'Monat', 'mese')} 1</text><text x="${W - pr}" y="${H - 4}" font-size="12" fill="var(--muted)" text-anchor="end">${L('maand', 'month', 'mois', 'mes', 'Monat', 'mese')} ${n}</text>`;
    };
    ['d-bedrag', 'd-maanden', 'd-scenario', 'd-kost'].forEach(id => $(id).addEventListener('input', run));
    const ro = new ResizeObserver(draw); ro.observe(svg);
    run();
  }

  /* ---------- Checklist ---------- */
  if ($('ck')) {
    const boxes = [...$('ck').querySelectorAll('input')];
    const upd = () => {
      const c = boxes.filter(b => b.checked).length;
      $('ck-bar').style.width = (c / boxes.length * 100) + '%';
      $('ck-tekst').textContent = c === boxes.length ? L('Alles aangevinkt. Je hebt nagedacht voor je beslist. Blijf je plan volgen.', 'All ticked. You thought it through before deciding. Stick to your plan.', 'Tout est coché. Vous avez réfléchi avant de décider. Tenez-vous à votre plan.', 'Todo marcado. Lo has pensado antes de decidir. Sigue tu plan.', 'Alles abgehakt. Sie haben nachgedacht, bevor Sie entscheiden. Bleiben Sie bei Ihrem Plan.', 'Tutto spuntato. Hai riflettuto prima di decidere. Segui il tuo piano.') : L(`${c} van ${boxes.length} aangevinkt`, `${c} of ${boxes.length} ticked`, `${c} sur ${boxes.length} cochés`, `${c} de ${boxes.length} marcados`, `${c} von ${boxes.length} abgehakt`, `${c} su ${boxes.length} spuntati`);
    };
    boxes.forEach(b => b.addEventListener('change', upd));
    upd();
  }

  /* ---------- Zelftest ---------- */
  if ($('quiz')) {
    const Q_NL = [
      ['Een onbekende op Instagram belooft je 20% winst per maand met een tradingbot. Wat doe je?', ['Ik test het met een klein bedrag', 'Ik negeer en blokkeer die persoon', 'Ik vraag of vrienden mee willen instappen'], 1, 'Zo\'n rendement bestaat niet zonder enorm risico. Ongevraagde beleggingsvoorstellen zijn bijna altijd oplichting.'],
      ['De helpdesk van je wallet vraagt je herstelzin om een probleem op te lossen.', ['Ik geef ze, het is de officiële helpdesk', 'Ik geef alleen de eerste zes woorden', 'Ik geef ze nooit: dit is oplichting'], 2, 'Niemand heeft ooit je herstelzin nodig. Wie erom vraagt, wil je wallet leeghalen.'],
      ['Bitcoin is in een maand 30% gedaald. Wat klopt?', ['Lager kan bijna niet meer', 'Het kan nog veel verder dalen', 'Binnen een maand stijgt het zeker weer'], 1, 'Bitcoin daalde in het verleden al met 77 tot 84%. Een daling van 30% zegt niets over wat er volgt.'],
      ['Welk geld zet je in crypto?', ['Mijn noodfonds, want het brengt toch niets op', 'Alleen een deel dat ik echt kan missen', 'Geleend geld, dan win ik meer'], 1, 'Beleg alleen wat je kunt verliezen, en nooit met geleend geld.'],
      ['Wat controleer je eerst bij een nieuw platform?', ['Of het een MiCA-vergunning heeft en niet op de waarschuwingslijst van de toezichthouder staat', 'Hoe hoog de welkomstbonus is', 'Of het veel reclame maakt'], 0, 'Een MiCA-vergunning en een schone lei bij de toezichthouder (zoals FSMA, AFM, AMF of CNMV) zijn het minimum.'],
      ['Je wil je winst opnemen, maar het platform vraagt eerst 15% "belasting" te betalen.', ['Ik betaal, dan krijg ik alles', 'Ik stop meteen en meld het: dit is oplichting', 'Ik stort extra zodat het van de winst kan'], 1, 'Een echt platform trekt kosten af van je saldo. Vooraf betalen om te kunnen opnemen is een klassieke fraudetruc.'],
      ['Iemand belooft je verloren crypto terug te halen, tegen een voorschot.', ['Dat is waarschijnlijk een tweede oplichting', 'Dat is een betrouwbare dienst', 'Dat kan alleen de toezichthouder, dus het is echt'], 0, 'Zogenaamde recovery rooms richten zich op slachtoffers. Ze doen zich soms zelfs voor als de financiële toezichthouder.'],
      ['Je stuurt per ongeluk crypto naar een verkeerd adres.', ['Mijn bank draait het terug', 'Het is meestal voorgoed weg', 'Het platform betaalt het altijd terug'], 1, 'Blockchaintransacties zijn onomkeerbaar. Test daarom met een klein bedrag en controleer het volledige adres.']
    ];
    const Q_EN = [
      ['A stranger on Instagram promises you 20% profit a month with a trading bot. What do you do?', ['I test it with a small amount', 'I ignore and block that person', 'I ask friends to join in'], 1, 'Returns like that do not exist without huge risk. Unsolicited investment offers are almost always scams.'],
      ['Your wallet\'s help desk asks for your recovery phrase to fix a problem.', ['I give it, it is the official help desk', 'I only give the first six words', 'I never give it: this is a scam'], 2, 'Nobody ever needs your recovery phrase. Whoever asks for it wants to empty your wallet.'],
      ['Bitcoin has dropped 30% in a month. What is true?', ['It can hardly go any lower', 'It can fall a lot further', 'It will certainly rise again within a month'], 1, 'Bitcoin has fallen 77 to 84% in the past. A 30% drop says nothing about what comes next.'],
      ['What money do you put into crypto?', ['My emergency fund, it earns nothing anyway', 'Only a part I can truly afford to lose', 'Borrowed money, so I win more'], 1, 'Only invest what you can lose, and never with borrowed money.'],
      ['What do you check first about a new platform?', ['Whether it has a MiCA licence and is not on the regulator\'s warning list', 'How big the welcome bonus is', 'Whether it advertises a lot'], 0, 'A MiCA licence and a clean record with the regulator (such as the FSMA, AFM, AMF or CNMV) are the minimum.'],
      ['You want to withdraw your profit, but the platform first asks you to pay 15% "tax".', ['I pay, then I get everything', 'I stop immediately and report it: this is a scam', 'I deposit more so it comes out of the profit'], 1, 'A real platform deducts fees from your balance. Paying up front to be able to withdraw is a classic fraud trick.'],
      ['Someone promises to recover your lost crypto in exchange for an advance fee.', ['That is probably a second scam', 'That is a reliable service', 'Only the regulator can do that, so it is real'], 0, 'So-called recovery rooms target victims. They sometimes even pretend to be the financial regulator.'],
      ['You accidentally send crypto to the wrong address.', ['My bank reverses it', 'It is usually gone for good', 'The platform always pays it back'], 1, 'Blockchain transactions are irreversible. Test with a small amount and check the full address.']
    ];
    const Q_FR = [
      ['Un inconnu sur Instagram vous promet 20 % de gain par mois avec un robot de trading. Que faites-vous ?', ['Je teste avec un petit montant', 'J\'ignore et je bloque cette personne', 'Je propose à des amis de se lancer aussi'], 1, 'Un tel rendement n\'existe pas sans risque énorme. Les propositions d\'investissement non sollicitées sont presque toujours des arnaques.'],
      ['Le service d\'assistance de votre portefeuille vous demande votre phrase de récupération pour régler un problème.', ['Je la donne, c\'est l\'assistance officielle', 'Je donne seulement les six premiers mots', 'Je ne la donne jamais : c\'est une arnaque'], 2, 'Personne n\'a jamais besoin de votre phrase de récupération. Celui qui la demande veut vider votre portefeuille.'],
      ['Le bitcoin a baissé de 30 % en un mois. Qu\'est-ce qui est vrai ?', ['Il ne peut presque plus baisser', 'Il peut encore baisser beaucoup', 'Il remontera certainement dans le mois'], 1, 'Le bitcoin a déjà perdu 77 à 84 % par le passé. Une baisse de 30 % ne dit rien de la suite.'],
      ['Quel argent mettez-vous dans la crypto ?', ['Mon épargne de précaution, elle ne rapporte rien', 'Seulement une part que je peux vraiment perdre', 'De l\'argent emprunté, pour gagner plus'], 1, 'N\'investissez que ce que vous pouvez perdre, et jamais avec de l\'argent emprunté.'],
      ['Que vérifiez-vous d\'abord sur une nouvelle plateforme ?', ['Qu\'elle a un agrément MiCA et ne figure pas sur la liste noire du régulateur', 'Le montant du bonus de bienvenue', 'Qu\'elle fait beaucoup de publicité'], 0, 'Un agrément MiCA et l\'absence de mise en garde du régulateur (AMF, FSMA, AFM ou CNMV) sont le minimum.'],
      ['Vous voulez retirer vos gains, mais la plateforme exige d\'abord 15 % de « taxes ».', ['Je paie, puis je récupère tout', 'J\'arrête tout et je signale : c\'est une arnaque', 'Je dépose plus pour que ce soit prélevé sur les gains'], 1, 'Une vraie plateforme déduit les frais de votre solde. Payer d\'avance pour pouvoir retirer est une ruse classique.'],
      ['Quelqu\'un promet de récupérer vos cryptos perdues contre une avance.', ['C\'est probablement une deuxième arnaque', 'C\'est un service fiable', 'Seul le régulateur peut le faire, donc c\'est sérieux'], 0, 'Les faux services de récupération ciblent les victimes. Ils se font parfois passer pour l\'autorité financière.'],
      ['Vous envoyez par erreur des cryptos à une mauvaise adresse.', ['Ma banque annule l\'opération', 'Elles sont généralement perdues pour toujours', 'La plateforme rembourse toujours'], 1, 'Les transactions sur la blockchain sont irréversibles. Testez avec un petit montant et vérifiez l\'adresse complète.']
    ];
    const Q_ES = [
      ['Un desconocido en Instagram te promete un 20 % de beneficio al mes con un robot de trading. ¿Qué haces?', ['Lo pruebo con poco dinero', 'Lo ignoro y bloqueo a esa persona', 'Propongo a mis amigos que se apunten'], 1, 'Esa rentabilidad no existe sin un riesgo enorme. Las ofertas de inversión no solicitadas son casi siempre estafas.'],
      ['El servicio de ayuda de tu monedero te pide la frase de recuperación para resolver un problema.', ['Se la doy, es el soporte oficial', 'Solo doy las seis primeras palabras', 'Nunca se la doy: es una estafa'], 2, 'Nadie necesita nunca tu frase de recuperación. Quien la pide quiere vaciar tu monedero.'],
      ['El bitcoin ha caído un 30 % en un mes. ¿Qué es cierto?', ['Ya casi no puede bajar más', 'Puede caer mucho más', 'Seguro que vuelve a subir en un mes'], 1, 'El bitcoin ya cayó entre un 77 y un 84 % en el pasado. Una caída del 30 % no dice nada de lo que vendrá.'],
      ['¿Qué dinero pones en cripto?', ['Mi fondo de emergencia, total no rinde nada', 'Solo una parte que de verdad puedo perder', 'Dinero prestado, así gano más'], 1, 'Invierte solo lo que puedas perder, y nunca con dinero prestado.'],
      ['¿Qué compruebas primero en una plataforma nueva?', ['Que tenga licencia MiCA y no esté en la lista de advertencias del supervisor', 'Lo grande que es el bono de bienvenida', 'Que haga mucha publicidad'], 0, 'Una licencia MiCA y no aparecer en las advertencias del supervisor (CNMV, AMF, FSMA o AFM) es lo mínimo.'],
      ['Quieres retirar tus ganancias, pero la plataforma te pide pagar antes un 15 % de «impuestos».', ['Pago y así lo recibo todo', 'Paro enseguida y lo denuncio: es una estafa', 'Ingreso más para que lo descuenten de las ganancias'], 1, 'Una plataforma real descuenta las comisiones de tu saldo. Pagar por adelantado para poder retirar es un truco clásico.'],
      ['Alguien promete recuperar tus criptomonedas perdidas a cambio de un adelanto.', ['Probablemente es una segunda estafa', 'Es un servicio fiable', 'Solo el supervisor puede hacerlo, así que es real'], 0, 'Los falsos servicios de recuperación van a por las víctimas. A veces incluso se hacen pasar por el supervisor financiero.'],
      ['Envías por error criptomonedas a una dirección equivocada.', ['Mi banco lo anula', 'Normalmente se pierden para siempre', 'La plataforma siempre lo devuelve'], 1, 'Las transacciones en blockchain son irreversibles. Prueba con poco dinero y comprueba la dirección completa.']
    ];
    const Q_DE = [
      ['Ein Fremder auf Instagram verspricht Ihnen 20 % Gewinn pro Monat mit einem Trading-Bot. Was tun Sie?', ['Ich teste es mit einem kleinen Betrag', 'Ich ignoriere und blockiere die Person', 'Ich frage Freunde, ob sie mitmachen'], 1, 'Solche Renditen gibt es nicht ohne enormes Risiko. Unaufgeforderte Anlageangebote sind fast immer Betrug.'],
      ['Der Support Ihrer Wallet fragt nach Ihrer Wiederherstellungsphrase, um ein Problem zu lösen.', ['Ich gebe sie, es ist der offizielle Support', 'Ich gebe nur die ersten sechs Wörter', 'Ich gebe sie nie: Das ist Betrug'], 2, 'Niemand braucht jemals Ihre Wiederherstellungsphrase. Wer danach fragt, will Ihre Wallet leeren.'],
      ['Bitcoin ist in einem Monat um 30 % gefallen. Was stimmt?', ['Tiefer kann es kaum gehen', 'Es kann noch viel weiter fallen', 'Innerhalb eines Monats steigt er sicher wieder'], 1, 'Bitcoin ist in der Vergangenheit schon um 77 bis 84 % gefallen. Ein Minus von 30 % sagt nichts darüber, was folgt.'],
      ['Welches Geld investieren Sie in Krypto?', ['Meinen Notgroschen, der bringt eh nichts', 'Nur einen Teil, den ich wirklich verlieren kann', 'Geliehenes Geld, dann gewinne ich mehr'], 1, 'Investieren Sie nur, was Sie verlieren können, und nie mit geliehenem Geld.'],
      ['Was prüfen Sie zuerst bei einer neuen Plattform?', ['Ob sie eine MiCA-Zulassung hat und nicht auf der Warnliste der Aufsicht steht', 'Wie hoch der Willkommensbonus ist', 'Ob sie viel Werbung macht'], 0, 'Eine MiCA-Zulassung und keine Warnung der Aufsicht (etwa BaFin, AMF, CONSOB oder FSMA) sind das Minimum.'],
      ['Sie wollen Ihren Gewinn abheben, aber die Plattform verlangt vorher 15 % „Steuern“.', ['Ich zahle, dann bekomme ich alles', 'Ich höre sofort auf und melde es: Das ist Betrug', 'Ich zahle mehr ein, damit es vom Gewinn abgeht'], 1, 'Eine echte Plattform zieht Gebühren vom Guthaben ab. Vorab zahlen, um abheben zu dürfen, ist ein klassischer Betrugstrick.'],
      ['Jemand verspricht, Ihre verlorenen Kryptos gegen eine Vorauszahlung zurückzuholen.', ['Das ist wahrscheinlich ein zweiter Betrug', 'Das ist ein seriöser Dienst', 'Das kann nur die Aufsicht, also ist es echt'], 0, 'Sogenannte Recovery-Betrüger nehmen gezielt Opfer ins Visier. Manchmal geben sie sich sogar als Finanzaufsicht aus.'],
      ['Sie schicken versehentlich Krypto an eine falsche Adresse.', ['Meine Bank bucht es zurück', 'Es ist meist für immer weg', 'Die Plattform erstattet es immer'], 1, 'Blockchain-Transaktionen sind unumkehrbar. Testen Sie mit einem kleinen Betrag und prüfen Sie die ganze Adresse.']
    ];
    const Q_IT = [
      ['Uno sconosciuto su Instagram ti promette il 20% di guadagno al mese con un bot di trading. Cosa fai?', ['Provo con una piccola somma', 'Lo ignoro e lo blocco', 'Chiedo ad amici se vogliono partecipare'], 1, 'Rendimenti del genere non esistono senza rischi enormi. Le proposte di investimento non richieste sono quasi sempre truffe.'],
      ['L\'assistenza del tuo wallet ti chiede la frase di recupero per risolvere un problema.', ['La do, è l\'assistenza ufficiale', 'Do solo le prime sei parole', 'Non la do mai: è una truffa'], 2, 'Nessuno ha mai bisogno della tua frase di recupero. Chi la chiede vuole svuotarti il wallet.'],
      ['Il bitcoin è sceso del 30% in un mese. Cosa è vero?', ['Più in basso non può quasi andare', 'Può scendere ancora molto', 'Entro un mese risalirà di sicuro'], 1, 'In passato il bitcoin ha già perso dal 77 all\'84%. Un calo del 30% non dice nulla su cosa succederà.'],
      ['Quali soldi metti nelle cripto?', ['Il mio fondo di emergenza, tanto non rende', 'Solo una parte che posso davvero perdere', 'Soldi presi in prestito, così guadagno di più'], 1, 'Investi solo ciò che puoi perdere, e mai con denaro preso in prestito.'],
      ['Cosa controlli per prima cosa su una nuova piattaforma?', ['Che abbia un\'autorizzazione MiCA e non sia negli avvisi dell\'autorità', 'Quanto è grande il bonus di benvenuto', 'Che faccia tanta pubblicità'], 0, 'Un\'autorizzazione MiCA e nessun avviso dell\'autorità (come CONSOB, BaFin, AMF o FSMA) sono il minimo.'],
      ['Vuoi prelevare il guadagno, ma la piattaforma ti chiede prima di pagare il 15% di «tasse».', ['Pago, poi ricevo tutto', 'Mi fermo subito e lo segnalo: è una truffa', 'Verso altro denaro così lo tolgono dal guadagno'], 1, 'Una vera piattaforma detrae le commissioni dal saldo. Pagare prima per poter prelevare è un trucco classico.'],
      ['Qualcuno promette di recuperare le tue cripto perse in cambio di un anticipo.', ['Probabilmente è una seconda truffa', 'È un servizio affidabile', 'Può farlo solo l\'autorità, quindi è vero'], 0, 'I falsi servizi di recupero prendono di mira le vittime. A volte si spacciano perfino per l\'autorità di vigilanza.'],
      ['Invii per errore cripto a un indirizzo sbagliato.', ['La mia banca annulla l\'operazione', 'Di solito sono perse per sempre', 'La piattaforma rimborsa sempre'], 1, 'Le transazioni in blockchain sono irreversibili. Prova con una piccola somma e controlla l\'indirizzo completo.']
    ];
    const Q = L(Q_NL, Q_EN, Q_FR, Q_ES, Q_DE, Q_IT);
    $('quiz').innerHTML = Q.map((q, i) => `<fieldset id="q${i}"><legend>${i + 1}. ${esc(q[0])}</legend>${q[1].map((o, j) =>
      `<label><input type="radio" name="q${i}" id="q${i}a${j}" value="${j}">${esc(o)}</label>`).join('')}<div class="fb" id="q${i}fb"></div></fieldset>`).join('');
    $('q-check').onclick = () => {
      let score = 0, answered = 0;
      Q.forEach((q, i) => {
        const sel = $('quiz').querySelector(`input[name=q${i}]:checked`);
        const fb = $(`q${i}fb`);
        if (!sel) { fb.className = 'fb'; return; }
        answered++;
        const ok = +sel.value === q[2];
        if (ok) score++;
        fb.className = 'fb ' + (ok ? 'ok' : 'no');
        fb.textContent = (ok ? L('Juist. ', 'Correct. ', 'Exact. ', 'Correcto. ', 'Richtig. ', 'Giusto. ') : L(`Niet juist. Het beste antwoord: "${q[1][q[2]]}". `, `Not quite. The best answer: "${q[1][q[2]]}". `, `Pas tout à fait. La meilleure réponse : « ${q[1][q[2]]} ». `, `No exactamente. La mejor respuesta: «${q[1][q[2]]}». `, `Nicht ganz. Die beste Antwort: „${q[1][q[2]]}“. `, `Non proprio. La risposta migliore: «${q[1][q[2]]}». `)) + q[3];
      });
      const msg = answered < Q.length ? L(`Je beantwoordde ${answered} van de ${Q.length} vragen.`, `You answered ${answered} of the ${Q.length} questions.`, `Vous avez répondu à ${answered} des ${Q.length} questions.`, `Has respondido ${answered} de las ${Q.length} preguntas.`, `Sie haben ${answered} von ${Q.length} Fragen beantwortet.`, `Hai risposto a ${answered} domande su ${Q.length}.`) :
        score === Q.length ? L('Uitstekend. Je kent de belangrijkste valkuilen. Blijf alert: oplichters worden steeds slimmer.', 'Excellent. You know the main pitfalls. Stay alert: scammers keep getting smarter.', 'Excellent. Vous connaissez les principaux pièges. Restez vigilant : les escrocs sont de plus en plus habiles.', 'Excelente. Conoces las principales trampas. Mantente alerta: los estafadores son cada vez más hábiles.', 'Ausgezeichnet. Sie kennen die wichtigsten Fallen. Bleiben Sie wachsam: Betrüger werden immer geschickter.', 'Ottimo. Conosci le trappole principali. Resta vigile: i truffatori diventano sempre più abili.') :
        score >= 6 ? L('Goed bezig, maar lees de uitleg bij je fouten nog eens na voor je begint.', 'Well done, but reread the explanations for your mistakes before you start.', 'Bien joué, mais relisez les explications de vos erreurs avant de vous lancer.', 'Bien hecho, pero vuelve a leer las explicaciones de tus errores antes de empezar.', 'Gut gemacht, aber lesen Sie die Erklärungen zu Ihren Fehlern noch einmal, bevor Sie starten.', 'Bene, ma rileggi le spiegazioni dei tuoi errori prima di iniziare.') :
        L('Neem eerst rustig de tijd om de gidsen te lezen voor je geld inlegt. Dat is de beste belegging die je nu kunt doen.', 'Take your time to read the guides before you put money in. That is the best investment you can make right now.', 'Prenez d\'abord le temps de lire les guides avant d\'investir. C\'est le meilleur investissement que vous puissiez faire maintenant.', 'Tómate primero tiempo para leer las guías antes de invertir. Es la mejor inversión que puedes hacer ahora.', 'Nehmen Sie sich zuerst Zeit für die Ratgeber, bevor Sie Geld einsetzen. Das ist die beste Investition, die Sie jetzt machen können.', 'Prenditi prima il tempo di leggere le guide, prima di investire. È il miglior investimento che puoi fare adesso.');
      $('q-res').innerHTML = `<div class="card"><div class="score">${L(`${score} van ${Q.length} juist`, `${score} of ${Q.length} correct`, `${score} sur ${Q.length} correctes`, `${score} de ${Q.length} correctas`, `${score} von ${Q.length} richtig`, `${score} su ${Q.length} corrette`)}</div><p style="margin:0">${esc(msg)}</p><div class="share" style="margin-top:14px"></div></div>`;
      const sh = $('q-res').querySelector('.share');
      sh.innerHTML = CB.shareHTML(CB.canon().split('#')[0] + L('#zelftest', '#self-test', '#auto-test', '#autotest', '#selbsttest', '#autotest'), L('Hoe goed herken jij cryptofraude? Doe de zelftest van CryptoLumora', 'How well do you spot crypto fraud? Take the CryptoLumora self-test', 'Savez-vous repérer une arnaque crypto ? Faites l\'auto-test de CryptoLumora', '¿Sabes detectar una estafa cripto? Haz el autotest de CryptoLumora', 'Wie gut erkennen Sie Krypto-Betrug? Machen Sie den Selbsttest von CryptoLumora', 'Sai riconoscere una truffa cripto? Fai l\'autotest di CryptoLumora'));
      CB.bindShare($('q-res'));
    };
    $('q-reset').onclick = () => { $('quiz').reset(); Q.forEach((_, i) => $(`q${i}fb`).className = 'fb'); $('q-res').innerHTML = ''; };
  }
}
