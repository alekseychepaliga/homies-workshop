(() => {
  /* ---------- Мобильный вид таблиц «по диаметрам» ----------
     Сверху выбор диаметра, ниже услуги строками и количество дисков столбцами.
     Всё берётся из большой таблицы, отдельно цены нигде не записаны. */
  document.querySelectorAll('.price__table[data-by="diameter"]').forEach((table, t) => {
    const [top, sub] = table.tHead.rows;
    const subs = [...(sub?.cells ?? [])];
    const lines = []; // { group } — чёрная полоса, { name } — услуга
    [...top.cells].slice(2).forEach(th => {
      if (th.colSpan === 1) return lines.push({ name: th.innerHTML });
      lines.push({ group: th.innerHTML });
      subs.splice(0, th.colSpan).forEach(s => lines.push({ name: s.innerHTML }));
    });
    const sizes = [...table.tBodies].map(body => ({
      name: body.rows[0].cells[0].textContent,
      rows: [...body.rows].map(tr => ({
        count: tr.querySelector('[scope="row"]').textContent,
        prices: [...tr.querySelectorAll('td')].map(td => td.textContent),
      })),
    }));
    const counts = sizes[0].rows.map(r => r.count);

    const box = document.createElement('div');
    box.className = 'price__small';
    box.innerHTML = `
      <fieldset class="price__sizes"><legend>Діаметр диска</legend><div>${sizes.map((s, i) =>
        `<label><input type="radio" name="size-${t}" value="${i}"${i ? '' : ' checked'}><span>${s.name}</span></label>`).join('')}</div></fieldset>
      <table class="price__list" aria-labelledby="${table.getAttribute('aria-labelledby')}">
        <thead><tr><th scope="col">К-ть дисків</th>${counts.map(c => `<th scope="col">${c}</th>`).join('')}</tr></thead>
        <tbody>${lines.map(l => l.group
          ? `<tr class="price__group"><th scope="colgroup" colspan="${counts.length + 1}">${l.group}</th></tr>`
          : `<tr><th scope="row">${l.name}</th>${counts.map(() => '<td></td>').join('')}</tr>`).join('')}</tbody>
      </table>`;
    const rows = [...box.querySelectorAll('tbody tr:not(.price__group)')];
    const show = i => rows.forEach((tr, line) =>
      tr.querySelectorAll('td').forEach((td, c) => { td.textContent = sizes[i].rows[c].prices[line]; }));
    box.addEventListener('change', e => show(e.target.value));
    show(0);
    table.closest('.price__wide').after(box);
  });
})();
