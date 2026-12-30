/* Мелочи, которые отвечают на курсор: рамка-видоискатель, наклон мерча, фара в подвале */
(() => {
  const root = document.documentElement;
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const mouse = matchMedia('(hover: hover) and (pointer: fine)').matches;

  /* ---------- Рамка-видоискатель ----------
     Четыре уголка сайта едут за курсором и защёлкиваются на том, на что можно нажать. */
  if (mouse) {
    const TARGETS = '.cta, .price-link, .order, .merch__buy, .shot, .foot__logo, .contacts__route, .box:is(a, button), .contact__icon, .compare__handle';
    const IDLE = 15; // половина свободной рамки
    const aim = document.createElement('div');
    aim.className = 'aim';
    aim.innerHTML = '<b></b><b></b><b></b><b></b>';
    document.body.append(aim);
    const corners = [...aim.children];
    let x = 0, y = 0, on = null, box = null, raf = 0, last = 0, down = 0;
    const goal = () => {
      if (on && !on.isConnected) on = null;
      if (!on) { const r = IDLE - down * 5; return [x - r, y - r, x + r, y + r]; }
      const r = on.getBoundingClientRect(), gap = 7 - down * 5;
      return [Math.max(5, r.left - gap), Math.max(5, r.top - gap), Math.min(root.clientWidth - 5, r.right + gap), Math.min(innerHeight - 5, r.bottom + gap)];
    };
    const pick = () => {
      const el = document.elementFromPoint(x, y);
      on = el?.closest(TARGETS) ?? null;
      // в шапке, меню и на стрелке рамки нет; у кнопок со своими уголками вторые поверх не рисуем
      const own = !!el?.closest('.header, .foot__nav, .down') || !!on?.querySelector(':scope > .corner');
      if (own) on = null;
      aim.classList.toggle('is-own', own);
      aim.classList.toggle('is-locked', !!on);
      aim.classList.toggle('is-dark', !!el?.closest('.services, .merch, .price') && !el.closest('.header'));
    };
    const step = now => {
      const dt = Math.min(.05, (now - last) / 1000 || .016);
      last = now;
      const to = goal(), k = 1 - Math.exp(-dt * (on ? 15 : 22));
      let rest = true;
      box = box ? box.map((v, i) => { const d = to[i] - v; if (Math.abs(d) > .1) rest = false; return v + d * k; }) : to;
      const [l, t, r, b] = box;
      corners[0].style.transform = `translate(${l}px,${t}px)`;
      corners[1].style.transform = `translate(${r}px,${t}px) scaleX(-1)`;
      corners[2].style.transform = `translate(${l}px,${b}px) scaleY(-1)`;
      corners[3].style.transform = `translate(${r}px,${b}px) scale(-1)`;
      raf = rest ? 0 : requestAnimationFrame(step);
    };
    const wake = () => { if (!raf) { last = performance.now(); raf = requestAnimationFrame(step); } };
    addEventListener('pointermove', e => {
      if (e.pointerType !== 'mouse') return;
      x = e.clientX; y = e.clientY;
      pick();
      aim.classList.add('is-on');
      wake();
    }, { passive: true });
    addEventListener('scroll', () => { if (aim.classList.contains('is-on')) { pick(); wake(); } }, { passive: true });
    addEventListener('pointerdown', () => { down = 1; wake(); });
    addEventListener('pointerup', () => { down = 0; wake(); });
    root.addEventListener('pointerleave', () => aim.classList.remove('is-on'));
  }

  /* ---------- Мерч: карточка наклоняется за курсором, по ней идёт блик, стикер переливается ----------
     На телефоне блик и перелив едут от прокрутки. */
  const photos = [...document.querySelectorAll('.merch__photo')];
  const set = (el, px, py) => { el.style.setProperty('--mx', px); el.style.setProperty('--my', py); };
  if (mouse) photos.forEach(el => {
    el.parentElement.addEventListener('pointermove', e => {
      const r = el.parentElement.getBoundingClientRect(); // карточка не наклоняется, поэтому меряем её
      set(el, ((e.clientX - r.left) / r.width).toFixed(3), Math.min(1, (e.clientY - r.top) / el.offsetHeight).toFixed(3));
      el.classList.add('is-tilt');
    });
    el.parentElement.addEventListener('pointerleave', () => { set(el, .5, .5); el.classList.remove('is-tilt'); });
  });
  else if (photos.length) {
    const seen = new Set();
    const io = new IntersectionObserver(es => es.forEach(e => {
      seen[e.isIntersecting ? 'add' : 'delete'](e.target);
      e.target.classList.toggle('is-shine', e.isIntersecting);
    }));
    photos.forEach(p => io.observe(p));
    addEventListener('scroll', () => seen.forEach(p => {
      const r = p.getBoundingClientRect(), k = (r.top + r.height / 2) / innerHeight;
      set(p, (1.2 - k * 1.4).toFixed(3), (1 - k).toFixed(3));
    }), { passive: true });
  }

  /* ---------- Подвал: фара освещает буквы HOMIES ----------
     Сначала проезжает сама, потом слушается курсора. */
  const word = document.querySelector('.foot__word');
  if (word) {
    const foot = word.parentElement;
    word.insertAdjacentHTML('afterbegin', `<defs><radialGradient id="lamp" gradientUnits="userSpaceOnUse" cx="-900" cy="200" r="620">
      <stop offset="0" stop-color="#6b4c10"/><stop offset=".3" stop-color="#4d370d"/><stop offset=".65" stop-color="#251c0a"/><stop offset="1" stop-color="#111"/></radialGradient></defs>`);
    const lamp = word.querySelector('#lamp');
    word.classList.add('is-lamp');
    let x = -900, y = 200, to = null, raf = 0, sweep = 0;
    const step = now => {
      if (sweep) {
        const p = Math.min(1, Math.max(0, (now - sweep) / 2600));
        x = -900 + 3750 * (p < .5 ? 2 * p * p : 1 - (2 - 2 * p) ** 2 / 2);
        if (p === 1) sweep = 0;
      } else if (to) {
        x += (to.x - x) * .12;
        y += (to.y - y) * .12;
      }
      lamp.setAttribute('cx', x.toFixed(1));
      lamp.setAttribute('cy', y.toFixed(1));
      raf = sweep || (to && Math.hypot(to.x - x, to.y - y) > .5) ? requestAnimationFrame(step) : 0;
    };
    const wake = () => { raf ||= requestAnimationFrame(step); };
    new MutationObserver(() => {
      if (!foot.classList.contains('in')) { if (!to) { sweep = 0; x = -900; } return; }
      if (!to) { sweep = performance.now() + 900; y = 200; wake(); }
    }).observe(foot, { attributes: true, attributeFilter: ['class'] });
    if (mouse) {
      foot.addEventListener('pointermove', e => {
        const r = word.getBoundingClientRect(), k = 1950 / r.width;
        if (!to && !sweep) x = (e.clientX - r.left) * k < 975 ? -700 : 2650; // въезжает с ближнего края
        sweep = 0;
        to = { x: (e.clientX - r.left) * k, y: (e.clientY - r.top) * k };
        wake();
      });
      foot.addEventListener('pointerleave', () => { if (to) { to = { x: to.x < 975 ? -900 : 2850, y: 200 }; wake(); setTimeout(() => { if (to && (to.x < -800 || to.x > 2800)) to = null; }, 1200); } });
    }
  }
})();
