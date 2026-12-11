# Промпты для фото: VIBE CART и NEO / LABS

## Общие правила

- **Формат:** товары — квадрат 1:1, 2048×2048 и больше; лукбук — 4:5 (1600×2000); баннеры и видео — 16:9 (2560×1440).
- **Фон товаров:** однотонный, без надписей, водяных знаков и логотипов. Фон я вырежу сам.
- **Чужие бренды:** никаких логотипов брендов, особенно «галочки» на кроссовках, как в макете. Иначе шаблон нельзя продавать.
- **Имена файлов:** называйте как в скобках, например `vibe-boost-max.jpg`. Тогда я вставлю фото без путаницы.
- **Один товар с разных ракурсов:** сначала сделайте главный кадр. Потом в Gemini (Nano Banana), Flux Kontext или ChatGPT загрузите его и напишите: `Same exact product, identical design and colours, <ракурс>, same background and lighting`.
- **Midjourney:** в конце добавляйте `--ar 1:1 --style raw --v 7`; для лукбука `--ar 4:5`, для баннеров `--ar 16:9`.

---

# VIBE CART

**Общий хвост** — добавляйте в конец каждого промпта товара:
```
floating, soft contact shadow below, pure white seamless studio background, soft diffused light with subtle pink and cyan rim light, no text, no brand logos, ultra sharp, high detail, commercial e-commerce product photography, 8K
```

## Кроссовки

1. **VIBE BOOST MAX NEON** — главный товар: герой, страница товара, AR.
   - Главный кадр (`vibe-boost-max.jpg`):
     ```
     Studio product photo of a chunky futuristic running sneaker, iridescent pastel mesh upper in lilac, baby pink and mint, holographic side panel, thick sculpted gradient midsole from peach to orange to lavender, white laces, 3/4 side view facing right, + общий хвост
     ```
   - Ещё 4 ракурса того же кроссовка (для 360° и галереи): `side profile view` (`-side`), `front view` (`-front`), `back heel view` (`-back`), `outsole view from below` (`-sole`).
   - Расцветки (по желанию; без них я перекрашу фото программно):
     - `sunset` — coral, orange and hot pink;
     - `ice` — icy cyan, silver and pale blue;
     - `noir` — matte black with violet iridescent accents.
2. **Hyper Runner 2027** (`hyper-runner.jpg`):
   ```
   Sleek knit running sneaker, gradient upper from hot pink to violet to aqua, translucent white foam sole with orange accents, side view, + общий хвост
   ```
3. **Prism Court Low** (`prism-court.jpg`):
   ```
   Low-top retro court sneaker, cream leather with pastel prism-colour overlays in peach, sky blue and lilac, gum outsole, 3/4 view, + общий хвост
   ```
4. **Cloud Slide** (`cloud-slide.jpg`):
   ```
   Chunky puffy slide sandal, one-piece moulded foam in acid lime with soft pastel pink inner footbed, 3/4 view, + общий хвост
   ```

## Одежда

На невидимом манекене или ровно разложенная, без человека.

5. **Aura Gradient Hoodie** (`aura-hoodie.jpg`):
   ```
   Oversized heavyweight hoodie with soft tie-dye gradient from peach to pink to lilac, ghost mannequin front view, + общий хвост
   ```
6. **Drop 01 Oversized Tee** (`drop-tee.jpg`):
   ```
   Black oversized heavyweight cotton t-shirt with a small abstract neon chest print, ghost mannequin front view, + общий хвост
   ```
7. **Neon Cargo Joggers** (`cargo-jogger.jpg`):
   ```
   Black technical cargo jogger pants with acid-lime zip pulls and side pockets, ghost mannequin front view, + общий хвост
   ```
8. **Holo Shell Jacket** (`holo-jacket.jpg`):
   ```
   Lightweight shell windbreaker jacket in holographic iridescent fabric shifting from silver to cyan to lilac, ghost mannequin front view, + общий хвост
   ```
9. **Mesh Training Tee** (`mesh-tee.jpg`):
   ```
   Athletic mesh training t-shirt in electric lime with fine perforation texture, ghost mannequin front view, + общий хвост
   ```

## Аксессуары

