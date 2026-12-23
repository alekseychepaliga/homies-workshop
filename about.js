(() => {
  const about = document.getElementById('about');
  const pin = about.querySelector('.about__pin');
  const stage = about.querySelector('.about__stage');
  const shots = about.querySelector('.shots');
  const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* Цвет на телефоне: горит одно фото — от первого в начале пути до последнего в конце */
  const photos = [...shots.children];
  const light = p => {
    const on = Math.round(Math.min(1, Math.max(0, p)) * (photos.length - 1));
    photos.forEach((img, i) => img.classList.toggle('is-lit', i === on));
  };
  light(0);
  if (calm) shots.addEventListener('scroll', () => light(shots.scrollLeft / (shots.scrollWidth - shots.clientWidth)), { passive: true });
  if (calm) return; // фото листаются пальцем, цифры сразу готовые

  /* ---------- Фото: скролл вниз везёт ленту влево ----------
     Последнее фото останавливается там, где стояло первое, и страница едет дальше. */
  let travel = 0, top = 0, x = 0, raf = 0;
  about.classList.add('is-pinned');

  const target = () => Math.min(travel, Math.max(0, top - pin.getBoundingClientRect().top));
  const draw = () => {
    shots.style.transform = `translate3d(${-x}px,0,0)`;
    light(travel ? x / travel : 0);
  };
  const step = () => {
    const to = target();
    x += (to - x) * .18; // лёгкая инерция, чтобы колесо мыши не дёргало ленту
    if (Math.abs(to - x) < .3) x = to;
    draw();
    raf = x === to ? 0 : requestAnimationFrame(step);
  };
  const wake = () => { raf ||= requestAnimationFrame(step); };

  const measure = () => {
    const first = shots.firstElementChild, last = shots.lastElementChild;
    travel = last.offsetLeft - first.offsetLeft;
    // если экран ниже содержимого, закрепляем по нижнему краю, чтобы фото было видно целиком
    top = Math.min(0, innerHeight - stage.offsetHeight);
    stage.style.top = top + 'px';
    pin.style.height = stage.offsetHeight + travel + 'px';
    x = target();
    draw();
  };
  measure();
  new ResizeObserver(measure).observe(stage);
  addEventListener('resize', measure);
  addEventListener('scroll', wake, { passive: true });

  /* ---------- Цифры: по очереди, от 0 до своего значения ---------- */
  const COUNT_MS = 1600;
  const NEXT_MS = 450;
  const nums = [...about.querySelectorAll('.stat__num')];
  const show = (el, v) => { el.firstChild.textContent = v + (el.dataset.suffix || ''); };
  nums.forEach(el => {
    const full = el.textContent;
    el.innerHTML = `<span aria-hidden="true"></span><span class="sr">${full}</span>`;
    show(el, 0);
  });
  const count = el => {
    const to = +el.dataset.to;
    let t0;
    const tick = now => {
      t0 ??= now;
      const p = Math.min(1, (now - t0) / COUNT_MS);
      show(el, Math.round(to * (1 - (1 - p) ** 3)));
      if (p < 1) requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  };
  let nextAt = 0;
  const startStat = card => {
    const now = performance.now();
    const at = Math.max(now, nextAt);
    nextAt = at + NEXT_MS;
    setTimeout(() => {
      card.classList.add('in');
      count(card.querySelector('.stat__num'));
    }, at - now);
  };

  /* ---------- Появление: ждём, пока уйдёт прелоадер ---------- */
  photos.forEach((img, i) => img.style.setProperty('--n', i));
  document.addEventListener('homies:go', () => {
    const once = (els, threshold, run) => {
      const io = new IntersectionObserver(entries => entries.forEach(e => {
        if (!e.isIntersecting) return;
        io.unobserve(e.target);
        run(e.target);
      }), { threshold });
      els.forEach(el => io.observe(el));
    };
    once([about.querySelector('.about__head')], .35, el => el.classList.add('in'));
    once([shots], .2, el => el.classList.add('in'));
    once(about.querySelectorAll('.stat'), .4, startStat);
  }, { once: true });
})();
