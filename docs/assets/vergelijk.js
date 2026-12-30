/* CryptoLumora — belasting vergelijken. Zelfde rekenregels als tools/vergelijk.py (tools/controle.py bewaakt dat). */
{
  const CB = window.CB, $ = id => document.getElementById(id);
  const GBP = 1.15; // aanname: 1 pond is ongeveer 1,15 euro
  const ES = [[6000, .19], [50000, .21], [200000, .23], [300000, .27], [Infinity, .30]];
  const num = id => Math.max(0, parseFloat(String($(id).value).replace(',', '.')) || 0);

  CB.vergelijk = (winst, waarde, lang, tarief) => {
    let es = 0, prev = 0;
    for (const [top, r] of ES) { if (winst > prev) es += (Math.min(winst, top) - prev) * r; prev = top; }
    const gb = Math.max(0, winst - 3000 * GBP);
    return {
      BE: Math.max(0, winst - 10000) * .10,
      NL: Math.min(Math.max(0, waarde - 59357) * .06, winst) * .36,
      FR: winst * .314, ES: es,
      DE: lang || winst < 1000 ? 0 : winst * Math.min(45, Math.max(0, tarief)) / 100,
      IT: winst * .33, AT: winst * .275, GB: gb * .24, GB_laag: gb * .18
    };
  };

  const eur = v => CB.eur(Math.round(v), { dec: 0 });
  const body = $('v-body');
  const draw = () => {
    const winst = num('v-winst');
    const r = CB.vergelijk(winst, num('v-waarde'), $('v-lang').value === '1', num('v-tarief'));
    const rijen = [...body.rows], top = Math.max(...rijen.map(t => r[t.dataset.c]), 1);
    for (const t of rijen) {
      const c = t.dataset.c, v = r[c];
      t.querySelector('.tbar i').style.width = (v / top * 100).toFixed(1) + '%';
      t.querySelector('b').textContent = c === 'GB' && Math.round(r.GB_laag) !== Math.round(v) ? `${eur(r.GB_laag)} – ${eur(v)}` : eur(v);
      t.lastElementChild.textContent = new Intl.NumberFormat(CB.loc, { style: 'percent', minimumFractionDigits: 1, maximumFractionDigits: 1 }).format(winst ? v / winst : 0);
    }
    rijen.sort((a, b) => r[a.dataset.c] - r[b.dataset.c]).forEach(t => body.append(t));
  };
  ['v-winst', 'v-waarde', 'v-lang', 'v-tarief'].forEach(id => $(id).addEventListener('input', draw));
  draw();
}
