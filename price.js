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
      <fieldset class="price__sizes"><legend>${T('Діаметр диска')}</legend><div>${sizes.map((s, i) =>
        `<label><input type="radio" name="size-${t}" value="${i}"${i ? '' : ' checked'}><span>${s.name}</span></label>`).join('')}</div></fieldset>
      <table class="price__list" aria-labelledby="${table.getAttribute('aria-labelledby')}">
        <thead><tr><th scope="col">${T('К-ть дисків')}</th>${counts.map(c => `<th scope="col">${c}</th>`).join('')}</tr></thead>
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

  /* ---------- Мобильный вид шиномонтажа ----------
     Выбор типа авто и диаметра, ниже работы строками с одной ценой. */
  document.querySelectorAll('.price__table[data-by="car"]').forEach((table, t) => {
    const names = [...table.tHead.rows[0].cells].slice(1).map(th => th.innerHTML);
    const cars = [...table.tBodies].map(body => ({
      name: body.dataset.short,
      sizes: [...body.rows].slice(1).map(tr => ({
        name: tr.cells[0].textContent,
        prices: [...tr.querySelectorAll('td')].map(td => td.textContent),
      })),
    }));
    const radios = (group, list, on) => list.map((x, i) =>
      `<label><input type="radio" name="${group}-${t}" value="${i}"${i === on ? ' checked' : ''}><span>${x.name}</span></label>`).join('');

    const box = document.createElement('div');
    box.className = 'price__small price__small--one price__small--tyres';
    box.innerHTML = `
      <fieldset class="price__sizes price__cars"><legend>${T('Тип авто')}</legend><div>${radios('car', cars, 0)}</div></fieldset>
      <fieldset class="price__sizes price__rims"><legend>${T('Діаметр диска')}</legend><div></div></fieldset>
      <table class="price__list" aria-labelledby="${table.getAttribute('aria-labelledby')}">
        <thead><tr><th scope="col">${T('Послуга')}</th><th scope="col">${T('Вартість, грн')}</th></tr></thead>
        <tbody>${names.map(n => `<tr><th scope="row">${n}</th><td></td></tr>`).join('')}</tbody>
      </table>`;
    const rims = box.querySelector('.price__rims div');
    const cells = box.querySelectorAll('tbody td');
    let car = cars[0], size = car.sizes[0];
    const show = () => cells.forEach((td, i) => { td.textContent = size.prices[i]; });
    const list = () => { rims.innerHTML = radios('rim', car.sizes, car.sizes.indexOf(size)); show(); };
    box.addEventListener('change', e => {
      if (e.target.closest('.price__cars')) {
        car = cars[e.target.value];
        size = car.sizes.find(s => s.name === size.name) ?? car.sizes[0]; // тот же диаметр, если он есть
        list();
      } else {
        size = car.sizes[e.target.value];
        show();
      }
    });
    list();
    table.closest('.price__wide').after(box);
  });

  /* ---------- Мобильный вид таблицы из одной строки цен ----------
     Подписи берутся из data-group и data-name каждой цены. */
  document.querySelectorAll('.price__table[data-by="cell"]').forEach(table => {
    let group;
    const rows = [...table.querySelectorAll('td')].map(td => {
      const head = td.dataset.group === group ? '' : `<tr class="price__group"><th scope="rowgroup" colspan="2">${group = td.dataset.group}</th></tr>`;
      return `${head}<tr><th scope="row">${td.dataset.name}</th><td>${td.textContent}</td></tr>`;
    });
    const box = document.createElement('div');
    box.className = 'price__small price__small--one';
    box.innerHTML = `<table class="price__list" aria-labelledby="${table.getAttribute('aria-labelledby')}">
      <thead><tr><th scope="col">${T('Послуга')}</th><th scope="col">${T('Вартість, грн')}</th></tr></thead><tbody>${rows.join('')}</tbody></table>`;
    table.closest('.price__wide').after(box);
  });
})();
