(() => {
  const contacts = document.getElementById('contacts');
  const foot = document.querySelector('.foot');
  const box = contacts.querySelector('.map');

  /* ---------- Карта ----------
     Библиотека MapLibre и бесплатные карты OpenFreeMap: ключ не нужен, цвета — ниже.
     Грузится, когда до карты остался один экран. Не загрузилась — остаётся ссылка на Google Maps. */
  const LIB = 'https://cdn.jsdelivr.net/npm/maplibre-gl@5.24.2/dist/maplibre-gl';
  const C = {
    land: '#141414', green: '#191a17', water: '#0a0a0a', building: '#262626', edge: '#3a3a3a',
    path: '#242424', minor: '#2d2d2d', major: '#3f3f3f', rail: '#333',
    address: '#ffba26', place: '#cac1ac', halo: '#0f0f0f',
  };
  const FONT = ['Iosevka Charon'];
  const name = document.documentElement.lang === 'en'
    ? ['coalesce', ['get', 'name:en'], ['get', 'name:latin'], ['get', 'name']]
    : ['coalesce', ['get', 'name:uk'], ['get', 'name']];
  const width = (...stops) => ['interpolate', ['exponential', 1.5], ['zoom'], ...stops];
  const cls = (...list) => ['match', ['get', 'class'], list, true, false];
  const layer = (id, type, src, paint, more = {}) => ({ id, type, source: 'osm', 'source-layer': src, paint, ...more });
  const road = (id, color, w, filter) => layer(id, 'line', 'transportation', { 'line-color': color, 'line-width': w }, { filter, layout: { 'line-cap': 'round', 'line-join': 'round' } });
  const text = (id, src, color, layout, more) => layer(id, 'symbol', src, { 'text-color': color, 'text-halo-color': C.halo, 'text-halo-width': 1.5 }, { layout: { 'text-font': FONT, ...layout }, ...more });

  const style = {
    version: 8,
    sources: { osm: { type: 'vector', url: 'https://tiles.openfreemap.org/planet' } },
    layers: [
      { id: 'land', type: 'background', paint: { 'background-color': C.land } },
      layer('green', 'fill', 'landcover', { 'fill-color': C.green }, { filter: cls('wood', 'grass') }),
      layer('park', 'fill', 'park', { 'fill-color': C.green }),
      layer('water', 'fill', 'water', { 'fill-color': C.water }),
      road('path', C.path, width(14, .5, 18, 3), cls('path', 'track')),
      road('service', C.path, width(13, .5, 18, 9), cls('service')),
      road('minor', C.minor, width(12, .5, 18, 18), cls('minor')),
      road('major', C.major, width(9, .7, 18, 28), cls('motorway', 'trunk', 'primary', 'secondary', 'tertiary')),
      road('rail', C.rail, width(12, .5, 18, 2), cls('rail', 'transit')),
      layer('building', 'fill', 'building', { 'fill-color': C.building, 'fill-outline-color': C.edge }, { minzoom: 13 }),
      text('house', 'housenumber', C.address, { 'text-field': ['get', 'housenumber'], 'text-size': 12, 'text-padding': 6 }, { minzoom: 15.5, filter: ['!=', ['get', 'housenumber'], '3-А'] }), // на 3-А стоит метка
      text('street', 'transportation_name', C.address, { 'text-field': name, 'text-size': width(12, 12, 18, 18), 'symbol-placement': 'line', 'text-transform': 'uppercase', 'text-letter-spacing': .08 }, { minzoom: 12.5 }),
      text('place', 'place', C.place, { 'text-field': name, 'text-size': width(8, 13, 15, 17), 'text-transform': 'uppercase', 'text-letter-spacing': .1, 'text-max-width': 8 }, { filter: cls('city', 'town', 'village', 'suburb', 'neighbourhood'), maxzoom: 15.5 }),
    ],
  };

  const load = (tag, attrs) => new Promise((ok, fail) => {
    const el = Object.assign(document.createElement(tag), attrs, { crossOrigin: 'anonymous', onload: ok, onerror: fail });
    document.head.append(el);
  });

  const drawMap = async () => {
    await Promise.all([
      load('link', { rel: 'stylesheet', href: LIB + '.css', integrity: 'sha384-uTttxo/aOKbdE5RlD/SPzSDoDmNvGlUYPjONi2MN/b7c9HPSvW07OIuyP7uL6jxK' }),
      load('script', { src: LIB + '.js', integrity: 'sha384-X6kbdejl82fAIaiA17OIV7LfhWyT6rQvwuUjE6h1+vcrMM+DMjVkzy6lgHDrNksF' }),
      document.fonts.load('400 16px "Iosevka Charon"', 'Ав 1'), // подписи рисуются шрифтом сайта
    ]);
    const at = [+box.dataset.lng, +box.dataset.lat];
    const map = new maplibregl.Map({
      container: box.querySelector('.map__view'),
      style, center: at, zoom: 16.2, minZoom: 9, maxZoom: 19,
      dragRotate: false, pitchWithRotate: false, touchPitch: false,
      cooperativeGestures: true, // колесо и палец листают страницу, а не карту
      attributionControl: { compact: false },
      locale: {
        'CooperativeGesturesHandler.WindowsHelpText': T('Щоб змінити масштаб, прокручуйте з Ctrl'),
        'CooperativeGesturesHandler.MacHelpText': T('Щоб змінити масштаб, прокручуйте з ⌘'),
        'CooperativeGesturesHandler.MobileHelpText': T('Рухайте карту двома пальцями'),
        'Map.Title': T('Карта'),
      },
    });
    map.touchZoomRotate.disableRotation();
    map.once('load', () => {
      const pin = box.querySelector('.map__pin');
      pin.hidden = false;
      new maplibregl.Marker({ element: pin, anchor: 'bottom', offset: [0, -27] }).setLngLat(at).addTo(map);
      const zoom = box.querySelector('.map__zoom');
      zoom.hidden = false;
      zoom.addEventListener('click', e => {
        const by = +e.target.closest('button')?.dataset.zoom;
        if (by) map.easeTo({ zoom: map.getZoom() + by });
      });
      box.classList.add('is-ready');
    });
  };

  /* ---------- Появление: ждём, пока уйдёт прелоадер ---------- */
  document.addEventListener('homies:go', () => {
    const once = (els, options, run) => {
      const io = new IntersectionObserver(entries => entries.forEach(e => {
        if (!e.isIntersecting) return;
        io.unobserve(e.target);
        run(e.target);
      }), options);
      els.forEach(el => io.observe(el));
    };
    const show = el => el.classList.add('in');
    once([contacts.querySelector('.about__head')], { threshold: .35 }, show);
    once(contacts.querySelectorAll('.contacts__row'), { threshold: .4 }, show);
    once([box], { rootMargin: '100% 0px' }, () => drawMap().catch(() => {}));
    // логотип внизу виден целиком — страница докручена, вылезают буквы; ушёл — прячутся
    new IntersectionObserver(([e]) => foot.classList.toggle('in', e.isIntersecting), { threshold: .99 })
      .observe(foot.querySelector('.foot__logo'));
  }, { once: true });
})();
