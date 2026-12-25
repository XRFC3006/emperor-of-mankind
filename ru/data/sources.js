/* Sources: the great list, more book series, games and films, and the links "Go deeper" on other pages */
const WC = 'https://www.warhammer-community.com/en-gb/articles/', WUS = 'https://www.warhammer-community.com/en-us/articles/';
/* the official article about each Legion */
const LEGION_READ = {
  1: WC + 'duUqTQr1/legions-of-the-horus-heresy-do-everything-amazingly-with-the-dark-angels/', 3: WC + 'n9NCTAu5/legions-of-the-horus-heresy-no-ones-perfect-except-the-emperors-children/', 4: WC + 'r3URO0Mq/legions-of-the-horus-heresy-break-down-walls-with-the-iron-warriors/', 5: WC + 'cxkwauT7/legions-of-the-horus-heresy-the-white-scars-ride-like-the-wind/', 6: WC + 'nZoEiud5/legions-of-the-horus-heresy-the-space-wolves-are-the-best-boys-yes-they-are/',
  7: WUS + 'DyPr7J1s/legions-of-the-horus-heresy-plan-ahead-with-the-imperial-fists/', 8: WC + 'jCJJgfOU/legions-of-the-horus-heresy-the-night-lords-treat-every-day-like-its-halloween/', 9: WC + 'dMSkOM6f/legions-of-the-horus-heresy-find-beauty-in-battle-with-the-blood-angels/', 10: WC + 'e20Jxmbd/legions-of-the-horus-heresy-the-iron-hands-are-hard-as-nails/', 12: WC + 'prYsRNS5/legions-of-the-horus-heresy-the-world-eaters-are-the-angriest-astartes-around/',
  13: WC + 'sE68Ut3D/legions-of-the-horus-heresy-organise-the-ultramarines-into-an-unbeatable-force/', 14: WC + 'Q5O7YM0G/legions-of-the-horus-heresy-the-death-guard-trade-glory-for-guts-lots-of-guts/', 15: WC + 'CgKQT7yy/legions-of-the-horus-heresy-the-thousand-sons-know-more-than-you/', 16: WC + '71MXsCP4/legions-of-the-horus-heresy-the-sons-of-horus-are-the-real-first-legion/', 17: WC + 'HtuedR3Y/legions-of-the-horus-heresy-save-the-galaxys-soul-with-the-word-bearers/',
  18: WUS + 'qqkc4NwB/legions-of-the-horus-heresy-the-salamanders-are-the-only-good-guys-with-flamers-in-all-warhammer/', 19: WUS + 'VCdIEdQ3/legions-of-the-horus-heresy-raven-guard-are-the-new-black/', 20: WC + 'aIDlhCzn/legions-of-the-horus-heresy-the-alpha-legion-are-on-your-side-or-are-they/'
};
/* the novel about each Primarch in the series of the same name */
const PRIMARCH_READ = { 1: ['Lion El’Jonson: Lord of the First', 'Дэвид Гаймер'], 3: ['Fulgrim: The Palatine Phoenix', 'Джош Рейнольдс'], 4: ['Perturabo: The Hammer of Olympia', 'Гай Хейли'], 5: ['Jaghatai Khan: Warhawk of Chogoris', 'Крис Райт'], 6: ['Leman Russ: The Great Wolf', 'Крис Райт'], 7: ['Rogal Dorn: The Emperor’s Crusader', 'Гэв Торп'], 8: ['Konrad Curze: The Night Haunter', 'Гай Хейли'], 9: ['Sanguinius: The Great Angel', 'Крис Райт'], 10: ['Ferrus Manus: The Gorgon of Medusa', 'Дэвид Гаймер'], 12: ['Angron: Slave of Nuceria', 'Иэн Сент-Мартин'], 13: ['Roboute Guilliman: Lord of Ultramar', 'Дэвид Аннандейл'], 14: ['Mortarion: The Pale King', 'Дэвид Аннандейл'], 15: ['Magnus the Red: Master of Prospero', 'Грэм Макнилл'], 17: ['Lorgar: Bearer of the Word', 'Гэв Торп'], 18: ['Vulkan: Lord of Drakes', 'Дэвид Аннандейл'], 19: ['Corax: Lord of Shadows', 'Гай Хейли'], 20: ['Alpharius: Head of the Hydra', 'Майк Брукс'] };
/* one good official (or checked) article for an entry of the library */
const ENTRY_READ = {
  'adepta-sororitas': [['Собираем армию Сестёр: официальное руководство с их историей', WC + 'PFyXcQCJ/starting-an-adepta-sororitas-army-in-warhammer-40000-everything-you-need-to-know-from-painting-to-lore/'], ['Сорок лет Warhammer: возвращение Сестёр', WC + 'eYccOCuk/40-years-of-warhammer-all-praise-the-return-of-the-adepta-sororitas/']],
  drukhari: [['Собираем армию друкари: официальное руководство', WC + 'fiqetk3h/starting-a-drukhari-army-in-warhammer-40000-everything-you-need-to-know-from-painting-to-lore/']],
  aeldari: [['Собираем армию аэльдари: официальное руководство', WC + 's9vyktok/starting-an-aeldari-army-in-warhammer-40000-everything-you-need-to-know-from-painting-to-lore/'], ['Романы об аэльдари', WC + 'zxxb5mab/explore-the-enigmatic-aeldari-with-these-black-library-classics/']],
  malys: [['Кто же такая леди Малис?', WC + '5xxyhu35/so-who-exactly-is-lady-malys-again/']],
  'jain-zar': [['Кто такие Владыки Феникса?', WC + 'ftkehldw/who-are-the-phoenix-lords-the-legendary-aeldari-heroes-explained/']],
  lesk: [['Минка Леск, со страниц в фигурку', WC + 'rNOoBnfT/minka-lesk-charges-from-page-to-plastic-with-a-stunning-black-library-miniature/']],
  'ursula-creed': [['Падение Кадии в романах', WC + 'vChBAd5E/witness-the-fall-of-cadia-with-a-bonanza-of-astra-militarum-releases-from-black-library/']],
  'astra-militarum': [['Падение Кадии в романах', WC + 'vChBAd5E/witness-the-fall-of-cadia-with-a-bonanza-of-astra-militarum-releases-from-black-library/']],
  vahl: [['Верховная леди, которой милее поле боя', 'https://www.warhammer-community.com/2021/05/10/this-high-lord-of-terra-prefers-the-battlefield-to-the-boardroom/']],
  'custodes-f': [['Женщины среди Кустодиев, статья в Wargamer', 'https://www.wargamer.com/warhammer-40k/female-adeptus-custodes']],
  kesh: [['Женщины среди Кустодиев, статья в Wargamer', 'https://www.wargamer.com/warhammer-40k/female-adeptus-custodes'], ['Кеш на Lexicanum', 'https://wh40k.lexicanum.com/wiki/Calladayce_Taurovalia_Kesh']],
  scouring: [['Серия The Scouring', WC + '8tc8lyjz/the-big-summer-preview-an-epic-new-series-from-black-library/'], ['Беседа с Крисом Райтом', WC + 'pzj94hyz/ashes-of-the-imperium-interview-chris-wraight-gets-stuck-into-the-scouring/'], ['Вторая книга: Wrath of Terra', WC + 'n1s11hao/the-next-scouring-book-revealed-wrath-of-terra/']],
  yarrick: [['Новая редакция 2026 года и Армагеддон', WC + 'ctdexme4/warhammer-40000-the-new-edition-is-revealed-at-adepticon-preview-2026/']],
  'space-marines': [['Новая редакция 2026 года и Армагеддон', WC + 'ctdexme4/warhammer-40000-the-new-edition-is-revealed-at-adepticon-preview-2026/']],
  danica: [['Мультфильмы, путеводитель PC Gamer', 'https://www.pcgamer.com/movies-tv/its-worth-subscribing-to-warhammer-for-a-month-just-to-marathon-the-animations-then-cancel-your-sub']],
  'golden-throne': [['Ересь Хоруса, официальное объяснение', WC + 'y7oihj6s/the-horus-heresy-explained-a-short-history-of-the-warmasters-betrayal/']]
};
/* more novels: series, writer, one line, the books in order */
const SERIES = [
  ['Ересь Хоруса, рассказанная по персонажам', [
    ['Примархи', 'Несколько авторов, 2016–2022', 'По короткому роману на каждого брата, о времени до войны. Прочитай о своём любимом.', ['Roboute Guilliman: Lord of Ultramar', 'Leman Russ: The Great Wolf', 'Magnus the Red: Master of Prospero', 'Perturabo: The Hammer of Olympia', 'Lorgar: Bearer of the Word', 'Fulgrim: The Palatine Phoenix', 'Ferrus Manus: The Gorgon of Medusa', 'Jaghatai Khan: Warhawk of Chogoris', 'Vulkan: Lord of Drakes', 'Corax: Lord of Shadows', 'Angron: Slave of Nuceria', 'Konrad Curze: The Night Haunter', 'Lion El’Jonson: Lord of the First', 'Alpharius: Head of the Hydra', 'Mortarion: The Pale King', 'Rogal Dorn: The Emperor’s Crusader', 'Sanguinius: The Great Angel']],
    ['Персонажи', 'Несколько авторов', 'То же самое о тех, кто не примарх. Книга о Вальдоре показывает Терру до Крестового похода.', ['Valdor: Birth of the Imperium', 'Luther: First of the Fallen', 'Sigismund: The Eternal Crusader', 'Garro: Knight of Grey']],
    ['Великое Очищение', 'Крис Райт, Джон Френч и другие, с 2025 года', 'Что происходит после смерти Хоруса. Новая серия, ещё выходит.', ['Ashes of the Imperium', 'Wrath of Terra']]]],
  ['Между Ересью и нашими днями', [
    ['The Beast Arises', 'Несколько авторов, 2016', '32-е тысячелетие: орки над Террой. Двенадцать коротких романов, одна история.', ['I Am Slaughter', 'Predator, Prey', 'The Emperor Expects', 'The Last Wall', 'Throneworld', 'Echoes of the Long War', 'The Hunt for Vulkan', 'The Beast Must Die', 'Watchers in Death', 'The Last Son of Dorn', 'Shadow of Ullanor', 'The Beheading']],
    ['Ариман', 'Джон Френч', 'Колдун, который уничтожил собственный Легион, в поисках прощения.', ['Exile', 'Колдун', 'Unchanged', 'Eternal', 'Undying']],
    ['Фабий Байл', 'Джош Рейнольдс', 'Самый страшный врач галактики, рассказано с чёрным юмором.', ['Primogenitor', 'Clonelord', 'Manflayer']],
    ['Чёрный Легион', 'Аарон Дембски-Боуден', 'Как Абаддон собрал проигравших в войне.', ['Коготь Хоруса', 'Black Legion']]]],
  ['Империум сегодня: великие события', [
    ['Dawn of Fire', 'Гай Хейли и другие, 2020–2024', 'Крестовый поход Жиллимана через разорванную галактику, с самого первого дня.', ['Avenging Son', 'The Gate of Bones', 'The Wolftime', 'Throne of Light', 'The Iron Kingdom', 'The Martyr’s Tomb', 'Sea of Souls', 'Hand of Abaddon', 'The Silent King']],
    ['Dark Imperium', 'Гай Хейли', 'Жиллиман против Мортариона, двое братьев во второй раз.', ['Dark Imperium', 'Plague War', 'Godblight']],
    ['Watchers of the Throne', 'Крис Райт', 'Кустодий, Сестра Тишины и чиновник в тот день, когда демоны добираются до Терры. Танау Алея один из лучших голосов во всех книгах.', ['The Emperor’s Legion', 'The Regent’s Shadow']],
    ['Vaults of Terra', 'Крис Райт', 'Инквизитор и его юная помощница Спиноза заглядывают в подвалы Дворца.', ['The Carrion Throne', 'The Hollow Mountain', 'The Dark City']],
    ['Примархи в наше время', 'Несколько авторов', 'Те, кто вернулся.', ['The Lion: Son of the Forest', 'Angron: The Red Angel', 'Dark Imperium']]]],
  ['Космодесант', [
    ['Ультрамарины', 'Грэм Макнилл', 'Капитан Уриэль Вентрис, который узнаёт, что Кодекс не всегда прав.', ['Nightbringer', 'Warriors of Ultramar', 'Dead Sky, Black Sun', 'The Killing Ground', 'Courage and Honour', 'The Chapter’s Due', 'The Swords of Calth']],
    ['Кровавые Ангелы', 'Гай Хейли и Дариус Хинкс', 'Данте, Ваал и тот, кто победил Ярость.', ['Dante', 'The Devastation of Baal', 'Darkness in the Blood', 'Mephiston: Blood of Sanguinius', 'Mephiston: The Revenant Crusade', 'Mephiston: City of Light']],
    ['Космические Волки', 'Уильям Кинг и Крис Райт', 'Путь Рагнара от мальчика до героя и стая, которая стареет.', ['Space Wolf', 'Ragnar’s Claw', 'Grey Hunter', 'Blood of Asaheim', 'Stormcaller', 'The Helwinter Gate']],
    ['Повелители Ночи', 'Аарон Дембски-Боуден', 'Многие читатели зовут её лучшей серией о Хаосе.', ['Soul Hunter', 'Blood Reaver', 'Void Stalker']],
    ['Кархародоны', 'Робби Макнивен', 'Серые гиганты из тьмы, голодные и вежливые.', ['Red Tithe', 'Outer Dark', 'Void Exile']],
    ['Отдельные книги', 'Несколько авторов', 'По одной книге, заранее знать ничего не нужно.', ['Helsreach', 'Spear of the Emperor', 'Wrath of Iron', 'Huron Blackheart: Master of the Maelstrom', 'Harrowmaster', 'The Lords of Silence', 'Kharn: Eater of Worlds', 'Lucius: The Faultless Blade', 'Renegades: Lord of Excess']]]],
  ['Обычные люди', [
    ['Призраки Гаунта', 'Дэн Абнетт', 'Полк без дома. Женщины и мужчины, и беречь не будут никого.', ['First and Only', 'Ghostmaker', 'Necropolis', 'Honour Guard', 'The Guns of Tanith', 'Straight Silver', 'Sabbat Martyr', 'Traitor General', 'His Last Command', 'The Armour of Contempt', 'Only in Death', 'Blood Pact', 'Salvation’s Reach', 'Воитель', 'Anarch']],
    ['Кайафас Каин', 'Сэнди Митчелл', 'Самые смешные книги этой вселенной, со сносками инквизитора.', ['For the Emperor', 'Caves of Ice', 'The Traitor’s Hand', 'Death or Glory', 'Duty Calls', 'Cain’s Last Stand', 'The Emperor’s Finest', 'The Last Ditch', 'Высшее Благо', 'Choose Your Enemies', 'Vainglorious']],
    ['Астра Милитарум', 'Несколько авторов', 'Грязь, храбрость и плохой суп.', ['Honourbound', 'Cadia Stands', 'Cadian Honour', 'Creed: Ashes of Cadia', 'Deathworlder', 'Криг', 'Dead Men Walking', 'Fifteen Hours', 'Steel Tread', '«Бейнблейд»', 'Catachan Devil', 'Siege of Vraks']],
    ['Сёстры Битвы', 'Несколько авторов', 'Вера, сомнение и огонь.', ['Faith and Fire', 'Hammer and Anvil', 'Mark of Faith', 'The Rose at War', 'The Triumph of Saint Katherine', 'Celestine: The Living Saint', 'Requiem Infernal']],
    ['Warhammer Crime', 'Несколько авторов', 'Детективы в огромном городе Варангантуа. Войны почти совсем нет.', ['Bloodlines', 'Flesh and Steel', 'No Good Men', 'Grim Repast', 'King of the Spoil', 'Broken City', 'Sanction and Sin']]]],
  ['Инквизиторы, жрецы и машины', [
    ['Эйзенхорн, Рейвенор, Беквин', 'Дэн Абнетт', 'Одна длинная история об учителе, его ученике и молодой женщине, которая не знает, кто она.', ['Xenos', 'Malleus', 'Hereticus', 'The Magos', 'Ravenor', 'Ravenor Returned', 'Ravenor Rogue', 'Pariah', 'Penitent']],
    ['The Horusian Wars', 'Джон Френч', 'Инквизиторы сражаются друг с другом из-за вопроса, можно ли родиться новому богу.', ['Resurrection', 'Incarnation', 'Divination']],
    ['Forges of Mars', 'Грэм Макнилл', 'Жрец Марса летит за край галактики искать машину, которая делает солнца.', ['Priests of Mars', 'Lords of Mars', 'Gods of Mars']],
    ['Титаны и рыцари', 'Несколько авторов', 'Каково внутри бога из стали.', ['Titanicus', 'Imperator: Wrath of the Omnissiah', 'Kingsblade', 'Knightsblade', 'Assassinorum: Kingmaker']]]],
  ['Другие', [
    ['Некроны', 'Роберт Рэт и Нейт Кроули', 'Старые, тщеславные, печальные и очень смешные.', ['The Infinite and the Divine', 'The Twice-Dead King: Ruin', 'The Twice-Dead King: Reign']],
    ['Орки', 'Майк Брукс и Нейт Кроули', 'Ты будешь смеяться, а потом немного испугаешься себя.', ['Brutal Kunnin', 'Warboss', 'Ghazghkull Thraka: Prophet of the Waaagh!', 'Da Big Dakka']],
    ['Аэльдари и друкари', 'Гэв Торп, Энди Чемберс и другие', 'Умирающий народ и его родня во тьме.', ['Path of the Warrior', 'Path of the Seer', 'Path of the Outcast', 'Jain Zar: The Storm of Silence', 'Asurmen: Hand of Asuryan', 'Path of the Renegade', 'Path of the Incubus', 'Path of the Archon', 'Lelith Hesperax: Queen of Knives']],
    ['Т’ау', 'Фил Келли, Питер Фехервари', 'Надежда и то, что за ней спрятано.', ['Farsight: Crisis of Faith', 'Farsight: Empire of Lies', 'Shadowsun: The Patient Hunter', 'Fire Caste']],
    ['Культы, рои и Родичи', 'Несколько авторов', 'Изнутри культа и из трюмов Вотанн.', ['Day of Ascension', 'Cult of the Warmason', 'Cult of the Spiral Dawn', 'High Kâhl’s Oath']],
    ['Warhammer Horror', 'Несколько авторов', 'Для ночей, когда спать всё равно не хочется.', ['The Wicked and the Damned', 'The Oubliette', 'The Bookkeeper’s Skull', 'The Reverie']]]]
];
/* the shelf of sources: [heading, one line, [[name, address, what you find there]]] */
const SOURCE_LIST = [
  ['Как мы работаем', 'Что стоит на этом сайте и насколько мы уверены.', [
    ['Правило', '', 'Сначала романы и официальные книги правил. Если две официальные книги спорят, мы так и пишем. Все тексты здесь написаны нашими собственными словами.'],
    ['Что здесь только догадка', '#theories', 'Шансы на арене, тест личности, большинство мест на карте и все теории наши или твои. Каноном они не бывают никогда.'],
    ['Нашёл ошибку?', '#ideas', 'Напиши нам, если можно, с названием книги. Ошибки мы исправляем.']]],
  ['Официально: начало', 'Сама Games Workshop. Бесплатно и хорошо для первого вечера.', [
    ['Ересь Хоруса, объяснение', WC + 'y7oihj6s/the-horus-heresy-explained-a-short-history-of-the-warmasters-betrayal/', 'Всё предательство в одной статье'],
    ['Мир Ереси Хоруса', 'https://www.warhammer-community.com/en-gb/setting/warhammer-the-horus-heresy/', 'Официальная главная страница этой эпохи'],
    ['Осада Терры до сих пор', 'https://warhammer-community.com/2023/02/15/the-end-and-the-death-volume-i-is-nearly-here-catch-up-on-the-siege-of-terra-so-far', 'Все тома до последних трёх, кратко'],
    ['Трагедия Бойни в зоне высадки', WC + '5b3wkzet/the-horus-heresy-the-tragic-tale-of-the-dropsite-massacre/', 'Самый чёрный день Легионов'],
    ['Самые смертоносные битвы', WC + 'wsq6pudg/legions-imperialis-how-to-recreate-some-of-the-deadliest-battles-of-the-horus-heresy/', 'От Исствана до Бета-Гармона'],
    ['Все 18 примархов и как их придумывали', WC + '0fLfQljL/we-asked-forge-world-how-they-designed-all-18-primarchs/', 'Создатели фигурок рассказывают'],
    ['Возвращается первый верный примарх', WC + 'o8hfXHxy/40-years-of-warhammer-the-first-loyalist-primarch-in-warhammer-40000/', 'Сорок лет Warhammer: Жиллиман'],
    ['Новая редакция 2026 года', WC + 'ctdexme4/warhammer-40000-the-new-edition-is-revealed-at-adepticon-preview-2026/', 'Армагеддон, Кровавые Ангелы, орки']]],
  ['Официально: по статье о каждом Легионе', 'Восемнадцать коротких портретов от Games Workshop.', Object.entries({ 1: 'Тёмные Ангелы', 3: 'Дети Императора', 4: 'Железные Воины', 5: 'Белые Шрамы', 6: 'Космические Волки', 7: 'Имперские Кулаки', 8: 'Повелители Ночи', 9: 'Кровавые Ангелы', 10: 'Железные Руки', 12: 'Пожиратели Миров', 13: 'Ультрамарины', 14: 'Гвардия Смерти', 15: 'Тысяча Сынов', 16: 'Сыны Хоруса', 17: 'Несущие Слово', 18: 'Саламандры', 19: 'Гвардия Ворона', 20: 'Альфа-Легион' }).map(([n, t]) => [t, LEGION_READ[n], ''])],
  ['Официально: народы и герои', 'История от создателей, о 41-м тысячелетии.', [
    ['Сёстры Битвы', WC + 'PFyXcQCJ/starting-an-adepta-sororitas-army-in-warhammer-40000-everything-you-need-to-know-from-painting-to-lore/', 'От первого обета до краски'],
    ['Возвращение Сестёр', WC + 'eYccOCuk/40-years-of-warhammer-all-praise-the-return-of-the-adepta-sororitas/', 'Как фанаты двадцать лет ждали новых фигурок'],
    ['Морвенна Валь', 'https://www.warhammer-community.com/2021/05/10/this-high-lord-of-terra-prefers-the-battlefield-to-the-boardroom/', 'Верховная леди, которой милее поле боя'],
    ['Эстред Турга', 'https://www.warhammer-community.com/2021/04/26/this-battle-sister-has-it-all-faith-a-sword-and-an-absolutely-massive-banner/', 'Сестра Битвы с очень большим знаменем'],
    ['Друкари', WC + 'fiqetk3h/starting-a-drukhari-army-in-warhammer-40000-everything-you-need-to-know-from-painting-to-lore/', 'Тёмный город и его дома'],
    ['Леди Малис', WC + '5xxyhu35/so-who-exactly-is-lady-malys-again/', 'Соперница Векта'],
    ['Аэльдари', WC + 's9vyktok/starting-an-aeldari-army-in-warhammer-40000-everything-you-need-to-know-from-painting-to-lore/', 'Миры-корабли и пути'],
    ['Владыки Феникса', WC + 'ftkehldw/who-are-the-phoenix-lords-the-legendary-aeldari-heroes-explained/', 'Джайн Зар, Азурмен и другие'],
    ['Минка Леск', WC + 'rNOoBnfT/minka-lesk-charges-from-page-to-plastic-with-a-stunning-black-library-miniature/', 'Из романа в фигурку'],
    ['Падение Кадии', WC + 'vChBAd5E/witness-the-fall-of-cadia-with-a-bonanza-of-astra-militarum-releases-from-black-library/', 'Романы о нём']]],
  ['Официально: книги', 'Black Library — это издательство Games Workshop.', [
    ['Black Library', 'https://www.blacklibrary.com/', 'Все романы, электронные книги и аудиокниги'],
    ['The Scouring: новая серия', WC + '8tc8lyjz/the-big-summer-preview-an-epic-new-series-from-black-library/', 'Что было после Осады'],
    ['Как составляли хронологию Очищения', WC + 'xmlkha5o/the-scouring-timeline-how-the-warhammer-studio-worked-with-black-library-authors-on-the-new-series/', 'Авторы и студия за одним столом'],
    ['Беседа с Крисом Райтом', WC + 'pzj94hyz/ashes-of-the-imperium-interview-chris-wraight-gets-stuck-into-the-scouring/', 'Об Ashes of the Imperium'],
    ['Wrath of Terra', WC + 'n1s11hao/the-next-scouring-book-revealed-wrath-of-terra/', 'Второй том, ноябрь 2026'],
    ['Романы об аэльдари', WC + 'zxxb5mab/explore-the-enigmatic-aeldari-with-these-black-library-classics/', 'Выбор издательства']]],
  ['Фильмы и сериалы', 'Большая часть на Warhammer TV, а он платный. Подробнее на полке «Официальные видео».', [
    ['Warhammer TV', 'https://warhammertv.com/', 'Официальный стриминговый сервис'],
    ['Мультфильмы 2026 года', WC + 'ycxnwws6/the-first-three-new-warhammer-animations-confirmed-for-2026/', 'Среди них один о Сёстрах Битвы'],
    ['Новые мультфильмы', WC + 'ABkmQlLs/these-are-the-new-animations-coming-to-warhammer-tv/', 'Что объявлено'],
    ['Какие мультфильмы стоит смотреть?', 'https://www.pcgamer.com/movies-tv/its-worth-subscribing-to-warhammer-for-a-month-just-to-marathon-the-animations-then-cancel-your-sub', 'Честный путеводитель PC Gamer'],
    ['Наш собственный список', '#library-videos', 'Loremasters по темам, с номерами серий']]],
  ['Фанатские энциклопедии', 'Их пишут фанаты, с названиями книг. Читай их так же осторожно, как и нас.', [
    ['Lexicanum', 'https://wh40k.lexicanum.com/', 'Строгая. Почти к каждой фразе называет страницу книги. Даты и числа мы проверяли здесь'],
    ['Warhammer 40k Fandom', 'https://warhammer40k.fandom.com/', 'Длиннее и читается легче, но с источниками не так аккуратна'],
    ['События 31-го тысячелетия', 'https://wh40k.lexicanum.com/wiki/31st_Millennium', 'Даты Ереси, с источниками'],
    ['Люди Ереси', 'https://wh40k.lexicanum.com/wiki/Horus_heresy_characters', 'Больше тысячи имён'],
    ['Список романов', 'https://wh40k.lexicanum.com/wiki/List_of_Novellas', 'Все романы, какие когда-либо выходили'],
    ['Битва на Исстване V', 'https://wh40k.lexicanum.com/wiki/Battle_of_Issvtan_V', 'С численностью Легионов'],
    ['Битва у Фолла', 'https://wh40k.lexicanum.com/wiki/Battle_of_Phall', 'Величайшая битва в космосе'],
    ['Флагманы', 'https://wh40k.lexicanum.com/wiki/Gloriana_Class_Battleship', 'Все известные корабли типа «Глориана»'],
    ['Википедия', 'https://en.wikipedia.org/wiki/Warhammer_40,000', 'О самой игре, её истории и её создателях']]],
  ['Что читать?', 'Путеводители людей, которые прочитали очень много этих книг.', [
    ['Ересь Хоруса: где начать и где остановиться', 'https://www.pcgamer.com/games/the-horus-heresy-books-reading-order-where-to-start-and-where-to-stop-with-warhammer-40-000s-massive-prequel-series', 'PC Gamer'],
    ['Лучшие романы', 'https://www.pcgamer.com/best-40k-books-novels/', 'PC Gamer'],
    ['С чего начать читать', 'https://grimdarkmagazine.com/warhammer-40k-where-to-start-reading/', 'Grimdark Magazine'],
    ['Track of Words', 'https://www.trackofwords.com/', 'Рецензии и множество бесед с авторами'],
    ['Новый 40k, в порядке чтения', 'https://www.trackofwords.com/2021/01/10/black-library-new-40k-reading-list/', 'Track of Words, до 2021 года'],
    ['Все книги по порядку', 'https://www.tlbranson.com/warhammer-40k-books-in-order/', 'Больше 400 названий, по сериям'],
    ['Маршруты чтения', 'https://warhammerguild.com/lore/40k-reading-order-complete/', 'Понравилось это, прочитай то'],
    ['Книги для начинающих', 'https://spikeybits.com/best-warhammer-40k-books-beginners-guide/', 'Spikey Bits']]],
  ['Послушать и посмотреть', 'Каналы и подкасты фанатов. Хороши, чтобы красить, вести машину и засыпать. На английском.', [
    ['Luetin09', 'https://www.youtube.com/@Luetin09', 'Длинно, спокойно и мрачно. Любимец многих'],
    ['Arbitor Ian', 'https://www.youtube.com/@ArbitorIan', 'Лор и настоящая история игры, со старыми журналами'],
    ['Adeptus Ridiculous', 'https://www.adeptusridiculous.com/', 'Один объясняет, другой в ужасе'],
    ['Lorehammer', 'https://linktr.ee/Lorehammer40k', 'Подкаст, по одной теме за раз'],
    ['Пять хороших каналов', 'https://www.grimdarkmagazine.com/top-5-warhammer-40k-lore-youtube-channels/', 'Выбор Grimdark Magazine'],
    ['Ещё каналы', 'https://warhammerguild.com/guides/best-warhammer-lore-youtube', 'Oculus Imperia, Baldermort и другие'],
    ['Список подкастов', 'https://podcast.feedspot.com/warhammer_40000_podcasts/', 'По числу слушателей']]],
  ['Игры', 'Многие пришли в эту историю через компьютер.', [
    ['Все компьютерные игры', 'https://www.wargamer.com/warhammer-40k-games', 'Список Wargamer'],
    ['Лучшие', 'https://www.space.com/best-warhammer-40k-games-of-all-time', 'Рейтинг Space.com'],
    ['Что выйдет', 'https://www.space.com/entertainment/space-games/upcoming-warhammer-40-000-games-space-marine-3-dawn-of-war-4-dark-heresy-and-more', 'Space Marine 3, Dark Heresy и другие'],
    ['Наш собственный список', '#library-games', 'Какая игра рассказывает какую часть истории']]],
  ['Сами фанаты', 'Спроси там. Кто-нибудь всегда знает страницу.', [
    ['r/40kLore', 'https://www.reddit.com/r/40kLore/', 'Самое большое место для вопросов о лоре'],
    ['Какие Ордены любят?', 'https://minisforwar.com/blog/most-popular-warhammer-40k-factions-community-trends/', 'Опрос 911 человек в 2026 году. Они участвовали в конкурсе, так что это только намёк'],
    ['Наши споры', '#debates', 'Голосуй, спорь, спрашивай']]]
];
/* games, films and series: [name, kind and year, what it tells, link on this site, search words] */
const GAMES = [
  ['Для первого раза', [
    ['Space Marine 2', 'Боевик, 2024', 'Тит вернулся, он снова сержант, а тиранидов больше, чем можно сосчитать. Самый лёгкий вход: за десять минут видно, какова эта вселенная.', 'lib-titus'],
    ['Rogue Trader', 'Ролевая игра, 2023', 'Грамота Императора разрешает тебе почти всё. Ты создаёшь собственного героя, женщину или мужчину, и говоришь со жрецами, убийцами и аэльдари. Лучшая игра для тех, кто любит читать.', 'lib-imperial-agents'],
    ['Darktide', 'Вчетвером, 2022', 'Ты заключённый, которому позволили умереть с пользой. Огромный город, чума и очень хорошая музыка.', 'lib-hive-city'],
    ['Boltgun', 'Стрелялка, 2023', 'Сделана как игра девяностых, с цепным мечом и очень большим числом пикселей.', 'lib-bolter']]],
  ['Стратегия', [
    ['Dawn of War', 'Стратегия, 2004, с тремя дополнениями', 'Игра, в которой целое поколение познакомилось с Кровавыми Воронами. Она старая, и в неё до сих пор играют.', 'lib-blood-ravens'],
    ['Dawn of War II', 'Стратегия, 2009', 'Отряды меньше, истории больше, тираниды и предатель в собственном Ордене.', 'lib-blood-ravens'],
    ['Dawn of War 4', 'Стратегия, 2026', 'Снова большие армии, на Кронусе.', 'lib-blood-ravens'],
    ['Mechanicus и Mechanicus II', 'Тактика, 2018 и 2026', 'Жрецы Марса в гробнице некронов. Хвалят прежде всего за музыку и диалоги.', 'lib-adeptus-mechanicus'],
    ['Chaos Gate: Daemonhunters', 'Тактика, 2022', 'Отряд Серых Рыцарей против чумы последователей Мортариона.', 'lib-grey-knights'],
    ['Battlesector', 'Тактика, 2021', 'Кровавые Ангелы и Сёстры Битвы против тиранидов, ход за ходом.', 'lib-blood-angels-c'],
    ['Gladius', 'Стратегия, 2018', 'Одна планета, много народов, и дипломатии не существует.', 'lib-necrons'],
    ['Battlefleet Gothic: Armada 2', 'Битвы в космосе, 2019', 'Тринадцатый Чёрный крестовый поход и падение Кадии, с капитанского мостика.', 'lib-black-crusade']]],
  ['Старое и особенное', [
    ['Space Marine', 'Боевик, 2011', 'Капитан Тит на мире-кузнице, полном орков. Здесь начинаются его неприятности с Кодексом.', 'lib-titus'],
    ['Inquisitor: Martyr', 'Ролевая игра, 2018', 'Огромный пропавший корабль и один инквизитор. Для вечеров, когда хочется что-нибудь стукнуть.', 'lib-inquisition'],
    ['Necromunda: Hired Gun', 'Стрелялка, 2021', 'С собакой на самых нижних уровнях города-улья.', 'lib-hive-city'],
    ['Space Hulk: Tactics', 'Тактика, 2018', 'Терминаторы в узких коридорах, по знаменитой настольной игре.', 'lib-terminator-armour'],
    ['Eisenhorn: Xenos', 'Приключение, 2016', 'Первый роман в виде игры.', 'lib-eisenhorn'],
    ['Fire Warrior', 'Стрелялка, 2003', 'Один день из жизни молодого солдата т’ау.', 'lib-tau-f']]],
  ['Скоро', [
    ['Space Marine 3', 'Объявлена', 'Следующая часть подтверждена.', 'lib-titus'],
    ['Dark Heresy', 'Ролевая игра, объявлена', 'От создателей Rogue Trader. На этот раз на службе Инквизиции.', 'lib-inquisition'],
    ['Boltgun 2', 'Стрелялка, объявлена', 'В трейлере видна Сестра Битвы.', 'lib-adepta-sororitas'],
    ['Total War: Warhammer 40,000', 'Стратегия, объявлена', 'Очень большие битвы от создателей серии Total War.', 'lib-space-marines']]],
  ['Фильмы и сериалы', [
    ['Astartes', 'Короткий фильм, 2018–2020', 'Эти пять коротких фильмов один человек сделал в одиночку за своим компьютером. Многие фанаты говорят: лучше космодесантников не показывал никто.', 'lib-space-marines'],
    ['Pariah Nexus', 'Сериал, 2023', 'Сестра Битвы и Саламандр на мире, где гаснут все чувства.', 'lib-danica'],
    ['The Tithes', 'Сериал, с 2024 года', 'Чего стоит, чтобы Империум работал. Каждая серия на другом мире, и в одной появляется женщина-Кустодий.', 'lib-custodes-f'],
    ['Angels of Death', 'Сериал, 2021', 'Кровавые Ангелы, в чёрном, белом и красном.', 'lib-blood-angels-c'],
    ['Hammer and Bolter', 'Сериал, 2021', 'Короткие истории из всех уголков, от смешных до ужасных.', 'lib-orks'],
    ['Interrogator', 'Сериал, 2022', 'Сломленный человек Инквизиции, рассказано как старый детектив.', 'lib-inquisition'],
    ['The Exodite', 'Сериал, 2022', 'Охотник аэльдари против т’ау.', 'lib-aeldari'],
    ['Secret Level: And They Shall Know No Fear', 'Одна серия, 2024', 'Снова Тит, на Prime Video.', 'lib-titus'],
    ['Adepta Sororitas: Penitence', 'Сериал, 2026', 'У Сестёр Битвы свой сериал.', 'lib-adepta-sororitas']]]
];
