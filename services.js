(() => {
  const root = document.getElementById('services');
  const pin = root.querySelector('.services__pin');
  const stage = root.querySelector('.services__stage');
  const list = root.querySelector('.services__list');
  const header = document.querySelector('.header');
  const price = root.querySelector('.price-link');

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
  const PUSH = .8;  // сколько прокрутки занимает смена услуги, в её высотах
  const HOLD = .3;  // сколько стоит на месте кнопка «Замовити…», прежде чем услуга уедет
  const items = [...root.querySelectorAll('.service')].map(el => ({
    el, copy: el.querySelector('.service__copy'), shots: el.querySelector('.service__shots'),
    line: el.querySelector('.service__line'), order: el.querySelector('.order'),
    photos: [...el.querySelector('.service__shots').children],
  }));
  root.classList.add('is-pinned');
  const title = root.querySelector('.title');
  const over = title.cloneNode(true);
  over.classList.add('title--over');
  over.setAttribute('aria-hidden', 'true');
  title.after(over);

  let total = 0, top = 0, gap = 0, wide = true, s = 0, raf = 0;
  const clamp = v => Math.min(1, Math.max(0, v));

  const draw = () => {
    // какая услуга открыта и на какую долю её уже вытеснили
    let cur = items.length - 1, x = 0, push = 0, left = s;
    for (const [i, it] of items.entries()) {
      if (left <= it.travel + it.hold || i === items.length - 1) { cur = i; x = Math.min(left, it.travel); break; }
      left -= it.travel + it.hold;
      if (left < it.h * PUSH) { cur = i; x = it.travel; push = left / (it.h * PUSH); break; }
      left -= it.h * PUSH;
    }
    let y = -items[cur].h * push;
    items.forEach((it, i) => {
      const wait = clamp(i - cur - push); // 0 — открыта, 1 — ждёт очереди: видны заголовок и описание
      const h = i < cur ? 0 : it.h + (it.row - it.h) * wait;
      it.el.style.visibility = i < cur ? 'hidden' : '';
      if (i < cur) return;
      it.el.style.transform = `translate3d(0,${y}px,0)`;
      // фото раскрываются под описанием сверху вниз, черта под услугой отъезжает и гаснет
      const shut = it.shots.offsetTop + it.shots.offsetHeight - h + 2 * gap * wait;
      it.shots.style.clipPath = wait ? `inset(0 -9999px ${Math.max(0, shut)}px -9999px)` : '';
      it.line.style.transform = `translate3d(0,${h - gap}px,0)`;
      it.line.style.opacity = wait;
      const shift = i === cur ? x : 0;
      it.shots.style.transform = `translate3d(${-shift}px,0,0)`;
      y += h;
    });
    // уезжая вверх, фото проходят под заголовком: на них он виден белым
    let mask = '';
    if (wide && push) {
      const t = over.getBoundingClientRect();
      items[cur].photos.forEach(p => {
        const r = p.getBoundingClientRect();
        if (r.left < t.right && r.right > t.left && r.top < t.bottom && r.bottom > t.top)
          mask += `M${r.left - t.left} ${r.top - t.top}h${r.width}v${r.height}h${-r.width}z`;
      });
    }
    over.style.clipPath = mask ? `path('${mask}')` : '';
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
    wide = innerWidth >= 1200;
    gap = wide ? 42.5 * Math.min(innerWidth / 1920, innerHeight / 1080) : 20;
    total = 0;
    items.forEach((it, i) => {
      if (!wide) it.shots.style.setProperty('--room', list.clientHeight - it.shots.offsetTop - 44 + 'px'); // фото занимают место, что осталось под описанием
      it.h = it.el.offsetHeight;
      it.row = it.copy.offsetTop + it.copy.offsetHeight + 2 * gap;
      it.hold = it.h * HOLD;
      it.from = total;
      const last = it.photos.at(-1), box = getComputedStyle(it.shots);
      // кнопка «Замовити…» останавливается у правого поля
      it.travel = Math.max(0, last.offsetLeft + last.offsetWidth + parseFloat(box.paddingRight) - it.shots.clientWidth);
      total += it.travel + it.hold + (i < items.length - 1 ? it.h * PUSH : 0);
    });
    top = Math.min(0, innerHeight - stage.offsetHeight);
    stage.style.top = top + 'px';
    pin.style.height = stage.offsetHeight + total + 'px';
    // кнопка прайса встаёт под фото последней услуги, а не под пустым низом экрана
    const end = items.at(-1).shots;
    price.style.marginTop = 2 * gap + list.offsetTop + end.offsetTop + end.offsetHeight - stage.offsetHeight + 'px';
    s = target();
    draw();
    paintHeader();
  };
  measure();
  new ResizeObserver(measure).observe(stage);
  document.fonts?.ready.then(measure);
  addEventListener('resize', measure);
  addEventListener('scroll', wake, { passive: true });

  // С клавиатуры: подвезти кнопку «Замовити…», на которую перешли табом
  items.forEach(it => it.order.addEventListener('focus', () => {
    if (it.order.matches(':focus-visible')) scrollTo({ top: scrollY + pin.getBoundingClientRect().top - top + it.from + it.travel + 1 });
  }));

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
