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
  const drift = at => Math.max(-7.5, Math.min(7.5, (.5 - at / innerWidth) * 14)).toFixed(2);
  const draw = () => {
    shots.style.transform = `translate3d(${-x}px,0,0)`;
    light(travel ? x / travel : 0);
    // фото внутри рамки едет чуть медленнее самой рамки
    photos.forEach(p => { p.firstElementChild.style.translate = drift(p.offsetLeft - x + p.offsetWidth / 2) + '% 0'; });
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

  /* ---------- Цифры: барабаны прокручиваются, как на одометре ---------- */
  const NEXT_MS = 350;
  about.querySelectorAll('.stat__num').forEach(el => {
    const full = el.textContent;
    const odo = [...full].map((c, i) => /\d/.test(c)
      ? `<span class="odo__d"><span class="odo__col" style="--n:${i};--to:${10 + 10 * i + +c}">${Array.from({ length: 11 + 10 * i + +c }, (_, k) => `<span>${k % 10}</span>`).join('')}</span></span>`
      : `<span>${c}</span>`).join('');
    el.innerHTML = `<span class="odo" aria-hidden="true">${odo}</span><span class="sr">${full}</span>`;
  });
  let nextAt = 0;
  const startStat = card => {
    const now = performance.now();
    const at = Math.max(now, nextAt);
    nextAt = at + NEXT_MS;
    setTimeout(() => card.classList.add('in'), at - now);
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
