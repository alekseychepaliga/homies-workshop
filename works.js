(() => {
  const works = document.getElementById('works');
  const box = works.querySelector('.compare');
  const handle = works.querySelector('.compare__handle');
  const slides = [...works.querySelectorAll('.compare__slide')];
  const pages = works.querySelector('.works__pages');
  const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------- Полоска: слева «до», справа «після» ---------- */
  const START = 40.6; // как в макете
  let x = START, to = START, ease = .4, raf = 0;
  const draw = () => {
    box.style.setProperty('--x', x + '%');
    handle.setAttribute('aria-valuenow', Math.round(to));
    handle.setAttribute('aria-valuetext', T('До — {n}%, після — {m}%', { n: Math.round(to), m: 100 - Math.round(to) }));
  };
  const step = () => {
    x += (to - x) * ease;
    if (calm || Math.abs(to - x) < .05) x = to;
    draw();
    raf = x === to ? 0 : requestAnimationFrame(step);
  };
  const move = (v, speed = .4) => {
    to = Math.min(100, Math.max(0, v));
    ease = speed;
    raf ||= requestAnimationFrame(step);
  };
  const at = e => { const r = box.getBoundingClientRect(); return (e.clientX - r.left) / r.width * 100; };

  /* Тянуть можно за ползунок и за само фото, клик по фото подвозит полоску.
     На телефоне вертикальный жест по-прежнему листает страницу. */
  let from = null, shift = 0, dragging = false;
  box.addEventListener('pointerdown', e => {
    if (e.button || from !== null) return;
    from = { id: e.pointerId, x: e.clientX };
    const held = e.target === handle;
    shift = held ? to - at(e) : 0;
    dragging = held;
    box.classList.toggle('is-drag', held);
    box.setPointerCapture(e.pointerId);
  });
  box.addEventListener('pointermove', e => {
    if (from?.id !== e.pointerId) return;
    if (!dragging && Math.abs(e.clientX - from.x) < 4) return;
    dragging = true;
    box.classList.add('is-drag');
    move(at(e) + shift);
  });
  const drop = e => {
    if (from?.id !== e.pointerId) return;
    if (e.type === 'pointerup' && !dragging) move(at(e), .16);
    from = null;
    dragging = false;
    box.classList.remove('is-drag');
  };
  ['pointerup', 'pointercancel', 'lostpointercapture'].forEach(t => box.addEventListener(t, drop));

  handle.addEventListener('keydown', e => {
    const v = { ArrowLeft: to - 5, ArrowDown: to - 5, ArrowRight: to + 5, ArrowUp: to + 5, Home: 0, End: 100 }[e.key];
    if (v === undefined) return;
    e.preventDefault();
    move(v);
  });

  /* ---------- Кнопки 01, 02… по числу работ ---------- */
  const show = n => {
    slides.forEach((s, i) => s.classList.toggle('is-on', i === n));
    [...pages.children].forEach((b, i) => {
      b.classList.toggle('box--active', i === n);
      b.setAttribute('aria-pressed', i === n);
    });
  };
  slides.forEach((_, i) => {
    const b = document.createElement('button');
    b.type = 'button';
    b.className = 'box';
    b.textContent = String(i + 1).padStart(2, '0');
    b.setAttribute('aria-label', T('Робота {n}', { n: i + 1 }));
    b.addEventListener('click', () => show(i));
    pages.append(b);
  });
  show(0);
  draw();
  if (calm) return;

  /* ---------- Появление: фото раскрывается, полоска приезжает справа и показывает, что её можно двигать ---------- */
  x = to = 100;
  draw();
  document.addEventListener('homies:go', () => {
    const once = (el, threshold, run) => {
      const io = new IntersectionObserver(([e]) => {
        if (!e.isIntersecting) return;
        io.disconnect();
        el.classList.add('in');
        run?.();
      }, { threshold });
      io.observe(el);
    };
    once(works.querySelector('.about__head'), .35);
    once(box, .3, () => setTimeout(() => { if (to === 100 && !dragging) move(START, .06); }, 700));
  }, { once: true });
})();
