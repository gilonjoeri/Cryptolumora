/* CryptoLumora — pagina van één week: filteren op onderwerp. De tekst zelf staat in de HTML. */
{
  const CB = window.CB, list = document.getElementById('w-list'), box = document.getElementById('w-filters');
  const arts = [...list.querySelectorAll('.art')], cats = [...new Set(arts.map(a => a.dataset.cat))];
  const ALL = CB.L('Alles', 'All', 'Tout', 'Todo', 'Alle', 'Tutte');
  const kop = [...list.children].filter(e => !e.classList.contains('art')); // titel en uitleg van 'Nieuws per land'
  if (cats.length > 1) {
    box.setAttribute('aria-label', CB.L('Filter op onderwerp', 'Filter by topic', 'Filtrer par thème', 'Filtrar por tema', 'Nach Thema filtern', 'Filtra per argomento'));
    [ALL, ...cats].forEach((c, i) => {
      const b = document.createElement('button');
      b.type = 'button'; b.textContent = i ? CB.cat(c) : ALL; b.setAttribute('aria-pressed', String(!i));
      b.addEventListener('click', () => {
        box.querySelectorAll('button').forEach(x => x.setAttribute('aria-pressed', String(x === b)));
        arts.forEach(a => { a.hidden = !!i && a.dataset.cat !== c; });
        const land = arts.some(a => !a.hidden && a.querySelector('.tag.land'));
        kop.forEach(e => { e.hidden = !land; });
      });
      box.append(b);
    });
    box.hidden = false;
  }
}
