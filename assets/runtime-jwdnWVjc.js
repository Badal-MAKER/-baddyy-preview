import{S as r,b as g,R as p,r as h,h as u}from"./build-B4GlgMdh.js";import{B as x}from"./catalogue-variants-B3VBB6rV.js";const n="botanical-alchemy";function b(i,e,s){const o=s,c=o.match(/<style[^>]*>([\s\S]*?)<\/style>/i)?.[1]??"",f=o.match(/<body[^>]*>([\s\S]*?)<\/body>/i)?.[1]??"",a=o.match(/<link href="(https:\/\/fonts\.googleapis\.com\/css2[^"]+)"[^>]*>/i)?.[1]??"",d=(o.match(/<script>\s*(tailwind\.config[\s\S]*?)<\/script>/i)?.[1]??"").replace(/tailwind\.config/,"if (window.tailwind) window.tailwind.config"),t=i,l=e;return function(A,k){return t("div",{id:n},[a?t("link",{rel:"preconnect",href:"https://fonts.googleapis.com"}):null,a?t("link",{rel:"preconnect",href:"https://fonts.gstatic.com",crossorigin:!0}):null,a?t("link",{rel:"stylesheet",href:a}):null,t("script",{src:"https://cdn.tailwindcss.com"}),d?t("script",{},[l(d)]):null,c?t("style",{},[l(c)]):null,l(f)])}}const v=`<!DOCTYPE html>
<html lang="en" class="scroll-smooth">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>BOTANICAL ALCHEMY — Botanical Gastronomy & Sculptural Taste</title>
  <script src="https://cdn.tailwindcss.com"><\/script>
  <link rel="preconnect" href="https://fonts.googleapis.com" />
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
  <link href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,400;0,500;0,600;0,700;1,400;1,500&family=Instrument+Serif:ital@0;1&family=JetBrains+Mono:wght@400;500;600;700&family=Space+Grotesk:wght@400;500;600;700&display=swap" rel="stylesheet" />
  <script>
    tailwind.config = {
      theme: {
        extend: {
          fontFamily: {
            display: ['"Cormorant Garamond"', 'serif'],
            serif: ['"Instrument Serif"', 'serif'],
            sans: ['"Space Grotesk"', 'sans-serif'],
            mono: ['"JetBrains Mono"', 'monospace'],
          },
          colors: {
            alabaster: '#F7F5F0',
            midnight: '#1E0B36',
            turquoise: '#00F5D4',
            coral: '#FF2E4C',
            honey: '#FFB800',
            orchid: '#B48BE0',
            sage: '#7FB069',
          }
        }
      }
    };
  <\/script>
  <style>
    /* Baddy Section: Global Style Foundation — базовая сцена, каустика, glass-поды */
    html, body {
      max-width: 100%;
      overflow-x: hidden;
      background-color: #F7F5F0;
      color: #1E0B36;
    }

    /* Каустика: топографические контуры винного поля, светлый индиго на альбастре */
    .caustic-field {
      background-image:
        radial-gradient(ellipse 90% 60% at 70% 10%, rgba(0, 245, 212, 0.10), transparent 60%),
        radial-gradient(ellipse 70% 50% at 15% 85%, rgba(180, 139, 224, 0.12), transparent 55%),
        url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='420' height='420' viewBox='0 0 420 420'%3E%3Cg fill='none' stroke='%231E0B36' stroke-opacity='0.055' stroke-width='1'%3E%3Cpath d='M40 210c30-70 110-110 170-90s90 100 40 150-140 50-180-10 0-120 70-130'/%3E%3Cpath d='M80 200c25-55 90-85 135-68s70 78 32 116-112 40-145-6 2-96 58-105'/%3E%3Cpath d='M120 195c20-40 68-60 100-46s50 56 24 83-82 28-107-4 0-70 43-77'/%3E%3Cpath d='M155 192c14-26 48-38 69-28s35 37 17 54-56 18-73-3 2-45 31-49'/%3E%3C/g%3E%3C/svg%3E");
      background-size: auto, auto, 420px 420px;
    }

    /* Builder mobile viewport frame simulation */
    #app-viewport {
      transition: max-width 0.35s cubic-bezier(0.16, 1, 0.3, 1), box-shadow 0.35s ease;
    }
    #app-viewport.mobile-preview {
      max-width: 390px;
      margin: 16px auto 40px auto;
      border-radius: 36px;
      border: 8px solid #1E0B36;
      box-shadow: 0 30px 70px -15px rgba(30, 11, 54, 0.35);
      overflow-x: hidden;
      background: #F7F5F0;
    }

    /* Glass-поды: органические блобы с внутренним бликом и радужной каймой */
    .glass-pod {
      background: linear-gradient(135deg, rgba(255,255,255,0.72), rgba(255,255,255,0.38));
      backdrop-filter: blur(18px);
      -webkit-backdrop-filter: blur(18px);
      border: 1px solid rgba(255,255,255,0.85);
      box-shadow:
        inset 0 1px 0 rgba(255,255,255,0.95),
        inset 0 -18px 32px -20px rgba(30,11,54,0.14),
        0 20px 44px -18px rgba(30,11,54,0.22);
      border-radius: 46% 54% 52% 48% / 44% 46% 54% 56%;
    }
    .glass-pod-soft {
      background: linear-gradient(150deg, rgba(255,255,255,0.8), rgba(255,255,255,0.42));
      backdrop-filter: blur(14px);
      -webkit-backdrop-filter: blur(14px);
      border: 1px solid rgba(255,255,255,0.9);
      box-shadow:
        inset 0 1px 0 rgba(255,255,255,0.95),
        0 14px 34px -16px rgba(30,11,54,0.2);
    }
    .iridescent-edge {
      position: relative;
    }
    .iridescent-edge::before {
      content: "";
      position: absolute;
      inset: -1px;
      border-radius: inherit;
      padding: 1px;
      background: linear-gradient(120deg, rgba(0,245,212,0.55), rgba(180,139,224,0.45), rgba(255,184,0,0.4));
      -webkit-mask: linear-gradient(#000 0 0) content-box, linear-gradient(#000 0 0);
      -webkit-mask-composite: xor;
      mask-composite: exclude;
      pointer-events: none;
    }

    /* Парящие ингредиенты: мягкий геометрический левитейт */
    @keyframes levitate {
      0%, 100% { transform: translateY(0) rotate(var(--rot, 0deg)); }
      50% { transform: translateY(-14px) rotate(calc(var(--rot, 0deg) + 2deg)); }
    }
    .float-slow { animation: levitate 7s ease-in-out infinite; }
    .float-mid { animation: levitate 5.2s ease-in-out infinite; }
    .float-fast { animation: levitate 3.8s ease-in-out infinite; }

    /* Капля мёда */
    @keyframes honey-drip {
      0% { transform: translateY(0) scaleY(0.6); opacity: 0; }
      30% { opacity: 1; transform: translateY(6px) scaleY(1); }
      100% { transform: translateY(26px) scaleY(1.15); opacity: 0; }
    }
    .honey-drop { animation: honey-drip 2.6s ease-in infinite; transform-origin: top center; }

    /* Молекулярная сеть: пульс узлов */
    @keyframes node-pulse {
      0%, 100% { transform: scale(1); }
      50% { transform: scale(1.08); }
    }
    .mol-node { animation: node-pulse 4s ease-in-out infinite; transform-origin: center; transform-box: fill-box; cursor: pointer; }
    .mol-node:hover { animation-duration: 1.2s; }

    /* Орбита 360°-сферы */
    #orbit-ring { transition: transform 0.06s linear; transform-origin: 210px 210px; }
    .orbit-item { transform-box: fill-box; transform-origin: center; }

    /* Sweep радара */
    @keyframes radar-sweep {
      from { transform: rotate(0deg); }
      to { transform: rotate(360deg); }
    }
    .radar-sweep {
      transform-origin: 100px 100px;
      animation: radar-sweep 6s linear infinite;
    }

    /* Кинетический заголовок: пословное появление */
    @keyframes word-rise {
      from { opacity: 0; transform: translateY(110%) rotate(3deg); }
      to { opacity: 1; transform: translateY(0) rotate(0); }
    }
    .kinetic-word { display: inline-block; animation: word-rise 0.9s cubic-bezier(0.22, 1, 0.36, 1) both; }

    /* Свечение CTA */
    @keyframes glow-turquoise {
      0%, 100% { box-shadow: 0 0 0 0 rgba(0,245,212,0.5), 0 10px 30px -10px rgba(0,245,212,0.55); }
      50% { box-shadow: 0 0 0 6px rgba(0,245,212,0.18), 0 14px 40px -8px rgba(0,245,212,0.7); }
    }
    .cta-glow { animation: glow-turquoise 2.8s ease-in-out infinite; }
    @keyframes glow-coral {
      0%, 100% { box-shadow: 0 0 0 0 rgba(255,46,76,0.4), 0 10px 30px -10px rgba(255,46,76,0.5); }
      50% { box-shadow: 0 0 0 6px rgba(255,46,76,0.14), 0 14px 40px -8px rgba(255,46,76,0.65); }
    }
    .cta-glow-coral { animation: glow-coral 3.4s ease-in-out infinite; }

    /* Бегущая строка микрозелени */
    @keyframes marquee-x {
      from { transform: translateX(0); }
      to { transform: translateX(-50%); }
    }
    .marquee-track { animation: marquee-x 26s linear infinite; }

    /* Hide scrollbar for clean horizontal pills */
    .no-scrollbar::-webkit-scrollbar { display: none; }
    .no-scrollbar { -ms-overflow-style: none; scrollbar-width: none; }

    /* Мобильный док: жестовая панель */
    .dock-fab {
      box-shadow: 0 10px 26px -6px rgba(255,46,76,0.6), inset 0 1px 0 rgba(255,255,255,0.4);
    }
    @keyframes tap-pop {
      0% { transform: scale(1); }
      40% { transform: scale(0.93); }
      100% { transform: scale(1); }
    }
    .tap-pop { animation: tap-pop 0.28s ease-out; }

    /* Checkout overlay */
    #checkout-overlay { transition: opacity 0.3s ease; }
  </style>
</head>
<body class="font-sans antialiased selection:bg-turquoise selection:text-midnight caustic-field">

  <!-- ===================================================================== -->
  <!-- Baddy Section: Builder Preview Bar — навигация по страницам шаблона     -->
  <!-- ===================================================================== -->
  <div id="builder-toolbar" class="sticky top-0 z-50 bg-midnight text-white border-b border-white/10 px-3 sm:px-6 py-2">
    <div class="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-2 text-xs">
      <div class="flex items-center gap-2.5">
        <span class="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-white/10 text-turquoise font-mono font-semibold">
          <span class="w-2 h-2 rounded-full bg-turquoise animate-pulse"></span>
          BADDY BUILDER READY
        </span>
        <span class="hidden md:inline text-white/50 font-mono">Template: BOTANICAL ALCHEMY v1.0 // Botanical Gastronomy</span>
      </div>

      <!-- Quick Page Switcher for Builder Preview -->
      <div class="flex items-center gap-1 overflow-x-auto no-scrollbar py-0.5">
        <button onclick="navigateTo('home')" data-nav-pill="home" class="builder-page-btn px-2.5 py-1 rounded-md font-mono text-[11px] bg-turquoise text-midnight font-semibold transition whitespace-nowrap">01. Spatial Home</button>
        <button onclick="navigateTo('catalog')" data-nav-pill="catalog" class="builder-page-btn px-2.5 py-1 rounded-md font-mono text-[11px] text-white/60 hover:bg-white/10 transition whitespace-nowrap">02. Molecular Catalog</button>
        <button onclick="navigateTo('product')" data-nav-pill="product" class="builder-page-btn px-2.5 py-1 rounded-md font-mono text-[11px] text-white/60 hover:bg-white/10 transition whitespace-nowrap">03. Terroir 360° Sphere</button>
        <button onclick="navigateTo('cart')" data-nav-pill="cart" class="builder-page-btn px-2.5 py-1 rounded-md font-mono text-[11px] text-white/60 hover:bg-white/10 transition whitespace-nowrap">04. Alchemist Cart</button>
        <button onclick="navigateTo('mobile')" data-nav-pill="mobile" class="builder-page-btn px-2.5 py-1 rounded-md font-mono text-[11px] text-white/60 hover:bg-white/10 transition whitespace-nowrap">05. Mobile Gesture View</button>
      </div>

      <!-- Desktop / Mobile 390px Toggle -->
      <div class="flex items-center gap-1.5 bg-black/30 p-1 rounded-lg border border-white/10">
        <button id="btn-desktop-view" onclick="setViewportMode('desktop')" class="px-2.5 py-1 rounded-md font-mono text-[11px] bg-orchid text-midnight font-semibold transition flex items-center gap-1">
          <svg class="w-3.5 h-3.5" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><rect x="2" y="3" width="20" height="14" rx="2"/><path d="M8 21h8M12 17v4"/></svg>
          Desktop 100%
        </button>
        <button id="btn-mobile-view" onclick="setViewportMode('mobile')" class="px-2.5 py-1 rounded-md font-mono text-[11px] text-white/50 hover:text-white transition flex items-center gap-1">
          <svg class="w-3.5 h-3.5" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><rect x="6" y="2" width="12" height="20" rx="2"/><path d="M12 18h.01"/></svg>
          Mobile 390px
        </button>
      </div>
    </div>
  </div>

  <!-- ===================================================================== -->
  <!-- MAIN APPLICATION VIEWPORT WRAPPER                                     -->
  <!-- ===================================================================== -->
  <div id="app-viewport" class="w-full min-h-screen flex flex-col">

    <!-- Baddy Section: Terroir Status Telemetry — живой статус-бар урожая -->
    <div class="bg-midnight text-white/80 text-[11px] font-mono py-2 px-4 border-b border-white/10">
      <div class="max-w-7xl mx-auto flex items-center justify-between gap-4">
        <span data-baddy-edit="text" data-baddy-editable="text" class="truncate">TERROIR: 43.8° N // ETNA VOLCANIC — DROP 01 IS LIVE</span>
        <span class="hidden sm:inline-flex items-center gap-4 shrink-0">
          <span class="inline-flex items-center gap-1.5 text-turquoise">
            <span class="w-1.5 h-1.5 rounded-full bg-turquoise"></span>
            FRESHNESS: <span id="telemetry-freshness">98.4%</span>
          </span>
          <span class="inline-flex items-center gap-1.5 text-honey">
            <span class="w-1.5 h-1.5 rounded-full bg-honey animate-pulse"></span>
            NEXT BATCH: <span id="telemetry-harvest">04:12:35</span>
          </span>
        </span>
      </div>
    </div>

    <!-- =================================================================== -->
    <!-- Baddy Section: Storefront Header — бренд, навигация, действия         -->
    <!-- =================================================================== -->
    <header class="sticky top-0 z-40 bg-alabaster/85 backdrop-blur-md border-b border-midnight/10">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 sm:h-20 flex items-center justify-between gap-4">
        <!-- Brand Logo: шестигранный лист-герб -->
        <a href="javascript:void(0)" onclick="navigateTo('home')" class="flex items-center gap-2.5 group shrink-0">
          <div class="w-9 h-9 rounded-2xl bg-midnight flex items-center justify-center text-turquoise group-hover:bg-orchid group-hover:text-midnight transition">
            <svg class="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M12 2.5 21 7.5v9L12 21.5 3 16.5v-9L12 2.5Z"/><path d="M12 7c2.8 1.2 4 3.4 4 6.2 0 2.2-1.6 3.6-4 4.3-2.4-.7-4-2.1-4-4.3C8 10.4 9.2 8.2 12 7Z" fill="currentColor" stroke="none"/></svg>
          </div>
          <div>
            <span data-baddy-edit="text" class="font-display font-bold text-lg sm:text-xl tracking-tight text-midnight block leading-none">BOTANICAL ALCHEMY</span>
            <span class="font-mono text-[9px] tracking-widest text-midnight/40 uppercase block mt-0.5">SCULPTURAL TASTE // DROP 01</span>
          </div>
        </a>

        <!-- Desktop Navigation Links -->
        <nav class="hidden lg:flex items-center gap-7 text-sm font-medium text-midnight/60">
          <button onclick="navigateTo('home')" data-main-nav="home" class="main-nav-link font-semibold text-midnight border-b-2 border-orchid pb-1 transition">SENSORY DROPS</button>
          <button onclick="navigateTo('catalog')" data-main-nav="catalog" class="main-nav-link hover:text-midnight pb-1 border-b-2 border-transparent transition">FLAVOR MATRIX</button>
          <button onclick="navigateTo('product')" data-main-nav="product" class="main-nav-link hover:text-midnight pb-1 border-b-2 border-transparent transition flex items-center gap-1.5">
            TERROIR 360° SPHERE
            <span class="px-1.5 py-0.5 text-[10px] font-mono font-bold rounded bg-turquoise text-midnight">3D</span>
          </button>
          <button onclick="navigateTo('cart')" data-main-nav="cart" class="main-nav-link hover:text-midnight pb-1 border-b-2 border-transparent transition">ALCHEMIST CART</button>
        </nav>

        <!-- Action Icons (Search, Cart, Mobile Menu) -->
        <div class="flex items-center gap-1.5 sm:gap-2.5">
          <button onclick="openSearchModal()" aria-label="Search botanicals" class="p-2.5 rounded-xl text-midnight/70 hover:bg-midnight/5 transition flex items-center gap-2">
            <svg class="w-5 h-5" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/></svg>
            <span class="hidden xl:inline text-xs font-mono text-midnight/40 pr-1">Search terroir...</span>
          </button>

          <button onclick="navigateTo('cart')" class="relative px-3.5 py-2 rounded-xl bg-midnight hover:bg-orchid text-alabaster hover:text-midnight font-display font-bold text-xs sm:text-sm flex items-center gap-2 shadow-sm transition">
            <svg class="w-4 h-4" fill="none" stroke="currentColor" stroke-width="2.2" viewBox="0 0 24 24"><path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4Z"/><path d="M3 6h18"/><path d="M16 10a4 4 0 0 1-8 0"/></svg>
            <span>Cart</span>
            <span id="cart-count-pill" class="px-1.5 py-0.5 rounded-md bg-turquoise text-midnight font-mono text-xs">3</span>
          </button>

          <button onclick="toggleMobileMenu()" aria-label="Toggle Menu" class="lg:hidden p-2.5 rounded-xl text-midnight hover:bg-midnight/5 transition">
            <svg class="w-5 h-5" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path d="M4 6h16M4 12h16M4 18h16"/></svg>
          </button>
        </div>
      </div>

      <!-- Mobile Dropdown Menu -->
      <div id="mobile-nav-panel" class="hidden lg:hidden bg-alabaster border-t border-midnight/10 px-4 py-4 space-y-2">
        <button onclick="navigateTo('home'); toggleMobileMenu()" class="w-full text-left px-3 py-2.5 rounded-xl font-display font-semibold text-sm hover:bg-midnight/5">01. Spatial Home</button>
        <button onclick="navigateTo('catalog'); toggleMobileMenu()" class="w-full text-left px-3 py-2.5 rounded-xl font-display font-semibold text-sm hover:bg-midnight/5">02. Molecular Catalog</button>
        <button onclick="navigateTo('product'); toggleMobileMenu()" class="w-full text-left px-3 py-2.5 rounded-xl font-display font-semibold text-sm hover:bg-midnight/5 flex items-center justify-between">
          <span>03. Terroir 360° Sphere</span>
          <span class="px-2 py-0.5 text-[10px] font-mono bg-turquoise rounded text-midnight">3D</span>
        </button>
        <button onclick="navigateTo('cart'); toggleMobileMenu()" class="w-full text-left px-3 py-2.5 rounded-xl font-display font-semibold text-sm hover:bg-midnight/5">04. Alchemist Cart</button>
        <button onclick="navigateTo('mobile'); toggleMobileMenu()" class="w-full text-left px-3 py-2.5 rounded-xl font-display font-semibold text-sm hover:bg-midnight/5">05. Mobile Gesture View</button>
      </div>
    </header>

    <!-- =================================================================== -->
    <!-- PAGE 1: SPATIAL HOME — сцена с левитирующими ингредиентами            -->
    <!-- =================================================================== -->
    <main id="page-home" class="page-section flex-1 relative overflow-hidden">

      <!-- Левитирующие ингредиенты (параллакс от мыши через CSS-переменные) -->
      <div id="ingredient-stage" class="absolute inset-0 pointer-events-none" aria-hidden="true">
        <!-- Маракуйя: половинка с зёрнами -->
        <div class="float-slow absolute left-[4%] top-[16%] w-28 sm:w-40 opacity-95" style="--rot:-8deg" data-depth="18">
          <svg viewBox="0 0 120 120" class="w-full drop-shadow-xl">
            <defs>
              <radialGradient id="pf-rind" cx="35%" cy="30%" r="80%">
                <stop offset="0%" stop-color="#8B5CF6"/><stop offset="55%" stop-color="#5B21B6"/><stop offset="100%" stop-color="#2E1065"/>
              </radialGradient>
              <radialGradient id="pf-pulp" cx="50%" cy="45%" r="65%">
                <stop offset="0%" stop-color="#FDE68A"/><stop offset="70%" stop-color="#FBBF24"/><stop offset="100%" stop-color="#D97706"/>
              </radialGradient>
            </defs>
            <circle cx="60" cy="60" r="56" fill="url(#pf-rind)"/>
            <circle cx="60" cy="60" r="46" fill="#3B0764"/>
            <circle cx="60" cy="60" r="42" fill="url(#pf-pulp)"/>
            <g fill="#1E0B36">
              <ellipse cx="46" cy="48" rx="3.4" ry="4.6"/><ellipse cx="66" cy="42" rx="3.2" ry="4.4"/><ellipse cx="80" cy="54" rx="3.4" ry="4.6"/>
              <ellipse cx="52" cy="68" rx="3.4" ry="4.6"/><ellipse cx="72" cy="66" rx="3" ry="4.2"/><ellipse cx="62" cy="82" rx="3.2" ry="4.4"/>
              <ellipse cx="40" cy="64" rx="2.8" ry="4"/><ellipse cx="84" cy="72" rx="2.8" ry="4"/>
            </g>
            <ellipse cx="42" cy="34" rx="18" ry="10" fill="#FFFFFF" opacity="0.35"/>
          </svg>
        </div>

        <!-- Соты с капающим мёдом -->
        <div class="float-mid absolute right-[6%] top-[12%] w-32 sm:w-44" style="--rot:6deg" data-depth="26">
          <svg viewBox="0 0 140 130" class="w-full drop-shadow-xl">
            <defs>
              <linearGradient id="hc-fill" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stop-color="#FCD34D"/><stop offset="100%" stop-color="#F59E0B"/>
              </linearGradient>
            </defs>
            <g stroke="#B45309" stroke-width="1.5">
              <path d="M35 20 50 11l15 9v18l-15 9-15-9V20Z" fill="url(#hc-fill)"/>
              <path d="M65 20 80 11l15 9v18l-15 9-15-9V20Z" fill="url(#hc-fill)" opacity="0.9"/>
              <path d="M50 47 65 38l15 9v18l-15 9-15-9V47Z" fill="url(#hc-fill)"/>
              <path d="M20 47 35 38l15 9v18l-15 9-15-9V47Z" fill="url(#hc-fill)" opacity="0.85"/>
              <path d="M80 47 95 38l15 9v18l-15 9-15-9V47Z" fill="url(#hc-fill)" opacity="0.8"/>
            </g>
            <path class="honey-drop" d="M72 84c0 0-4 6-4 10a4 4 0 0 0 8 0c0-4-4-10-4-10Z" fill="#F59E0B"/>
            <ellipse cx="50" cy="22" rx="10" ry="5" fill="#FFF7ED" opacity="0.55"/>
          </svg>
        </div>

        <!-- Инжир: целый и половинка -->
        <div class="float-fast absolute left-[10%] bottom-[14%] w-24 sm:w-32" style="--rot:10deg" data-depth="34">
          <svg viewBox="0 0 120 90" class="w-full drop-shadow-lg">
            <defs>
              <radialGradient id="fig-skin" cx="35%" cy="30%" r="85%">
                <stop offset="0%" stop-color="#A78BFA"/><stop offset="60%" stop-color="#7C3AED"/><stop offset="100%" stop-color="#4C1D95"/>
              </radialGradient>
              <radialGradient id="fig-flesh" cx="50%" cy="45%" r="65%">
                <stop offset="0%" stop-color="#FBCFE8"/><stop offset="60%" stop-color="#F472B6"/><stop offset="100%" stop-color="#BE185D"/>
              </radialGradient>
            </defs>
            <ellipse cx="34" cy="48" rx="26" ry="34" fill="url(#fig-skin)"/>
            <path d="M34 14c4-6 10-8 14-8-2 5-6 8-10 10" fill="#7FB069"/>
            <ellipse cx="34" cy="40" rx="14" ry="9" fill="#FFFFFF" opacity="0.3"/>
            <ellipse cx="86" cy="52" rx="26" ry="32" fill="url(#fig-skin)"/>
            <ellipse cx="86" cy="52" rx="19" ry="25" fill="url(#fig-flesh)"/>
            <g fill="#9D174D">
              <circle cx="80" cy="44" r="1.8"/><circle cx="90" cy="50" r="1.8"/><circle cx="82" cy="58" r="1.8"/><circle cx="92" cy="62" r="1.6"/><circle cx="84" cy="68" r="1.6"/>
            </g>
          </svg>
        </div>

        <!-- Колба-эликсир -->
        <div class="float-slow absolute right-[12%] bottom-[10%] w-20 sm:w-28" style="--rot:-5deg" data-depth="22">
          <svg viewBox="0 0 90 120" class="w-full drop-shadow-xl">
            <defs>
              <linearGradient id="flask-glass" x1="0" y1="0" x2="1" y2="0">
                <stop offset="0%" stop-color="#FFFFFF" stop-opacity="0.75"/><stop offset="50%" stop-color="#E0F2F1" stop-opacity="0.35"/><stop offset="100%" stop-color="#FFFFFF" stop-opacity="0.6"/>
              </linearGradient>
              <linearGradient id="flask-liquid" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stop-color="#00F5D4"/><stop offset="100%" stop-color="#0D9488"/>
              </linearGradient>
            </defs>
            <path d="M38 8h14v26c0 3 1 5 3 8 8 10 20 24 20 40a23 23 0 0 1-46 0c0-16 12-30 20-40 2-3 3-5 3-8V8Z" fill="url(#flask-glass)" stroke="#1E0B36" stroke-opacity="0.25"/>
            <path d="M27 74c8 4 28 4 36 0 2 3 3 6 3 8a21 21 0 0 1-42 0c0-2 1-5 3-8Z" fill="url(#flask-liquid)"/>
            <rect x="36" y="4" width="18" height="7" rx="3" fill="#B45309"/>
            <path d="M40 30c-4 6-10 13-13 20" stroke="#FFFFFF" stroke-opacity="0.8" stroke-width="3" stroke-linecap="round" fill="none"/>
            <circle cx="52" cy="60" r="3" fill="#FFFFFF" opacity="0.7"/>
            <circle cx="44" cy="70" r="2" fill="#FFFFFF" opacity="0.6"/>
          </svg>
        </div>

        <!-- Стеклянная сфера -->
        <div class="float-mid absolute left-[38%] top-[8%] w-16 sm:w-24 opacity-90" style="--rot:0deg" data-depth="40">
          <svg viewBox="0 0 100 100" class="w-full drop-shadow-lg">
            <defs>
              <radialGradient id="sphere-g" cx="32%" cy="28%" r="80%">
                <stop offset="0%" stop-color="#FFFFFF" stop-opacity="0.9"/><stop offset="45%" stop-color="#C4B5FD" stop-opacity="0.35"/><stop offset="100%" stop-color="#7C3AED" stop-opacity="0.5"/>
              </radialGradient>
            </defs>
            <circle cx="50" cy="50" r="44" fill="url(#sphere-g)" stroke="#FFFFFF" stroke-opacity="0.7"/>
            <ellipse cx="36" cy="32" rx="16" ry="9" fill="#FFFFFF" opacity="0.85" transform="rotate(-24 36 32)"/>
            <path d="M20 62c10 14 50 14 60 0" stroke="#FFFFFF" stroke-opacity="0.5" stroke-width="2" fill="none"/>
          </svg>
        </div>

        <!-- Молекула: сферы-связи -->
        <div class="float-fast absolute right-[32%] bottom-[20%] w-20 sm:w-28 opacity-90" style="--rot:-12deg" data-depth="30">
          <svg viewBox="0 0 120 90" class="w-full drop-shadow">
            <g stroke="#1E0B36" stroke-opacity="0.3" stroke-width="2.5">
              <line x1="30" y1="45" x2="62" y2="26"/><line x1="62" y1="26" x2="94" y2="44"/><line x1="30" y1="45" x2="60" y2="66"/><line x1="60" y1="66" x2="94" y2="44"/><line x1="62" y1="26" x2="60" y2="66"/>
            </g>
            <circle cx="30" cy="45" r="13" fill="#00F5D4"/><circle cx="62" cy="26" r="10" fill="#FF2E4C"/>
            <circle cx="94" cy="44" r="12" fill="#FFB800"/><circle cx="60" cy="66" r="9" fill="#B48BE0"/>
            <circle cx="30" cy="41" r="4" fill="#FFFFFF" opacity="0.7"/><circle cx="94" cy="40" r="3.6" fill="#FFFFFF" opacity="0.7"/>
          </svg>
        </div>
      </div>

      <!-- Hero-контент: кинетический заголовок + компас радара -->
      <div class="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-14 sm:pt-20 pb-20 grid lg:grid-cols-[1.25fr_1fr] gap-10 items-center min-h-[78vh]">
        <div>
          <div class="inline-flex items-center gap-2 px-3 py-1.5 rounded-full glass-pod-soft font-mono text-[10px] sm:text-[11px] tracking-widest text-midnight/70 mb-6">
            <span class="w-1.5 h-1.5 rounded-full bg-coral animate-pulse"></span>
            DROP 01 — ETNA VOLCANIC TERROIR // 43.8° N
          </div>

          <h1 class="font-display font-semibold text-midnight leading-[0.95] text-[13vw] sm:text-6xl lg:text-7xl xl:text-[5.2rem]">
            <span class="kinetic-word" style="animation-delay:0.05s">BOTANICAL</span><br/>
            <span class="kinetic-word font-serif italic text-transparent bg-clip-text bg-gradient-to-r from-orchid via-coral to-honey" style="animation-delay:0.22s">ALCHEMY</span><br/>
            <span class="kinetic-word" style="animation-delay:0.4s">SCULPTURAL&nbsp;TASTE</span>
          </h1>

          <p data-baddy-edit="text" class="mt-6 max-w-xl text-midnight/60 text-sm sm:text-base leading-relaxed">
            Museum-grade botanical gastronomy. Six rare cultivars, one volcanic terroir, zero compromise — hyperreal ingredients engineered into sculptural flavor.
          </p>

          <div class="mt-8 flex flex-wrap items-center gap-4">
            <button onclick="navigateTo('catalog')" class="cta-glow px-6 py-3.5 rounded-2xl bg-turquoise text-midnight font-display font-bold text-sm tracking-wide transition hover:brightness-105">
              ENTER SENSORY ORBIT →
            </button>
            <button onclick="navigateTo('cart')" class="cta-glow-coral px-6 py-3.5 rounded-2xl bg-coral text-white font-display font-bold text-sm tracking-wide transition hover:brightness-105">
              ACQUIRE // DISPATCH
            </button>
          </div>

          <div class="mt-10 flex items-center gap-6 font-mono text-[10px] sm:text-[11px] text-midnight/45">
            <span>ELEVATION: 720M</span><span class="w-px h-4 bg-midnight/15"></span>
            <span>HAND-HARVESTED</span><span class="w-px h-4 bg-midnight/15 hidden sm:block"></span>
            <span class="hidden sm:block">DROP 01 // 500 UNITS</span>
          </div>
        </div>

        <!-- Baddy Section: Sensory Radar Compass — радар совместимости вкуса -->
        <div class="glass-pod iridescent-edge relative p-6 sm:p-8 max-w-sm mx-auto w-full">
          <div class="flex items-center justify-between mb-4">
            <span class="font-mono text-[10px] tracking-widest text-midnight/50">SENSORY RADAR COMPASS</span>
            <span class="font-mono text-[10px] px-2 py-0.5 rounded-full bg-turquoise/20 text-teal-700 font-bold" id="radar-compat-badge">94% MATCH</span>
          </div>

          <svg id="sensory-radar" viewBox="0 0 200 200" class="w-full">
            <defs>
              <linearGradient id="radar-fill" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stop-color="#00F5D4" stop-opacity="0.5"/><stop offset="100%" stop-color="#B48BE0" stop-opacity="0.35"/>
              </linearGradient>
            </defs>
            <g stroke="#1E0B36" stroke-opacity="0.12" fill="none">
              <polygon points="100,28 162,73 140,147 60,147 38,73"/>
              <polygon points="100,52 144,84 129,132 71,132 56,84"/>
              <polygon points="100,76 126,94 118,118 82,118 74,94"/>
              <line x1="100" y1="100" x2="100" y2="28"/><line x1="100" y1="100" x2="162" y2="73"/>
              <line x1="100" y1="100" x2="140" y2="147"/><line x1="100" y1="100" x2="60" y2="147"/><line x1="100" y1="100" x2="38" y2="73"/>
            </g>
            <polygon id="radar-shape" points="100,36 152,76 132,140 68,140 46,78" fill="url(#radar-fill)" stroke="#1E0B36" stroke-opacity="0.5"/>
            <line class="radar-sweep" x1="100" y1="100" x2="100" y2="28" stroke="#00F5D4" stroke-width="1.5" stroke-opacity="0.8"/>
            <g class="cursor-pointer" onclick="cycleRadarProfile()">
              <circle cx="100" cy="36" r="5" fill="#FF2E4C"/><circle cx="152" cy="76" r="5" fill="#FFB800"/>
              <circle cx="132" cy="140" r="5" fill="#B48BE0"/><circle cx="68" cy="140" r="5" fill="#00F5D4"/><circle cx="46" cy="78" r="5" fill="#7FB069"/>
            </g>
            <g font-family="JetBrains Mono, monospace" font-size="8" fill="#1E0B36" opacity="0.75" text-anchor="middle">
              <text x="100" y="20">ACID</text><text x="170" y="70">UMAMI</text><text x="146" y="158">SWEET</text>
              <text x="54" y="158">FLORAL</text><text x="30" y="70">TERROIR</text>
            </g>
          </svg>

          <div class="mt-4 grid grid-cols-2 gap-2 font-mono text-[10px] text-midnight/60">
            <div class="flex items-center justify-between px-3 py-2 rounded-xl bg-white/60"><span>ACID</span><span class="font-bold" id="tv-acid">82%</span></div>
            <div class="flex items-center justify-between px-3 py-2 rounded-xl bg-white/60"><span>FLORAL</span><span class="font-bold" id="tv-floral">68%</span></div>
            <div class="flex items-center justify-between px-3 py-2 rounded-xl bg-white/60"><span>SWEET</span><span class="font-bold" id="tv-sweet">55%</span></div>
            <div class="flex items-center justify-between px-3 py-2 rounded-xl bg-white/60"><span>TERROIR</span><span class="font-bold text-teal-700" id="tv-terroir">91%</span></div>
          </div>
        </div>
      </div>

      <!-- Бегущая строка: микрозелень и съедобные цветы -->
      <div class="border-y border-midnight/10 bg-white/50 backdrop-blur-sm overflow-hidden py-3">
        <div class="marquee-track flex whitespace-nowrap font-mono text-[11px] tracking-widest text-midnight/55 gap-10 w-max">
          <span class="flex gap-10" id="marquee-a">
            <span>MICROGREENS — PEA SHOOTS</span><span>✦</span><span>SIGRID'S EATABLE FLOWERS</span><span>✦</span><span>BRINE-AGED FETA</span><span>✦</span><span>BLACK GARLIC PEARLS</span><span>✦</span><span>HEIRLOOM POLLEN</span><span>✦</span><span>BLUE LOTUS TEA</span><span>✦</span>
          </span>
          <span class="flex gap-10" aria-hidden="true">
            <span>MICROGREENS — PEA SHOOTS</span><span>✦</span><span>SIGRID'S EATABLE FLOWERS</span><span>✦</span><span>BRINE-AGED FETA</span><span>✦</span><span>BLACK GARLIC PEARLS</span><span>✦</span><span>HEIRLOOM POLLEN</span><span>✦</span><span>BLUE LOTUS TEA</span><span>✦</span>
          </span>
        </div>
      </div>
    </main>

    <!-- =================================================================== -->
    <!-- PAGE 2: MOLECULAR CATALOG — молекулярная карта вкусов + сетка товаров -->
    <!-- =================================================================== -->
    <main id="page-catalog" class="page-section hidden flex-1 py-10 sm:py-14">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid lg:grid-cols-[1fr_1.6fr] gap-10">

        <!-- Baddy Section: Molecular Flavor Graph — интерактивная карта узлов вкуса -->
        <div class="glass-pod iridescent-edge relative p-6 sm:p-8 self-start lg:sticky lg:top-28">
          <div class="flex items-center justify-between mb-2">
            <span class="font-mono text-[10px] tracking-widest text-midnight/50">MOLECULAR FLAVOR GRAPH</span>
            <span class="font-mono text-[10px] text-midnight/40">v2.1</span>
          </div>
          <p class="font-display text-2xl sm:text-3xl font-semibold text-midnight leading-tight mb-4">Mapping the <span class="font-serif italic text-orchid">flavor matrix</span></p>

          <svg id="flavor-graph" viewBox="0 0 260 260" class="w-full">
            <defs>
              <radialGradient id="node-g" cx="35%" cy="30%" r="80%">
                <stop offset="0%" stop-color="#FFFFFF"/><stop offset="100%" stop-color="#DDD6FE"/>
              </radialGradient>
            </defs>
            <g stroke="#1E0B36" stroke-opacity="0.18" stroke-width="1.5">
              <line x1="130" y1="130" x2="130" y2="42"/><line x1="130" y1="130" x2="206" y2="86"/>
              <line x1="130" y1="130" x2="206" y2="174"/><line x1="130" y1="130" x2="130" y2="218"/>
              <line x1="130" y1="130" x2="54" y2="174"/><line x1="130" y1="130" x2="54" y2="86"/>
              <line x1="130" y1="42" x2="206" y2="86"/><line x1="206" y1="86" x2="206" y2="174"/>
              <line x1="206" y1="174" x2="130" y2="218"/><line x1="130" y1="218" x2="54" y2="174"/>
              <line x1="54" y1="174" x2="54" y2="86"/><line x1="54" y1="86" x2="130" y2="42"/>
            </g>
            <g font-family="JetBrains Mono, monospace" font-size="9" fill="#1E0B36" opacity="0.6" text-anchor="middle">
              <text x="130" y="34">ACID 82%</text><text x="216" y="82">UMAMI 14%</text><text x="216" y="188">SWEET 55%</text>
              <text x="130" y="232">TERROIR 91%</text><text x="44" y="188">FLORAL 68%</text><text x="44" y="82">FERMENTED 47%</text>
            </g>
            <g id="mol-nodes">
              <g class="mol-node" data-flavor="acid" onclick="selectFlavor('acid')"><circle cx="130" cy="42" r="16" fill="url(#node-g)" stroke="#00F5D4" stroke-width="2"/><text x="130" y="46" text-anchor="middle" font-size="11">🍋</text></g>
              <g class="mol-node" data-flavor="umami" style="animation-delay:.4s" onclick="selectFlavor('umami')"><circle cx="206" cy="86" r="16" fill="url(#node-g)" stroke="#FFB800" stroke-width="2"/><text x="206" y="90" text-anchor="middle" font-size="11">🍄</text></g>
              <g class="mol-node" data-flavor="sweet" style="animation-delay:.8s" onclick="selectFlavor('sweet')"><circle cx="206" cy="174" r="16" fill="url(#node-g)" stroke="#FF2E4C" stroke-width="2"/><text x="206" y="178" text-anchor="middle" font-size="11">🍯</text></g>
              <g class="mol-node" data-flavor="terroir" style="animation-delay:1.2s" onclick="selectFlavor('terroir')"><circle cx="130" cy="218" r="16" fill="url(#node-g)" stroke="#7FB069" stroke-width="2"/><text x="130" y="222" text-anchor="middle" font-size="11">🌿</text></g>
              <g class="mol-node" data-flavor="floral" style="animation-delay:1.6s" onclick="selectFlavor('floral')"><circle cx="54" cy="174" r="16" fill="url(#node-g)" stroke="#B48BE0" stroke-width="2"/><text x="54" y="178" text-anchor="middle" font-size="11">🌸</text></g>
              <g class="mol-node" data-flavor="fermented" style="animation-delay:2s" onclick="selectFlavor('fermented')"><circle cx="54" cy="86" r="16" fill="url(#node-g)" stroke="#1E0B36" stroke-width="2"/><text x="54" y="90" text-anchor="middle" font-size="11">⚗️</text></g>
            </g>
            <circle cx="130" cy="130" r="22" fill="#1E0B36"/>
            <text x="130" y="134" text-anchor="middle" font-size="10" fill="#00F5D4" font-family="JetBrains Mono, monospace">BA.01</text>
          </svg>

          <div class="mt-4 flex items-center justify-between px-4 py-3 rounded-2xl bg-white/60">
            <span class="font-mono text-[10px] text-midnight/55">FLAVOR PAIRING</span>
            <span class="font-mono text-sm font-bold text-teal-700" id="pairing-pct">94% COMPATIBILITY</span>
          </div>
          <p class="mt-3 font-mono text-[10px] text-midnight/45 leading-relaxed">TAP A NODE TO FILTER THE BOTANICAL CATALOG BY ITS MOLECULAR SIGNATURE.</p>
        </div>

        <!-- Baddy Section: Botanical Product Grid — карточки с фильтрами -->
        <div>
          <div class="flex flex-wrap items-end justify-between gap-4 mb-6">
            <div>
              <p class="font-mono text-[10px] tracking-widest text-midnight/45 mb-2">MOLECULAR FLAVOR MATRIX // THE BOTANICAL CATALOG</p>
              <h2 class="font-display text-3xl sm:text-5xl font-semibold text-midnight leading-none">The Botanical <span class="font-serif italic text-coral">Catalog</span></h2>
            </div>
            <span class="font-mono text-[10px] px-3 py-1.5 rounded-full glass-pod-soft text-midnight/60" id="catalog-count">6 CULTIVARS // DROP 01</span>
          </div>

          <!-- Filter tags -->
          <div class="flex flex-wrap gap-2 mb-8" id="filter-tags">
            <button data-tag="all" onclick="setFilter('all')" class="filter-tag px-3.5 py-1.5 rounded-full font-mono text-[11px] font-semibold bg-midnight text-alabaster transition">ALL</button>
            <button data-tag="foraged" onclick="setFilter('foraged')" class="filter-tag px-3.5 py-1.5 rounded-full font-mono text-[11px] bg-white/70 text-midnight/60 hover:bg-white transition">FORAGED</button>
            <button data-tag="small-batch" onclick="setFilter('small-batch')" class="filter-tag px-3.5 py-1.5 rounded-full font-mono text-[11px] bg-white/70 text-midnight/60 hover:bg-white transition">SMALL-BATCH</button>
            <button data-tag="live-culture" onclick="setFilter('live-culture')" class="filter-tag px-3.5 py-1.5 rounded-full font-mono text-[11px] bg-white/70 text-midnight/60 hover:bg-white transition">LIVE CULTURE</button>
            <button data-tag="raw" onclick="setFilter('raw')" class="filter-tag px-3.5 py-1.5 rounded-full font-mono text-[11px] bg-white/70 text-midnight/60 hover:bg-white transition">RAW</button>
            <button data-tag="terroir" onclick="setFilter('terroir')" class="filter-tag px-3.5 py-1.5 rounded-full font-mono text-[11px] bg-white/70 text-midnight/60 hover:bg-white transition">TERROIR</button>
          </div>

          <div id="catalog-grid" class="grid sm:grid-cols-2 gap-5"><!-- JS renders cards --></div>
        </div>
      </div>
    </main>

    <!-- =================================================================== -->
    <!-- PAGE 3: TERROIR 360° SPHERE — интерактивная сфера происхождения        -->
    <!-- =================================================================== -->
    <main id="page-product" class="page-section hidden flex-1 py-10 sm:py-14">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid lg:grid-cols-2 gap-10 items-center">

        <!-- Baddy Section: Terroir 360 Sphere — drag-вращение орбиты -->
        <div class="glass-pod iridescent-edge relative p-6 sm:p-10 max-w-lg mx-auto w-full select-none">
          <div class="flex items-center justify-between mb-4">
            <span class="font-mono text-[10px] tracking-widest text-midnight/50">360° TERROIR ORBIT // DRAG TO ROTATE</span>
            <span class="font-mono text-[10px] px-2 py-0.5 rounded-full bg-honey/20 text-amber-700 font-bold" id="orbit-deg">0°</span>
          </div>

          <svg id="terroir-sphere" viewBox="0 0 420 420" class="w-full cursor-grab active:cursor-grabbing touch-none">
            <defs>
              <radialGradient id="orb-core" cx="38%" cy="32%" r="80%">
                <stop offset="0%" stop-color="#FFFFFF" stop-opacity="0.95"/><stop offset="55%" stop-color="#E9E4F5" stop-opacity="0.5"/><stop offset="100%" stop-color="#B48BE0" stop-opacity="0.55"/>
              </radialGradient>
              <linearGradient id="elixir-liquid" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stop-color="#FB7185"/><stop offset="100%" stop-color="#BE123C"/>
              </linearGradient>
            </defs>

            <!-- стеклянная сфера -->
            <circle cx="210" cy="210" r="150" fill="url(#orb-core)" stroke="#FFFFFF" stroke-opacity="0.8" stroke-width="2"/>
            <ellipse cx="165" cy="130" rx="52" ry="24" fill="#FFFFFF" opacity="0.8" transform="rotate(-22 165 130)"/>
            <path d="M75 260c40 60 230 60 270 0" stroke="#FFFFFF" stroke-opacity="0.5" stroke-width="2.5" fill="none"/>

            <!-- орбита с ингредиентами (вращается) -->
            <g id="orbit-ring">
              <circle cx="210" cy="210" r="118" fill="none" stroke="#1E0B36" stroke-opacity="0.15" stroke-dasharray="3 7"/>
              <!-- кровавый апельсин -->
              <g class="orbit-item" transform="translate(210,92)">
                <circle r="17" fill="#F97316" stroke="#C2410C" stroke-width="1.5"/>
                <circle r="12" fill="#FFEDD5"/>
                <g stroke="#EA580C" stroke-width="1.4"><line x1="0" y1="-12" x2="0" y2="12"/><line x1="-12" y1="0" x2="12" y2="0"/><line x1="-8.5" y1="-8.5" x2="8.5" y2="8.5"/><line x1="-8.5" y1="8.5" x2="8.5" y2="-8.5"/></g>
              </g>
              <!-- инжир -->
              <g class="orbit-item" transform="translate(311,149)">
                <ellipse rx="12" ry="16" fill="#7C3AED"/><ellipse cy="-2" rx="7" ry="11" fill="#F472B6"/>
                <circle cx="-2" cy="-4" r="1.2" fill="#9D174D"/><circle cx="2" cy="0" r="1.2" fill="#9D174D"/><circle cx="-1" cy="5" r="1.2" fill="#9D174D"/>
              </g>
              <!-- розмарин -->
              <g class="orbit-item" transform="translate(311,271)">
                <line x1="0" y1="14" x2="0" y2="-14" stroke="#166534" stroke-width="2.5" stroke-linecap="round"/>
                <g stroke="#15803D" stroke-width="1.6" stroke-linecap="round"><line x1="0" y1="-8" x2="-7" y2="-13"/><line x1="0" y1="-4" x2="7" y2="-9"/><line x1="0" y1="0" x2="-7" y2="-5"/><line x1="0" y1="4" x2="7" y2="-1"/><line x1="0" y1="8" x2="-6" y2="4"/></g>
              </g>
              <!-- перечницы -->
              <g class="orbit-item" transform="translate(210,328)">
                <circle cx="-6" cy="2" r="7" fill="#44403C"/><circle cx="6" cy="-3" r="6" fill="#57534E"/><circle cx="2" cy="7" r="5" fill="#292524"/>
                <circle cx="-8" cy="0" r="2" fill="#A8A29E"/><circle cx="5" cy="-5" r="1.6" fill="#A8A29E"/>
              </g>
              <!-- капли эликсира -->
              <g class="orbit-item" transform="translate(109,271)">
                <path d="M0-14C4-6 8-2 8 4a8 8 0 1 1-16 0c0-6 4-10 8-18Z" transform="translate(0,10)" fill="#00F5D4" opacity="0.9"/>
                <circle cx="9" cy="-4" r="3" fill="#99F6E4"/>
              </g>
              <!-- микрозелень -->
              <g class="orbit-item" transform="translate(109,149)">
                <g stroke="#16A34A" stroke-width="2" stroke-linecap="round" fill="none"><path d="M0 12C-2 4-8 0-12-2"/><path d="M0 12C0 2 2-4 4-10"/><path d="M0 12C2 6 8 4 12 4"/></g>
                <circle cx="-12" cy="-2" r="3" fill="#4ADE80"/><circle cx="4" cy="-10" r="3.4" fill="#4ADE80"/><circle cx="12" cy="4" r="2.6" fill="#4ADE80"/>
              </g>
            </g>

            <!-- колба-эликсир в центре -->
            <g transform="translate(210,222)">
              <path d="M-13-58h26v20c0 3 1 5 3 8 7 9 17 21 17 34a23 23 0 0 1-46 0c0-13 10-25 17-34 2-3 3-5 3-8v-20Z" fill="#FFFFFF" fill-opacity="0.75" stroke="#1E0B36" stroke-opacity="0.3"/>
              <path d="M-19 4c8 4 30 4 38 0 2 3 3 5 3 8a22 22 0 0 1-44 0c0-3 1-5 3-8Z" fill="url(#elixir-liquid)"/>
              <rect x="-15" y="-63" width="30" height="8" rx="4" fill="#B45309"/>
              <circle cx="-8" cy="-8" r="3" fill="#FFFFFF" opacity="0.8"/><circle cx="7" cy="8" r="2" fill="#FFFFFF" opacity="0.7"/>
            </g>

            <!-- кольцевая подпись -->
            <defs><path id="orbit-label-path" d="M210,50 a160,160 0 1,1 -0.01,0"/></defs>
            <g font-family="JetBrains Mono, monospace" font-size="11" fill="#1E0B36" opacity="0.55" letter-spacing="3">
              <text><textPath href="#orbit-label-path" startOffset="2%">TERROIR: ETNA VOLCANIC SOIL • ELEVATION: 720M • ORGANIC BIO-MASS: 100% • COLD-PRESSED EXTRACTION • ZERO HEAT • </textPath></text>
            </g>
          </svg>

          <div class="mt-4 grid grid-cols-3 gap-2 font-mono text-[9px] sm:text-[10px] text-center text-midnight/55">
            <div class="px-2 py-2.5 rounded-xl bg-white/60">ORGANIC BIO-MASS<br/><span class="text-midnight font-bold text-xs">100%</span></div>
            <div class="px-2 py-2.5 rounded-xl bg-white/60">COLD-PRESSED<br/><span class="text-midnight font-bold text-xs">0°C EXTRACTION</span></div>
            <div class="px-2 py-2.5 rounded-xl bg-white/60">HEAT EXPOSURE<br/><span class="text-midnight font-bold text-xs">ZERO</span></div>
          </div>
        </div>

        <!-- Baddy Section: Product Detail — дроп, цена, объём, радар-профиль -->
        <div>
          <div class="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-midnight text-turquoise font-mono text-[10px] tracking-widest mb-5">
            <span class="w-1.5 h-1.5 rounded-full bg-turquoise animate-pulse"></span>
            DROP 01 // SMALL-BATCH BOTANICALS
          </div>
          <h2 class="font-display text-3xl sm:text-5xl font-semibold text-midnight leading-[1.02] mb-2">BLOOD ORANGE & FIG <span class="font-serif italic text-coral">ELIXIR</span></h2>
          <p class="font-mono text-[11px] tracking-widest text-midnight/45 mb-5">// 360° TERROIR ORBIT</p>

          <div class="flex items-baseline gap-3 mb-5">
            <span class="font-display text-4xl font-bold text-midnight" id="pdp-price">$18.50</span>
            <span class="font-mono text-sm text-midnight/40 line-through">$24.00</span>
            <span class="font-mono text-[10px] px-2 py-0.5 rounded-full bg-coral/15 text-coral font-bold">DROP PRICE</span>
            <span class="ml-auto font-mono text-xs text-amber-600">★ 4.9 (142 reviews)</span>
          </div>

          <p data-baddy-edit="text" class="text-midnight/60 text-sm leading-relaxed mb-6 max-w-lg">Sensory profile: volcanic blood orange pressed at dawn, macerated with heirloom fig and a whisper of rosemary. Bright acid spine, honeyed mid-palate, mineral finish.</p>

          <!-- Volume selector -->
          <div class="mb-6">
            <p class="font-mono text-[10px] tracking-widest text-midnight/45 mb-2.5">VOLUME SELECTOR</p>
            <div class="flex gap-2" id="volume-pills">
              <button data-volume="250" data-price="18.50" onclick="setVolume('250',18.50)" class="vol-pill px-4 py-2 rounded-xl font-mono text-xs bg-midnight text-alabaster font-bold transition">250 ML</button>
              <button data-volume="500" data-price="32.00" onclick="setVolume('500',32.00)" class="vol-pill px-4 py-2 rounded-xl font-mono text-xs bg-white/70 text-midnight/60 transition">500 ML</button>
              <button data-volume="750" data-price="44.00" onclick="setVolume('750',44.00)" class="vol-pill px-4 py-2 rounded-xl font-mono text-xs bg-white/70 text-midnight/60 transition">750 ML</button>
            </div>
          </div>

          <!-- Radar profile -->
          <div class="glass-pod-soft p-4 mb-6 max-w-md">
            <p class="font-mono text-[10px] tracking-widest text-midnight/45 mb-2">SENSORY PROFILE // HEXAGON TELEMETRY</p>
            <svg viewBox="0 0 220 130" class="w-full max-w-sm">
              <g stroke="#1E0B36" stroke-opacity="0.1" fill="none"><polygon points="110,12 190,34 190,96 110,118 30,96 30,34"/><polygon points="110,34 160,46 160,88 110,100 60,88 60,46"/></g>
              <polygon points="110,12 184,32 150,104 34,76 80,30" fill="rgba(0,245,212,0.28)" stroke="#0D9488" stroke-width="1.5"/>
              <g font-family="JetBrains Mono, monospace" font-size="8.5" fill="#1E0B36" opacity="0.7" text-anchor="middle">
                <text x="110" y="8">ACID 82%</text><text x="196" y="30">UMAMI 14%</text><text x="196" y="108">SWEET 55%</text>
                <text x="110" y="130">TERROIR 91%</text><text x="24" y="108">FLORAL 68%</text><text x="24" y="30">FERMENT 47%</text>
              </g>
            </svg>
          </div>

          <!-- Pairings -->
          <div class="mb-7">
            <p class="font-mono text-[10px] tracking-widest text-midnight/45 mb-2.5">SENSORY PAIRINGS</p>
            <div class="flex flex-wrap gap-2">
              <span class="px-3.5 py-1.5 rounded-full bg-white/70 border border-midnight/10 font-mono text-[11px] text-midnight/70">ARTISAN BURRATA</span>
              <span class="px-3.5 py-1.5 rounded-full bg-white/70 border border-midnight/10 font-mono text-[11px] text-midnight/70">CHARRED SOURDOUGH</span>
              <span class="px-3.5 py-1.5 rounded-full bg-white/70 border border-midnight/10 font-mono text-[11px] text-midnight/70">WILD GAME</span>
            </div>
          </div>

          <button onclick="acquireElixir()" class="cta-glow-coral w-full sm:w-auto px-8 py-4 rounded-2xl bg-gradient-to-r from-coral to-orchid text-white font-display font-bold text-sm tracking-wide transition hover:brightness-105" id="pdp-cta">
            ACQUIRE // DISPATCH TO TABLE ($18.50)
          </button>
          <p class="mt-4 font-mono text-[10px] text-midnight/45">FRESHLY DISPATCHED FROM ORIGIN • NEXT BATCH IN <span class="text-honey font-bold" id="pdp-countdown">04:12:35</span></p>
        </div>
      </div>
    </main>

    <!-- =================================================================== -->
    <!-- PAGE 4: ALCHEMIST CART — корзина, допы, чекаут-оверлей              -->
    <!-- =================================================================== -->
    <main id="page-cart" class="page-section hidden flex-1 py-10 sm:py-14">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <p class="font-mono text-[10px] tracking-widest text-midnight/45 mb-2">ALCHEMIST CART // LIVE ORDER STATE</p>
        <h2 class="font-display text-3xl sm:text-5xl font-semibold text-midnight mb-8">Your <span class="font-serif italic text-orchid">Alchemist Cart</span></h2>

        <div class="grid lg:grid-cols-[1.6fr_1fr] gap-8 items-start">
          <div>
            <!-- Baddy Section: Free Dispatch Banner -->
            <div class="iridescent-edge rounded-3xl p-[1px] mb-6">
              <div class="rounded-3xl bg-gradient-to-r from-teal-400 via-turquoise to-sage px-5 py-4 flex items-center gap-3">
                <svg class="w-6 h-6 shrink-0 text-midnight" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path d="M20 6 9 17l-5-5"/></svg>
                <div class="flex-1">
                  <p class="font-display font-bold text-midnight text-sm sm:text-base">FREE DISPATCH REACHED</p>
                  <div class="h-1.5 mt-1.5 rounded-full bg-midnight/20 overflow-hidden"><div class="h-full w-full bg-midnight rounded-full"></div></div>
                </div>
                <span class="font-mono text-[10px] text-midnight/70 whitespace-nowrap">COURIER ASSIGNED</span>
              </div>
            </div>

            <!-- Baddy Section: Cart Items -->
            <div id="cart-items" class="space-y-4 mb-8"><!-- JS renders строки корзины --></div>

            <!-- Baddy Section: Sensory Pairing Add-ons -->
            <div>
              <p class="font-mono text-[10px] tracking-widest text-midnight/45 mb-3">SENSORY PAIRING ADD-ONS // TAP + TO ENHANCE</p>
              <div class="flex flex-wrap gap-4" id="addon-row">
                <button onclick="addAddon('tomato')" class="addon-pod group w-[86px] text-center">
                  <div class="w-16 h-16 mx-auto rounded-full glass-pod flex items-center justify-center transition group-hover:scale-105">
                    <svg viewBox="0 0 40 40" class="w-9 h-9"><circle cx="20" cy="22" r="13" fill="#EF4444"/><circle cx="16" cy="18" r="4" fill="#FCA5A5" opacity="0.8"/><path d="M20 9c-2-3-5-3-6-2 1 2 3 3 6 2Zm0 0c2-3 5-3 6-2-1 2-3 3-6 2Z" fill="#16A34A"/><path d="M20 9v4" stroke="#166534" stroke-width="1.6" stroke-linecap="round"/></svg>
                  </div>
                  <p class="mt-1.5 font-mono text-[9px] text-midnight/55">HEIRLOOM TOMATO</p>
                  <p class="font-mono text-[9px] font-bold text-coral">+$6.00</p>
                </button>
                <button onclick="addAddon('truffle')" class="addon-pod group w-[86px] text-center">
                  <div class="w-16 h-16 mx-auto rounded-full glass-pod flex items-center justify-center transition group-hover:scale-105">
                    <svg viewBox="0 0 40 40" class="w-9 h-9"><ellipse cx="20" cy="24" rx="12" ry="8" fill="#78716C"/><path d="M12 22c2-6 6-9 8-9s6 3 8 9" fill="#A8A29E"/><circle cx="17" cy="22" r="1.4" fill="#44403C"/><circle cx="23" cy="24" r="1.2" fill="#44403C"/><circle cx="20" cy="20" r="1" fill="#44403C"/></svg>
                  </div>
                  <p class="mt-1.5 font-mono text-[9px] text-midnight/55">WHITE TRUFFLE</p>
                  <p class="font-mono text-[9px] font-bold text-coral">+$14.00</p>
                </button>
                <button onclick="addAddon('garlic')" class="addon-pod group w-[86px] text-center">
                  <div class="w-16 h-16 mx-auto rounded-full glass-pod flex items-center justify-center transition group-hover:scale-105">
                    <svg viewBox="0 0 40 40" class="w-9 h-9"><path d="M20 8c-5 2-8 7-8 13 0 6 4 11 8 11s8-5 8-11c0-6-3-11-8-13Z" fill="#F5F5DC" stroke="#D6D3B8"/><path d="M20 8v22M15 13c-2 4-2 9 0 13M25 13c2 4 2 9 0 13" stroke="#D6D3B8" stroke-width="1.2" fill="none"/><path d="M18 8c0-2 1-3 2-3s2 1 2 3" stroke="#7FB069" stroke-width="2" fill="none" stroke-linecap="round"/></svg>
                  </div>
                  <p class="mt-1.5 font-mono text-[9px] text-midnight/55">BLACK GARLIC</p>
                  <p class="font-mono text-[9px] font-bold text-coral">+$4.00</p>
                </button>
                <button onclick="addAddon('oil')" class="addon-pod group w-[86px] text-center">
                  <div class="w-16 h-16 mx-auto rounded-full glass-pod flex items-center justify-center transition group-hover:scale-105">
                    <svg viewBox="0 0 40 40" class="w-9 h-9"><path d="M17 6h6v8c0 2 1 3 2 5 3 4 6 8 6 12a8 8 0 0 1-16 0c0-4 3-8 6-12 1-2 2-3 2-5V6Z" fill="#FDE68A" stroke="#B45309" stroke-width="1.2"/><path d="M14 28c3 2 9 2 12 0 1 1 1 2 1 3a7 7 0 0 1-14 0c0-1 0-2 1-3Z" fill="#F59E0B"/><rect x="16" y="4" width="8" height="4" rx="2" fill="#92400E"/></svg>
                  </div>
                  <p class="mt-1.5 font-mono text-[9px] text-midnight/55">INFUSED OIL</p>
                  <p class="font-mono text-[9px] font-bold text-coral">+$8.00</p>
                </button>
                <button onclick="addAddon('sorrel')" class="addon-pod group w-[86px] text-center">
                  <div class="w-16 h-16 mx-auto rounded-full glass-pod flex items-center justify-center transition group-hover:scale-105">
                    <svg viewBox="0 0 40 40" class="w-9 h-9"><path d="M20 34C12 28 8 20 10 10c8 2 14 8 14 18 0-10 6-16 10-18 2 10-2 18-10 24Z" fill="#4ADE80" stroke="#16A34A" stroke-width="1.4"/><path d="M20 34V14" stroke="#15803D" stroke-width="1.4"/></svg>
                  </div>
                  <p class="mt-1.5 font-mono text-[9px] text-midnight/55">WILD SORREL</p>
                  <p class="font-mono text-[9px] font-bold text-coral">+$3.00</p>
                </button>
              </div>
            </div>
          </div>

          <!-- Baddy Section: Dispatch Summary — итоги, промокод, оплата -->
          <div class="glass-pod iridescent-edge p-6 sm:p-8 lg:sticky lg:top-28">
            <p class="font-mono text-[10px] tracking-widest text-midnight/50 mb-5">DISPATCH SUMMARY // EXPRESS CHECKOUT</p>

            <div class="space-y-3 font-mono text-xs text-midnight/65 mb-5">
              <div class="flex justify-between"><span>SUBTOTAL</span><span class="font-bold text-midnight" id="sum-subtotal">$124.50</span></div>
              <div class="flex justify-between"><span>EXPRESS DISPATCH</span><span class="font-bold text-teal-700">FREE</span></div>
              <div class="flex justify-between"><span>TERROIR SOURCING FEE</span><span class="font-bold text-midnight">$0.00</span></div>
              <div class="flex justify-between hidden" id="sum-promo-row"><span class="text-coral">SENSORY10 −10%</span><span class="font-bold text-coral" id="sum-promo">−$12.45</span></div>
              <div class="border-t border-midnight/10 pt-3 flex justify-between items-baseline">
                <span class="tracking-widest">TOTAL</span>
                <span class="font-display text-3xl font-bold text-midnight" id="sum-total">$124.50</span>
              </div>
            </div>

            <div class="flex gap-2 mb-4">
              <input id="promo-input" placeholder="PROMO CODE" class="flex-1 min-w-0 px-3.5 py-2.5 rounded-xl bg-white/80 border border-midnight/10 font-mono text-xs uppercase placeholder:text-midnight/30 focus:outline-none focus:border-orchid"/>
              <button onclick="applyPromo()" class="px-4 py-2.5 rounded-xl bg-midnight text-turquoise font-mono text-[11px] font-bold transition hover:bg-orchid hover:text-midnight">APPLY</button>
            </div>

            <div class="flex gap-1.5 mb-4 p-1 rounded-xl bg-white/60 border border-midnight/10" id="pay-tabs">
              <button data-pay="apple" onclick="setPayTab('apple')" class="pay-tab flex-1 py-2 rounded-lg font-mono text-[10px] font-bold bg-midnight text-white transition">APPLE PAY</button>
              <button data-pay="card" onclick="setPayTab('card')" class="pay-tab flex-1 py-2 rounded-lg font-mono text-[10px] text-midnight/50 transition">CARD</button>
              <button data-pay="crypto" onclick="setPayTab('crypto')" class="pay-tab flex-1 py-2 rounded-lg font-mono text-[10px] text-midnight/50 transition">CRYPTO · WEB3</button>
            </div>

            <input placeholder="DISPATCH ADDRESS // STREET, CITY, REGION" class="w-full px-3.5 py-2.5 mb-2 rounded-xl bg-white/80 border border-midnight/10 font-mono text-xs placeholder:text-midnight/30 focus:outline-none focus:border-orchid"/>

            <button onclick="confirmDispatch()" class="cta-glow-coral w-full py-4 rounded-2xl bg-gradient-to-r from-coral to-orchid text-white font-display font-bold text-sm tracking-wide transition hover:brightness-105" id="checkout-cta">
              CONFIRM DISPATCH & PAY NOW ($124.50)
            </button>
            <p class="mt-3 font-mono text-[9px] text-midnight/40 leading-relaxed text-center">BY CONFIRMING YOU ACCEPT THE ALCHEMIST CHARTER. CARBON-NEGATIVE COLD-CHAIN COURIER. SENSORY10 APPLIES 10% OFF.</p>
          </div>
        </div>
      </div>
    </main>

    <!-- =================================================================== -->
    <!-- PAGE 5: MOBILE GESTURE VIEW — док-бар с навигацией жестами            -->
    <!-- =================================================================== -->
    <main id="page-mobile" class="page-section hidden flex-1 py-10 sm:py-16">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid lg:grid-cols-2 gap-12 items-center">
        <div>
          <p class="font-mono text-[10px] tracking-widest text-midnight/45 mb-2">MOBILE GESTURE VIEW // THUMB-ZONE FIRST</p>
          <h2 class="font-display text-3xl sm:text-5xl font-semibold text-midnight leading-tight mb-5">One-thumb 
            <span class="font-serif italic text-coral">command</span> of the entire kitchen</h2>
          <p data-baddy-edit="text" class="text-midnight/60 text-sm sm:text-base leading-relaxed mb-7 max-w-md">A floating glass dock holds Home, Flavor Matrix, the 360° Sphere and Cart. The center dispatch FAB answers a long-press with a haptic pulse — acquire without leaving the feed.</p>
          <ul class="space-y-3 font-mono text-xs text-midnight/65">
            <li class="flex items-center gap-3"><span class="w-7 h-7 rounded-full bg-turquoise/25 text-teal-700 flex items-center justify-center font-bold">1</span> FLOATING GLASS DOCK — never leaves the thumb zone</li>
            <li class="flex items-center gap-3"><span class="w-7 h-7 rounded-full bg-coral/20 text-coral flex items-center justify-center font-bold">2</span> HAPTIC DISPATCH FAB — long-press to acquire</li>
            <li class="flex items-center gap-3"><span class="w-7 h-7 rounded-full bg-orchid/20 text-purple-700 flex items-center justify-center font-bold">3</span> SWIPEABLE TASTE CARDS — flick through the matrix</li>
            <li class="flex items-center gap-3"><span class="w-7 h-7 rounded-full bg-honey/20 text-amber-700 flex items-center justify-center font-bold">4</span> LIVE COUNTDOWN — next batch always on screen</li>
          </ul>
        </div>

        <!-- Baddy Section: Phone Frame Demo -->
        <div class="max-w-[320px] mx-auto w-full">
          <div class="rounded-[2.6rem] border-[10px] border-midnight shadow-[0_40px_80px_-24px_rgba(30,11,54,0.45)] overflow-hidden relative bg-alabaster" id="phone-frame">
            <div class="absolute top-2 left-1/2 -translate-x-1/2 w-24 h-5 bg-midnight rounded-full z-20"></div>
            <div class="h-[560px] relative overflow-hidden caustic-field">
              <!-- статус -->
              <div class="pt-9 px-5 flex items-center justify-between font-mono text-[9px] text-midnight/50">
                <span>09:41</span><span class="text-teal-700 font-bold">● LIVE</span>
              </div>
              <!-- hero в телефоне -->
              <div class="px-5 mt-4">
                <p class="font-mono text-[9px] tracking-widest text-midnight/45">DROP 01 // ETNA</p>
                <p class="font-display font-bold text-2xl text-midnight leading-none mt-1">SENSORY <span class="font-serif italic text-orchid">DROPS</span></p>
              </div>
              <!-- swipeable cards -->
              <div class="mt-5 px-5 flex gap-3 overflow-x-auto no-scrollbar pb-2" id="gesture-cards">
                <div class="min-w-[150px] glass-pod-soft p-3.5 rounded-3xl">
                  <div class="w-12 h-12 rounded-2xl bg-gradient-to-br from-orange-400 to-rose-500 mb-2.5 flex items-center justify-center text-xl">🍊</div>
                  <p class="font-display font-bold text-sm text-midnight leading-tight">BLOOD ORANGE ELIXIR</p>
                  <p class="font-mono text-[9px] text-midnight/50 mt-1">ACID 82 · TERROIR 91</p>
                  <p class="font-mono text-xs font-bold text-coral mt-2">$18.50</p>
                </div>
                <div class="min-w-[150px] glass-pod-soft p-3.5 rounded-3xl">
                  <div class="w-12 h-12 rounded-2xl bg-gradient-to-br from-violet-400 to-purple-700 mb-2.5 flex items-center justify-center text-xl">🍄</div>
                  <p class="font-display font-bold text-sm text-midnight leading-tight">WILD CHANTERELLES</p>
                  <p class="font-mono text-[9px] text-midnight/50 mt-1">UMAMI 14 · FORAGED</p>
                  <p class="font-mono text-xs font-bold text-coral mt-2">$24.00</p>
                </div>
                <div class="min-w-[150px] glass-pod-soft p-3.5 rounded-3xl">
                  <div class="w-12 h-12 rounded-2xl bg-gradient-to-br from-amber-300 to-amber-500 mb-2.5 flex items-center justify-center text-xl">🍯</div>
                  <p class="font-display font-bold text-sm text-midnight leading-tight">INFUSED HONEY OIL</p>
                  <p class="font-mono text-[9px] text-midnight/50 mt-1">SWEET 55 · RAW</p>
                  <p class="font-mono text-xs font-bold text-coral mt-2">$22.00</p>
                </div>
              </div>
              <!-- countdown -->
              <div class="mx-5 mt-3 px-4 py-2.5 rounded-2xl bg-midnight text-honey font-mono text-[10px] flex items-center justify-between">
                <span>NEXT BATCH</span><span class="font-bold" id="phone-countdown">04:12:35</span>
              </div>

              <!-- floating dock -->
              <div class="absolute bottom-5 left-1/2 -translate-x-1/2 z-10">
                <div class="flex items-end gap-2 px-3.5 py-2.5 rounded-[1.8rem] bg-white/75 backdrop-blur-xl border border-white shadow-[0_18px_40px_-12px_rgba(30,11,54,0.35)]" id="gesture-dock">
                  <button onclick="dockTap(this)" class="dock-btn w-10 h-10 rounded-2xl flex flex-col items-center justify-center text-[9px] font-mono text-midnight bg-turquoise/20 font-bold transition" data-dock="home">⌂<span class="scale-[0.8] mt-0.5">HOME</span></button>
                  <button onclick="dockTap(this)" class="dock-btn w-10 h-10 rounded-2xl flex flex-col items-center justify-center text-[9px] font-mono text-midnight/60 transition" data-dock="catalog">◈<span class="scale-[0.8] mt-0.5">MATRIX</span></button>
                  <button onclick="dockLongPress(this)" onmousedown="dockPressStart(this)" onmouseup="dockPressEnd()" ontouchstart="dockPressStart(this)" ontouchend="dockPressEnd()" class="dock-fab relative -top-5 w-14 h-14 rounded-full bg-gradient-to-br from-coral to-orchid text-white flex flex-col items-center justify-center font-mono text-[9px] font-bold transition" id="dock-fab">✦<span class="scale-[0.75]">BUY</span></button>
                  <button onclick="dockTap(this)" class="dock-btn w-10 h-10 rounded-2xl flex flex-col items-center justify-center text-[9px] font-mono text-midnight/60 transition" data-dock="product">◉<span class="scale-[0.8] mt-0.5">ORBIT</span></button>
                  <button onclick="dockTap(this)" class="dock-btn relative w-10 h-10 rounded-2xl flex flex-col items-center justify-center text-[9px] font-mono text-midnight/60 transition" data-dock="cart">▣<span class="scale-[0.8] mt-0.5">CART</span><span id="dock-cart-badge" class="absolute -top-1 -right-1 min-w-[16px] h-4 px-1 rounded-full bg-coral text-white text-[8px] font-bold flex items-center justify-center">3</span></button>
                </div>
              </div>
            </div>
          </div>
          <p class="mt-4 text-center font-mono text-[10px] text-midnight/40">TIP: LONG-PRESS THE CENTER FAB FOR HAPTIC ACQUIRE</p>
        </div>
      </div>
    </main>

    <!-- =================================================================== -->
    <!-- Baddy Section: Storefront Footer — подвал магазина                    -->
    <!-- =================================================================== -->
    <footer class="mt-auto bg-midnight text-white/70 border-t border-white/10">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 grid md:grid-cols-4 gap-10">
        <div class="md:col-span-2">
          <div class="flex items-center gap-2.5 mb-4">
            <div class="w-9 h-9 rounded-2xl bg-turquoise/15 flex items-center justify-center text-turquoise">
              <svg class="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M12 2.5 21 7.5v9L12 21.5 3 16.5v-9L12 2.5Z"/><path d="M12 7c2.8 1.2 4 3.4 4 6.2 0 2.2-1.6 3.6-4 4.3-2.4-.7-4-2.1-4-4.3C8 10.4 9.2 8.2 12 7Z" fill="currentColor" stroke="none"/></svg>
            </div>
            <span class="font-display font-bold text-xl text-white">BOTANICAL ALCHEMY</span>
          </div>
          <p data-baddy-edit="text" class="text-sm text-white/50 max-w-sm leading-relaxed">Sculptural taste, engineered botanically. Museum-grade gastronomy shipped cold-chain from volcanic terroir to your table in under 12 hours.</p>
          <p class="mt-4 font-mono text-[10px] text-white/30 tracking-widest">EST. 2026 // JAKARTA — DISPATCHED WORLDWIDE</p>
        </div>
        <div>
          <p class="font-mono text-[10px] tracking-widest text-white/40 mb-4">EXPLORE</p>
          <ul class="space-y-2.5 text-sm">
            <li><button onclick="navigateTo('home')" class="hover:text-turquoise transition">Spatial Home</button></li>
            <li><button onclick="navigateTo('catalog')" class="hover:text-turquoise transition">Molecular Catalog</button></li>
            <li><button onclick="navigateTo('product')" class="hover:text-turquoise transition">Terroir 360° Sphere</button></li>
            <li><button onclick="navigateTo('cart')" class="hover:text-turquoise transition">Alchemist Cart</button></li>
          </ul>
        </div>
        <div>
          <p class="font-mono text-[10px] tracking-widest text-white/40 mb-4">DROP 01 // LIVE</p>
          <ul class="space-y-2.5 text-sm text-white/60">
            <li class="flex justify-between"><span>Freshness</span><span class="text-turquoise font-mono text-xs" id="foot-freshness">98.4%</span></li>
            <li class="flex justify-between"><span>Next batch</span><span class="text-honey font-mono text-xs" id="foot-harvest">04:12:35</span></li>
            <li class="flex justify-between"><span>Units left</span><span class="font-mono text-xs text-coral" id="foot-units">412 / 500</span></li>
          </ul>
        </div>
      </div>
      <div class="border-t border-white/10">
        <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-5 flex flex-wrap items-center justify-between gap-3 font-mono text-[10px] text-white/30">
          <span>© 2026 BOTANICAL ALCHEMY. ALL TERROIR RESERVED.</span>
          <span class="flex items-center gap-4">
            <span>PRIVACY</span><span>TERMS</span><span>THE ALCHEMIST CHARTER</span>
          </span>
        </div>
      </div>
    </footer>

    <!-- =================================================================== -->
    <!-- Baddy Section: Checkout Success Overlay                               -->
    <!-- =================================================================== -->
    <div id="checkout-overlay" class="fixed inset-0 z-[60] hidden items-center justify-center bg-midnight/70 backdrop-blur-sm opacity-0" onclick="closeCheckout(event)">
      <div class="glass-pod iridescent-edge max-w-sm w-[90%] p-8 text-center" onclick="event.stopPropagation()">
        <div class="w-16 h-16 mx-auto rounded-full bg-gradient-to-br from-turquoise to-sage flex items-center justify-center mb-4">
          <svg class="w-8 h-8 text-midnight" fill="none" stroke="currentColor" stroke-width="2.5" viewBox="0 0 24 24"><path d="M20 6 9 17l-5-5"/></svg>
        </div>
        <p class="font-display text-2xl font-bold text-midnight mb-1.5">DISPATCH CONFIRMED</p>
        <p class="font-mono text-[11px] text-midnight/55 mb-5">ORDER #BA-2026-0471 // COURIER ASSIGNED<br/>COLD-CHAIN ETA: 11H 42M</p>
        <div class="px-4 py-3 rounded-2xl bg-white/70 font-mono text-[11px] text-midnight/70 mb-6 flex items-center justify-between">
          <span>TRACK TERROIR</span><span class="text-teal-700 font-bold">LIVE ●</span>
        </div>
        <button onclick="closeCheckout()" class="w-full py-3 rounded-2xl bg-midnight text-turquoise font-display font-bold text-sm hover:bg-orchid hover:text-midnight transition">BACK TO THE ORBIT</button>
      </div>
    </div>

    <!-- =================================================================== -->
    <!-- Baddy Section: Search Modal                                           -->
    <!-- =================================================================== -->
    <div id="search-modal" class="fixed inset-0 z-[60] hidden items-start justify-center pt-24 px-4 bg-midnight/60 backdrop-blur-sm" onclick="closeSearchModal(event)">
      <div class="glass-pod-soft max-w-lg w-full p-5" onclick="event.stopPropagation()">
        <div class="flex items-center gap-3 px-4 py-3 rounded-2xl bg-white/80 border border-midnight/10 mb-4">
          <svg class="w-5 h-5 text-midnight/50" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/></svg>
          <input id="search-input" oninput="runSearch(this.value)" placeholder="Search botanicals, terroir, flavor..." class="flex-1 bg-transparent font-mono text-sm placeholder:text-midnight/35 focus:outline-none text-midnight" autocomplete="off"/>
          <button onclick="closeSearchModal()" class="font-mono text-[10px] text-midnight/40 hover:text-midnight border border-midnight/15 rounded px-1.5 py-0.5">ESC</button>
        </div>
        <div id="search-results" class="max-h-72 overflow-y-auto space-y-2"></div>
      </div>
    </div>

    <!-- Baddy Section: Toast Notification -->
    <div id="toast-wrap" class="fixed bottom-6 left-1/2 -translate-x-1/2 z-[70] space-y-2 pointer-events-none"></div>

  </div><!-- /app-viewport -->

  <script>
  /* ========================================================================
     BOTANICAL ALCHEMY — Application Logic (single-file SPA)
     All state is local; export-safe: no external resource requests beyond
     Google Fonts + Tailwind CDN, which Baddy rewrites at export time.
     ===================================================================== */

  /* ---------- Product catalogue model ---------- */
  const PRODUCTS = [
    { id: 'elixir',   name: 'HEIRLOOM FIG & BLOOD ORANGE ELIXIR', price: 21.00, tags: ['small-batch', 'live-culture', 'terroir'],
      note: 'VOLCANIC PRESS // DAWN HARVEST', icon: '🧪', flavor: 'acid' },
    { id: 'carrots',  name: 'PURPLE HERITAGE CARROTS',            price: 18.50, tags: ['raw', 'terroir'],
      note: 'HERITAGE BETA CULTIVAR',          icon: '🥕', flavor: 'terroir' },
    { id: 'chanterelle', name: 'WILD CHANTERELLES',               price: 24.00, tags: ['foraged', 'terroir'],
      note: 'FOREST-FLOOR FORAGE // 720M',     icon: '🍄', flavor: 'umami' },
    { id: 'burrata',  name: 'ARTISAN BOTANICAL BURRATA',          price: 16.00, tags: ['small-batch', 'live-culture'],
      note: 'HAND-PULLED // BASIL INFUSION',   icon: '🧀', flavor: 'fermented' },
    { id: 'oil',      name: 'COLD-PRESSED INFUSED OIL',           price: 22.00, tags: ['small-batch', 'raw'],
      note: 'ZERO-HEAT EXTRACTION',            icon: '🫒', flavor: 'floral' },
    { id: 'truffle',  name: 'WHITE TRUFFLE CLUSTERS',             price: 48.00, tags: ['foraged', 'terroir'],
      note: 'LIMESTONE ALLEY // 04:00 DIG',     icon: '🍄', flavor: 'umami' },
  ];

  const ADDONS = {
    tomato:  { name: 'HEIRLOOM TOMATO',      price: 6.00,  icon: '🍅' },
    truffle: { name: 'WHITE TRUFFLE',        price: 14.00, icon: '🍄' },
    garlic:  { name: 'BLACK GARLIC',         price: 4.00,  icon: '🧄' },
    oil:     { name: 'INFUSED OIL',          price: 8.00,  icon: '🫒' },
    sorrel:  { name: 'WILD SORREL',          price: 3.00,  icon: '🌿' },
  };

  /* ---------- Mutable state ---------- */
  let state = {
    cart: [
      { key: 'elixir-500',  name: 'BLOOD ORANGE & FIG ELIXIR — 500 ML', price: 18.50, qty: 1, icon: '🧪' },
      { key: 'burrata-kit', name: 'BOTANICAL BURRATA & TOMATO KIT',       price: 34.00, qty: 1, icon: '🧀' },
      { key: 'chanterelle-kit', name: 'CHANTERELLE & TRUFFLE MEAL-KIT', price: 72.00, qty: 1, icon: '🍄' },
    ],
    promoApplied: false,
    filter: 'all',
    volume: '250',
    volumePrice: 18.50,
    payTab: 'apple',
    orbRotation: 0,
  };

  const $ = (sel) => document.querySelector(sel);
  const $$ = (sel) => Array.from(document.querySelectorAll(sel));
  const money = (n) => '$' + n.toFixed(2);

  /* ---------- Page navigation ---------- */
  const PAGES = ['home', 'catalog', 'product', 'cart', 'mobile'];
  function navigateTo(pageId) {
    if (!PAGES.includes(pageId)) pageId = 'home';
    $$('.page-section').forEach((el) => {
      el.classList.toggle('hidden', el.id !== 'page-' + pageId);
    });
    $$('[data-nav-pill]').forEach((btn) => {
      const active = btn.dataset.navPill === pageId;
      btn.classList.toggle('bg-turquoise', active);
      btn.classList.toggle('text-midnight', active);
      btn.classList.toggle('font-semibold', active);
      btn.classList.toggle('text-white/60', !active);
    });
    $$('[data-main-nav]').forEach((btn) => {
      const active = btn.dataset.mainNav === pageId;
      btn.classList.toggle('font-semibold', active);
      btn.classList.toggle('text-midnight', active);
      btn.classList.toggle('border-orchid', active);
      btn.classList.toggle('border-transparent', !active);
    });
    const panel = $('#mobile-nav-panel');
    if (panel && !panel.classList.contains('hidden')) panel.classList.add('hidden');
    window.scrollTo({ top: 0, behavior: 'instant' });
  }

  function toggleMobileMenu() {
    $('#mobile-nav-panel').classList.toggle('hidden');
  }

  /* ---------- Builder viewport toggle ---------- */
  function setViewportMode(mode) {
    const desktop = $('#btn-desktop-view');
    const mobile = $('#btn-mobile-view');
    const vp = $('#app-viewport');
    const isMobile = mode === 'mobile';
    vp.classList.toggle('mobile-preview', isMobile);
    [desktop, mobile].forEach((b) => {
      b.classList.toggle('bg-orchid', (b === mobile) === isMobile);
      b.classList.toggle('text-midnight', (b === mobile) === isMobile);
      b.classList.toggle('font-semibold', (b === mobile) === isMobile);
      b.classList.toggle('text-white/50', (b === mobile) !== isMobile);
    });
  }

  /* ---------- Toast ---------- */
  function showToast(title, sub) {
    const wrap = $('#toast-wrap');
    const el = document.createElement('div');
    el.className = 'pointer-events-auto glass-pod-soft px-5 py-3.5 rounded-2xl flex items-center gap-3 min-w-[260px]';
    el.innerHTML = '<span class="w-2.5 h-2.5 rounded-full bg-turquoise shrink-0"></span><div><p class="font-mono text-[11px] font-bold text-midnight">' + title + '</p>' +
      (sub ? '<p class="font-mono text-[9px] text-midnight/50">' + sub + '</p>' : '') + '</div>';
    wrap.appendChild(el);
    setTimeout(() => { el.style.transition = 'opacity .4s, transform .4s'; el.style.opacity = '0'; el.style.transform = 'translateY(8px)'; }, 2400);
    setTimeout(() => el.remove(), 2900);
  }

  /* ---------- Catalog grid ---------- */
  function renderCatalog() {
    const grid = $('#catalog-grid');
    const items = PRODUCTS.filter((p) => state.filter === 'all' || p.tags.includes(state.filter) || p.flavor === state.filter);
    $('#catalog-count').textContent = items.length + ' CULTIVARS // DROP 01';
    grid.innerHTML = items.map((p) => '<article class="group glass-pod-soft p-5 transition hover:-translate-y-1">' +
      '<div class="h-36 rounded-3xl bg-gradient-to-br from-white/80 to-orchid/10 border border-white flex items-center justify-center text-5xl mb-4 relative overflow-hidden">' +
      '<span class="drop-shadow-lg">' + p.icon + '</span>' +
      '<span class="absolute top-2.5 left-2.5 font-mono text-[8px] tracking-widest text-midnight/45">' + p.note + '</span>' +
      '</div>' +
      '<h3 class="font-display font-bold text-lg text-midnight leading-tight">' + p.name + '</h3>' +
      '<p class="font-mono text-[9px] text-midnight/45 mt-1">' + p.tags.join(' · ').toUpperCase() + '</p>' +
      '<div class="flex items-center justify-between mt-4">' +
      '<span class="font-display text-xl font-bold text-midnight">' + money(p.price) + '</span>' +
      '<button onclick="dispatchToBasket(\\'' + p.id + '\\')" class="px-3.5 py-2 rounded-xl bg-midnight text-turquoise font-mono text-[10px] font-bold transition hover:bg-turquoise hover:text-midnight">DISPATCH TO BASKET</button>' +
      '</div></article>').join('');
  }

  function setFilter(tag) {
    state.filter = tag;
    $$('.filter-tag').forEach((b) => {
      const active = b.dataset.tag === tag;
      b.classList.toggle('bg-midnight', active);
      b.classList.toggle('text-alabaster', active);
      b.classList.toggle('font-semibold', active);
      b.classList.toggle('bg-white/70', !active);
      b.classList.toggle('text-midnight/60', !active);
    });
    renderCatalog();
  }

  function selectFlavor(flavor) {
    setFilter(flavor);
    const pairMap = { acid: 94, umami: 88, sweet: 91, terroir: 96, floral: 86, fermented: 82 };
    $('#pairing-pct').textContent = pairMap[flavor] + '% COMPATIBILITY';
    $('#radar-compat-badge').textContent = pairMap[flavor] + '% MATCH';
  }

  function dispatchToBasket(id) {
    const p = PRODUCTS.find((x) => x.id === id);
    if (!p) return;
    const existing = state.cart.find((x) => x.key === id);
    if (existing) existing.qty += 1;
    else state.cart.push({ key: id, name: p.name, price: p.price, qty: 1, icon: p.icon });
    renderCart();
    showToast('DISPATCHED TO BASKET', p.name + ' // ' + money(p.price));
  }

  /* ---------- Cart ---------- */
  function cartSubtotal() {
    return state.cart.reduce((s, it) => s + it.price * it.qty, 0);
  }
  function cartTotal() {
    const sub = cartSubtotal();
    return state.promoApplied ? sub * 0.9 : sub;
  }

  function renderCart() {
    const wrap = $('#cart-items');
    if (!wrap) return;
    wrap.innerHTML = state.cart.map((it, i) => '<div class="glass-pod-soft p-4 flex items-center gap-4">' +
      '<div class="w-14 h-14 rounded-2xl bg-white/80 border border-white flex items-center justify-center text-2xl shrink-0">' + it.icon + '</div>' +
      '<div class="flex-1 min-w-0"><p class="font-display font-bold text-sm text-midnight leading-tight truncate">' + it.name + '</p>' +
      '<p class="font-mono text-[9px] text-midnight/45 mt-0.5">' + money(it.price) + ' / UNIT</p></div>' +
      '<div class="flex items-center gap-2">' +
      '<button onclick="cartQty(' + i + ',-1)" class="w-7 h-7 rounded-lg bg-white/80 border border-midnight/10 font-mono text-midnight/60 hover:bg-midnight hover:text-white transition">−</button>' +
      '<span class="font-mono text-xs font-bold text-midnight w-5 text-center">' + it.qty + '</span>' +
      '<button onclick="cartQty(' + i + ',1)" class="w-7 h-7 rounded-lg bg-white/80 border border-midnight/10 font-mono text-midnight/60 hover:bg-midnight hover:text-white transition">+</button>' +
      '<span class="font-mono text-sm font-bold text-midnight w-16 text-right">' + money(it.price * it.qty) + '</span>' +
      '</div></div>').join('');

    const sub = cartSubtotal();
    const promoRow = $('#sum-promo-row');
    const total = cartTotal();
    $('#sum-subtotal').textContent = money(sub);
    if (promoRow) {
      promoRow.classList.toggle('hidden', !state.promoApplied);
      $('#sum-promo').textContent = '−' + money(sub * 0.1);
    }
    $('#sum-total').textContent = money(total);
    const cta = $('#checkout-cta');
    if (cta) cta.textContent = 'CONFIRM DISPATCH & PAY NOW (' + money(total) + ')';
    const count = state.cart.reduce((s, it) => s + it.qty, 0);
    $('#cart-count-pill').textContent = count;
    const badge = $('#dock-cart-badge');
    if (badge) badge.textContent = count;
  }

  function cartQty(index, delta) {
    const it = state.cart[index];
    if (!it) return;
    it.qty += delta;
    if (it.qty <= 0) state.cart.splice(index, 1);
    renderCart();
  }

  function addAddon(key) {
    const a = ADDONS[key];
    if (!a) return;
    state.cart.push({ key: 'addon-' + key + '-' + Date.now(), name: a.name, price: a.price, qty: 1, icon: a.icon });
    renderCart();
    showToast('ADD-ON PAIRED', a.name + ' // +' + money(a.price));
  }

  function applyPromo() {
    const code = ($('#promo-input').value || '').trim().toUpperCase();
    if (code === 'SENSORY10') {
      state.promoApplied = true;
      renderCart();
      showToast('PROMO APPLIED', 'SENSORY10 // −10% ON SUBTOTAL');
    } else {
      showToast('PROMO REJECTED', code ? 'CODE "' + code + '" NOT RECOGNIZED' : 'ENTER A CODE FIRST');
    }
  }

  function setPayTab(tab) {
    state.payTab = tab;
    $$('.pay-tab').forEach((b) => {
      const active = b.dataset.pay === tab;
      b.classList.toggle('bg-midnight', active);
      b.classList.toggle('text-white', active);
      b.classList.toggle('text-midnight/50', !active);
    });
  }

  /* ---------- Product page ---------- */
  function setVolume(vol, price) {
    state.volume = vol;
    state.volumePrice = price;
    $('#pdp-price').textContent = money(price);
    $('#pdp-cta').textContent = 'ACQUIRE // DISPATCH TO TABLE (' + money(price) + ')';
    $$('.vol-pill').forEach((b) => {
      const active = b.dataset.volume === vol;
      b.classList.toggle('bg-midnight', active);
      b.classList.toggle('text-alabaster', active);
      b.classList.toggle('font-bold', active);
      b.classList.toggle('bg-white/70', !active);
      b.classList.toggle('text-midnight/60', !active);
    });
  }

  function acquireElixir() {
    const existing = state.cart.find((x) => x.key === 'elixir-' + state.volume);
    if (existing) existing.qty += 1;
    else state.cart.push({ key: 'elixir-' + state.volume, name: 'BLOOD ORANGE & FIG ELIXIR — ' + state.volume + ' ML', price: state.volumePrice, qty: 1, icon: '🧪' });
    renderCart();
    showToast('DISPATCHED TO BASKET', 'ELIXIR ' + state.volume + ' ML // ' + money(state.volumePrice));
    navigateTo('cart');
  }

  /* ---------- Sphere drag-to-rotate ---------- */
  (function initSphere() {
    const svg = $('#terroir-sphere');
    if (!svg) return;
    let dragging = false;
    let lastX = 0;
    const ring = $('#orbit-ring');
    const apply = () => {
      ring.style.transform = 'rotate(' + state.orbRotation + 'deg)';
      const deg = ((state.orbRotation % 360) + 360) % 360;
      const lbl = $('#orbit-deg');
      if (lbl) lbl.textContent = Math.round(deg) + '°';
    };
    svg.addEventListener('pointerdown', (e) => { dragging = true; lastX = e.clientX; svg.setPointerCapture(e.pointerId); });
    svg.addEventListener('pointermove', (e) => {
      if (!dragging) return;
      state.orbRotation += (e.clientX - lastX) * 0.5;
      lastX = e.clientX;
      apply();
    });
    ['pointerup', 'pointercancel', 'pointerleave'].forEach((ev) => svg.addEventListener(ev, () => { dragging = false; }));
    // idle auto-rotate
    setInterval(() => { if (!dragging) { state.orbRotation += 0.15; apply(); } }, 60);
  })();

  /* ---------- Radar profile cycle ---------- */
  const RADAR_PROFILES = [
    { name: 'ELIXIR DROP',  acid: 82, umami: 14, sweet: 55, floral: 68, terroir: 91, match: 94 },
    { name: 'FOREST KIT',   acid: 38, umami: 88, sweet: 22, floral: 30, terroir: 96, match: 88 },
    { name: 'BURRATA SET',  acid: 24, umami: 61, sweet: 44, floral: 52, terroir: 40, match: 86 },
  ];
  let radarIdx = 0;
  function cycleRadarProfile() {
    radarIdx = (radarIdx + 1) % RADAR_PROFILES.length;
    const p = RADAR_PROFILES[radarIdx];
    $('#tv-acid').textContent = p.acid + '%';
    $('#tv-sweet').textContent = p.sweet + '%';
    $('#tv-floral').textContent = p.floral + '%';
    $('#tv-terroir').textContent = p.terroir + '%';
    $('#radar-compat-badge').textContent = p.match + '% MATCH';
    showToast('RADAR PROFILE', p.name + ' // ' + p.match + '% COMPATIBILITY');
  }

  /* ---------- Home ingredient parallax ---------- */
  (function initParallax() {
    const stage = $('#ingredient-stage');
    if (!stage) return;
    let raf = null;
    document.addEventListener('mousemove', (e) => {
      if (raf) return;
      raf = requestAnimationFrame(() => {
        raf = null;
        const nx = (e.clientX / window.innerWidth - 0.5);
        const ny = (e.clientY / window.innerHeight - 0.5);
        stage.querySelectorAll('[data-depth]').forEach((el) => {
          const d = parseFloat(el.dataset.depth) || 10;
          el.style.transform = 'translate(' + (-nx * d) + 'px,' + (-ny * d) + 'px)';
        });
      });
    });
  })();

  /* ---------- Search ---------- */
  function openSearchModal() {
    const m = $('#search-modal');
    m.classList.remove('hidden');
    m.classList.add('flex');
    setTimeout(() => $('#search-input').focus(), 50);
    runSearch('');
  }
  function closeSearchModal(e) {
    if (e && e.target !== e.currentTarget) return;
    const m = $('#search-modal');
    m.classList.add('hidden');
    m.classList.remove('flex');
  }
  function runSearch(q) {
    q = (q || '').trim().toLowerCase();
    const hits = PRODUCTS.filter((p) => !q || (p.name + ' ' + p.tags.join(' ') + ' ' + p.note).toLowerCase().includes(q));
    $('#search-results').innerHTML = hits.length
      ? hits.map((p) => '<button onclick="closeSearchModal();dispatchToBasket(\\'' + p.id + '\\')" class="w-full text-left px-4 py-3 rounded-2xl bg-white/70 hover:bg-turquoise/25 transition flex items-center gap-3">' +
        '<span class="text-xl">' + p.icon + '</span><div class="flex-1"><p class="font-display font-bold text-sm text-midnight">' + p.name + '</p>' +
        '<p class="font-mono text-[9px] text-midnight/45">' + p.note + '</p></div>' +
        '<span class="font-mono text-xs font-bold text-coral">' + money(p.price) + '</span></button>').join('')
      : '<p class="px-4 py-6 text-center font-mono text-[11px] text-midnight/40">NO BOTANICALS MATCH // TRY "ELIXIR" OR "FORAGED"</p>';
  }
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') { closeSearchModal(); closeCheckout(); }
    if (e.key === '/' && !/input|textarea/i.test(document.activeElement.tagName)) { e.preventDefault(); openSearchModal(); }
  });

  /* ---------- Checkout ---------- */
  function confirmDispatch() {
    const ov = $('#checkout-overlay');
    ov.classList.remove('hidden');
    ov.classList.add('flex');
    requestAnimationFrame(() => { ov.style.opacity = '1'; });
  }
  function closeCheckout(e) {
    if (e && e.target !== e.currentTarget) return;
    const ov = $('#checkout-overlay');
    ov.style.opacity = '0';
    setTimeout(() => { ov.classList.add('hidden'); ov.classList.remove('flex'); }, 300);
  }

  /* ---------- Mobile dock ---------- */
  function dockTap(btn) {
    btn.classList.remove('tap-pop');
    void btn.offsetWidth;
    btn.classList.add('tap-pop');
    $$('.dock-btn').forEach((b) => { b.classList.remove('bg-turquoise/20', 'text-midnight', 'font-bold'); b.classList.add('text-midnight/60'); });
    btn.classList.add('bg-turquoise/20', 'text-midnight', 'font-bold');
    btn.classList.remove('text-midnight/60');
    const target = btn.dataset.dock;
    if (target && target !== 'home') navigateTo(target);
    else if (target === 'home') navigateTo('home');
    showToast('DOCK', 'NAVIGATED // ' + (target || '').toUpperCase());
  }
  let pressTimer = null;
  function dockPressStart(btn) {
    pressTimer = setTimeout(() => {
      btn.classList.add('tap-pop');
      showToast('HAPTIC ACQUIRE', 'LONG-PRESS CONFIRMED // FAB READY');
    }, 450);
  }
  function dockPressEnd() {
    clearTimeout(pressTimer);
    pressTimer = null;
  }
  function dockLongPress(btn) {
    dockPressStart(btn);
    setTimeout(dockPressEnd, 460);
  }

  /* ---------- Live telemetry tickers ---------- */
  (function initTelemetry() {
    let harvest = 4 * 3600 + 12 * 60 + 35;
    let freshness = 98.4;
    let units = 412;
    const fmt = (s) => {
      const h = String(Math.floor(s / 3600)).padStart(2, '0');
      const m = String(Math.floor((s % 3600) / 60)).padStart(2, '0');
      const sec = String(s % 60).padStart(2, '0');
      return h + ':' + m + ':' + sec;
    };
    setInterval(() => {
      harvest = harvest > 0 ? harvest - 1 : 4 * 3600;
      freshness = Math.max(91.2, freshness - 0.03);
      if (Math.random() < 0.12) units = Math.max(388, units - 1);
      const t = fmt(harvest);
      ['telemetry-harvest', 'pdp-countdown', 'phone-countdown', 'foot-harvest'].forEach((id) => {
        const el = document.getElementById(id);
        if (el) el.textContent = t;
      });
      const f = freshness.toFixed(1) + '%';
      ['telemetry-freshness', 'foot-freshness'].forEach((id) => {
        const el = document.getElementById(id);
        if (el) el.textContent = f;
      });
      const u = document.getElementById('foot-units');
      if (u) u.textContent = units + ' / 500';
    }, 1000);
  })();

  /* ---------- Boot ---------- */
  document.addEventListener('DOMContentLoaded', () => {
    renderCatalog();
    renderCart();
  });
  <\/script>
