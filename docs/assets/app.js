/* CryptoLumora — gedeelde scripts: taal, thema, menu, advertenties, delen, koersdata. */
window.CB = window.CB || {};
{
  const CB = window.CB;

  /* ====== INSTELLINGEN — pas hier aan ====== */
  CB.config = {
    domains: ['cryptolumora.com'], // je eigen domein(en), zonder www
    adClient: 'ca-pub-3975623197483325',                  // je AdSense-uitgevers-ID
    // Optioneel: ID's van advertentieblokken uit AdSense (Advertenties > Per advertentieblok).
    // Leeg laten = alleen Auto-advertenties van Google; de vakken klappen dan dicht.
    adSlots: { top: '', content: '', side: '', bottom: '' }
  };

  /* ====== Taal (nl, en, fr, es) ====== */
  const LANGS = ['nl', 'en', 'fr', 'es', 'de', 'it'];
  CB.lang = (document.documentElement.lang || 'en').slice(0, 2);
  if (!LANGS.includes(CB.lang)) CB.lang = 'en';
  CB.L = (nl, en, fr, es, de, it) => ({ nl, en, fr, es, de, it })[CB.lang] ?? en;
  CB.loc = { nl: 'nl-BE', en: 'en-IE', fr: 'fr-BE', es: 'es-ES', de: 'de-DE', it: 'it-IT' }[CB.lang];
  CB.P = window.CB_PAGES || {};   // bestandsnamen van de pagina's in deze taal (gezet door de bouw)
  document.querySelectorAll('[data-setlang]').forEach(a => a.addEventListener('click', () => {
    try { localStorage.setItem('cb-lang', a.dataset.setlang); } catch (e) {}
  }));

  /* Voorstel als de browser een andere taal gebruikt (alleen de hoofdpagina stuurt automatisch door).
     Wegklikken wordt onthouden; wie een taal kiest, ziet het voorstel niet meer. */
  const HINT = {
    nl: ['Deze pagina bestaat ook in het Nederlands.', 'Lees in het Nederlands', 'Sluiten'],
    en: ['This page is also available in English.', 'Read in English', 'Close'],
    fr: ['Cette page existe aussi en français.', 'Lire en français', 'Fermer'],
    es: ['Esta página también está en español.', 'Leer en español', 'Cerrar'],
    de: ['Diese Seite gibt es auch auf Deutsch.', 'Auf Deutsch lesen', 'Schließen'],
    it: ['Questa pagina è disponibile anche in italiano.', 'Leggi in italiano', 'Chiudi']
  };
  const want = window.CB_WANT;
  let hintOff = false;
  try { hintOff = sessionStorage.getItem('cb-hint') === '0'; } catch (e) {}
  if (want && want !== CB.lang && HINT[want] && !hintOff && document.querySelector(`link[rel=alternate][hreflang=${want}]`)) {
    const [txt, go, dicht] = HINT[want], bar = document.createElement('div');
    bar.className = 'langhint'; bar.lang = want; bar.setAttribute('role', 'region'); bar.setAttribute('aria-label', go);
    const a = document.createElement('a'), x = document.createElement('button');
    a.href = document.querySelector(`[data-setlang=${want}]`).getAttribute('href') + location.hash; a.textContent = go;
    a.addEventListener('click', () => { try { localStorage.setItem('cb-lang', want); } catch (e) {} });
    x.type = 'button'; x.textContent = '×'; x.setAttribute('aria-label', dicht);
    x.addEventListener('click', () => { bar.remove(); try { sessionStorage.setItem('cb-hint', '0'); } catch (e) {} });
    bar.append(txt + ' ', a, x);
    document.querySelector('.top')?.before(bar);
  }

  /* ====== Land (BE, NL, FR, ES, DE, IT, AT, GB of EU = ander land) ======
     Het land wordt in de kop van elke pagina gekozen (eigen keuze > tijdzone > taalregio).
     CSS toont of verbergt blokken met data-only="BE NL ..." op basis van html[data-country]. */
  const COUNTRIES = ['BE', 'NL', 'FR', 'ES', 'DE', 'IT', 'AT', 'GB', 'EU'];
  CB.country = document.documentElement.dataset.country || 'EU';
  CB.forMe = item => !item.land || String(item.land).split(/\s+/).includes(CB.country);
  CB.setCountry = c => {
    if (!COUNTRIES.includes(c)) return;
    CB.country = c;
    document.documentElement.setAttribute('data-country', c);
    try { localStorage.setItem('cb-country', c); } catch (e) {}
    document.dispatchEvent(new CustomEvent('cb:country', { detail: c }));
  };
  document.querySelectorAll('[data-setcountry]').forEach(b => b.addEventListener('click', () => {
    CB.setCountry(b.dataset.setcountry);
    const d = b.closest('details'); if (d) d.open = false;
  }));
  /* keuzemenu sluiten bij klik ernaast of Escape */
  const loc = document.getElementById('loc');
  document.addEventListener('click', e => { if (loc?.open && !loc.contains(e.target)) loc.open = false; });
  document.addEventListener('keydown', e => { if (e.key === 'Escape' && loc?.open) { loc.open = false; loc.querySelector('summary')?.focus(); } });

  /* ====== Hulpfuncties ====== */
  CB.esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  CB.store = {
    get(k, d) { try { const v = localStorage.getItem(k); return v == null ? d : JSON.parse(v); } catch (e) { return d; } },
    set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} }
  };
  CB.num = (v, max = 1, min = 0) => new Intl.NumberFormat(CB.loc, { maximumFractionDigits: max, minimumFractionDigits: min }).format(v);
  CB.eur = (v, opts) => {
    if (v == null || isNaN(v)) return '—';
    const a = Math.abs(v);
    const d = a >= 1000 ? 0 : a >= 1 ? 2 : a >= 0.01 ? 4 : 6;
    return new Intl.NumberFormat(CB.loc, { style: 'currency', currency: 'EUR', minimumFractionDigits: opts?.dec ?? d, maximumFractionDigits: opts?.dec ?? d }).format(v);
  };
  CB.big = v => {
    if (v == null || isNaN(v)) return '—';
    const f = (n, s) => '€ ' + CB.num(n) + s;
    if (v >= 1e12) return f(v / 1e12, CB.L(' bn', ' tn', ' Bn', ' bill.', ' Bio.', ' bln'));
    if (v >= 1e9) return f(v / 1e9, CB.L(' mld', ' bn', ' Md', ' mil M', ' Mrd.', ' mld'));
    if (v >= 1e6) return f(v / 1e6, CB.L(' mln', ' m', ' M', ' M', ' Mio.', ' mln'));
    return CB.eur(v, { dec: 0 });
  };
  CB.pct = v => {
    if (v == null || isNaN(v)) return '<span class="muted">—</span>';
    return `<span class="${v >= 0 ? 'up' : 'down'}">${v >= 0 ? '▲' : '▼'} ${CB.num(Math.abs(v), 1, 1)}%</span>`;
  };
  const hue = s => { let h = 0; for (const c of String(s)) h = (h * 31 + c.charCodeAt(0)) % 360; return h; };
  CB.coinIcon = (c, live) => {
    const letter = CB.esc((c.sym || '?').slice(0, 3));
    const fb = `<span class="ci" style="background:hsl(${hue(c.sym)} 62% 44%)">${letter}</span>`;
    if (live && c.img && /^https:\/\//.test(c.img)) {
      return `<img src="${CB.esc(c.img)}" alt="" loading="lazy" width="28" height="28" onerror="this.outerHTML='${fb.replace(/'/g, '&#39;').replace(/"/g, '&quot;')}'">`;
    }
    return fb;
  };
  CB.spark = (pts, up) => {
    if (!pts || pts.length < 2) return '';
    const mn = Math.min(...pts), mx = Math.max(...pts), r = mx - mn || 1;
    const d = pts.map((p, i) => `${(i / (pts.length - 1) * 100).toFixed(1)},${(28 - (p - mn) / r * 26).toFixed(1)}`).join(' ');
    return `<svg class="spark" viewBox="0 0 100 30" preserveAspectRatio="none" width="110" height="34" aria-hidden="true"><polyline points="${d}" fill="none" stroke="var(${up ? '--up' : '--down'})" stroke-width="2" vector-effect="non-scaling-stroke"/></svg>`;
  };

  /* ====== Thema (licht/donker) ======
     Eigen attribuut data-cb: de keuze van de bezoeker wint altijd van de standaardinstelling. */
  const root = document.documentElement;
  const sysDark = () => matchMedia('(prefers-color-scheme: dark)').matches;
  const current = () => root.dataset.cb || root.dataset.theme || (sysDark() ? 'dark' : 'light');
  const paintToggle = () => {
    const b = document.getElementById('theme-btn');
    if (!b) return;
    const dark = current() === 'dark';
    const lbl = dark ? CB.L('Schakel naar lichte modus', 'Switch to light mode', 'Passer en mode clair', 'Cambiar al modo claro', 'Zum hellen Modus wechseln', 'Passa alla modalità chiara') : CB.L('Schakel naar donkere modus', 'Switch to dark mode', 'Passer en mode sombre', 'Cambiar al modo oscuro', 'Zum dunklen Modus wechseln', 'Passa alla modalità scura');
    b.setAttribute('aria-label', lbl);
    b.title = lbl;
    b.setAttribute('aria-pressed', String(dark));
    b.innerHTML = dark
      ? '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="12" cy="12" r="4.5"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/></svg>'
      : '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20 14.5A8 8 0 0 1 9.5 4a8 8 0 1 0 10.5 10.5z"/></svg>';
  };
  document.getElementById('theme-btn')?.addEventListener('click', () => {
    const next = current() === 'dark' ? 'light' : 'dark';
    root.setAttribute('data-cb', next);
    root.style.setProperty('color-scheme', next, 'important');
    try { localStorage.setItem('cb-theme', next); } catch (e) {}
    try { sessionStorage.setItem('cb-theme', next); } catch (e) {}
    paintToggle();
  });
  new MutationObserver(paintToggle).observe(root, { attributes: true, attributeFilter: ['data-theme'] });
  matchMedia('(prefers-color-scheme: dark)').addEventListener?.('change', paintToggle);
  paintToggle();

  /* ====== Mobiel menu ====== */
  const menuBtn = document.getElementById('menu-btn'), nav = document.getElementById('nav');
  menuBtn?.addEventListener('click', () => {
    const open = nav.classList.toggle('open');
    menuBtn.setAttribute('aria-expanded', open);
  });

  /* Landen-uitklapmenu in de kop: openen/sluiten, klik ernaast en Escape. */
  const dropBtn = document.getElementById('countries-btn');
  const drop = dropBtn?.closest('.nav-drop');
  const setDrop = open => {
    drop?.classList.toggle('open', open);
    dropBtn?.setAttribute('aria-expanded', String(open));
  };
  dropBtn?.addEventListener('click', () => setDrop(!drop.classList.contains('open')));
  document.addEventListener('click', e => {
    if (drop?.classList.contains('open') && !drop.contains(e.target)) setDrop(false);
  });
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape' && drop?.classList.contains('open')) { setDrop(false); dropBtn.focus(); }
  });

  /* ====== Advertenties (Google AdSense) ====== */
  CB.onOwnDomain = CB.config.domains.some(d => location.hostname === d || location.hostname.endsWith('.' + d));
  CB.fillAds = scope => (scope || document).querySelectorAll('.ad:not([data-done])').forEach(el => {
    el.dataset.done = 1;
    const id = CB.config.adSlots[el.dataset.slot || 'content'];
    if (CB.onOwnDomain && id) {
      el.innerHTML = `<ins class="adsbygoogle" style="display:block" data-ad-client="${CB.esc(CB.config.adClient)}" data-ad-slot="${CB.esc(id)}" data-ad-format="auto" data-full-width-responsive="true"></ins>`;
      try { (window.adsbygoogle = window.adsbygoogle || []).push({}); } catch (e) {}
    } else el.classList.add('empty'); // geen advertentieblok ingesteld: niets tonen, ook geen leeg vak
  });
  CB.fillAds();

  /* Cookie-instellingen opnieuw openen (Google-toestemmingsbericht).
     Opent het Google-venster niet (bericht nog niet actief, geblokkeerd of
     geen eigen domein), dan toont een terugvalmelding hoe je cookies via
     je browser beheert, in plaats van dat de knop niets lijkt te doen. */
  const consentFallback = () => {
    if (document.getElementById('cb-consent-note')) return;
    const note = document.createElement('div');
    note.id = 'cb-consent-note';
    note.className = 'note';
    note.setAttribute('role', 'status');
    note.style.cssText = 'position:fixed;left:16px;right:16px;bottom:16px;z-index:60;max-width:560px;margin:0 auto;box-shadow:var(--shadow)';
    const txt = document.createElement('p');
    txt.style.margin = '0 0 10px';
    txt.textContent = CB.L(
      'Het cookievenster van Google opende niet. Je kunt cookies altijd beheren of verwijderen via de instellingen van je browser (privacy of sitegegevens). Zonder je toestemming plaatst Google geen gepersonaliseerde advertentiecookies; je keuze van thema, taal en land bewaart deze site alleen in je eigen browser. Meer uitleg staat in het privacybeleid onderaan elke pagina.',
      'The Google cookie window did not open. You can always manage or delete cookies in your browser settings (privacy or site data). Without your consent, Google does not place personalised advertising cookies; this site keeps your theme, language and country choice only in your own browser. You can read more in the privacy policy at the bottom of every page.',
      "La fenêtre de cookies de Google ne s'est pas ouverte. Vous pouvez toujours gérer ou supprimer les cookies dans les paramètres de votre navigateur (confidentialité ou données du site). Sans votre consentement, Google ne dépose pas de cookies publicitaires personnalisés ; ce site conserve votre choix de thème, de langue et de pays uniquement dans votre navigateur. Plus d'informations dans la politique de confidentialité en bas de chaque page.",
      'La ventana de cookies de Google no se abrió. Siempre puedes gestionar o eliminar las cookies en los ajustes de tu navegador (privacidad o datos del sitio). Sin tu consentimiento, Google no coloca cookies publicitarias personalizadas; este sitio guarda tu elección de tema, idioma y país solo en tu propio navegador. Puedes leer más en la política de privacidad al final de cada página.',
      'Das Cookie-Fenster von Google hat sich nicht geöffnet. Sie können Cookies jederzeit in den Einstellungen Ihres Browsers verwalten oder löschen (Datenschutz oder Websitedaten). Ohne Ihre Einwilligung setzt Google keine personalisierten Werbe-Cookies; diese Website speichert Ihre Auswahl von Design, Sprache und Land nur in Ihrem eigenen Browser. Mehr dazu steht in der Datenschutzerklärung am Ende jeder Seite.',
      "La finestra dei cookie di Google non si è aperta. Puoi sempre gestire o eliminare i cookie nelle impostazioni del tuo browser (privacy o dati del sito). Senza il tuo consenso, Google non inserisce cookie pubblicitari personalizzati; questo sito conserva la tua scelta di tema, lingua e paese solo nel tuo browser. Puoi leggere di più nell'informativa sulla privacy in fondo a ogni pagina.");
    const close = document.createElement('button');
    close.type = 'button';
    close.className = 'btn ghost';
    close.style.cssText = 'min-height:40px;padding:0 16px';
    close.textContent = CB.L('Sluiten', 'Close', 'Fermer', 'Cerrar', 'Schließen', 'Chiudi');
    close.addEventListener('click', () => note.remove());
    note.append(txt, close);
    document.body.appendChild(note);
    close.focus();
  };
  document.querySelectorAll('[data-consent]').forEach(b => b.addEventListener('click', () => {
    let opened = false;
    try {
      window.googlefc = window.googlefc || {};
      window.googlefc.callbackQueue = window.googlefc.callbackQueue || [];
      window.googlefc.callbackQueue.push({
        CONSENT_DATA_READY: () => {
          try { window.googlefc.showRevocationMessage(); opened = true; } catch (e) { consentFallback(); }
        }
      });
    } catch (e) { consentFallback(); return; }
    /* Geen reactie van Google binnen 1,5 seconde = venster niet actief of geblokkeerd. */
    setTimeout(() => { if (!opened) consentFallback(); }, 1500);
  }));

  /* ====== Delen ====== */
  CB.canon = () => document.querySelector('link[rel=canonical]')?.href || location.href;
  const ico = {
    wa: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2zm0 18.2a8.2 8.2 0 0 1-4.2-1.1l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2zm4.5-6.1c-.2-.1-1.5-.7-1.7-.8s-.4-.1-.6.1-.7.8-.8 1-.3.2-.5.1a6.7 6.7 0 0 1-3.3-2.9c-.3-.4.2-.4.7-1.4a.5.5 0 0 0 0-.4l-.8-1.8c-.2-.5-.4-.4-.6-.4h-.5a1 1 0 0 0-.7.3 3 3 0 0 0-.9 2.2 5.1 5.1 0 0 0 1.1 2.7 11.6 11.6 0 0 0 4.4 3.9c1.6.7 2.3.8 3.1.6a2.7 2.7 0 0 0 1.8-1.3 2.2 2.2 0 0 0 .1-1.3c0-.1-.2-.2-.4-.3z"/></svg>',
    fb: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M14 8V6.5c0-.7.2-1.1 1.2-1.1H17V2.2A23 23 0 0 0 14.6 2C12.2 2 10.6 3.5 10.6 6.1V8H8v3.4h2.6V22H14V11.4h2.7L17 8z"/></svg>',
    x: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M17.8 3h3.1l-6.8 7.7 8 10.3h-6.2l-4.9-6.3L5.4 21H2.3l7.2-8.3L1.8 3h6.4l4.4 5.8zm-1.1 16.2h1.7L7.4 4.7H5.6z"/></svg>',
    li: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M4.98 3.5a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5zM3 9.75h4v11H3zm7 0h3.8v1.5h.1a4.2 4.2 0 0 1 3.8-2c4 0 4.8 2.6 4.8 6v5.5h-4v-4.9c0-1.2 0-2.7-1.7-2.7s-1.9 1.3-1.9 2.6v5H10z"/></svg>',
    tg: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M21.9 4.3 18.7 19.4c-.2 1-.9 1.3-1.8.8l-4.9-3.6-2.4 2.3c-.3.3-.5.5-1 .5l.3-5 9.2-8.3c.4-.4-.1-.6-.6-.2L6.2 13 1.3 11.4c-1-.3-1.1-1 .2-1.5L20.6 2.6c.9-.3 1.6.2 1.3 1.7z"/></svg>',
    link: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M10 14a5 5 0 0 0 7 0l3-3a5 5 0 0 0-7-7l-1 1"/><path d="M14 10a5 5 0 0 0-7 0l-3 3a5 5 0 0 0 7 7l1-1"/></svg>'
  };
  const copyLbl = CB.L('Link kopiëren', 'Copy link', 'Copier le lien', 'Copiar enlace', 'Link kopieren', 'Copia link');
  CB.shareHTML = (url, title) => {
    const u = encodeURIComponent(url), t = encodeURIComponent(title);
    return `<span>${CB.L('Delen:', 'Share:', 'Partager :', 'Compartir:', 'Teilen:', 'Condividi:')}</span>
      <a href="https://wa.me/?text=${t}%20${u}" target="_blank" rel="noopener">${ico.wa}WhatsApp</a>
      <a href="https://www.facebook.com/sharer/sharer.php?u=${u}" target="_blank" rel="noopener">${ico.fb}Facebook</a>
      <a href="https://twitter.com/intent/tweet?url=${u}&text=${t}" target="_blank" rel="noopener">${ico.x}X</a>
      <a href="https://www.linkedin.com/sharing/share-offsite/?url=${u}" target="_blank" rel="noopener">${ico.li}LinkedIn</a>
      <a href="https://t.me/share/url?url=${u}&text=${t}" target="_blank" rel="noopener">${ico.tg}Telegram</a>
      <button type="button" data-copy="${CB.esc(url)}">${ico.link}${copyLbl}</button>`;
  };
  CB.bindShare = scope => {
    (scope || document).querySelectorAll('.share [data-copy]').forEach(b => b.onclick = async () => {
      try { await navigator.clipboard.writeText(b.dataset.copy); b.lastChild.textContent = CB.L('Gekopieerd!', 'Copied!', 'Copié !', '¡Copiado!', 'Kopiert!', 'Copiato!'); }
      catch (e) { b.lastChild.textContent = b.dataset.copy; }
      setTimeout(() => b.lastChild.textContent = copyLbl, 2500);
    });
  };
  document.querySelectorAll('.share[data-share]').forEach(el => {
    el.innerHTML = CB.shareHTML(CB.canon(), el.dataset.share || document.title);
  });
  CB.bindShare();

  /* ====== Koersdata (live via CoinGecko, anders weekmomentopname) ====== */
  const API = 'https://api.coingecko.com/api/v3/';
  const getJSON = async (url, ms = 8000) => {
    const ctl = new AbortController(); const tm = setTimeout(() => ctl.abort(), ms);
    try { const r = await fetch(url, { signal: ctl.signal }); if (!r.ok) throw new Error(r.status); return await r.json(); }
    finally { clearTimeout(tm); }
  };
  let marketP = null;
  CB.market = () => marketP || (marketP = (async () => {
    const cache = CB.store.get('cb-mkt-v1');
    if (cache && Date.now() - cache.t < 180000) return { coins: cache.coins, live: true, t: cache.t };
    try {
      const d = await getJSON(API + 'coins/markets?vs_currency=eur&order=market_cap_desc&per_page=50&page=1&sparkline=true&price_change_percentage=24h,7d');
      const coins = d.map(x => ({
        id: x.id, sym: String(x.symbol).toUpperCase(), name: x.name, img: x.image, price: x.current_price,
        ch24: x.price_change_percentage_24h_in_currency ?? x.price_change_percentage_24h,
        ch7: x.price_change_percentage_7d_in_currency, cap: x.market_cap, vol: x.total_volume,
        spark: (x.sparkline_in_7d?.price || []).filter((_, i) => i % 4 === 0)
      }));
      CB.store.set('cb-mkt-v1', { t: Date.now(), coins });
      return { coins, live: true, t: Date.now() };
    } catch (e) {
      if (cache) return { coins: cache.coins, live: true, t: cache.t, stale: true };
      const s = window.CB_SNAPSHOT || { munten: [] };
      return { coins: s.munten.map(m => ({ ...m, spark: [] })), live: false, snap: s };
    }
  })());
  CB.global = async () => {
    try { const g = await getJSON(API + 'global'); return { cap: g.data.total_market_cap.eur, btcDom: g.data.market_cap_percentage.btc, ch: g.data.market_cap_change_percentage_24h_usd }; }
    catch (e) { return null; }
  };
  CB.fng = async () => {
    try {
      const d = await getJSON('https://api.alternative.me/fng/?limit=1');
      const v = +d.data[0].value;
      const nl = { 'Extreme Fear': 'Extreme angst', 'Fear': 'Angst', 'Neutral': 'Neutraal', 'Greed': 'Hebzucht', 'Extreme Greed': 'Extreme hebzucht' };
      const fr = { 'Extreme Fear': 'Peur extrême', 'Fear': 'Peur', 'Neutral': 'Neutre', 'Greed': 'Avidité', 'Extreme Greed': 'Avidité extrême' };
      const es = { 'Extreme Fear': 'Miedo extremo', 'Fear': 'Miedo', 'Neutral': 'Neutral', 'Greed': 'Codicia', 'Extreme Greed': 'Codicia extrema' };
      const de = { 'Extreme Fear': 'Extreme Angst', 'Fear': 'Angst', 'Neutral': 'Neutral', 'Greed': 'Gier', 'Extreme Greed': 'Extreme Gier' };
      const it = { 'Extreme Fear': 'Paura estrema', 'Fear': 'Paura', 'Neutral': 'Neutrale', 'Greed': 'Avidità', 'Extreme Greed': 'Avidità estrema' };
      return { v, label: CB.L(nl[d.data[0].value_classification] || d.data[0].value_classification, d.data[0].value_classification, fr[d.data[0].value_classification] || d.data[0].value_classification, es[d.data[0].value_classification] || d.data[0].value_classification, de[d.data[0].value_classification] || d.data[0].value_classification, it[d.data[0].value_classification] || d.data[0].value_classification) };
    } catch (e) { return null; }
  };
  CB.sourceNote = m => m.live
    ? CB.L('Live koersen in euro via CoinGecko · bijgewerkt ', 'Live prices in euro via CoinGecko · updated ', 'Cours en direct en euros via CoinGecko · mis à jour à ', 'Precios en directo en euros vía CoinGecko · actualizado a las ', 'Live-Kurse in Euro über CoinGecko · aktualisiert um ', 'Quotazioni in tempo reale in euro da CoinGecko · aggiornate alle ') + new Date(m.t).toLocaleTimeString(CB.loc, { hour: '2-digit', minute: '2-digit' })
    : CB.L(`Momentopname ${CB.esc(m.snap?.datum || '')} — ${CB.esc(m.snap?.noot || '')}`, `Snapshot ${CB.esc(m.snap?.datum_en || m.snap?.datum || '')} — ${CB.esc(m.snap?.noot_en || '')}`, `Instantané ${CB.esc(m.snap?.datum_fr || m.snap?.datum || '')} — ${CB.esc(m.snap?.noot_fr || '')}`, `Instantánea ${CB.esc(m.snap?.datum_es || m.snap?.datum || '')} — ${CB.esc(m.snap?.noot_es || '')}`, `Momentaufnahme ${CB.esc(m.snap?.datum_de || m.snap?.datum || '')} — ${CB.esc(m.snap?.noot_de || '')}`, `Istantanea ${CB.esc(m.snap?.datum_it || m.snap?.datum || '')} — ${CB.esc(m.snap?.noot_it || '')}`);

  /* ====== Nieuws ====== */
  CB.news = () => window.CB_NIEUWS || [];
  const CATS = {
    en: { Markt: 'Markets', Macro: 'Macro', Regelgeving: 'Regulation', Veiligheid: 'Security', Technologie: 'Technology', Bedrijven: 'Companies' },
    fr: { Markt: 'Marchés', Macro: 'Macro', Regelgeving: 'Réglementation', Veiligheid: 'Sécurité', Technologie: 'Technologie', Bedrijven: 'Entreprises' },
    es: { Markt: 'Mercados', Macro: 'Macro', Regelgeving: 'Regulación', Veiligheid: 'Seguridad', Technologie: 'Tecnología', Bedrijven: 'Empresas' },
    de: { Markt: 'Märkte', Macro: 'Makro', Regelgeving: 'Regulierung', Veiligheid: 'Sicherheit', Technologie: 'Technologie', Bedrijven: 'Unternehmen' },
    it: { Markt: 'Mercati', Macro: 'Macro', Regelgeving: 'Regole', Veiligheid: 'Sicurezza', Technologie: 'Tecnologia', Bedrijven: 'Aziende' }
  };
  CB.cat = c => (CATS[CB.lang] || {})[c] || c;
  /* landcode van een bericht als label, bv. "België" */
  CB.landName = c => ({
    BE: CB.L('België', 'Belgium', 'Belgique', 'Bélgica', 'Belgien', 'Belgio'),
    NL: CB.L('Nederland', 'Netherlands', 'Pays-Bas', 'Países Bajos', 'Niederlande', 'Paesi Bassi'),
    FR: CB.L('Frankrijk', 'France', 'France', 'Francia', 'Frankreich', 'Francia'),
    ES: CB.L('Spanje', 'Spain', 'Espagne', 'España', 'Spanien', 'Spagna'),
    DE: CB.L('Duitsland', 'Germany', 'Allemagne', 'Alemania', 'Deutschland', 'Germania'),
    IT: CB.L('Italië', 'Italy', 'Italie', 'Italia', 'Italien', 'Italia'),
    AT: CB.L('Oostenrijk', 'Austria', 'Autriche', 'Austria', 'Österreich', 'Austria'),
    GB: CB.L('Verenigd Koninkrijk', 'United Kingdom', 'Royaume-Uni', 'Reino Unido', 'Vereinigtes Königreich', 'Regno Unito'),
    EU: CB.L('Europa', 'Europe', 'Europe', 'Europa', 'Europa', 'Europa')
  })[c] || c;
  CB.slug = s => String(s).toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '').slice(0, 60);
}
