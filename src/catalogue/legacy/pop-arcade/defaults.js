export const defaults = {
  "colors": {
    "yellow": "#FFE600",
    "cyan": "#00E5FF",
    "pink": "#FF2E93",
    "ink": "#111115",
    "paper": "#FFFDF5"
  },
  "tagline": "Выбери направление. Собери идею. Запусти свой проект.",
  "chapterTitles": [
    "STUDIO BRAND SHOWCASE",
    "STORY CHAPTERS",
    "MINI-CAPSULE GAME",
    "RELEASES & ARCADE FOOTER"
  ],
  "characters": [
    {
      "id": "A-1",
      "name": "Блик",
      "color": "#FFE600",
      "bubble": "Дай мне идею, которую узнают с первого взгляда!",
      "description": "Айдентика: знак, палитра и правила для команды.",
      "stats": "ХАРАКТЕР 90 / ГИБКОСТЬ 80"
    },
    {
      "id": "B-2",
      "name": "Бит",
      "color": "#00E5FF",
      "bubble": "Сначала движение. Потом эффект.",
      "description": "Моушен: заставки, переходы и анимированные кампании.",
      "stats": "РИТМ 95 / ТОЧНОСТЬ 85"
    },
    {
      "id": "C-3",
      "name": "Штрих",
      "color": "#FF2E93",
      "bubble": "У каждой кнопки есть работа.",
      "description": "Веб: интерактивные витрины и продуктовые страницы.",
      "stats": "UX 92 / СКОРОСТЬ 88"
    },
    {
      "id": "D-4",
      "name": "Импульс",
      "color": "#C8FF62",
      "bubble": "Сделаем из запуска событие!",
      "description": "Кампании: игровой промосайт, тизеры и материалы запуска.",
      "stats": "ТЕМП 96 / ОХВАТ 81"
    }
  ],
  "chapters": [
    {
      "title": "Сигнал",
      "lines": [
        "У брифа слишком много голосов. Оставим одну главную мысль.",
        "Мы поняли, для кого проект и какое действие ждём. Теперь — к форме."
      ]
    },
    {
      "title": "Прототип",
      "lines": [
        "Блик собирает первый кадр. Бит проверяет, как он двигается.",
        "Штрих проверяет путь на телефоне. Лишний шаг вычеркнут."
      ]
    },
    {
      "title": "Выпуск",
      "lines": [
        "Импульс запускает тестовый релиз. Первые гости уже здесь.",
        "Ход за тобой: зарядить капсулу или открыть работы студии."
      ]
    }
  ],
  "game": {
    "seconds": 20,
    "goal": 8,
    "count": 5,
    "speed": 1
  },
  "releases": [
    {
      "title": "Neon Hour",
      "type": "Айдентика",
      "summary": "Графическая система ночной серии концертов.",
      "details": "Три световых мотива, крупный набор и шаблоны афиш. Организаторы меняют состав участников, сохраняя единый ритм серии."
    },
    {
      "title": "Soft Reset",
      "type": "Моушен",
      "summary": "Анимированные титры для выставки цифрового искусства.",
      "details": "Титры собираются из коротких циклов разной длины. Для каждого носителя предусмотрен статичный кадр."
    },
    {
      "title": "Signal Market",
      "type": "Веб",
      "summary": "Интерактивный каталог дизайнерских объектов.",
      "details": "Каталог ведёт от быстрой подборки к подробностям изделия. Поиск работает по материалу и типу объекта."
    }
  ],
  "cta": {
    "title": "Есть идея для следующего релиза?",
    "copy": "Расскажи, что запускаешь и каким должен быть результат. Ответим на email или по телефону.",
    "button": "Отправить бриф"
  }
};

/** English content for the same props (defaults above are the Russian ones). */
export const defaultsEn = {
  tagline: 'Pick a direction. Shape the idea. Launch your project.',
  characters: [
    {bubble: 'Give me an idea people recognise at first glance!', description: 'Identity: mark, palette and rules for the team.', stats: 'CHARACTER 90 / FLEX 80', name: 'Glint'},
    {bubble: 'Motion first. Effect second.', description: 'Motion: intros, transitions and animated campaigns.', stats: 'RHYTHM 95 / PRECISION 85', name: 'Beat'},
    {bubble: 'Every button has a job.', description: 'Web: interactive showcases and product pages.', stats: 'UX 92 / SPEED 88', name: 'Stroke'},
    {bubble: "Let's turn the launch into an event!", description: 'Campaigns: playful promo sites, teasers and launch assets.', stats: 'PACE 96 / REACH 81', name: 'Pulse'},
  ],
  chapters: [
    {title: 'Signal', lines: ['The brief has too many voices. Let’s keep one main idea.', 'We know who the project is for and what action we want. Now for the form.']},
    {title: 'Prototype', lines: ['Glint builds the first frame. Beat checks how it moves.', 'Stroke checks the path on a phone. One extra step is gone.']},
    {title: 'Release', lines: ['Pulse runs a test release. The first guests are already here.', 'Your move: charge the capsule or open the studio’s work.']},
  ],
  releases: [
    {type: 'Identity', summary: 'A graphic system for a night concert series.', details: 'Three light motifs, a bold typeface and poster templates. Organisers change the line-up while the series keeps one rhythm.'},
    {type: 'Motion', summary: 'Animated titles for a digital art exhibition.', details: 'The titles are built from short loops of different lengths. Every format has a still frame.'},
    {type: 'Web', summary: 'An interactive catalogue of design objects.', details: 'The catalogue leads from a quick selection to product details. Search works by material and object type.'},
  ],
  cta: {title: 'Got an idea for your next release?', copy: 'Tell us what you are launching and what the result should be. We will reply by email or phone.', button: 'Send brief'},
};

/** English text of the Russian-authored markup (keys are trimmed source strings). */
export const markupEn = {
  'Прогресс истории': 'Story progress', 'Главы': 'Chapters', 'Глава 1': 'Chapter 1', 'Глава 2': 'Chapter 2', 'Глава 3': 'Chapter 3', 'Глава 4': 'Chapter 4',
  'Выбери направление. Собери идею. Запусти свой проект.': 'Pick a direction. Shape the idea. Launch your project.',
  'ВЫБЕРИ НАПРАВЛЕНИЕ': 'PICK A DIRECTION', 'Нажми на героя или используй ← / → и A / D.': 'Tap a hero or use ← / → and A / D.',
  'Направления студии': 'Studio directions', 'Анимация выбранного героя': 'Selected hero animation',
  'Открой панели по очереди, чтобы пройти путь от идеи до выпуска.': 'Open the panels in turn to go from idea to release.',
  'Поле игры. Нажимай движущиеся капсулы. Для клавиатуры используй кнопку под счётом.': 'Game field. Tap the moving capsules. On a keyboard, use the button under the score.',
  'КАПСУЛА ЭНЕРГИИ': 'ENERGY CAPSULE', 'Лови капсулы до конца раунда.': 'Catch capsules before the round ends.', '20 с': '20 s', 'Очки': 'Score',
  'Начать раунд': 'Start round', 'Поймать капсулу': 'Catch capsule', 'Есть идея для следующего релиза?': 'Got an idea for your next release?',
  'Расскажи, что запускаешь и каким должен быть результат.': 'Tell us what you are launching and what the result should be.',
  'Конфетти!': 'Confetti!', 'Имя': 'Name', 'Email или телефон': 'Email or phone', 'О проекте': 'About the project', 'Отправить бриф': 'Send brief', 'Закрыть': 'Close',
};
