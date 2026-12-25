(() => {
  const root = document.documentElement;
  const $ = (s, c = document) => c.querySelector(s);
  const $$ = (s, c = document) => [...c.querySelectorAll(s)];
  const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------- Разметка для анимаций ---------- */
  $$('.box').forEach(box => {
    for (let i = 0; i < 4; i++) {
      const corner = document.createElement('b');
      corner.className = 'corner';
      box.append(corner);
    }
  });
  $$('.title').forEach(title => {
    let n = 0;
    $$('.line', title).forEach(line => {
      line.innerHTML = [...line.textContent]
        .map(c => `<span class="ch" aria-hidden="true" style="--n:${n++}">${c}</span>`).join('');
    });
  });
  ['.nav a', '.phone a'].forEach(s => $$(s).forEach((a, i) => a.style.setProperty('--n', i)));

  /* ---------- Мобильное меню ---------- */
  const burger = $('.burger');
  const toggle = open => {
    if (open) root.classList.add('menu-used');
    root.classList.toggle('menu-open', open);
    burger.setAttribute('aria-expanded', open);
  };
  burger.addEventListener('click', () => toggle(!root.classList.contains('menu-open')));
  $$('.menu a').forEach(a => a.addEventListener('click', () => toggle(false)));
  // активен пункт той секции, которая сейчас посередине экрана
  const spy = new IntersectionObserver(entries => entries.forEach(e => {
    $$(`:is(.nav, .foot__nav) a[href="#${e.target.id}"]`).forEach(link => {
      link.classList.toggle('is-active', e.isIntersecting);
      if (e.isIntersecting) link.setAttribute('aria-current', 'true');
      else link.removeAttribute('aria-current');
    });
  }), { rootMargin: '-50% 0px -50% 0px' });
  $$('section[id]').forEach(s => spy.observe(s));
  addEventListener('keydown', e => e.key === 'Escape' && toggle(false));

  // Внутренние страницы: без видео и прелоадера, всё появляется сразу
  if (!$('.hero')) return root.classList.add('go');

  /* ---------- Карусель ----------
     Видео стоят встык. Уехавшее влево переставляется в конец,
     а пока оно видно с обоих краёв, правую копию рисует canvas. */
  const SECONDS_PER_TILE = 18;
  const hero = $('.hero');
  const track = $('.reel__track');
  const tiles = $$('.tile:not(.tile--ghost)');
  const videos = tiles.map(t => $('video', t));

  /* Чёрная плашка меню появляется, когда первый экран уехал под шапку */
  const header = $('.header');
  const paintHeader = () => header.classList.toggle('is-top', hero.getBoundingClientRect().bottom > header.offsetHeight + 8);
  addEventListener('scroll', paintHeader, { passive: true });
  addEventListener('resize', paintHeader);
  paintHeader();

  const ghost = $('.tile--ghost');
  const ctx = ghost.getContext('2d');
  let w = 0, vw = 0, progress = 0, speed = 0, last = 0, running = false, visible = true;

  const measure = () => {
    vw = hero.clientWidth;
    w = Math.max(Math.round(hero.clientHeight * 9 / 16), Math.ceil(vw / tiles.length));
    track.style.setProperty('--tile', w + 'px');
    ghost.width = w;
    ghost.height = hero.clientHeight;
    place();
  };

  /* Под курсором видео становится цветным. Считаем по координате, а не через :hover:
     поверх видео лежит текст, и лента едет под неподвижным курсором. */
  let mouse = null;
  const light = () => {
    const at = mouse === null ? -1 : (progress * w + mouse) / w;
    const count = tiles.length;
    tiles.forEach((t, i) => {
      const slot = i + (i < Math.floor(progress) ? count : 0);
      t.classList.toggle('is-lit', Math.floor(at) === slot);
    });
    ghost.classList.toggle('is-lit', Math.floor(at) === Math.floor(progress) + count);
  };
  hero.addEventListener('pointermove', e => {
    if (e.pointerType !== 'mouse') return;
    mouse = e.clientX - hero.getBoundingClientRect().left;
    light();
  });
  hero.addEventListener('pointerleave', () => { mouse = null; light(); });

  const place = () => {
    const total = w * tiles.length;
    const x = progress * w;
    const first = Math.floor(progress);
    track.style.transform = `translate3d(${-x}px,0,0)`;
    tiles.forEach((t, i) => { t.style.transform = `translateX(${i * w + (i < first ? total : 0)}px)`; });

    if (mouse !== null) light();

    const gx = first * w + total;
    const show = running && gx - x < vw;
    ghost.style.visibility = show ? 'visible' : 'hidden';
    if (!show) return;
    ghost.style.transform = `translateX(${gx}px)`;
    const v = videos[first];
    if (v.readyState < 2) return;
    const k = Math.max(ghost.width / v.videoWidth, ghost.height / v.videoHeight);
    const dw = v.videoWidth * k, dh = v.videoHeight * k;
    ctx.drawImage(v, (ghost.width - dw) / 2, (ghost.height - dh) / 2, dw, dh);
  };

  const tick = now => {
    if (!running || !visible) return;
    const dt = Math.max(0, Math.min((now - last) / 1000, .1));
    last = now;
    speed += (1 - speed) * Math.min(dt * 1.2, 1); // мягкий разгон
    progress = (progress + dt * speed / SECONDS_PER_TILE) % tiles.length;
    place();
    requestAnimationFrame(tick);
  };
  const resume = () => { last = performance.now(); requestAnimationFrame(tick); };

  const small = Math.min(innerWidth, innerHeight) <= 600;
  const play = () => videos.forEach(v => v.play().catch(() => {}));
  if (!calm) {
    videos.forEach(v => { v.muted = true; v.src = v.dataset.src + (small ? '-sm' : '') + '.mp4'; v.preload = 'auto'; });
    play();
    // iOS в режиме энергосбережения разрешает видео только после касания
    addEventListener('pointerdown', play, { once: true });
    new IntersectionObserver(([e]) => {
      if (e.isIntersecting === visible) return;
      visible = e.isIntersecting;
      if (visible) { play(); if (running) resume(); }
      else videos.forEach(v => v.pause());
    }).observe(hero);
  }

  measure();
  new ResizeObserver(measure).observe(hero);

  /* ---------- Наезд экранов ----------
     Когда внизу показался следующий экран, содержимое текущего едет вдвое медленнее
     страницы, и следующий его накрывает. Двигаем содержимое, а не саму секцию:
     по её месту работают якоря меню и плашка шапки. */
  const SLOW = .5;
  const covered = calm ? [] : $$('section[id]').slice(0, -1);
  if (window.ViewTimeline) covered.forEach(sec => {
    const timeline = new ViewTimeline({ subject: sec });
    [...sec.children].forEach(el => el.animate(
      { translate: ['0 0', `0 ${SLOW * 100}svh`] },
      { timeline, rangeStart: 'exit 0%', rangeEnd: 'exit 100%', fill: 'both' }));
  });
  else if (covered.length) {
    const slide = () => covered.forEach(sec => {
      const y = Math.min(innerHeight, Math.max(0, innerHeight - sec.getBoundingClientRect().bottom)) * SLOW;
      [...sec.children].forEach(el => { el.style.translate = y ? `0 ${y}px` : ''; });
    });
    addEventListener('scroll', slide, { passive: true });
    addEventListener('resize', slide);
    slide();
  }

  /* ---------- Прелоадер ----------
     Процент настоящий: шрифты, первые кадры и готовность каждого видео.
     Видео ждём не дольше MAX_WAIT, чтобы медленная сеть не держала сайт. */
  const again = window.langSwitched; // сменили язык: всё уже в кэше, долго не держим
  if (again) header.classList.add('header--ready');
  const MIN_TIME = again ? 300 : 1400;
  const MAX_WAIT = again ? 1200 : 7000;
  const loader = $('.loader');
  const num = $('.loader__num');
  const parts = [
    document.fonts.ready,
    ...videos.map(v => { const i = new Image(); i.src = v.poster; return i.decode(); }),
    ...(calm ? [] : videos.map(v => new Promise(r => {
      if (v.readyState >= 3) return r();
      v.addEventListener('canplay', r, { once: true });
      v.addEventListener('error', r, { once: true });
    }))),
  ];
  let loaded = 0;
  parts.forEach(p => p.catch(() => {}).then(() => { loaded++; }));

  const start = () => {
    loader.classList.add('is-done');
    setTimeout(() => {
      root.classList.add('go');
      document.dispatchEvent(new Event('homies:go'));
      setTimeout(() => loader.remove(), 700);
      if (calm) return;
      setTimeout(() => { running = true; if (visible) resume(); }, 1900); // видео уже упали
    }, calm ? 0 : 350);
  };

  const t0 = performance.now();
  let shown = 0, prev = t0;
  const load = now => {
    const goal = now - t0 > MAX_WAIT ? 100 : loaded / parts.length * 100;
    // цифра плавно догоняет загрузку, но не быстрее MIN_TIME на все 100 %
    shown = Math.min(goal, shown + Math.max(0, now - prev) / MIN_TIME * 100);
    prev = now;
    const pct = Math.floor(shown);
    loader.style.setProperty('--p', shown);
    loader.setAttribute('aria-valuenow', pct);
    num.textContent = pct + '%';
    if (shown < 100) requestAnimationFrame(load);
    else setTimeout(start, 250);
  };
  requestAnimationFrame(load);
})();
