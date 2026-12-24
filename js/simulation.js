(() => {
  'use strict';

  /* =========================================================================
     0. Constants & Exact Wiki Lore Data
     ========================================================================= */
  const SVG_NS = 'http://www.w3.org/2000/svg';

  const OBLASTS = [
    { id: 5, name: 'Талынская область', short: 'Талынская', capital: 'Талын', area: 22500, pop: 1960, humanPct: 10.2, baseRegime: 'lib', lx: 158, ly: 142, poly: '88,118 195,96 225,155 150,185 82,165', link: 'utyuzhya-imperiya.html#administrativnoe-delenie', desc: 'Регион с самой высокой долей людей (10,2 %). Здесь заседал специальный трибунал по делу о кислородной бомбе в Горенуполе.' },
    { id: 6, name: 'Ривская область', short: 'Ривская', capital: 'Рива', area: 24900, pop: 2180, humanPct: 9.2, baseRegime: 'lib', lx: 294, ly: 122, poly: '195,96 312,86 330,152 225,155', link: 'utyuzhya-imperiya.html#administrativnoe-delenie', desc: 'Северные ворота Снепрско-Северного канала и часть либерального пояса. Известна развитыми профсоюзами тактильщиков.' },
    { id: 11, name: 'Томельская область', short: 'Томельская', capital: 'Томель', area: 29700, pop: 1940, humanPct: 6.4, baseRegime: 'mod', lx: 378, ly: 118, poly: '312,86 430,82 442,148 330,152', link: 'utyuzhya-imperiya.html#administrativnoe-delenie', desc: 'Северный умеренный пояс между Ривской областью и мятежным Устянском. Важный транзитный узел империи и Республики.' },
    { id: 13, name: 'Устянская область', short: 'Устянская', capital: 'Устянск', area: 42800, pop: 2640, humanPct: 4.2, baseRegime: 'sev', lx: 492, ly: 124, poly: '430,82 552,92 544,168 442,148', link: 'vosstanie-v-kovecke-i-ustyanske.html', desc: 'Сердце жёсткого восточного режима и очаг мятежа УНР (2026). В промышленном Горенуполе произошёл нераскрытый сброс кислородной бомбы.' },
    { id: 18, name: 'Тагаданская область', short: 'Тагаданская', capital: 'Тагадан', area: 36200, pop: 620, humanPct: 3.1, baseRegime: 'sev', lx: 598, ly: 144, poly: '552,92 648,118 656,196 544,168', link: 'utyuzhya-imperiya.html#rezhimnye-oblasti', desc: 'Самая малонаселённая область на крайнем северо-востоке с минимальной долей человеческого меньшинства (3,1 %).' },

    { id: 4, name: 'Бинская область', short: 'Бинская', capital: 'Бинск', area: 31800, pop: 2850, humanPct: 8.6, baseRegime: 'lib', lx: 122, ly: 218, poly: '82,165 150,185 186,254 96,262 72,212', link: 'avtomat-rs-1.html', desc: 'Либеральный западный край. Весной 2029 года оружейные заводы Бинска подключились к серийному выпуску автомата РС-1.' },
    { id: 1, name: 'Миевская область', short: 'Миевская', capital: 'Миев', area: 44200, pop: 6800, humanPct: 9.8, baseRegime: 'lib', lx: 245, ly: 180, poly: '150,185 225,155 316,152 322,232 238,246 186,254', link: 'mievskaya-oblast.html', desc: 'Столичный регион страны: Миев, Снепрская ГЭС, пригороды. Арена братаний, провозглашения РНР, Второго штурма (2026) и кризиса 2029 года.' },
    { id: 7, name: 'Харьевская область', short: 'Харьевская', capital: 'Харьев', area: 36400, pop: 3760, humanPct: 6.5, baseRegime: 'mod', lx: 384, ly: 190, poly: '316,152 442,148 452,226 322,232', link: 'iskusstvennaya-ladon-2025.html', desc: 'Крупнейший научный и машиностроительный центр (НИИРоМ). Здесь разрабатывалась программа «Искусственная ладонь — 2025» (4,8 млрд ₩).' },
    { id: 14, name: 'Ковецкая область', short: 'Ковецкая', capital: 'Ковецк', area: 39600, pop: 3420, humanPct: 4.4, baseRegime: 'sev', lx: 498, ly: 200, poly: '442,148 544,168 552,250 452,226', link: 'vosstanie-v-kovecke-i-ustyanske.html', desc: 'Тяжёлый промышленный центр и очаг КНР (2026). После создания «цехов утилизации» стала первой целью похода Генерального Термостата IV.' },
    { id: 15, name: 'Семеровская область', short: 'Семеровская', capital: 'Семерово', area: 37500, pop: 1980, humanPct: 3.9, baseRegime: 'sev', lx: 600, ly: 224, poly: '544,168 656,196 644,274 552,250', link: 'utyuzhya-imperiya.html#rezhimnye-oblasti', desc: 'Восточный тыл жёсткого пояса; с весны 2029 года производит боеприпасы 7,62×42 мм БТ-Р для перевооружаемой армии Республики.' },

    { id: 2, name: 'Ливовская область', short: 'Ливовская', capital: 'Ливов', area: 28600, pop: 3120, humanPct: 9.4, baseRegime: 'lib', lx: 168, ly: 294, poly: '96,262 186,254 238,246 244,328 134,338', link: 'religiya-i-kultura-utyuzhey-imperii.html', desc: 'Университетский и культурный центр либерального пояса (Ливов изображён на банкноте 25 ₩). Сторонник равноправия и тактильной культуры.' },
    { id: 8, name: 'Снепровская область', short: 'Снепровская', capital: 'Снепр', area: 32100, pop: 3140, humanPct: 6.2, baseRegime: 'mod', lx: 294, ly: 282, poly: '238,246 322,232 362,306 244,328', link: 'snepr-reka.html', desc: 'Опорный край каскада ГАЭС — энергетического обеспечения ватт-рубля (₩). Центр — город Снепр (не путать с рекой Снепр!).' },
    { id: 12, name: 'Боронежская область', short: 'Боронежская', capital: 'Боронеж', area: 31400, pop: 2260, humanPct: 5.6, baseRegime: 'mod', lx: 394, ly: 268, poly: '322,232 452,226 462,306 362,306', link: 'skladka.html', desc: 'Центрально-восточный умеренный рубеж. Через область проходили тайные маршруты подпольной организации «Складка» к столице.' },
    { id: 16, name: 'Велябинская область', short: 'Велябинская', capital: 'Велябинск', area: 34900, pop: 2120, humanPct: 4.1, baseRegime: 'sev', lx: 502, ly: 288, poly: '452,226 552,250 546,334 462,306', link: 'utyuzhya-imperiya.html#rezhimnye-oblasti', desc: 'Индустриальный восток с традициями сегрегации до 2029 года. Подчинялся чрезвычайным декретам старой императорской администрации.' },
    { id: 17, name: 'Марагандинская область', short: 'Марагандинская', capital: 'Мараганда', area: 36300, pop: 940, humanPct: 3.5, baseRegime: 'sev', lx: 592, ly: 302, poly: '552,250 644,274 618,354 546,334', link: 'avtomat-rs-1.html', desc: 'Удалённый юго-восточный полигонный край. Именно в Мараганде весной 2029 года проходили жёсткие испытания нового автомата РС-1.' },

    { id: 3, name: 'Оресская область', short: 'Оресская', capital: 'Оресса', area: 33400, pop: 3380, humanPct: 9.0, baseRegime: 'lib', lx: 216, ly: 356, poly: '134,338 244,328 282,398 176,408', link: 'vatt-rubl.html', desc: 'Морские ворота Южного залива (порт Оресса изображён на банкноте 50 ₩). Весной 2029 года здесь также развернули сборку РС-1.' },
    { id: 9, name: 'Назанская область', short: 'Назанская', capital: 'Назань', area: 38500, pop: 2780, humanPct: 6.0, baseRegime: 'mod', lx: 342, ly: 358, poly: '244,328 362,306 426,388 282,398', link: 'avtomat-rs-1.html', desc: 'Южный умеренный пояс. Крупный поставщик промышленного сырья и патронных гильз для перевооружённой армии Республики.' },
    { id: 10, name: 'Тамарская область', short: 'Тамарская', capital: 'Тамара', area: 35200, pop: 2520, humanPct: 5.8, baseRegime: 'mod', lx: 454, ly: 358, poly: '362,306 462,306 546,334 508,402 426,388', link: 'utyuzhya-imperiya.html#administrativnoe-delenie', desc: 'Юго-восточный торговый коридор к Южному заливу, соединяющий промышленные области центра с востоком страны.' }
  ];

  const WTR_HISTORY = [
    { yr: '2018', val: 99 },
    { yr: '2019', val: 98 },
    { yr: '2020', val: 100 },
    { yr: '2021', val: 95 },
    { yr: '2022', val: 99 },
    { yr: '2023', val: 102 },
    { yr: '2024', val: 103 },
    { yr: '2025', val: 101 },
    { yr: '2026', val: 78 },
    { yr: '2027', val: 84 },
    { yr: '2028', val: 79 },
    { yr: '2029', val: 74 }
  ];

  const CHAPTERS = [
    {
      date: '1864',
      kicker: 'Эпоха I · Становление',
      title: 'Основание Утюжьей империи',
      era: 'empire',
      stateName: 'Утюжья империя',
      eyebrow: '14 октября 1864 — 11 марта 2029 · 616 000 км²',
      flag: 'assets/flag.svg',
      crest: 'assets/coat-of-arms.svg',
      temp: 138,
      tempLabel: 'Умеренный нагрев',
      tempClass: '',
      wtr: 100,
      wtrPoints: 1,
      pop: '48,41 млн',
      tactile: 90,
      energy: 86,
      humans: 38,
      irons: 92,
      army: 54,
      issue: 'Историческая летопись',
      headline: '14 октября 1864 года Угольные княжества объединились вокруг реки Снепр под знаменем «Пар, Гладкость, Порядок!».',
      link: 'utyuzhya-imperiya.html',
      text: 'На просторах 616 000 км² сформировалась континентальная термократическая монархия из 18 областей. В стране установилось сосуществование подавляющего большинства утюгов (93 %) и незаменимого человеческого меньшинства (7 %).',
      tags: ['18 областей', 'Миев', 'Протоутюг'],
      overrides: {},
      overlays: []
    },
    {
      date: '1973',
      kicker: 'Эпоха II · Равновесие',
      title: '«Тактильный пакт» и экономика рук',
      era: 'empire',
      stateName: 'Утюжья империя',
      eyebrow: 'Утюжья империя · 1973 · Тактильная экономика',
      flag: 'assets/flag.svg',
      crest: 'assets/coat-of-arms.svg',
      temp: 145,
      tempLabel: 'Стабильный режим',
      tempClass: '',
      wtr: 99,
      wtrPoints: 2,
      pop: '48,41 млн',
      tactile: 96,
      energy: 92,
      humans: 52,
      irons: 88,
      army: 58,
      issue: 'Викитека · Акт 1973 г.',
      headline: 'Подписан «Тактильный пакт»: закреплена особая роль человеческих ладоней в ювелирной, ткацкой и ремонтной отраслях.',
      link: 'vikiteka.html#taktilny-pakt',
      text: 'Западные и столичные области сформировали либеральный пояс с профсоюзами людей и равными правами. На востоке же (Устянск, Ковецк, Семерово) сохранялась жёсткая сегрегация.',
      tags: ['Тактильный пакт', '7 % людей', 'Либеральный пояс'],
      overrides: {},
      overlays: []
    },
    {
      date: '2008',
      kicker: 'Эпоха III · Новый монарх',
      title: 'Восшествие Генерального Термостата IV',
      era: 'empire',
      stateName: 'Утюжья империя',
      eyebrow: 'Май 2008 · Правление Генерального Термостата IV',
      flag: 'assets/flag.svg',
      crest: 'assets/coat-of-arms.svg',
      temp: 152,
      tempLabel: 'Умеренный нагрев',
      tempClass: '',
      wtr: 100,
      wtrPoints: 3,
      pop: '48,41 млн',
      tactile: 95,
      energy: 95,
      humans: 56,
      irons: 89,
      army: 66,
      issue: 'Дворцовый вестник · 2008',
      headline: 'Новый император провозгласил «Курс на умеренный нагрев» и приступил к созданию Национальной гвардии (ИНГ).',
      link: 'generalny-termostat-iv.html',
      text: 'Последний монарх империи пытался балансировать между промышленным востоком, либеральным западом и нарастающей активностью подполья «Складка» (с 2016 г.).',
      tags: ['Термостат IV', 'ИНГ', 'Ватт-рубль'],
      overrides: {},
      overlays: []
    },
    {
      date: '2025',
      kicker: 'Эпоха IV · Пик стабильности',
      title: '«Искусственная ладонь — 2025» (4,8 млрд ₩)',
      era: 'empire',
      stateName: 'Утюжья империя',
      eyebrow: '2024—2025 · Пик индекса ватт-рубля (103)',
      flag: 'assets/flag.svg',
      crest: 'assets/coat-of-arms.svg',
      temp: 158,
      tempLabel: 'Рабочее давление',
      tempClass: '',
      wtr: 101,
      wtrPoints: 8,
      pop: '48,41 млн',
      tactile: 97,
      energy: 96,
      humans: 58,
      irons: 90,
      army: 68,
      issue: 'НИИРоМ (Харьев) · 2025',
      headline: 'Запущена флагманская программа создания тактильных манипуляторов «Ладонь-М4» стоимостью 4,80 млрд ₩.',
      link: 'iskusstvennaya-ladon-2025.html',
      text: 'Индекс покупательной способности ватт-рубля достиг максимума (103 в 2024 г., 101 в 2025 г.). Империя надеялась преодолеть технологическую зависимость от 7 % человеческих рук, но датчики безнадёжно отставали.',
      tags: ['Харьев', 'Ладонь-М4', 'Пик ₩'],
      overrides: {},
      overlays: [{ type: 'marker', x: 384, y: 162, color: '#4ea8de', label: 'НИИРоМ: Ладонь-М4' }]
    },
    {
      date: 'Начало весны 2026',
      kicker: 'Эпоха V · Восстание',
      title: '«Цеха утилизации» и мятеж КНР и УНР',
      era: 'rebellion',
      stateName: 'Утюжья империя (кризис)',
      eyebrow: 'Начало весны 2026 · Раскол восточных областей',
      flag: 'assets/flag.svg',
      crest: 'assets/coat-of-arms.svg',
      temp: 196,
      tempLabel: 'Опасный перегрев',
      tempClass: 'is-warm',
      wtr: 86,
      wtrPoints: 9,
      pop: '48,32 млн',
      tactile: 78,
      energy: 82,
      humans: 28,
      irons: 76,
      army: 74,
      issue: 'Экстренный номер · 2026',
      headline: 'Устянская и Ковецкая области объявили себя «народными республиками» в ответ на приказ императора пресечь расправы.',
      link: 'vosstanie-v-kovecke-i-ustyanske.html',
      text: 'После того как власти Ковецка и Устянска начали бесконтрольно уничтожать людей, Генеральный Термостат IV собрал Императорскую армию. Регионы подняли мятеж, а на западе начали формироваться ополчения самообороны.',
      tags: ['КНР', 'УНР', 'Мятеж'],
      overrides: { 13: 'rebel', 14: 'rebel' },
      overlays: [
        { type: 'arrow', d: 'M 256 198 C 330 186, 400 190, 474 202', color: '#4f83d6', marker: 'simArrowBlue', label: 'Поход Императора', lx: 365, ly: 180 }
      ]
    },
    {
      date: 'Весна 2026',
      kicker: 'Эпоха V · Горенуполь',
      title: 'Взятие Ковецка и кислородная бомба',
      era: 'rebellion',
      stateName: 'Утюжья империя (война)',
      eyebrow: 'Весна 2026 · Инцидент в Горенуполе',
      flag: 'assets/flag.svg',
      crest: 'assets/coat-of-arms.svg',
      temp: 222,
      tempLabel: 'Критический перекал',
      tempClass: 'is-hot',
      wtr: 78,
      wtrPoints: 9,
      pop: '48,18 млн',
      tactile: 68,
      energy: 74,
      humans: 24,
      irons: 69,
      army: 79,
      issue: '№ 89 · Спецвыпуск',
      headline: 'Ковецк взят войсками империи! Над промышленным Горенуполем взорвана кислородная бомба — виновник не установлен.',
      link: 'incident-v-gorenupole.html',
      text: 'Императорская армия сломила сопротивление КНР, но над Устянским промцентром Горенуполь произошла катастрофа. Даже последующий суд в Талыне не смог доказать, кто именно сбросил боеприпас.',
      tags: ['Горенуполь', 'Кислородная бомба', 'Ковецк взят'],
      overrides: { 13: 'rebel', 14: 'mod' },
      overlays: [
        { type: 'blast', x: 522, y: 132, color: '#ff7b29', label: 'Горенуполь (!)' },
        { type: 'arrow', d: 'M 476 218 C 402 246, 330 242, 260 212', color: '#a864e8', marker: 'simArrowPurple', label: 'Разворот к Миеву', lx: 372, ly: 254 }
      ]
    },
    {
      date: 'Лето 2026',
      kicker: 'Эпоха VI · Столичный перелом',
      title: 'Прорыв «Складки» и рождение РНР',
      era: 'rnr',
      stateName: 'Империя / РНР в Миеве',
      eyebrow: 'Лето 2026 · Равная Народная Республика (Миев)',
      flag: 'assets/flag-rnr.svg',
      crest: 'assets/skladka-emblem.svg',
      temp: 204,
      tempLabel: 'Опасный перегрев',
      tempClass: 'is-warm',
      wtr: 78,
      wtrPoints: 9,
      pop: '48,05 млн',
      tactile: 61,
      energy: 64,
      humans: 82,
      irons: 71,
      army: 65,
      issue: '№ 94 · Обёрточная бумага',
      headline: 'После братаний и разгрома «Складки» в Миеве провозглашена Равная Народная Республика с дуумвиратом.',
      link: 'ravnaya-narodnaya-respublika.html',
      text: 'Столичные бои «Утюжного сектора», убийство лидера «Складки» и принятие Закона о запрете уничтожения людей привели к созданию уникального государства исключительно в черте Миева — под управлением президента-утюга и первого министра-человека.',
      tags: ['РНР', 'Дуумвират', '«Складка»'],
      overrides: { 1: 'rnr', 13: 'rebel' },
      overlays: [
        { type: 'arrow', d: 'M 380 296 C 328 286, 286 254, 252 216', color: '#e04848', marker: 'simArrowRed', label: 'Прорыв «Складки»', lx: 350, ly: 314 },
        { type: 'ring', x: 242, y: 200, color: '#2fb37c', r: 22 }
      ]
    },
    {
      date: 'Осень 2026',
      kicker: 'Эпоха VI · Блокада',
      title: 'Казнь 214 депутатов и падение УНР',
      era: 'rebellion',
      stateName: 'Империя / Блокада Миева',
      eyebrow: 'Осень 2026 · Радикализация и осада столицы',
      flag: 'assets/flag.svg',
      crest: 'assets/coat-of-arms.svg',
      temp: 228,
      tempLabel: 'Критический перекал',
      tempClass: 'is-hot',
      wtr: 78,
      wtrPoints: 9,
      pop: '47,96 млн',
      tactile: 52,
      energy: 55,
      humans: 44,
      irons: 62,
      army: 78,
      issue: '№ 99 · Блокадный выпуск',
      headline: 'РНР казнила 214 депутатов Верховного совета. Либеральные области распустили ополчения; армия взяла Устянск.',
      link: 'ravnaya-narodnaya-respublika.html#zakon-o-deputatah',
      text: 'Радикальный закон объявил преступниками 268 из 360 депутатов. Блокада Миева усиливалась, «Миевская правда» печаталась на обёрточной бумаге. На востоке имперские войска полностью подавили УНР.',
      tags: ['Блокада', '214 депутатов', 'Падение УНР'],
      overrides: { 1: 'rnr', 13: 'sev' },
      overlays: [
        { type: 'ring', x: 242, y: 200, color: '#e04848', r: 28 },
        { type: 'marker', x: 476, y: 116, color: '#4f83d6', label: 'Устянск взят' }
      ]
    },
    {
      date: '3—26 дек. 2026',
      kicker: 'Эпоха VI · Развязка',
      title: 'Второй штурм Миева',
      era: 'rebellion',
      stateName: 'Утюжья империя',
      eyebrow: '3—26 декабря 2026 · Падение РНР',
      flag: 'assets/flag.svg',
      crest: 'assets/coat-of-arms.svg',
      temp: 238,
      tempLabel: 'Предельный перекал',
      tempClass: 'is-hot',
      wtr: 78,
      wtrPoints: 9,
      pop: '47,82 млн',
      tactile: 48,
      energy: 50,
      humans: 40,
      irons: 64,
      army: 85,
      issue: '№ 112 · Рапорт милиции',
      headline: 'Снепрская ГЭС сдана без боя, выведено >68 000 жителей. Белый фосфор в ВС, падение цитадели СИЗО—ГУВД 26 декабря.',
      link: 'vtoroy-shturm-mieva.html',
      text: 'Ключевое сражение гражданского кризиса. Денис Александровский сдал Снепрскую ГЭС для спасения севера города, дуумвират выслали за рубеж, а 26 декабря последний бастион РНР пал. Переключите вкладку карты на «Штурм Миева (2026)» для деталей.',
      tags: ['Снепрская ГЭС', 'Д. Александровский', '26 декабря'],
      overrides: {},
      overlays: [
        { type: 'blast', x: 242, y: 200, color: '#e04848', label: 'Штурм столицы' }
      ]
    },
    {
      date: '2027—фев. 2029',
      kicker: 'Эпоха VII · Застой',
      title: '«Холодная стабилизация» и дефицит',
      era: 'empire',
      stateName: 'Утюжья империя',
      eyebrow: '2027 — февраль 2029 · Послевоенный кризис бюджета',
      flag: 'assets/flag.svg',
      crest: 'assets/coat-of-arms.svg',
      temp: 108,
      tempLabel: 'Холодная стабилизация',
      tempClass: 'is-cold',
      wtr: 79,
      wtrPoints: 11,
      pop: '48,41 млн',
      tactile: 76,
      energy: 79,
      humans: 48,
      irons: 80,
      army: 72,
      issue: 'Харьевский бюллетень · Фев. 2029',
      headline: 'Программа «Искусственная ладонь — 2025» официально приостановлена из-за нехватки бюджета; «Складка» распалась.',
      link: 'iskusstvennaya-ladon-2025.html',
      text: 'После краткого отскока ватт-рубля в 2027 г. (84) экономика вновь просела (79 в 2028 г.). Империя восстановила контроль над 18 областями, но устала от расходов и репрессий.',
      tags: ['Холодная стабилизация', 'Дефицит', 'Заморозка НИИРоМ'],
      overrides: {},
      overlays: [{ type: 'marker', x: 384, y: 162, color: '#8fa0b5', label: 'НИИРоМ заморожен' }]
    },
    {
      date: '3—14 марта 2029',
      kicker: 'Эпоха VIII · Переворот',
      title: 'Смерть в пруду и «Тройная смена караула»',
      era: 'crisis2029',
      stateName: 'Переходный совет',
      eyebrow: '3—14 марта 2029 · 11 дней без короны',
      flag: 'assets/flag-respublika.svg',
      crest: 'assets/coat-of-arms-respublika.svg',
      temp: 210,
      tempLabel: 'Политический шторм',
      tempClass: 'is-warm',
      wtr: 75,
      wtrPoints: 12,
      pop: '48,41 млн',
      tactile: 72,
      energy: 76,
      humans: 66,
      irons: 58,
      army: 76,
      issue: '№ 28 / № 31 · 7—10 марта 2029',
      headline: 'Прощание с императором в Миевской лавре и тройная смена караула во дворце.',
      link: 'politicheskiy-krizis-2029-goda.html',
      text: '3 марта погиб Генеральный Термостат IV. 9 марта спецназ отбил дворец у аристократов. 11 марта закон упразднил монархию и провозгласил Республику. После гибели кандидата 12 марта на пост президента выдвинули Дениса Александровского. 14 марта он принёс присягу.',
      tags: ['Ботинковый блок', '11 марта', 'Кирпич'],
      overrides: { 1: 'rep', 2: 'rep', 3: 'rep', 4: 'rep', 5: 'rep', 6: 'rep' },
      overlays: [
        { type: 'ring', x: 242, y: 200, color: '#e3b64b', r: 26 },
        { type: 'marker', x: 242, y: 162, color: '#e3b64b', label: 'Закон 11 марта' }
      ]
    },
    {
      date: 'Весна 2029',
      kicker: 'Эпоха IX · Современность',
      title: 'Республика и реформы Д. Александровского',
      era: 'republic',
      stateName: 'Республика',
      eyebrow: 'с 11 марта 2029 · Без прилагательных · 43 статьи Конституции',
      flag: 'assets/flag-respublika.svg',
      crest: 'assets/coat-of-arms-respublika.svg',
      temp: 182,
      tempLabel: 'Переходное напряжение',
      tempClass: 'is-warm',
      wtr: 74,
      wtrPoints: 12,
      pop: '48,41 млн',
      tactile: 84,
      energy: 81,
      humans: 86,
      irons: 42,
      army: 90,
      issue: 'Экстренная полоса · Весна 2029',
      headline: 'Присяга президента Д. Александровского (14 марта), запуск автомата РС-1 и волна уличных нападений на утюгов в Миеве.',
      link: 'respublika.html',
      text: 'Конституция из 43 статей отменила восточную сегрегацию и признала Википедию достоянием культуры (ст. 36), но ввела жёсткие переходные меры: запрет утюгам служить в армии и торговать землёй, временный запрет партий и перевооружение человеческой армии.',
      tags: ['Республика', 'Конституция (43 ст.)', 'Автомат РС-1'],
      overrides: Object.fromEntries(OBLASTS.map(o => [o.id, 'rep'])),
      overlays: [
        { type: 'marker', x: 122, y: 196, color: '#8ac2ff', label: 'Выпуск РС-1' },
        { type: 'marker', x: 224, y: 342, color: '#8ac2ff', label: 'РС-1 (порт)' },
        { type: 'marker', x: 592, y: 280, color: '#f0cf7b', label: 'Полигон' }
      ]
    }
  ];

  const TACTICAL_DATA = {
    ges: {
      kicker: 'Декабрь 2026 · Север города',
      title: 'Снепрская ГЭС',
      desc: 'Начальник столичной милиции Денис Александровский сдал электростанцию без боя, открыв коридор эвакуации и выведя свыше 68 000 мирных жителей из-под удара.',
      link: 'vtoroy-shturm-mieva.html#sneprskaya-ges'
    },
    minkult: {
      kicker: '4 декабря 2026',
      title: 'Здание Минкульта и дуумвират',
      desc: 'Занято на второй день штурма. Высочайшим рескриптом от 4 декабря президент-утюг В. Нагревин и первый министр-человек А. Ладонев получили ордена за мужество и были пожизненно высланы.',
      link: 'vikiteka.html#reskript-duumvirat'
    },
    vs: {
      kicker: 'Декабрь 2026 · Оборона квартала',
      title: 'Верховный совет',
      desc: 'Ожесточённый штурм исторического здания парламента, в ходе которого применялся белый фосфор. Символ трагического финала РНР.',
      link: 'vtoroy-shturm-mieva.html'
    },
    citadel: {
      kicker: '3—26 декабря 2026',
      title: 'Цитадель СИЗО — ГУВД',
      desc: 'Последний узел обороны РНР в Миеве. Бои шли три недели; 26 декабря внутренний проход был вскрыт, что положило конец существованию республики.',
      link: 'vtoroy-shturm-mieva.html'
    }
  };

  /* Playable Crisis Mode — 6 Branching Forks */
  const CRISIS_FORKS = [
    {
      link: 'vosstanie-v-kovecke-i-ustyanske.html',
      step: 'Развилка 1 из 6 · Начало весны 2026',
      question: 'Восстание КНР и УНР на востоке',
      context: 'В Ковецкой и Устянской областях запущены «цеха утилизации» людей. Как отвечает Императорский совет?',
      choices: [
        {
          title: 'Жёсткий военный поход',
          desc: 'Выдвинуть основные дивизии к Ковецку и подавить мятеж силой (канон).',
          impacts: 'Терм +25° · ₩ −8 · Армия +10',
          delta: { temp: 25, wtr: -8, humans: -8, irons: 6, army: 10, tactile: -6, energy: -4 },
          overrides: { 13: 'rebel', 14: 'rebel' },
          era: 'rebellion',
          headline: 'Императорская армия выступила в поход на Ковецк!'
        },
        {
          title: 'Опора на ополчения запада',
          desc: 'Официально вооружить отряды либеральных областей и договориться о защите людей.',
          impacts: 'Люди +14 · Терм +8 · Армия +4',
          delta: { temp: 8, wtr: -4, humans: 14, irons: -2, army: 4, tactile: 4, energy: -2 },
          overrides: { 13: 'rebel', 14: 'mod' },
          era: 'rebellion',
          headline: 'Либеральный пояс получил право на народную самооборону.'
        },
        {
          title: 'Блокада и выкуп заводов',
          desc: 'Перекрыть энергопотоки Снепра на восток, избегая лобового штурма.',
          impacts: '₩ −3 · Энергия −10 · Терм +4',
          delta: { temp: 4, wtr: -3, humans: 4, irons: -4, army: -2, tactile: -2, energy: -10 },
          overrides: { 13: 'sev', 14: 'rebel' },
          era: 'empire',
          headline: 'Введён энергетический карантин против мятежных губернаторов.'
        }
      ]
    },
    {
      link: 'incident-v-gorenupole.html',
      step: 'Развилка 2 из 6 · Весна 2026',
      question: 'Трагедия в Горенуполе',
      context: 'Над промышленным центром Устянска взорвана кислородная бомба. Что делает трибунал в Талыне?',
      choices: [
        {
          title: 'Засекретить выводы (канон)',
          desc: 'Признать, что виновника установить невозможно, ради хрупкого перемирия.',
          impacts: 'Терм +12° · ₩ −5 · Доверие падает',
          delta: { temp: 12, wtr: -5, humans: -6, irons: 2, army: 3, tactile: -4, energy: -3 },
          overrides: { 13: 'rebel', 14: 'mod' },
          era: 'rebellion',
          headline: 'Суд в Талыне: виновник бомбардировки Горенуполя не установлен.'
        },
        {
          title: 'Открытое расследование',
          desc: 'Пригласить наблюдателей из Ливова, Миева и Федерации Холодильников.',
          impacts: 'Люди +10 · Утюги +4 · ₩ +3',
          delta: { temp: -10, wtr: 3, humans: 10, irons: 4, army: -3, tactile: 6, energy: 2 },
          overrides: { 13: 'mod', 14: 'mod' },
          era: 'rnr',
          headline: 'Международная комиссия допущена в Горенуполь для поиска виновных.'
        },
        {
          title: 'Обвинить подполье «Складки»',
          desc: 'Использовать трагедию как повод для тотальной зачистки радикалов.',
          impacts: 'Терм +20° · Люди −14 · Армия +8',
          delta: { temp: 20, wtr: -7, humans: -14, irons: 6, army: 8, tactile: -9, energy: -2 },
          overrides: { 13: 'sev', 14: 'sev' },
          era: 'rebellion',
          headline: 'Объявлена всеобщая охота на ячейки «Складки» во всех 18 областях.'
        }
      ]
    },
    {
      link: 'ravnaya-narodnaya-respublika.html',
      step: 'Развилка 3 из 6 · Лето—декабрь 2026',
      question: 'Равная Народная Республика в Миеве',
      context: 'В столице провозглашена РНР с дуумвиратом. Какой приказ получает Денис Александровский?',
      choices: [
        {
          title: 'Сдача ГЭС и штурм (канон)',
          desc: 'Сохранить жизни >68 000 жителей, затем взять цитадель СИЗО—ГУВД.',
          impacts: 'Армия +10 · Люди +2 · Утюги −8',
          delta: { temp: 14, wtr: -6, humans: 2, irons: -8, army: 10, tactile: -4, energy: -5 },
          overrides: { 1: 'mod' },
          era: 'rebellion',
          headline: 'Снепрская ГЭС сдана без боя; колонны мирных жителей уходят на север.'
        },
        {
          title: 'Признать автономию Миева',
          desc: 'Заключить федеративный договор «Равного Жара» между дворцом и РНР.',
          impacts: 'Люди +14 · Утюги +10 · Терм −26°',
          delta: { temp: -26, wtr: 8, humans: 14, irons: 10, army: -8, tactile: 12, energy: 8 },
          overrides: { 1: 'rnr', 2: 'rnr', 3: 'rnr', 5: 'rnr' },
          era: 'rnr',
          headline: 'Сенсация: Миев получил особый статус города-дуумвирата!'
        },
        {
          title: 'Полная энергетическая блокада',
          desc: 'Отключить тепло и свет столице до полной капитуляции дуумвирата.',
          impacts: 'Энергия −16 · ₩ −10 · Терм +22°',
          delta: { temp: 22, wtr: -10, humans: -12, irons: -4, army: 6, tactile: -12, energy: -16 },
          overrides: { 1: 'sev' },
          era: 'rebellion',
          headline: 'Миев погрузился во тьму: блокада грозит разрушением ГЭС.'
        }
      ]
    },
    {
      link: 'iskusstvennaya-ladon-2025.html',
      step: 'Развилка 4 из 6 · Февраль 2029',
      question: 'Судьба «Искусственной ладони — 2025»',
      context: 'Бюджет истощён. На проект НИИРоМ в Харьеве уже потрачено 4,80 млрд ₩, а датчики не дотягивают до руки человека.',
      choices: [
        {
          title: 'Заморозить ради ВПК (канон)',
          desc: 'Перенаправить цеха Харьева на узлы для танков и оружия под живые руки.',
          impacts: 'Армия +12 · Тактиль −6 · ₩ +4',
          delta: { temp: 4, wtr: 4, humans: 4, irons: -8, army: 12, tactile: -6, energy: 3 },
          overrides: { 7: 'mod' },
          era: 'crisis2029',
          headline: '«Искусственная ладонь — 2025» приостановлена; заводы переходят на оборонзаказ.'
        },
        {
          title: 'Открыть консорциум НИИРоМ',
          desc: 'Передать патенты университетам Ливова и Талына ради гражданской робототехники.',
          impacts: 'Тактиль +18 · ₩ +7 · Энергия +4',
          delta: { temp: -12, wtr: 7, humans: 6, irons: 10, army: -4, tactile: 18, energy: 4 },
          overrides: { 7: 'lib', 2: 'lib' },
          era: 'rnr',
          headline: 'Консорциум «Ладонь—Снепр» обещает прорыв датчиков к 2031 году.'
        },
        {
          title: 'Экстренно удвоить бюджет',
          desc: 'Срочно выделить ещё 4 млрд ₩ за счёт армии и энергорезерва.',
          impacts: '₩ −12 · Тактиль +10 · Армия −10',
          delta: { temp: 10, wtr: -12, humans: -2, irons: 8, army: -10, tactile: 10, energy: -8 },
          overrides: { 7: 'rnr' },
          era: 'crisis2029',
          headline: 'Ватт-рубль просел на фоне рекордного транша для харьевских инженеров.'
        }
      ]
    },
    {
      link: 'politicheskiy-krizis-2029-goda.html',
      step: 'Развилка 5 из 6 · 3—14 марта 2029',
      question: 'Смерть императора и пустой дворец',
      context: 'Генеральный Термостат IV погиб в пруду. После «ботинкового блока» и путча аристократов власть берут силовики.',
      choices: [
        {
          title: 'Республика без прилагательных',
          desc: 'Упразднить монархию законом от 11 марта и выдвинуть Д. Александровского (канон).',
          impacts: 'Люди +14 · Армия +8 · Утюги −12',
          delta: { temp: 8, wtr: -2, humans: 14, irons: -12, army: 8, tactile: 4, energy: 2 },
          overrides: Object.fromEntries(OBLASTS.map(o => [o.id, 'rep'])),
          era: 'republic',
          headline: '11 марта: Империя упразднена! Провозглашена просто Республика.'
        },
        {
          title: 'Конституционная термомонархия',
          desc: 'Сохранить символический пост Термостата при сильном Верховном совете.',
          impacts: 'Утюги +14 · Терм −18° · ₩ +6',
          delta: { temp: -18, wtr: 6, humans: 4, irons: 14, army: -2, tactile: 6, energy: 6 },
          overrides: { 1: 'mod', 13: 'mod', 14: 'mod' },
          era: 'empire',
          headline: 'Парламент и корона заключили хартию сдержанного нагрева.'
        },
        {
          title: 'Постоянный Дуумвират 2.0',
          desc: 'Закрепить в Конституции двойное президентство: один человек и один утюг.',
          impacts: 'Люди +12 · Утюги +12 · Терм −16°',
          delta: { temp: -16, wtr: 5, humans: 12, irons: 12, army: 0, tactile: 10, energy: 4 },
          overrides: Object.fromEntries(OBLASTS.map(o => [o.id, 'rnr'])),
          era: 'rnr',
          headline: 'Дуумвират возвращается в масштабах всех 18 областей!'
        }
      ]
    },
    {
      link: 'zakony-denisa-aleksandrovskogo.html',
      step: 'Развилка 6 из 6 · Весна 2029',
      question: 'Уличные погромы и переходные законы',
      context: 'В Миеве резко участились нападения людей на утюгов. Как новая власть наводит порядок?',
      choices: [
        {
          title: 'Пакет Александровского (канон)',
          desc: 'Запрет утюгам на армию и землю, внепартийный ВС, массовый выпуск РС-1.',
          impacts: 'Армия +12 · Люди +8 · Утюги −16',
          delta: { temp: 16, wtr: -4, humans: 8, irons: -16, army: 12, tactile: 2, energy: 0 },
          overrides: Object.fromEntries(OBLASTS.map(o => [o.id, 'rep'])),
          era: 'republic',
          headline: 'Принята Конституция (43 ст.); начинается серийное перевооружение.'
        },
        {
          title: 'Защита улиц и паритет прав',
          desc: 'Усилить смешанные патрули милиции, сохранить имущественные права утюгов.',
          impacts: 'Утюги +18 · Люди +4 · Терм −24°',
          delta: { temp: -24, wtr: 8, humans: 4, irons: 18, army: 2, tactile: 12, energy: 6 },
          overrides: Object.fromEntries(OBLASTS.map(o => [o.id, 'lib'])),
          era: 'rnr',
          headline: 'Смешанные патрули остановили волну уличного насилия в столице.'
        },
        {
          title: 'Чрезвычайное положение',
          desc: 'Передать управление крупными городами армии и заморозить все выборы.',
          impacts: 'Армия +16 · Терм +20° · ₩ −8',
          delta: { temp: 20, wtr: -8, humans: -8, irons: -14, army: 16, tactile: -8, energy: -4 },
          overrides: { 1: 'sev', 13: 'sev', 14: 'sev', 15: 'sev' },
          era: 'rebellion',
          headline: 'В Миеве и на востоке введён комендантский час.'
        }
      ]
    }
  ];

  const LADON_MODELS = [
    { name: '«Ладонь-М1» (2022)', pitch: '3,4 мм', pitchVal: 3.4, latency: '140 мс', mass: '4,8 кг', silk: 8, repair: 3, dots: 4, note: 'Трёхпалая клешня; сминает шёлк, рвёт латунные пружинки.' },
    { name: '«Ладонь-М2Т» (2023)', pitch: '2,1 мм', pitchVal: 2.1, latency: '95 мс', mass: '3,9 кг', silk: 15, repair: 6, dots: 6, note: 'Добавлено охлаждение; при +65 °C резкий дрейф пьезодатчиков.' },
    { name: '«Ладонь-М3» (2024)', pitch: '1,4 мм', pitchVal: 1.4, latency: '68 мс', mass: '3,1 кг', silk: 24, repair: 11, dots: 8, note: 'Пятипалая кисть; завинчивает гайки М4, но роняет М1,5.' },
    { name: '«Ладонь-М4 / Харьев» (2025—2026)', pitch: '0,9 мм', pitchVal: 0.9, latency: '42 мс', mass: '2,4 кг', silk: 37, repair: 19, dots: 11, note: 'Флагман отчёта 2026 г.: 37 % тестов на ткани, 19 % по ремонту термостатов.' },
    { name: '«Пальцевой модуль М5» (2028)', pitch: '0,55 мм', pitchVal: 0.55, latency: '31 мс', mass: '1,9 кг', silk: 51, repair: 28, dots: 14, note: 'Недостроенный стенд; заморожен в феврале 2029 г. из-за бюджета.' },
    { name: 'Эталон: рука человека', pitch: '0,08 мм', pitchVal: 0.08, latency: '10 мс', mass: '0,45 кг', silk: 99, repair: 98, dots: 22, note: 'Абсолютный эталон: непревзойдённая микромеханика и самовосстановление.' }
  ];

  /* =========================================================================
     1. Application State
     ========================================================================= */
  const state = {
    mode: 'chronicle',       // 'chronicle' | 'crisis'
    chapterIdx: 0,
    playing: false,
    speed: 1,
    timerId: null,
    endingTimer: null,
    selectedOblastId: 1,
    ambientPaused: window.matchMedia('(prefers-reduced-motion: reduce)').matches,
    audioEnabled: false,
    audioCtx: null,
    // Crisis mode state
    crisisIdx: 0,
    crisisHistory: [],
    crisisStats: { temp: 165, wtr: 96, humans: 54, irons: 82, army: 64, tactile: 88, energy: 86 },
    crisisOverrides: {},
    crisisWtrSeries: [99, 98, 100, 95, 99, 102, 103, 101],
    weather: 'dry',
    tactileAnimTick: 0
  };

  /* =========================================================================
     2. Utility Functions & Procedural Web Audio
     ========================================================================= */
  const $ = (sel) => document.querySelector(sel);
  const $$ = (sel) => Array.from(document.querySelectorAll(sel));

  function clamp(v, min, max) {
    return Math.max(min, Math.min(max, v));
  }

  function fmtNum(n) {
    return Math.round(n).toLocaleString('ru-RU');
  }

  function initAudio() {
    if (!state.audioCtx) {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (AC) state.audioCtx = new AC();
    }
    if (state.audioCtx && state.audioCtx.state === 'suspended') {
      state.audioCtx.resume().catch(() => {});
    }
  }

  function playTone(type = 'click') {
    if (!state.audioEnabled) return;
    initAudio();
    const ctx = state.audioCtx;
    if (!ctx) return;

    const now = ctx.currentTime;
    if (type === 'click') {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(520, now);
      osc.frequency.exponentialRampToValueAtTime(220, now + 0.055);
      gain.gain.setValueAtTime(0.06, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.06);
      osc.connect(gain).connect(ctx.destination);
      osc.start(now);
      osc.stop(now + 0.065);
    } else if (type === 'steam') {
      const bufferSize = Math.floor(ctx.sampleRate * 0.24);
      const buf = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
      const data = buf.getChannelData(0);
      for (let i = 0; i < bufferSize; i++) data[i] = (Math.random() * 2 - 1) * (1 - i / bufferSize);
      const src = ctx.createBufferSource();
      src.buffer = buf;
      const filter = ctx.createBiquadFilter();
      filter.type = 'bandpass';
      filter.frequency.setValueAtTime(1600, now);
      filter.Q.setValueAtTime(0.9, now);
      const gain = ctx.createGain();
      gain.gain.setValueAtTime(0.05, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.23);
      src.connect(filter).connect(gain).connect(ctx.destination);
      src.start(now);
    } else if (type === 'alarm') {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sawtooth';
      osc.frequency.setValueAtTime(190, now);
      osc.frequency.linearRampToValueAtTime(150, now + 0.26);
      gain.gain.setValueAtTime(0.045, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.28);
      osc.connect(gain).connect(ctx.destination);
      osc.start(now);
      osc.stop(now + 0.3);
    } else if (type === 'shot') {
      const bufferSize = Math.floor(ctx.sampleRate * 0.14);
      const buf = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
      const data = buf.getChannelData(0);
      for (let i = 0; i < bufferSize; i++) data[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / bufferSize, 2.2);
      const src = ctx.createBufferSource();
      src.buffer = buf;
      const gain = ctx.createGain();
      gain.gain.setValueAtTime(0.11, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.13);
      src.connect(gain).connect(ctx.destination);
      src.start(now);
    }
  }

  /* =========================================================================
     3. Theme, Motion & Dialog Fallbacks
     ========================================================================= */
  const metaScheme = $('meta[name="color-scheme"]');
  const themeBtn = $('#toggle-theme-btn');
  const themeIcon = $('#theme-icon');

  function currentScheme() {
    const dt = document.documentElement.dataset.theme;
    if (dt === 'light' || dt === 'dark') return dt;
    return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
  }

  function syncThemeUI() {
    const dark = currentScheme() === 'dark';
    themeIcon.textContent = dark ? '☀' : '☾';
    themeBtn.setAttribute('aria-label', dark ? 'Включить светлый атлас' : 'Включить тёмную панель');
  }

  themeBtn.addEventListener('click', () => {
    const next = currentScheme() === 'dark' ? 'light' : 'dark';
    document.documentElement.dataset.theme = next;
    metaScheme.content = next;
    try { localStorage.setItem('sim-color-scheme', next); } catch {}
    syncThemeUI();
    paintMap();
    playTone('click');
  });
  syncThemeUI();

  const ambientBtn = $('#toggle-ambient-btn');
  const ambientIcon = $('#ambient-icon');
  function syncAmbientUI() {
    document.body.classList.toggle('motion-paused', state.ambientPaused);
    ambientIcon.textContent = state.ambientPaused ? '▶' : '⏸';
    ambientBtn.setAttribute('aria-label', state.ambientPaused ? 'Запустить фоновую анимацию' : 'Пауза фоновой анимации');
  }
  ambientBtn.addEventListener('click', () => {
    state.ambientPaused = !state.ambientPaused;
    syncAmbientUI();
    playTone('click');
  });
  syncAmbientUI();

  const audioBtn = $('#toggle-audio-btn');
  const audioIcon = $('#audio-icon');
  audioBtn.addEventListener('click', () => {
    state.audioEnabled = !state.audioEnabled;
    audioBtn.setAttribute('aria-pressed', String(state.audioEnabled));
    audioIcon.textContent = state.audioEnabled ? '🔊' : '🔇';
    audioBtn.setAttribute('aria-label', state.audioEnabled ? 'Звук включён' : 'Звук выключен');
    if (state.audioEnabled) playTone('steam');
  });

  // Progressive enhancement fallback for closedby="any" on <dialog>
  if (!('closedBy' in HTMLDialogElement.prototype)) {
    const isOutside = (e, dlg) => {
      const r = dlg.getBoundingClientRect();
      return e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom;
    };
    $$('dialog[closedby="any"]').forEach((dlg) => {
      let pressedOut = false;
      dlg.addEventListener('pointerdown', (e) => { pressedOut = isOutside(e, dlg); });
      dlg.addEventListener('pointerup', (e) => { if (pressedOut && isOutside(e, dlg)) dlg.close(); });
    });
  }

  // Fallback for Invoker Commands (`commandfor` / `command`) if missing
  if (!('commandForElement' in HTMLButtonElement.prototype)) {
    $$('button[command="show-modal"][commandfor]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const dlg = document.getElementById(btn.getAttribute('commandfor'));
        if (dlg && typeof dlg.showModal === 'function') dlg.showModal();
      });
    });
  }

  /* =========================================================================
     4. Build Interactive 18-Oblast SVG Map
     ========================================================================= */
  const oblastsLayer = $('#oblasts-layer');
  const labelsLayer = $('#labels-layer');
  const eventsLayer = $('#events-layer');
  const tooltip = $('#map-tooltip');
  const oblastEls = new Map();

  function getRegimeMeta(code) {
    switch (code) {
      case 'lib': return { fill: 'var(--reg-lib)', stroke: 'var(--reg-lib-stroke)', label: 'Либеральное', badgeClass: 'is-lib' };
      case 'mod': return { fill: 'var(--reg-mod)', stroke: 'var(--reg-mod-stroke)', label: 'Умеренное', badgeClass: 'is-mod' };
      case 'sev': return { fill: 'var(--reg-sev)', stroke: 'var(--reg-sev-stroke)', label: 'Жёсткий режим', badgeClass: 'is-sev' };
      case 'rebel': return { fill: 'url(#rebelHatch)', stroke: '#ffb3b3', label: 'Мятеж (КНР/УНР)', badgeClass: 'is-rebel' };
      case 'rnr': return { fill: 'var(--reg-rnr)', stroke: '#7af0d6', label: 'Равный статус (РНР)', badgeClass: 'is-lib' };
      case 'rep': return { fill: 'var(--reg-rep)', stroke: 'var(--reg-rep-stroke)', label: 'Республика (2029)', badgeClass: 'is-rep' };
      default: return { fill: 'var(--reg-mod)', stroke: 'var(--reg-mod-stroke)', label: 'Умеренное', badgeClass: 'is-mod' };
    }
  }

  function currentOverrides() {
    if (state.mode === 'crisis') return state.crisisOverrides;
    return CHAPTERS[state.chapterIdx].overrides || {};
  }

  function getOblastRegime(ob) {
    const ov = currentOverrides();
    return ov[ob.id] || ob.baseRegime;
  }

  function buildMap() {
    OBLASTS.forEach((ob) => {
      const poly = document.createElementNS(SVG_NS, 'polygon');
      poly.setAttribute('points', ob.poly);
      poly.setAttribute('class', 'oblast-poly');
      poly.setAttribute('tabindex', '0');
      poly.setAttribute('role', 'button');
      poly.setAttribute('aria-label', `${ob.name}, центр ${ob.capital}`);
      poly.dataset.id = String(ob.id);

      poly.addEventListener('click', () => selectOblast(ob.id));
      poly.addEventListener('keydown', (e) => {
        if (e.key === 'Enter') selectOblast(ob.id);
        if (e.key === ' ') e.preventDefault();
      });
      poly.addEventListener('keyup', (e) => {
        if (e.key === ' ') selectOblast(ob.id);
      });
      poly.addEventListener('pointerenter', (e) => showTooltip(ob, e));
      poly.addEventListener('pointermove', (e) => moveTooltip(e));
      poly.addEventListener('pointerleave', hideTooltip);

      oblastsLayer.appendChild(poly);
      oblastEls.set(ob.id, poly);

      // Number + Name label
      const numTxt = document.createElementNS(SVG_NS, 'text');
      numTxt.setAttribute('x', ob.lx);
      numTxt.setAttribute('y', ob.ly);
      numTxt.setAttribute('class', 'oblast-label-num');
      numTxt.textContent = ob.id;
      labelsLayer.appendChild(numTxt);

      if (ob.id !== 1) {
        const nameTxt = document.createElementNS(SVG_NS, 'text');
        nameTxt.setAttribute('x', ob.lx);
        nameTxt.setAttribute('y', ob.ly + 11);
        nameTxt.setAttribute('class', 'oblast-label-name');
        nameTxt.textContent = ob.short;
        labelsLayer.appendChild(nameTxt);
      } else {
        const mLabel = document.createElementNS(SVG_NS, 'text');
        mLabel.setAttribute('x', 245);
        mLabel.setAttribute('y', 226);
        mLabel.setAttribute('class', 'oblast-label-name');
        mLabel.textContent = 'Миевская';
        labelsLayer.appendChild(mLabel);
      }
    });

    $('#capital-marker').addEventListener('click', () => selectOblast(1));
  }

  function showTooltip(ob, e) {
    const reg = getRegimeMeta(getOblastRegime(ob));
    tooltip.innerHTML = `<strong>${ob.name}</strong><span>${reg.label} · ${(ob.pop / 1000).toFixed(2).replace('.', ',')} млн · ${ob.humanPct.toFixed(1).replace('.', ',')}% людей</span>`;
    tooltip.hidden = false;
    moveTooltip(e);
  }

  function moveTooltip(e) {
    const stageRect = $('#empire-map-stage').getBoundingClientRect();
    let x = e.clientX - stageRect.left + 14;
    let y = e.clientY - stageRect.top - 12;
    if (x + 210 > stageRect.width) x = e.clientX - stageRect.left - 220;
    if (y < 8) y = 8;
    tooltip.style.left = `${x}px`;
    tooltip.style.top = `${y}px`;
  }

  function hideTooltip() {
    tooltip.hidden = true;
  }

  function paintMap() {
    const showRegime = $('#layer-regime').checked;
    OBLASTS.forEach((ob) => {
      const poly = oblastEls.get(ob.id);
      const regKey = getOblastRegime(ob);
      const reg = getRegimeMeta(regKey);
      poly.style.fill = showRegime ? reg.fill : 'var(--neighbor)';
      poly.style.stroke = showRegime ? reg.stroke : 'var(--neighbor-stroke)';
      poly.style.strokeDasharray = showRegime && regKey === 'rebel' ? '5 3' : '';
      poly.classList.toggle('is-selected', ob.id === state.selectedOblastId);
    });

    $('#river-layer').style.display = $('#layer-river').checked ? '' : 'none';
    $('#labels-layer').style.display = $('#layer-labels').checked ? '' : 'none';
    eventsLayer.style.display = $('#layer-events').checked ? '' : 'none';

    renderLegend();
    renderOverlays();
  }

  function renderLegend() {
    const legendItems = $('#legend-items');
    const legendTitle = $('#legend-title');
    legendItems.innerHTML = '';

    const activeRegimes = new Set(OBLASTS.map(o => getOblastRegime(o)));
    const items = [];
    if (activeRegimes.has('lib')) items.push({ color: 'var(--reg-lib)', text: 'Либеральные (равные права)' });
    if (activeRegimes.has('mod')) items.push({ color: 'var(--reg-mod)', text: 'Умеренные области' });
    if (activeRegimes.has('sev')) items.push({ color: 'var(--reg-sev)', text: 'Жёсткий режим' });
    if (activeRegimes.has('rebel')) items.push({ color: 'var(--reg-rebel)', text: 'Мятежные КНР / УНР' });
    if (activeRegimes.has('rnr')) items.push({ color: 'var(--reg-rnr)', text: 'Дуумвират / автономия РНР' });
    if (activeRegimes.has('rep')) items.push({ color: 'var(--reg-rep)', text: 'Единая Республика (2029)' });

    legendTitle.textContent = state.mode === 'crisis'
      ? 'Статус территорий (Ваша симуляция):'
      : `Правовой режим (${CHAPTERS[state.chapterIdx].date}):`;

    items.slice(0, 4).forEach((item, idx) => {
      const col = idx % 2;
      const row = Math.floor(idx / 2);
      const x = 12 + col * 168;
      const y = 26 + row * 19;

      const r = document.createElementNS(SVG_NS, 'rect');
      r.setAttribute('x', x);
      r.setAttribute('y', y);
      r.setAttribute('width', 12);
      r.setAttribute('height', 10);
      r.setAttribute('rx', 2);
      r.setAttribute('fill', item.color);
      r.setAttribute('stroke', 'var(--border-brass)');
      r.setAttribute('stroke-width', '0.7');
      legendItems.appendChild(r);

      const t = document.createElementNS(SVG_NS, 'text');
      t.setAttribute('x', x + 17);
      t.setAttribute('y', y + 8.5);
      t.setAttribute('class', 'legend-text');
      t.textContent = item.text;
      legendItems.appendChild(t);
    });
  }

  function renderOverlays() {
    eventsLayer.innerHTML = '';
    if (state.mode !== 'chronicle') return;
    const ovs = CHAPTERS[state.chapterIdx].overlays || [];
    ovs.forEach((ov) => {
      if (ov.type === 'arrow') {
        const path = document.createElementNS(SVG_NS, 'path');
        path.setAttribute('d', ov.d);
        path.setAttribute('fill', 'none');
        path.setAttribute('stroke', ov.color);
        path.setAttribute('stroke-width', '3.6');
        path.setAttribute('stroke-dasharray', '8 5');
        path.setAttribute('marker-end', `url(#${ov.marker})`);
        path.setAttribute('class', 'campaign-arrow');
        eventsLayer.appendChild(path);
        if (ov.label) {
          const txt = document.createElementNS(SVG_NS, 'text');
          txt.setAttribute('x', ov.lx);
          txt.setAttribute('y', ov.ly);
          txt.setAttribute('text-anchor', 'middle');
          txt.setAttribute('fill', ov.color);
          txt.setAttribute('class', 'ev-tag');
          txt.textContent = ov.label;
          eventsLayer.appendChild(txt);
        }
      } else if (ov.type === 'blast') {
        const g = document.createElementNS(SVG_NS, 'g');
        g.setAttribute('transform', `translate(${ov.x} ${ov.y})`);
        const ring = document.createElementNS(SVG_NS, 'circle');
        ring.setAttribute('r', '18');
        ring.setAttribute('fill', 'none');
        ring.setAttribute('stroke', ov.color);
        ring.setAttribute('stroke-width', '2.5');
        ring.setAttribute('class', 'blast-ring');
        g.appendChild(ring);
        const core = document.createElementNS(SVG_NS, 'polygon');
        core.setAttribute('points', '0,-11 3,-3 11,-5 4,1 10,8 2,4 -2,11 -4,3 -11,5 -5,-1 -9,-8 -2,-4');
        core.setAttribute('fill', ov.color);
        core.setAttribute('stroke', '#fff');
        core.setAttribute('stroke-width', '1');
        g.appendChild(core);
        const txt = document.createElementNS(SVG_NS, 'text');
        txt.setAttribute('x', '0');
        txt.setAttribute('y', '24');
        txt.setAttribute('text-anchor', 'middle');
        txt.setAttribute('fill', ov.color);
        txt.setAttribute('class', 'ev-tag');
        txt.textContent = ov.label;
        g.appendChild(txt);
        eventsLayer.appendChild(g);
      } else if (ov.type === 'ring') {
        const c = document.createElementNS(SVG_NS, 'circle');
        c.setAttribute('cx', ov.x);
        c.setAttribute('cy', ov.y);
        c.setAttribute('r', ov.r);
        c.setAttribute('fill', 'none');
        c.setAttribute('stroke', ov.color);
        c.setAttribute('stroke-width', '2.4');
        c.setAttribute('stroke-dasharray', '4 3');
        c.setAttribute('class', 'blast-ring');
        eventsLayer.appendChild(c);
      } else if (ov.type === 'marker') {
        const g = document.createElementNS(SVG_NS, 'g');
        g.setAttribute('transform', `translate(${ov.x} ${ov.y})`);
        const dot = document.createElementNS(SVG_NS, 'circle');
        dot.setAttribute('r', '5.5');
        dot.setAttribute('fill', ov.color);
        dot.setAttribute('stroke', '#fff');
        dot.setAttribute('stroke-width', '1.4');
        g.appendChild(dot);
        const txt = document.createElementNS(SVG_NS, 'text');
        txt.setAttribute('y', '-10');
        txt.setAttribute('text-anchor', 'middle');
        txt.setAttribute('fill', ov.color);
        txt.setAttribute('class', 'ev-tag');
        txt.textContent = ov.label;
        g.appendChild(txt);
        eventsLayer.appendChild(g);
      }
    });
  }

  function selectOblast(id) {
    state.selectedOblastId = id;
    const ob = OBLASTS.find(o => o.id === id) || OBLASTS[0];
    const regKey = getOblastRegime(ob);
    const reg = getRegimeMeta(regKey);

    $('#ob-num').textContent = ob.id;
    $('#ob-name').textContent = ob.name;
    $('#ob-capital').textContent = `Адм. центр: ${ob.capital}${ob.id === 1 ? ' · Столичный регион' : ''}`;
    const badge = $('#ob-regime');
    badge.textContent = reg.label;
    badge.className = `regime-badge ${reg.badgeClass}`;

    $('#ob-area').textContent = `${fmtNum(ob.area)} км²`;
    $('#ob-pop').textContent = `${(ob.pop / 1000).toFixed(2).replace('.', ',')} млн`;
    const ironPct = (100 - ob.humanPct).toFixed(1).replace('.', ',');
    $('#ob-demog').textContent = `${ob.humanPct.toFixed(1).replace('.', ',')}% / ${ironPct}%`;

    // Dynamic tension readout from current state & regime
    const baseTension = regKey === 'rebel' ? 92 : regKey === 'rnr' ? 54 : regKey === 'sev' ? 68 : regKey === 'rep' ? (ob.id === 1 ? 74 : 44) : regKey === 'mod' ? 34 : 18;
    const currentTemp = state.mode === 'crisis' ? state.crisisStats.temp : CHAPTERS[state.chapterIdx].temp;
    const tension = clamp(Math.round(baseTension + (currentTemp - 155) * 0.16), 8, 99);
    $('#ob-tension').textContent = `${tension}%`;

    $('#ob-desc').textContent = ob.desc;
    $('#ob-link').href = ob.link;

    paintMap();
    playTone('click');
  }

  // Layer toggles
  ['#layer-regime', '#layer-river', '#layer-events', '#layer-labels'].forEach((sel) => {
    $(sel).addEventListener('change', () => { paintMap(); playTone('click'); });
  });

  /* =========================================================================
     5. Tactical Map Switcher (18 Oblasts vs Second Assault on Miev)
     ========================================================================= */
  $$('.view-tab').forEach((tab) => {
    tab.addEventListener('click', () => {
      const target = tab.dataset.mapView;
      $$('.view-tab').forEach((t) => {
        const active = t === tab;
        t.classList.toggle('is-active', active);
        t.setAttribute('aria-selected', String(active));
      });
      const isEmpire = target === 'empire';
      $('#empire-map-stage').hidden = !isEmpire;
      $('#miev-map-stage').hidden = isEmpire;
      $('#empire-layers').style.visibility = isEmpire ? 'visible' : 'hidden';
      playTone('click');
    });
  });

  $$('.tac-node').forEach((node) => {
    const activate = () => {
      $$('.tac-node').forEach(n => n.classList.remove('is-selected'));
      node.classList.add('is-selected');
      const d = TACTICAL_DATA[node.dataset.tacId];
      if (d) {
        $('#tac-kicker').textContent = d.kicker;
        $('#tac-title').textContent = d.title;
        $('#tac-desc').textContent = d.desc;
        $('#tac-link').href = d.link;
      }
      playTone('click');
    };
    node.addEventListener('click', activate);
    node.addEventListener('keydown', (e) => { if (e.key === 'Enter') activate(); if (e.key === ' ') e.preventDefault(); });
    node.addEventListener('keyup', (e) => { if (e.key === ' ') activate(); });
  });

  $$('[data-tactical-phase]').forEach((btn) => {
    btn.addEventListener('click', () => {
      $$('[data-tactical-phase]').forEach(b => b.classList.toggle('is-active', b === btn));
      const p = Number(btn.dataset.tacticalPhase);
      $('#tac-arrows').style.opacity = p === 0 ? '0.2' : '1';
      $('#tac-evac').style.opacity = p >= 2 ? '1' : '0.25';
      $('#tac-tunnels').style.opacity = p === 3 ? '1' : '0.35';
      const targetNode = p === 0 ? 'minkult' : p === 1 ? 'minkult' : p === 2 ? 'ges' : 'citadel';
      const el = $(`.tac-node[data-tac-id="${targetNode}"]`);
      if (el) el.click();
    });
  });

  /* =========================================================================
     6. Telemetry, Brass Thermostat Dial & Live WTR Chart
     ========================================================================= */
  function updateThermostatUI(stats) {
    const temp = clamp(Math.round(stats.temp), 80, 260);
    // Map 80..260 °C to needle angle -78deg .. +78deg
    const deg = -78 + ((temp - 80) / 180) * 156;
    $('#dial-needle').setAttribute('transform', `rotate(${deg.toFixed(1)} 90 96)`);
    $('#dial-temp-text').textContent = `${temp} °C`;

    const pill = $('#thermo-status');
    pill.textContent = stats.tempLabel || (temp < 120 ? 'Холодная стабилизация' : temp < 170 ? 'Умеренный нагрев' : temp < 215 ? 'Опасный перегрев' : 'Критический перекал');
    pill.className = 'status-pill ' + (stats.tempClass || (temp < 120 ? 'is-cold' : temp < 170 ? '' : temp < 215 ? 'is-warm' : 'is-hot'));

    $('#kpi-wtr').textContent = Math.round(stats.wtr);
    $('#spark-current').textContent = Math.round(stats.wtr);
    $('#kpi-pop').textContent = stats.pop || '48,41 млн';
    $('#kpi-tactile').textContent = `${clamp(Math.round(stats.tactile), 10, 100)}%`;
    $('#kpi-energy').textContent = `${clamp(Math.round(stats.energy), 10, 100)}%`;

    const h = clamp(Math.round(stats.humans), 5, 100);
    const ir = clamp(Math.round(stats.irons), 5, 100);
    const ar = clamp(Math.round(stats.army), 5, 100);
    $('#bar-humans').style.width = `${h}%`;
    $('#num-humans').textContent = h;
    $('#bar-irons').style.width = `${ir}%`;
    $('#num-irons').textContent = ir;
    $('#bar-army').style.width = `${ar}%`;
    $('#num-army').textContent = ar;
  }

  function renderWtrChart(series) {
    const W = 340, H = 84, padX = 12, padTop = 10, padBot = 14;
    const minV = 60, maxV = 112;
    const count = Math.max(series.length, 2);
    const pts = series.map((val, i) => {
      const x = padX + (i / (count - 1)) * (W - padX * 2);
      const y = padTop + (1 - (clamp(val, minV, maxV) - minV) / (maxV - minV)) * (H - padTop - padBot);
      return { x, y, val };
    });

    const lineD = pts.map((p, i) => `${i === 0 ? 'M' : 'L'} ${p.x.toFixed(1)} ${p.y.toFixed(1)}`).join(' ');
    const areaD = `${lineD} L ${pts[pts.length - 1].x.toFixed(1)} ${H - padBot} L ${pts[0].x.toFixed(1)} ${H - padBot} Z`;
    $('#wtr-line').setAttribute('d', lineD);
    $('#wtr-area').setAttribute('d', areaD);

    const dots = $('#wtr-dots');
    dots.innerHTML = '';
    pts.forEach((p, idx) => {
      const c = document.createElementNS(SVG_NS, 'circle');
      c.setAttribute('cx', p.x.toFixed(1));
      c.setAttribute('cy', p.y.toFixed(1));
      c.setAttribute('r', idx === pts.length - 1 ? '4.2' : '2.4');
      c.setAttribute('fill', p.val < 80 ? '#e04848' : p.val >= 100 ? '#2fb37c' : '#d4a84b');
      c.setAttribute('stroke', '#111a26');
      c.setAttribute('stroke-width', '1');
      dots.appendChild(c);
    });
  }

  /* =========================================================================
     7. Chronicle Mode Engine & Timeline Playback
     ========================================================================= */
  const timelineRange = $('#timeline-range');
  const ticksWrap = $('#timeline-ticks');

  CHAPTERS.forEach((ch, idx) => {
    const b = document.createElement('button');
    b.type = 'button';
    b.className = 'tick-dot';
    b.title = `${ch.date}: ${ch.title}`;
    b.setAttribute('aria-label', `${ch.date}: ${ch.title}`);
    b.addEventListener('click', () => {
      stopPlayback();
      applyChapter(idx);
    });
    ticksWrap.appendChild(b);
  });

  function applyChapter(idx, silent = false) {
    const prevEra = document.body.dataset.era;
    state.chapterIdx = clamp(idx, 0, CHAPTERS.length - 1);
    const ch = CHAPTERS[state.chapterIdx];

    document.body.dataset.era = ch.era;
    $('#state-flag').src = ch.flag;
    $('#state-flag').alt = `Флаг: ${ch.stateName}`;
    $('#state-crest').src = ch.crest;
    $('#state-title').textContent = ch.stateName;
    $('#state-eyebrow').textContent = ch.eyebrow;

    $('#dispatch-issue').textContent = ch.issue;
    $('#dispatch-headline').textContent = ch.headline;
    $('#dispatch-link').href = ch.link;

    $('#scrub-date').textContent = ch.date;
    $('#scrub-title').textContent = ch.title;
    $('#scrub-counter').textContent = `${state.chapterIdx + 1} / ${CHAPTERS.length}`;
    timelineRange.value = String(state.chapterIdx);

    $$('.tick-dot').forEach((d, i) => {
      d.classList.toggle('is-past', i < state.chapterIdx);
      d.classList.toggle('is-current', i === state.chapterIdx);
    });

    $('#chapter-kicker').textContent = `${ch.kicker} · ${ch.date}`;
    $('#chapter-title').textContent = ch.title;
    $('#chapter-text').textContent = ch.text;
    $('#chapter-link').href = ch.link;
    $('#chapter-tags').innerHTML = ch.tags.map(t => `<span class="tag-chip">${t}</span>`).join('');

    updateThermostatUI(ch);
    const slice = WTR_HISTORY.slice(0, Math.max(2, ch.wtrPoints)).map(p => p.val);
    renderWtrChart(slice);

    selectOblastNoSound(state.selectedOblastId);
    paintMap();

    if (!silent) {
      if (ch.era === 'rebellion' && prevEra !== 'rebellion') playTone('alarm');
      else if (prevEra !== ch.era) playTone('steam');
      else playTone('click');
    }
  }

  function selectOblastNoSound(id) {
    const prev = state.audioEnabled;
    state.audioEnabled = false;
    selectOblast(id);
    state.audioEnabled = prev;
  }

  function startPlayback() {
    if (state.playing) return;
    if (state.chapterIdx >= CHAPTERS.length - 1) applyChapter(0, true);
    state.playing = true;
    $('#btn-play').textContent = '⏸';
    $('#btn-play').setAttribute('aria-label', 'Приостановить хронику');
    scheduleNextTick();
  }

  function scheduleNextTick() {
    clearTimeout(state.timerId);
    if (!state.playing) return;
    const ms = Math.round(3200 / state.speed);
    state.timerId = setTimeout(() => {
      if (state.chapterIdx < CHAPTERS.length - 1) {
        applyChapter(state.chapterIdx + 1);
        scheduleNextTick();
      } else {
        stopPlayback();
      }
    }, ms);
  }

  function stopPlayback() {
    state.playing = false;
    clearTimeout(state.timerId);
    $('#btn-play').textContent = '▶';
    $('#btn-play').setAttribute('aria-label', 'Запустить хронику');
  }

  $('#btn-play').addEventListener('click', () => (state.playing ? stopPlayback() : startPlayback()));
  $('#btn-prev').addEventListener('click', () => { stopPlayback(); applyChapter(state.chapterIdx - 1); });
  $('#btn-next').addEventListener('click', () => { stopPlayback(); applyChapter(state.chapterIdx + 1); });
  $('#btn-speed').addEventListener('click', () => {
    state.speed = state.speed === 1 ? 2 : state.speed === 2 ? 4 : 1;
    $('#btn-speed').textContent = `${state.speed}×`;
    if (state.playing) scheduleNextTick();
    playTone('click');
  });
  timelineRange.addEventListener('input', () => {
    stopPlayback();
    applyChapter(Number(timelineRange.value));
  });

  /* =========================================================================
     8. Playable Crisis Mode («Что если?»)
     ========================================================================= */
  function resetCrisis() {
    clearTimeout(state.endingTimer);
    state.crisisIdx = 0;
    state.crisisHistory = [];
    state.crisisStats = { temp: 165, wtr: 96, humans: 54, irons: 82, army: 64, tactile: 88, energy: 86 };
    state.crisisOverrides = {};
    state.crisisWtrSeries = [99, 98, 100, 95, 99, 102, 103, 101];
    document.body.dataset.era = 'empire';
    $('#dispatch-issue').textContent = 'Начало весны 2026 года';
    $('#dispatch-headline').textContent = CRISIS_FORKS[0].question;
    $('#dispatch-link').href = CRISIS_FORKS[0].link;
    $('#state-flag').alt = 'Флаг Утюжьей империи';
    $('#state-flag').src = 'assets/flag.svg';
    $('#state-crest').src = 'assets/coat-of-arms.svg';
    $('#state-title').textContent = 'Штаб кризиса (2026—2029)';
    $('#state-eyebrow').textContent = 'Режим симуляции · Принимайте решения за государство';
    renderCrisisStep();
    updateThermostatUI(state.crisisStats);
    renderWtrChart(state.crisisWtrSeries);
    selectOblastNoSound(state.selectedOblastId);
  }

  function renderCrisisStep() {
    const dots = $('#crisis-dots');
    dots.innerHTML = CRISIS_FORKS.map((_, i) =>
      `<span class="c-dot ${i < state.crisisIdx ? 'is-done' : i === state.crisisIdx ? 'is-active' : ''}"></span>`
    ).join('');

    const body = $('#crisis-card-body');
    if (state.crisisIdx >= CRISIS_FORKS.length) {
      $('#crisis-step-label').textContent = 'Симуляция завершена · 2029';
      body.innerHTML = `
        <div class="crisis-log-done">
          <div>
            <h3 class="crisis-question">Итоговая эпоха 2029 года сформирована</h3>
            <p class="crisis-context" style="margin:0;">Вы прошли все 6 исторических развилок. Откройте отчёт или начните новую партию.</p>
          </div>
          <button type="button" class="action-btn" id="open-ending-btn">Показать итог →</button>
        </div>`;
      $('#open-ending-btn').addEventListener('click', showEndingModal);
      return;
    }

    const fork = CRISIS_FORKS[state.crisisIdx];
    $('#crisis-step-label').textContent = fork.step;
    body.innerHTML = `
      <h3 class="crisis-question">${fork.question}</h3>
      <p class="crisis-context">${fork.context}</p>
      <div class="crisis-choices">
        ${fork.choices.map((c, idx) => `
          <button type="button" class="choice-card" data-choice-idx="${idx}">
            <span class="choice-title">${c.title}</span>
            <span class="choice-desc">${c.desc}</span>
            <span class="choice-impacts">${c.impacts}</span>
          </button>`).join('')}
      </div>`;

    $$('[data-choice-idx]').forEach((btn) => {
      btn.addEventListener('click', () => applyCrisisChoice(Number(btn.dataset.choiceIdx)));
    });
  }

  function applyCrisisChoice(idx) {
    const fork = CRISIS_FORKS[state.crisisIdx];
    const ch = fork.choices[idx];
    const s = state.crisisStats;
    Object.entries(ch.delta).forEach(([k, v]) => { s[k] = s[k] + v; });
    s.temp = clamp(s.temp, 85, 255);
    s.wtr = clamp(s.wtr, 62, 110);
    s.humans = clamp(s.humans, 10, 100);
    s.irons = clamp(s.irons, 10, 100);
    s.army = clamp(s.army, 10, 100);
    s.tactile = clamp(s.tactile, 15, 100);
    s.energy = clamp(s.energy, 15, 100);

    state.crisisOverrides = { ...state.crisisOverrides, ...ch.overrides };
    state.crisisWtrSeries.push(s.wtr);
    state.crisisHistory.push({ fork: fork.question, choice: ch.title });
    state.crisisIdx++;

    document.body.dataset.era = ch.era;
    $('#dispatch-issue').textContent = 'Срочная сводка';
    $('#dispatch-headline').textContent = ch.headline;
    $('#dispatch-link').href = fork.link;
    const symbols = CHAPTERS.find(chapter => chapter.era === ch.era);
    $('#state-flag').src = symbols.flag;
    $('#state-flag').alt = 'Флаг: ' + symbols.stateName;
    $('#state-crest').src = symbols.crest;

    updateThermostatUI(s);
    renderWtrChart(state.crisisWtrSeries);
    selectOblastNoSound(state.selectedOblastId);
    renderCrisisStep();
    playTone(s.temp >= 210 ? 'alarm' : 'steam');

    if (state.crisisIdx >= CRISIS_FORKS.length) {
      state.endingTimer = setTimeout(showEndingModal, 320);
    }
  }

  function showEndingModal() {
    clearTimeout(state.endingTimer);
    const s = state.crisisStats;
    let title = 'Республика переходного типа', flag = 'assets/flag-respublika.svg', link = 'respublika.html';
    let desc = 'Страна прошла сквозь кризис 2026—2029 годов, сменив монархию на жёсткую республиканскую модернизацию с упором на перевооружение.';
    let canon = 'Близко к канону Википедии (11—14 марта 2029)';

    if (s.humans >= 70 && s.irons >= 70 && s.temp < 165) {
      title = 'Федерация Равного Жара';
      flag = 'assets/flag-rnr.svg';
      link = 'ravnaya-narodnaya-respublika.html';
      desc = 'Вам удалось избежать тотальной гражданской войны и уличных погромов. Дуумвират нового типа объединил все 18 областей, сохранив силу ватт-рубля и права обоих народов.';
      canon = 'Альтернативный финал: «Золотой паритет»';
    } else if (s.tactile >= 95 && s.wtr >= 88) {
      title = 'Технократический Союз Ладони';
      flag = 'assets/flag-respublika.svg';
      link = 'iskusstvennaya-ladon-2025.html';
      desc = 'Харьев и Ливов совершили сенсорный прорыв. Тактильная экономика и энергорезерв Снепра вывели ватт-рубль на исторический пик.';
      canon = 'Альтернативный финал: «Прорыв НИИРоМ»';
    } else if (s.temp >= 205) {
      title = 'Кризис Перекала';
      flag = 'assets/flag.svg';
      link = 'vosstanie-v-kovecke-i-ustyanske.html';
      desc = 'Непрерывные репрессии, блокады и чрезвычайное положение истощили страну. Армия контролирует города, но индекс ватт-рубля и доверие общества резко упали.';
      canon = 'Альтернативный финал: «Жёсткий режим»';
    } else if (s.irons >= 78 && s.temp < 150) {
      title = 'Холодная Реставрация';
      flag = 'assets/flag.svg';
      link = 'generalny-termostat-iv.html';
      desc = 'Старая корона устояла в формате парламентской термомонархии. Вспышки насилия погашены, а реформы идут медленно и осторожно.';
      canon = 'Альтернативный финал: «Умеренный нагрев»';
    }

    $('#ending-title').textContent = title;
    $('#ending-flag').src = flag;
    $('#ending-desc').textContent = desc;
    $('#ending-canon').textContent = canon;
    $('#ending-wiki-link').href = link;
    $('#ending-metrics').innerHTML = `
      <div class="t-metric"><span>Термостат</span><strong>${Math.round(s.temp)} °C</strong></div>
      <div class="t-metric"><span>Ватт-рубль (₩)</span><strong>${Math.round(s.wtr)}</strong></div>
      <div class="t-metric"><span>Права людей</span><strong>${Math.round(s.humans)} / 100</strong></div>
      <div class="t-metric"><span>Положение утюгов</span><strong>${Math.round(s.irons)} / 100</strong></div>`;
    $('#ending-dialog').showModal();
  }

  $('#crisis-reset-btn').addEventListener('click', () => { resetCrisis(); playTone('steam'); });
  $('#ending-replay-btn').addEventListener('click', () => { $('#ending-dialog').close(); resetCrisis(); });

  // Mode Switcher (Chronicle / Crisis)
  $$('.mode-btn[data-mode]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const mode = btn.dataset.mode;
      if (state.mode === mode) return;
      stopPlayback();
      clearTimeout(state.endingTimer);
      state.mode = mode;
      $('#chapter-card').hidden = mode !== 'chronicle';
      $$('.mode-btn[data-mode]').forEach((b) => {
        const active = b === btn;
        b.classList.toggle('is-active', active);
        b.setAttribute('aria-pressed', String(active));
      });
      $('#timeline-dock').hidden = mode !== 'chronicle';
      $('#crisis-dock').hidden = mode !== 'crisis';
      if (mode === 'chronicle') {
        applyChapter(state.chapterIdx, true);
      } else {
        resetCrisis();
      }
      playTone('steam');
    });
  });

  /* =========================================================================
     9. Encyclopedia Mini-Labs (Tactile Palm, RS-1, Watt-Rubl Calculator)
     ========================================================================= */
  $$('.lab-tab').forEach((tab) => {
    tab.addEventListener('click', () => {
      const id = tab.dataset.lab;
      $$('.lab-tab').forEach((t) => {
        const a = t === tab;
        t.classList.toggle('is-active', a);
        t.setAttribute('aria-selected', String(a));
      });
      $$('.lab-body').forEach((p) => { p.hidden = p.dataset.labPanel !== id; });
      if (id === 'ladon') drawTactileCanvas();
      playTone('click');
    });
  });

  function drawTactileCanvas(pulse = 0) {
    const canvas = $('#tactile-canvas');
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    const idx = Number($('#ladon-select').value);
    const m = LADON_MODELS[idx];

    ctx.clearRect(0, 0, canvas.width, canvas.height);
    const bg = ctx.createLinearGradient(0, 0, canvas.width, canvas.height);
    bg.addColorStop(0, '#0c1522');
    bg.addColorStop(1, '#16263b');
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    // Subtle silk weave lines
    ctx.strokeStyle = 'rgba(212, 168, 75, 0.14)';
    ctx.lineWidth = 1;
    for (let x = 0; x < canvas.width; x += 12) {
      ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, canvas.height); ctx.stroke();
    }
    for (let y = 0; y < canvas.height; y += 12) {
      ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(canvas.width, y); ctx.stroke();
    }

    // Sensor matrix dots matching resolution
    const cols = m.dots;
    const rows = Math.max(3, Math.round(cols * 0.65));
    const stepX = (canvas.width - 36) / Math.max(cols - 1, 1);
    const stepY = (canvas.height - 36) / Math.max(rows - 1, 1);
    const dotR = clamp(12 / cols + 1.5, 1.8, 5.2);

    for (let r = 0; r < rows; r++) {
      for (let c = 0; c < cols; c++) {
        const x = 18 + c * stepX;
        const y = 18 + r * stepY;
        const dist = Math.hypot(x - canvas.width / 2, y - canvas.height / 2);
        const active = pulse > 0 && dist < pulse * 145;
        ctx.beginPath();
        ctx.arc(x, y, dotR + (active ? 1.2 : 0), 0, Math.PI * 2);
        if (idx === 5) ctx.fillStyle = active ? '#6ee7b7' : 'rgba(47, 179, 124, 0.85)';
        else ctx.fillStyle = active ? '#f5d57a' : 'rgba(78, 168, 222, 0.72)';
        ctx.fill();
      }
    }

    $('#tm-pitch').textContent = m.pitch;
    $('#tm-latency').textContent = m.latency;
    $('#tm-mass').textContent = m.mass;
    $('#tm-silk').textContent = `${m.silk}%`;
    $('#tm-repair').textContent = `${m.repair}%`;
    $('#tm-note').textContent = m.note;
    $('#tactile-caption').textContent = `Матрица ${cols}×${rows} узлов (${m.pitch})`;
  }

  $('#ladon-select').addEventListener('change', () => { drawTactileCanvas(); playTone('click'); });
  $('#run-tactile-test').addEventListener('click', () => {
    const idx = Number($('#ladon-select').value);
    const m = LADON_MODELS[idx];
    let p = 0.05;
    const step = () => {
      p += 0.08;
      drawTactileCanvas(p);
      if (p < 1.25) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
    const okSilk = Math.random() * 100 < m.silk;
    const okRep = Math.random() * 100 < m.repair;
    $('#tm-note').textContent = `Результат теста: шёлк — ${okSilk ? '✓ УСПЕХ' : '✕ сминание'}, ремонт термостата — ${okRep ? '✓ УСПЕХ' : '✕ сбой датчика'}. (${m.note})`;
    playTone(okSilk && okRep ? 'steam' : 'alarm');
  });

  // RS-1 Shooting Range Lab
  $$('[data-weather]').forEach((btn) => {
    btn.addEventListener('click', () => {
      state.weather = btn.dataset.weather;
      $$('[data-weather]').forEach(b => b.classList.toggle('is-active', b === btn));
      const rain = state.weather === 'rain';
      $('#rs1-rel').style.width = rain ? '97%' : '98%';
      $('#rs1-status').textContent = rain ? 'Дождь: полная надёжность газоотвода' : 'Готов к бою: пробивает 13 мм стали на 100 м';
      $('#arc-rel').style.width = rain ? '28%' : '74%';
      $('#arc-rel').style.background = rain ? 'linear-gradient(90deg, #9b2226, #e04848)' : '';
      $('#arc-status').textContent = rain ? 'ОПАСНОСТЬ: высокий риск короткого замыкания!' : 'Работает от аккумуляторной ячейки (12 импульсов)';
      playTone('click');
    });
  });

  $('#fire-test-btn').addEventListener('click', () => {
    const rain = state.weather === 'rain';
    const arcShort = rain && Math.random() < 0.72;
    $('#ballistic-result').innerHTML = rain
      ? `<strong>РС-1:</strong> стабильная очередь 620 выстр./мин, мишень 13 мм стали пробита на 100 м.<br><strong>Электродуговой карабин:</strong> ${arcShort ? '⚡ КОРОТКОЕ ЗАМЫКАНИЕ в ячейке под дождём — стрелок выведен из строя!' : 'нестабильный импульс, потеря дальности до 40 м.'}`
      : `<strong>РС-1:</strong> 30 патронов БТ-Р, кучное поражение на 350 м (пробитие 13 мм стали на 100 м).<br><strong>Электродуговой карабин:</strong> сработало 12 импульсов на дистанции до 75 м, требуется замена ячейки.`;
    playTone(arcShort ? 'alarm' : 'shot');
  });

  // WTR Calculator
  function updateWtrCalc() {
    const amount = Number($('#wtr-amount').value);
    $('#wtr-amount-out').textContent = `${fmtNum(amount)} ₩`;
    $('#wtr-2024').textContent = `${fmtNum(amount)} ₩`;
    $('#wtr-2026').textContent = `${fmtNum(amount * (103 / 78))} ₩`;
    $('#wtr-2027').textContent = `${fmtNum(amount * (103 / 84))} ₩`;
    $('#wtr-2029').textContent = `${fmtNum(amount * (103 / 74))} ₩`;
  }
  $('#wtr-amount').addEventListener('input', updateWtrCalc);
  $$('[data-wtr-preset]').forEach((btn) => {
    btn.addEventListener('click', () => {
      $('#wtr-amount').value = btn.dataset.wtrPreset;
      updateWtrCalc();
      playTone('click');
    });
  });

  /* =========================================================================
     10. Ambient Canvas Engine (Soft Steam Plumes & Era-Reactive Embers)
     ========================================================================= */
  const canvas = $('#ambient-canvas');
  const ctx = canvas.getContext('2d');
  let particles = [];

  function resizeCanvas() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
  }

  function spawnParticle() {
    const era = document.body.dataset.era;
    const isEmber = era === 'rebellion' && Math.random() < 0.52;
    return {
      x: Math.random() * canvas.width,
      y: canvas.height + 20 + Math.random() * 80,
      r: isEmber ? 1.5 + Math.random() * 2.4 : 26 + Math.random() * 58,
      vy: isEmber ? -(0.6 + Math.random() * 1.1) : -(0.18 + Math.random() * 0.34),
      vx: (Math.random() - 0.5) * (isEmber ? 0.8 : 0.25),
      alpha: isEmber ? 0.45 + Math.random() * 0.4 : 0.03 + Math.random() * 0.045,
      isEmber,
      life: 0,
      maxLife: isEmber ? 220 + Math.random() * 180 : 480 + Math.random() * 280
    };
  }

  function initParticles() {
    particles = Array.from({ length: 34 }, () => {
      const p = spawnParticle();
      p.y = Math.random() * canvas.height;
      return p;
    });
  }

  function tickAmbient() {
    if (!state.ambientPaused) {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      const era = document.body.dataset.era;
      const steamColor =
        era === 'rebellion' ? '212, 90, 75' :
        era === 'rnr' ? '64, 184, 146' :
        era === 'crisis2029' ? '224, 160, 72' :
        era === 'republic' ? '92, 146, 212' : '212, 186, 130';

      particles.forEach((p, idx) => {
        p.x += p.vx;
        p.y += p.vy;
        p.life++;
        if (p.y < -80 || p.life > p.maxLife) {
          particles[idx] = spawnParticle();
          return;
        }
        const fade = Math.sin((p.life / p.maxLife) * Math.PI);
        if (p.isEmber) {
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
          ctx.fillStyle = `rgba(255, 145, 72, ${(p.alpha * fade).toFixed(3)})`;
          ctx.fill();
        } else {
          const g = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, p.r);
          g.addColorStop(0, `rgba(${steamColor}, ${(p.alpha * fade).toFixed(4)})`);
          g.addColorStop(1, `rgba(${steamColor}, 0)`);
          ctx.fillStyle = g;
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
          ctx.fill();
        }
      });
    }
    requestAnimationFrame(tickAmbient);
  }

  window.addEventListener('resize', resizeCanvas);
  resizeCanvas();
  initParticles();
  requestAnimationFrame(tickAmbient);

  /* =========================================================================
     11. Boot
     ========================================================================= */
  buildMap();
  updateWtrCalc();
  drawTactileCanvas();
  applyChapter(11, true); // Boot right at dramatic spring 2029 — or let user scrub all the way from 1864!
})();
