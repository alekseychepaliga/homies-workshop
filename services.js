(() => {
  const root = document.getElementById('services');
  const pin = root.querySelector('.services__pin');
  const stage = root.querySelector('.services__stage');
  const header = document.querySelector('.header');

  /* ---------- Шапка: на светлом экране градиент сменяется чёрной плашкой ---------- */
  const paintHeader = () => {
    const r = root.getBoundingClientRect();
    header.classList.toggle('is-solid', r.top < header.offsetHeight * 2.6 && r.bottom > header.offsetHeight);
  };
  addEventListener('scroll', paintHeader, { passive: true });
  addEventListener('resize', paintHeader);
  paintHeader();

  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return; // услуги просто идут друг под другом, фото листаются пальцем

  /* ---------- Услуги ----------
     Скролл вниз сначала везёт фото открытой услуги влево, потом следующая услуга
     поднимается снизу, раскрывается и вытесняет её вверх. Заголовок «Послуги» стоит. */
  const PUSH = .8; // сколько прокрутки занимает смена услуги, в её высотах
  const items = [...root.querySelectorAll('.service')].map(el => ({
    el, head: el.querySelector('.sub'), shots: el.querySelector('.service__shots'), cta: el.querySelector('.cta'),
    photos: [...el.querySelectorAll('.service__shots img')],
  }));
  root.classList.add('is-pinned');

  let total = 0, top = 0, row = 0, inset = 0, clear = 0, s = 0, raf = 0;
  const clamp = v => Math.min(1, Math.max(0, v));

  const draw = () => {
    // какая услуга открыта и на какую долю её уже вытеснили
    let cur = items.length - 1, x = 0, push = 0, left = s;
    for (const [i, it] of items.entries()) {
      if (left <= it.travel || i === items.length - 1) { cur = i; x = Math.min(left, it.travel); break; }
      left -= it.travel;
      if (left < it.h * PUSH) { cur = i; x = it.travel; push = left / (it.h * PUSH); break; }
      left -= it.h * PUSH;
    }
    let y = -items[cur].h * push;
    items.forEach((it, i) => {
      const wait = clamp(i - cur - push); // 0 — открыта, 1 — ждёт своей очереди одной строкой
      const h = i < cur ? 0 : it.h + (row - it.h) * wait;
      it.el.style.visibility = i < cur ? 'hidden' : '';
      it.cta.tabIndex = i === cur + Math.round(push) ? 0 : -1;
      if (i < cur) return;
      it.el.style.transform = `translate3d(${inset * wait}px,${y}px,0)`;
      it.el.style.clipPath = wait ? `inset(0 0 ${(it.h - it.line) * wait}px 0)` : ''; // в очереди виден только заголовок
      const shift = i === cur ? x : 0;
      it.shots.style.transform = `translate3d(${-shift}px,0,0)`;
      // фото, уехавшие влево, гаснут раньше, чем поднимутся до заголовка «Послуги»
      it.photos.forEach(p => { p.style.opacity = i === cur && push && p.offsetLeft - shift < clear ? clamp(1 - push / .16) : ''; });
      y += h;
    });
  };

  const target = () => Math.min(total, Math.max(0, top - pin.getBoundingClientRect().top));
  const step = () => {
    const to = target();
    s += (to - s) * .18;
    if (Math.abs(to - s) < .3) s = to;
    draw();
    raf = s === to ? 0 : requestAnimationFrame(step);
  };
  const wake = () => { raf ||= requestAnimationFrame(step); };

  const measure = () => {
    const wide = innerWidth >= 1200;
    row = parseFloat(getComputedStyle(items[0].head).lineHeight) * 2.2;
    inset = wide ? 13 * innerWidth / 1920 : 0;
    clear = wide ? root.querySelector('.title .ch:last-child').getBoundingClientRect().right : 0;
    total = 0;
    items.forEach((it, i) => {
      it.h = it.el.offsetHeight;
      it.line = it.head.offsetHeight;
      const last = it.photos.at(-1), box = getComputedStyle(it.shots);
      // последнее фото останавливается у правого поля
      it.travel = Math.max(0, last.offsetLeft + last.offsetWidth + parseFloat(box.paddingRight) - it.shots.clientWidth);
      total += it.travel + (i < items.length - 1 ? it.h * PUSH : 0);
    });
    top = Math.min(0, innerHeight - stage.offsetHeight);
    stage.style.top = top + 'px';
    pin.style.height = stage.offsetHeight + total + 'px';
    s = target();
    draw();
    paintHeader();
  };
  measure();
  new ResizeObserver(measure).observe(stage);
  document.fonts?.ready.then(measure);
  addEventListener('resize', measure);
  addEventListener('scroll', wake, { passive: true });

  /* ---------- Появление: как на первых двух экранах ---------- */
  document.addEventListener('homies:go', () => {
    const io = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return;
      io.disconnect();
      root.classList.add('in');
    }, { rootMargin: '0px 0px -45% 0px' });
    io.observe(stage);
  }, { once: true });
})();