10. **Flux Shield Shades** (`flux-shades.jpg`):
    ```
    Wraparound shield sunglasses, glossy black frame, mirrored orange-to-pink gradient lens, 3/4 front view, + общий хвост
    ```
11. **Glitch Cap** (`glitch-cap.jpg`):
    ```
    Six-panel baseball cap in pastel pink with a small embroidered abstract glitch pattern, curved brim, 3/4 view, + общий хвост
    ```
12. **Orbit Sling Bag** (`orbit-bag.jpg`):
    ```
    Compact crossbody sling bag in orange ripstop nylon with reflective trim and lime zipper, 3/4 view, + общий хвост
    ```
13. **Neon Crew Socks, 3 пары** (`neon-socks.jpg`):
    ```
    Three pairs of crew socks fanned out, acid lime, hot pink and orange, ribbed cuffs, flat lay from above, + общий хвост
    ```

## Техника

14. **Pulse Wireless Headphones** (`pulse-buds.jpg`):
    ```
    Over-ear wireless headphones, matte black headband with translucent violet ear cups, 3/4 view, + общий хвост
    ```
15. **Vibe Band Smartwatch** (`vibe-watch.jpg`):
    ```
    Square smartwatch with glowing gradient watch face, sunset orange silicone band, 3/4 view, + общий хвост
    ```
16. **Halo Charge Pad** (`charge-pad.jpg`):
    ```
    Round wireless charging pad, frosted white surface with glowing pastel rainbow ring light, slight top-down 3/4 view, + общий хвост
    ```

## Лукбук

Люди целиком, 4:5, без надписей. Только вымышленные люди, не знаменитости.

17. **Sunset run** (`look-sunset.jpg`):
    ```
    Fashion editorial full-body photo of a young model in a colourful patchwork streetwear jacket, orange wraparound sunglasses and chunky pastel sneakers, standing confidently against a warm coral-orange studio backdrop, soft flash, Gen-Z streetwear campaign, ultra sharp, 8K, no text
    ```
18. **Ice district** (`look-ice.jpg`):
    ```
    Fashion editorial full-body photo of a young woman in an iridescent holographic windbreaker and pastel pink cap, cool cyan-to-lilac gradient backdrop, crisp studio light, streetwear campaign, ultra sharp, 8K, no text
    ```
19. **Acid commute** (`look-acid.jpg`):
    ```
    Fashion editorial full-body photo of a young man in black cargo joggers, oversized tee and orange crossbody sling bag, acid-lime and aqua gradient backdrop, dynamic walking pose, streetwear campaign, ultra sharp, 8K, no text
    ```
20. **Noir after dark** (`look-noir.jpg`):
    ```
    Night fashion editorial photo of a model wearing over-ear headphones and a smartwatch, deep black and electric violet neon lighting, moody city atmosphere, streetwear campaign, ultra sharp, 8K, no text
    ```
21. **Кадр для видеоблока «Hyper drop 2027»** (`look-clip.jpg`, 16:9):
    ```
    Cinematic close-up of a person in a holographic jacket bathed in pink, violet and cyan neon light, slight motion blur, futuristic fashion film still, 16:9, ultra sharp, no text
    ```

## Журнал

Обложки статей, 16:10.

22. **How a drop is born** (`journal-drop.jpg`):
    ```
    Design studio desk with sneaker sketches, colour swatches and a pastel sneaker prototype, soft daylight, editorial photo, no text
    ```
23. **Caring for reflective details** (`journal-care.jpg`):
    ```
    Macro photo of a reflective stripe on a gradient running sneaker glowing under a flash, dark background, editorial, no text
    ```
24. **Hologram in the city** (`journal-rain.jpg`):
    ```
    Person in a holographic shell jacket walking through tropical city rain at dusk, neon reflections on wet street, editorial photo, no text
    ```

---

# NEO / LABS

**Общий хвост** — добавляйте в конец каждого промпта товара:
```
transparent frosted clear-acrylic chassis revealing precisely engineered internal components, matte titanium details, subtle iridescent blue-violet reflections, centred, 3/4 view, warm off-white alabaster seamless studio background, soft diffused architectural light, gentle shadow, no text, no brand logos, ultra sharp, 8K, premium industrial-design product photography
```

## Герой

