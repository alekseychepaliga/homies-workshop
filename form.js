(() => {
  const MAX_PHOTOS = 6;
  const MAX_MB = 15;
  const PHONE = '<a href="tel:+380681818979">+380 (68) 18-18-979</a>';

  const modal = document.getElementById('calc');
  const form = modal.querySelector('.form');
  const done = modal.querySelector('.done');
  const status = form.querySelector('.form__status');
  const submit = form.querySelector('.form__submit');
  const { name, phone } = form.elements;
  const calm = matchMedia('(prefers-reduced-motion: reduce)');

  [...form.children].forEach((el, i) => el.style.setProperty('--n', i));

  /* ---------- Открытие и закрытие ---------- */
  /* Одна форма на всё: заголовок и подсказки зависят от услуги.
     data-service — услуга известна заранее, data-pick — человек отмечает одну или несколько в форме,
     data-call — только имя и телефон, чтобы перезвонили,
     data-merch — тоже имя и телефон, а товар с ценой уходит в заявку из data-service. */
  const SERVICES = {
    'Фарбування': { title: 'Замовити фарбування', task: 'Перефарбувати диски в графіт або супорти в жовтий' },
    'Полірування': { title: 'Замовити полірування', task: 'Відполірувати полиці дисків до дзеркального стану' },
    'Алмазна проточка': { title: 'Замовити алмазну проточку', task: 'Оновити проточку та покрити диски лаком' },
    'Ремонт дисків': { title: 'Замовити ремонт дисків', task: 'Прибрати бордюрку, диск бʼє на швидкості' },
    'Шиномонтаж': { title: 'Замовити шиномонтаж', task: 'Перевзути 4 колеса та відбалансувати' },
    'Браш-шліфування': { title: 'Замовити браш-шліфування', task: 'Зробити браш на лицьовій частині дисків і покрити лаком' },
    'Фарбування дисків': { task: 'Перефарбувати диски в графіт' },
    'Фарбування супортів': { task: 'Пофарбувати супорти в жовтий та нанести логотип', calipers: true },
  };
  const title = form.querySelector('.form__title');
  const task = form.elements.task;
  const pick = form.querySelector('.services-pick');
  const sizes = form.querySelector('.diameter-pick');
  const preset = form.querySelector('[type=hidden][name=service]');
  const photosLabel = document.getElementById('l-photos');
  const lead = form.querySelector('.form__lead');
  const details = form.querySelectorAll('.for-order');
  let calling = false;
  const base = { title: title.textContent, lead: lead.textContent, task: task.placeholder, photos: photosLabel.textContent, submit: submit.textContent };

  const suit = list => {
    const calipers = list.filter(n => SERVICES[n]?.calipers).length;
    const only = calipers > 0 && calipers === list.length; // одни супорты: диаметр не нужен
    task.placeholder = list.length === 1 && SERVICES[list[0]]?.task ? T(SERVICES[list[0]].task) : base.task;
    sizes.hidden = sizes.disabled = only;
    photosLabel.textContent = only ? T('Фотографії супортів') : calipers || list.includes('Фарбування') ? T('Фотографії деталей') : base.photos;
  };
  const picked = () => [...pick.querySelectorAll(':checked')].map(i => i.value);
  pick.addEventListener('change', () => suit(picked()));

  const open = e => {
    const { service = '', pick: choose, call, merch } = e.currentTarget.dataset;
    const choosing = choose !== undefined;
    pick.hidden = pick.disabled = !choosing;
    preset.disabled = choosing;
    preset.value = service;
    title.textContent = choosing ? T('Замовити послугу') : SERVICES[service] ? T(SERVICES[service].title) : base.title;
    submit.firstElementChild.textContent = choosing || service ? T('Надіслати заявку') : base.submit;
    suit(choosing ? picked() : [service]);
    calling = call !== undefined || merch !== undefined;
    details.forEach(el => { el.hidden = calling; });
    task.disabled = calling;
    lead.textContent = calling ? T('Залиште номер, і майстер передзвонить вам') : base.lead;
    if (calling) {
      sizes.hidden = sizes.disabled = true;
    }
    if (call !== undefined) {
      preset.value = 'Консультація';
      title.textContent = T('Замовити консультацію');
      submit.firstElementChild.textContent = T('Передзвонити');
    }
    if (merch !== undefined) {
      const card = e.currentTarget.closest('.merch__card');
      title.textContent = T('Замовити мерч');
      lead.textContent = [...card.querySelectorAll('.merch__name, .merch__price')].map(el => el.textContent).join(' — ');
    }
    form.hidden = false;
    done.hidden = true;
    status.hidden = true;
    modal.showModal();
    modal.scrollTop = 0;
    document.documentElement.classList.add('modal-open');
  };
  const close = () => {
    if (!modal.open || modal.classList.contains('is-closing')) return;
    if (calm.matches) return modal.close();
    modal.classList.add('is-closing');
    setTimeout(() => modal.close(), 220);
  };
  document.querySelectorAll('[data-open="calc"]').forEach(b => b.addEventListener('click', open));
  modal.querySelectorAll('[data-close]').forEach(b => b.addEventListener('click', close));
  modal.addEventListener('pointerdown', e => e.target === modal && close()); // клик по фону
  modal.addEventListener('cancel', e => { if (e.target === modal) { e.preventDefault(); close(); } });
  modal.addEventListener('close', () => {
    modal.classList.remove('is-closing');
    document.documentElement.classList.remove('modal-open');
  });

  /* ---------- Телефон: 0681234567 → +380 68 123 45 67 ---------- */
  const digits = s => s.replace(/\D/g, '');
  const isForeign = s => /^\s*\+(?!3?8?0?$|380)/.test(s.replace(/[\s()-]/g, ''));
  const formatPhone = s => {
    if (isForeign(s)) return s;
    const d = digits(s).replace(/^(380|80|0)/, '').slice(0, 9);
    if (!d) return s;
    return ['+380', d.slice(0, 2), d.slice(2, 5), d.slice(5, 7), d.slice(7)].filter(Boolean).join(' ');
  };
  phone.addEventListener('input', e => {
    const typing = !e.inputType?.startsWith('delete');
    if (typing && phone.selectionStart === phone.value.length) phone.value = formatPhone(phone.value);
  });
  phone.addEventListener('blur', () => { phone.value = formatPhone(phone.value); });

  /* ---------- Проверка ---------- */
  const rules = [
    [pick, () => pick.disabled || picked().length > 0],
    [name, () => name.value.trim().length > 1],
    [phone, () => isForeign(phone.value) ? digits(phone.value).length >= 10 : digits(formatPhone(phone.value)).length === 12],
  ];
  const mark = (input, ok) => {
    input.setAttribute('aria-invalid', !ok);
    document.getElementById(input.getAttribute('aria-describedby')).hidden = ok;
    return ok;
  };
  rules.forEach(([input, ok]) => input.addEventListener('input', () => {
    if (input.getAttribute('aria-invalid') === 'true' && ok()) mark(input, true);
  }));

  /* ---------- Фотографии ---------- */
  const box = form.querySelector('.photos');
  const add = box.querySelector('.photos__add');
  const picker = document.getElementById('f-photos');
  const photoErr = document.getElementById('e-photos');
  let photos = [];

  const refresh = () => box.classList.toggle('is-full', photos.length >= MAX_PHOTOS);
  const addPhotos = files => {
    if (calling) return;
    const problems = new Set();
    for (const file of files) {
      if (!file.type.startsWith('image/') && !/\.hei[cf]$/i.test(file.name)) { problems.add(T('Можна додати лише зображення.')); continue; }
      if (file.size > MAX_MB * 1024 * 1024) { problems.add(T('Фото має бути до {n} МБ.', { n: MAX_MB })); continue; }
      if (photos.length >= MAX_PHOTOS) { problems.add(T('Можна додати до {n} фото.', { n: MAX_PHOTOS })); break; }
      photos.push(file);

      const item = document.createElement('div');
      item.className = 'photo';
      const img = new Image();
      const url = URL.createObjectURL(file);
      img.alt = file.name;
      img.onload = () => URL.revokeObjectURL(url);
      img.onerror = () => { // HEIC показывает не каждый браузер — тогда имя файла
        const label = document.createElement('span');
        label.textContent = file.name;
        img.replaceWith(label);
      };
      img.src = url;
      const del = document.createElement('button');
      del.type = 'button';
      del.setAttribute('aria-label', T('Видалити {n}', { n: file.name }));
      del.onclick = () => {
        photos = photos.filter(f => f !== file);
        item.remove();
        photoErr.hidden = true;
        refresh();
        picker.focus();
      };
      item.append(img, del);
      add.before(item);
    }
    photoErr.textContent = [...problems].join(' ');
    photoErr.hidden = !problems.size;
    refresh();
  };
  picker.addEventListener('change', () => { addPhotos(picker.files); picker.value = ''; });
  modal.addEventListener('dragover', e => { e.preventDefault(); box.classList.add('is-drag'); });
  modal.addEventListener('dragleave', e => { if (!modal.contains(e.relatedTarget)) box.classList.remove('is-drag'); });
  modal.addEventListener('drop', e => { e.preventDefault(); box.classList.remove('is-drag'); addPhotos(e.dataTransfer.files); });

  /* ---------- Отправка ---------- */
  const fail = html => { status.innerHTML = html; status.hidden = false; status.scrollIntoView({ block: 'nearest' }); };

  form.addEventListener('submit', async e => {
    e.preventDefault();
    status.hidden = true;
    phone.value = formatPhone(phone.value);
    const bad = rules.filter(([input, ok]) => !mark(input, ok()));
    if (bad.length) return (bad[0][0].querySelector('input') ?? bad[0][0]).focus();

    const url = form.dataset.endpoint;
    if (!url) return fail(T('Онлайн-заявки ще не підключені. Зателефонуйте нам: {n}', { n: PHONE }));

    const data = new FormData(form);
    data.set('service', data.getAll('service').join(', ')); // несколько услуг — одной строкой
    if (!calling) photos.forEach(f => data.append('photos', f, f.name));
    const label = submit.firstElementChild;
    const text = label.textContent;
    submit.disabled = true;
    label.textContent = T('Надсилаємо…');
    try {
      const res = await fetch(url, { method: 'POST', body: data, headers: { Accept: 'application/json' } });
      if (!res.ok) throw new Error(res.status);
      form.reset();
      photos = [];
      box.querySelectorAll('.photo').forEach(p => p.remove());
      refresh();
      form.hidden = true;
      done.hidden = false;
      done.focus();
    } catch {
      fail(T('Не вдалося надіслати заявку. Спробуйте ще раз або зателефонуйте: {n}', { n: PHONE }));
    } finally {
      submit.disabled = false;
      label.textContent = text;
    }
  });
})();
