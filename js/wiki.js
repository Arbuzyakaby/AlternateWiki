(() => {
  'use strict';

  /* =========================================================================
     1. Appearance Settings (Color Scheme, Text Size, Content Width)
     Follows Modern Web Guidance: <meta name="color-scheme"> + localStorage
     ========================================================================= */
  const metaColorScheme = document.querySelector('meta[name="color-scheme"]');
  const darkMQ = window.matchMedia('(prefers-color-scheme: dark)');

  function safeGet(key) {
    try { return localStorage.getItem(key); } catch { return null; }
  }
  function safeSet(key, val) {
    try { localStorage.setItem(key, val); } catch { /* ignore */ }
  }
  function safeRemove(key) {
    try { localStorage.removeItem(key); } catch { /* ignore */ }
  }

  function applyColorScheme(value) {
    const scheme = (value === 'light' || value === 'dark') ? value : 'light dark';
    if (metaColorScheme) metaColorScheme.setAttribute('content', scheme);

    const radios = document.querySelectorAll('input[name="wiki-color"]');
    radios.forEach((r) => {
      r.checked = (r.value === (value || 'auto'));
    });
  }

  function updateSystemSchemeHint() {
    const hint = document.getElementById('system-scheme-hint');
    if (hint) {
      hint.textContent = darkMQ.matches ? '(сейчас тёмная)' : '(сейчас светлая)';
    }
  }

  function applyTextSize(size) {
    const valid = ['small', 'standard', 'large'].includes(size) ? size : 'standard';
    if (valid === 'standard') {
      delete document.documentElement.dataset.fontSize;
    } else {
      document.documentElement.dataset.fontSize = valid;
    }
    document.querySelectorAll('input[name="wiki-font-size"]').forEach((r) => {
      r.checked = (r.value === valid);
    });
  }

  function applyWidth(width) {
    const valid = width === 'wide' ? 'wide' : 'standard';
    if (valid === 'standard') {
      delete document.documentElement.dataset.width;
    } else {
      document.documentElement.dataset.width = 'wide';
    }
    document.querySelectorAll('input[name="wiki-width"]').forEach((r) => {
      r.checked = (r.value === valid);
    });
  }

  // Initial sync
  applyColorScheme(safeGet('color-scheme'));
  applyTextSize(safeGet('wiki-font-size') || 'standard');
  applyWidth(safeGet('wiki-width') || 'standard');
  updateSystemSchemeHint();
  darkMQ.addEventListener('change', updateSystemSchemeHint);

  document.querySelectorAll('input[name="wiki-color"]').forEach((radio) => {
    radio.addEventListener('change', (e) => {
      const val = e.target.value;
      if (val === 'auto') {
        safeRemove('color-scheme');
        applyColorScheme(null);
      } else {
        safeSet('color-scheme', val);
        applyColorScheme(val);
      }
    });
  });

  document.querySelectorAll('input[name="wiki-font-size"]').forEach((radio) => {
    radio.addEventListener('change', (e) => {
      safeSet('wiki-font-size', e.target.value);
      applyTextSize(e.target.value);
    });
  });

  document.querySelectorAll('input[name="wiki-width"]').forEach((radio) => {
    radio.addEventListener('change', (e) => {
      safeSet('wiki-width', e.target.value);
      applyWidth(e.target.value);
    });
  });

  // Sync across tabs
  window.addEventListener('storage', (e) => {
    if (e.key === 'color-scheme') applyColorScheme(e.newValue);
    if (e.key === 'wiki-font-size') applyTextSize(e.newValue || 'standard');
    if (e.key === 'wiki-width') applyWidth(e.newValue || 'standard');
  });

  /* =========================================================================
     2. Live Wikipedia Search Autocomplete
     ========================================================================= */
  const SEARCH_INDEX = [
    {
      title: 'Александровский, Денис Сергеевич',
      aliases: ['Денис Александровский', 'Денис Сергеевич Александровский', 'ДСА', 'Александровский, Денис Сергеевич (ДСА)'],
      desc: '1-й Президент Республики (с 14 марта 2029), экс-глава ГУВД Миева (2018—2029), Снепрская ГЭС, Тагаданский разгром; впервые 6 реальных фотографий и обсуждение',
      url: 'denis-aleksandrovskiy.html',
      keywords: 'нулевой срок 2034 2039 выборы восстания модернизация денис сергеевич александровский дса президент республики гувд миев милиция уи снепрская гэс тагаданский разгром присяга декрет 1 реформы шашлык уаз реальные фотографии фото архив группа крови a ii rh-'
    },
    {
      title: 'Обсуждение: Александровский, Денис Сергеевич',
      desc: 'Страница обсуждения статьи о ДСА: спор о первых реальных фото, фото с шашлыком, 160×160, группе крови, погонах, ВП:НТЗ и «инциденте с кирпичом»',
      url: 'denis-aleksandrovskiy.html#talk',
      keywords: 'обсуждение дса александровский спор шашлык фото фотографии 160x160 погоны кирпич нтз совр'
    },
    {
      title: 'Республика',
      desc: 'Действующее государство (с 11 марта 2029; без прилагательных; 616 000 км², 18 областей, Миев, Президент Д. Александровский, Конституция 43 ст., реформы 2029 г.)',
      url: 'respublika.html',
      keywords: 'республика без прилагательных государство 2029 11 марта миев денис александровский конституция 43 статьи 616000 18 областей флаг герб реформы одна декларация умная розетка вторая профессия'
    },
    {
      title: 'Тагаданский разгром (2029)',
      desc: 'Атака кавалеристов-аристократов-утюгов из-за границы на Тагаданскую область и феерический разгром силами новой человеческой армии под командованием Д. Александровского',
      url: 'tagadanskiy-proryv-2029.html',
      keywords: 'тагадан тагаданский разгром тагаданская область кавалеристы аристократы утюги вторжение денис александровский гладкий капкан утюжий котел новые танки рс-1 победа 2029'
    },
    {
      title: 'Внешняя политика Республики',
      desc: 'Международный курс с 11 марта 2029 г.: Федерация Холодильников, Республика Ткачей, Союз Чайников, Степной Конкордат, Лига Тостеров и зарубежные баронства',
      url: 'vneshnyaya-politika-respubliki.html',
      keywords: 'внешняя политика мид дипломатия федерация холодильников республика ткачей союз чайников лига тостеров степной конкордат зарубежные баронства елена подольская признание'
    },
    {
      title: 'Харьев',
      desc: 'Второй город Республики и центр Харьевской области (1,84 млн): танковый завод, дизельные ОБТ, НИИРоМ («Искусственная ладонь — 2025»), Военная академия',
      url: 'kharyev.html',
      keywords: 'харьев харьевская область город кузница танков нииром искусственная ладонь хтз военная академия термодинамики заводская хартия'
    },
    {
      title: 'Снепр (город)',
      aliases: ['Снепр'],
      desc: 'Центр Снепровской области (1,39 млн; не путать с рекой Снепр!): «Снепрэнерго», каскад ГАЭС, «Умная розетка», база Речной флотилии и конверсия бронемашин',
      url: 'snepr-gorod.html',
      keywords: 'снепр город г. снепр снепровская область снепрэнерго гаэс речная флотилия бронепоезда умная розетка не река'
    },
    {
      title: 'Устянск',
      desc: 'Центр Устянской области (1,18 млн): угольный пояс, кризис 2026 года (УНР), предложение о «филиале РНР» 18 ноября, отмена режимного статуса в 2029 году',
      url: 'ustyansk.html',
      keywords: 'устянск устянская область уголь тэц унр горенуполь цеха утилизации 2026 2029 филиал рнр режимный пояс'
    },
    {
      title: 'Республика Ткачей',
      desc: 'Богатейшая страна мира, основанная разумными ткацкими станками. Навой, двенадцать земель, банки и промышленность',
      url: 'respublika-tkachey.html',
      keywords: 'ткачи ткачей навой ткацкие станки марка богатейшая страна крома шёлк'
    },
    {
      title: 'Ливов',
      desc: 'Центр Ливовской области (1,12 млн): университет, «Лига живых рук», газета «Голос Ливова», либеральный пояс и переделка техники в 2029 году',
      url: 'livov.html',
      keywords: 'ливов ливовская область университет голос ливова лига живых рук либеральный пояс запад республика ткачей'
    },
    {
      title: 'Арвасск',
      desc: 'Старинный город в Миевской области (84 тыс., пик 310 тыс. в 1914 г.): некогда великий центр, который в 1910—1926 гг. хотели сделать столицей империи',
      url: 'arvassk.html',
      keywords: 'арвасск миевская область несостоявшаяся столица дворец жара старый кремль имперское кольцо каменный черновик децентрализация архивы'
    },
    {
      title: 'Искусственная ладонь — 2025',
      desc: 'Госпрограмма НИИРоМ (Харьев) по созданию тактильных манипуляторов (4,8 млрд ₩): отчёт 2026 года и приостановка в феврале 2029 г. из-за нехватки бюджета',
      url: 'iskusstvennaya-ladon-2025.html',
      keywords: 'искусственная ладонь 2025 нии робототехники и манипуляторов харьев сенсорные матрицы отчёт 2026 февраль 2029 приостановлена нехватка бюджета нииром тактильщики'
    },
    {
      title: 'Утюжья империя',
      desc: 'Бывшее государство (1864—11 марта 2029; 616 000 км², 93 % утюги, 7 % люди), столица Миев, 18 областей; сменилось Республикой',
      url: 'utyuzhya-imperiya.html',
      keywords: 'утюжья империя бывшее государство утюги люди страна император термостат 616000 1864 2029 республика'
    },
    {
      title: 'Генеральный Термостат IV',
      desc: 'Последний император Утюжьей империи (май 2008 — 3 марта 2029): «Курс на умеренный нагрев», ИНГ, война 2026 года и закат империи',
      url: 'generalny-termostat-iv.html',
      keywords: 'генеральный термостат iv император монарх биография 2008 2029 умеренный нагрев холодная стабилизация термоуказ 114 миевская лавра'
    },
    {
      title: 'Смерть Генерального Термостата IV',
      desc: 'Гибель последнего императора 3 марта 2029 года: падение в пруд на прогулке и короткое замыкание контактов',
      url: 'smert-generalnogo-termostata-iv.html',
      keywords: 'смерть генерального термостата iv 3 марта 2029 пруд прогулка замкнуло контакты короткое замыкание император похороны'
    },
    {
      title: 'Политический кризис 2029 года',
      desc: 'Занятие дворца депутатами («ботинковый блок»), радикалы-аристократы, спецназ, закон 11 марта о Республике, священник и кирпич, Денис Александровский',
      url: 'politicheskiy-krizis-2029-goda.html',
      keywords: 'политический кризис 2029 ботинковый блок верховный совет дворец радикалы аристократы спецназ 11 марта республика без прилагательных священник кирпич денис александровский президент негласные элиты'
    },
    {
      title: 'Новые законы Дениса Александровского',
      desc: 'Первые законы Республики (2029): запрет утюгам служить в армии и покупать/продавать землю, временный запрет партий в ВС, переделка техники, танки, самолёты, автомат РС-1 и уличные убийства утюгов в Миеве',
      url: 'zakony-denisa-aleksandrovskogo.html',
      keywords: 'новые законы денис александровский 2029 запрет утюгам армия земля покупка продажа временный запрет партии верховный совет переделка техники танки самолеты автомат рс-1 убийства утюгов миев милиция погромы'
    },
    {
      title: 'Конституционный референдум в Республике (2032)',
      desc: 'Голосование 17 октября 2032 года о поправках к пяти статьям Конституции и добавлении статей 44—59.',
      url: 'referendum-2032.html',
      keywords: 'референдум 2032 поправки голосование конституция 59 статей'
    },
    {
      title: 'Конституция Республики (2029)',
      desc: 'Конституция Республики в редакции 2032 года. Девять глав, 59 статей и первоначальные формулировки 2029 года',
      url: 'konstituciya-respubliki.html',
      keywords: 'конституция республики 2029 2032 59 статей 9 глав основной закон устав денис александровский верховный совет армия земля партии рс-1 права граждан википедия достояние культуры омбудсмен'
    },
    {
      title: 'Ватт-рубль (₩)',
      desc: 'Национальная валюта Республики и бывшей империи (WTR, 100 ампер-копеек): энергорезерв, монеты, банкноты 2018 и 2029 гг., курс',
      url: 'vatt-rubl.html',
      keywords: 'ватт-рубль ватт рубль валюта деньги ₩ wtr ампер-копейка республиканский банк энергобанк кватт-карта банкноты монеты курс инфляция 2029'
    },
    {
      title: 'Автомат РС-1',
      desc: 'Первый массовый пехотный автомат Республики (7,62×42 мм БТ-Р, 30 патронов, 13 мм стали на 100 м): схема, ТТХ, модификации, испытания',
      url: 'avtomat-rs-1.html',
      keywords: 'автомат рс-1 рс1 стрелковое оружие 7.62 бт-р мараганда республиканский стрелковый рс-1п рс-1к'
    },
    {
      title: 'Автомат РС-1 и перевооружение Республики',
      desc: 'Кампания по переделке военной техники под людей, серийные танки, самолёты и штатный автомат РС-1',
      url: 'zakony-denisa-aleksandrovskogo.html#voennaya-reforma',
      keywords: 'автомат рс-1 рс1 танки самолеты переделка военной техники люди армия впк 2029'
    },
    {
      title: 'Уличные убийства утюгов в Миеве (2029)',
      desc: 'Массовые нападения людей на утюгов в столице после мартовских законов и неудачные попытки милиции остановить погромы',
      url: 'zakony-denisa-aleksandrovskogo.html#pogromy-v-mieve',
      keywords: 'уличные убийства утюгов миев погромы милиция не получалось насилие 2029'
    },
    {
      title: 'Восстание в Ковецке и Устянске',
      desc: 'Кризис 2026 года: «цеха утилизации», подавление КНР и УНР, Горенуполь, РНР, Второй штурм Миева и парад',
      url: 'vosstanie-v-kovecke-i-ustyanske.html',
      keywords: 'восстание ковецк устянск цеха утилизации народные республики губернаторы поход мятеж переворот унр ополчение подавление'
    },
    {
      title: 'Равная Народная Республика',
      desc: 'Бывшее государство в черте Миева (лето — 26 декабря 2026), Декларация равенства, дуумвират, жизнь в блокаде',
      url: 'ravnaya-narodnaya-respublika.html',
      keywords: 'равная народная республика рнр миев бывшее государство декларация равенства дуумвират нагревин ладонев блокада электричество культура'
    },
    {
      title: 'Второй штурм Миева',
      desc: 'Решающее сражение (3—26 декабря 2026): бомбардировка с 20 ноября, высылка дуумвирата, Снепрская ГЭС, белый фосфор, цитадель СИЗО—ГУВД',
      url: 'vtoroy-shturm-mieva.html',
      keywords: 'второй штурм миева 3 декабря 26 декабря бомбардировка 20 ноября 18 ноября устянск филиал денис александровский снепрская гэс белый фосфор сизо гувд минкульт парад тоннели геноцид'
    },
    {
      title: 'Денис Александровский и сдача Снепрской ГЭС',
      desc: 'Глава милиции Миева: протест против казни депутатов, эвакуация севера города и возвращение в должность',
      url: 'vtoroy-shturm-mieva.html#sneprskaya-ges',
      keywords: 'денис александровский милиция миев снепрская гэс эвакуация север города отстранение возвращение'
    },
    {
      title: 'Ополчения либеральных областей и бои с армией',
      desc: 'Раздел статьи о восстании — запрет Императора и столкновения с Императорской армией',
      url: 'vosstanie-v-kovecke-i-ustyanske.html#opolcheniya-liberalnyh',
      keywords: 'ополчения либеральные области запрет император бои императорская армия самооборона'
    },
    {
      title: 'Госпереворот в УНР и наступление на Императора',
      desc: 'Раздел статьи о восстании — смена власти в Устянской НР и резкое наступление',
      url: 'vosstanie-v-kovecke-i-ustyanske.html#perevorot-unr',
      keywords: 'госпереворот переворот унр устянская новая власть наступление император'
    },
    {
      title: 'Инцидент в Горенуполе',
      desc: 'Отдельная развёрнутая статья о сбросе кислородной бомбы на Горенуполь, жертвах и четырёх версиях трибунала',
      url: 'incident-v-gorenupole.html',
      keywords: 'горенуполь кислородная бомба инцидент промцентр устянская суд трибунал окалиновая пустошь'
    },
    {
      title: 'Расстрел депутатов Верховного совета и блокада Миева',
      desc: 'Закон РНР о преступности 268 из 360 депутатов, расстрел 214 депутатов, блокада Миева и провал штурма «Утюжного сектора»',
      url: 'ravnaya-narodnaya-respublika.html#zakon-o-deputatah',
      keywords: 'расстрел депутаты верховный совет 214 268 блокада миева штурм утюжный сектор предатели либеральные области'
    },
    {
      title: 'Роспуск ополчений и взятие УНР',
      desc: 'Роспуск ополчений либеральными областями и окончательное взятие УНР войсками Императора',
      url: 'vosstanie-v-kovecke-i-ustyanske.html#vzyatie-unr',
      keywords: 'роспуск ополчения либеральные области взятие унр войска императора'
    },
    {
      title: '«Утюжный сектор» и братания в Миеве',
      desc: 'Уличные бои радикалов с милицией и братания миевлян',
      url: 'vosstanie-v-kovecke-i-ustyanske.html#mievskie-sobytiya',
      keywords: 'утюжный сектор радикалы братания миевляне милиция бои миев'
    },
    {
      title: 'Прорыв «Складки» и убийство её лидера',
      desc: 'Объединённые отряды милиции и легальных людей; лидер интеллигентов убивает лидера «Складки»',
      url: 'vosstanie-v-kovecke-i-ustyanske.html#proryv-skladki',
      keywords: 'складка прорыв миев лидер интеллигентов убил объединённые отряды легальные люди'
    },
    {
      title: 'Верховный совет и Закон о запрете уничтожения людей',
      desc: 'Высший представительный орган империи и исторический закон 2026 года',
      url: 'utyuzhya-imperiya.html#verhovny-sovet',
      keywords: 'верховный совет закон запрет бессмысленного уничтожения людей парламент'
    },
    {
      title: 'Религия и культура Утюжьей империи',
      desc: 'Вера в Протоутюга, Культ Гладкой Поверхности, «тактильная культура» людей, спорт и праздники',
      url: 'religiya-i-kultura-utyuzhey-imperii.html',
      keywords: 'протоутюг вера религия культура культ гладкой поверхности синод книга первого жара праздники спорт'
    },
    {
      title: 'Протоутюг',
      desc: 'Первозданный Небесный Нагреватель: этимология, триада (Пар, Мера, Гладь), термостат души, иконография и расколы',
      url: 'protoutyug.html',
      keywords: 'протоутюг первозданный небесный нагреватель книга первого жара тихопаръ термостат души ересь перекала иконография миевский собор небесный уголь'
    },
    {
      title: 'Скоростная глажка с препятствиями',
      desc: 'Национальный вид спорта Утюжьей империи: 400-метровая трасса, Кубок Республики (ранее Кубок Генерального Термостата), «малый перекал» и судейство людей',
      url: 'skorostnaya-glazhka.html',
      keywords: 'скоростная глажка с препятствиями спорт кубок генерального термостата 14 октября малый перекал тефлоновый спринт пуговичный слалом эстафета ткань и ладонь'
    },
    {
      title: 'Паро-славянский язык',
      desc: 'Богослужебный и торжественный язык Утюжьей империи: история, архаичная орфография (ъ, ѣ, і), словарь и памятники',
      url: 'paro-slavyanskiy-yazyk.html',
      keywords: 'паро-славянский язык извод книга первого жара славянопаров тихопаръ равножаръ перекалъ ладонь-градъ паръ и гладъ орфография ять'
    },
    {
      title: 'Вооружённые силы Утюжьей империи',
      aliases: ['Императорская армия', 'Вооружённые силы (Армия империи и Республики)'],
      desc: 'Императорская армия (410 тыс., 1864—2029) и реформа весны 2029 года: демобилизация утюгов, «нормальные» танки, самолёты и автомат РС-1',
      url: 'vooruzhennye-sily-utyuzhey-imperii.html',
      keywords: 'вооруженные силы вс армия императорская республика бронедивизии артиллерия кабельные полки флот вос конденсатные кризисы реформа 2029 рс-1 танки'
    },
    {
      title: 'Императорская милиция Утюжьей империи',
      aliases: ['Милиция', 'Милиция (Императорская и Республики)'],
      desc: 'Гражданская полиция МВД (230 тыс.), история 1929—2029, звания, громкие дела, раскол 2026 г. и кризис с уличными убийствами утюгов 2029 г.',
      url: 'miliciya-utyuzhey-imperii.html',
      keywords: 'милиция полиция мвд правопорядок криминалисты раскол миевская милиция погромы 2029 александровский струнова'
    },
    {
      title: 'Миевская правда',
      desc: 'Ведущая ежедневная газета Миева и самый цитируемый источник 2026—2029 гг.: блокадные выпуски на обёрточной бумаге, номера № 89, 94, 99, 112, 28, 31',
      url: 'mievskaya-pravda.html',
      keywords: 'миевская правда газета пресса источник обёрточная бумага 2026 2029 89 94 99 112 28 31 тройная смена караула снепрская гэс'
    },
    {
      title: 'Викитека: Архив первоисточников',
      aliases: ['Викитека'],
      desc: '10 документов: Присяга президента Д. Александровского (2029), Закон о запрете уничтожения людей, Декларация РНР, Отчёт милиции 2026 и др.',
      url: 'vikiteka.html',
      keywords: 'викитека документы первоисточники архив присяга александровский президент республика указ закон декларация отчет милиции рескрипт книга первого жара тактильный пакт 18 ноября'
    },
    {
      title: 'Интерактивная симуляция',
      aliases: ['Симуляция', 'Атлас'],
      desc: 'Интерактивная карта областей и историческая симуляция Утюжьей империи и Республики',
      url: 'simulation.html',
      keywords: 'симуляция атлас карта хронология кризис'
    },
    {
      title: 'Заглавная страница',
      desc: 'Главная страница Альтернативной Википедии',
      url: 'index.html',
      keywords: 'главная заглавная страница википедия портал'
    },
    {
      title: 'Миевская область',
      desc: 'Столичная область Республики (44 200 км², 6,8 млн жителей, 9,8 % людей): Миев, Снепрская ГЭС, Североплотинск, Тефлоногорск, Ладонье, Парозаводск',
      url: 'mievskaya-oblast.html',
      keywords: 'миевская область регион 44200 6800000 миев снепрская гэс североплотинск тефлоногорск ладонье парозаводск либеральный пояс пригороды'
    },
    {
      title: 'Миев',
      desc: 'Столица Республики на Снепре, Подол, лавра, блокада 2026 года и Большая Гладильная площадь',
      url: 'miev.html',
      keywords: 'миев столица дворец большая гладильная площадь'
    },
    {
      title: 'Административное деление (18 областей)',
      desc: 'Полный список 18 областей: Миевская, Ливовская, Устянская, Ковецкая и др.',
      url: 'utyuzhya-imperiya.html#administrativnoe-delenie',
      keywords: '18 областей миевская ливовская оресская бинская талынская ривская харьевская снепровская назанская тамарская томельская боронежская устянская ковецкая семеровская велябинская марагандинская тагаданская таблица'
    },
    {
      title: 'Устянская и Ковецкая области',
      desc: 'Области с наиболее жёстким режимом в отношении человеческого меньшинства',
      url: 'utyuzhya-imperiya.html#rezhimnye-oblasti',
      keywords: 'устянская область ковецкая область семеровская велябинская марагандинская тагаданская сегрегация репрессии ужасно'
    },
    {
      title: 'Складка (организация)',
      desc: 'Бывшая террористическая организация (2016—2028): Игорь Заломов, акции «Великого сминания», прорыв в Миев (2026) и фактический распад к 2028 году',
      url: 'skladka.html',
      keywords: 'складка террористическая организация подполье борьба права людей залом игорь заломов шов михаил ткачёв 2016 2028'
    },
    {
      title: 'Снепр (река)',
      aliases: ['Снепр'],
      desc: 'Главная река бывшей Утюжьей империи и Республики (не путать с городом Снепр!): Снепрская ГЭС, каскад ГАЭС, Речная флотилия',
      url: 'snepr-reka.html',
      keywords: 'снепр река не город водная артерия снепрская гэс гаэс речная флотилия южный залив северный канал регаты ватт-рубль'
    },
    {
      title: 'Чувствительность рук и тактильная экономика',
      desc: 'Почему 7 % людей незаменимы в Утюжьей империи',
      url: 'utyuzhya-imperiya.html#chuvstvitelnost-ruk',
      keywords: 'чувствительность рук ладони моторика ткани ремонт тактильная'
    },
    {
      title: 'Милиция и армия',
      desc: 'Силовые структуры Республики и бывшей Утюжьей империи',
      url: 'utyuzhya-imperiya.html#silovye-struktury',
      keywords: 'милиция армия полиция войска оборона силовики'
    }
  ];

  const searchInput = document.getElementById('wiki-search-input');
  const searchResults = document.getElementById('wiki-search-results');
  const searchForm = document.getElementById('wiki-search-form');

  function normalizeSearch(value) {
    return value.trim().toLowerCase().replace(/ё/g, 'е').replace(/\s+/g, ' ');
  }

  function searchRank(item, query) {
    const names = [item.title, ...(item.aliases || [])].map(normalizeSearch);
    if (names.includes(query)) return 0;
    if (names.some(name => name.includes(query))) return 1;
    if (normalizeSearch(`${item.desc} ${item.keywords}`).includes(query)) return 2;
    return Infinity;
  }

  function findSearchMatches(query) {
    const normalized = normalizeSearch(query);
    if (!normalized) return [];
    return SEARCH_INDEX.map(item => ({ item, rank: searchRank(item, normalized) }))
      .filter(match => Number.isFinite(match.rank))
      .sort((a, b) => a.rank - b.rank)
      .map(match => match.item);
  }

  if (searchInput && searchResults && searchForm) {
    let matches = [];
    let activeIndex = -1;
    searchInput.setAttribute('role', 'combobox');
    searchInput.setAttribute('aria-autocomplete', 'list');
    searchInput.setAttribute('aria-controls', searchResults.id);
    searchInput.setAttribute('aria-expanded', 'false');

    function setActive(index) {
      activeIndex = index;
      searchResults.querySelectorAll('[role="option"]').forEach((option, i) => {
        option.setAttribute('aria-selected', String(i === index));
      });
      if (index >= 0) {
        searchResults.children[index].scrollIntoView({ block: 'nearest' });
        searchInput.setAttribute('aria-activedescendant', `wiki-search-option-${index}`);
      } else {
        searchInput.removeAttribute('aria-activedescendant');
      }
    }

    function closeSearch() {
      searchResults.classList.remove('open');
      searchInput.setAttribute('aria-expanded', 'false');
      setActive(-1);
    }

    function renderSearch() {
      const query = searchInput.value.trim();
      matches = findSearchMatches(query).slice(0, 6);
      closeSearch();
      if (!query) {
        searchResults.innerHTML = '';
        return;
      }
      const options = matches.length ? matches : [{
        url: '#', title: `Поиск страниц, содержащих «${query}»`,
        desc: 'Статья не найдена — нажмите для справки'
      }];
      searchResults.innerHTML = options.map((item, i) => `
        <li id="wiki-search-option-${i}" role="option" aria-selected="false">
          <a href="${item.url}" tabindex="-1" ${matches.length ? '' : 'data-missing-query'}>
            <span class="search-item-title">${escapeHtml(item.title)}</span>
            <span class="search-item-desc">${escapeHtml(item.desc)}</span>
          </a>
        </li>`).join('');
      searchResults.classList.add('open');
      searchInput.setAttribute('aria-expanded', 'true');
    }

    searchInput.addEventListener('input', renderSearch);
    searchInput.addEventListener('focus', renderSearch);
    document.addEventListener('close', (event) => {
      if (event.target.id === 'wiki-redlink-dialog') closeSearch();
    }, true);
    searchInput.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') {
        if (searchResults.classList.contains('open')) {
          e.preventDefault();
          closeSearch();
        }
      } else if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
        if (!searchInput.value.trim()) return;
        e.preventDefault();
        if (!searchResults.classList.contains('open')) renderSearch();
        const count = searchResults.children.length;
        const next = e.key === 'ArrowDown' ? activeIndex + 1 : (activeIndex < 0 ? count - 1 : activeIndex - 1);
        setActive((next + count) % count);
      }
    });
    document.addEventListener('click', (e) => {
      if (!e.target.closest('.vector-search-box')) closeSearch();
    });
    searchForm.addEventListener('focusout', (e) => {
      if (!e.relatedTarget?.closest('.vector-search-box')) closeSearch();
    });
    searchResults.addEventListener('mousedown', (e) => e.preventDefault());
    searchResults.addEventListener('click', (e) => {
      if (e.target.closest('[data-missing-query]')) {
        e.preventDefault();
        closeSearch();
        openRedlinkDialog(searchInput.value.trim());
      }
    });
    searchForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const query = normalizeSearch(searchInput.value);
      if (!query) return;
      if (!searchResults.classList.contains('open')) renderSearch();
      if (!matches.length) {
        closeSearch();
        openRedlinkDialog(searchInput.value.trim());
      } else if (activeIndex >= 0 || !matches[1] || searchRank(matches[1], query) !== 0) {
        window.location.href = matches[Math.max(0, activeIndex)].url;
      } else {
        searchInput.focus();
      }
    });
  }

  const randomLink = document.querySelector('[data-random-article]');
  if (randomLink) {
    const articles = SEARCH_INDEX.filter(item => !item.url.includes('#') &&
      !['index.html', 'vikiteka.html', 'simulation.html'].includes(item.url));
    randomLink.href = articles[Math.floor(Math.random() * articles.length)].url;
  }

  /* =========================================================================
     3. Active Table of Contents Scrollspy
     ========================================================================= */
  const tocLinks = Array.from(document.querySelectorAll('.vector-toc-link[href^="#"]'));
  if (tocLinks.length > 0) {
    const sections = tocLinks
      .map((link) => {
        const id = link.getAttribute('href').slice(1);
        const el = document.getElementById(id);
        return el ? { link, el } : null;
      })
      .filter(Boolean);

    let ticking = false;
    function updateActiveToc() {
      const scrollY = window.scrollY + 110;
      let current = sections[0];
      for (const sec of sections) {
        if (sec.el.getBoundingClientRect().top + window.scrollY <= scrollY) {
          current = sec;
        }
      }
      tocLinks.forEach((l) => l.classList.remove('active'));
      if (current) current.link.classList.add('active');
      ticking = false;
    }

    window.addEventListener('scroll', () => {
      if (!ticking) {
        requestAnimationFrame(updateActiveToc);
        ticking = true;
      }
    }, { passive: true });
    updateActiveToc();
  }

  /* =========================================================================
     4. Sortable Wikipedia Data Tables (.wikitable.sortable)
     ========================================================================= */
  document.querySelectorAll('table.wikitable.sortable').forEach((table) => {
    const headers = table.querySelectorAll('thead th[data-sort]');
    const tbody = table.querySelector('tbody');
    if (!tbody) return;

    headers.forEach((th, colIndex) => {
      th.setAttribute('tabindex', '0');
      th.setAttribute('role', 'columnheader');
      th.setAttribute('aria-sort', 'none');

      function sortByColumn() {
        const sortType = th.getAttribute('data-sort');
        const currentSort = th.getAttribute('aria-sort');
        const dir = currentSort === 'ascending' ? 'descending' : 'ascending';

        headers.forEach((h) => h.setAttribute('aria-sort', 'none'));
        th.setAttribute('aria-sort', dir);

        const rows = Array.from(tbody.querySelectorAll('tr'));
        const mult = dir === 'ascending' ? 1 : -1;

        rows.sort((a, b) => {
          const cellA = a.children[colIndex];
          const cellB = b.children[colIndex];
          const rawA = (cellA?.dataset.sortValue ?? cellA?.textContent ?? '').trim();
          const rawB = (cellB?.dataset.sortValue ?? cellB?.textContent ?? '').trim();

          if (sortType === 'number') {
            const numA = parseFloat(rawA.replace(/\s+/g, '').replace(',', '.')) || 0;
            const numB = parseFloat(rawB.replace(/\s+/g, '').replace(',', '.')) || 0;
            return (numA - numB) * mult;
          }
          return rawA.localeCompare(rawB, 'ru', { sensitivity: 'base' }) * mult;
        });

        rows.forEach((row) => tbody.appendChild(row));
      }

      th.addEventListener('click', sortByColumn);
      th.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          sortByColumn();
        }
      });
    });
  });

  /* =========================================================================
     5. Reference Preview Cards (Hovering/Focusing [1]..[24] footnotes)
     ========================================================================= */
  const refTriggers = document.querySelectorAll('sup.reference a[href^="#cite_note-"]');
  if (refTriggers.length > 0) {
    const previewCard = document.createElement('div');
    previewCard.className = 'ref-preview-card';
    previewCard.setAttribute('role', 'tooltip');
    previewCard.setAttribute('aria-hidden', 'true');
    document.body.appendChild(previewCard);

    let hideTimer = null;

    function showRefPreview(trigger) {
      clearTimeout(hideTimer);
      const targetId = trigger.getAttribute('href').slice(1);
      const refItem = document.getElementById(targetId);
      if (!refItem) return;

      const num = trigger.textContent.replace(/[\[\]]/g, '');
      const text = refItem.querySelector('.reference-text')?.innerHTML || refItem.innerHTML;
      previewCard.innerHTML = `
        <div class="ref-preview-header">
          <span>Примечание [${escapeHtml(num)}]</span>
        </div>
        <div>${text}</div>
      `;

      const rect = trigger.getBoundingClientRect();
      previewCard.style.left = '0px';
      previewCard.style.top = '0px';
      previewCard.classList.add('visible');
      previewCard.setAttribute('aria-hidden', 'false');

      const cardRect = previewCard.getBoundingClientRect();
      let left = rect.left + rect.width / 2 - cardRect.width / 2;
      left = Math.max(12, Math.min(left, window.innerWidth - cardRect.width - 12));

      let top = rect.bottom + 8;
      if (top + cardRect.height > window.innerHeight - 12) {
        top = Math.max(12, rect.top - cardRect.height - 8);
      }

      previewCard.style.left = `${Math.round(left)}px`;
      previewCard.style.top = `${Math.round(top)}px`;
    }

    function scheduleHide() {
      hideTimer = setTimeout(() => {
        previewCard.classList.remove('visible');
        previewCard.setAttribute('aria-hidden', 'true');
      }, 180);
    }

    refTriggers.forEach((a) => {
      a.addEventListener('mouseenter', () => showRefPreview(a));
      a.addEventListener('focus', () => showRefPreview(a));
      a.addEventListener('mouseleave', scheduleHide);
      a.addEventListener('blur', scheduleHide);
    });

    previewCard.addEventListener('mouseenter', () => clearTimeout(hideTimer));
    previewCard.addEventListener('mouseleave', scheduleHide);
  }

  /* =========================================================================
     5b. Wikipedia Page Previews (Hovercards on internal article links)
     ========================================================================= */
  const PAGE_PREVIEWS = {
    'denis-aleksandrovskiy.html': {
      title: 'Александровский, Денис Сергеевич',
      aliases: ['Денис Александровский', 'Денис Сергеевич Александровский', 'ДСА', 'Александровский, Денис Сергеевич (ДСА)'],
      extract: 'Первый Президент Республики (с 14 марта 2029) и бывший начальник ГУВД Миева (2018—2029). Первый человек во главе государства; впервые в Википедии проиллюстрирована 6 подлинными фотографиями.',
      thumb: 'assets/dsa-president-2029.jpg',
      thumbAlt: 'Официальный портрет Президента Республики Д. С. Александровского'
    },
    'respublika.html': {
      title: 'Республика',
      extract: 'Действующее суверенное государство (с 11 марта 2029; без прилагательных; 616 000 км², 18 областей, столица Миев). Президент Д. Александровский, Конституция (59 статей), пакет гражданских и экономических реформ, ВПК и Тагаданская победа 2029 года.',
      thumb: 'assets/flag-respublika.svg',
      thumbAlt: 'Флаг Республики (2029)'
    },
    'kharyev.html': {
      title: 'Харьев',
      extract: 'Второй город Республики и центр Харьевской области (1,84 млн жит.): главная кузница новых дизельных ОБТ, НИИРоМ («Искусственная ладонь — 2025»), Военная академия и спокойная «Заводская хартия» 2029 года.',
      thumb: 'assets/coat-of-arms-kharyev.svg',
      thumbAlt: 'Герб Харьева'
    },
    'snepr-gorod.html': {
      title: 'Снепр (город)',
      aliases: ['Снепр'],
      extract: 'Административный центр Снепровской области (1,39 млн жит.; не путать с рекой Снепр!): штаб «Снепрэнерго», каскад ГАЭС, программа «Умная розетка», база Речной флотилии и конверсия бронетехники.',
      thumb: 'assets/coat-of-arms-snepr.svg',
      thumbAlt: 'Герб города Снепр'
    },
    'ustyansk.html': {
      title: 'Устянск',
      extract: 'Крупный угольно-энергетический центр востока (1,18 млн жит.): бывший режимный пояс (отменён ст. 13 Конституции), столица УНР в 2026 году, предложение о «филиале РНР» 18 ноября и сложная адаптация к Республике в 2029 году.',
      thumb: 'assets/coat-of-arms-ustyansk.svg',
      thumbAlt: 'Герб Устянска'
    },
    'miev.html': {
      title: 'Миев',
      extract: 'Столица Республики и крупнейший город страны. В городской черте на двух берегах Снепра насчитывается около 4,12 млн жителей. С лета по декабрь 2026 года здесь существовала Равная Народная Республика.',
      thumb: 'assets/miev.jpg',
      thumbAlt: 'Снепр и Миевская лавра'
    },
    'respublika-tkachey.html': {
      title: 'Республика Ткачей',
      extract: 'Богатейшее государство мира. Основано общинами разумных ткацких станков. Столица Навой известна каналами, страховыми домами и расчётной палатой.',
      thumb: 'assets/navoy.jpg',
      thumbAlt: 'Канал в Навое'
    },
    'livov.html': {
      title: 'Ливов',
      extract: 'Культурно-правовой центр либерального запада (1,12 млн жит.): Ливовский университет, «Лига живых рук», газета «Голос Ливова», переделка техники под людей и торговый мост к Республике Ткачей.',
      thumb: 'assets/coat-of-arms-livov.svg',
      thumbAlt: 'Герб Ливова'
    },
    'arvassk.html': {
      title: 'Арвасск',
      extract: 'Старинный город в Миевской области (84 тыс. жит., пик 310 тыс. в 1914 г.): некогда великий торговый центр, который в 1910—1926 гг. готовили к роли новой столицы империи. Руины Дворца Жара, архивы и «Децентрализация-2029».',
      thumb: 'assets/arvassk-plan.svg',
      thumbAlt: 'План-схема проекта столицы в Арвасске'
    },
    'tagadanskiy-proryv-2029.html': {
      title: 'Тагаданский разгром (2029)',
      extract: 'Вторжение кавалеристов-аристократов-утюгов из-за границы в Тагаданскую область и их феерический разгром за 96 часов силами новой человеческой армии под командованием Д. С. Александровского (дизельные ОБТ, штурмовики, РС-1).',
      thumb: 'assets/tagadan-battle-2029.svg',
      thumbAlt: 'Схема Тагаданского разгрома 2029 года'
    },
    'vneshnyaya-politika-respubliki.html': {
      title: 'Внешняя политика Республики',
      extract: 'Международный и внешнеэкономический курс с 11 марта 2029 года: Федерация Холодильников, Республика Ткачей, Союз Чайников, Степной Конкордат, Лига Тостеров и кризис вокруг восточных зарубежных баронств.',
      thumb: 'assets/foreign-policy-map-2029.svg',
      thumbAlt: 'Схема внешней политики Республики'
    },
    'iskusstvennaya-ladon-2025.html': {
      title: 'Искусственная ладонь — 2025',
      extract: 'Государственная научно-техническая программа НИИРоМ (Харьев) по созданию тактильных манипуляторов (4,8 млрд ₩). Отчёт 2026 года о провале сенсорных матриц; приостановлена в феврале 2029 года из-за нехватки бюджета.',
      thumb: 'assets/iskusstvennaya-ladon-architecture.svg',
      thumbAlt: 'Схема прототипа Ладонь-М4'
    },
    'vatt-rubl.html': {
      title: 'Ватт-рубль (₩, WTR)',
      extract: 'Официальная денежная единица Республики (ранее Утюжьей империи), введённая в 1929 году. Обеспечена государственным энергетическим резервом Снепра; таблицы монет, банкнот 2018/2029 гг. и динамика курса.',
      thumb: 'assets/vatt-rubl-banknotes.svg',
      thumbAlt: 'Банкноты и монеты ватт-рубля'
    },
    'avtomat-rs-1.html': {
      title: 'Автомат РС-1',
      extract: 'Первый массовый штатный автомат Вооружённых сил Республики (весна 2029): патрон 7,62×42 мм БТ-Р, пробитие 13 мм стали на 100 м, магазин на 30 патронов, модификации РС-1К и РС-1П.',
      thumb: 'assets/avtomat-rs-1.svg',
      thumbAlt: 'Схема автомата РС-1'
    },
    'utyuzhya-imperiya.html': {
      title: 'Утюжья империя (1864—2029)',
      extract: 'Бывшее суверенное континентальное государство площадью 616 000 км² (18 областей, столица Миев). Упразднено законом от 11 марта 2029 года после гибели Генерального Термостата IV; правопреемник — Республика.',
      thumb: 'assets/flag.svg',
      thumbAlt: 'Флаг Утюжьей империи'
    },
    'generalny-termostat-iv.html': {
      title: 'Генеральный Термостат IV',
      extract: 'Последний император бывшей Утюжьей империи (май 2008 — 3 марта 2029). Учредил Национальную гвардию (2011), провёл кампанию 2026 года и погиб от короткого замыкания при падении в пруд.',
      thumb: 'assets/generalny-termostat-iv.svg',
      thumbAlt: 'Портрет Генерального Термостата IV'
    },
    'skladka.html': {
      title: 'Складка (организация)',
      extract: 'Бывшая запрещённая террористическая организация (2016—2028). После прорыва в Миев и гибели Игоря Заломова в 2026 году фактически прекратила существование ещё в 2028 году.',
      thumb: 'assets/skladka-emblem.svg',
      thumbAlt: 'Эмблема организации Складка'
    },
    'snepr-reka.html': {
      title: 'Снепр (река)',
      aliases: ['Снепр'],
      extract: 'Главная река бывшей Утюжьей империи и современной Республики (не путать с городом Снепр!). Протекает от Снепрско-Северного канала и Миева до Южного залива; Снепрская ГЭС и каскад ГАЭС.',
      thumb: 'assets/snepr-river-map.svg',
      thumbAlt: 'Карта бассейна реки Снепр'
    },
    'mievskaya-pravda.html': {
      title: 'Миевская правда',
      extract: 'Ежедневная газета Миева и главный цитируемый периодический источник событий 2026—2029 годов: блокадные тиражи на обёрточной бумаге и ключевые номера от № 89 до № 31 (10 марта 2029).',
      thumb: 'assets/mievskaya-pravda.svg',
      thumbAlt: 'Первая полоса газеты Миевская правда'
    },
    'mievskaya-oblast.html': {
      title: 'Миевская область',
      extract: 'Столичный регион Республики (44 200 км², 6,80 млн жителей, 9,8 % людей): долина Снепра, Снепрская ГЭС, города-спутники, роль в блокаде 2026 года и события весны 2029 года.',
      thumb: 'assets/map-oblasts.svg',
      thumbAlt: 'Карта 18 областей — Миевская область'
    },
    'smert-generalnogo-termostata-iv.html': {
      title: 'Смерть Генерального Термостата IV',
      extract: 'Трагическая гибель последнего императора Утюжьей империи 3 марта 2029 года: во время утренней прогулки в дворцовом парке Миева он упал в пруд, и у него замкнуло контакты.',
      thumb: 'assets/termostat-iv-pond.svg',
      thumbAlt: 'Верхний дворцовый пруд в Миеве'
    },
    'politicheskiy-krizis-2029-goda.html': {
      title: 'Политический кризис 2029 года',
      extract: 'События марта 2029 года: «ботинковый блок» депутатов во дворце, штурм радикалов-аристократов, выбивание их спецназом, закон от 11 марта о прекращении существования Утюжьей империи и учреждении Республики, гибель компромиссного священника от кирпича и избрание Дениса Александровского.',
      thumb: 'assets/crisis-2029-timeline.svg',
      thumbAlt: 'Хронология Политического кризиса 2029 года'
    },
    'zakony-denisa-aleksandrovskogo.html': {
      title: 'Новые законы Дениса Александровского',
      extract: 'Пакет законов первых дней правления (2029): запрет утюгам служить в армии и покупать/продавать землю, временный запрет партий в Верховном совете, переделка техники под людей, выпуск танков, самолётов и автомата РС-1, а также уличные убийства утюгов в Миеве.',
      thumb: 'assets/miev-palace.svg',
      thumbAlt: 'Правительственный квартал Миева'
    },
    'referendum-2032.html': {
      title: 'Конституционный референдум в Республике (2032)',
      extract: 'Голосование 17 октября 2032 года о поправках к пяти статьям Конституции и добавлении статей 44—59. Проект поддержали 64 % при явке 75 %.',
      thumb: 'assets/vikiteka-seal.svg',
      thumbAlt: 'Печать'
    },
    'konstituciya-respubliki.html': {
      title: 'Конституция Республики (2029)',
      extract: 'Основной закон Республики в редакции 2032 года (9 глав, 59 статей). Закрепил республиканский строй, единство 18 областей, переходные ограничения, двухвидового омбудсмена и статус Википедии как достояния культуры Республики (ст. 36).',
      thumb: 'assets/vikiteka-seal.svg',
      thumbAlt: 'Печать Конституции Республики'
    },
    'vosstanie-v-kovecke-i-ustyanske.html': {
      title: 'Восстание в Ковецке и Устянске',
      extract: 'Крупнейший военно-политический кризис 2026 года в Утюжьей империи: «цеха утилизации», подавление КНР и УНР, удар по Горенуполю, РНР в Миеве и завершение войны Вторым штурмом Миева (3—26 декабря).',
      thumb: 'assets/map-rebellion.svg',
      thumbAlt: 'Карта восстания 2026 года'
    },
    'ravnaya-narodnaya-respublika.html': {
      title: 'Равная Народная Республика',
      extract: 'Бывшее самопровозглашённое государство в черте Миева (лето — 26 декабря 2026). Приняло Декларацию всеобщего равенства и дуумвират (В. Нагревин и А. Ладонев), пало в ходе Второго штурма Миева.',
      thumb: 'assets/flag-rnr.svg',
      thumbAlt: 'Флаг Равной Народной Республики'
    },
    'vtoroy-shturm-mieva.html': {
      title: 'Второй штурм Миева',
      extract: 'Решающая операция войск Утюжьей империи (3—26 декабря 2026) после отказа миевлян 18 ноября переехать в Устянск и бомбардировок с 20 ноября. Высылка дуумвирата, сдача Снепрской ГЭС Д. Александровским, падение цитадели СИЗО—ГУВД и военный парад.',
      thumb: 'assets/second-assault-miev.svg',
      thumbAlt: 'Схема Второго штурма Миева'
    },
    'incident-v-gorenupole.html': {
      title: 'Инцидент в Горенуполе',
      extract: 'Сброс экспериментальной кислородной бомбы на крупнейший промышленный центр Устянской области, унёсший не менее 1 180 жизней. Специальный следственный трибунал рассмотрел четыре версии, но не смог установить виновника.',
      thumb: 'assets/gorenupol-incident.svg',
      thumbAlt: 'Схема инцидента в Горенуполе'
    },
    'vooruzhennye-sily-utyuzhey-imperii.html': {
      title: 'Вооружённые силы (Армия)',
      extract: 'Регулярная армия бывшей Утюжьей империи (410 тыс., 1864—2029) и реформа весны 2029 года: демобилизация утюгов, полностью человеческие ВС Республики, дизельные танки, реактивная авиация и автомат РС-1.',
      thumb: 'assets/army-reform-2029.svg',
      thumbAlt: 'Сравнение армий 2026 и 2029 годов'
    },
    'miliciya-utyuzhey-imperii.html': {
      title: 'Милиция (Императорская → Республики)',
      extract: 'Гражданская полиция МВД (~230 000 сотрудников, с 1929 г.). История, службы, звания, раскол 2026 года, переход по ст. 23 Конституции и попытки остановить погромы утюгов в Миеве весной 2029 года.',
      thumb: 'assets/miliciya-emblem.svg',
      thumbAlt: 'Эмблема милиции'
    },
    'religiya-i-kultura-utyuzhey-imperii.html': {
      title: 'Религия и культура Утюжьей империи',
      extract: 'Вера в Протоутюга («Книга Первого Жара», обряды, течения), Культ Гладкой Поверхности, паро-славянский язык и литература, «тактильная культура», паровые органы, дистиллятные салоны и блокадная культура 2026 года.',
      thumb: 'assets/temple-protoutyug.svg',
      thumbAlt: 'Храм-нагревальня Протоутюга'
    },
    'protoutyug.html': {
      title: 'Протоутюг',
      extract: 'Первозданный Небесный Нагреватель и центральная фигура веры утюжьего большинства. Этимология, «Книга Первого Жара», триада атрибутов (Пар, Мера, Гладь), богословие термостата души, иконография и роль в кризисе 2026 года.',
      thumb: 'assets/protoutyug.svg',
      thumbAlt: 'Канонический символ Протоутюга'
    },
    'skorostnaya-glazhka.html': {
      title: 'Скоростная глажка с препятствиями',
      extract: 'Главный национальный вид спорта Утюжьей империи: 400-метровая текстильная трасса, четыре класса, тактильное судейство людей, правило «малого перекала» и Кубок Генерального Термостата (14 октября, центральный стадион Миева).',
      thumb: 'assets/skorostnaya-glazhka.svg',
      thumbAlt: 'Схема трассы скоростной глажки с препятствиями'
    },
    'paro-slavyanskiy-yazyk.html': {
      title: 'Паро-славянский язык',
      extract: 'Архаизированный книжный и богослужебный язык Утюжьей империи (наряду с русским): сложение в XV—XVI вв., орфография с ъ, ѣ и і, памятники от «Книги Первого Жара» до «Грамоты Равножара» и словарь ключевых терминов.',
      thumb: 'assets/paro-slavyanskiy.svg',
      thumbAlt: 'Образец паро-славянской рукописи'
    },
    'vikiteka.html': {
      title: 'Викитека: Архив первоисточников',
      aliases: ['Викитека'],
      extract: 'Свободная библиотека из 10 ключевых документов бывшей Утюжьей империи и Республики: Присяга президента Д. Александровского (2029), Закон о запрете уничтожения людей, Декларация равенства РНР, Отчёт милиции 2026 и др.',
      thumb: 'assets/vikiteka-seal.svg',
      thumbAlt: 'Экслибрис Викитеки'
    }
  };

  const SECTION_HINTS = {
    'miev': 'Раздел: Столица Миев',
    'gosudarstvennoe-ustroystvo': 'Раздел: Государственное устройство и Император',
    'verhovny-sovet': 'Раздел: Верховный совет',
    'rezhimnye-oblasti': 'Раздел: Либеральный пояс и режимные области',
    'chuvstvitelnost-ruk': 'Раздел: Чувствительность рук',
    'skladka': 'Раздел: Террористическая группа «Складка»',
    'protoutyug': 'Раздел: Вера в Протоутюга',
    'duumvirat': 'Раздел: Дуумвират РНР',
    'deklaraciya': 'Раздел: Декларация всеобщего равенства',
    'rasstrel-deputatov': 'Раздел: Расстрел депутатов Верховного совета',
    'blokada-mieva': 'Раздел: Блокада Миева и роспуск ополчений',
    'vzyatie-unr': 'Раздел: Взятие УНР войсками Императора',
    'perevorot-unr': 'Раздел: Госпереворот и наступление УНР',
    'opolcheniya-liberalnyh': 'Раздел: Ополчения либеральных областей',
    'shturm-i-razryv': 'Раздел: Первый штурм «Утюжного сектора» и разрыв с западом',
    'vtoroy-shturm': 'Раздел: Завершение восстания и Второй штурм Миева',
    'sneprskaya-ges': 'Раздел: Денис Александровский и сдача Снепрской ГЭС',
    'citadel-sizo': 'Раздел: Цитадель СИЗО—ГУВД и падение РНР',
    'tonneli-mieva': 'Раздел: Обвинения в геноциде в тоннелях Миева',
    'zhizn-v-blokade': 'Раздел: Жизнь блокадного Миева',
    'kniga-pervogo-zhara': 'Викитека: «Книга Первого Жара»',
    'maly-perekal': 'Раздел: «Малый перекал» и судейство людей',
    'triada': 'Раздел: Триада атрибутов: Пар, Мера и Гладь',
    'bogoslovie': 'Раздел: Богословие термостата души',
    'zakon-o-zaprete': 'Викитека: Закон о запрете уничтожения людей',
    'deklaraciya-rnr': 'Викитека: Декларация всеобщего равенства РНР',
    'otchet-milicii-2026': 'Викитека: Отчёт милиции (декабрь 2026)',
    'prisyaga-aleksandrovskogo': 'Викитека: Присяга президента Д. Александровского (14 марта 2029)',
    'botinkovy-blok': 'Раздел: Занятие дворца депутатами и «ботинковый блок»',
    'zakon-11-marta': 'Раздел: Закон 11 марта и провозглашение Республики',
    'denis-aleksandrovskiy': 'Раздел: Запасной вариант — Денис Александровский',
    'voennaya-reforma': 'Раздел: Переделка техники, танки, самолёты и автомат РС-1',
    'zapret-armii': 'Раздел: Запрет утюгам служить в армии',
    'zapret-zemli': 'Раздел: Запрет утюгам покупать и продавать землю',
    'pogromy-v-mieve': 'Раздел: Уличные убийства утюгов в Миеве и попытки милиции',
    'statya-11': 'Конституция (2029): Статья 11 — запрет службы утюгов в армии',
    'statya-23': 'Конституция (2029): Статья 23 — милиция и спецназ Республики',
    'konversiya-vpk': 'Раздел: Конверсия промышленности и заморозка НИОКР',
    'drugie-reformy-denisa': 'Раздел: Другие реформы Дениса Александровского (2029)',
    'vneshnyaya-politika': 'Раздел: Внешняя политика и признание',
    'holodilniki': 'Раздел: Федерация Холодильников',
    'tkachi': 'Раздел: Республика Ткачей',
    'chayniki': 'Раздел: Союз Чайников',
    'naimenovanie': 'Раздел: Наименование «Республика» и символика',
    'peredelka-i-tanki': 'Раздел: Переделка техники и «нормальные» танки',
    'pogromy-vesna-2029': 'Раздел: Борьба милиции с погромами весны 2029 года',
    'priostanovka-2029': 'Раздел: Приостановка программы в феврале 2029 года',
    'otchet-2026': 'Раздел: Отчёт НИИРоМ 2026 года',
    'obespechenie': 'Раздел: Энергетическое обеспечение ватт-рубля',
    'banknoty': 'Раздел: Банкноты и элементы защиты ватт-рубля',
    'boepripas': 'Раздел: Патрон 7,62×42 мм БТ-Р и пробитие',
    'statya-3': 'Конституция (2029): Статья 3 — территориальная целостность и 18 областей',
    'statya-10': 'Конституция (2029): Статья 10 — запрет утюгам на сделки с землёй',
    'statya-25': 'Конституция (2029): Статья 25 — областное управление и самоуправление',
    'statya-28': 'Конституция (2029): Статья 28 — наука и архив замороженных программ',
    'statya-36': 'Конституция (2029): Статья 36 — Википедия как достояние культуры Республики',
    'statya-42': 'Конституция (2029): Статья 42 — двухвидовой омбудсмен (человек + утюг)',
    'statya-43': 'Конституция (2029): Статья 43 — порядок изменения Конституции',
    'administrativnoe-delenie': 'Раздел: Административное деление (18 областей)',
    'tablica-oblastey': 'Раздел: Полная таблица 18 областей',
    'geografiya': 'Раздел: География и климат',
    'etimologiya': 'Раздел: Этимология и символика',
    'ceha-utilizacii': 'Раздел: «Цеха утилизации» в Ковецке и Устянске',
    'pohod-na-koveck': 'Раздел: Поход Императора и взятие Ковецка',
    'narodnye-respubliki': 'Раздел: Провозглашение КНР и УНР',
    'prikaz-imperatora': 'Раздел: Термоуказ № 114-Ч',
    'utyuzhny-sektor': 'Раздел: Бои милиции с «Утюжным сектором»',
    'brataniya': 'Раздел: Братания миевлян с милицией',
    'verhovny-sovet-zakon': 'Раздел: Закон о запрете уничтожения людей',
    'proryv-skladki': 'Раздел: Прорыв «Складки» и гибель Игоря Заломова',
    'zapadnaya-miliciya': 'Раздел: Смешанная милиция либеральных областей',
    'raskol-2026': 'Раздел: Раскол милиции в 2026 году',
    'vos-i-flot': 'Раздел: Воздушно-отпаривательные силы и флот',
    'brigady': 'Раздел: 1-я Миевская и 4-я Ковецкая бригады',
    'kult-gladkosti': 'Раздел: Культ Гладкой Поверхности',
    'kniga-zhara': 'Раздел: «Книга Первого Жара»',
    'yazyk-i-literatura': 'Раздел: Паро-славянский язык и литература',
    'arhitektura-i-byt': 'Раздел: Архитектура и повседневный быт',
    'prazdniki': 'Раздел: Государственные праздники и спорт',
    'kultura-i-nasledie': 'Раздел: Блокадная культура и наследие Миева',
    'kubok': 'Раздел: Кубок Генерального Термостата (14 октября)',
    'mify': 'Раздел: Мифология и священные предания',
    'prigovor': 'Раздел: Итоговое определение трибунала в Талыне',
    'predposylki': 'Раздел: Предпосылки и бомбардировка Миева',
    'duumvirat-minkult': 'Раздел: Нахождение дуумвирата в Минкульте и высылка',
    'taktilny-pakt': 'Викитека: «Тактильный пакт» 1973 года',
    'termoukaz-ceha': 'Викитека: Термоуказ № 114-Ч (2026)',
    'opredelenie-gorenupol': 'Викитека: Определение трибунала по Горенуполю',
    'obraschenie-18-noyabrya': 'Викитека: Обращение 18 ноября и ответ Миева',
    'reskript-duumvirat': 'Викитека: Рескрипт о награждении и высылке дуумвирата',
    'fotograficheskiy-arhiv': 'Раздел: Первые реальные фотографии в Википедии (6 фото)',
    'bolshaya-perezagruzka': 'Раздел: «Большая перезагрузка Дениса» (2029)',
    'pogromy-2029': 'Раздел: Кризис уличных погромов в Миеве (весна 2029)',
    'lichny-stil': 'Раздел: Личный стиль, характер и образ жизни',
    'incident-s-kirpichom': 'Раздел: «Инцидент с кирпичом» и выбор элит (12 марта 2029)',
    'talk': 'Страница обсуждения статьи'
  };

  const mainContent = document.querySelector('main.mw-content-container');
  if (mainContent) {
    const pagePreview = document.createElement('a');
    pagePreview.className = 'wiki-page-preview';
    pagePreview.setAttribute('role', 'tooltip');
    pagePreview.setAttribute('aria-hidden', 'true');
    document.body.appendChild(pagePreview);

    const currentPage = (window.location.pathname.split('/').pop() || 'index.html').toLowerCase();
    let openTimer = null;
    let closeTimer = null;
    let activeLink = null;

    function resolvePreviewTarget(link) {
      if (!link || link.classList.contains('new')) return null;
      if (link.closest('sup.reference') || link.closest('.mw-editsection')) return null;
      const rawHref = link.getAttribute('href');
      if (!rawHref || rawHref.startsWith('#') || rawHref.startsWith('javascript:')) return null;

      const [filePart, hashPart] = rawHref.split('#');
      const fileName = (filePart || '').split('/').pop().toLowerCase();
      if (!fileName || fileName === currentPage) return null;

      const data = PAGE_PREVIEWS[fileName];
      if (!data) return null;
      return { data, href: rawHref, hash: hashPart || '' };
    }

    function hidePagePreview() {
      clearTimeout(openTimer);
      clearTimeout(closeTimer);
      activeLink = null;
      pagePreview.classList.remove('visible');
      pagePreview.setAttribute('aria-hidden', 'true');
    }

    function scheduleClosePreview() {
      clearTimeout(openTimer);
      clearTimeout(closeTimer);
      closeTimer = setTimeout(hidePagePreview, 190);
    }

    function showPagePreview(link, resolved) {
      const { data, href, hash } = resolved;
      const sectionHint = hash && SECTION_HINTS[hash] ? SECTION_HINTS[hash] : 'Статья Википедии';

      pagePreview.setAttribute('href', href);
      pagePreview.innerHTML = `
        <div class="wiki-page-preview-body">
          <div class="wiki-page-preview-title">${escapeHtml(data.title)}</div>
          <p class="wiki-page-preview-text">${escapeHtml(data.extract)}</p>
          <div class="wiki-page-preview-meta">
            <span>${escapeHtml(sectionHint)}</span>
            <span class="wiki-page-preview-cta">Читать →</span>
          </div>
        </div>
        ${data.thumb ? `<div class="wiki-page-preview-thumb"><img src="${data.thumb}" alt="${escapeHtml(data.thumbAlt || data.title)}"></div>` : ''}
      `;

      const rect = link.getBoundingClientRect();
      pagePreview.style.left = '0px';
      pagePreview.style.top = '0px';
      pagePreview.classList.add('visible');
      pagePreview.setAttribute('aria-hidden', 'false');

      const cardRect = pagePreview.getBoundingClientRect();
      let left = rect.left + rect.width / 2 - cardRect.width / 2;
      left = Math.max(12, Math.min(left, window.innerWidth - cardRect.width - 12));

      let top = rect.top - cardRect.height - 10;
      if (top < 12) {
        top = Math.min(window.innerHeight - cardRect.height - 12, rect.bottom + 10);
      }

      pagePreview.style.left = `${Math.round(left)}px`;
      pagePreview.style.top = `${Math.round(Math.max(12, top))}px`;
    }

    mainContent.addEventListener('mouseover', (e) => {
      const link = e.target.closest('a[href]');
      const resolved = resolvePreviewTarget(link);
      if (!resolved) return;
      if (activeLink === link) {
        clearTimeout(closeTimer);
        return;
      }
      clearTimeout(openTimer);
      clearTimeout(closeTimer);
      activeLink = link;
      openTimer = setTimeout(() => showPagePreview(link, resolved), 260);
    });

    mainContent.addEventListener('mouseout', (e) => {
      const link = e.target.closest('a[href]');
      if (!link || link !== activeLink) return;
      if (e.relatedTarget && (link.contains(e.relatedTarget) || pagePreview.contains(e.relatedTarget))) return;
      scheduleClosePreview();
    });

    mainContent.addEventListener('focusin', (e) => {
      const link = e.target.closest('a[href]');
      const resolved = resolvePreviewTarget(link);
      if (!resolved) return;
      clearTimeout(closeTimer);
      activeLink = link;
      showPagePreview(link, resolved);
    });

    mainContent.addEventListener('focusout', (e) => {
      if (e.relatedTarget && pagePreview.contains(e.relatedTarget)) return;
      scheduleClosePreview();
    });

    pagePreview.addEventListener('mouseenter', () => clearTimeout(closeTimer));
    pagePreview.addEventListener('mouseleave', scheduleClosePreview);
    window.addEventListener('scroll', hidePagePreview, { passive: true });
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') hidePagePreview();
    });
  }

  /* =========================================================================
     6. Wikipedia Tabs Switcher (Статья / Обсуждение / Править код / История)
     ========================================================================= */
  const tabButtons = document.querySelectorAll('[data-wiki-tab]');
  const tabPanels = document.querySelectorAll('[data-wiki-panel]');

  if (tabButtons.length > 0 && tabPanels.length > 0) {
    function activateTab(tabName) {
      tabPanels.forEach((p) => {
        p.classList.toggle('active', p.getAttribute('data-wiki-panel') === tabName);
      });

      document.querySelectorAll('.vector-tab-item').forEach((item) => {
        const btn = item.querySelector('[data-wiki-tab]');
        if (!btn) return;
        const t = btn.getAttribute('data-wiki-tab');
        // Keep "Читать" selected when viewing article
        const isSelected = (t === tabName) || (tabName === 'article' && t === 'read');
        item.classList.toggle('selected', isSelected);
      });

      // Mirror "Статья" tab highlight when clicking "Читать"
      if (tabName === 'read') {
        tabPanels.forEach((p) => {
          p.classList.toggle('active', p.getAttribute('data-wiki-panel') === 'article');
        });
        document.querySelectorAll('.vector-tab-item').forEach((item) => {
          const btn = item.querySelector('[data-wiki-tab]');
          if (!btn) return;
          const t = btn.getAttribute('data-wiki-tab');
          item.classList.toggle('selected', t === 'article' || t === 'read');
        });
      }

      // Sync URL hash so #talk / #source / #history links can be copied directly
      const normalized = tabName === 'read' ? 'article' : tabName;
      if (history.replaceState) {
        if (normalized === 'article') {
          if (['#talk', '#source', '#history'].includes(window.location.hash) || window.location.hash.startsWith('#talk-')) {
            history.replaceState(null, '', window.location.pathname + window.location.search);
          }
        } else if (['talk', 'source', 'history'].includes(normalized)) {
          if (!(normalized === 'talk' && window.location.hash.startsWith('#talk-'))) {
            history.replaceState(null, '', `#${normalized}`);
          }
        }
      }
    }

    tabButtons.forEach((btn) => {
      btn.addEventListener('click', (e) => {
        e.preventDefault();
        activateTab(btn.getAttribute('data-wiki-tab'));
      });
    });

    // Also allow section [править код] links to open source view
    document.querySelectorAll('.mw-editsection a').forEach((link) => {
      link.addEventListener('click', (e) => {
        e.preventDefault();
        activateTab('source');
        window.scrollTo({ top: 0, behavior: 'smooth' });
      });
    });

    // Allow in-article jump links to open talk/source/history tabs
    document.querySelectorAll('[data-wiki-tab-jump]').forEach((link) => {
      link.addEventListener('click', (e) => {
        e.preventDefault();
        const targetTab = link.getAttribute('data-wiki-tab-jump');
        if (targetTab) {
          activateTab(targetTab);
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }
      });
    });

    // Support direct hash links to #talk, #talk-*, #source, #history
    function syncTabFromHash() {
      const h = (window.location.hash || '').slice(1);
      if (!h) return;
      if (h === 'talk' || h.startsWith('talk-')) {
        activateTab('talk');
        const el = document.getElementById(h);
        if (el) {
          requestAnimationFrame(() => el.scrollIntoView({ behavior: 'smooth', block: 'start' }));
        }
      } else if (h === 'source' || h === 'history') {
        activateTab(h);
      } else {
        const target = document.getElementById(h);
        if (target && (target.closest('[data-wiki-panel="article"]') || h === 'top')) {
          activateTab('article');
          requestAnimationFrame(() => target.scrollIntoView({ block: 'start' }));
        }
      }
    }
    syncTabFromHash();
    window.addEventListener('hashchange', syncTabFromHash);
  }

  /* =========================================================================
     7. Red Link Modal Dialog ("Страница не существует")
     ========================================================================= */
  let redlinkDialog = document.getElementById('wiki-redlink-dialog');
  if (!redlinkDialog) {
    redlinkDialog = document.createElement('dialog');
    redlinkDialog.id = 'wiki-redlink-dialog';
    redlinkDialog.className = 'wiki-dialog';
    redlinkDialog.innerHTML = `
      <div class="wiki-dialog-header">
        <h3 id="redlink-dialog-title">Страница не существует</h3>
        <button type="button" class="vector-icon-btn" id="redlink-close-x" aria-label="Закрыть">✕</button>
      </div>
      <div class="wiki-dialog-body" id="redlink-dialog-body"></div>
      <div class="wiki-dialog-footer">
        <a href="utyuzhya-imperiya.html" class="wiki-btn wiki-btn-primary">Перейти к «Утюжьей империи»</a>
        <button type="button" class="wiki-btn" id="redlink-close-btn">Закрыть</button>
      </div>
    `;
    document.body.appendChild(redlinkDialog);
  }

  function openRedlinkDialog(pageName) {
    const titleEl = document.getElementById('redlink-dialog-title');
    const bodyEl = document.getElementById('redlink-dialog-body');
    if (titleEl) titleEl.textContent = pageName || 'Страница не существует';
    if (bodyEl && ['Служебная:Вход', 'Служебная:Создать учётную запись'].includes(pageName)) {
      bodyEl.textContent = 'Это статический макет энциклопедии. Регистрация и вход в аккаунт имитируются, данные для входа не запрашиваются.';
    } else if (bodyEl) {
      bodyEl.innerHTML = `
        <p>В этой Википедии пока нет статьи с названием <strong>«${escapeHtml(pageName || 'Без названия')}»</strong>.</p>
        <p>На данный момент в энциклопедии созданы <a href="index.html#article-list"><strong>35 полных статей</strong></a> и архив <a href="vikiteka.html"><strong>Викитеки</strong></a> (10 документов). Среди основных статей: <a href="denis-aleksandrovskiy.html"><strong>Денис Александровский (ДСА)</strong></a>, <a href="respublika.html"><strong>Республика</strong></a>, <a href="tagadanskiy-proryv-2029.html"><strong>Тагаданский разгром</strong></a>, <a href="vneshnyaya-politika-respubliki.html"><strong>Внешняя политика</strong></a>, <a href="kharyev.html"><strong>Харьев</strong></a>, <a href="snepr-gorod.html"><strong>Снепр (город)</strong></a>, <a href="ustyansk.html"><strong>Устянск</strong></a>, <a href="livov.html"><strong>Ливов</strong></a>, <a href="arvassk.html"><strong>Арвасск</strong></a>, <a href="utyuzhya-imperiya.html"><strong>Утюжья империя</strong></a>, <a href="vatt-rubl.html"><strong>Ватт-рубль</strong></a>, <a href="avtomat-rs-1.html"><strong>Автомат РС-1</strong></a>, <a href="iskusstvennaya-ladon-2025.html"><strong>«Искусственная ладонь — 2025»</strong></a>, <a href="mievskaya-oblast.html"><strong>Миевская область</strong></a>, <a href="generalny-termostat-iv.html"><strong>Генеральный Термостат IV</strong></a>, <a href="smert-generalnogo-termostata-iv.html"><strong>Смерть Генерального Термостата IV</strong></a>, <a href="politicheskiy-krizis-2029-goda.html"><strong>Политический кризис 2029 года</strong></a>, <a href="zakony-denisa-aleksandrovskogo.html"><strong>Новые законы Дениса Александровского</strong></a>, <a href="konstituciya-respubliki.html"><strong>Конституция Республики (2029)</strong></a>, <a href="vosstanie-v-kovecke-i-ustyanske.html"><strong>Восстание в Ковецке и Устянске</strong></a>, <a href="ravnaya-narodnaya-respublika.html"><strong>РНР</strong></a>, <a href="vtoroy-shturm-mieva.html"><strong>Второй штурм Миева</strong></a>, <a href="vooruzhennye-sily-utyuzhey-imperii.html"><strong>Вооружённые силы</strong></a>, <a href="miliciya-utyuzhey-imperii.html"><strong>Милиция</strong></a> и <a href="mievskaya-pravda.html"><strong>«Миевская правда»</strong></a>. Красные ссылки оформлены в традиционном стиле Википедии для обозначения ещё не написанных материалов.</p>
      `;
    }
    if (typeof redlinkDialog.showModal === 'function') {
      redlinkDialog.showModal();
    }
  }

  document.getElementById('redlink-close-x')?.addEventListener('click', () => redlinkDialog.close());
  document.getElementById('redlink-close-btn')?.addEventListener('click', () => redlinkDialog.close());
  redlinkDialog.addEventListener('click', (e) => {
    if (e.target === redlinkDialog) redlinkDialog.close();
  });

  document.addEventListener('click', (e) => {
    const redlink = e.target.closest('a.new');
    if (redlink) {
      e.preventDefault();
      const label = redlink.getAttribute('data-page') || redlink.textContent.trim();
      openRedlinkDialog(label);
    }
  });

  /* =========================================================================
     8. Collapsible Navboxes & Mobile Sidebars
     ========================================================================= */
  document.querySelectorAll('.navbox-toggle').forEach((btn) => {
    btn.addEventListener('click', () => {
      const navbox = btn.closest('.navbox');
      const body = navbox?.querySelector('.navbox-body');
      if (!body) return;
      const collapsed = body.classList.toggle('collapsed');
      btn.textContent = collapsed ? '[показать]' : '[скрыть]';
      btn.setAttribute('aria-expanded', String(!collapsed));
    });
  });

  const leftCol = document.querySelector('.vector-column-start');
  const rightCol = document.querySelector('.vector-column-end');
  const backdrop = document.getElementById('mobile-drawer-backdrop');

  function closeDrawers() {
    leftCol?.classList.remove('mobile-open');
    rightCol?.classList.remove('mobile-open');
    backdrop?.classList.remove('open');
  }

  const leftDrawer = window.matchMedia('(max-width: 880px)');
  const rightDrawer = window.matchMedia('(max-width: 1120px)');

  function toggleDrawer(column, breakpoint) {
    if (!column || !breakpoint.matches) return;
    const wasOpen = column.classList.contains('mobile-open');
    closeDrawers();
    if (!wasOpen) {
      column.classList.add('mobile-open');
      backdrop?.classList.add('open');
    }
  }

  document.getElementById('toggle-left-menu')?.addEventListener('click', () => toggleDrawer(leftCol, leftDrawer));
  document.getElementById('toggle-appearance-menu')?.addEventListener('click', () => toggleDrawer(rightCol, rightDrawer));
  leftDrawer.addEventListener('change', closeDrawers);
  rightDrawer.addEventListener('change', closeDrawers);
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape') closeDrawers();
  });

  backdrop?.addEventListener('click', closeDrawers);

  leftCol?.querySelectorAll('a').forEach((a) => {
    a.addEventListener('click', closeDrawers);
  });

  /* =========================================================================
     9. Wikipedia Media Viewer v2 (Fullscreen Lightbox, Filmstrip, Pan & Zoom)
     ========================================================================= */
  const mediaImages = Array.from(
    document.querySelectorAll('figure.thumb img, .infobox img, .mp-thumb-float img, .wiki-photo-gallery img')
  ).filter((img) => {
    const src = img.getAttribute('src') || '';
    return src && !src.includes('wiki-globe.svg');
  });

  if (mediaImages.length > 0) {
    const getImageMeta = (img) => {
      const fig = img.closest('figure.thumb');
      const galleryItem = img.closest('.gallerybox');
      const infoboxCell = img.closest('td');
      const symbolItem = img.closest('.infobox-symbol-item');
      const mpBox = img.closest('.mp-thumb-float');

      let caption = '';
      if (fig) {
        caption = fig.querySelector('figcaption')?.textContent?.trim() || '';
      } else if (galleryItem) {
        caption = galleryItem.querySelector('.gallerytext')?.textContent?.trim() || '';
      } else if (symbolItem) {
        caption = symbolItem.querySelector('a, span')?.textContent?.trim() || '';
      } else if (img.closest('.infobox-photo-subrow')) {
        caption = img.closest('.infobox-photo-subrow').querySelector('.infobox-photo-native-meta')?.textContent?.trim() || '';
      } else if (infoboxCell) {
        caption = infoboxCell.querySelector('.infobox-caption')?.textContent?.trim() || '';
      } else if (mpBox) {
        caption = mpBox.querySelector('.mp-thumb-caption, figcaption')?.textContent?.trim() || '';
      }

      const alt = img.getAttribute('alt')?.trim() || '';
      const src = img.getAttribute('src') || '';
      const fileName = src.split('/').pop()?.split('?')[0] || src;
      const isSvg = /\.svg(\?|$)/i.test(src);

      return {
        src,
        alt: alt || caption || fileName,
        title: alt || fileName,
        caption: caption || alt || '',
        fileName,
        isSvg
      };
    };

    // Deduplicate repeated images across infobox/article/gallery by normalized src
    const items = [];
    const srcToIndex = new Map();
    const imgToItemIndex = mediaImages.map((img) => {
      const meta = getImageMeta(img);
      const key = meta.src.trim();
      if (srcToIndex.has(key)) {
        const existingIdx = srcToIndex.get(key);
        // Prefer richer caption if the duplicate has a longer one
        if (meta.caption.length > items[existingIdx].caption.length) {
          items[existingIdx].caption = meta.caption;
        }
        return existingIdx;
      }
      const newIdx = items.length;
      srcToIndex.set(key, newIdx);
      items.push(meta);
      return newIdx;
    });

    let currentIndex = 0;
    let scale = 1;
    let tx = 0;
    let ty = 0;
    let dragState = null;
    let didDrag = false;
    let baseW = 0;
    let baseH = 0;
    let fitScale = 1;

    const mvDialog = document.createElement('dialog');
    mvDialog.className = 'mw-mediaviewer';
    mvDialog.setAttribute('closedby', 'any');
    mvDialog.setAttribute('aria-labelledby', 'mw-mv-title');
    mvDialog.innerHTML = `
      <div class="mw-mv-header">
        <div class="mw-mv-heading">
          <h1 id="mw-mv-title" class="mw-mv-title">Изображение</h1>
          <span class="mw-mv-counter" id="mw-mv-counter"></span>
          <span class="mw-mv-dims" id="mw-mv-dims"></span>
        </div>
        <div class="mw-mv-actions">
          <div class="mw-mv-zoom-group" role="group" aria-label="Масштаб изображения">
            <button type="button" class="mw-mv-btn" id="mw-mv-zoom-out" title="Уменьшить (−)" aria-label="Уменьшить">−</button>
            <button type="button" class="mw-mv-btn mw-mv-zoom-readout" id="mw-mv-zoom-reset" title="Сбросить масштаб (0)">100%</button>
            <button type="button" class="mw-mv-btn" id="mw-mv-zoom-in" title="Увеличить (+)" aria-label="Увеличить">＋</button>
          </div>
          <a class="mw-mv-btn" id="mw-mv-original" target="_blank" rel="noopener" title="Открыть исходный файл в новой вкладке">
            <span aria-hidden="true">↗</span> <span class="mw-mv-btn-label">Оригинал</span>
          </a>
          <button type="button" class="mw-mv-btn mw-mv-btn--close" id="mw-mv-close" aria-label="Закрыть просмотр" title="Закрыть (Esc)" autofocus>×</button>
        </div>
      </div>
      <div class="mw-mv-body">
        <button type="button" class="mw-mv-nav mw-mv-nav--prev" id="mw-mv-prev" aria-label="Предыдущее изображение" title="Предыдущее (←)">‹</button>
        <div class="mw-mv-stage" id="mw-mv-stage">
          <div class="mw-mv-canvas" id="mw-mv-canvas">
            <img class="mw-mv-img" id="mw-mv-img" alt="" draggable="false">
          </div>
        </div>
        <button type="button" class="mw-mv-nav mw-mv-nav--next" id="mw-mv-next" aria-label="Следующее изображение" title="Следующее (→)">›</button>
      </div>
      <div class="mw-mv-footer">
        <div class="mw-mv-caption-row">
          <p class="mw-mv-caption" id="mw-mv-caption"></p>
          <p class="mw-mv-filename" id="mw-mv-filename"></p>
        </div>
        <div class="mw-mv-strip" id="mw-mv-strip" role="listbox" aria-label="Все изображения статьи"></div>
      </div>
    `;
    document.body.appendChild(mvDialog);

    const mvImg = mvDialog.querySelector('#mw-mv-img');
    const mvCanvas = mvDialog.querySelector('#mw-mv-canvas');
    const mvStage = mvDialog.querySelector('#mw-mv-stage');
    const mvTitle = mvDialog.querySelector('#mw-mv-title');
    const mvCounter = mvDialog.querySelector('#mw-mv-counter');
    const mvDims = mvDialog.querySelector('#mw-mv-dims');
    const mvCaption = mvDialog.querySelector('#mw-mv-caption');
    const mvFilename = mvDialog.querySelector('#mw-mv-filename');
    const mvOriginal = mvDialog.querySelector('#mw-mv-original');
    const mvZoomIn = mvDialog.querySelector('#mw-mv-zoom-in');
    const mvZoomOut = mvDialog.querySelector('#mw-mv-zoom-out');
    const mvZoomReset = mvDialog.querySelector('#mw-mv-zoom-reset');
    const mvPrev = mvDialog.querySelector('#mw-mv-prev');
    const mvNext = mvDialog.querySelector('#mw-mv-next');
    const mvClose = mvDialog.querySelector('#mw-mv-close');
    const mvStrip = mvDialog.querySelector('#mw-mv-strip');

    // Build thumbnail filmstrip once for multi-image pages
    const stripButtons = [];
    if (items.length > 1) {
      items.forEach((item, idx) => {
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = `mw-mv-thumb${item.isSvg ? ' is-svg' : ''}`;
        btn.setAttribute('role', 'option');
        btn.setAttribute('aria-label', `${idx + 1}. ${item.title}`);
        btn.title = item.title;
        btn.innerHTML = `<img src="${item.src}" alt="" loading="lazy">`;
        btn.addEventListener('click', () => renderMediaItem(idx));
        mvStrip.appendChild(btn);
        stripButtons.push(btn);
      });
    } else {
      mvStrip.hidden = true;
    }

    function computeBaseMetrics() {
      const stageRect = mvStage.getBoundingClientRect();
      const stageStyle = getComputedStyle(mvStage);
      const padX = parseFloat(stageStyle.paddingLeft) + parseFloat(stageStyle.paddingRight);
      const padY = parseFloat(stageStyle.paddingTop) + parseFloat(stageStyle.paddingBottom);
      const availW = Math.max(120, stageRect.width - padX);
      const availH = Math.max(120, stageRect.height - padY);

      const item = items[currentIndex];
      const nw = mvImg.naturalWidth || 800;
      const nh = mvImg.naturalHeight || 600;

      if (item.isSvg) {
        // Fit SVGs crisply to viewport up to 1100px wide
        const svgFit = Math.min(availW / nw, availH / nh, 1100 / Math.max(nw, 1));
        baseW = Math.round(nw * svgFit);
        baseH = Math.round(nh * svgFit);
        fitScale = 1;
        mvImg.style.width = `${baseW}px`;
        mvImg.style.height = `${baseH}px`;
        mvDims.textContent = 'SVG';
      } else {
        // Real raster photos: fit cleanly without upscaling tiny 160x160 originals into blurry blobs
        const maxDisplayFactor = Math.max(nw, nh) <= 240 ? 1.5 : 1.0;
        fitScale = Math.min(availW / nw, availH / nh, maxDisplayFactor);
        baseW = Math.round(nw * fitScale);
        baseH = Math.round(nh * fitScale);
        mvImg.style.width = `${baseW}px`;
        mvImg.style.height = `${baseH}px`;
        mvDims.textContent = `${nw} × ${nh} px`;
      }
    }

    function clampTranslation() {
      const stageRect = mvStage.getBoundingClientRect();
      const scaledW = baseW * scale;
      const scaledH = baseH * scale;
      const maxX = Math.max(0, (scaledW - stageRect.width + 64) / 2);
      const maxY = Math.max(0, (scaledH - stageRect.height + 64) / 2);
      tx = Math.max(-maxX, Math.min(maxX, tx));
      ty = Math.max(-maxY, Math.min(maxY, ty));
    }

    function applyTransform(animate = false) {
      clampTranslation();
      mvCanvas.style.transition = animate ? 'transform 0.18s ease-out' : 'none';
      mvCanvas.style.transform = `translate3d(${Math.round(tx)}px, ${Math.round(ty)}px, 0) scale(${scale})`;

      const isZoomed = scale > 1.02;
      mvDialog.classList.toggle('is-zoomed', isZoomed);
      mvStage.classList.toggle('is-pannable', isZoomed);

      const pct = Math.round(scale * 100);
      mvZoomReset.textContent = isZoomed ? `${pct}%` : 'Впис.';
      mvZoomOut.disabled = scale <= 1.01;
      mvZoomIn.disabled = scale >= 4;
    }

    function setScale(nextScale, animate = true) {
      const clamped = Math.max(1, Math.min(4, nextScale));
      if (clamped <= 1.01) {
        scale = 1;
        tx = 0;
        ty = 0;
      } else {
        scale = clamped;
      }
      applyTransform(animate);
    }

    function updateStrip() {
      stripButtons.forEach((btn, idx) => {
        const active = idx === currentIndex;
        btn.classList.toggle('is-active', active);
        btn.setAttribute('aria-selected', String(active));
        if (active) {
          btn.scrollIntoView({ behavior: 'smooth', inline: 'center', block: 'nearest' });
        }
      });
    }

    function renderMediaItem(idx) {
      currentIndex = (idx + items.length) % items.length;
      const item = items[currentIndex];
      scale = 1;
      tx = 0;
      ty = 0;

      mvCanvas.classList.toggle('is-svg', item.isSvg);
      mvImg.classList.add('is-loading');
      mvImg.style.width = '';
      mvImg.style.height = '';
      mvCanvas.style.transform = 'none';
      mvTitle.textContent = item.title;
      mvCaption.textContent = item.caption;
      mvFilename.textContent = item.fileName;
      mvOriginal.href = item.src;
      mvDims.textContent = item.isSvg ? 'SVG' : '';
      mvCounter.textContent = items.length > 1 ? `${currentIndex + 1} / ${items.length}` : '';
      mvPrev.hidden = items.length <= 1;
      mvNext.hidden = items.length <= 1;
      mvZoomReset.textContent = 'Впис.';
      mvZoomOut.disabled = true;
      mvZoomIn.disabled = false;

      const finishLoad = () => {
        mvImg.classList.remove('is-loading');
        computeBaseMetrics();
        applyTransform(false);
      };

      mvImg.onload = finishLoad;
      mvImg.src = item.src;
      mvImg.alt = item.alt;
      if (mvImg.complete && mvImg.naturalWidth > 0) {
        finishLoad();
      }
      updateStrip();
    }

    function openMediaViewer(idx) {
      if (typeof mvDialog.showModal === 'function') {
        mvDialog.showModal();
      }
      renderMediaItem(idx);
    }

    mediaImages.forEach((img, domIdx) => {
      const targetIdx = imgToItemIndex[domIdx];
      img.classList.add('mw-mv-trigger');
      img.setAttribute('tabindex', '0');
      img.setAttribute('role', 'button');
      img.setAttribute('aria-label', `Увеличить изображение: ${items[targetIdx].title}`);
      img.addEventListener('click', (e) => {
        e.preventDefault();
        e.stopPropagation();
        openMediaViewer(targetIdx);
      });
      img.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          openMediaViewer(targetIdx);
        }
      });
    });

    mvClose.addEventListener('click', () => mvDialog.close());
    mvPrev.addEventListener('click', () => renderMediaItem(currentIndex - 1));
    mvNext.addEventListener('click', () => renderMediaItem(currentIndex + 1));
    mvZoomIn.addEventListener('click', () => setScale(scale * 1.45, true));
    mvZoomOut.addEventListener('click', () => setScale(scale / 1.45, true));
    mvZoomReset.addEventListener('click', () => setScale(scale > 1.02 ? 1 : 2, true));

    // Wheel zoom (smoothly zooms around center)
    mvStage.addEventListener('wheel', (e) => {
      e.preventDefault();
      const factor = e.deltaY < 0 ? 1.2 : 1 / 1.2;
      setScale(scale * factor, false);
    }, { passive: false });

    // Double-click image to toggle Fit <-> 2x Zoom
    mvImg.addEventListener('dblclick', (e) => {
      e.preventDefault();
      setScale(scale > 1.02 ? 1 : 2, true);
    });

    // Pointer drag-to-pan (when zoomed) OR swipe left/right (when fit) OR backdrop click to close
    mvStage.addEventListener('pointerdown', (e) => {
      if (e.button !== 0 && e.pointerType === 'mouse') return;
      didDrag = false;
      dragState = {
        pointerId: e.pointerId,
        startX: e.clientX,
        startY: e.clientY,
        origTx: tx,
        origTy: ty,
        startedOnBackdrop: e.target === mvStage
      };
      if (scale > 1.02) {
        mvStage.classList.add('is-dragging');
      }
      mvStage.setPointerCapture?.(e.pointerId);
    });

    mvStage.addEventListener('pointermove', (e) => {
      if (!dragState || e.pointerId !== dragState.pointerId) return;
      const dx = e.clientX - dragState.startX;
      const dy = e.clientY - dragState.startY;
      if (Math.hypot(dx, dy) > 5) didDrag = true;

      if (scale > 1.02 && didDrag) {
        tx = dragState.origTx + dx;
        ty = dragState.origTy + dy;
        applyTransform(false);
      }
    });

    function endPointer(e) {
      if (!dragState || e.pointerId !== dragState.pointerId) return;
      const dx = e.clientX - dragState.startX;
      const dy = e.clientY - dragState.startY;
      const wasBackdropClick = dragState.startedOnBackdrop && !didDrag;
      const wasSwipe = scale <= 1.02 && items.length > 1 && Math.abs(dx) > 55 && Math.abs(dx) > Math.abs(dy) * 1.4;

      mvStage.classList.remove('is-dragging');
      dragState = null;

      if (wasSwipe) {
        renderMediaItem(dx < 0 ? currentIndex + 1 : currentIndex - 1);
      } else if (wasBackdropClick) {
        mvDialog.close();
      }
    }

    mvStage.addEventListener('pointerup', endPointer);
    mvStage.addEventListener('pointercancel', endPointer);

    // Keyboard shortcuts
    mvDialog.addEventListener('keydown', (e) => {
      if (e.key === 'ArrowLeft' && items.length > 1) {
        e.preventDefault();
        renderMediaItem(currentIndex - 1);
      } else if (e.key === 'ArrowRight' && items.length > 1) {
        e.preventDefault();
        renderMediaItem(currentIndex + 1);
      } else if (e.key === '+' || e.key === '=') {
        e.preventDefault();
        setScale(scale * 1.35, true);
      } else if (e.key === '-' || e.key === '_') {
        e.preventDefault();
        setScale(scale / 1.35, true);
      } else if (e.key === '0') {
        e.preventDefault();
        setScale(1, true);
      }
    });

    window.addEventListener('resize', () => {
      if (!mvDialog.open) return;
      computeBaseMetrics();
      applyTransform(false);
    });

    mvDialog.addEventListener('close', () => {
      mvDialog.returnValue = '';
      scale = 1;
      tx = 0;
      ty = 0;
      dragState = null;
      mvStage.classList.remove('is-dragging', 'is-pannable');
      mvDialog.classList.remove('is-zoomed');
    });

    // Mandatory fallback for browsers without native <dialog closedby="any">
    if (!('closedBy' in HTMLDialogElement.prototype)) {
      const isOutside = (e) => {
        const r = mvDialog.getBoundingClientRect();
        return e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom;
      };
      let pressedOutside = false;
      mvDialog.addEventListener('pointerdown', (e) => {
        pressedOutside = isOutside(e);
      });
      mvDialog.addEventListener('pointerup', (e) => {
        if (pressedOutside && isOutside(e)) mvDialog.close();
      });
    }
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }
})();
