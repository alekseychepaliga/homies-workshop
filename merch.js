/* Мерч: появление, как на соседних экранах. Форму по кнопке «Купити» открывает form.js */
document.addEventListener('homies:go', () => {
  const merch = document.getElementById('merch');
  const io = new IntersectionObserver(entries => entries.forEach(e => {
    if (!e.isIntersecting) return;
    io.unobserve(e.target);
    e.target.classList.add('in');
  }), { threshold: .3 });
  merch.querySelectorAll('.about__head, .merch__card').forEach(el => io.observe(el));
}, { once: true });
