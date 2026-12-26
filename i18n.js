/* Английская версия. Украинский текст живёт в разметке, здесь его переводы: 'украинский': 'английский'.
   Поменяли текст на сайте — поменяйте и ключ здесь, иначе эта строка останется украинской.
   Язык: ссылка с ?lang=en или прошлый выбор посетителя (решает скрипт в <head>).
   Подключается после modal.js и до остальных скриптов. */
(() => {
  const EN = {
    /* Шапка, меню, служебное */
    'Homies Workshop — реставрація та фарбування дисків в Одесі': 'Homies Workshop — wheel restoration and painting in Odesa',
    'Найкраща студія реставрації та фарбування дисків у сонячній Одесі. Розрахуйте вартість ремонту: +380 (68) 18-18-979.': 'The best wheel restoration and painting studio in sunny Odesa. Get a repair estimate: +380 (68) 18-18-979.',
    'Завантаження': 'Loading',
    'Меню': 'Menu',
    'Головне меню': 'Main menu',
    'Меню внизу сторінки': 'Footer menu',
    'На початок сторінки': 'Back to top',
    'Про нас': 'About us',
    'Послуги': 'Services',
    'Прайс': 'Prices',
    'Приклади робіт': 'Our work',
    'Мерч': 'Merch',
    'Контакти': 'Contacts',
    'Наш інстаграм': 'Our Instagram',
    'Гортати вниз': 'Scroll down',

    /* Первый экран */
    'Найкраща студія реставрації': 'The best studio for wheel',
    'та фарбування дисків у сонячній Одесі': 'restoration and painting in sunny Odesa',
    'Розрахувати вартість ремонту': 'Get a repair estimate',

    /* Майстерня */
    'Майстерня': 'Workshop',
    'Працюємо з душею. Крутимо зі стилем.': 'We work with soul. We roll in style.',
    'Свої у світі колес та дисків.': 'At home in the world of wheels.',
    'Homies workshop — майстерня для тих, хто ставиться до автомобіля як до чогось більшого, ніж просто засіб пересування. Відновлюємо, ремонтуємо та фарбуємо диски, повертаючи їм вигляд і характер. Любимо автомобільну культуру, цінуємо деталі та робимо кожну роботу так, ніби робимо для себе.': 'Homies Workshop is for people who see a car as more than a way to get around. We restore, repair and paint wheels, bringing back their looks and character. We love car culture, care about the details and do every job as if it were for our own car.',
    'Стіна майстерні: диски та клапанні кришки Mazda, Toyota і Mitsubishi': 'Workshop wall with wheels and Mazda, Toyota and Mitsubishi valve covers',
    'Майстер полірує диск': 'A craftsman polishing a wheel',
    'Диски із захищеною полицею перед фарбуванням': 'Wheels with masked lips before painting',
    'Інструменти на верстаті майстерні': 'Tools on the workshop bench',
    'професійних': 'skilled craftsmen',
    'майстрів у команді': 'on the team',
    'К+': 'K+', '20К+': '20K+', '32К+': '32K+',
    'супортів відновлено': 'calipers restored',
    'дисків відновлено': 'wheels restored',
    'та пофарбовано': 'and painted',
    'років досвіду': 'years of experience',
    'та натхненної праці': 'and inspired work',

    /* Послуги */
    'Фарбування дисків, супортів,': 'Painting of wheels, calipers,',
    'клапанних кришок та інших деталей': 'valve covers and other parts',
    'Порошкове фарбування — чудовий спосіб освіжити вигляд дисків або повністю змінити стиль автомобіля. Ми усуваємо дрібні подряпини та сколи, готуємо поверхню й наносимо міцне покриття, стійке до зовнішніх впливів. Від класичних відтінків до сміливих кольорових рішень — обирай те, що пасує саме твоєму авто, а решту залиш нам.': 'Powder coating is a great way to freshen up your wheels or change the whole style of your car. We remove small scratches and chips, prepare the surface and apply a tough coating that stands up to the elements. From classic shades to bold colours, choose what suits your car and leave the rest to us.',
    'Салатові супорти Porsche': 'Lime green Porsche calipers',
    'Диск SSR з бірюзовим центром': 'SSR wheel with a turquoise centre',
    'Бронзова клапанна кришка Mazda DOHC 16-Valve': 'Bronze Mazda DOHC 16-Valve valve cover',
    'Золоті диски BBS з полірованою полицею': 'Gold BBS wheels with polished lips',
    'Замовити': 'Order',
    'фарбування': 'painting',
    'Полірування полиць та дисків': 'Polishing of lips and wheels',
    'до дзеркального стану': 'to a mirror finish',
    'Повертаємо полицям дисків дзеркальний блиск. Спочатку видаляємо старе покриття та сліди корозії, потім ретельно шліфуємо поверхню, усуваючи подряпини й дрібні пошкодження. Фінальний етап — полірування спеціальною пастою до ідеального блиску. Результат, від якого важко відвести погляд.': 'We bring the mirror shine back to your wheel lips. First we strip the old coating and any corrosion, then carefully sand the surface to remove scratches and minor damage. The final step is polishing with a special compound to a perfect shine. It is hard to look away from the result.',
    'Розбірний диск BBS із полірованою полицею': 'Multi-piece BBS wheel with a polished lip',
    'Дзеркальний диск у червоному світлі': 'Mirror-finish wheel in red light',
    'Полірований диск із шиною': 'Polished wheel with a tyre',
    'полірування': 'polishing',
    'Алмазна проточка': 'Diamond cutting',
    'колісних дисків': 'for your wheels',
    'Алмазна проточка — це спосіб повернути дискам їхній оригінальний вигляд та характерний металевий блиск. За допомогою сучасного верстата з програмним керуванням ми знімаємо тонкий шар металу, усуваючи дрібні подряпини та дефекти. Результат — рівна, блискуча поверхня з точністю до найменших деталей.': 'Diamond cutting gives wheels back their original look and signature metallic shine. On a modern CNC lathe we remove a thin layer of metal along with small scratches and defects. The result is a smooth, bright surface that is precise down to the smallest detail.',
    'Диск Porsche після алмазної проточки': 'Porsche wheel after diamond cutting',
    'Золотий диск BMW із проточеними спицями': 'Gold BMW wheel with diamond-cut spokes',
    'Проточені спиці диска Lincoln': 'Diamond-cut spokes of a Lincoln wheel',
    'алмазну проточку': 'diamond cutting',
    'Ремонт пошкоджень': 'Damage repair',
    'Пошкодив диск? Не поспішай шукати новий! У більшості випадків його можна відремонтувати та повернути до життя. У HOMIES WORKSHOP працюємо з литими, кованими та розбірними дисками, усуваємо деформації та механічні пошкодження. Привозь свої диски — оцінимо їхній стан, підберемо оптимальний спосіб ремонту та зробимо все можливе, щоб вони знову тішили тебе своїм виглядом.': 'Damaged a wheel? Don’t rush to buy a new one! In most cases it can be repaired and brought back to life. At HOMIES WORKSHOP we work with cast, forged and multi-piece wheels, fixing bends and mechanical damage. Bring your wheels in: we will check their condition, choose the best way to repair them and do everything we can to make you enjoy looking at them again.',
    'Диск із погнутим краєм': 'Wheel with a bent edge',
    'Розбірні диски в майстерні': 'Multi-piece wheels in the workshop',
    'Диск із деформованою полицею': 'Wheel with a deformed lip',
    'Майстер ремонтує диск': 'A craftsman repairing a wheel',
    'ремонт дисків': 'wheel repair',
    'Відповідальний': 'Careful',
    'шиномонтаж': 'tyre fitting',
    'Хороший шиномонтаж — це не просто заміна гуми, а твій комфорт і безпека за кермом. Ми дбайливо ставимося до твоїх дисків, правильно монтуємо шини та ретельно балансуємо колеса, щоб уникнути зайвих вібрацій і нерівномірного зношування гуми. Працюємо з увагою до деталей, щоб ти міг насолоджуватися кожною поїздкою. Беремося навіть за ті комбінації дисків і гуми, від яких інші шиномонтажі відмовляються.': 'Good tyre fitting is more than a change of rubber: it is your comfort and safety behind the wheel. We treat your wheels with care, fit the tyres properly and balance everything thoroughly to avoid vibration and uneven wear. We pay attention to detail so you can enjoy every drive. We even take on wheel and tyre combinations that other shops turn down.',
    'Майстер встановлює шину на диск': 'A craftsman fitting a tyre onto a wheel',
    'Золоті диски BMW із шинами': 'Gold BMW wheels with tyres',
    'Розбірний диск із дзеркальною полицею': 'Multi-piece wheel with a mirror lip',
    'Полірований диск із пʼятьма спицями': 'Polished five-spoke wheel',
    'Проточений край диска AMG': 'Diamond-cut rim of an AMG wheel',
    'Накачування шини на бронзовому диску': 'Inflating a tyre on a bronze wheel',
    'Браш-шліфування': 'Brushed finish',
    'дисків': 'for your wheels',
    'Браш-шліфування — це спосіб надати дискам особливого характеру та підкреслити природну красу металу. За допомогою спеціальної техніки шліфування створюємо рівномірну спрямовану фактуру на лицьовій частині диска, спицях або окремих елементах. Готову поверхню захищаємо лаком, зберігаючи її унікальний вигляд. Ідеальний варіант для тих, хто хоче чогось цікавішого за звичайне фарбування, але без зайвого блиску.': 'A brushed finish gives wheels a character of their own and brings out the natural beauty of the metal. Using a special grinding technique, we create an even, directional texture on the wheel face, the spokes or individual details. We then protect the surface with clear coat to preserve its unique look. Ideal if you want something more interesting than regular paint, but without too much shine.',
    'Спиці диска з браш-шліфуванням': 'Wheel spokes with a brushed finish',
    'Супорт із браш-шліфуванням': 'Caliper with a brushed finish',
    'Диск AC Schnitzer із браш-шліфуванням': 'AC Schnitzer wheel with a brushed finish',
    'Диск HRE із браш-шліфуванням': 'HRE wheel with a brushed finish',
    'браш-шліфування': 'brushed finish',
    'Замовити браш-шліфування': 'Order a brushed finish',
    'Зробити браш на лицьовій частині дисків і покрити лаком': 'Brush the wheel faces and clear coat them',
    'Дивитись повний прайс': 'See the full price list',

    /* Наші роботи */
    'Наші роботи': 'Our work',
    'Реставрації, фарбування дисків,': 'Restoration and painting of wheels,',
    'супортів та інших деталей.': 'calipers and other parts.',
    'Краще один раз побачити, ніж сто разів почути. Зібрали для тебе приклади наших робіт — від відновлення пошкоджених дисків до повного перевтілення зі зміною кольору та фактури. Гортай, надихайся та придивляйся до деталей. А ще більше крутих робіт, фото до та після, відео з майстерні й трохи нашого повсякденного життя знайдеш': 'Seeing is believing. We have picked some examples of our work, from repairing damaged wheels to complete makeovers with a new colour and texture. Scroll through, get inspired and look closely at the details. You will find more great projects, before and after photos, workshop videos and a bit of our daily life',
    'у нашому Instagram': 'on our Instagram',
    '. Підписуйся, будемо раді бачити тебе серед своїх!': '. Follow us, we will be glad to have you among our own!',
    'До': 'Before',
    'Після': 'After',
    'Диск до реставрації: сірий, з потертостями': 'Wheel before restoration: grey and worn',
    'Той самий диск після: золотий із полірованою полицею': 'The same wheel after: gold with a polished lip',
    'Диск SSR до реставрації: іржаві болти, пошкоджена полиця': 'SSR wheel before restoration: rusty bolts, damaged lip',
    'Той самий диск SSR після: бірюзовий центр, дзеркальна полиця': 'The same SSR wheel after: turquoise centre, mirror lip',
    'Гальмівні супорти BMW M до реставрації: іржа та стерте покриття': 'BMW M brake calipers before restoration: rust and worn coating',
    'Ті самі супорти після: золоте фарбування, чисті кріплення': 'The same calipers after: gold paint, clean hardware',
    'Диск MOMO до реставрації: іржа, облізла фарба, сколи на полиці': 'MOMO wheel before restoration: rust, peeling paint, chipped lip',
    'Той самий диск MOMO після: рівне сріблясте фарбування, полірована полиця': 'The same MOMO wheel after: even silver paint, polished lip',
    'Диск Porsche до реставрації: подряпини на спицях, стертий край': 'Porsche wheel before restoration: scratched spokes, worn edge',
    'Той самий диск Porsche після: графітове фарбування з алмазним шліфуванням': 'The same Porsche wheel after: graphite paint with diamond cutting',
    'Порівняти до і після': 'Compare before and after',
    'Дивитись більше в інстаграм': 'See more on Instagram',

    /* Мерч */
    'Мерч Homies': 'Homies merch',
    'Худі Хоміс бейкері': 'Homies Bakery hoodie',
    'Вентиль на ніпель 4шт': 'Valve caps, set of 4',
    'Стікер Хоміс 12х14см': 'Homies sticker 12×14 cm',
    '1600 грн': '1600 UAH',
    '400 грн': '400 UAH',
    '120 грн': '120 UAH',
    'Купити': 'Buy',
    'Замовити мерч': 'Order merch',
    'Чорне худі з принтом Homies Bakery: диск на поворотному столі': 'Black hoodie with a Homies Bakery print: a wheel on a turntable',
    'Золотий ковпачок на ніпель із логотипом Homies на полірованому диску': 'Gold valve cap with the Homies logo on a polished wheel',
    'Голографічний стікер із логотипом Homies Workshop': 'Holographic Homies Workshop sticker',

    /* Контакти */
    'Адреса': 'Address',
    'вулиця Академіка Корольова, 3А, Одеса, Одеська область, 65000': '3A Akademika Korolova Street, Odesa, Odesa region, 65000',
    'Прокласти маршрут': 'Get directions',
    'Телефон': 'Phone',
    'Інстаграм': 'Instagram',
    'Відкрити в Google Maps': 'Open in Google Maps',
    'Карта: майстерня на вулиці Академіка Корольова, 3А': 'Map: the workshop at 3A Akademika Korolova Street',
    'Homies Workshop у Google Maps': 'Homies Workshop on Google Maps',
    'Наблизити': 'Zoom in',
    'Віддалити': 'Zoom out',
    'Карта': 'Map',
    'Щоб змінити масштаб, прокручуйте з Ctrl': 'Hold Ctrl and scroll to zoom the map',
    'Щоб змінити масштаб, прокручуйте з ⌘': 'Hold ⌘ and scroll to zoom the map',
    'Рухайте карту двома пальцями': 'Use two fingers to move the map',
    'Замовити консультацію': 'Request a consultation',

    /* Прайс */
    'Прайс-лист — Homies Workshop, Одеса': 'Price list — Homies Workshop, Odesa',
    'Ціни на фарбування, алмазне шліфування, полірування та розбирання дисків у Homies Workshop, Одеса.': 'Prices for wheel painting, diamond cutting, polishing and disassembly at Homies Workshop, Odesa.',
    'Навігаційний ланцюжок': 'Breadcrumbs',
    '[ Головна ]': '[ Home ]',
    '[ Прайс ]': '[ Prices ]',
    'Прайс-лист': 'Price list',
    'Фарбування дисків': 'Wheel painting',
    'Діаметр': 'Diameter',
    'К-ть': 'Qty',
    'Фарбування': 'Painting',
    'в один колір': 'in one colour',
    'Чорний глянець': 'Gloss black',
    'з алмазним': 'with diamond',
    'шліфуванням': 'cutting',
    '+ шліфування': '+ diamond cutting',
    'Дзеркальне полірування полок': 'Mirror polishing of lips',
    'Вартість від': 'Price from',
    'Розбирання / збирання дисків': 'Wheel disassembly / assembly',
    'Без лаку': 'No clear coat',
    'Під лаком': 'Clear coated',
    'Двоскладові': 'Two-piece',
    'Трьохскладові': 'Three-piece',
    'Діаметр диска': 'Wheel diameter',
    'К-ть дисків': 'Wheels',
    'Фарбування супортів': 'Caliper painting',
    'Експрес фарбування': 'Express painting',
    'Фарбування з повним розбиранням': 'Painting with full disassembly',
    'Передні': 'Front',
    'Задні': 'Rear',
    'Комплект': 'Full set',
    'Привалки': 'Brackets',
    '1–6 поршневі': '1–6 piston',
    '8–10 поршневі': '8–10 piston',
    'Передні, 1–6 поршневі': 'Front, 1–6 piston',
    'Передні, 8–10 поршневі': 'Front, 8–10 piston',
    'Комплект, 1–6 поршневі': 'Full set, 1–6 piston',
    'Комплект, 8–10 поршневі': 'Full set, 8–10 piston',
    'Нанесення логотипу': 'Logo application',
    '1 000 грн / супорт': '1\u00a0000\u00a0UAH\u00a0/\u00a0caliper',
    'Шиномонтаж': 'Tyre fitting',
    'Зняття / встановлення колеса': 'Wheel removal / installation',
    'Демонтаж / монтаж шини': 'Tyre removal / fitting',
    'Балансування': 'Balancing',
    '1 колесо': '1 wheel',
    '4 колеса': '4 wheels',
    'Рихтування радіальної деформації / осьового зміщення (вісімка)': 'Straightening: radial / lateral runout',
    'Демонтаж / монтаж шини RunFlat': 'RunFlat tyre removal / fitting',
    '4 колеса RunFlat': '4 RunFlat wheels',
    'Легкові': 'Cars',
    'Легкові автомобілі': 'Passenger cars',
    'Позашляховики (SUV)': 'SUVs',
    'A/T тип': 'A/T type',
    'Тип авто': 'Vehicle type',
    'Послуга': 'Service',
    'Додаткові послуги': 'Additional services',
    'Найменування': 'Service',
    'Вартість, грн': 'Price, UAH',
    'Вулканізація шини кордовою гумою': 'Tyre vulcanising with cord rubber',
    'Косметичний ремонт шини': 'Cosmetic tyre repair',
    'Ремонт шини пластиром 114 TL 85×130 мм': 'Tyre repair with a 114 TL patch, 85×130 mm',
    'Ремонт шини пластиром 115 TL 75×90 мм': 'Tyre repair with a 115 TL patch, 75×90 mm',
    'Ремонт шини пластиром 110 TL 35×75 мм': 'Tyre repair with a 110 TL patch, 35×75 mm',
    'Ремонт шини «грибком»': 'Tyre repair with a mushroom plug',
    'Ремонт шини латкою UP 4.5': 'Tyre repair with a UP 4.5 patch',
    'Ремонт шини латкою UP 3': 'Tyre repair with a UP 3 patch',
    'Ремонт шини «шнурком» (швидка допомога)': 'Tyre repair with a string plug (quick fix)',
    'Діагностика / адаптація датчиків TPMS': 'TPMS sensor diagnostics / programming',
    'Чорніння гуми (4 колеса)': 'Tyre blackening (4 wheels)',
    'Встановлення адаптерів (1 шт.)': 'Adapter installation (1 pc)',
    'Усунення розгерметизації шини та чистка диска': 'Fixing a tyre air leak and cleaning the wheel',
    'Чистка ступиці (1 диск)': 'Hub cleaning (1 wheel)',
    'Зняття та встановлення безкамерного вентиля': 'Tubeless valve removal and installation',
    'Утилізація шин (1 шт.)': 'Tyre disposal (1 pc)',
    'Технічна мийка колеса (1 шт.)': 'Wheel wash (1 pc)',
    'Перевірка тиску і підкачування коліс': 'Tyre pressure check and inflation',
    'Пакування для шин (1 шт.)': 'Tyre bag (1 pc)',
    'Назад до сайту': 'Back to the site',
    'Замовити послугу': 'Order a service',

    /* Формы */
    'Закрити': 'Close',
    'Оцініть вартість ремонту': 'Get a repair estimate',
    'Заповніть форму, і майстер звʼяжеться з вами': 'Fill in the form and we will get in touch',
    'Залиште номер, і майстер передзвонить вам': 'Leave your number and we will call you back',
    'Оберіть послуги (можна кілька)': 'Choose one or more services',
    'Полірування': 'Polishing',
    'Ремонт дисків': 'Wheel repair',
    'Оберіть хоча б одну послугу': 'Choose at least one service',
    'Імʼя': 'Name',
    'Олександр': 'Alexander',
    'Вкажіть імʼя': 'Enter your name',
    'Номер телефону': 'Phone number',
    'Перевірте номер телефону': 'Check the phone number',
    'Діаметр дисків': 'Wheel diameter',
    'Що потрібно зробити?': 'What needs to be done?',
    'Відновити бордюрку та перефарбувати диски в графіт': 'Fix kerb rash and repaint the wheels in graphite',
    'Фотографії дисків': 'Photos of the wheels',
    'Фотографії супортів': 'Photos of the calipers',
    'Фотографії деталей': 'Photos of the parts',
    'Додати': 'Add',
    'Надіслати на оцінку': 'Request an estimate',
    'Надіслати заявку': 'Send request',
    'Передзвонити': 'Call me back',
    'Надсилаємо…': 'Sending…',
    'Заявку надіслано': 'Request sent',
    'Майстер перегляне заявку й зателефонує вам': 'We will review your request and call you',
    'Добре': 'OK',
    'Замовити фарбування': 'Order painting',
    'Замовити полірування': 'Order polishing',
    'Замовити алмазну проточку': 'Order diamond cutting',
    'Замовити ремонт дисків': 'Order wheel repair',
    'Замовити шиномонтаж': 'Order tyre fitting',
    'Перефарбувати диски в графіт або супорти в жовтий': 'Repaint the wheels in graphite or the calipers in yellow',
    'Відполірувати полиці дисків до дзеркального стану': 'Polish the wheel lips to a mirror finish',
    'Оновити проточку та покрити диски лаком': 'Redo the diamond cut and clear coat the wheels',
    'Прибрати бордюрку, диск бʼє на швидкості': 'Fix kerb rash, the wheel vibrates at speed',
    'Перевзути 4 колеса та відбалансувати': 'Swap tyres on 4 wheels and balance them',
    'Перефарбувати диски в графіт': 'Repaint the wheels in graphite',
    'Пофарбувати супорти в жовтий та нанести логотип': 'Paint the calipers yellow and add a logo',
    'Можна додати лише зображення.': 'Only images can be added.',
    'Фото має бути до {n} МБ.': 'Photos must be under {n} MB.',
    'Можна додати до {n} фото.': 'You can add up to {n} photos.',
    'Видалити {n}': 'Remove {n}',
    'Робота {n}': 'Project {n}',
    'До — {n}%, після — {m}%': 'Before {n}%, after {m}%',
    'Онлайн-заявки ще не підключені. Зателефонуйте нам: {n}': 'Online requests are not connected yet. Please call us: {n}',
    'Не вдалося надіслати заявку. Спробуйте ще раз або зателефонуйте: {n}': 'The request could not be sent. Please try again or call us: {n}',
  };

  const root = document.documentElement;
  const english = root.lang === 'en';
  const find = s => EN[s.replace(/\s+/g, ' ').trim()];

  /* Строки внутри скриптов: T('Робота {n}', { n: 1 }) */
  window.T = (s, values = {}) => (english && find(s) || s).replace(/\{(\w+)\}/g, (_, k) => values[k]);

  /* value и data-service не трогаем: заявка всегда приходит украинской */
  if (english) {
    const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
    while (walker.nextNode()) {
      const node = walker.currentNode;
      const text = find(node.data);
      if (text) node.data = node.data.match(/^\s*/)[0] + text + node.data.match(/\s*$/)[0];
    }
    ['aria-label', 'alt', 'placeholder', 'content', 'data-suffix', 'data-short', 'data-group', 'data-name'].forEach(name =>
      document.querySelectorAll(`[${name}]`).forEach(el => {
        const text = find(el.getAttribute(name));
        if (text) el.setAttribute(name, text);
      }));
  }
  root.classList.remove('i18n');

  /* Язык едет в ссылках между страницами: так он не теряется из-за кэша или запрета на хранение */
  if (english) document.querySelectorAll('a[href]').forEach(a => {
    if (a.origin !== location.origin || a.getAttribute('href').startsWith('#')) return;
    const url = new URL(a.href);
    url.searchParams.set('lang', 'en');
    a.href = url;
  });
  /* Кнопка «Назад» достаёт страницу из памяти браузера — на прежнем языке */
  addEventListener('pageshow', e => {
    if (!e.persisted) return;
    let lang;
    try { lang = localStorage.getItem('lang'); } catch {}
    if (!lang || (lang === 'en') === english) return;
    const url = new URL(location.href);
    url.searchParams.delete('lang');
    history.replaceState(null, '', url);
    location.reload();
  });

  /* ---------- Кнопки EN / UA ----------
     Страница перезагружается на том же месте, прелоадер при этом короткий (см. main.js). */
  const store = (box, key, value) => { try { value === undefined ? box().removeItem(key) : box().setItem(key, value); } catch {} };
  const tab = () => sessionStorage;
  document.querySelectorAll('.lang button').forEach(b => {
    const on = b.lang === (english ? 'en' : 'uk');
    b.classList.toggle('box--active', on);
    if (on) b.setAttribute('aria-current', 'true');
    else b.removeAttribute('aria-current');
    b.addEventListener('click', () => {
      if (on) return;
      const url = new URL(location.href);
      if (b.lang === 'en') url.searchParams.set('lang', 'en');
      else url.searchParams.delete('lang');
      url.hash = '';
      store(() => localStorage, 'lang', b.lang);
      const secs = [...document.querySelectorAll('section')];
      const i = secs.findLastIndex(s => s.getBoundingClientRect().top <= innerHeight / 2);
      const r = secs[i]?.getBoundingClientRect();
      store(tab, 'lang-at', JSON.stringify(r ? [i, -r.top / r.height] : []));
      history.replaceState(null, '', url);
      location.reload();
    });
  });

  let at;
  try { at = JSON.parse(sessionStorage.getItem('lang-at')); } catch {}
  store(tab, 'lang-at');
  window.langSwitched = !!at;
  if (at) {
    history.scrollRestoration = 'manual';
    addEventListener('load', () => {
      const s = document.querySelectorAll('section')[at[0]];
      if (s) scrollTo({ top: scrollY + s.getBoundingClientRect().top + at[1] * s.offsetHeight, behavior: 'instant' });
      history.scrollRestoration = 'auto';
    }, { once: true });
  }
})();
