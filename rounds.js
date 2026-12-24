// Danya: film music from second 0, also when the track starts with silence. [id, film, composer and track]
const FILMS = [
  ['ZSthLmvh6Fk', 'Звёздные войны', 'Джон Уильямс'],
  ['B_iFRoJJLzc', 'Звёздные войны: Империя наносит ответный удар', 'Джон Уильямс, «Имперский марш»'],
  ['wtHra9tFISY', 'Гарри Поттер', 'Джон Уильямс, «Тема Букли»'],
  ['BuYf0taXoNw', 'Пираты Карибского моря', 'Клаус Бадельт, «He\'s a Pirate»'],
  ['gGqi8J9H4CA', 'Крёстный отец', 'Нино Рота'],
  ['c56t7upa8Bk', 'Начало', 'Ханс Циммер, «Time»'],
  ['JuSsvM8B4Jc', 'Интерстеллар', 'Ханс Циммер, «Cornfield Chase»'],
  ['ghxzLw2wRis', 'Гладиатор', 'Ханс Циммер и Лиза Джеррард, «Now We Are Free»'],
  ['CL_3mlOPnGI', 'Властелин колец', 'Говард Шор, «Concerning Hobbits»'],
  ['O07WucFwdq8', 'Миссия невыполнима', 'Лало Шифрин'],
  ['_-ID8NmS1EY', 'Джеймс Бонд', 'Монти Норман и Джон Барри'],
  ['AxWejrVYcCg', 'Рокки', 'Билл Конти, «Gonna Fly Now»'],
  ['MXB6T55oytE', 'Криминальное чтиво', 'Дик Дейл, «Misirlou»'],
  ['0-jVz7Dou4Y', 'Реквием по мечте', 'Клинт Мэнселл, «Lux Aeterna»'],
  ['lDlU08RU7Tk', 'Парк Юрского периода', 'Джон Уильямс'],
  ['bC77czRbjd0', 'Индиана Джонс', 'Джон Уильямс, «Raiders March»'],
  ['cgBvhmxun5M', 'Назад в будущее', 'Алан Сильвестри'],
  ['TaV1r341wYk', 'Охотники за привидениями', 'Рэй Паркер-младший'],
  ['XOl73VQOS9M', 'Хороший, плохой, злой', 'Эннио Морриконе'],
  ['ehu2PsWgl0A', 'Форрест Гамп', 'Алан Сильвестри'],
  ['znfYwABeSZ0', 'Амели', 'Ян Тирсен, «Comptine d\'un autre été»'],
  ['saiPRYqC29g', '1+1', 'Людовико Эйнауди, «Una mattina»'],
  ['BePfzCOMRZQ', 'Челюсти', 'Джон Уильямс'],
  ['CnQm2_cAZvo', 'Терминатор 2', 'Брэд Фидель'],
  ['1yu-83mWkIU', 'Матрица', 'Роб Дуган, «Clubbed to Death»'],
  ['qAHZyOufU5g', 'Игра престолов', 'Рамин Джавади'],
  ['uadqHqbj6Qs', 'Сумерки', 'Картер Бёруэлл, «Bella\'s Lullaby»'],
  ['wDoDYEFIMas', 'Розовая пантера', 'Генри Манчини'],
  ['fSAN5d4ziok', 'Леон', 'Стинг, «Shape of My Heart»'],
  ['XNCQZ0wxphY', 'Мстители', 'Алан Сильвестри'],
  ['1K7OON1rBAQ', 'Убить Билла', 'Томоясу Хотэй, «Battle Without Honor or Humanity»'],
  ['mNsm2P0l_7Y', 'Титаник', 'Селин Дион, «My Heart Will Go On»'],
  ['v-81ftrB6SU', 'Профессионал', 'Эннио Морриконе, «Chi Mai»'],
  ['49FB9hhoO6c', 'Бойцовский клуб', 'Pixies, «Where Is My Mind?»'],
  ['mv533P_VCzU', 'Бригада', 'Алексей Шелыгин'],
  ['CjFQrN7gCxE', 'Бумер', 'Сергей Шнуров, «Мобильник»'],
  ['LRlmG1CApEQ', 'Семнадцать мгновений весны', 'Микаэл Таривердиев, «Дороги»'],
  ['Jdtwg-aNTj0', 'Шерлок Холмс и доктор Ватсон', 'Владимир Дашкевич'],
  ['DRYzImN_bDM', 'Гостья из будущего', 'Евгений Крылатов, «Прекрасное далёко»'],
  ['PGL-_pt9Oqw', 'Ирония судьбы', 'Микаэл Таривердиев'],
  ['QQz1cP0SAh8', 'Свой среди чужих, чужой среди своих', 'Эдуард Артемьев'],
  ['fLxoqFIUycs', 'Кавказская пленница', 'Александр Зацепин, «Погоня»'],
  ['13U9UCW_mMw', 'Джентльмены удачи', 'Геннадий Гладков'],
  ['c7Zr5Wl7jXw', 'Бременские музыканты', 'Геннадий Гладков'],
  ['MbR6VudNsfo', 'Служебный роман', 'Андрей Петров, «Утро»'],
  ['gMPBnPhEi5g', 'Берегись автомобиля', 'Андрей Петров, вальс'],
  ['rQ0r-R0M0ZA', 'Один дома', 'Джон Уильямс, «Somewhere in My Memory»'],
].map(([id, title, artist]) => ({id, key: id, title, artist, start: 0}));

