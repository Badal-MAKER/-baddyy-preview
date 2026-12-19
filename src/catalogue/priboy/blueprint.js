export const blueprint = {
 "blocks": {
  "header": {
   "tag": "header",
   "attrs": {
    "id": "top"
   },
   "children": [
    {
     "tag": "div",
     "attrs": {
      "class": "wrap nav"
     },
     "children": [
      {
       "tag": "a",
       "attrs": {
        "href": "#top",
        "class": "logo",
        "aria-label": "Прибой — на главную"
       },
       "children": [
        {
         "tag": "span",
         "attrs": {
          "class": "logo-mark",
          "aria-hidden": "true"
         },
         "children": []
        },
        "Прибой"
       ]
      },
      {
       "tag": "nav",
       "attrs": {
        "class": "nav-links",
        "aria-label": "Основная навигация"
       },
       "children": [
        {
         "tag": "a",
         "attrs": {
          "href": "#catch"
         },
         "children": [
          "Улов дня"
         ]
        },
        {
         "tag": "a",
         "attrs": {
          "href": "#menu"
         },
         "children": [
          "Меню"
         ]
        },
        {
         "tag": "a",
         "attrs": {
          "href": "#events"
         },
         "children": [
          "События"
         ]
        },
        {
         "tag": "a",
         "attrs": {
          "href": "#gift"
         },
         "children": [
          "Сертификаты"
         ]
        },
        {
         "tag": "a",
         "attrs": {
          "href": "#contacts"
         },
         "children": [
          "Контакты"
         ]
        }
       ]
      },
      {
       "tag": "span",
       "attrs": {
        "class": "status",
        "id": "status",
        "role": "status"
       },
       "children": [
        {
         "tag": "span",
         "attrs": {
          "class": "dot",
          "aria-hidden": "true"
         },
         "children": []
        },
        {
         "tag": "span",
         "attrs": {
          "id": "statusText"
         },
         "children": [
          "Открыто"
         ]
        }
       ]
      },
      {
       "tag": "button",
       "attrs": {
        "class": "btn btn-ink nav-cta",
        "data-book": ""
       },
       "children": [
        "Забронировать"
       ]
      }
     ]
    }
   ]
  },
  "hero": {
   "tag": "section",
   "attrs": {
    "class": "hero",
    "aria-labelledby": "hero-title"
   },
   "children": [
    {
     "tag": "div",
     "attrs": {
      "class": "wrap"
     },
     "children": [
      {
       "tag": "div",
       "attrs": {
        "class": "hero-media"
       },
       "children": [
        {
         "tag": "img",
         "attrs": {
          "src": "./photos/hero.webp",
          "alt": "Свежие устрицы на колотом льду с лимоном"
         },
         "children": []
        },
        {
         "tag": "div",
         "attrs": {
          "class": "hero-copy"
         },
         "children": [
          {
           "tag": "span",
           "attrs": {
            "class": "eyebrow"
           },
           "children": [
            "Рыба и морепродукты на углях · Санкт-Петербург"
           ]
          },
          {
           "tag": "h1",
           "attrs": {
            "id": "hero-title"
           },
           "children": [
            "Море, которое приехало ",
            {
             "tag": "em",
             "attrs": {},
             "children": [
              "сегодня утром"
             ]
            }
           ]
          },
          {
           "tag": "p",
           "attrs": {},
           "children": [
            "Каждое утро шеф выбирает улов на рынке и с лодок Баренцева моря. Что не продали к вечеру — не подаём завтра."
           ]
          },
          {
           "tag": "div",
           "attrs": {
            "class": "hero-actions"
           },
           "children": [
            {
             "tag": "button",
             "attrs": {
              "class": "btn btn-lemon",
              "data-book": ""
             },
             "children": [
              "Забронировать стол"
             ]
            },
            {
             "tag": "a",
             "attrs": {
              "href": "#menu",
              "class": "btn btn-ghost-dark"
             },
             "children": [
              "Смотреть меню"
             ]
            }
           ]
          }
         ]
        }
       ]
      }
     ]
    }
   ]
  },
  "quick": {
   "tag": "div",
   "attrs": {
    "class": "wrap"
   },
   "children": [
    {
     "tag": "form",
     "attrs": {
      "class": "bookbar",
      "id": "quickBook",
      "aria-label": "Быстрое бронирование"
     },
     "children": [
      {
       "tag": "div",
       "attrs": {
        "class": "field"
       },
       "children": [
        {
         "tag": "label",
         "attrs": {
          "for": "qbDate"
         },
         "children": [
          "Дата"
         ]
        },
        {
         "tag": "select",
         "attrs": {
          "id": "qbDate"
         },
         "children": []
        }
       ]
      },
      {
       "tag": "div",
       "attrs": {
        "class": "field"
       },
       "children": [
        {
         "tag": "label",
         "attrs": {
          "for": "qbGuests"
         },
         "children": [
          "Гостей"
         ]
        },
        {
         "tag": "select",
         "attrs": {
          "id": "qbGuests"
         },
         "children": [
          {
           "tag": "option",
           "attrs": {},
           "children": [
            "1"
           ]
          },
          {
           "tag": "option",
           "attrs": {
            "selected": ""
           },
           "children": [
            "2"
           ]
          },
          {
           "tag": "option",
           "attrs": {},
           "children": [
            "3"
           ]
          },
          {
           "tag": "option",
           "attrs": {},
           "children": [
            "4"
           ]
          },
          {
           "tag": "option",
           "attrs": {},
           "children": [
            "5"
           ]
          },
          {
           "tag": "option",
           "attrs": {},
           "children": [
            "6"
           ]
          },
          {
           "tag": "option",
           "attrs": {},
           "children": [
            "7"
           ]
          },
          {
           "tag": "option",
           "attrs": {},
           "children": [
            "8"
           ]
          }
         ]
        }
       ]
      },
      {
       "tag": "div",
       "attrs": {
        "class": "field"
       },
       "children": [
        {
         "tag": "label",
         "attrs": {
          "for": "qbTime"
         },
         "children": [
          "Время"
         ]
        },
        {
         "tag": "select",
         "attrs": {
          "id": "qbTime"
         },
         "children": [
          {
           "tag": "option",
           "attrs": {},
           "children": [
            "18:00"
           ]
          },
          {
           "tag": "option",
           "attrs": {},
           "children": [
            "18:30"
           ]
          },
          {
           "tag": "option",
           "attrs": {
            "selected": ""
           },
           "children": [
            "19:00"
           ]
          },
          {
           "tag": "option",
           "attrs": {},
           "children": [
            "19:30"
           ]
          },
          {
           "tag": "option",
           "attrs": {},
           "children": [
            "20:00"
           ]
          },
          {
           "tag": "option",
           "attrs": {},
           "children": [
            "20:30"
           ]
          },
          {
           "tag": "option",
           "attrs": {},
           "children": [
            "21:00"
           ]
          }
         ]
        }
       ]
      },
      {
       "tag": "button",
       "attrs": {
        "type": "submit",
        "class": "btn btn-ink"
       },
       "children": [
        "Найти стол"
       ]
      }
     ]
    }
   ]
  },
  "catch": {
   "tag": "div",
   "attrs": {
    "class": "wrap"
   },
   "children": [
    {
     "tag": "div",
     "attrs": {
      "class": "catch reveal",
      "id": "catch",
      "aria-labelledby": "catch-title"
     },
     "children": [
      {
       "tag": "div",
       "attrs": {
        "class": "catch-head"
       },
       "children": [
        {
         "tag": "span",
         "attrs": {
          "class": "eyebrow"
         },
         "children": [
          "Доска улова · обновляется ежедневно"
         ]
        },
        {
         "tag": "h2",
         "attrs": {
          "id": "catch-title"
         },
         "children": [
          "Что сегодня на льду"
         ]
        },
        {
         "tag": "p",
         "attrs": {
          "class": "catch-meta",
          "id": "catchDate"
         },
         "children": [
          "Обновлено сегодня в 07:40 · шеф Артём Волков"
         ]
        }
       ]
      },
      {
       "tag": "div",
       "attrs": {
        "class": "board",
        "role": "list"
       },
       "children": [
        {
         "tag": "div",
         "attrs": {
          "class": "board-row",
          "role": "listitem"
         },
         "children": [
          {
           "tag": "div",
           "attrs": {},
           "children": [
            {
             "tag": "div",
             "attrs": {
              "class": "board-name"
             },
             "children": [
              "Камчатский краб"
             ]
            },
            {
             "tag": "div",
             "attrs": {
              "class": "board-origin"
             },
             "children": [
              "Охотское море · живой"
             ]
            }
           ]
          },
          {
           "tag": "div",
           "attrs": {
            "class": "board-left"
           },
           "children": [
            {
             "tag": "span",
             "attrs": {
              "class": "meter"
             },
             "children": [
              {
               "tag": "span",
               "attrs": {
                "style": "--v:.35"
               },
               "children": []
              }
             ]
            },
            {
             "tag": "span",
             "attrs": {
              "class": "low"
             },
             "children": [
              "осталось 4 шт"
             ]
            }
           ]
          },
          {
           "tag": "div",
           "attrs": {
            "class": "board-price"
           },
           "children": [
            "2 900 ₽ / 100 г"
           ]
          }
         ]
        },
        {
         "tag": "div",
         "attrs": {
          "class": "board-row",
          "role": "listitem"
         },
         "children": [
          {
           "tag": "div",
           "attrs": {},
           "children": [
            {
             "tag": "div",
             "attrs": {
              "class": "board-name"
             },
             "children": [
              "Устрицы Гилардо"
             ]
            },
            {
             "tag": "div",
             "attrs": {
              "class": "board-origin"
             },
             "children": [
              "Бретань · №2"
             ]
            }
           ]
          },
          {
           "tag": "div",
           "attrs": {
            "class": "board-left"
           },
           "children": [
            {
             "tag": "span",
             "attrs": {
              "class": "meter"
             },
             "children": [
              {
               "tag": "span",
               "attrs": {
                "style": "--v:.7"
               },
               "children": []
              }
             ]
            },
            {
             "tag": "span",
             "attrs": {},
             "children": [
              "36 шт"
             ]
            }
           ]
          },
          {
           "tag": "div",
           "attrs": {
            "class": "board-price"
           },
           "children": [
            "690 ₽ / шт"
           ]
          }
         ]
        },
        {
         "tag": "div",
         "attrs": {
          "class": "board-row",
          "role": "listitem"
         },
         "children": [
          {
           "tag": "div",
           "attrs": {},
           "children": [
            {
             "tag": "div",
             "attrs": {
              "class": "board-name"
             },
             "children": [
              "Морской гребешок"
             ]
            },
            {
             "tag": "div",
             "attrs": {
              "class": "board-origin"
             },
             "children": [
              "Мурманск · ныряльщики"
             ]
            }
           ]
          },
          {
           "tag": "div",
           "attrs": {
            "class": "board-left"
           },
           "children": [
            {
             "tag": "span",
             "attrs": {
              "class": "meter"
             },
             "children": [
              {
               "tag": "span",
               "attrs": {
                "style": "--v:.55"
               },
               "children": []
              }
             ]
            },
            {
             "tag": "span",
             "attrs": {},
             "children": [
              "2,1 кг"
             ]
            }
           ]
          },
          {
           "tag": "div",
           "attrs": {
            "class": "board-price"
           },
           "children": [
            "540 ₽ / шт"
           ]
          }
         ]
        },
        {
         "tag": "div",
         "attrs": {
          "class": "board-row",
          "role": "listitem"
         },
         "children": [
          {
           "tag": "div",
           "attrs": {},
           "children": [
            {
             "tag": "div",
             "attrs": {
              "class": "board-name"
             },
             "children": [
              "Сибас целиком"
             ]
            },
            {
             "tag": "div",
             "attrs": {
              "class": "board-origin"
             },
             "children": [
              "Турция · дикий"
             ]
            }
           ]
          },
          {
           "tag": "div",
           "attrs": {
            "class": "board-left"
           },
           "children": [
            {
             "tag": "span",
             "attrs": {
              "class": "meter"
             },
             "children": [
              {
               "tag": "span",
               "attrs": {
                "style": "--v:.85"
               },
               "children": []
              }
             ]
            },
            {
             "tag": "span",
             "attrs": {},
             "children": [
              "12 рыб"
             ]
            }
           ]
          },
          {
           "tag": "div",
           "attrs": {
            "class": "board-price"
           },
           "children": [
            "3 400 ₽"
           ]
          }
         ]
        }
       ]
      }
     ]
    }
   ]
  },
  "menu": {
   "tag": "section",
   "attrs": {
    "id": "menu",
    "aria-labelledby": "menu-title"
   },
   "children": [
    {
     "tag": "div",
     "attrs": {
      "class": "wrap menu-grid"
     },
     "children": [
      {
       "tag": "div",
       "attrs": {},
       "children": [
        {
         "tag": "div",
         "attrs": {
          "class": "sec-head reveal"
         },
         "children": [
          {
           "tag": "span",
           "attrs": {
            "class": "eyebrow"
           },
           "children": [
            "Меню"
           ]
          },
          {
           "tag": "h2",
           "attrs": {
            "id": "menu-title"
           },
           "children": [
            "Короткое меню. Длинная память."
           ]
          },
          {
           "tag": "p",
           "attrs": {
            "class": "lead"
           },
           "children": [
            "Двадцать позиций, которые меняются вместе с сезоном. Отметьте ограничения — покажем только подходящее."
           ]
          }
         ]
        },
        {
         "tag": "div",
         "attrs": {
          "class": "tabs",
          "role": "tablist",
          "aria-label": "Разделы меню"
         },
         "children": [
          {
           "tag": "button",
           "attrs": {
            "class": "tab",
            "role": "tab",
            "aria-selected": "true",
            "data-cat": "raw"
           },
           "children": [
            "Сырое"
           ]
          },
          {
           "tag": "button",
           "attrs": {
            "class": "tab",
            "role": "tab",
            "aria-selected": "false",
            "data-cat": "hot"
           },
           "children": [
            "Горячее"
           ]
          },
          {
           "tag": "button",
           "attrs": {
            "class": "tab",
            "role": "tab",
            "aria-selected": "false",
            "data-cat": "grill"
           },
           "children": [
            "Угли"
           ]
          },
          {
           "tag": "button",
           "attrs": {
            "class": "tab",
            "role": "tab",
            "aria-selected": "false",
            "data-cat": "sweet"
           },
           "children": [
            "Десерты"
           ]
          }
         ]
        },
        {
         "tag": "div",
         "attrs": {
          "class": "filters",
          "aria-label": "Фильтры"
         },
         "children": [
          {
           "tag": "button",
           "attrs": {
            "class": "chip",
            "aria-pressed": "false",
            "data-filter": "gf"
           },
           "children": [
            "Без глютена"
           ]
          },
          {
           "tag": "button",
           "attrs": {
            "class": "chip",
            "aria-pressed": "false",
            "data-filter": "nd"
           },
           "children": [
            "Без лактозы"
           ]
          },
          {
           "tag": "button",
           "attrs": {
            "class": "chip",
            "aria-pressed": "false",
            "data-filter": "light"
           },
           "children": [
            "До 400 ккал"
           ]
          }
         ]
        },
        {
         "tag": "div",
         "attrs": {
          "class": "menu-list",
          "id": "menuList",
          "role": "tabpanel",
          "aria-live": "polite"
         },
         "children": []
        },
        {
         "tag": "p",
         "attrs": {
          "class": "menu-empty",
          "id": "menuEmpty"
         },
         "children": [
          "Под эти фильтры сегодня ничего нет — официант подскажет, что можно адаптировать."
         ]
        },
        {
         "tag": "div",
         "attrs": {
          "class": "menu-foot"
         },
         "children": [
          {
           "tag": "a",
           "attrs": {
            "href": "#",
            "class": "btn btn-ghost"
           },
           "children": [
            "Винная карта · PDF"
           ]
          },
          {
           "tag": "a",
           "attrs": {
            "href": "#",
            "class": "btn btn-ghost"
           },
           "children": [
            "Доставка"
           ]
          }
         ]
        }
       ]
      },
      {
       "tag": "div",
       "attrs": {
        "class": "plates reveal"
       },
       "children": [
        {
         "tag": "figure",
         "attrs": {
          "class": "plate"
         },
         "children": [
          {
           "tag": "img",
           "attrs": {
            "src": "./photos/dish-1.webp",
            "alt": "Сибас на углях с печёным пореем и бёр-бланом"
           },
           "children": []
          },
          {
           "tag": "figcaption",
           "attrs": {},
           "children": [
            "Сибас на углях"
           ]
          }
         ]
        },
        {
         "tag": "figure",
         "attrs": {
          "class": "plate"
         },
         "children": [
          {
           "tag": "img",
           "attrs": {
            "src": "./photos/dish-2.webp",
            "alt": "Крудо из гребешка с цитрусами и зеленью"
           },
           "children": []
          },
          {
           "tag": "figcaption",
           "attrs": {},
           "children": [
            "Крудо из гребешка"
           ]
          }
         ]
        }
       ]
      }
     ]
    }
   ]
  },
  "chef": {
   "tag": "section",
   "attrs": {
    "aria-labelledby": "chef-title",
    "style": "padding-top:0"
   },
   "children": [
    {
     "tag": "div",
     "attrs": {
      "class": "wrap chef"
     },
     "children": [
      {
       "tag": "div",
       "attrs": {
        "class": "chef-img reveal"
       },
       "children": [
        {
         "tag": "img",
         "attrs": {
          "src": "./photos/chef.webp",
          "alt": "Шеф Артём Волков собирает блюдо на раздаче",
          "loading": "lazy"
         },
         "children": []
        }
       ]
      },
      {
       "tag": "div",
       "attrs": {
        "class": "reveal"
       },
       "children": [
        {
         "tag": "span",
         "attrs": {
          "class": "eyebrow",
          "id": "chef-title"
         },
         "children": [
          "Шеф"
         ]
        },
        {
         "tag": "blockquote",
         "attrs": {
          "style": "margin-top:16px"
         },
         "children": [
          "«Я не придумываю блюда. Я жду, что привезёт море, и стараюсь ему не мешать»."
         ]
        },
        {
         "tag": "div",
         "attrs": {
          "class": "sign"
         },
         "children": [
          {
           "tag": "b",
           "attrs": {},
           "children": [
            "Артём Волков"
           ]
          },
          {
           "tag": "span",
           "attrs": {},
           "children": [
            "Шеф и сооснователь. 12 лет в Сан-Себастьяне и Копенгагене"
           ]
          }
         ]
        },
        {
         "tag": "ul",
         "attrs": {
          "class": "facts"
         },
         "children": [
          {
           "tag": "li",
           "attrs": {},
           "children": [
            {
             "tag": "span",
             "attrs": {},
             "children": [
              "Поставщиков"
             ]
            },
            {
             "tag": "span",
             "attrs": {},
             "children": [
              "9 рыбаков и 2 фермы"
             ]
            }
           ]
          },
          {
           "tag": "li",
           "attrs": {},
           "children": [
            {
             "tag": "span",
             "attrs": {},
             "children": [
              "От лодки до тарелки"
             ]
            },
            {
             "tag": "span",
             "attrs": {},
             "children": [
              "меньше 36 часов"
             ]
            }
           ]
          },
          {
           "tag": "li",
           "attrs": {},
           "children": [
            {
             "tag": "span",
             "attrs": {},
             "children": [
              "Признание"
             ]
            },
            {
             "tag": "span",
             "attrs": {},
             "children": [
              "Гид Мишлен 2025 · Bib Gourmand"
             ]
            }
           ]
          }
         ]
        }
       ]
      }
     ]
    }
   ]
  },
  "interior": {
   "tag": "section",
   "attrs": {
    "style": "padding-top:0",
    "aria-labelledby": "interior-title"
   },
   "children": [
    {
     "tag": "div",
     "attrs": {
      "class": "wrap"
     },
     "children": [
      {
       "tag": "div",
       "attrs": {
        "class": "interior reveal"
       },
       "children": [
        {
         "tag": "img",
         "attrs": {
          "src": "./photos/interior.webp",
          "alt": "Зал ресторана с высокими окнами на канал, бархатные диваны и мраморные столы",
          "loading": "lazy"
         },
         "children": []
        },
        {
         "tag": "div",
         "attrs": {
          "class": "interior-copy"
         },
         "children": [
          {
           "tag": "span",
           "attrs": {
            "class": "eyebrow",
            "style": "color:var(--lemon)"
           },
           "children": [
            "Зал на 64 места"
           ]
          },
          {
           "tag": "h2",
           "attrs": {
            "id": "interior-title"
           },
           "children": [
            "Окна на Мойку и стол у открытой кухни"
           ]
          },
          {
           "tag": "p",
           "attrs": {},
           "children": [
            "Попросите место у окна или за шеф-стойкой — отметим пожелание при бронировании."
           ]
          }
         ]
        }
       ]
      }
     ]
    }
   ]
  },
  "events": {
   "tag": "section",
   "attrs": {
    "id": "events",
    "aria-labelledby": "events-title",
    "style": "padding-top:0"
   },
   "children": [
    {
     "tag": "div",
     "attrs": {
      "class": "wrap"
     },
     "children": [
      {
       "tag": "div",
       "attrs": {
        "class": "sec-head reveal"
       },
       "children": [
        {
         "tag": "span",
         "attrs": {
          "class": "eyebrow"
         },
         "children": [
          "События и закрытые ужины"
         ]
        },
        {
         "tag": "h2",
         "attrs": {
          "id": "events-title"
         },
         "children": [
          "Для тех, кто приходит компанией"
         ]
        }
       ]
      },
      {
       "tag": "div",
       "attrs": {
        "class": "events"
       },
       "children": [
        {
         "tag": "article",
         "attrs": {
          "class": "event reveal"
         },
         "children": [
          {
           "tag": "span",
           "attrs": {
            "class": "tag sig",
            "style": "align-self:flex-start"
           },
           "children": [
            "Каждый четверг"
           ]
          },
          {
           "tag": "h3",
           "attrs": {},
           "children": [
            "Шеф-стол на 8 гостей"
           ]
          },
          {
           "tag": "p",
           "attrs": {},
           "children": [
            "Семь подач у открытой кухни. Шеф рассказывает про каждую рыбу и даёт попробовать заготовки."
           ]
          },
          {
           "tag": "div",
           "attrs": {
            "class": "event-meta"
           },
           "children": [
            {
             "tag": "span",
             "attrs": {},
             "children": [
              "9 500 ₽ / гость"
             ]
            },
            {
             "tag": "span",
             "attrs": {},
             "children": [
              "3 часа"
             ]
            }
           ]
          },
          {
           "tag": "button",
           "attrs": {
            "class": "btn btn-ink",
            "data-book": "",
            "data-note": "Шеф-стол"
           },
           "children": [
            "Записаться"
           ]
          }
         ]
        },
        {
         "tag": "article",
         "attrs": {
          "class": "event reveal"
         },
         "children": [
          {
           "tag": "span",
           "attrs": {
            "class": "tag",
            "style": "align-self:flex-start"
           },
           "children": [
            "По запросу"
           ]
          },
          {
           "tag": "h3",
           "attrs": {},
           "children": [
            "Банкет до 64 гостей"
           ]
          },
          {
           "tag": "p",
           "attrs": {},
           "children": [
            "Полный выкуп зала, сет-меню от шефа, сомелье и отдельный координатор вечера."
           ]
          },
          {
           "tag": "div",
           "attrs": {
            "class": "event-meta"
           },
           "children": [
            {
             "tag": "span",
             "attrs": {},
             "children": [
              "от 6 000 ₽ / гость"
             ]
            }
           ]
          },
          {
           "tag": "button",
           "attrs": {
            "class": "btn btn-ghost",
            "data-book": "",
            "data-note": "Банкет"
           },
           "children": [
            "Обсудить"
           ]
          }
         ]
        },
        {
         "tag": "article",
         "attrs": {
          "class": "event reveal"
         },
         "children": [
          {
           "tag": "span",
           "attrs": {
            "class": "tag",
            "style": "align-self:flex-start"
           },
           "children": [
            "Сб · 14 декабря"
           ]
          },
          {
           "tag": "h3",
           "attrs": {},
           "children": [
            "Устричный бар и шампанское"
           ]
          },
          {
           "tag": "p",
           "attrs": {},
           "children": [
            "Шесть сортов устриц, три дома шампанского и живой джаз. Мест: 40."
           ]
          },
          {
           "tag": "div",
           "attrs": {
            "class": "event-meta"
           },
           "children": [
            {
             "tag": "span",
             "attrs": {},
             "children": [
              "5 900 ₽"
             ]
            },
            {
             "tag": "span",
             "attrs": {
              "class": "low",
              "style": "color:var(--ink)"
             },
             "children": [
              "осталось 11 мест"
             ]
            }
           ]
          },
          {
           "tag": "button",
           "attrs": {
            "class": "btn btn-ghost",
            "data-book": "",
            "data-note": "Устричный вечер"
           },
           "children": [
            "Купить билет"
           ]
          }
         ]
        }
       ]
      }
     ]
    }
   ]
  },
  "reviews": {
   "tag": "section",
   "attrs": {
    "aria-labelledby": "reviews-title",
    "style": "padding-top:0"
   },
   "children": [
    {
     "tag": "div",
     "attrs": {
      "class": "wrap"
     },
     "children": [
      {
       "tag": "div",
       "attrs": {
        "class": "sec-head reveal"
       },
       "children": [
        {
         "tag": "span",
         "attrs": {
          "class": "eyebrow"
         },
         "children": [
          "Отзывы"
         ]
        },
        {
         "tag": "h2",
         "attrs": {
          "id": "reviews-title"
         },
         "children": [
          "Гости возвращаются"
         ]
        }
       ]
      },
      {
       "tag": "div",
       "attrs": {
        "class": "rating"
       },
       "children": [
        {
         "tag": "div",
         "attrs": {
          "class": "rate"
         },
         "children": [
          {
           "tag": "b",
           "attrs": {},
           "children": [
            "4,9"
           ]
          },
          {
           "tag": "span",
           "attrs": {},
           "children": [
            "Яндекс Карты · 2 140 отзывов"
           ]
          }
         ]
        },
        {
         "tag": "div",
         "attrs": {
          "class": "rate"
         },
         "children": [
          {
           "tag": "b",
           "attrs": {},
           "children": [
            "4,8"
           ]
          },
          {
           "tag": "span",
           "attrs": {},
           "children": [
            "2ГИС · 860 отзывов"
           ]
          }
         ]
        }
       ]
      },
      {
       "tag": "div",
       "attrs": {
        "class": "reviews"
       },
       "children": [
        {
         "tag": "figure",
         "attrs": {
          "class": "review"
         },
         "children": [
          {
           "tag": "span",
           "attrs": {
            "class": "stars",
            "aria-label": "5 из 5"
           },
           "children": [
            "★★★★★"
           ]
          },
          {
           "tag": "p",
           "attrs": {},
           "children": [
            "Лучший краб в городе, и это без преувеличения. Официант честно сказал, что сибас закончился, и предложил камбалу — не пожалели."
           ]
          },
          {
           "tag": "footer",
           "attrs": {},
           "children": [
            "Ольга М. · ноябрь"
           ]
          }
         ]
        },
        {
         "tag": "figure",
         "attrs": {
          "class": "review"
         },
         "children": [
          {
           "tag": "span",
           "attrs": {
            "class": "stars",
            "aria-label": "5 из 5"
           },
           "children": [
            "★★★★★"
           ]
          },
          {
           "tag": "p",
           "attrs": {},
           "children": [
            "Забронировали за минуту с телефона, стол у окна был готов. Шеф-стол — отдельный жанр, рекомендую на годовщину."
           ]
          },
          {
           "tag": "footer",
           "attrs": {},
           "children": [
            "Дмитрий К. · октябрь"
           ]
          }
         ]
        },
        {
         "tag": "figure",
         "attrs": {
          "class": "review"
         },
         "children": [
          {
           "tag": "span",
           "attrs": {
            "class": "stars",
            "aria-label": "5 из 5"
           },
           "children": [
            "★★★★★"
           ]
          },
          {
           "tag": "p",
           "attrs": {},
           "children": [
            "Провели корпоратив на 40 человек. Координатор взяла на себя всё, от меню до рассадки. Коллеги до сих пор вспоминают."
           ]
          },
          {
           "tag": "footer",
           "attrs": {},
           "children": [
            "Анна, HR-директор · сентябрь"
           ]
          }
         ]
        }
       ]
      }
     ]
    }
   ]
  },
  "gift": {
   "tag": "section",
   "attrs": {
    "id": "gift",
    "aria-labelledby": "gift-title",
    "style": "padding-top:0"
   },
   "children": [
    {
     "tag": "div",
     "attrs": {
      "class": "wrap"
     },
     "children": [
      {
       "tag": "div",
       "attrs": {
        "class": "gift reveal"
       },
       "children": [
        {
         "tag": "div",
         "attrs": {},
         "children": [
          {
           "tag": "span",
           "attrs": {
            "class": "eyebrow",
            "style": "color:rgba(15,39,51,.7)"
           },
           "children": [
            "Подарочный сертификат"
           ]
          },
          {
           "tag": "h2",
           "attrs": {
            "id": "gift-title",
            "style": "margin-top:10px"
           },
           "children": [
            "Подарите ужин у моря"
           ]
          },
          {
           "tag": "p",
           "attrs": {
            "style": "margin-top:10px"
           },
           "children": [
            "Электронный сертификат придёт на почту за минуту. Действует 12 месяцев."
           ]
          }
         ]
        },
        {
         "tag": "div",
         "attrs": {
          "style": "display:flex;flex-direction:column;gap:14px"
         },
         "children": [
          {
           "tag": "div",
           "attrs": {
            "class": "amounts",
            "role": "group",
            "aria-label": "Номинал"
           },
           "children": [
            {
             "tag": "button",
             "attrs": {
              "class": "amount",
              "aria-pressed": "false",
              "data-amount": "5000"
             },
             "children": [
              "5 000 ₽"
             ]
            },
            {
             "tag": "button",
             "attrs": {
              "class": "amount",
              "aria-pressed": "true",
              "data-amount": "10000"
             },
             "children": [
              "10 000 ₽"
             ]
            },
            {
             "tag": "button",
             "attrs": {
              "class": "amount",
              "aria-pressed": "false",
              "data-amount": "20000"
             },
             "children": [
              "20 000 ₽"
             ]
            }
           ]
          },
          {
           "tag": "button",
           "attrs": {
            "class": "btn btn-ink",
            "id": "giftBtn",
            "style": "align-self:flex-start"
           },
           "children": [
            "Купить за 10 000 ₽"
           ]
          }
         ]
        }
       ]
      }
     ]
    }
   ]
  },
  "contacts": {
   "tag": "section",
   "attrs": {
    "id": "contacts",
    "aria-labelledby": "contacts-title",
    "style": "padding-top:0"
   },
   "children": [
    {
     "tag": "div",
     "attrs": {
      "class": "wrap contact"
     },
     "children": [
      {
       "tag": "div",
       "attrs": {
        "class": "reveal"
       },
       "children": [
        {
         "tag": "div",
         "attrs": {
          "class": "sec-head"
         },
         "children": [
          {
           "tag": "span",
           "attrs": {
            "class": "eyebrow"
           },
           "children": [
            "Как нас найти"
           ]
          },
          {
           "tag": "h2",
           "attrs": {
            "id": "contacts-title"
           },
           "children": [
            "Набережная Мойки, 12"
           ]
          },
          {
           "tag": "p",
           "attrs": {
            "class": "lead"
           },
           "children": [
            "5 минут пешком от Дворцовой площади. Парковка у входа — по брони."
           ]
          }
         ]
        },
        {
         "tag": "ul",
         "attrs": {
          "class": "hours",
          "id": "hours",
          "aria-label": "Часы работы"
         },
         "children": [
          {
           "tag": "li",
           "attrs": {
            "data-d": "1"
           },
           "children": [
            {
             "tag": "span",
             "attrs": {},
             "children": [
              "Понедельник"
             ]
            },
            {
             "tag": "span",
             "attrs": {},
             "children": [
              "12:00 — 23:00"
             ]
            }
           ]
          },
          {
           "tag": "li",
           "attrs": {
            "data-d": "2"
           },
           "children": [
            {
             "tag": "span",
             "attrs": {},
             "children": [
              "Вторник"
             ]
            },
            {
             "tag": "span",
             "attrs": {},
             "children": [
              "12:00 — 23:00"
             ]
            }
           ]
          },
          {
           "tag": "li",
           "attrs": {
            "data-d": "3"
           },
           "children": [
            {
             "tag": "span",
             "attrs": {},
             "children": [
              "Среда"
             ]
            },
            {
             "tag": "span",
             "attrs": {},
             "children": [
              "12:00 — 23:00"
             ]
            }
           ]
          },
          {
           "tag": "li",
           "attrs": {
            "data-d": "4"
           },
           "children": [
            {
             "tag": "span",
             "attrs": {},
             "children": [
              "Четверг"
             ]
            },
            {
             "tag": "span",
             "attrs": {},
             "children": [
              "12:00 — 00:00"
             ]
            }
           ]
          },
          {
           "tag": "li",
           "attrs": {
            "data-d": "5"
           },
           "children": [
            {
             "tag": "span",
             "attrs": {},
             "children": [
              "Пятница"
             ]
            },
            {
             "tag": "span",
             "attrs": {},
             "children": [
              "12:00 — 01:00"
             ]
            }
           ]
          },
          {
           "tag": "li",
           "attrs": {
            "data-d": "6"
           },
           "children": [
            {
             "tag": "span",
             "attrs": {},
             "children": [
              "Суббота"
             ]
            },
            {
             "tag": "span",
             "attrs": {},
             "children": [
              "11:00 — 01:00"
             ]
            }
           ]
          },
          {
           "tag": "li",
           "attrs": {
            "data-d": "0"
           },
           "children": [
            {
             "tag": "span",
             "attrs": {},
             "children": [
              "Воскресенье"
             ]
            },
            {
             "tag": "span",
             "attrs": {},
             "children": [
              "11:00 — 23:00"
             ]
            }
           ]
          }
         ]
        }
       ]
      },
      {
       "tag": "div",
       "attrs": {
        "class": "contact-card reveal"
       },
       "children": [
        {
         "tag": "span",
         "attrs": {
          "class": "eyebrow"
         },
         "children": [
          "Бронь и вопросы"
         ]
        },
        {
         "tag": "a",
         "attrs": {
          "href": "tel:+78120000000",
          "class": "big"
         },
         "children": [
          "+7 812 000-00-00"
         ]
        },
        {
         "tag": "p",
         "attrs": {
          "class": "lead",
          "style": "font-size:15px"
         },
         "children": [
          "Отвечаем с 10:00 до 23:00. Для группы больше 8 гостей лучше позвонить."
         ]
        },
        {
         "tag": "div",
         "attrs": {
          "class": "contact-actions"
         },
         "children": [
          {
           "tag": "a",
           "attrs": {
            "href": "#",
            "class": "btn btn-ink"
           },
           "children": [
            "Маршрут"
           ]
          },
          {
           "tag": "a",
           "attrs": {
            "href": "#",
            "class": "btn btn-ghost"
           },
           "children": [
            "Telegram"
           ]
          },
          {
           "tag": "a",
           "attrs": {
            "href": "#",
            "class": "btn btn-ghost"
           },
           "children": [
            "WhatsApp"
           ]
          }
         ]
        }
       ]
      }
     ]
    }
   ]
  },
  "faq": {
   "tag": "section",
   "attrs": {
    "aria-labelledby": "faq-title",
    "style": "padding-top:0"
   },
   "children": [
    {
     "tag": "div",
     "attrs": {
      "class": "wrap",
      "style": "max-width:860px"
     },
     "children": [
      {
       "tag": "div",
       "attrs": {
        "class": "sec-head reveal"
       },
       "children": [
        {
         "tag": "span",
         "attrs": {
          "class": "eyebrow"
         },
         "children": [
          "Частые вопросы"
         ]
        },
        {
         "tag": "h2",
         "attrs": {
          "id": "faq-title"
         },
         "children": [
          "Перед визитом"
         ]
        }
       ]
      },
      {
       "tag": "details",
       "attrs": {},
       "children": [
        {
         "tag": "summary",
         "attrs": {},
         "children": [
          "Есть ли дресс-код?"
         ]
        },
        {
         "tag": "p",
         "attrs": {},
         "children": [
          "Нет. Приходите так, как вам удобно — нам важнее хорошее настроение."
         ]
        }
       ]
      },
      {
       "tag": "details",
       "attrs": {},
       "children": [
        {
         "tag": "summary",
         "attrs": {},
         "children": [
          "Можно ли с детьми?"
         ]
        },
        {
         "tag": "p",
         "attrs": {},
         "children": [
          "Да. Есть детское меню, высокие стулья и раскраски про обитателей моря."
         ]
        }
       ]
      },
      {
       "tag": "details",
       "attrs": {},
       "children": [
        {
         "tag": "summary",
         "attrs": {},
         "children": [
          "Сколько держится бронь?"
         ]
        },
        {
         "tag": "p",
         "attrs": {},
         "children": [
          "15 минут. Если опаздываете — напишите в Telegram, постараемся сохранить стол."
         ]
        }
       ]
      },
      {
       "tag": "details",
       "attrs": {},
       "children": [
        {
         "tag": "summary",
         "attrs": {},
         "children": [
          "Учитываете аллергии?"
         ]
        },
        {
         "tag": "p",
         "attrs": {},
         "children": [
          "Да. Отметьте аллергию при бронировании, и кухня подготовит отдельную посуду и заготовки."
         ]
        }
       ]
      }
     ]
    }
   ]
  },
  "footer": {
   "tag": "footer",
   "attrs": {
    "class": "site-footer"
   },
   "children": [
    {
     "tag": "div",
     "attrs": {
      "class": "wrap foot"
     },
     "children": [
      {
       "tag": "h2",
       "attrs": {},
       "children": [
        "До встречи у моря"
       ]
      },
      {
       "tag": "form",
       "attrs": {
        "class": "subscribe"
       },
       "children": [
        {
         "tag": "label",
         "attrs": {
          "for": "email",
          "class": "sr-only"
         },
         "children": [
          "Email"
         ]
        },
        {
         "tag": "input",
         "attrs": {
          "id": "email",
          "type": "email",
          "placeholder": "Email — пришлём приглашения на события",
          "required": ""
         },
         "children": []
        },
        {
         "tag": "button",
         "attrs": {
          "class": "btn btn-lemon",
          "type": "submit"
         },
         "children": [
          "Подписаться"
         ]
        }
       ]
      },
      {
       "tag": "div",
       "attrs": {
        "class": "foot-cols"
       },
       "children": [
        {
         "tag": "div",
         "attrs": {},
         "children": [
          {
           "tag": "b",
           "attrs": {},
           "children": [
            "Ресторан"
           ]
          },
          {
           "tag": "a",
           "attrs": {
            "href": "#menu"
           },
           "children": [
            "Меню"
           ]
          },
          {
           "tag": "a",
           "attrs": {
            "href": "#catch"
           },
           "children": [
            "Улов дня"
           ]
          },
          {
           "tag": "a",
           "attrs": {
            "href": "#events"
           },
           "children": [
            "События"
           ]
          }
         ]
        },
        {
         "tag": "div",
         "attrs": {},
         "children": [
          {
           "tag": "b",
           "attrs": {},
           "children": [
            "Гостям"
           ]
          },
          {
           "tag": "a",
           "attrs": {
            "href": "#gift"
           },
           "children": [
            "Сертификаты"
           ]
          },
          {
           "tag": "a",
           "attrs": {
            "href": "#"
           },
           "children": [
            "Доставка"
           ]
          },
          {
           "tag": "a",
           "attrs": {
            "href": "#contacts"
           },
           "children": [
            "Контакты"
           ]
          }
         ]
        },
        {
         "tag": "div",
         "attrs": {},
         "children": [
          {
           "tag": "b",
           "attrs": {},
           "children": [
            "Соцсети"
           ]
          },
          {
           "tag": "a",
           "attrs": {
            "href": "#"
           },
           "children": [
            "Telegram"
           ]
          },
          {
           "tag": "a",
           "attrs": {
            "href": "#"
           },
           "children": [
            "VK"
           ]
          },
          {
           "tag": "a",
           "attrs": {
            "href": "#"
           },
           "children": [
            "Instagram*"
           ]
          }
         ]
        },
        {
         "tag": "div",
         "attrs": {},
         "children": [
          {
           "tag": "b",
           "attrs": {},
           "children": [
            "Команде"
           ]
          },
          {
           "tag": "a",
           "attrs": {
            "href": "#"
           },
           "children": [
            "Вакансии"
           ]
          },
          {
           "tag": "a",
           "attrs": {
            "href": "#"
           },
           "children": [
            "Поставщикам"
           ]
          },
          {
           "tag": "a",
           "attrs": {
            "href": "#"
           },
           "children": [
            "Пресса"
           ]
          }
         ]
        }
       ]
      },
      {
       "tag": "div",
       "attrs": {
        "class": "foot-bottom"
       },
       "children": [
        {
         "tag": "span",
         "attrs": {},
         "children": [
          "© 2026 Прибой. 18+"
         ]
        },
        {
         "tag": "span",
         "attrs": {},
         "children": [
          "Сделано на вашем конструкторе"
         ]
        }
       ]
      }
     ]
    }
   ]
  },
  "dock": {
   "tag": "div",
   "attrs": {
    "class": "dock",
    "role": "region",
    "aria-label": "Быстрые действия"
   },
   "children": [
    {
     "tag": "a",
     "attrs": {
      "href": "tel:+78120000000",
      "class": "btn btn-ghost",
      "aria-label": "Позвонить в ресторан"
     },
     "children": [
      "Позвонить"
     ]
    },
    {
     "tag": "button",
     "attrs": {
      "class": "btn btn-ink",
      "data-book": ""
     },
     "children": [
      "Забронировать стол"
     ]
    }
   ]
  },
  "booking": {
   "tag": "div",
   "attrs": {
    "id": "booking",
    "aria-hidden": "true"
   },
   "children": [
    {
     "tag": "div",
     "attrs": {
      "class": "sheet-bg",
      "data-close": ""
     },
     "children": []
    },
    {
     "tag": "div",
     "attrs": {
      "class": "sheet",
      "role": "dialog",
      "aria-modal": "true",
      "aria-labelledby": "sheet-title"
     },
     "children": [
      {
       "tag": "div",
       "attrs": {
        "class": "grab",
        "aria-hidden": "true"
       },
       "children": []
      },
      {
       "tag": "div",
       "attrs": {
        "class": "sheet-head"
       },
       "children": [
        {
         "tag": "h2",
         "attrs": {
          "id": "sheet-title"
         },
         "children": [
          "Бронь стола"
         ]
        },
        {
         "tag": "button",
         "attrs": {
          "class": "close",
          "data-close": "",
          "aria-label": "Закрыть"
         },
         "children": [
          "×"
         ]
        }
       ]
      },
      {
       "tag": "form",
       "attrs": {
        "id": "bookForm"
       },
       "children": [
        {
         "tag": "div",
         "attrs": {
          "class": "form-steps"
         },
         "children": [
          {
           "tag": "div",
           "attrs": {
            "class": "step"
           },
           "children": [
            {
             "tag": "span",
             "attrs": {
              "class": "step-title"
             },
             "children": [
              "Дата"
             ]
            },
            {
             "tag": "div",
             "attrs": {
              "class": "row-scroll",
              "id": "days",
              "role": "group",
              "aria-label": "Выберите дату"
             },
             "children": []
            }
           ]
          },
          {
           "tag": "div",
           "attrs": {
            "class": "step"
           },
           "children": [
            {
             "tag": "span",
             "attrs": {
              "class": "step-title"
             },
             "children": [
              "Время"
             ]
            },
            {
             "tag": "div",
             "attrs": {
              "class": "slots",
              "id": "slots",
              "role": "group",
              "aria-label": "Выберите время"
             },
             "children": []
            },
            {
             "tag": "span",
             "attrs": {
              "class": "hint"
             },
             "children": [
              "Зачёркнутые слоты уже заняты"
             ]
            }
           ]
          },
          {
           "tag": "div",
           "attrs": {
            "class": "step"
           },
           "children": [
            {
             "tag": "span",
             "attrs": {
              "class": "step-title"
             },
             "children": [
              "Гостей"
             ]
            },
            {
             "tag": "div",
             "attrs": {
              "class": "stepper"
             },
             "children": [
              {
               "tag": "button",
               "attrs": {
                "type": "button",
                "id": "minus",
                "aria-label": "Меньше гостей"
               },
               "children": [
                "−"
               ]
              },
              {
               "tag": "output",
               "attrs": {
                "id": "guests",
                "aria-live": "polite"
               },
               "children": [
                "2 гостя"
               ]
              },
              {
               "tag": "button",
               "attrs": {
                "type": "button",
                "id": "plus",
                "aria-label": "Больше гостей"
               },
               "children": [
                "+"
               ]
              }
             ]
            }
           ]
          },
          {
           "tag": "div",
           "attrs": {
            "class": "step"
           },
           "children": [
            {
             "tag": "span",
             "attrs": {
              "class": "step-title"
             },
             "children": [
              "Контакты"
             ]
            },
            {
             "tag": "label",
             "attrs": {
              "for": "bName",
              "class": "sr-only"
             },
             "children": [
              "Имя"
             ]
            },
            {
             "tag": "input",
             "attrs": {
              "class": "input",
              "id": "bName",
              "placeholder": "Имя",
              "autocomplete": "name",
              "required": ""
             },
             "children": []
            },
            {
             "tag": "label",
             "attrs": {
              "for": "bPhone",
              "class": "sr-only"
             },
             "children": [
              "Телефон"
             ]
            },
            {
             "tag": "input",
             "attrs": {
              "class": "input",
              "id": "bPhone",
              "type": "tel",
              "placeholder": "+7 900 000-00-00",
              "autocomplete": "tel",
              "inputmode": "tel",
              "required": ""
             },
             "children": []
            },
            {
             "tag": "label",
             "attrs": {
              "for": "bNote",
              "class": "sr-only"
             },
             "children": [
              "Пожелания"
             ]
            },
            {
             "tag": "textarea",
             "attrs": {
              "class": "input",
              "id": "bNote",
              "placeholder": "Пожелания: у окна, повод, аллергии"
             },
             "children": []
            }
           ]
          },
          {
           "tag": "button",
           "attrs": {
            "type": "submit",
            "class": "btn btn-ink",
            "style": "width:100%;min-height:54px"
           },
           "children": [
            "Подтвердить бронь"
           ]
          },
          {
           "tag": "p",
           "attrs": {
            "class": "hint",
            "style": "text-align:center;margin-top:10px"
           },
           "children": [
            "Подтвердим бронь звонком по указанному телефону."
           ]
          }
         ]
        },
        {
         "tag": "div",
         "attrs": {
          "class": "success",
          "role": "status"
         },
         "children": [
          {
           "tag": "div",
           "attrs": {
            "class": "tick",
            "aria-hidden": "true"
           },
           "children": [
            {
             "tag": "svg",
             "attrs": {
              "width": "28",
              "height": "28",
              "viewBox": "0 0 24 24",
              "fill": "none",
              "stroke": "#0F2733",
              "stroke-width": "2.5",
              "stroke-linecap": "round",
              "stroke-linejoin": "round"
             },
             "children": [
              {
               "tag": "path",
               "attrs": {
                "d": "M5 12l5 5L20 7"
               },
               "children": []
              }
             ]
            }
           ]
          },
          {
           "tag": "h3",
           "attrs": {},
           "children": [
            "Заявка на бронь принята"
           ]
          },
          {
           "tag": "p",
           "attrs": {
            "class": "lead",
            "style": "font-size:15px"
           },
           "children": [
            "Мы перезвоним, чтобы подтвердить стол."
           ]
          },
          {
           "tag": "div",
           "attrs": {
            "class": "summary",
            "id": "summary"
           },
           "children": []
          },
          {
           "tag": "button",
           "attrs": {
            "type": "button",
            "class": "btn btn-ghost",
            "data-close": "",
            "style": "width:100%"
           },
           "children": [
            "Готово"
           ]
          }
         ]
        }
       ]
      }
     ]
    }
   ]
  }
 },
 "menu": {
  "raw": [
   {
    "n": "Устрицы Гилардо",
    "d": "Миньонет с шалотом, лимон, ржаной хлеб на закваске",
    "p": "690 ₽ / шт",
    "t": [
     "gf",
     "nd",
     "light"
    ],
    "s": 1
   },
   {
    "n": "Крудо из гребешка",
    "d": "Юдзу, оливковое масло, укроп и солёный крыжовник",
    "p": "1 450 ₽",
    "t": [
     "gf",
     "nd",
     "light"
    ]
   },
   {
    "n": "Тартар из тунца",
    "d": "Копчёный желток, тапиока, чипсы из нори",
    "p": "1 290 ₽",
    "t": [
     "nd"
    ]
   },
   {
    "n": "Севиче из корюшки",
    "d": "Невская корюшка, лайм, кукуруза, кинза",
    "p": "890 ₽",
    "t": [
     "gf",
     "nd",
     "light"
    ]
   }
  ],
  "hot": [
   {
    "n": "Уха по-фински",
    "d": "Лосось, сливки, печёный картофель, укропное масло",
    "p": "790 ₽",
    "t": [
     "gf"
    ]
   },
   {
    "n": "Паста с крабом",
    "d": "Тальятелле ручной работы, биск, лимонная цедра",
    "p": "1 690 ₽",
    "t": [],
    "s": 1
   },
   {
    "n": "Мидии в сидре",
    "d": "Чеснок, фенхель, сливочное масло, хлеб на углях",
    "p": "1 190 ₽",
    "t": [
     "light"
    ]
   }
  ],
  "grill": [
   {
    "n": "Сибас целиком",
    "d": "На углях из берёзы, печёный порей, бёр-блан",
    "p": "3 400 ₽",
    "t": [
     "gf"
    ],
    "s": 1
   },
   {
    "n": "Камчатский краб",
    "d": "Фаланги на гриле, масло с водорослями",
    "p": "2 900 ₽ / 100 г",
    "t": [
     "gf"
    ]
   },
   {
    "n": "Осьминог",
    "d": "Копчёная паприка, печёный перец, айоли",
    "p": "2 290 ₽",
    "t": [
     "gf",
     "nd"
    ]
   }
  ],
  "sweet": [
   {
    "n": "Облепиха и белый шоколад",
    "d": "Мусс, щербет, хрустящая меренга",
    "p": "690 ₽",
    "t": [
     "gf"
    ]
   },
   {
    "n": "Солёная карамель и ржаной хлеб",
    "d": "Мороженое из ржаных сухарей, морская соль",
    "p": "590 ₽",
    "t": []
   }
  ]
 },
 "css": "\n  :root{\n    --ink:#0F2733;      /* primary: глубокая вода */\n    --salt:#F1F4F2;     /* фон: морская соль */\n    --oyster:#D5DCD8;   /* нейтраль: устричная раковина */\n    --paper:#FFFFFF;\n    --lemon:#E9C46A;    /* акцент: лимон */\n    --muted:rgba(15,39,51,.66);\n    --line:rgba(15,39,51,.12);\n    --radius:14px;\n    --serif:'Fraunces',Georgia,serif;\n    --sans:'Manrope',system-ui,sans-serif;\n  }\n  *{box-sizing:border-box;margin:0;padding:0}\n  html{scroll-behavior:smooth;background:var(--salt)}\n  body{font-family:var(--sans);color:var(--ink);background:var(--salt);font-size:16px;line-height:1.55;-webkit-font-smoothing:antialiased;padding-bottom:84px}\n  img{display:block;max-width:100%}\n  a{color:inherit}\n  button{font:inherit;color:inherit;cursor:pointer;border:0;background:none}\n  .wrap{width:100%;max-width:1200px;margin:0 auto;padding:0 20px}\n  .sr-only{position:absolute;width:1px;height:1px;overflow:hidden;clip:rect(0 0 0 0);white-space:nowrap}\n  :focus-visible{outline:2px solid var(--lemon);outline-offset:3px;border-radius:6px}\n  h1,h2,h3{font-family:var(--serif);font-weight:500;letter-spacing:-.02em;line-height:1.08;text-wrap:balance}\n  h2{font-size:clamp(32px,7vw,56px)}\n  .eyebrow{font-size:13px;font-weight:600;letter-spacing:.14em;text-transform:uppercase;color:var(--muted)}\n  .lead{color:var(--muted);font-size:17px;text-wrap:pretty}\n  section{padding:72px 0}\n  .btn{display:inline-flex;align-items:center;justify-content:center;gap:8px;min-height:48px;padding:0 22px;border-radius:999px;font-weight:600;font-size:15px;text-decoration:none;transition:transform .2s,background .2s}\n  .btn:active{transform:scale(.97)}\n  .btn-ink{background:var(--ink);color:var(--salt)}\n  .btn-lemon{background:var(--lemon);color:var(--ink)}\n  .btn-ghost{border:1px solid var(--line);background:var(--paper)}\n  .btn-ghost-dark{border:1px solid rgba(241,244,242,.3);color:var(--salt)}\n\n  /* Header */\n  header{position:sticky;top:0;z-index:40;background:rgba(241,244,242,.88);backdrop-filter:blur(14px);-webkit-backdrop-filter:blur(14px);border-bottom:1px solid transparent;transition:border-color .2s}\n  header.scrolled{border-color:var(--line)}\n  .nav{display:flex;align-items:center;justify-content:space-between;gap:16px;height:64px}\n  .logo{font-family:var(--serif);font-size:24px;font-weight:600;letter-spacing:-.02em;text-decoration:none;display:flex;align-items:center;gap:10px}\n  .logo-mark{width:30px;height:30px;border-radius:50%;background:var(--ink);display:grid;place-items:center}\n  .logo-mark::after{content:\"\";width:14px;height:6px;border-radius:0 0 14px 14px;background:var(--lemon)}\n  .nav-links{display:none;gap:28px;font-size:15px;font-weight:500}\n  .nav-links a{text-decoration:none;color:var(--muted)}\n  .nav-links a:hover{color:var(--ink)}\n  .status{display:inline-flex;align-items:center;gap:8px;font-size:13px;font-weight:600;padding:6px 12px;border-radius:999px;background:var(--paper);border:1px solid var(--line);white-space:nowrap}\n  .dot{width:8px;height:8px;border-radius:50%;background:#2F9E6B;box-shadow:0 0 0 0 rgba(47,158,107,.5);animation:pulse 2s infinite}\n  .status.closed .dot{background:var(--muted);animation:none}\n  @keyframes pulse{70%{box-shadow:0 0 0 8px rgba(47,158,107,0)}100%{box-shadow:0 0 0 0 rgba(47,158,107,0)}}\n  .nav-cta{display:none}\n\n  /* Hero */\n  .hero{padding:12px 0 0}\n  .hero-media{position:relative;border-radius:22px;overflow:hidden;min-height:560px;display:flex;align-items:flex-end;color:var(--salt)}\n  .hero-media img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;transform:scale(1.06);animation:settle 1.6s cubic-bezier(.2,.7,.2,1) forwards}\n  @keyframes settle{to{transform:scale(1)}}\n  .hero-media::after{content:\"\";position:absolute;inset:0;background:linear-gradient(180deg,rgba(15,39,51,.15) 0%,rgba(15,39,51,.35) 40%,rgba(15,39,51,.92) 100%)}\n  .hero-copy{position:relative;z-index:1;padding:28px 22px;display:flex;flex-direction:column;gap:16px;max-width:720px}\n  .hero-copy .eyebrow{color:rgba(241,244,242,.8)}\n  .hero h1{font-size:clamp(44px,11vw,96px)}\n  .hero h1 em{font-style:italic;color:var(--lemon)}\n  .hero p{color:rgba(241,244,242,.85);font-size:17px;max-width:520px}\n  .hero-actions{display:flex;flex-wrap:wrap;gap:10px;margin-top:4px}\n\n  /* Booking bar */\n  .bookbar{position:relative;z-index:2;margin:-28px 12px 0;background:var(--paper);border-radius:18px;box-shadow:0 20px 50px -20px rgba(15,39,51,.35);padding:14px;display:grid;grid-template-columns:1fr 1fr;gap:10px}\n  .field{display:flex;flex-direction:column;gap:4px;padding:10px 12px;border-radius:12px;background:var(--salt)}\n  .field label{font-size:12px;font-weight:600;color:var(--muted);letter-spacing:.04em;text-transform:uppercase}\n  .field select,.field input{font:inherit;font-size:16px;font-weight:600;border:0;background:transparent;color:var(--ink);appearance:none;-webkit-appearance:none;width:100%;min-height:24px}\n  .bookbar .btn{grid-column:1/-1;min-height:52px}\n  .bookbar .field:nth-child(3){grid-column:1/-1}\n\n  /* Catch board — signature */\n  .catch{background:var(--ink);color:var(--salt);border-radius:22px;padding:28px 20px;margin-top:56px;position:relative;overflow:hidden}\n  .catch-head{display:flex;flex-direction:column;gap:10px;margin-bottom:22px}\n  .catch-head .eyebrow{color:var(--lemon)}\n  .catch h2{font-size:clamp(30px,6vw,48px)}\n  .catch-meta{font-size:14px;color:rgba(241,244,242,.7);font-variant-numeric:tabular-nums}\n  .board{display:flex;flex-direction:column}\n  .board-row{display:grid;grid-template-columns:1fr auto;gap:4px 16px;padding:16px 0;border-top:1px dashed rgba(241,244,242,.22);align-items:baseline}\n  .board-name{font-family:var(--serif);font-size:22px}\n  .board-price{font-variant-numeric:tabular-nums;font-weight:600;font-size:17px}\n  .board-origin{font-size:14px;color:rgba(241,244,242,.65)}\n  .board-left{grid-column:1/-1;display:flex;align-items:center;gap:10px;font-size:13px;color:rgba(241,244,242,.75)}\n  .meter{flex:1;max-width:180px;height:4px;border-radius:4px;background:rgba(241,244,242,.15);overflow:hidden}\n  .meter span{display:block;height:100%;background:var(--lemon);border-radius:4px;transform-origin:left;transform:scaleX(0);transition:transform 1.2s cubic-bezier(.2,.7,.2,1)}\n  .catch.in .meter span{transform:scaleX(var(--v))}\n  .low{color:var(--lemon);font-weight:600}\n\n  /* Menu */\n  .sec-head{display:flex;flex-direction:column;gap:12px;margin-bottom:28px}\n  .tabs{display:flex;gap:8px;overflow-x:auto;scrollbar-width:none;margin:0 -20px;padding:0 20px 4px;scroll-snap-type:x mandatory}\n  .tabs::-webkit-scrollbar{display:none}\n  .tab{flex:none;min-height:44px;padding:0 18px;border-radius:999px;border:1px solid var(--line);background:var(--paper);font-weight:600;font-size:15px;scroll-snap-align:start}\n  .tab[aria-selected=\"true\"]{background:var(--ink);color:var(--salt);border-color:var(--ink)}\n  .filters{display:flex;flex-wrap:wrap;gap:8px;margin:14px 0 8px}\n  .chip{min-height:44px;padding:0 14px;border-radius:999px;font-size:14px;font-weight:500;border:1px dashed var(--line);color:var(--muted);display:inline-flex;align-items:center;gap:6px}\n  .chip[aria-pressed=\"true\"]{border-style:solid;border-color:var(--ink);color:var(--ink);background:var(--oyster)}\n  .menu-list{display:flex;flex-direction:column}\n  .dish{display:grid;grid-template-columns:1fr auto;gap:6px 16px;padding:20px 0;border-bottom:1px solid var(--line)}\n  .dish h3{font-size:21px}\n  .dish-price{font-weight:700;font-variant-numeric:tabular-nums;font-size:16px}\n  .dish p{grid-column:1/-1;color:var(--muted);font-size:15px;max-width:560px}\n  .tags{grid-column:1/-1;display:flex;flex-wrap:wrap;gap:6px}\n  .tag{font-size:12px;font-weight:600;padding:3px 9px;border-radius:999px;background:var(--oyster)}\n  .tag.sig{background:var(--lemon)}\n  .menu-empty{padding:28px 0;color:var(--muted);display:none}\n  .menu-foot{display:flex;flex-wrap:wrap;gap:10px;margin-top:24px}\n  .plates{display:grid;grid-template-columns:1fr 1fr;gap:10px;margin-top:28px}\n  .plate{border-radius:var(--radius);overflow:hidden;aspect-ratio:1;position:relative}\n  .plate img{width:100%;height:100%;object-fit:cover}\n  .plate figcaption{position:absolute;left:10px;bottom:10px;background:var(--paper);font-size:13px;font-weight:600;padding:4px 10px;border-radius:999px}\n\n  /* Chef */\n  .chef{display:flex;flex-direction:column;gap:28px}\n  .chef-img{border-radius:22px;overflow:hidden;aspect-ratio:4/5}\n  .chef-img img{width:100%;height:100%;object-fit:cover}\n  blockquote{font-family:var(--serif);font-size:clamp(26px,5.5vw,40px);line-height:1.2;letter-spacing:-.015em;text-wrap:pretty}\n  .sign{display:flex;flex-direction:column;gap:2px;margin-top:18px}\n  .sign b{font-weight:700}\n  .sign span{color:var(--muted);font-size:15px}\n  .facts{display:flex;flex-direction:column;gap:0;margin-top:24px;border-top:1px solid var(--line)}\n  .facts li{list-style:none;display:flex;justify-content:space-between;gap:16px;padding:14px 0;border-bottom:1px solid var(--line);font-size:15px}\n  .facts li span:first-child{color:var(--muted)}\n  .facts li span:last-child{font-weight:600;text-align:right}\n\n  /* Interior */\n  .interior{border-radius:22px;overflow:hidden;position:relative;min-height:440px;display:flex;align-items:flex-end;color:var(--salt)}\n  .interior img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover}\n  .interior::after{content:\"\";position:absolute;inset:0;background:linear-gradient(180deg,transparent 30%,rgba(15,39,51,.9))}\n  .interior-copy{position:relative;z-index:1;padding:24px 22px;display:flex;flex-direction:column;gap:10px}\n  .interior-copy h2{font-size:clamp(30px,6vw,48px)}\n  .interior-copy p{color:rgba(241,244,242,.85);max-width:520px}\n\n  /* Events */\n  .events{display:grid;grid-template-columns:1fr;gap:12px}\n  .event{background:var(--paper);border:1px solid var(--line);border-radius:18px;padding:22px;display:flex;flex-direction:column;gap:10px}\n  .event h3{font-size:24px}\n  .event p{color:var(--muted);font-size:15px}\n  .event-meta{display:flex;gap:16px;font-size:14px;font-weight:600;margin-top:auto;padding-top:8px}\n  .event .btn{align-self:flex-start;margin-top:6px}\n\n  /* Reviews */\n  .rating{display:flex;flex-wrap:wrap;gap:10px;margin-bottom:20px}\n  .rate{display:flex;align-items:baseline;gap:8px;padding:10px 16px;border-radius:12px;background:var(--paper);border:1px solid var(--line)}\n  .rate b{font-family:var(--serif);font-size:28px;font-weight:500}\n  .rate span{font-size:13px;color:var(--muted)}\n  .reviews{display:flex;gap:12px;overflow-x:auto;scroll-snap-type:x mandatory;margin:0 -20px;padding:0 20px 8px;scrollbar-width:none}\n  .reviews::-webkit-scrollbar{display:none}\n  .review{flex:0 0 84%;scroll-snap-align:start;background:var(--paper);border-radius:18px;padding:22px;border:1px solid var(--line);display:flex;flex-direction:column;gap:14px}\n  .review p{font-size:16px}\n  .review footer{font-size:14px;color:var(--muted);margin-top:auto}\n  .stars{color:var(--ink);letter-spacing:2px;font-size:14px}\n\n  /* Gift */\n  .gift{background:var(--lemon);border-radius:22px;padding:28px 20px;display:flex;flex-direction:column;gap:18px}\n  .gift h2{font-size:clamp(30px,6vw,48px)}\n  .gift p{color:rgba(15,39,51,.78)}\n  .amounts{display:flex;flex-wrap:wrap;gap:8px}\n  .amount{min-height:48px;padding:0 18px;border-radius:999px;border:1.5px solid var(--ink);font-weight:700;font-variant-numeric:tabular-nums}\n  .amount[aria-pressed=\"true\"]{background:var(--ink);color:var(--lemon)}\n\n  /* Contacts */\n  .contact{display:flex;flex-direction:column;gap:24px}\n  .hours{border-top:1px solid var(--line)}\n  .hours li{list-style:none;display:flex;justify-content:space-between;padding:12px 0;border-bottom:1px solid var(--line);font-size:15px;font-variant-numeric:tabular-nums}\n  .hours li.today{font-weight:700}\n  .hours li.today span:first-child::after{content:\" · сегодня\";font-weight:500;color:var(--muted)}\n  .contact-card{background:var(--paper);border:1px solid var(--line);border-radius:18px;padding:22px;display:flex;flex-direction:column;gap:14px}\n  .contact-card a.big{font-family:var(--serif);font-size:28px;text-decoration:none}\n  .contact-actions{display:flex;flex-wrap:wrap;gap:8px}\n\n  /* FAQ */\n  details{border-bottom:1px solid var(--line)}\n  summary{list-style:none;cursor:pointer;display:flex;justify-content:space-between;align-items:center;gap:16px;padding:20px 0;font-weight:600;font-size:17px;min-height:44px}\n  summary::-webkit-details-marker{display:none}\n  summary::after{content:\"+\";font-family:var(--serif);font-size:26px;transition:transform .25s}\n  details[open] summary::after{transform:rotate(45deg)}\n  details p{padding:0 0 20px;color:var(--muted);max-width:640px}\n\n  /* Footer */\n  .site-footer{background:var(--ink);color:var(--salt);padding:56px 0 32px;margin-top:40px}\n  .foot{display:flex;flex-direction:column;gap:32px}\n  .foot h2{font-size:clamp(34px,8vw,64px)}\n  .foot-cols{display:grid;grid-template-columns:1fr 1fr;gap:24px;font-size:15px}\n  .foot-cols b{display:block;margin-bottom:8px;color:var(--lemon);font-size:13px;letter-spacing:.1em;text-transform:uppercase}\n  .foot-cols a{display:block;text-decoration:none;color:rgba(241,244,242,.8);padding:4px 0}\n  .foot-bottom{font-size:13px;color:rgba(241,244,242,.55);border-top:1px solid rgba(241,244,242,.15);padding-top:20px;display:flex;flex-wrap:wrap;justify-content:space-between;gap:10px}\n  .subscribe{display:flex;gap:8px;flex-wrap:wrap}\n  .subscribe input{flex:1;min-width:200px;min-height:48px;border-radius:999px;border:1px solid rgba(241,244,242,.3);background:transparent;color:var(--salt);padding:0 18px;font:inherit;font-size:16px}\n  .subscribe input::placeholder{color:rgba(241,244,242,.55)}\n\n  /* Mobile dock */\n  .dock{position:fixed;left:0;right:0;bottom:0;z-index:45;padding:10px 12px calc(10px + env(safe-area-inset-bottom));background:rgba(241,244,242,.94);backdrop-filter:blur(14px);-webkit-backdrop-filter:blur(14px);border-top:1px solid var(--line);display:grid;grid-template-columns:auto 1fr;gap:10px}\n  .dock .btn{min-height:52px}\n\n  /* Booking sheet */\n  .sheet-bg{position:fixed;inset:0;z-index:60;background:rgba(15,39,51,.5);opacity:0;pointer-events:none;transition:opacity .25s}\n  .sheet{position:fixed;left:0;right:0;bottom:0;z-index:61;background:var(--salt);border-radius:24px 24px 0 0;max-height:92vh;overflow-y:auto;transform:translateY(100%);transition:transform .35s cubic-bezier(.2,.8,.2,1);padding:10px 20px calc(24px + env(safe-area-inset-bottom))}\n  .open .sheet-bg{opacity:1;pointer-events:auto}\n  .open .sheet{transform:none}\n  #booking:not(.open) .sheet{visibility:hidden;transition:transform .35s,opacity .3s,visibility 0s .35s}\n  .grab{width:40px;height:4px;border-radius:4px;background:var(--oyster);margin:4px auto 14px}\n  .sheet-head{display:flex;justify-content:space-between;align-items:center;gap:12px;margin-bottom:16px}\n  .sheet-head h2{font-size:28px}\n  .close{width:44px;height:44px;border-radius:50%;background:var(--paper);border:1px solid var(--line);font-size:20px}\n  .step{display:flex;flex-direction:column;gap:10px;margin-bottom:20px}\n  .step-title{font-size:13px;font-weight:700;letter-spacing:.08em;text-transform:uppercase;color:var(--muted)}\n  .row-scroll{display:flex;gap:8px;overflow-x:auto;scrollbar-width:none;margin:0 -20px;padding:0 20px 2px}\n  .row-scroll::-webkit-scrollbar{display:none}\n  .day{flex:none;width:64px;min-height:68px;border-radius:14px;background:var(--paper);border:1px solid var(--line);display:flex;flex-direction:column;align-items:center;justify-content:center;gap:2px}\n  .day small{font-size:12px;color:var(--muted);text-transform:uppercase;font-weight:600}\n  .day b{font-size:20px;font-variant-numeric:tabular-nums}\n  .day[aria-pressed=\"true\"],.slot[aria-pressed=\"true\"]{background:var(--ink);color:var(--salt);border-color:var(--ink)}\n  .day[aria-pressed=\"true\"] small{color:rgba(241,244,242,.7)}\n  .slots{display:grid;grid-template-columns:repeat(4,1fr);gap:8px}\n  .slot{min-height:46px;border-radius:12px;background:var(--paper);border:1px solid var(--line);font-weight:600;font-variant-numeric:tabular-nums}\n  .slot:disabled{opacity:.35;text-decoration:line-through;cursor:not-allowed}\n  .stepper{display:flex;align-items:center;justify-content:space-between;background:var(--paper);border:1px solid var(--line);border-radius:14px;padding:6px}\n  .stepper button{width:44px;height:44px;border-radius:10px;background:var(--salt);font-size:22px;font-weight:600}\n  .stepper output{font-weight:700;font-size:17px}\n  .input{width:100%;min-height:52px;border-radius:14px;border:1px solid var(--line);background:var(--paper);padding:0 16px;font:inherit;font-size:16px;color:var(--ink)}\n  textarea.input{padding:14px 16px;min-height:88px;resize:vertical}\n  .hint{font-size:13px;color:var(--muted)}\n  .success{display:none;text-align:center;padding:24px 0 8px;flex-direction:column;align-items:center;gap:12px}\n  .success .tick{width:64px;height:64px;border-radius:50%;background:var(--lemon);display:grid;place-items:center}\n  .success h3{font-size:30px}\n  .summary{background:var(--paper);border-radius:14px;padding:16px;width:100%;text-align:left;border:1px solid var(--line);font-size:15px;display:flex;flex-direction:column;gap:6px}\n  .done .form-steps{display:none}\n  .done .success{display:flex}\n\n  /* Reveal */\n  .reveal{opacity:0;transform:translateY(18px);transition:opacity .8s,transform .8s cubic-bezier(.2,.7,.2,1)}\n  .reveal.in{opacity:1;transform:none}\n  @media (prefers-reduced-motion:reduce){*{animation:none!important;transition:none!important}.reveal{opacity:1;transform:none}}\n\n  /* Desktop */\n  @media (min-width:900px){\n    body{padding-bottom:0}\n    .dock{display:none}\n    .wrap{padding:0 32px}\n    .nav{height:76px}\n    .nav-links,.nav-cta{display:flex}\n    section{padding:120px 0}\n    .hero-media{min-height:720px}\n    .hero-copy{padding:56px}\n    .bookbar{margin:-44px auto 0;max-width:920px;grid-template-columns:1fr 1fr 1fr auto;padding:12px}\n    .bookbar .btn,.bookbar .field:nth-child(3){grid-column:auto}\n    .catch{padding:56px;display:grid;grid-template-columns:5fr 7fr;gap:56px;margin-top:96px}\n    .board-row{grid-template-columns:1.4fr 1fr auto;align-items:center}\n    .board-left{grid-column:auto}\n    .menu-grid{display:grid;grid-template-columns:7fr 5fr;gap:64px;align-items:start}\n    .plates{margin-top:0;position:sticky;top:110px}\n    .chef{display:grid;grid-template-columns:5fr 6fr;gap:72px;align-items:center}\n    .interior{min-height:640px}\n    .interior-copy{padding:56px}\n    .events{grid-template-columns:repeat(3,1fr);gap:16px}\n    .reviews{margin:0;padding:0;overflow:visible}\n    .review{flex:1}\n    .gift{padding:56px;display:grid;grid-template-columns:1fr 1fr;align-items:center;gap:40px}\n    .contact{display:grid;grid-template-columns:1fr 1fr;gap:56px}\n    .foot-cols{grid-template-columns:repeat(4,1fr)}\n    .sheet{left:50%;right:auto;bottom:50%;width:520px;border-radius:24px;transform:translate(-50%,calc(50% + 40px));opacity:0;transition:transform .3s,opacity .3s}\n    .open .sheet{transform:translate(-50%,50%);opacity:1}\n    .grab{display:none}\n  }\n",
 "script": "\n(function(){\n  const $ = (s,c=document)=>c.querySelector(s), $$=(s,c=document)=>[...c.querySelectorAll(s)];\n  const DAYS=['вс','пн','вт','ср','чт','пт','сб'];\n  const MONTHS=['января','февраля','марта','апреля','мая','июня','июля','августа','сентября','октября','ноября','декабря'];\n  const HOURS={0:[11,23],1:[12,23],2:[12,23],3:[12,23],4:[12,24],5:[12,25],6:[11,25]};\n  const now=new Date();\n\n  // Open status\n  const h=now.getHours()+now.getMinutes()/60, [o,c]=HOURS[now.getDay()];\n  const isOpen=h>=o&&h<c;\n  const fmt=x=>String(x%24).padStart(2,'0')+':00';\n  $('#statusText').textContent=isOpen?'Открыто до '+fmt(c):'Откроемся в '+fmt(o);\n  if(!isOpen) $('#status').classList.add('closed');\n  $$('#hours li').forEach(li=>{if(+li.dataset.d===now.getDay()) li.classList.add('today')});\n  $('#catchDate').textContent='Обновлено '+now.getDate()+' '+MONTHS[now.getMonth()]+' в 07:40 · шеф Артём Волков';\n\n  // Header\n  addEventListener('scroll',()=>$('header').classList.toggle('scrolled',scrollY>8),{passive:true});\n\n  // Menu\n  const MENU=JSON.parse(document.querySelector('[data-priboy-menu]').textContent);\n  const TAG={gf:'без глютена',nd:'без лактозы',light:'до 400 ккал'};\n  let cat='raw', filters=new Set();\n  function renderMenu(){\n    const escapeText=v=>String(v).replace(/[<>&]/g,c=>({'<':'&lt;','>':'&gt;','&':'&amp;'}[c])); const items=MENU[cat].filter(i=>[...filters].every(f=>i.t.includes(f)));\n    $('#menuList').innerHTML=items.map(i=>`<article class=\"dish\"><h3>${escapeText(i.n)}</h3><span class=\"dish-price\">${escapeText(i.p)}</span><p>${escapeText(i.d)}</p><div class=\"tags\">${i.s?'<span class=\"tag sig\">Хит шефа</span>':''}${i.t.map(t=>`<span class=\"tag\">${TAG[t]}</span>`).join('')}</div></article>`).join('');\n    $('#menuEmpty').style.display=items.length?'none':'block';\n  }\n  $$('.tab').forEach(t=>t.addEventListener('click',()=>{\n    $$('.tab').forEach(x=>x.setAttribute('aria-selected','false'));\n    t.setAttribute('aria-selected','true'); cat=t.dataset.cat; renderMenu();\n  }));\n  $$('.chip').forEach(ch=>ch.addEventListener('click',()=>{\n    const on=ch.getAttribute('aria-pressed')!=='true';\n    ch.setAttribute('aria-pressed',on); on?filters.add(ch.dataset.filter):filters.delete(ch.dataset.filter); renderMenu();\n  }));\n  renderMenu();\n\n  // Gift\n  $$('.amount').forEach(b=>b.addEventListener('click',()=>{\n    $$('.amount').forEach(x=>x.setAttribute('aria-pressed','false'));\n    b.setAttribute('aria-pressed','true');\n    $('#giftBtn').textContent='Купить за '+(+b.dataset.amount).toLocaleString('ru-RU')+' ₽';\n  }));\n\n  $('#giftBtn').onclick=()=>{ $('#giftBtn').textContent='Демо: оплата не проводится'; };\n  // Booking\n  const state={day:0,time:'19:00',guests:2};\n  const dayDate=i=>{const d=new Date(now);d.setDate(d.getDate()+i);return d};\n  const label=i=>i===0?'Сегодня':i===1?'Завтра':dayDate(i).getDate()+' '+MONTHS[dayDate(i).getMonth()];\n  $('#qbDate').innerHTML=Array.from({length:14},(_,i)=>`<option value=\"${i}\">${label(i)}</option>`).join('');\n  $('#days').innerHTML=Array.from({length:14},(_,i)=>{const d=dayDate(i);return `<button type=\"button\" class=\"day\" data-i=\"${i}\" aria-pressed=\"${i===0}\" aria-label=\"${label(i)}\"><small>${i===0?'сег':DAYS[d.getDay()]}</small><b>${d.getDate()}</b></button>`}).join('');\n  const TIMES=['13:00','14:00','17:30','18:00','18:30','19:00','19:30','20:00','20:30','21:00','21:30','22:00'];\n  function renderSlots(){\n    $('#slots').innerHTML=TIMES.map((t,k)=>{const busy=((k*7+state.day*3)%5===0);return `<button type=\"button\" class=\"slot\" ${busy?'disabled':''} aria-pressed=\"${t===state.time&&!busy}\">${t}</button>`}).join('');\n    if(!$('.slot[aria-pressed=\"true\"]')){const f=$('.slot:not(:disabled)');if(f){f.setAttribute('aria-pressed','true');state.time=f.textContent}}\n  }\n  const plural=n=>n+' '+(n%10===1&&n%100!==11?'гость':(n%10>=2&&n%10<=4&&(n%100<10||n%100>=20))?'гостя':'гостей');\n  const setGuests=n=>{state.guests=Math.max(1,Math.min(12,n));$('#guests').textContent=plural(state.guests)};\n  $('#days').addEventListener('click',e=>{const b=e.target.closest('.day');if(!b)return;$$('.day').forEach(x=>x.setAttribute('aria-pressed','false'));b.setAttribute('aria-pressed','true');state.day=+b.dataset.i;renderSlots()});\n  $('#slots').addEventListener('click',e=>{const b=e.target.closest('.slot');if(!b||b.disabled)return;$$('.slot').forEach(x=>x.setAttribute('aria-pressed','false'));b.setAttribute('aria-pressed','true');state.time=b.textContent});\n  $('#minus').onclick=()=>setGuests(state.guests-1);\n  $('#plus').onclick=()=>setGuests(state.guests+1);\n\n  const modal=$('#booking'); let lastFocus;\n  function openBook(opts={}){\n    lastFocus=document.activeElement;\n    if(opts.day!=null){state.day=opts.day;$$('.day').forEach(x=>x.setAttribute('aria-pressed',+x.dataset.i===state.day))}\n    if(opts.time) state.time=opts.time;\n    if(opts.guests) setGuests(opts.guests);\n    if(opts.note) $('#bNote').value=opts.note+'. ';\n    renderSlots(); $('#bookForm').classList.remove('done');\n    modal.classList.add('open'); modal.setAttribute('aria-hidden','false'); document.body.style.overflow='hidden';\n    setTimeout(()=>$('.close',modal).focus(),50);\n  }\n  function closeBook(){modal.classList.remove('open');modal.setAttribute('aria-hidden','true');document.body.style.overflow='';lastFocus&&lastFocus.focus()}\n  $$('[data-book]').forEach(b=>b.addEventListener('click',()=>openBook({note:b.dataset.note})));\n  $$('[data-close]',modal).forEach(b=>b.addEventListener('click',closeBook));\n  addEventListener('keydown',e=>{if(e.key==='Escape'&&modal.classList.contains('open'))closeBook()});\n  $('#quickBook').addEventListener('submit',e=>{e.preventDefault();openBook({day:+$('#qbDate').value,time:$('#qbTime').value,guests:+$('#qbGuests').value})});\n  $('#bookForm').addEventListener('submit',e=>{\n    e.preventDefault();\n    const form=e.currentTarget,name=$('#bName').value.trim();\n    const done=()=>{\n      $('#summary').innerHTML=`<div><b>${name.replace(/[<>&]/g,'')}</b></div><div>${label(state.day)}, ${state.time}</div><div>${plural(state.guests)} · Набережная Мойки, 12</div>`;\n      form.classList.add('done');\n    };\n    // Lead contract v1: on an exported site the booking request goes to /admin; the studio preview shows the summary only.\n    if(form.dataset.lead&&typeof window.siteLead==='function'){\n      const button=form.querySelector('button[type=submit]'),hint=button.nextElementSibling;\n      if(button.disabled)return;\n      const d=dayDate(state.day),pad=n=>String(n).padStart(2,'0');\n      button.disabled=true;\n      window.siteLead(form,{name,phone:$('#bPhone').value.trim(),date:d.getFullYear()+'-'+pad(d.getMonth()+1)+'-'+pad(d.getDate()),time:state.time,guests:String(state.guests),note:$('#bNote').value.trim()})\n        .then(()=>{done();$('#bNote').value=''},()=>{if(hint)hint.textContent=document.documentElement.lang==='en'?'Booking not sent. Please try again or call us.':'Бронь не отправлена. Попробуйте ещё раз или позвоните нам.'})\n        .then(()=>{button.disabled=false});\n      return;\n    }\n    done();\n  });\n  setGuests(2);\n\n  // Reveal\n  const io=new IntersectionObserver(es=>es.forEach(en=>{if(en.isIntersecting){en.target.classList.add('in');io.unobserve(en.target)}}),{threshold:.15});\n  $$('.reveal').forEach(el=>io.observe(el));\n})();\n"
};
