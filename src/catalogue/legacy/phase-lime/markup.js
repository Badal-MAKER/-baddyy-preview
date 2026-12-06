export const markup = {
 "phase-shift": [
  "\n",
  [
   "section",
   {
    "class": "hero",
    "aria-labelledby": "title"
   },
   [
    "\n",
    [
     "div",
     {
      "class": "hero-copy"
     },
     [
      [
       "@",
       "eyebrow"
      ],
      [
       "@",
       "heading"
      ],
      [
       "@",
       "copy"
      ]
     ]
    ],
    "\n",
    [
     "div",
     {
      "class": "prism",
      "aria-hidden": "true"
     },
     [
      [
       "i",
       {
        "class": "prism-layer-4"
       },
       []
      ],
      [
       "i",
       {
        "class": "prism-layer-3"
       },
       []
      ],
      [
       "i",
       {
        "class": "prism-layer-2"
       },
       []
      ],
      [
       "i",
       {
        "class": "prism-layer-1"
       },
       []
      ],
      [
       "i",
       {
        "class": "prism-layer-0"
       },
       []
      ]
     ]
    ],
    "\n"
   ]
  ],
  "\n",
  [
   "section",
   {
    "class": "schedule",
    "id": "program",
    "aria-labelledby": "program-heading"
   },
   [
    "\n",
    [
     "div",
     {
      "class": "schedule-top"
     },
     [
      [
       "h2",
       {
        "id": "program-heading"
       },
       [
        "Программа"
       ]
      ],
      [
       "div",
       {
        "class": "days",
        "role": "group",
        "aria-label": "День конференции"
       },
       [
        [
         "button",
         {
          "type": "button",
          "data-day": "1",
          "aria-pressed": "true"
         },
         [
          "3 сентября"
         ]
        ],
        [
         "button",
         {
          "type": "button",
          "data-day": "2",
          "aria-pressed": "false"
         },
         [
          "4 сентября"
         ]
        ]
       ]
      ]
     ]
    ],
    "\n",
    [
     "div",
     {
      "class": "sessions",
      "data-sessions": "1"
     },
     [
      "\n",
      [
       "article",
       {
        "class": "session"
       },
       [
        [
         "p",
         {
          "class": "eyebrow"
         },
         [
          "10:00 · Открытая сцена"
         ]
        ],
        [
         "h3",
         {},
         [
          "От прототипа до запуска"
         ]
        ],
        [
         "p",
         {
          "class": "subtle"
         },
         [
          "Разбор трёх решений, которые изменили продукт после исследования."
         ]
        ],
        [
         "button",
         {
          "type": "button",
          "class": "action",
          "data-book": "3 сентября, 10:00 · От прототипа до запуска"
         },
         [
          "Выбрать сессию"
         ]
        ]
       ]
      ],
      "\n",
      [
       "article",
       {
        "class": "session"
       },
       [
        [
         "p",
         {
          "class": "eyebrow"
         },
         [
          "14:00 · Воркшоп"
         ]
        ],
        [
         "h3",
         {},
         [
          "Проверка идеи за час"
         ]
        ],
        [
         "p",
         {
          "class": "subtle"
         },
         [
          "Соберите короткий тест и разберите результаты вместе с ведущим."
         ]
        ],
        [
         "button",
         {
          "type": "button",
          "class": "action",
          "data-book": "3 сентября, 14:00 · Проверка идеи за час"
         },
         [
          "Выбрать сессию"
         ]
        ]
       ]
      ],
      "\n"
     ]
    ],
    "\n",
    [
     "div",
     {
      "class": "sessions",
      "data-sessions": "2",
      "hidden": true
     },
     [
      "\n",
      [
       "article",
       {
        "class": "session"
       },
       [
        [
         "p",
         {
          "class": "eyebrow"
         },
         [
          "10:30 · Открытая сцена"
         ]
        ],
        [
         "h3",
         {},
         [
          "Как измерять пользу"
         ]
        ],
        [
         "p",
         {
          "class": "subtle"
         },
         [
          "Выберите метрики, которые помогают принять решение после запуска."
         ]
        ],
        [
         "button",
         {
          "type": "button",
          "class": "action",
          "data-book": "4 сентября, 10:30 · Как измерять пользу"
         },
         [
          "Выбрать сессию"
         ]
        ]
       ]
      ],
      "\n",
      [
       "article",
       {
        "class": "session"
       },
       [
        [
         "p",
         {
          "class": "eyebrow"
         },
         [
          "15:00 · Круглый стол"
         ]
        ],
        [
         "h3",
         {},
         [
          "Что делать с тупиком"
         ]
        ],
        [
         "p",
         {
          "class": "subtle"
         },
         [
          "Практики пересмотра гипотез, когда эксперимент не дал ожидаемого ответа."
         ]
        ],
        [
         "button",
         {
          "type": "button",
          "class": "action",
          "data-book": "4 сентября, 15:00 · Что делать с тупиком"
         },
         [
          "Выбрать сессию"
         ]
        ]
       ]
      ],
      "\n"
     ]
    ]
   ]
  ],
  "\n",
  [
   "section",
   {
    "id": "rsvp",
    "aria-labelledby": "rsvp-heading"
   },
   [
    "\n",
    [
     "h2",
     {
      "id": "rsvp-heading"
     },
     [
      "Регистрация на сессию"
     ]
    ],
    [
     "p",
     {},
     [
      "Пробная регистрация. Подойдёт тестовый адрес, например name@example.com."
     ]
    ],
    "\n",
    [
     "form",
     {
      "id": "register"
     },
     [
      [
       "label",
       {
        "class": "field"
       },
       [
        "Сессия",
        [
         "select",
         {
          "id": "chosen",
          "required": true
         },
         [
          [
           "option",
           {
            "value": ""
           },
           [
            "Выберите сессию"
           ]
          ]
         ]
        ]
       ]
      ],
      "\n",
      [
       "label",
       {
        "class": "field"
       },
       [
        "Электронная почта",
        [
         "input",
         {
          "type": "email",
          "required": true,
          "maxlength": "180",
          "autocomplete": "email"
         },
         []
        ]
       ]
      ],
      "\n",
      [
       "button",
       {
        "type": "submit",
        "class": "action"
       },
       [
        "Подтвердить демо-регистрацию"
       ]
      ]
     ]
    ],
    [
     "p",
     {
      "id": "result",
      "class": "status",
      "role": "status"
     },
     []
    ],
    "\n"
   ]
  ],
  "\n"
 ],
 "lime-current": [
  "\n",
  [
   "section",
   {
    "class": "showcase",
    "aria-labelledby": "title"
   },
   [
    "\n",
    [
     "div",
     {
      "class": "lime"
     },
     [
      [
       "@",
       "eyebrow"
      ],
      [
       "@",
       "heading"
      ],
      "\n",
      [
       "div",
       {
        "class": "product"
       },
       [
        [
         "h2",
         {},
         [
          "Сыворотка «Лайм и овёс»"
         ]
        ],
        [
         "@",
         "copy"
        ],
        "\n",
        [
         "form",
         {
          "id": "product"
         },
         [
          [
           "label",
           {
            "class": "field"
           },
           [
            "Объём",
            [
             "select",
             {
              "id": "volume"
             },
             [
              [
               "option",
               {
                "value": "15"
               },
               [
                "15 мл"
               ]
              ],
              [
               "option",
               {
                "value": "30"
               },
               [
                "30 мл"
               ]
              ]
             ]
            ]
           ]
          ],
          "\n",
          [
           "output",
           {
            "id": "price",
            "aria-live": "polite"
           },
           [
            "1 400 ₽"
           ]
          ],
          [
           "button",
           {
            "class": "action"
           },
           [
            "Добавить в корзину"
           ]
          ],
          [
           "p",
           {
            "id": "shop-status",
            "class": "status",
            "role": "status"
           },
           []
          ]
         ]
        ]
       ]
      ]
     ]
    ],
    "\n",
    [
     "div",
     {
      "class": "visual"
     },
     [
      [
       "@",
       "art"
      ],
      [
       "p",
       {
        "aria-hidden": "true"
       },
       [
        "LIME CURRENT"
       ]
      ]
     ]
    ],
    "\n"
   ]
  ],
  "\n",
  [
   "section",
   {
    "id": "bag",
    "class": "bag"
   },
   [
    [
     "h2",
     {},
     [
      "Корзина"
     ]
    ],
    [
     "p",
     {
      "class": "subtle"
     },
     [
      [
       "@",
       "bag-note"
      ]
     ]
    ],
    "\n",
    [
     "p",
     {
      "id": "bag-empty"
     },
     [
      "Корзина пуста."
     ]
    ],
    [
     "ul",
     {
      "id": "items"
     },
     []
    ],
    [
     "p",
     {},
     [
      "Итого ",
      [
       "output",
       {
        "id": "total"
       },
       [
        "0 ₽"
       ]
      ]
     ]
    ],
    [
     "@",
     "order"
    ]
   ]
  ],
  "\n"
 ]
};