// Artyom: songs from the first two quizzes. Their video pictures have a clear colour.
const PIXELS = [
  't_la20ZBpCQ', // 18 мне уже
  'BQV0TrlB0gA', // Миллион алых роз
  'mWRsgZuwf_8', // Demons
  'U5MIUf4tyjU', // Голубая луна
  'Z4jQ4hZfk00', // Звезда по имени Солнце
  'lzqHF2pUKBA', // Позови меня с собой
  'g8NmE4hF34s', // Алёшка
  'XOoNJPLlKjY', // Люби меня, люби
  'A9ByKnHSIp8', // Белые розы
  'xviBEvbxgZ0', // Новогодняя
  'E8gmARGvPlI', // Last Christmas
  'xj72qxfib_E', // Три белых коня
  'VmASsWYIL10', // Жёлтые тюльпаны
  'UYqQSCnIecE', // Батарейка
  'teyui9Jajc4', // Аргентина-Ямайка 5:0
  '08viFUWo_ag', // American Boy
  'ikWEytTXiY4', // Седьмой лепесток
  'o21YLdIvlUs', // Выхода нет
  'aAkMkVFwAoo', // All I Want for Christmas Is You
  'mDdgc6RPy1k', // Третье сентября
  'XoRLyNy-ad8', // Угонщица
  'AykAUJYvW_c', // Прыгну со скалы
  '1fm1XCJAY0s', // Как на войне
  'D0uq6x3Wc3o', // Владивосток 2000
  'JPdVZU3r4uI', // Хоп хей, лала лей
  '9ThmH0W7g0Q', // Красавица
  'Ds5ILpxQJuk', // Ясный мой свет
  'LQDayLAfAHs', // Конь
  'l7Ye0FPDPCw', // Песенка о медведях
  '6JhVo2zS8hU', // Rasputin
  'crEwTBHDElc', // You're My Heart, You're My Soul
  '9PD8X7KAbCo', // We Will Rock You
  'EL59YFTKXII', // The Final Countdown
  'HEXWRTEbj1I', // What Is Love
  'x0iRGpAv2co', // WWW
  's1mbq2BZbcg', // Я убью тебя, лодочник
  '_bvx_1B5P38', // Что такое осень
].map(id => SONGS.find(s => s.key === id));