</body>
</html>
`,m="botanical-alchemy",C={id:m,category:"ecommerce",name:{en:"BOTANICAL ALCHEMY",ru:"BOTANICAL ALCHEMY"},description:{en:"Botanical gastronomy storefront: spatial home with sensory radar, molecular flavor catalog, 360° terroir sphere, alchemist cart and a mobile gesture dock — a complete single-file shop.",ru:"Витрина ботанической гастрономии: пространственная главная с сенсорным радаром, молекулярный каталог вкусов, 360°-сфера терруара, корзина алхимика и мобильный док жестов — магазин в одном файле."},exports:["html","php"],build:y};function F(){if(r.hero.variants.includes(n))return;const i=p.hero,e=b(u,h,v);p.hero=(s,o)=>s.variant===n?e():i(s,o),r.hero.variants.push(n),x.hero=new Set([...x.hero??[],n])}function y(i={}){if(!r.hero.variants.includes(n))throw new Error("BOTANICAL ALCHEMY runtime is not registered yet");const e=g(()=>({id:m,name:"BOTANICAL ALCHEMY",preset:"midnight",noHeader:!0,org:{type:"Organization",name:"BOTANICAL ALCHEMY",address:"Jakarta, Indonesia"},nav:[],pages:[{slug:"",title:["BOTANICAL ALCHEMY — Botanical Gastronomy & Sculptural Taste","BOTANICAL ALCHEMY — Ботаническая гастрономия и скульптурный вкус"],description:["BOTANICAL ALCHEMY — botanical gastronomy shop: spatial home with sensory radar, molecular flavor catalog, 360° terroir sphere, alchemist cart with add-ons and promo SENSORY10, plus a mobile gesture dock.","BOTANICAL ALCHEMY — магазин ботанической гастрономии: главная с сенсорным радаром, молекулярный каталог, 360°-сфера терруара, корзина с допами и промокодом SENSORY10, плюс мобильный док жестов."],sections:[["hero",{variant:n}]]}],themePatch:{colors:{background:"#F7F5F0",surface:"#E4ECE6",text:"#1E0B36",primary:"#00F5D4",accent:"#FF2E4C",secondary:"#FFB800",muted:"#6B5A85"}}}),i);return e.layout.footer=null,e}export{m as BOTANICAL_ID,C as botanicalAlchemy,y as buildBotanicalAlchemy,F as registerBotanicalAlchemy};