25. **Кофемашина NEO-01** — главный кадр героя (`neo-espresso.jpg`, 1:1 и отдельно 16:9):
    ```
    Studio product photo of a futuristic espresso machine with a fully transparent clear chassis, visible boiler, copper and chrome pipes, analog pressure gauge, chrome portafilter and drip tray, + общий хвост
    ```
    Для эффекта 360° — ещё 3 ракурса того же: `side view`, `back view`, `front view`.

## Robotics

26. **Робот-пылесос Orbit R1** (`neo-robovac.jpg`):
    ```
    Round robot vacuum cleaner with transparent top shell showing circuit board, battery cells and brushes, lidar turret on top, + общий хвост
    ```
27. **Настольный робот-манипулятор Kinetic Arm** (`neo-arm.jpg`):
    ```
    Compact desktop robotic arm with transparent joint housings showing servo motors and gears, titanium links, + общий хвост
    ```
28. **Робот-мойщик окон Glide W2** (`neo-window.jpg`):
    ```
    Square window-cleaning robot with transparent housing and visible suction fans, + общий хвост
    ```

## Modular Audio

29. **Модульная колонка Monolith M** (`neo-speaker.jpg`):
    ```
    Modular bookshelf speaker in a transparent cube enclosure showing woofer, tweeter and internal wiring, titanium frame, + общий хвост
    ```
30. **Стек модулей Stack S3** (`neo-stack.jpg`):
    ```
    Three stacked modular audio units (amplifier, DAC, streamer) in transparent cases with glowing internal boards, + общий хвост
    ```
31. **Наушники Clear Over-Ear** (`neo-headphones.jpg`):
    ```
    Over-ear headphones with transparent ear cups exposing drivers and wiring, titanium headband, + общий хвост
    ```
32. **Проигрыватель Vinyl Glass** (`neo-turntable.jpg`):
    ```
    Minimal turntable with transparent acrylic plinth and visible motor, titanium tonearm, + общий хвост
    ```

## Smart Displays

33. **Изогнутый OLED-дисплей** — страница товара (`neo-oled.jpg`):
    ```
    Large ultra-thin curved OLED display on a titanium stand, screen showing abstract iridescent purple-blue-pink fluid waves, + общий хвост
    ```
    Для блока «взрыв-схема»:
    - `neo-oled-exploded.jpg`:
      ```
      Exploded view of the same curved OLED display, panel layers, mainboard, speaker modules and stand separated and floating in a line, technical product render, + общий хвост
      ```
    - Отдельные детали (`neo-part-board.jpg`, `neo-part-speaker.jpg`, `neo-part-stand.jpg`, `neo-part-panel.jpg`):
      ```
      Isolated <mainboard | speaker module | titanium stand | thin OLED panel layer>, + общий хвост
      ```
34. **Настольный монитор Frame 27** (`neo-monitor.jpg`):
    ```
    Flat 27-inch monitor with transparent back casing revealing electronics, titanium stand, abstract gradient on screen, + общий хвост
    ```
35. **Умная рамка Canvas** (`neo-frame.jpg`):
    ```
    Smart digital art frame with thin glass bezel showing an abstract architectural artwork, standing on a shelf edge, + общий хвост
    ```

## Appliances

36. **Холодильник Arctic Glass** (`neo-fridge.jpg`):
    ```
    Premium French-door refrigerator in brushed titanium steel with a transparent glass panel showing lit interior shelves, + общий хвост
    ```
37. **Чайник Pure K** (`neo-kettle.jpg`):
    ```
    Glass electric kettle with transparent body, visible heating element and blue LED glow, titanium base, + общий хвост
    ```
38. **Тостер Slice T2** (`neo-toaster.jpg`):
    ```
    Two-slot toaster with transparent sides showing glowing heating coils, titanium top, + общий хвост
    ```

## Атмосфера (для блока о бренде)

39. **Интерьер с техникой** (`neo-interior.jpg`, 16:9):
    ```
    Minimal architectural kitchen-living space with alabaster walls, concrete and titanium surfaces, transparent tech appliances on display, soft daylight through large windows, architectural grid lines, editorial interior photography, ultra sharp, 8K, no text
    ```
40. **Мобильный баннер** (`neo-hero-mobile.jpg`, 9:16): промпт кофемашины (п. 25), но `vertical composition, product in lower half, empty space on top for headline`.
