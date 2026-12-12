const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["./aether-photos-BAq5reYx.js","./photo-loader-C0omHsSX.js"])))=>i.map(i=>d[i]);
import{S as d,b as g,R as m,r as f,h}from"./build-B4GlgMdh.js";import{B as b}from"./catalogue-variants-B3VBB6rV.js";import{_ as v}from"./preload-helper-PPVm8Dsz.js";import{c as y,f as w}from"./photo-loader-C0omHsSX.js";const a="aether-peak",E={"1518609878373-06d740f60d8b":"detail","1520209759809-a9bcb6cb3241":"camp","1551524559-8af4e6624178":"gear","1551698618-1dfe5d97d256":"lookbook","1565992441121-4367c2967103":"ridge","1605540436563-5bca919ae766":"storm"};function k(e){return e.replace(/https:\/\/images\.unsplash\.com\/(photo-([0-9a-f-]+))\?[^"'\s)]+/g,(n,o,t)=>{const l=E[t];return l?`/assets/img/aether-peak-${l}.webp`:n})}function A(e,n,o){const t=k(o),l=t.match(/<style[^>]*>([\s\S]*?)<\/style>/i)?.[1]??"",u=t.match(/<body[^>]*>([\s\S]*?)<\/body>/i)?.[1]??"",i=t.match(/<link href="(https:\/\/fonts\.googleapis\.com\/css2[^"]+)"[^>]*>/i)?.[1]??"",p=(t.match(/<script>\s*(tailwind\.config[\s\S]*?)<\/script>/i)?.[1]??"").replace(/tailwind\.config/,"if (window.tailwind) window.tailwind.config"),s=e,r=n;return function(L,R){return s("div",{id:a},[i?s("link",{rel:"preconnect",href:"https://fonts.googleapis.com"}):null,i?s("link",{rel:"preconnect",href:"https://fonts.gstatic.com",crossorigin:!0}):null,i?s("link",{rel:"stylesheet",href:i}):null,s("script",{src:"https://cdn.tailwindcss.com"}),p?s("script",{},[r(p)]):null,l?s("style",{},[r(l)]):null,r(u)])}}let c={storm:"UklGRgAAAABXRUJQVlA4IA==",lookbook:"UklGRgAAAABXRUJQVlA4IA==",ridge:"UklGRgAAAABXRUJQVlA4IA==",gear:"UklGRgAAAABXRUJQVlA4IA==",camp:"UklGRgAAAABXRUJQVlA4IA==",detail:"UklGRgAAAABXRUJQVlA4IA=="};y("src/catalogue/aether-peak/aether-photos.js",()=>v(()=>import("./aether-photos-BAq5reYx.js"),__vite__mapDeps([0,1]),import.meta.url).then(e=>{c=w(c,e.photos)}));const C=`<!DOCTYPE html>
<html lang="en" class="scroll-smooth">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>AETHER PEAK — Technical Alpine & Ski Outerwear</title>
  <script src="https://cdn.tailwindcss.com"><\/script>
  <link rel="preconnect" href="https://fonts.googleapis.com" />
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
  <link href="https://fonts.googleapis.com/css2?family=JetBrains+Mono:wght@400;500;600;700&family=Plus+Jakarta+Sans:wght@400;500;600;700&family=Space+Grotesk:wght@500;600;700&display=swap" rel="stylesheet" />
  <script>
    tailwind.config = {
      theme: {
        extend: {
          fontFamily: {
            display: ['"Space Grotesk"', 'sans-serif'],
            sans: ['"Plus Jakarta Sans"', 'sans-serif'],
            mono: ['"JetBrains Mono"', 'monospace'],
          },
          colors: {
            snow: '#F8FAFC',
            obsidian: '#0F172A',
            limevolt: '#CCFF00',
            violetpeak: '#7C3AED',
          }
        }
      }
    };
  <\/script>
  <style>
    /* Base clean scrollbar & zero horizontal overflow */
    html, body {
      max-width: 100%;
      overflow-x: hidden;
      background-color: #F8FAFC;
      color: #0F172A;
    }

    /* Builder mobile viewport frame simulation */
    #app-viewport {
      transition: max-width 0.35s cubic-bezier(0.16, 1, 0.3, 1), box-shadow 0.35s ease;
    }
    #app-viewport.mobile-preview {
      max-width: 390px;
      margin: 16px auto 40px auto;
      border-radius: 36px;
      border: 8px solid #0F172A;
      box-shadow: 0 30px 70px -15px rgba(15, 23, 42, 0.35);
      overflow-x: hidden;
      background: #F8FAFC;
    }

    /* Custom range sliders */
    input[type="range"] {
      -webkit-appearance: none;
      appearance: none;
      background: transparent;
      cursor: pointer;
    }
    input[type="range"]::-webkit-slider-runnable-track {
      height: 6px;
      border-radius: 999px;
      background: rgba(255, 255, 255, 0.16);
    }
    input[type="range"]::-webkit-slider-thumb {
      -webkit-appearance: none;
      appearance: none;
      height: 18px;
      width: 18px;
      border-radius: 50%;
      background: #CCFF00;
      border: 2px solid #0F172A;
      margin-top: -6px;
      box-shadow: 0 0 12px rgba(204, 255, 0, 0.7);
      transition: transform 0.15s ease;
    }
    input[type="range"]::-webkit-slider-thumb:hover {
      transform: scale(1.15);
    }

    /* Light background range slider */
    input[type="range"].light-slider::-webkit-slider-runnable-track {
      background: #E2E8F0;
    }
    input[type="range"].light-slider::-webkit-slider-thumb {
      background: #7C3AED;
      border-color: #FFFFFF;
      box-shadow: 0 2px 8px rgba(124, 58, 237, 0.4);
    }

    /* 3D Exploded Layer Card Perspective */
    .layer-stack-stage {
      perspective: 1100px;
    }
    .layer-plate {
      transition: transform 0.45s cubic-bezier(0.22, 1, 0.36, 1), opacity 0.35s ease, filter 0.35s ease;
      transform-style: preserve-3d;
    }
    .layer-plate.is-active {
      transform: translateY(-6px) scale(1.03);
      filter: drop-shadow(0 16px 24px rgba(124, 58, 237, 0.25));
    }

    /* Subtle technical grid backdrop */
    .topo-grid {
      background-image: 
        linear-gradient(to right, rgba(15, 23, 42, 0.04) 1px, transparent 1px),
        linear-gradient(to bottom, rgba(15, 23, 42, 0.04) 1px, transparent 1px);
      background-size: 36px 36px;
    }

    /* Hide scrollbar for clean horizontal pills */
    .no-scrollbar::-webkit-scrollbar {
      display: none;
    }
    .no-scrollbar {
      -ms-overflow-style: none;
      scrollbar-width: none;
    }
  </style>
</head>
<body class="font-sans antialiased selection:bg-limevolt selection:text-obsidian">

  <!-- ===================================================================== -->
  <!-- BADDY SITE BUILDER TOP PREVIEW & PAGE NAVIGATION BAR                  -->
  <!-- ===================================================================== -->
  <div id="builder-toolbar" class="sticky top-0 z-50 bg-obsidian text-white border-b border-slate-800 px-3 sm:px-6 py-2">
    <div class="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-2 text-xs">
      <div class="flex items-center gap-2.5">
        <span class="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-slate-800 text-limevolt font-mono font-semibold">
          <span class="w-2 h-2 rounded-full bg-limevolt animate-pulse"></span>
          BADDY BUILDER READY
        </span>
        <span class="hidden md:inline text-slate-400 font-mono">Template: AETHER PEAK 3L Alpine v2.4</span>
      </div>

      <!-- Quick Page Switcher for Builder Preview -->
      <div class="flex items-center gap-1 overflow-x-auto no-scrollbar py-0.5">
        <button onclick="navigateTo('home')" data-nav-pill="home" class="builder-page-btn px-2.5 py-1 rounded-md font-mono text-[11px] bg-limevolt text-obsidian font-semibold transition">01. Explore</button>
        <button onclick="navigateTo('catalog')" data-nav-pill="catalog" class="builder-page-btn px-2.5 py-1 rounded-md font-mono text-[11px] text-slate-300 hover:bg-slate-800 transition">02. Shop All</button>
        <button onclick="navigateTo('product')" data-nav-pill="product" class="builder-page-btn px-2.5 py-1 rounded-md font-mono text-[11px] text-slate-300 hover:bg-slate-800 transition">03. Summit GTX Pro</button>
        <button onclick="navigateTo('tech')" data-nav-pill="tech" class="builder-page-btn px-2.5 py-1 rounded-md font-mono text-[11px] text-slate-300 hover:bg-slate-800 transition">04. 3L Tech Lab</button>
        <button onclick="navigateTo('journal')" data-nav-pill="journal" class="builder-page-btn px-2.5 py-1 rounded-md font-mono text-[11px] text-slate-300 hover:bg-slate-800 transition">05. Expeditions</button>
      </div>

      <!-- Desktop / Mobile 390px Toggle -->
      <div class="flex items-center gap-1.5 bg-slate-900 p-1 rounded-lg border border-slate-800">
        <button id="btn-desktop-view" onclick="setViewportMode('desktop')" class="px-2.5 py-1 rounded-md font-mono text-[11px] bg-violetpeak text-white font-semibold transition flex items-center gap-1">
          <svg class="w-3.5 h-3.5" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><rect x="2" y="3" width="20" height="14" rx="2"/><path d="M8 21h8M12 17v4"/></svg>
          Desktop 100%
        </button>
        <button id="btn-mobile-view" onclick="setViewportMode('mobile')" class="px-2.5 py-1 rounded-md font-mono text-[11px] text-slate-400 hover:text-white transition flex items-center gap-1">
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

    <!-- Announcement Telemetry Bar -->
    <div class="bg-slate-900 text-slate-200 text-[11px] font-mono py-2 px-4 border-b border-slate-800">
      <div class="max-w-7xl mx-auto flex items-center justify-between gap-4">
        <span data-baddy-edit="text" class="truncate">FREE EXPRESS ALPINE COURIER ON ORDERS OVER $300 — USE CODE <strong class="text-limevolt">PEAK15</strong> FOR 15% OFF</span>
        <span class="hidden sm:inline-flex items-center gap-2 text-limevolt shrink-0">
          <span class="w-1.5 h-1.5 rounded-full bg-limevolt"></span>
          CHAMONIX BASECAMP: -14°C / POWDER ALERT
        </span>
      </div>
    </div>

    <!-- Primary Storefront Header -->
    <header class="sticky top-0 z-40 bg-white/90 backdrop-blur-md border-b border-slate-200/80">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 sm:h-20 flex items-center justify-between gap-4">
        <!-- Brand Logo -->
        <a href="javascript:void(0)" onclick="navigateTo('home')" class="flex items-center gap-2.5 group shrink-0">
          <div class="w-9 h-9 rounded-xl bg-obsidian flex items-center justify-center text-limevolt font-display font-bold text-lg tracking-tighter group-hover:bg-violetpeak group-hover:text-white transition">
            ▲
          </div>
          <div>
            <span data-baddy-edit="text" class="font-display font-bold text-lg sm:text-xl tracking-tight text-obsidian block leading-none">AETHER PEAK</span>
            <span class="font-mono text-[9px] tracking-widest text-slate-400 uppercase block mt-0.5">ALPINE SYSTEMS // 3L</span>
          </div>
        </a>

        <!-- Desktop Navigation Links -->
        <nav class="hidden lg:flex items-center gap-7 text-sm font-medium text-slate-600">
          <button onclick="navigateTo('home')" data-main-nav="home" class="main-nav-link text-obsidian font-semibold border-b-2 border-violetpeak pb-1 transition">Explore</button>
          <button onclick="navigateTo('catalog')" data-main-nav="catalog" class="main-nav-link hover:text-obsidian pb-1 border-b-2 border-transparent transition">Shop All</button>
          <button onclick="navigateTo('product')" data-main-nav="product" class="main-nav-link hover:text-obsidian pb-1 border-b-2 border-transparent transition flex items-center gap-1.5">
            Summit GTX Pro
            <span class="px-1.5 py-0.5 text-[10px] font-mono font-bold rounded bg-limevolt text-obsidian">3D</span>
          </button>
          <button onclick="navigateTo('tech')" data-main-nav="tech" class="main-nav-link hover:text-obsidian pb-1 border-b-2 border-transparent transition">3L Membrane Tech</button>
          <button onclick="navigateTo('journal')" data-main-nav="journal" class="main-nav-link hover:text-obsidian pb-1 border-b-2 border-transparent transition">Journal & Care</button>
        </nav>

        <!-- Action Icons (Search, Compare, Wishlist, Cart, Mobile Menu) -->
        <div class="flex items-center gap-1.5 sm:gap-2.5">
          <!-- Search Trigger -->
          <button onclick="openSearchModal()" aria-label="Search products" class="p-2.5 rounded-xl text-slate-700 hover:bg-slate-100 transition flex items-center gap-2">
            <svg class="w-5 h-5" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/></svg>
            <span class="hidden xl:inline text-xs font-mono text-slate-400 pr-1">Search...</span>
          </button>

          <!-- Wishlist Trigger -->
          <button onclick="toggleDrawer('wishlist')" aria-label="Wishlist" class="relative p-2.5 rounded-xl text-slate-700 hover:bg-slate-100 transition">
            <svg class="w-5 h-5" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/></svg>
            <span id="wishlist-badge" class="hidden absolute -top-0.5 -right-0.5 w-4 h-4 rounded-full bg-violetpeak text-white font-mono text-[10px] font-bold flex items-center justify-center">0</span>
          </button>

          <!-- Cart Trigger -->
          <button onclick="toggleDrawer('cart')" class="px-3.5 py-2 rounded-xl bg-limevolt hover:brightness-95 text-obsidian font-display font-bold text-xs sm:text-sm flex items-center gap-2 shadow-sm transition">
            <svg class="w-4 h-4" fill="none" stroke="currentColor" stroke-width="2.2" viewBox="0 0 24 24"><path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4Z"/><path d="M3 6h18"/><path d="M16 10a4 4 0 0 1-8 0"/></svg>
            <span>Bag</span>
            <span id="cart-count-pill" class="px-1.5 py-0.5 rounded-md bg-obsidian text-limevolt font-mono text-xs">2</span>
          </button>

          <!-- Mobile Hamburger -->
          <button onclick="toggleMobileMenu()" aria-label="Toggle Menu" class="lg:hidden p-2.5 rounded-xl text-obsidian hover:bg-slate-100 transition">
            <svg class="w-5 h-5" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path d="M4 6h16M4 12h16M4 18h16"/></svg>
          </button>
        </div>
      </div>

      <!-- Mobile Dropdown Menu -->
      <div id="mobile-nav-panel" class="hidden lg:hidden bg-white border-t border-slate-200 px-4 py-4 space-y-2">
        <button onclick="navigateTo('home'); toggleMobileMenu()" class="w-full text-left px-3 py-2.5 rounded-xl font-display font-semibold text-sm hover:bg-slate-100">01. Explore Home</button>
        <button onclick="navigateTo('catalog'); toggleMobileMenu()" class="w-full text-left px-3 py-2.5 rounded-xl font-display font-semibold text-sm hover:bg-slate-100">02. Shop All Outerwear</button>
        <button onclick="navigateTo('product'); toggleMobileMenu()" class="w-full text-left px-3 py-2.5 rounded-xl font-display font-semibold text-sm hover:bg-slate-100 flex items-center justify-between">
          <span>03. Summit GTX Pro Jacket</span>
          <span class="px-2 py-0.5 text-[10px] font-mono bg-limevolt rounded">3D</span>
        </button>
        <button onclick="navigateTo('tech'); toggleMobileMenu()" class="w-full text-left px-3 py-2.5 rounded-xl font-display font-semibold text-sm hover:bg-slate-100">04. 3L Membrane Tech Lab</button>
        <button onclick="navigateTo('journal'); toggleMobileMenu()" class="w-full text-left px-3 py-2.5 rounded-xl font-display font-semibold text-sm hover:bg-slate-100">05. Expeditions & Gear Care</button>
      </div>
    </header>

    <!-- =================================================================== -->
    <!-- PAGE 1: HOME ('Explore')                                            -->
    <!-- =================================================================== -->
    <main id="page-home" class="page-section flex-1">
      <!-- Hero Section -->
      <section class="topo-grid border-b border-slate-200/80 py-8 sm:py-14 lg:py-16">
        <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div class="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
            
            <!-- Left Column: Editorial Headline + Realistic Alpine Photo -->
            <div class="lg:col-span-6 space-y-6">
              <div class="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white border border-slate-200 shadow-xs">
                <span class="w-2 h-2 rounded-full bg-violetpeak"></span>
                <span data-baddy-edit="text" class="font-mono text-xs font-semibold tracking-wider uppercase text-slate-700">FW26 ALPINE TELEMETRY COLLECTION</span>
              </div>

              <h1 data-baddy-edit="text" class="font-display font-bold text-4xl sm:text-5xl lg:text-6xl tracking-tight text-obsidian leading-[1.04]">
                ENGINEERED FOR <span class="text-transparent bg-clip-text bg-gradient-to-r from-violetpeak to-indigo-600">EXTREME</span> ALTITUDE.
              </h1>

              <p data-baddy-edit="text" class="text-slate-600 text-base sm:text-lg max-w-xl leading-relaxed">
                Ultralight 3-layer GORE-TEX® storm shells, PrimaLoft® Gold active insulation, and biometric moisture mapping tested above 4,000 meters in Chamonix.
              </p>

              <div class="flex flex-wrap items-center gap-3 pt-1">
                <button onclick="navigateTo('product')" data-baddy-edit="button" class="px-6 py-3.5 rounded-2xl bg-limevolt hover:brightness-95 text-obsidian font-display font-bold text-sm sm:text-base shadow-md shadow-limevolt/30 transition flex items-center gap-2">
                  <span>Configure Summit GTX Pro</span>
                  <svg class="w-4 h-4" fill="none" stroke="currentColor" stroke-width="2.5" viewBox="0 0 24 24"><path d="M5 12h14M12 5l7 7-7 7"/></svg>
                </button>
                <button onclick="navigateTo('catalog')" data-baddy-edit="button" class="px-6 py-3.5 rounded-2xl bg-white hover:bg-slate-100 text-obsidian border border-slate-300 font-display font-semibold text-sm sm:text-base transition">
                  Explore Full Catalog
                </button>
              </div>

              <!-- Realistic Alpine Skier Action Card -->
              <div data-baddy-edit="image" class="relative rounded-3xl overflow-hidden border border-slate-200 shadow-lg group aspect-[16/10]">
                <img
                  src="https://images.unsplash.com/photo-1551698618-1dfe5d97d256?auto=format&fit=crop&w=1200&q=80"
                  onerror="this.src='https://placehold.co/1200x750/0F172A/CCFF00?text=AETHER+PEAK+ALPINE'"
                  alt="Alpine skier carving down high-altitude powder slope"
                  class="w-full h-full object-cover object-center group-hover:scale-105 transition duration-700"
                />
                <div class="absolute inset-0 bg-gradient-to-t from-obsidian/85 via-obsidian/20 to-transparent"></div>
                <div class="absolute bottom-4 left-4 right-4 flex flex-wrap items-end justify-between gap-3 text-white">
                  <div>
                    <span class="px-2.5 py-1 rounded-lg bg-limevolt text-obsidian font-mono text-[11px] font-bold uppercase">28,000MM WATERPROOF</span>
                    <p class="font-display font-bold text-lg mt-1.5">Summit GTX Pro 3L Shell</p>
                    <p class="text-xs text-slate-300">Tested at Aiguille du Midi · 3,842m</p>
                  </div>
                  <button onclick="quickAddProduct('summit-gtx-pro')" class="px-4 py-2 rounded-xl bg-white/95 hover:bg-limevolt text-obsidian font-display font-bold text-xs transition">
                    Quick Add · $799
                  </button>
                </div>
              </div>
            </div>

            <!-- Right Column: Interactive 3D-Style Layered Membrane Cutaway Explorer -->
            <div class="lg:col-span-6">
              <div class="bg-white rounded-3xl border border-slate-200/90 shadow-xl p-5 sm:p-7 space-y-5">
                <div class="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 pb-4">
                  <div>
                    <span class="font-mono text-[11px] font-bold uppercase tracking-wider text-violetpeak">INTERACTIVE 3D CUTAWAY</span>
                    <h2 class="font-display font-bold text-xl sm:text-2xl text-obsidian">4-Layer Storm Architecture</h2>
                  </div>
                  <div class="flex items-center gap-1.5 bg-slate-100 p-1 rounded-xl">
                    <button id="btn-explode-on" onclick="setExplodedMode(true)" class="px-3 py-1.5 rounded-lg bg-obsidian text-limevolt font-mono text-xs font-bold transition">Exploded 3D</button>
                    <button id="btn-explode-off" onclick="setExplodedMode(false)" class="px-3 py-1.5 rounded-lg text-slate-600 font-mono text-xs font-semibold hover:text-obsidian transition">Sealed Shell</button>
                  </div>
                </div>

                <!-- Interactive SVG/3D Exploded Garment Diagram -->
                <div class="layer-stack-stage relative bg-gradient-to-b from-slate-50 to-slate-100/80 rounded-2xl border border-slate-200/80 p-4 sm:p-6 overflow-hidden">
                  <div class="grid grid-cols-1 sm:grid-cols-12 gap-4 items-center">
                    <!-- SVG Interactive Layer Visualization -->
                    <div class="sm:col-span-7 flex flex-col items-center justify-center py-2">
                      <svg id="jacket-cutaway-svg" viewBox="0 0 320 340" class="w-full max-w-[290px] h-auto drop-shadow-md">
                        <defs>
                          <linearGradient id="neonLimeGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                            <stop offset="0%" stop-color="#CCFF00" />
                            <stop offset="100%" stop-color="#A3E635" />
                          </linearGradient>
                          <linearGradient id="violetMembraneGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                            <stop offset="0%" stop-color="#7C3AED" />
                            <stop offset="100%" stop-color="#4F46E5" />
                          </linearGradient>
                          <linearGradient id="goldPrimaGrad" x1="0%" y1="0%" x2="100%" y2="0%">
                            <stop offset="0%" stop-color="#F59E0B" />
                            <stop offset="100%" stop-color="#FBBF24" />
                          </linearGradient>
                        </defs>

                        <!-- Layer 4: Merino Grid Lining (Bottom / Innermost) -->
                        <g id="svg-layer-merino" onclick="selectMembraneLayer('merino')" class="cursor-pointer transition-all duration-500" transform="translate(0, 34)">
                          <path d="M95 190 L225 190 L240 265 L80 265 Z" fill="#1E293B" stroke="#64748B" stroke-width="2" />
                          <path d="M105 205 H215 M100 225 H220 M95 245 H225" stroke="#475569" stroke-width="1.5" stroke-dasharray="4 4" />
                          <text x="160" y="232" text-anchor="middle" fill="#F8FAFC" font-family="JetBrains Mono" font-size="10" font-weight="bold">04. MERINO GRID LINING</text>
                        </g>

                        <!-- Layer 3: PrimaLoft Gold Insulation -->
                        <g id="svg-layer-primaloft" onclick="selectMembraneLayer('primaloft')" class="cursor-pointer transition-all duration-500" transform="translate(0, 14)">
                          <path d="M90 145 L230 145 L245 215 L75 215 Z" fill="url(#goldPrimaGrad)" fill-opacity="0.92" stroke="#D97706" stroke-width="2" />
                          <circle cx="130" cy="175" r="3" fill="#FEF3C7"/><circle cx="160" cy="185" r="3" fill="#FEF3C7"/><circle cx="190" cy="175" r="3" fill="#FEF3C7"/>
                          <text x="160" y="182" text-anchor="middle" fill="#0F172A" font-family="JetBrains Mono" font-size="10" font-weight="bold">03. PRIMALOFT® GOLD 100G</text>
                        </g>

                        <!-- Layer 2: GORE-TEX 3L ePE Membrane -->
                        <g id="svg-layer-goretex" onclick="selectMembraneLayer('goretex')" class="cursor-pointer transition-all duration-500" transform="translate(0, -6)">
                          <path d="M85 100 L235 100 L250 168 L70 168 Z" fill="url(#violetMembraneGrad)" fill-opacity="0.94" stroke="#C4B5FD" stroke-width="2" />
                          <text x="160" y="138" text-anchor="middle" fill="#FFFFFF" font-family="JetBrains Mono" font-size="10" font-weight="bold">02. GORE-TEX® PRO 3L</text>
                        </g>

                        <!-- Layer 1: Outer DWR Ripstop Shell + Hood & Sleeves -->
                        <g id="svg-layer-shell" onclick="selectMembraneLayer('shell')" class="cursor-pointer transition-all duration-500" transform="translate(0, -22)">
                          <!-- Hood -->
                          <path d="M128 32 C128 14, 192 14, 192 32 L202 58 L118 58 Z" fill="url(#neonLimeGrad)" stroke="#0F172A" stroke-width="2.2" />
                          <!-- Shoulders & Sleeves -->
                          <path d="M118 58 L55 88 L42 162 L72 168 L88 106 L232 106 L248 168 L278 162 L265 88 L202 58 Z" fill="url(#neonLimeGrad)" stroke="#0F172A" stroke-width="2.2" />
                          <!-- Violet Shoulder Reinforcement Panels -->
                          <path d="M118 58 L74 79 L85 102 L126 84 Z" fill="#7C3AED" />
                          <path d="M202 58 L246 79 L235 102 L194 84 Z" fill="#7C3AED" />
                          <!-- Center Storm Zipper -->
                          <line x1="160" y1="58" x2="160" y2="112" stroke="#0F172A" stroke-width="3" />
                          <text x="160" y="88" text-anchor="middle" fill="#0F172A" font-family="JetBrains Mono" font-size="9.5" font-weight="bold">01. PFC-FREE DWR SHELL</text>
                        </g>
                      </svg>
                    </div>

                    <!-- Layer Selector Buttons & Active Telemetry -->
                    <div class="sm:col-span-5 space-y-2">
                      <button onclick="selectMembraneLayer('shell')" data-layer-btn="shell" class="layer-btn w-full text-left p-2.5 rounded-xl border-2 border-obsidian bg-limevolt/25 transition">
                        <div class="flex items-center justify-between">
                          <span class="font-mono text-[11px] font-bold text-obsidian">01 // DWR RIPSTOP SHELL</span>
                          <span class="w-2.5 h-2.5 rounded-full bg-limevolt border border-obsidian"></span>
                        </div>
                        <p class="text-[11px] text-slate-600 mt-0.5">80D Recycled Nylon · Windproof</p>
                      </button>

                      <button onclick="selectMembraneLayer('goretex')" data-layer-btn="goretex" class="layer-btn w-full text-left p-2.5 rounded-xl border border-slate-200 bg-white hover:border-violetpeak transition">
                        <div class="flex items-center justify-between">
                          <span class="font-mono text-[11px] font-bold text-obsidian">02 // GORE-TEX® 3L</span>
                          <span class="w-2.5 h-2.5 rounded-full bg-violetpeak"></span>
                        </div>
                        <p class="text-[11px] text-slate-600 mt-0.5">28,000mm Hydrostatic Head</p>
                      </button>

                      <button onclick="selectMembraneLayer('primaloft')" data-layer-btn="primaloft" class="layer-btn w-full text-left p-2.5 rounded-xl border border-slate-200 bg-white hover:border-amber-500 transition">
                        <div class="flex items-center justify-between">
                          <span class="font-mono text-[11px] font-bold text-obsidian">03 // PRIMALOFT® GOLD</span>
                          <span class="w-2.5 h-2.5 rounded-full bg-amber-400"></span>
                        </div>
                        <p class="text-[11px] text-slate-600 mt-0.5">Body-Mapped 100g Core Thermal</p>
                      </button>

                      <button onclick="selectMembraneLayer('merino')" data-layer-btn="merino" class="layer-btn w-full text-left p-2.5 rounded-xl border border-slate-200 bg-white hover:border-slate-800 transition">
                        <div class="flex items-center justify-between">
                          <span class="font-mono text-[11px] font-bold text-obsidian">04 // MERINO GRID LINING</span>
                          <span class="w-2.5 h-2.5 rounded-full bg-obsidian"></span>
                        </div>
                        <p class="text-[11px] text-slate-600 mt-0.5">18.5 Micron Odor-Free Wicking</p>
                      </button>
                    </div>
                  </div>
                </div>

                <!-- Dynamic Layer Telemetry Bar -->
                <div id="layer-telemetry-box" class="bg-obsidian text-white rounded-2xl p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div>
                    <span id="layer-badge" class="font-mono text-[10px] uppercase tracking-widest text-limevolt">LAYER 01 ACTIVE</span>
                    <h3 id="layer-title" class="font-display font-bold text-base sm:text-lg">80D PFC-Free DWR Ripstop Outer Shell</h3>
                    <p id="layer-desc" class="text-xs text-slate-300 mt-0.5">Beads sleet and wet snow immediately while resisting rock & ski-edge abrasion.</p>
                  </div>
                  <div class="flex items-center gap-4 shrink-0 border-t sm:border-t-0 sm:border-l border-slate-800 pt-3 sm:pt-0 sm:pl-4">
                    <div>
                      <span class="block font-mono text-[10px] text-slate-400">WATERPROOF</span>
                      <span id="layer-wp" class="font-mono font-bold text-sm text-limevolt">28,000mm</span>
                    </div>
                    <div>
                      <span class="block font-mono text-[10px] text-slate-400">BREATHABILITY</span>
                      <span id="layer-br" class="font-mono font-bold text-sm text-violet-400">25,000g/m²</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      <!-- =================================================================== -->
      <!-- INTERACTIVE WEATHER + ALTITUDE SIMULATOR & KIT RECOMMENDER          -->
      <!-- =================================================================== -->
      <section class="py-12 sm:py-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="bg-obsidian text-white rounded-3xl p-6 sm:p-10 shadow-2xl border border-slate-800">
          <div class="flex flex-col lg:flex-row lg:items-end justify-between gap-4 border-b border-slate-800 pb-6 mb-8">
            <div>
              <span class="inline-flex items-center gap-2 font-mono text-xs text-limevolt uppercase tracking-wider">
                <span class="w-2 h-2 rounded-full bg-limevolt"></span>
                BIOMETRIC TELEMETRY ENGINE
              </span>
              <h2 class="font-display font-bold text-2xl sm:text-4xl mt-1">Weather + Altitude Layering Simulator</h2>
            </div>
            <!-- Condition Presets -->
            <div class="flex flex-wrap items-center gap-2">
              <button onclick="applyWeatherPreset('sun')" data-weather-preset="sun" class="weather-preset-btn px-3.5 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 font-mono text-xs font-semibold transition flex items-center gap-1.5">
                ☀ Bluebird Sun
              </button>
              <button onclick="applyWeatherPreset('snow')" data-weather-preset="snow" class="weather-preset-btn px-3.5 py-2 rounded-xl bg-limevolt text-obsidian font-mono text-xs font-bold transition flex items-center gap-1.5">
                ❄ Powder Storm
              </button>
              <button onclick="applyWeatherPreset('wind')" data-weather-preset="wind" class="weather-preset-btn px-3.5 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 font-mono text-xs font-semibold transition flex items-center gap-1.5">
                💨 Ridge Blizzard
              </button>
            </div>
          </div>

          <div class="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <!-- Sliders Control Panel -->
            <div class="lg:col-span-6 space-y-6 bg-slate-900/90 p-5 sm:p-6 rounded-2xl border border-slate-800">
              <!-- Temperature Slider -->
              <div>
                <div class="flex justify-between font-mono text-xs mb-2">
                  <span class="text-slate-400">AMBIENT TEMPERATURE</span>
                  <span id="sim-temp-val" class="text-limevolt font-bold text-sm">-12°C / 10°F</span>
                </div>
                <input id="sim-temp" type="range" min="-25" max="10" value="-12" oninput="updateWeatherSimulator()" class="w-full" />
                <div class="flex justify-between font-mono text-[10px] text-slate-500 mt-1">
                  <span>-25°C (Arctic)</span>
                  <span>-10°C (Alpine)</span>
                  <span>+10°C (Spring)</span>
                </div>
              </div>

              <!-- Altitude Slider -->
              <div>
                <div class="flex justify-between font-mono text-xs mb-2">
                  <span class="text-slate-400">SUMMIT ALTITUDE</span>
                  <span id="sim-alt-val" class="text-violet-400 font-bold text-sm">2,850 m</span>
                </div>
                <input id="sim-alt" type="range" min="1500" max="4500" step="50" value="2850" oninput="updateWeatherSimulator()" class="w-full" />
                <div class="flex justify-between font-mono text-[10px] text-slate-500 mt-1">
                  <span>1,500m (Treeline)</span>
                  <span>3,000m (Glacier)</span>
                  <span>4,500m (High Peak)</span>
                </div>
              </div>

              <!-- Wind Speed Slider -->
              <div>
                <div class="flex justify-between font-mono text-xs mb-2">
                  <span class="text-slate-400">RIDGE WIND SPEED</span>
                  <span id="sim-wind-val" class="text-white font-bold text-sm">32 km/h</span>
                </div>
                <input id="sim-wind" type="range" min="0" max="90" value="32" oninput="updateWeatherSimulator()" class="w-full" />
                <div class="flex justify-between font-mono text-[10px] text-slate-500 mt-1">
                  <span>0 km/h (Calm)</span>
                  <span>45 km/h (Gale)</span>
                  <span>90 km/h (Storm)</span>
                </div>
              </div>

              <!-- Wind Chill & Comfort Telemetry Strip -->
              <div class="grid grid-cols-3 gap-3 pt-2 border-t border-slate-800">
                <div class="bg-obsidian p-3 rounded-xl border border-slate-800">
                  <span class="block font-mono text-[10px] text-slate-400">FEELS LIKE</span>
                  <span id="sim-feels-like" class="font-mono font-bold text-base sm:text-lg text-rose-400">-21°C</span>
                </div>
                <div class="bg-obsidian p-3 rounded-xl border border-slate-800">
                  <span class="block font-mono text-[10px] text-slate-400">PROTECTION</span>
                  <span id="sim-comfort-score" class="font-mono font-bold text-base sm:text-lg text-limevolt">9.4 / 10</span>
                </div>
                <div class="bg-obsidian p-3 rounded-xl border border-slate-800">
                  <span class="block font-mono text-[10px] text-slate-400">ACTIVE LAYERS</span>
                  <span id="sim-layer-count" class="font-mono font-bold text-base sm:text-lg text-violet-400">3-Layer</span>
                </div>
              </div>
            </div>

            <!-- Recommended Kit Output Card -->
            <div class="lg:col-span-6 bg-slate-900/70 p-5 sm:p-6 rounded-2xl border border-slate-800 space-y-5">
              <div class="flex items-center justify-between">
                <div>
                  <span class="font-mono text-[11px] text-limevolt uppercase">OPTIMAL SYSTEM LOADOUT</span>
                  <h3 id="sim-kit-title" class="font-display font-bold text-xl">Sub-Zero Storm 3-Piece System</h3>
                </div>
                <span id="sim-kit-savings" class="px-2.5 py-1 rounded-lg bg-violetpeak text-white font-mono text-xs font-bold">SAVE 15%</span>
              </div>

              <div id="sim-kit-items" class="space-y-3">
                <!-- Populated dynamically by JS -->
              </div>

              <div class="pt-3 border-t border-slate-800 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <span class="text-xs text-slate-400 block">Bundle Kit Price (15% Applied)</span>
                  <div class="flex items-baseline gap-2">
                    <span id="sim-kit-total" class="font-display font-bold text-2xl text-limevolt">$1,163</span>
                    <span id="sim-kit-orig" class="font-mono text-sm text-slate-500 line-through">$1,368</span>
                  </div>
                </div>
                <button onclick="addSimulatedKitToCart()" class="px-6 py-3.5 rounded-2xl bg-limevolt hover:brightness-95 text-obsidian font-display font-bold text-sm transition flex items-center justify-center gap-2">
                  <span>Add Recommended Kit to Bag</span>
                  <svg class="w-4 h-4" fill="none" stroke="currentColor" stroke-width="2.5" viewBox="0 0 24 24"><path d="M12 5v14M5 12h14"/></svg>
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      <!-- =================================================================== -->
      <!-- CURATED BESTSELLERS GRID (WITH SWATCHES, URGENCY & QUICK VIEW)      -->
      <!-- =================================================================== -->
      <section class="py-10 sm:py-14 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
          <div>
            <span class="font-mono text-xs font-bold uppercase tracking-wider text-violetpeak">FIELD-TESTED ESSENTIALS</span>
            <h2 class="font-display font-bold text-3xl sm:text-4xl text-obsidian mt-1">Alpine Bestsellers</h2>
          </div>
          <button onclick="navigateTo('catalog')" class="inline-flex items-center gap-2 text-sm font-display font-bold text-obsidian hover:text-violetpeak transition">
            <span>View All 8 Technical Pieces</span>
            <svg class="w-4 h-4" fill="none" stroke="currentColor" stroke-width="2.2" viewBox="0 0 24 24"><path d="M5 12h14M12 5l7 7-7 7"/></svg>
          </button>
        </div>

        <div id="home-bestsellers-grid" class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          <!-- Rendered dynamically by JS -->
        </div>
      </section>

      <!-- =================================================================== -->
      <!-- INTERACTIVE EXPEDITION SHOP-THE-LOOK HOTSPOT BANNER                 -->
      <!-- =================================================================== -->
      <section class="py-10 sm:py-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="bg-white rounded-3xl border border-slate-200 overflow-hidden shadow-lg">
          <div class="grid grid-cols-1 lg:grid-cols-12">
            <!-- Interactive Hotspot Image -->
            <div class="lg:col-span-8 relative min-h-[360px] sm:min-h-[460px] bg-slate-900">
              <img
                src="https://images.unsplash.com/photo-1605540436563-5bca919ae766?auto=format&fit=crop&w=1400&q=80"
                onerror="this.src='https://placehold.co/1400x800/0F172A/FFFFFF?text=CHAMONIX+EXPEDITION+LOOKBOOK'"
                alt="Mountaineer on snowy alpine ridge"
                class="w-full h-full object-cover opacity-90"
              />
              <div class="absolute inset-0 bg-gradient-to-t from-obsidian/70 via-transparent to-obsidian/20"></div>

              <div class="absolute top-4 left-4 bg-obsidian/85 backdrop-blur-md text-white px-3.5 py-2 rounded-xl border border-white/15">
                <span class="font-mono text-[10px] text-limevolt block">INTERACTIVE LOOKBOOK</span>
                <span class="font-display font-bold text-sm">Click pins to inspect expedition loadout</span>
              </div>

              <!-- Pin 1: Jacket -->
              <button onclick="selectLookbookPin(0)" style="top: 36%; left: 46%;" class="lookbook-pin absolute -translate-x-1/2 -translate-y-1/2 w-9 h-9 rounded-full bg-limevolt text-obsidian font-mono font-bold text-xs shadow-lg ring-4 ring-limevolt/40 hover:scale-110 transition flex items-center justify-center">
                01
              </button>

              <!-- Pin 2: Goggles -->
              <button onclick="selectLookbookPin(1)" style="top: 24%; left: 51%;" class="lookbook-pin absolute -translate-x-1/2 -translate-y-1/2 w-9 h-9 rounded-full bg-white text-obsidian font-mono font-bold text-xs shadow-lg ring-4 ring-white/40 hover:scale-110 transition flex items-center justify-center">
                02
              </button>

              <!-- Pin 3: Pack -->
              <button onclick="selectLookbookPin(2)" style="top: 52%; left: 38%;" class="lookbook-pin absolute -translate-x-1/2 -translate-y-1/2 w-9 h-9 rounded-full bg-white text-obsidian font-mono font-bold text-xs shadow-lg ring-4 ring-white/40 hover:scale-110 transition flex items-center justify-center">
                03
              </button>
            </div>

            <!-- Active Pin Product Card -->
            <div class="lg:col-span-4 p-6 sm:p-8 flex flex-col justify-between bg-white">
              <div>
                <div class="flex items-center justify-between mb-4">
                  <span class="font-mono text-xs font-bold text-violetpeak uppercase">PINNED GEAR // <span id="lb-pin-num">01</span></span>
                  <div class="flex gap-1.5">
                    <button onclick="selectLookbookPin(0)" class="w-7 h-7 rounded-lg bg-slate-100 hover:bg-limevolt font-mono text-xs font-bold transition">1</button>
                    <button onclick="selectLookbookPin(1)" class="w-7 h-7 rounded-lg bg-slate-100 hover:bg-limevolt font-mono text-xs font-bold transition">2</button>
                    <button onclick="selectLookbookPin(2)" class="w-7 h-7 rounded-lg bg-slate-100 hover:bg-limevolt font-mono text-xs font-bold transition">3</button>
                  </div>
                </div>

                <div class="rounded-2xl overflow-hidden bg-slate-100 aspect-[4/3] mb-4 border border-slate-200">
                  <img id="lb-prod-img" src="https://images.unsplash.com/photo-1551698618-1dfe5d97d256?auto=format&fit=crop&w=800&q=80" alt="Lookbook item" class="w-full h-full object-cover" />
                </div>

                <span id="lb-prod-spec" class="inline-block px-2.5 py-1 rounded-md bg-slate-100 font-mono text-[11px] font-semibold text-slate-700 mb-2">GORE-TEX® PRO 3L · 490G</span>
                <h3 id="lb-prod-title" class="font-display font-bold text-2xl text-obsidian">Summit GTX Pro Jacket</h3>
                <p id="lb-prod-desc" class="text-sm text-slate-600 mt-2 leading-relaxed">Storm-sealed alpine shell engineered for high-exposure ridge traverses and sub-zero powder descents.</p>
              </div>

              <div class="pt-6 mt-6 border-t border-slate-100 flex items-center justify-between gap-3">
                <div>
                  <span class="text-xs text-slate-400 block">Unit Price</span>
                  <span id="lb-prod-price" class="font-display font-bold text-2xl text-obsidian">$799</span>
                </div>
                <button id="lb-add-btn" onclick="quickAddProduct('summit-gtx-pro')" class="px-5 py-3 rounded-xl bg-obsidian hover:bg-violetpeak text-white font-display font-bold text-sm transition">
                  Add to Bag
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>

    <!-- =================================================================== -->
    <!-- PAGE 2: CATALOG ('Shop All' + Multi-Facet Filters & Compare Matrix) -->
    <!-- =================================================================== -->
    <main id="page-catalog" class="page-section hidden flex-1 py-8 sm:py-12">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <!-- Header & Compare Mode Bar -->
        <div class="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-6 border-b border-slate-200">
          <div>
            <span class="font-mono text-xs font-bold uppercase text-violetpeak">TECHNICAL OUTERWEAR & EQUIPMENT</span>
            <h1 class="font-display font-bold text-3xl sm:text-5xl text-obsidian mt-1">Shop All Alpine Systems</h1>
          </div>

          <div class="flex flex-wrap items-center gap-3">
            <!-- Compare Matrix Trigger -->
            <button onclick="openCompareModal()" class="px-4 py-2.5 rounded-xl bg-obsidian text-white hover:bg-violetpeak font-mono text-xs font-semibold transition flex items-center gap-2">
              <span>Compare Specs</span>
              <span id="compare-count-badge" class="px-2 py-0.5 rounded bg-limevolt text-obsidian font-bold">2</span>
            </button>

            <!-- Sort Dropdown -->
            <select id="catalog-sort" onchange="renderCatalog()" class="px-3.5 py-2.5 rounded-xl bg-white border border-slate-300 text-sm font-medium text-obsidian focus:outline-none focus:border-violetpeak">
              <option value="featured">Sort: Featured</option>
              <option value="price-asc">Price: Low to High</option>
              <option value="price-desc">Price: High to Low</option>
              <option value="thermal-desc">Thermal Rating: Warmest</option>
            </select>
          </div>
        </div>

        <!-- Multi-Facet Filter Bar -->
        <div class="py-5 flex flex-wrap items-center justify-between gap-4 border-b border-slate-200/80">
          <!-- Category Pills -->
          <div class="flex flex-wrap items-center gap-2">
            <button onclick="setCatalogCategory('all')" data-cat-btn="all" class="cat-filter-btn px-4 py-2 rounded-xl bg-obsidian text-limevolt font-display font-bold text-xs sm:text-sm transition">All Gear (8)</button>
            <button onclick="setCatalogCategory('jackets')" data-cat-btn="jackets" class="cat-filter-btn px-4 py-2 rounded-xl bg-white border border-slate-200 text-slate-700 hover:border-obsidian font-display font-semibold text-xs sm:text-sm transition">Shell Jackets</button>
            <button onclick="setCatalogCategory('pants')" data-cat-btn="pants" class="cat-filter-btn px-4 py-2 rounded-xl bg-white border border-slate-200 text-slate-700 hover:border-obsidian font-display font-semibold text-xs sm:text-sm transition">Bib Pants</button>
            <button onclick="setCatalogCategory('layers')" data-cat-btn="layers" class="cat-filter-btn px-4 py-2 rounded-xl bg-white border border-slate-200 text-slate-700 hover:border-obsidian font-display font-semibold text-xs sm:text-sm transition">Mid & Base Layers</button>
            <button onclick="setCatalogCategory('gear')" data-cat-btn="gear" class="cat-filter-btn px-4 py-2 rounded-xl bg-white border border-slate-200 text-slate-700 hover:border-obsidian font-display font-semibold text-xs sm:text-sm transition">Optics & Packs</button>
          </div>

          <!-- Waterproof & Max Price Filters -->
          <div class="flex flex-wrap items-center gap-3">
            <select id="filter-waterproof" onchange="renderCatalog()" class="px-3 py-2 rounded-xl bg-white border border-slate-200 font-mono text-xs text-slate-700">
              <option value="all">Waterproof: All Ratings</option>
              <option value="28K">28,000mm GORE-TEX® Pro</option>
              <option value="20K">20,000mm Storm Shield</option>
            </select>

            <div class="flex items-center gap-2 bg-white px-3.5 py-2 rounded-xl border border-slate-200">
              <span class="font-mono text-xs text-slate-500">Max: <strong id="max-price-label" class="text-obsidian">$900</strong></span>
              <input id="filter-max-price" type="range" min="100" max="900" step="50" value="900" oninput="document.getElementById('max-price-label').textContent = '$' + this.value; renderCatalog()" class="light-slider w-24" />
            </div>
          </div>
        </div>

        <!-- Catalog Product Grid -->
        <div id="catalog-grid" class="py-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          <!-- Rendered dynamically by JS -->
        </div>
      </div>
    </main>

    <!-- =================================================================== -->
    <!-- PAGE 3: FLAGSHIP PRODUCT DETAIL ('Summit GTX Pro')                  -->
    <!-- =================================================================== -->
    <main id="page-product" class="page-section hidden flex-1 py-8 sm:py-12">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <!-- Breadcrumb -->
        <div class="flex items-center gap-2 font-mono text-xs text-slate-500 mb-6">
          <button onclick="navigateTo('home')" class="hover:text-obsidian">HOME</button>
          <span>/</span>
          <button onclick="navigateTo('catalog')" class="hover:text-obsidian">SHELL JACKETS</button>
          <span>/</span>
          <span class="text-obsidian font-bold">SUMMIT GTX PRO 3L</span>
        </div>

        <div class="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          <!-- Left Gallery & 3D Toggle -->
          <div class="lg:col-span-7 space-y-4">
            <div class="relative rounded-3xl overflow-hidden bg-white border border-slate-200 shadow-md aspect-[4/3]">
              <img
                id="pdp-main-image"
                src="https://images.unsplash.com/photo-1551698618-1dfe5d97d256?auto=format&fit=crop&w=1200&q=80"
                alt="Summit GTX Pro Jacket"
                class="w-full h-full object-cover transition duration-500"
              />
              <div class="absolute top-4 left-4 flex flex-wrap gap-2">
                <span class="px-3 py-1 rounded-full bg-obsidian text-limevolt font-mono text-xs font-bold">GORE-TEX® PRO 3L</span>
                <span id="pdp-sku-badge" class="px-3 py-1 rounded-full bg-white/90 backdrop-blur text-obsidian font-mono text-xs font-semibold">SKU: AP-GTX-01</span>
              </div>
            </div>

            <!-- Thumbnail Gallery Switcher -->
            <div class="grid grid-cols-4 gap-3">
              <button onclick="setPdpImage('https://images.unsplash.com/photo-1551698618-1dfe5d97d256?auto=format&fit=crop&w=1200&q=80', this)" class="pdp-thumb rounded-2xl overflow-hidden border-2 border-violetpeak aspect-[4/3]">
                <img src="https://images.unsplash.com/photo-1551698618-1dfe5d97d256?auto=format&fit=crop&w=400&q=75" alt="Action view" class="w-full h-full object-cover" />
              </button>
              <button onclick="setPdpImage('https://images.unsplash.com/photo-1565992441121-4367c2967103?auto=format&fit=crop&w=1200&q=80', this)" class="pdp-thumb rounded-2xl overflow-hidden border-2 border-transparent hover:border-slate-300 aspect-[4/3]">
                <img src="https://images.unsplash.com/photo-1565992441121-4367c2967103?auto=format&fit=crop&w=400&q=75" alt="Ridge view" class="w-full h-full object-cover" />
              </button>
              <button onclick="setPdpImage('https://images.unsplash.com/photo-1605540436563-5bca919ae766?auto=format&fit=crop&w=1200&q=80', this)" class="pdp-thumb rounded-2xl overflow-hidden border-2 border-transparent hover:border-slate-300 aspect-[4/3]">
                <img src="https://images.unsplash.com/photo-1605540436563-5bca919ae766?auto=format&fit=crop&w=400&q=75" alt="Storm view" class="w-full h-full object-cover" />
              </button>
              <button onclick="setPdpImage('https://images.unsplash.com/photo-1518609878373-06d740f60d8b?auto=format&fit=crop&w=1200&q=80', this)" class="pdp-thumb rounded-2xl overflow-hidden border-2 border-transparent hover:border-slate-300 aspect-[4/3]">
                <img src="https://images.unsplash.com/photo-1518609878373-06d740f60d8b?auto=format&fit=crop&w=400&q=75" alt="Detail view" class="w-full h-full object-cover" />
              </button>
            </div>

            <!-- Technical Specifications & Field Reviews Accordion -->
            <div class="bg-white rounded-3xl border border-slate-200 divide-y divide-slate-200 overflow-hidden mt-6">
              <details open class="group p-5">
                <summary class="flex items-center justify-between font-display font-bold text-base cursor-pointer list-none">
                  <span>01. Membrane & Storm Construction</span>
                  <span class="font-mono text-violetpeak group-open:rotate-45 transition-transform">+</span>
                </summary>
                <div class="pt-3 text-sm text-slate-600 space-y-2 leading-relaxed">
                  <p>Constructed with 3-layer 80-denier recycled nylon face fabric bonded to an ePE GORE-TEX® Pro membrane with micro-grid backer. Fully micro-seam taped (13mm) with YKK® AquaGuard® VISLON® two-way storm zippers.</p>
                  <div class="grid grid-cols-3 gap-2 pt-2 font-mono text-xs">
                    <div class="bg-slate-50 p-2.5 rounded-xl"><strong>28,000mm</strong><span class="block text-slate-400">Water Column</span></div>
                    <div class="bg-slate-50 p-2.5 rounded-xl"><strong>RET &lt; 4.5</strong><span class="block text-slate-400">Breathability</span></div>
                    <div class="bg-slate-50 p-2.5 rounded-xl"><strong>490 grams</strong><span class="block text-slate-400">Size M Weight</span></div>
                  </div>
                </div>
              </details>

              <details class="group p-5">
                <summary class="flex items-center justify-between font-display font-bold text-base cursor-pointer list-none">
                  <span>02. Verified Alpine Field Reviews (4.9 ★ · 349)</span>
                  <span class="font-mono text-violetpeak group-open:rotate-45 transition-transform">+</span>
                </summary>
                <div class="pt-3 space-y-3 text-sm">
                  <div class="bg-slate-50 p-3.5 rounded-2xl">
                    <div class="flex items-center justify-between font-mono text-xs mb-1">
                      <strong class="text-obsidian">MARCUS V. · UIAGM MOUNTAIN GUIDE</strong>
                      <span class="text-violetpeak">CHAMONIX 3,842M</span>
                    </div>
                    <p class="text-slate-600">"Zero moisture ingress after 6 hours of horizontal sleet on the Vallée Blanche. Helmet-compatible storm hood articulates cleanly without blocking peripheral vision."</p>
                  </div>
                  <div class="bg-slate-50 p-3.5 rounded-2xl">
                    <div class="flex items-center justify-between font-mono text-xs mb-1">
                      <strong class="text-obsidian">ELENA K. · FREERIDE ATHLETE</strong>
                      <span class="text-violetpeak">NISEKO -18°C</span>
                    </div>
                    <p class="text-slate-600">"Pit zips dump heat immediately on bootpacks, and the powder skirt snaps seamlessly into the Apex 3L Bibs."</p>
                  </div>
                </div>
              </details>
            </div>
          </div>

          <!-- Right Configuration & Bundle Column -->
          <div class="lg:col-span-5 space-y-6">
            <div class="bg-white rounded-3xl border border-slate-200 p-6 sm:p-7 shadow-lg space-y-6">
              <div>
                <div class="flex items-center justify-between">
                  <span class="font-mono text-xs font-bold text-violetpeak uppercase">FLAGSHIP SHELL SYSTEM</span>
                  <span class="font-mono text-xs text-slate-500">★ 4.9 (349 Reviews)</span>
                </div>
                <h1 class="font-display font-bold text-3xl sm:text-4xl text-obsidian mt-1">Summit GTX Pro Jacket</h1>
                <div class="flex items-baseline gap-3 mt-2">
                  <span id="pdp-price" class="font-display font-bold text-3xl text-obsidian">$799.00</span>
                  <span class="font-mono text-xs px-2 py-0.5 rounded bg-limevolt/40 text-obsidian font-semibold">FREE EXPRESS SHIPPING</span>
                </div>
              </div>

              <!-- Live Colorway Switcher -->
              <div>
                <div class="flex justify-between font-mono text-xs mb-2">
                  <span class="text-slate-500">COLORWAY</span>
                  <span id="pdp-color-name" class="font-bold text-obsidian">VOLT LIME / ULTRA VIOLET</span>
                </div>
                <div class="grid grid-cols-3 gap-2.5">
                  <button onclick="selectPdpColor('Volt Lime / Ultra Violet', 'AP-GTX-01', 'https://images.unsplash.com/photo-1551698618-1dfe5d97d256?auto=format&fit=crop&w=1200&q=80', this)" class="pdp-color-btn p-2 rounded-xl border-2 border-obsidian bg-slate-50 flex items-center gap-2 transition">
                    <span class="w-5 h-5 rounded-full bg-gradient-to-tr from-limevolt to-violetpeak shrink-0 border border-slate-300"></span>
                    <span class="font-mono text-[11px] font-bold truncate">Volt/Violet</span>
                  </button>
                  <button onclick="selectPdpColor('Glacier White / Obsidian', 'AP-GTX-02', 'https://images.unsplash.com/photo-1565992441121-4367c2967103?auto=format&fit=crop&w=1200&q=80', this)" class="pdp-color-btn p-2 rounded-xl border border-slate-200 hover:border-obsidian flex items-center gap-2 transition">
                    <span class="w-5 h-5 rounded-full bg-gradient-to-tr from-slate-900 to-slate-100 shrink-0 border border-slate-300"></span>
                    <span class="font-mono text-[11px] font-semibold truncate">Glacier</span>
                  </button>
                  <button onclick="selectPdpColor('Alpine Cobalt / Ember', 'AP-GTX-03', 'https://images.unsplash.com/photo-1605540436563-5bca919ae766?auto=format&fit=crop&w=1200&q=80', this)" class="pdp-color-btn p-2 rounded-xl border border-slate-200 hover:border-obsidian flex items-center gap-2 transition">
                    <span class="w-5 h-5 rounded-full bg-gradient-to-tr from-blue-600 to-orange-500 shrink-0 border border-slate-300"></span>
                    <span class="font-mono text-[11px] font-semibold truncate">Cobalt</span>
                  </button>
                </div>
              </div>

              <!-- Size Selector + Live Stock Counter -->
              <div>
                <div class="flex items-center justify-between mb-2">
                  <span class="font-mono text-xs text-slate-500">SELECT SIZE</span>
                  <button onclick="toggleFitFinder()" class="font-mono text-xs font-bold text-violetpeak underline hover:text-obsidian">Smart Fit Finder →</button>
                </div>
                <div class="grid grid-cols-6 gap-2">
                  <button onclick="selectPdpSize('XS', 6, this)" class="pdp-size-btn py-2.5 rounded-xl border border-slate-200 font-mono text-xs font-bold hover:border-obsidian transition">XS</button>
                  <button onclick="selectPdpSize('S', 5, this)" class="pdp-size-btn py-2.5 rounded-xl border border-slate-200 font-mono text-xs font-bold hover:border-obsidian transition">S</button>
                  <button onclick="selectPdpSize('M', 3, this)" class="pdp-size-btn py-2.5 rounded-xl bg-obsidian text-limevolt border border-obsidian font-mono text-xs font-bold transition">M</button>
                  <button onclick="selectPdpSize('L', 8, this)" class="pdp-size-btn py-2.5 rounded-xl border border-slate-200 font-mono text-xs font-bold hover:border-obsidian transition">L</button>
                  <button onclick="selectPdpSize('XL', 4, this)" class="pdp-size-btn py-2.5 rounded-xl border border-slate-200 font-mono text-xs font-bold hover:border-obsidian transition">XL</button>
                  <button onclick="selectPdpSize('XXL', 2, this)" class="pdp-size-btn py-2.5 rounded-xl border border-slate-200 font-mono text-xs font-bold hover:border-obsidian transition">XXL</button>
                </div>
                <div id="pdp-stock-alert" class="mt-2.5 px-3 py-2 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-900 font-mono text-xs flex items-center gap-2">
                  <span class="w-2 h-2 rounded-full bg-emerald-500 animate-ping"></span>
                  <span>ONLY 3 LEFT IN SIZE M — READY FOR DISPATCH</span>
                </div>

                <!-- Collapsible Interactive Size & Fit Finder Calculator -->
                <div id="fit-finder-drawer" class="hidden mt-3 p-4 rounded-2xl bg-slate-900 text-white space-y-3">
                  <div class="flex items-center justify-between">
                    <span class="font-mono text-xs text-limevolt font-bold">BIOMETRIC FIT CALCULATOR</span>
                    <button onclick="toggleFitFinder()" class="text-slate-400 hover:text-white text-xs font-mono">✕</button>
                  </div>
                  <div class="grid grid-cols-2 gap-3 text-xs">
                    <div>
                      <label class="block font-mono text-[10px] text-slate-400 mb-1">HEIGHT (CM): <strong id="fit-h-val" class="text-white">180</strong></label>
                      <input id="fit-height" type="range" min="155" max="205" value="180" oninput="calculateRecommendedSize()" class="w-full" />
                    </div>
                    <div>
                      <label class="block font-mono text-[10px] text-slate-400 mb-1">WEIGHT (KG): <strong id="fit-w-val" class="text-white">76</strong></label>
                      <input id="fit-weight" type="range" min="48" max="115" value="76" oninput="calculateRecommendedSize()" class="w-full" />
                    </div>
                  </div>
                  <div class="flex items-center justify-between pt-2 border-t border-slate-800">
                    <span class="text-xs text-slate-300">Recommended Alpine Fit: <strong id="fit-result-size" class="text-limevolt font-mono text-sm">M</strong></span>
                    <button onclick="applyRecommendedFitSize()" class="px-3 py-1.5 rounded-lg bg-violetpeak text-white font-mono text-xs font-bold">Select Size</button>
                  </div>
                </div>
              </div>

              <!-- Primary Add to Bag & Wishlist -->
              <div class="flex gap-2.5">
                <button onclick="addConfiguredPdpToCart()" class="flex-1 py-4 rounded-2xl bg-limevolt hover:brightness-95 text-obsidian font-display font-bold text-base shadow-md transition">
                  Add to Bag — $799
                </button>
                <button onclick="toggleWishlistItem('summit-gtx-pro')" aria-label="Save to Wishlist" class="px-4 rounded-2xl border border-slate-300 hover:border-violetpeak hover:text-violetpeak transition flex items-center justify-center">
                  <svg class="w-5 h-5" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/></svg>
                </button>
              </div>
            </div>

            <!-- COMPLETE THE ALPINE KIT BUNDLE BUILDER -->
            <div class="bg-obsidian text-white rounded-3xl p-6 border border-slate-800 space-y-4">
              <div class="flex items-center justify-between">
                <div>
                  <span class="font-mono text-[10px] text-limevolt uppercase">DYNAMIC BUNDLE BUILDER</span>
                  <h3 class="font-display font-bold text-lg">Complete the Alpine Kit</h3>
                </div>
                <span class="px-2.5 py-1 rounded-lg bg-violetpeak font-mono text-xs font-bold">SAVE 15%</span>
              </div>

              <div class="space-y-2.5 text-xs">
                <label class="flex items-center justify-between p-3 rounded-xl bg-slate-900 border border-slate-800 cursor-pointer">
                  <div class="flex items-center gap-2.5">
                    <input type="checkbox" checked disabled class="accent-limevolt w-4 h-4" />
                    <span class="font-semibold">Summit GTX Pro Jacket (Selected)</span>
                  </div>
                  <span class="font-mono text-slate-300">$799</span>
                </label>

                <label class="flex items-center justify-between p-3 rounded-xl bg-slate-900 border border-slate-800 cursor-pointer">
                  <div class="flex items-center gap-2.5">
                    <input id="bundle-chk-bibs" type="checkbox" checked onchange="updatePdpBundlePrice()" class="accent-limevolt w-4 h-4" />
                    <span>Apex 3L Storm Bib Pants</span>
                  </div>
                  <span class="font-mono text-slate-300">$549</span>
                </label>

                <label class="flex items-center justify-between p-3 rounded-xl bg-slate-900 border border-slate-800 cursor-pointer">
                  <div class="flex items-center gap-2.5">
                    <input id="bundle-chk-merino" type="checkbox" checked onchange="updatePdpBundlePrice()" class="accent-limevolt w-4 h-4" />
                    <span>AeroMerino 260 Base Top</span>
                  </div>
                  <span class="font-mono text-slate-300">$145</span>
                </label>
              </div>

              <div class="pt-3 border-t border-slate-800 flex items-center justify-between">
                <div>
                  <span class="text-[11px] text-slate-400 block">Bundle Total (15% Off)</span>
                  <div class="flex items-baseline gap-2">
                    <span id="pdp-bundle-final" class="font-display font-bold text-2xl text-limevolt">$1,269</span>
                    <span id="pdp-bundle-orig" class="font-mono text-xs text-slate-500 line-through">$1,493</span>
                  </div>
                </div>
                <button onclick="addPdpBundleToCart()" class="px-4 py-3 rounded-xl bg-limevolt hover:brightness-95 text-obsidian font-display font-bold text-xs sm:text-sm transition">
                  Add Bundle to Bag
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </main>

    <!-- =================================================================== -->
    <!-- PAGE 4: TECH & LAB ('3L Membrane Tech')                             -->
    <!-- =================================================================== -->
    <main id="page-tech" class="page-section hidden flex-1 py-10 sm:py-14">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        <div class="max-w-3xl">
          <span class="font-mono text-xs font-bold uppercase text-violetpeak">CHAMONIX MATERIALS LABORATORY</span>
          <h1 class="font-display font-bold text-3xl sm:text-5xl text-obsidian mt-2">3L ePE Storm Membrane & Thermal Telemetry</h1>
          <p class="text-slate-600 text-base sm:text-lg mt-3 leading-relaxed">
            Every Aether Peak garment undergoes hydrostatic pressure column testing, wind-tunnel thermal manikin mapping, and PFC-free DWR durability cycles before certification.
          </p>
        </div>

        <!-- Interactive Hydrostatic Pressure & Wind-Tunnel Stress Tester -->
        <div class="bg-obsidian text-white rounded-3xl p-6 sm:p-10 border border-slate-800 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div class="lg:col-span-6 space-y-5">
            <span class="font-mono text-xs text-limevolt uppercase">INTERACTIVE LAB BENCHMARK</span>
            <h2 class="font-display font-bold text-2xl sm:text-3xl">Hydrostatic Column & Breathability Tester</h2>
            <p class="text-sm text-slate-300">Increase storm intensity to compare Aether Peak 3L GORE-TEX® Pro against standard 2-layer resort ski shells.</p>

            <div>
              <div class="flex justify-between font-mono text-xs mb-2">
                <span class="text-slate-400">SIMULATED STORM PRESSURE</span>
                <span id="lab-pressure-val" class="text-limevolt font-bold">24,000 mm / H₂O</span>
              </div>
              <input id="lab-pressure-slider" type="range" min="5000" max="30000" step="1000" value="24000" oninput="updateTechLabTest()" class="w-full" />
            </div>

            <div class="grid grid-cols-2 gap-4 pt-2">
              <div class="p-4 rounded-2xl bg-slate-900 border border-limevolt/40">
                <span class="font-mono text-[10px] text-limevolt block">AETHER PEAK 3L PRO</span>
                <span id="lab-ap-status" class="font-display font-bold text-lg text-white mt-1 block">100% DRY SEALED</span>
                <span class="font-mono text-[11px] text-slate-400">Limit: 28,000mm</span>
              </div>
              <div class="p-4 rounded-2xl bg-slate-900 border border-slate-800">
                <span class="font-mono text-[10px] text-slate-400 block">STANDARD 2L SHELL</span>
                <span id="lab-std-status" class="font-display font-bold text-lg text-rose-400 mt-1 block">MEMBRANE BREACH</span>
                <span class="font-mono text-[11px] text-slate-400">Limit: 10,000mm</span>
              </div>
            </div>
          </div>

          <div class="lg:col-span-6 bg-slate-900 rounded-2xl p-6 border border-slate-800 space-y-4">
            <h3 class="font-mono text-xs font-bold text-slate-300 uppercase">PERFORMANCE TELEMETRY COMPARISON</h3>
            <div class="space-y-4">
              <div>
                <div class="flex justify-between font-mono text-xs mb-1">
                  <span>Waterproof Column (28,000mm)</span>
                  <span class="text-limevolt">98%</span>
                </div>
                <div class="w-full h-3 rounded-full bg-slate-800 overflow-hidden">
                  <div class="h-full bg-limevolt rounded-full" style="width: 98%;"></div>
                </div>
              </div>
              <div>
                <div class="flex justify-between font-mono text-xs mb-1">
                  <span>Moisture Vapor Transfer (25,000g/m²)</span>
                  <span class="text-violet-400">94%</span>
                </div>
                <div class="w-full h-3 rounded-full bg-slate-800 overflow-hidden">
                  <div class="h-full bg-violetpeak rounded-full" style="width: 94%;"></div>
                </div>
              </div>
              <div>
                <div class="flex justify-between font-mono text-xs mb-1">
                  <span>PFC-Free Recycled Face Textile</span>
                  <span class="text-emerald-400">100% Bluesign®</span>
                </div>
                <div class="w-full h-3 rounded-full bg-slate-800 overflow-hidden">
                  <div class="h-full bg-emerald-400 rounded-full" style="width: 100%;"></div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </main>

    <!-- =================================================================== -->
    <!-- PAGE 5: EXPEDITIONS & CARE ('Journal & Care')                       -->
    <!-- =================================================================== -->
    <main id="page-journal" class="page-section hidden flex-1 py-10 sm:py-14">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        <div>
          <span class="font-mono text-xs font-bold uppercase text-violetpeak">FIELD REPORTS & GARMENT LONGEVITY</span>
          <h1 class="font-display font-bold text-3xl sm:text-5xl text-obsidian mt-1">Alpine Expeditions & DWR Care</h1>
        </div>

        <!-- 3 Field Reports -->
        <div class="grid grid-cols-1 md:grid-cols-3 gap-6">
          <article class="bg-white rounded-3xl border border-slate-200 overflow-hidden shadow-sm flex flex-col justify-between">
            <div>
              <div class="aspect-[16/10] overflow-hidden">
                <img src="https://images.unsplash.com/photo-1551698618-1dfe5d97d256?auto=format&fit=crop&w=800&q=80" alt="Chamonix" class="w-full h-full object-cover" />
              </div>
              <div class="p-6">
                <span class="font-mono text-[11px] font-bold text-violetpeak">CHAMONIX, FRANCE · 3,842M</span>
                <h2 class="font-display font-bold text-xl text-obsidian mt-1">First Descent: Cosmiques Couloir</h2>
                <p class="text-sm text-slate-600 mt-2">Testing ultralight 3-layer hardshell mobility in 55-degree exposed ice chutes.</p>
              </div>
            </div>
            <div class="px-6 pb-6">
              <button onclick="navigateTo('product')" class="w-full py-2.5 rounded-xl bg-slate-100 hover:bg-limevolt text-obsidian font-display font-bold text-xs transition">Shop Expedition Kit →</button>
            </div>
          </article>

          <article class="bg-white rounded-3xl border border-slate-200 overflow-hidden shadow-sm flex flex-col justify-between">
            <div>
              <div class="aspect-[16/10] overflow-hidden">
                <img src="https://images.unsplash.com/photo-1565992441121-4367c2967103?auto=format&fit=crop&w=800&q=80" alt="Niseko" class="w-full h-full object-cover" />
              </div>
              <div class="p-6">
                <span class="font-mono text-[11px] font-bold text-violetpeak">NISEKO, JAPAN · -18°C</span>
                <h2 class="font-display font-bold text-xl text-obsidian mt-1">Deep Powder & High Humidity</h2>
                <p class="text-sm text-slate-600 mt-2">How PrimaLoft® Gold active insulation regulates core temperature during deep Hokkaido storm cycles.</p>
              </div>
            </div>
            <div class="px-6 pb-6">
              <button onclick="navigateTo('catalog')" class="w-full py-2.5 rounded-xl bg-slate-100 hover:bg-limevolt text-obsidian font-display font-bold text-xs transition">Explore Insulated Layers →</button>
            </div>
          </article>

          <!-- Interactive Gear Care Protocol Checklist -->
          <div class="bg-obsidian text-white rounded-3xl p-6 flex flex-col justify-between">
            <div>
              <span class="font-mono text-[11px] text-limevolt font-bold uppercase">GARMENT CARE PROTOCOL</span>
              <h2 class="font-display font-bold text-xl mt-1">3L Membrane Wash & DWR Reactivation</h2>
              <p class="text-xs text-slate-400 mt-1 mb-4">Complete these 4 steps every 15 ski days to maintain 28K waterproofing:</p>
              <div class="space-y-2.5 text-xs">
                <label class="flex items-start gap-2.5 p-2.5 rounded-xl bg-slate-900 border border-slate-800 cursor-pointer">
                  <input type="checkbox" checked class="accent-limevolt mt-0.5" />
                  <span>Close all YKK® AquaGuard® zippers and release drawcords.</span>
                </label>
                <label class="flex items-start gap-2.5 p-2.5 rounded-xl bg-slate-900 border border-slate-800 cursor-pointer">
                  <input type="checkbox" checked class="accent-limevolt mt-0.5" />
                  <span>Machine wash warm (40°C) with technical membrane wash (no fabric softener).</span>
                </label>
                <label class="flex items-start gap-2.5 p-2.5 rounded-xl bg-slate-900 border border-slate-800 cursor-pointer">
                  <input type="checkbox" class="accent-limevolt mt-0.5" />
                  <span>Tumble dry medium for 20 mins to thermally reactivate PFC-free DWR beading.</span>
                </label>
              </div>
            </div>
            <div class="pt-4 mt-4 border-t border-slate-800 font-mono text-[11px] text-limevolt">
              LIFETIME ALPINE SEAM WARRANTY INCLUDED
            </div>
          </div>
        </div>
      </div>
    </main>

    <!-- =================================================================== -->
    <!-- STOREFRONT FOOTER                                                   -->
    <!-- =================================================================== -->
    <footer class="bg-obsidian text-slate-300 border-t border-slate-800 mt-12">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
        <div class="space-y-3">
          <div class="flex items-center gap-2">
            <span class="w-8 h-8 rounded-lg bg-limevolt text-obsidian font-display font-bold flex items-center justify-center">▲</span>
            <span class="font-display font-bold text-lg text-white">AETHER PEAK</span>
          </div>
          <p class="text-xs text-slate-400 leading-relaxed">
            Technical 3-layer alpine outerwear engineered in Chamonix for extreme altitude, freeride expeditions, and sub-zero storm conditions.
          </p>
        </div>

        <div>
          <h4 class="font-mono text-xs font-bold text-white uppercase mb-3">Shop Systems</h4>
          <ul class="space-y-2 text-xs">
            <li><button onclick="navigateTo('catalog'); setCatalogCategory('jackets')" class="hover:text-limevolt transition">3L Storm Shell Jackets</button></li>
            <li><button onclick="navigateTo('catalog'); setCatalogCategory('pants')" class="hover:text-limevolt transition">Alpine Bib Pants</button></li>
            <li><button onclick="navigateTo('catalog'); setCatalogCategory('layers')" class="hover:text-limevolt transition">PrimaLoft® & Merino Layers</button></li>
            <li><button onclick="navigateTo('catalog'); setCatalogCategory('gear')" class="hover:text-limevolt transition">Carbon Optics & Packs</button></li>
          </ul>
        </div>

        <div>
          <h4 class="font-mono text-xs font-bold text-white uppercase mb-3">Engineering & Field</h4>
          <ul class="space-y-2 text-xs">
            <li><button onclick="navigateTo('tech')" class="hover:text-limevolt transition">3L ePE Membrane Tech</button></li>
            <li><button onclick="navigateTo('journal')" class="hover:text-limevolt transition">Chamonix & Niseko Reports</button></li>
            <li><button onclick="navigateTo('journal')" class="hover:text-limevolt transition">DWR Care & Re-Proofing</button></li>
          </ul>
        </div>

        <div>
          <h4 class="font-mono text-xs font-bold text-white uppercase mb-3">Alpine Dispatch</h4>
          <p class="text-xs text-slate-400 mb-3">Get early access to limited Chamonix Lab drops & 15% off your first kit.</p>
          <form onsubmit="event.preventDefault(); showToast('Welcome to Aether Peak! Code PEAK15 unlocked.');" class="flex gap-2">
            <input type="email" required placeholder="athlete@domain.com" class="w-full px-3 py-2 rounded-xl bg-slate-900 border border-slate-700 text-xs text-white focus:outline-none focus:border-limevolt" />
            <button type="submit" class="px-4 py-2 rounded-xl bg-limevolt text-obsidian font-display font-bold text-xs shrink-0">Join</button>
          </form>
        </div>
      </div>
    </footer>
  </div>

  <!-- ===================================================================== -->
  <!-- SLIDE-OVER SHOPPING CART DRAWER                                       -->
  <!-- ===================================================================== -->
  <div id="drawer-backdrop" onclick="closeAllDrawers()" class="hidden fixed inset-0 z-50 bg-obsidian/60 backdrop-blur-xs transition-opacity"></div>

  <aside id="cart-drawer" class="fixed top-0 right-0 z-50 h-full w-full max-w-md bg-white shadow-2xl translate-x-full transition-transform duration-300 flex flex-col">
    <div class="p-5 border-b border-slate-200 flex items-center justify-between">
      <div>
        <h2 class="font-display font-bold text-xl text-obsidian">Your Alpine Bag</h2>
        <span class="font-mono text-[11px] text-slate-500">EXPRESS DISPATCH FROM CHAMONIX</span>
      </div>
      <button onclick="closeAllDrawers()" class="p-2 rounded-xl hover:bg-slate-100 font-mono text-sm">✕</button>
    </div>

    <!-- Free Shipping Progress Bar ($300 Threshold) -->
    <div class="px-5 py-3 bg-slate-900 text-white">
      <div class="flex justify-between font-mono text-[11px] mb-1.5">
        <span id="shipping-status-text" class="text-limevolt">✓ FREE EXPRESS ALPINE COURIER UNLOCKED</span>
        <span id="shipping-progress-pct">100%</span>
      </div>
      <div class="w-full h-2 rounded-full bg-slate-800 overflow-hidden">
        <div id="shipping-progress-bar" class="h-full bg-limevolt transition-all duration-300" style="width: 100%;"></div>
      </div>
    </div>

    <!-- Cart Items List -->
    <div id="cart-items-container" class="flex-1 overflow-y-auto p-5 space-y-4">
      <!-- Rendered dynamically -->
    </div>

    <!-- Promo Code & Checkout Footer -->
    <div class="p-5 border-t border-slate-200 bg-slate-50 space-y-4">
      <form onsubmit="event.preventDefault(); applyPromoCode();" class="flex gap-2">
        <input id="promo-input" type="text" placeholder="Promo code (try PEAK15)" class="flex-1 px-3.5 py-2.5 rounded-xl bg-white border border-slate-300 font-mono text-xs uppercase focus:outline-none focus:border-violetpeak" />
        <button type="submit" class="px-4 py-2.5 rounded-xl bg-obsidian text-white font-mono text-xs font-bold hover:bg-violetpeak transition">Apply</button>
      </form>

      <div class="space-y-1.5 text-sm">
        <div class="flex justify-between text-slate-600">
          <span>Subtotal</span>
          <span id="cart-subtotal" class="font-mono font-semibold">$0.00</span>
        </div>
        <div id="cart-discount-row" class="hidden flex justify-between text-violetpeak font-medium">
          <span>Promo Discount (15%)</span>
          <span id="cart-discount-val" class="font-mono">-$0.00</span>
        </div>
        <div class="flex justify-between font-display font-bold text-lg text-obsidian pt-2 border-t border-slate-200">
          <span>Total</span>
          <span id="cart-total" class="font-mono">$0.00</span>
        </div>
      </div>

      <button onclick="checkoutOrder()" class="w-full py-4 rounded-2xl bg-limevolt hover:brightness-95 text-obsidian font-display font-bold text-base shadow-md transition">
        Instant Alpine Checkout →
      </button>
    </div>
  </aside>

  <!-- ===================================================================== -->
  <!-- SLIDE-OVER WISHLIST DRAWER                                            -->
  <!-- ===================================================================== -->
  <aside id="wishlist-drawer" class="fixed top-0 right-0 z-50 h-full w-full max-w-md bg-white shadow-2xl translate-x-full transition-transform duration-300 flex flex-col">
    <div class="p-5 border-b border-slate-200 flex items-center justify-between">
      <div>
        <h2 class="font-display font-bold text-xl text-obsidian">Saved Gear</h2>
        <span class="font-mono text-[11px] text-slate-500">YOUR EXPEDITION WISHLIST</span>
      </div>
      <button onclick="closeAllDrawers()" class="p-2 rounded-xl hover:bg-slate-100 font-mono text-sm">✕</button>
    </div>
    <div id="wishlist-items-container" class="flex-1 overflow-y-auto p-5 space-y-3">
      <!-- Rendered dynamically -->
    </div>
  </aside>

  <!-- ===================================================================== -->
  <!-- QUICK-VIEW & COMPARE MATRIX & SEARCH MODALS                           -->
  <!-- ===================================================================== -->
  <div id="modal-overlay" onclick="closeModals()" class="hidden fixed inset-0 z-50 bg-obsidian/70 backdrop-blur-xs flex items-center justify-center p-4">
    <!-- Quick View Card -->
    <div id="quickview-modal" onclick="event.stopPropagation()" class="hidden bg-white rounded-3xl max-w-2xl w-full overflow-hidden shadow-2xl border border-slate-200">
      <div class="grid grid-cols-1 sm:grid-cols-2">
        <div class="bg-slate-100 aspect-square sm:aspect-auto">
          <img id="qv-img" src="data:image/gif;base64,R0lGODlhAQABAIAAAAAAAP///yH5BAEAAAAALAAAAAABAAEAAAIBRAA7" alt="Quick view" class="w-full h-full object-cover" />
        </div>
        <div class="p-6 flex flex-col justify-between space-y-4">
          <div>
            <div class="flex items-center justify-between">
              <span id="qv-spec" class="font-mono text-[11px] font-bold text-violetpeak uppercase">28K GORE-TEX®</span>
              <button onclick="closeModals()" class="p-1.5 rounded-lg hover:bg-slate-100 font-mono text-xs">✕</button>
            </div>
            <h3 id="qv-title" class="font-display font-bold text-2xl text-obsidian mt-1">Product Name</h3>
            <p id="qv-price" class="font-mono font-bold text-xl text-obsidian mt-1">$0</p>
            <p id="qv-desc" class="text-xs text-slate-600 mt-3 leading-relaxed">Description</p>
          </div>
          <div class="space-y-2 pt-3 border-t border-slate-100">
            <button id="qv-add-btn" class="w-full py-3 rounded-xl bg-limevolt text-obsidian font-display font-bold text-sm hover:brightness-95 transition">Add to Bag</button>
            <button onclick="closeModals(); navigateTo('product')" class="w-full py-2.5 rounded-xl bg-slate-100 text-obsidian font-display font-semibold text-xs hover:bg-slate-200 transition">Open Full 3D Configurator</button>
          </div>
        </div>
      </div>
    </div>

    <!-- Spec Comparison Matrix Modal -->
    <div id="compare-modal" onclick="event.stopPropagation()" class="hidden bg-white rounded-3xl max-w-4xl w-full p-6 sm:p-8 shadow-2xl border border-slate-200 max-h-[90vh] overflow-y-auto">
      <div class="flex items-center justify-between pb-4 border-b border-slate-200 mb-5">
        <div>
          <span class="font-mono text-xs font-bold text-violetpeak">SIDE-BY-SIDE TELEMETRY</span>
          <h3 class="font-display font-bold text-2xl text-obsidian">Technical Spec Comparison Matrix</h3>
        </div>
        <button onclick="closeModals()" class="p-2 rounded-xl hover:bg-slate-100 font-mono text-sm">✕</button>
      </div>
      <div id="compare-table-container" class="overflow-x-auto">
        <!-- Rendered dynamically -->
      </div>
    </div>

    <!-- Live Search Overlay Modal -->
    <div id="search-modal" onclick="event.stopPropagation()" class="hidden bg-white rounded-3xl max-w-2xl w-full p-6 shadow-2xl border border-slate-200">
      <div class="flex items-center gap-3 pb-4 border-b border-slate-200">
        <svg class="w-5 h-5 text-violetpeak" fill="none" stroke="currentColor" stroke-width="2.2" viewBox="0 0 24 24"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/></svg>
        <input id="live-search-input" type="text" oninput="runLiveSearch(this.value)" placeholder="Search jackets, GORE-TEX, Merino, goggles..." class="w-full text-base font-medium focus:outline-none" />
        <button onclick="closeModals()" class="px-2.5 py-1 rounded-lg bg-slate-100 font-mono text-xs">ESC</button>
      </div>
      <div id="search-results-list" class="mt-4 max-h-80 overflow-y-auto space-y-2.5">
        <!-- Live results -->
      </div>
    </div>
  </div>

  <!-- Toast Notification Pill -->
  <div id="toast-banner" class="fixed bottom-5 left-1/2 -translate-x-1/2 z-50 bg-obsidian text-white px-5 py-3 rounded-2xl shadow-2xl border border-limevolt/40 font-mono text-xs flex items-center gap-2.5 opacity-0 pointer-events-none transition-all duration-300">
    <span class="w-2 h-2 rounded-full bg-limevolt"></span>
    <span id="toast-message">Added to Alpine Bag</span>
  </div>

  <!-- ===================================================================== -->
  <!-- APPLICATION LOGIC & STATE ENGINE                                      -->
  <!-- ===================================================================== -->
  <script>
    // Complete Technical Alpine Product Catalog (8 Distinct Items with Reliable Photography)
    const PRODUCTS = [
      {
        id: 'summit-gtx-pro',
        name: 'Summit GTX Pro Jacket',
        category: 'jackets',
        price: 799,
        waterproof: '28K',
        breathability: '25,000g/m²',
        weight: '490g',
        thermalScore: 9,
        stockNote: 'Only 3 left in M',
        badge: 'FLAGSHIP 3L',
        specShort: '28K GORE-TEX® PRO · 490G',
        desc: '3-layer ePE GORE-TEX® Pro storm hardshell with helmet-compatible hood, RECCO® reflector, and pit-zip ventilation.',
        image: 'https://images.unsplash.com/photo-1551698618-1dfe5d97d256?auto=format&fit=crop&w=900&q=80',
        swatches: ['#CCFF00', '#7C3AED', '#0F172A']
      },
      {
        id: 'apex-3l-bibs',
        name: 'Apex 3L Storm Bib Pants',
        category: 'pants',
        price: 549,
        waterproof: '28K',
        breathability: '25,000g/m²',
        weight: '560g',
        thermalScore: 8,
        stockNote: 'In Stock · Free Express',
        badge: 'BESTSELLER',
        specShort: '28K GORE-TEX® · CORDURA® CUFFS',
        desc: 'High-bib freeride protection with articulated knees, beacon chest pocket, and 600D Cordura® crampon guards.',
        image: 'https://images.unsplash.com/photo-1565992441121-4367c2967103?auto=format&fit=crop&w=900&q=80',
        swatches: ['#0F172A', '#CCFF00', '#3B82F6']
      },
      {
        id: 'ridge-insulated-mid',
        name: 'Ridge PrimaLoft® Jacket',
        category: 'layers',
        price: 320,
        waterproof: '20K',
        breathability: '20,000g/m²',
        weight: '340g',
        thermalScore: 10,
        stockNote: 'Only 2 left in L',
        badge: 'SUB-ZERO CORE',
        specShort: 'PRIMALOFT® GOLD 100G · 340G',
        desc: 'Body-mapped active thermal midlayer engineered to retain 98% warmth even when wet during high-output ascents.',
        image: 'https://images.unsplash.com/photo-1605540436563-5bca919ae766?auto=format&fit=crop&w=900&q=80',
        swatches: ['#7C3AED', '#CCFF00', '#F97316']
      },
      {
        id: 'aeromerino-base',
        name: 'AeroMerino 260 Base Top',
        category: 'layers',
        price: 145,
        waterproof: '20K',
        breathability: '30,000g/m²',
        weight: '210g',
        thermalScore: 7,
        stockNote: 'Restocked',
        badge: '18.5 MICRON',
        specShort: 'MERINO GRID · ODOR-FREE',
        desc: 'Next-to-skin 260gsm Australian merino wool with laser-perforated spine ventilation channels.',
        image: 'https://images.unsplash.com/photo-1518609878373-06d740f60d8b?auto=format&fit=crop&w=900&q=80',
        swatches: ['#0F172A', '#64748B', '#7C3AED']
      },
      {
        id: 'carbon-optics-goggles',
        name: 'Carbon Toric Alpine Goggles',
        category: 'gear',
        price: 240,
        waterproof: '28K',
        breathability: 'Anti-Fog V3',
        weight: '135g',
        thermalScore: 6,
        stockNote: 'Includes Spare Lens',
        badge: 'ZEISS® OPTICS',
        specShort: 'MAGNETIC LENS · 100% UV',
        desc: 'Frameless carbon-weave ski goggles with high-contrast Zeiss® Sonar toric lens and magnetic storm-lens swap.',
        image: 'https://images.unsplash.com/photo-1551524559-8af4e6624178?auto=format&fit=crop&w=900&q=80',
        swatches: ['#CCFF00', '#7C3AED', '#0F172A']
      },
      {
        id: 'glacier-shell-parka',
        name: 'Glacier Expedition Parka',
        category: 'jackets',
        price: 890,
        waterproof: '28K',
        breathability: '24,000g/m²',
        weight: '680g',
        thermalScore: 10,
        stockNote: 'Limited Lab Drop',
        badge: '4,500M RATED',
        specShort: '28K 3L + 850-FILL DOWN',
        desc: 'Extended-length high-altitude belay parka combining 3L waterproof shell armor with hydrophobic 850-fill goose down.',
        image: 'https://images.unsplash.com/photo-1520209759809-a9bcb6cb3241?auto=format&fit=crop&w=900&q=80',
        swatches: ['#0F172A', '#CCFF00']
      },
      {
        id: 'altitude-pack-28l',
        name: 'Altitude Avy Pack 28L',
        category: 'gear',
        price: 275,
        waterproof: '20K',
        breathability: 'Dyneema® Grid',
        weight: '790g',
        thermalScore: 5,
        stockNote: 'In Stock',
        badge: 'DYNEEMA®',
        specShort: '28L · A-FRAME SKI CARRY',
        desc: 'Ultralight Dyneema® composite backcountry touring pack with dedicated avalanche probe/shovel sleeve.',
        image: 'https://images.unsplash.com/photo-1551698618-1dfe5d97d256?auto=format&fit=crop&w=900&q=80',
        swatches: ['#0F172A', '#CCFF00']
      },
      {
        id: 'storm-glove-system',
        name: 'Storm 3-in-1 Gauntlet Gloves',
        category: 'gear',
        price: 165,
        waterproof: '28K',
        breathability: '22,000g/m²',
        weight: '190g',
        thermalScore: 9,
        stockNote: 'Only 4 left',
        badge: 'GORE-TEX® + GOATSKIN',
        specShort: '-25°C RATED · TOUCH LINER',
        desc: 'Waterproof GORE-TEX® gauntlet shell with reinforced goatskin palm and removable merino touchscreen liner.',
        image: 'https://images.unsplash.com/photo-1565992441121-4367c2967103?auto=format&fit=crop&w=900&q=80',
        swatches: ['#0F172A', '#7C3AED']
      }
    ];

    // State Management
    let state = {
      currentPage: 'home',
      catalogCategory: 'all',
      compareIds: ['summit-gtx-pro', 'glacier-shell-parka'],
      wishlistIds: ['carbon-optics-goggles'],
      promoApplied: false,
      pdpSelectedColor: 'Volt Lime / Ultra Violet',
      pdpSelectedSize: 'M',
      recommendedSize: 'M',
      cart: [
        { id: 'summit-gtx-pro', name: 'Summit GTX Pro Jacket', variant: 'Volt/Violet · Size M', price: 799, qty: 1, image: 'https://images.unsplash.com/photo-1551698618-1dfe5d97d256?auto=format&fit=crop&w=300&q=75' },
        { id: 'carbon-optics-goggles', name: 'Carbon Toric Alpine Goggles', variant: 'Zeiss® Sonar · One Size', price: 240, qty: 1, image: 'https://images.unsplash.com/photo-1551524559-8af4e6624178?auto=format&fit=crop&w=300&q=75' }
      ]
    };

    // -----------------------------------------------------------------------
    // BUILDER VIEWPORT & MULTI-PAGE NAVIGATION
    // -----------------------------------------------------------------------
    function setViewportMode(mode) {
      const vp = document.getElementById('app-viewport');
      const btnDesk = document.getElementById('btn-desktop-view');
      const btnMob = document.getElementById('btn-mobile-view');
      if (mode === 'mobile') {
        vp.classList.add('mobile-preview');
        btnMob.className = 'px-2.5 py-1 rounded-md font-mono text-[11px] bg-violetpeak text-white font-semibold transition flex items-center gap-1';
        btnDesk.className = 'px-2.5 py-1 rounded-md font-mono text-[11px] text-slate-400 hover:text-white transition flex items-center gap-1';
      } else {
        vp.classList.remove('mobile-preview');
        btnDesk.className = 'px-2.5 py-1 rounded-md font-mono text-[11px] bg-violetpeak text-white font-semibold transition flex items-center gap-1';
        btnMob.className = 'px-2.5 py-1 rounded-md font-mono text-[11px] text-slate-400 hover:text-white transition flex items-center gap-1';
      }
    }

    function navigateTo(pageId) {
      state.currentPage = pageId;
      document.querySelectorAll('.page-section').forEach(el => el.classList.add('hidden'));
      const target = document.getElementById('page-' + pageId);
      if (target) target.classList.remove('hidden');

      // Update Builder Toolbar Pills
      document.querySelectorAll('.builder-page-btn').forEach(btn => {
        if (btn.dataset.navPill === pageId) {
          btn.className = 'builder-page-btn px-2.5 py-1 rounded-md font-mono text-[11px] bg-limevolt text-obsidian font-semibold transition';
        } else {
          btn.className = 'builder-page-btn px-2.5 py-1 rounded-md font-mono text-[11px] text-slate-300 hover:bg-slate-800 transition';
        }
      });

      // Update Main Storefront Header Links
      document.querySelectorAll('.main-nav-link').forEach(link => {
        if (link.dataset.mainNav === pageId) {
          link.classList.add('text-obsidian', 'font-semibold', 'border-violetpeak');
          link.classList.remove('border-transparent');
        } else {
          link.classList.remove('text-obsidian', 'font-semibold', 'border-violetpeak');
          link.classList.add('border-transparent');
        }
      });

      window.scrollTo({ top: 0, behavior: 'smooth' });
    }

    function toggleMobileMenu() {
      document.getElementById('mobile-nav-panel').classList.toggle('hidden');
    }

    // -----------------------------------------------------------------------
    // 3D LAYERED MEMBRANE CUTAWAY EXPLORER
    // -----------------------------------------------------------------------
    const LAYER_DETAILS = {
      shell: {
        badge: 'LAYER 01 ACTIVE // OUTER ARMOR',
        title: '80D PFC-Free DWR Ripstop Outer Shell',
        desc: 'Beads sleet and wet snow immediately while resisting rock & ski-edge abrasion.',
        wp: '28,000mm',
        br: '25,000g/m²'
      },
      goretex: {
        badge: 'LAYER 02 ACTIVE // STORM BARRIER',
        title: 'GORE-TEX® Pro 3-Layer ePE Membrane',
        desc: 'Billions of microscopic pores block liquid water while venting high-output sweat vapor.',
        wp: '28,000mm',
        br: 'RET < 4.5'
      },
      primaloft: {
        badge: 'LAYER 03 ACTIVE // THERMAL CORE',
        title: 'PrimaLoft® Gold Active 100g Insulation',
        desc: 'Body-mapped synthetic microfibers trap radiant heat in sub-zero ridge winds.',
        wp: 'Hydrophobic',
        br: '+14°C Core'
      },
      merino: {
        badge: 'LAYER 04 ACTIVE // NEXT-TO-SKIN',
        title: '18.5-Micron Merino Grid Backer Lining',
        desc: 'Accelerated capillary moisture wicking with natural antimicrobial odor resistance.',
        wp: 'Wicking Grid',
        br: '30,000g/m²'
      }
    };

    function setExplodedMode(isExploded) {
      const btnOn = document.getElementById('btn-explode-on');
      const btnOff = document.getElementById('btn-explode-off');
      const shell = document.getElementById('svg-layer-shell');
      const gore = document.getElementById('svg-layer-goretex');
      const prima = document.getElementById('svg-layer-primaloft');
      const merino = document.getElementById('svg-layer-merino');

      if (isExploded) {
        btnOn.className = 'px-3 py-1.5 rounded-lg bg-obsidian text-limevolt font-mono text-xs font-bold transition';
        btnOff.className = 'px-3 py-1.5 rounded-lg text-slate-600 font-mono text-xs font-semibold hover:text-obsidian transition';
        shell.setAttribute('transform', 'translate(0, -22)');
        gore.setAttribute('transform', 'translate(0, -6)');
        prima.setAttribute('transform', 'translate(0, 14)');
        merino.setAttribute('transform', 'translate(0, 34)');
      } else {
        btnOff.className = 'px-3 py-1.5 rounded-lg bg-obsidian text-limevolt font-mono text-xs font-bold transition';
        btnOn.className = 'px-3 py-1.5 rounded-lg text-slate-600 font-mono text-xs font-semibold hover:text-obsidian transition';
        shell.setAttribute('transform', 'translate(0, 0)');
        gore.setAttribute('transform', 'translate(0, -18)');
        prima.setAttribute('transform', 'translate(0, -35)');
        merino.setAttribute('transform', 'translate(0, -52)');
      }
    }

    function selectMembraneLayer(layerKey) {
      const info = LAYER_DETAILS[layerKey];
      if (!info) return;
      document.getElementById('layer-badge').textContent = info.badge;
      document.getElementById('layer-title').textContent = info.title;
      document.getElementById('layer-desc').textContent = info.desc;
      document.getElementById('layer-wp').textContent = info.wp;
      document.getElementById('layer-br').textContent = info.br;

      document.querySelectorAll('.layer-btn').forEach(btn => {
        if (btn.dataset.layerBtn === layerKey) {
          btn.className = 'layer-btn w-full text-left p-2.5 rounded-xl border-2 border-obsidian bg-limevolt/25 transition';
        } else {
          btn.className = 'layer-btn w-full text-left p-2.5 rounded-xl border border-slate-200 bg-white hover:border-violetpeak transition';
        }
      });
    }

    // -----------------------------------------------------------------------
    // WEATHER + ALTITUDE SIMULATOR
    // -----------------------------------------------------------------------
    let currentSimulatedKitIds = ['summit-gtx-pro', 'apex-3l-bibs', 'aeromerino-base'];

    function applyWeatherPreset(preset) {
      const tempEl = document.getElementById('sim-temp');
      const altEl = document.getElementById('sim-alt');
      const windEl = document.getElementById('sim-wind');

      document.querySelectorAll('.weather-preset-btn').forEach(b => {
        b.className = b.dataset.weatherPreset === preset
          ? 'weather-preset-btn px-3.5 py-2 rounded-xl bg-limevolt text-obsidian font-mono text-xs font-bold transition flex items-center gap-1.5'
          : 'weather-preset-btn px-3.5 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 font-mono text-xs font-semibold transition flex items-center gap-1.5';
      });

      if (preset === 'sun') {
        tempEl.value = 2;
        altEl.value = 2100;
        windEl.value = 10;
      } else if (preset === 'snow') {
        tempEl.value = -12;
        altEl.value = 2850;
        windEl.value = 32;
      } else if (preset === 'wind') {
        tempEl.value = -22;
        altEl.value = 4100;
        windEl.value = 72;
      }
      updateWeatherSimulator();
    }

    function updateWeatherSimulator() {
      const temp = parseInt(document.getElementById('sim-temp').value, 10);
      const alt = parseInt(document.getElementById('sim-alt').value, 10);
      const wind = parseInt(document.getElementById('sim-wind').value, 10);

      const tempF = Math.round((temp * 9) / 5 + 32);
      const feelsLike = Math.round(temp - (wind * 0.22) - ((alt - 1500) / 1000) * 1.5);

      document.getElementById('sim-temp-val').textContent = \`\${temp}°C / \${tempF}°F\`;
      document.getElementById('sim-alt-val').textContent = \`\${alt.toLocaleString()} m\`;
      document.getElementById('sim-wind-val').textContent = \`\${wind} km/h\`;
      document.getElementById('sim-feels-like').textContent = \`\${feelsLike}°C\`;

      let kitTitle = 'Sub-Zero Storm 3-Piece System';
      if (feelsLike <= -18) {
        kitTitle = 'Extreme 4,000m Blizzard Expedition Kit';
        currentSimulatedKitIds = ['glacier-shell-parka', 'apex-3l-bibs', 'ridge-insulated-mid'];
        document.getElementById('sim-layer-count').textContent = '4-Layer';
        document.getElementById('sim-comfort-score').textContent = '9.8 / 10';
      } else if (feelsLike <= -4) {
        kitTitle = 'Sub-Zero Storm 3-Piece System';
        currentSimulatedKitIds = ['summit-gtx-pro', 'apex-3l-bibs', 'aeromerino-base'];
        document.getElementById('sim-layer-count').textContent = '3-Layer';
        document.getElementById('sim-comfort-score').textContent = '9.5 / 10';
      } else {
        kitTitle = 'Spring Touring Breathable 2-Layer Kit';
        currentSimulatedKitIds = ['summit-gtx-pro', 'aeromerino-base', 'carbon-optics-goggles'];
        document.getElementById('sim-layer-count').textContent = '2-Layer';
        document.getElementById('sim-comfort-score').textContent = '9.7 / 10';
      }

      document.getElementById('sim-kit-title').textContent = kitTitle;

      const container = document.getElementById('sim-kit-items');
      let origSum = 0;
      container.innerHTML = currentSimulatedKitIds.map(id => {
        const p = PRODUCTS.find(item => item.id === id);
        origSum += p.price;
        return \`
          <div class="flex items-center justify-between p-3 rounded-xl bg-obsidian border border-slate-800">
            <div class="flex items-center gap-3">
              <img src="\${p.image}" alt="\${p.name}" class="w-11 h-11 rounded-lg object-cover" />
              <div>
                <p class="font-display font-bold text-sm text-white">\${p.name}</p>
                <span class="font-mono text-[10px] text-slate-400">\${p.specShort}</span>
              </div>
            </div>
            <span class="font-mono text-xs font-bold text-slate-200">$\${p.price}</span>
          </div>
        \`;
      }).join('');

      const discounted = Math.round(origSum * 0.85);
      document.getElementById('sim-kit-total').textContent = \`$\${discounted.toLocaleString()}\`;
      document.getElementById('sim-kit-orig').textContent = \`$\${origSum.toLocaleString()}\`;
    }

    function addSimulatedKitToCart() {
      currentSimulatedKitIds.forEach(id => {
        const p = PRODUCTS.find(item => item.id === id);
        if (p) addItemToCart(p, 'Simulated Kit · Size M', Math.round(p.price * 0.85));
      });
      toggleDrawer('cart');
      showToast('Recommended Alpine Kit added with 15% bundle savings!');
    }

    // -----------------------------------------------------------------------
    // PRODUCT CARDS RENDERER (HOME BESTSELLERS & FULL CATALOG)
    // -----------------------------------------------------------------------
    function buildProductCardHTML(product, showCompareCheckbox = false) {
      const isWished = state.wishlistIds.includes(product.id);
      const isCompared = state.compareIds.includes(product.id);

      return \`
        <div class="bg-white rounded-3xl border border-slate-200/90 overflow-hidden shadow-xs hover:shadow-xl transition duration-300 flex flex-col justify-between group">
          <div>
            <div class="relative aspect-[4/3] bg-slate-100 overflow-hidden">
              <img src="\${product.image}" alt="\${product.name}" class="w-full h-full object-cover group-hover:scale-105 transition duration-500" />
              <div class="absolute top-3 left-3 flex flex-wrap gap-1.5">
                <span class="px-2.5 py-1 rounded-lg bg-obsidian/90 text-limevolt font-mono text-[10px] font-bold">\${product.badge}</span>
              </div>
              <button onclick="toggleWishlistItem('\${product.id}')" aria-label="Wishlist" class="absolute top-3 right-3 w-8 h-8 rounded-full bg-white/90 backdrop-blur flex items-center justify-center shadow-xs hover:scale-110 transition \${isWished ? 'text-violetpeak' : 'text-slate-700'}">
                <svg class="w-4 h-4" fill="\${isWished ? 'currentColor' : 'none'}" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/></svg>
              </button>
              <button onclick="openQuickView('\${product.id}')" class="absolute bottom-3 right-3 px-3 py-1.5 rounded-xl bg-white/95 hover:bg-limevolt text-obsidian font-mono text-[11px] font-bold shadow opacity-0 group-hover:opacity-100 transition">
                Quick View
              </button>
            </div>

            <div class="p-5 space-y-2.5">
              <div class="flex items-center justify-between">
                <span class="font-mono text-[10px] font-semibold text-violetpeak uppercase">\${product.specShort}</span>
                <span class="font-mono text-[10px] text-emerald-700 font-semibold">\${product.stockNote}</span>
              </div>

              <h3 onclick="navigateTo('product')" class="font-display font-bold text-lg text-obsidian hover:text-violetpeak cursor-pointer transition leading-snug">\${product.name}</h3>

              <!-- Color Swatches -->
              <div class="flex items-center justify-between pt-1">
                <div class="flex items-center gap-1.5">
                  \${product.swatches.map(hex => \`<span style="background:\${hex}" class="w-4 h-4 rounded-full border border-slate-300"></span>\`).join('')}
                </div>
                \${showCompareCheckbox ? \`
                  <label class="inline-flex items-center gap-1.5 font-mono text-[11px] text-slate-600 cursor-pointer">
                    <input type="checkbox" \${isCompared ? 'checked' : ''} onchange="toggleCompareItem('\${product.id}')" class="accent-violetpeak" />
                    <span>Compare</span>
                  </label>
                \` : ''}
              </div>
            </div>
          </div>

          <div class="px-5 pb-5 pt-3 border-t border-slate-100 flex items-center justify-between">
            <span class="font-display font-bold text-xl text-obsidian">$\${product.price}</span>
            <button onclick="quickAddProduct('\${product.id}')" class="px-4 py-2 rounded-xl bg-obsidian hover:bg-violetpeak text-white font-display font-bold text-xs transition">
              + Add to Bag
            </button>
          </div>
        </div>
      \`;
    }

    function renderHomeBestsellers() {
      const grid = document.getElementById('home-bestsellers-grid');
      if (!grid) return;
      grid.innerHTML = PRODUCTS.slice(0, 4).map(p => buildProductCardHTML(p, false)).join('');
    }

    function setCatalogCategory(cat) {
      state.catalogCategory = cat;
      document.querySelectorAll('.cat-filter-btn').forEach(btn => {
        btn.className = btn.dataset.catBtn === cat
          ? 'cat-filter-btn px-4 py-2 rounded-xl bg-obsidian text-limevolt font-display font-bold text-xs sm:text-sm transition'
          : 'cat-filter-btn px-4 py-2 rounded-xl bg-white border border-slate-200 text-slate-700 hover:border-obsidian font-display font-semibold text-xs sm:text-sm transition';
      });
      renderCatalog();
    }

    function renderCatalog() {
      const grid = document.getElementById('catalog-grid');
      if (!grid) return;
      const wpFilter = document.getElementById('filter-waterproof').value;
      const maxPrice = parseInt(document.getElementById('filter-max-price').value, 10);
      const sortBy = document.getElementById('catalog-sort').value;

      let filtered = PRODUCTS.filter(p => {
        const matchCat = state.catalogCategory === 'all' || p.category === state.catalogCategory;
        const matchWp = wpFilter === 'all' || p.waterproof === wpFilter;
        const matchPrice = p.price <= maxPrice;
        return matchCat && matchWp && matchPrice;
      });

      if (sortBy === 'price-asc') filtered.sort((a, b) => a.price - b.price);
      if (sortBy === 'price-desc') filtered.sort((a, b) => b.price - a.price);
      if (sortBy === 'thermal-desc') filtered.sort((a, b) => b.thermalScore - a.thermalScore);

      grid.innerHTML = filtered.length
        ? filtered.map(p => buildProductCardHTML(p, true)).join('')
        : \`<div class="col-span-full text-center py-12 bg-white rounded-3xl border border-slate-200"><p class="font-display font-bold text-lg">No alpine gear matches those exact filters.</p></div>\`;
    }

    // -----------------------------------------------------------------------
    // LOOKBOOK HOTSPOT INTERACTION
    // -----------------------------------------------------------------------
    const LOOKBOOK_PINS = [
      { id: 'summit-gtx-pro', num: '01', spec: 'GORE-TEX® PRO 3L · 490G', title: 'Summit GTX Pro Jacket', desc: 'Storm-sealed alpine shell engineered for high-exposure ridge traverses and sub-zero powder descents.', price: 799, img: 'https://images.unsplash.com/photo-1551698618-1dfe5d97d256?auto=format&fit=crop&w=800&q=80' },
      { id: 'carbon-optics-goggles', num: '02', spec: 'ZEISS® SONAR TORIC LENS', title: 'Carbon Toric Alpine Goggles', desc: 'Frameless carbon-weave ski goggles with high-contrast storm lens and zero-fog ventilation.', price: 240, img: 'https://images.unsplash.com/photo-1551524559-8af4e6624178?auto=format&fit=crop&w=800&q=80' },
      { id: 'altitude-pack-28l', num: '03', spec: 'DYNEEMA® COMPOSITE · 790G', title: 'Altitude Avy Pack 28L', desc: 'Ultralight backcountry touring pack with dedicated avalanche rescue tool sleeve and diagonal ski carry.', price: 275, img: 'https://images.unsplash.com/photo-1605540436563-5bca919ae766?auto=format&fit=crop&w=800&q=80' }
    ];

    function selectLookbookPin(idx) {
      const pin = LOOKBOOK_PINS[idx];
      if (!pin) return;
      document.getElementById('lb-pin-num').textContent = pin.num;
      document.getElementById('lb-prod-img').src = pin.img;
      document.getElementById('lb-prod-spec').textContent = pin.spec;
      document.getElementById('lb-prod-title').textContent = pin.title;
      document.getElementById('lb-prod-desc').textContent = pin.desc;
      document.getElementById('lb-prod-price').textContent = '$' + pin.price;
      document.getElementById('lb-add-btn').onclick = () => quickAddProduct(pin.id);

      document.querySelectorAll('.lookbook-pin').forEach((el, i) => {
        el.className = i === idx
          ? 'lookbook-pin absolute -translate-x-1/2 -translate-y-1/2 w-9 h-9 rounded-full bg-limevolt text-obsidian font-mono font-bold text-xs shadow-lg ring-4 ring-limevolt/40 scale-110 transition flex items-center justify-center'
          : 'lookbook-pin absolute -translate-x-1/2 -translate-y-1/2 w-9 h-9 rounded-full bg-white text-obsidian font-mono font-bold text-xs shadow-lg ring-4 ring-white/40 hover:scale-110 transition flex items-center justify-center';
      });
    }

    // -----------------------------------------------------------------------
    // PDP CONFIGURATOR, FIT FINDER & BUNDLE BUILDER
    // -----------------------------------------------------------------------
    function setPdpImage(url, btnEl) {
      document.getElementById('pdp-main-image').src = url;
      document.querySelectorAll('.pdp-thumb').forEach(b => b.classList.replace('border-violetpeak', 'border-transparent'));
      if (btnEl) btnEl.classList.replace('border-transparent', 'border-violetpeak');
    }

    function selectPdpColor(colorName, sku, imgUrl, btnEl) {
      state.pdpSelectedColor = colorName;
      document.getElementById('pdp-color-name').textContent = colorName.toUpperCase();
      document.getElementById('pdp-sku-badge').textContent = 'SKU: ' + sku;
      document.getElementById('pdp-main-image').src = imgUrl;

      document.querySelectorAll('.pdp-color-btn').forEach(b => {
        b.className = 'pdp-color-btn p-2 rounded-xl border border-slate-200 hover:border-obsidian flex items-center gap-2 transition';
      });
      if (btnEl) {
        btnEl.className = 'pdp-color-btn p-2 rounded-xl border-2 border-obsidian bg-slate-50 flex items-center gap-2 transition';
      }
    }

    function selectPdpSize(size, stockCount, btnEl) {
      state.pdpSelectedSize = size;
      document.querySelectorAll('.pdp-size-btn').forEach(b => {
        b.className = 'pdp-size-btn py-2.5 rounded-xl border border-slate-200 font-mono text-xs font-bold hover:border-obsidian transition';
      });
      if (btnEl) {
        btnEl.className = 'pdp-size-btn py-2.5 rounded-xl bg-obsidian text-limevolt border border-obsidian font-mono text-xs font-bold transition';
      }
      document.getElementById('pdp-stock-alert').innerHTML = \`
        <span class="w-2 h-2 rounded-full bg-emerald-500 animate-ping"></span>
        <span>ONLY \${stockCount} LEFT IN SIZE \${size} — READY FOR DISPATCH</span>
      \`;
    }

    function toggleFitFinder() {
      document.getElementById('fit-finder-drawer').classList.toggle('hidden');
    }

    function calculateRecommendedSize() {
      const h = parseInt(document.getElementById('fit-height').value, 10);
      const w = parseInt(document.getElementById('fit-weight').value, 10);
      document.getElementById('fit-h-val').textContent = h;
      document.getElementById('fit-w-val').textContent = w;

      let rec = 'M';
      if (h < 168 && w < 62) rec = 'S';
      else if (h < 182 && w < 80) rec = 'M';
      else if (h < 190 && w < 94) rec = 'L';
      else rec = 'XL';

      state.recommendedSize = rec;
      document.getElementById('fit-result-size').textContent = rec;
    }

    function applyRecommendedFitSize() {
      const btns = Array.from(document.querySelectorAll('.pdp-size-btn'));
      const target = btns.find(b => b.textContent.trim() === state.recommendedSize);
      selectPdpSize(state.recommendedSize, 4, target);
      toggleFitFinder();
      showToast(\`Size \${state.recommendedSize} selected based on your alpine fit profile\`);
    }

    function updatePdpBundlePrice() {
      let orig = 799;
      if (document.getElementById('bundle-chk-bibs').checked) orig += 549;
      if (document.getElementById('bundle-chk-merino').checked) orig += 145;
      const finalPrice = Math.round(orig * 0.85);
      document.getElementById('pdp-bundle-orig').textContent = '$' + orig.toLocaleString();
      document.getElementById('pdp-bundle-final').textContent = '$' + finalPrice.toLocaleString();
    }

    function addConfiguredPdpToCart() {
      const p = PRODUCTS[0];
      addItemToCart(p, \`\${state.pdpSelectedColor} · Size \${state.pdpSelectedSize}\`, p.price);
      toggleDrawer('cart');
    }

    function addPdpBundleToCart() {
      const jacket = PRODUCTS[0];
      addItemToCart(jacket, \`\${state.pdpSelectedColor} · Size \${state.pdpSelectedSize} (Bundle)\`, Math.round(jacket.price * 0.85));
      if (document.getElementById('bundle-chk-bibs').checked) {
        const bibs = PRODUCTS[1];
        addItemToCart(bibs, \`Size \${state.pdpSelectedSize} (Bundle)\`, Math.round(bibs.price * 0.85));
      }
      if (document.getElementById('bundle-chk-merino').checked) {
        const merino = PRODUCTS[3];
        addItemToCart(merino, \`Size \${state.pdpSelectedSize} (Bundle)\`, Math.round(merino.price * 0.85));
      }
      toggleDrawer('cart');
      showToast('Alpine 3-Piece Bundle added with 15% savings!');
    }

    // -----------------------------------------------------------------------
    // TECH LAB TESTER
    // -----------------------------------------------------------------------
    function updateTechLabTest() {
      const val = parseInt(document.getElementById('lab-pressure-slider').value, 10);
      document.getElementById('lab-pressure-val').textContent = \`\${val.toLocaleString()} mm / H₂O\`;
      const apEl = document.getElementById('lab-ap-status');
      const stdEl = document.getElementById('lab-std-status');

      if (val <= 28000) {
        apEl.textContent = '100% DRY SEALED';
        apEl.className = 'font-display font-bold text-lg text-limevolt mt-1 block';
      } else {
        apEl.textContent = 'EXTREME OVERPRESSURE';
        apEl.className = 'font-display font-bold text-lg text-amber-400 mt-1 block';
      }

      if (val <= 10000) {
        stdEl.textContent = 'HOLDING (BORDERLINE)';
        stdEl.className = 'font-display font-bold text-lg text-slate-200 mt-1 block';
      } else {
        stdEl.textContent = 'MEMBRANE BREACH';
        stdEl.className = 'font-display font-bold text-lg text-rose-400 mt-1 block';
      }
    }

    // -----------------------------------------------------------------------
    // CART, WISHLIST, COMPARE MATRIX & LIVE SEARCH
    // -----------------------------------------------------------------------
    function quickAddProduct(productId) {
      const p = PRODUCTS.find(item => item.id === productId);
      if (!p) return;
      addItemToCart(p, 'Size M · Standard Fit', p.price);
      showToast(\`\${p.name} added to bag\`);
    }

    function addItemToCart(product, variantLabel, unitPrice) {
      const existing = state.cart.find(c => c.id === product.id && c.variant === variantLabel);
      if (existing) {
        existing.qty += 1;
      } else {
        state.cart.push({
          id: product.id,
          name: product.name,
          variant: variantLabel,
          price: unitPrice,
          qty: 1,
          image: product.image
        });
      }
      renderCart();
    }

    function updateCartQty(idx, delta) {
      state.cart[idx].qty += delta;
      if (state.cart[idx].qty <= 0) {
        state.cart.splice(idx, 1);
      }
      renderCart();
    }

    function applyPromoCode() {
      const code = document.getElementById('promo-input').value.trim().toUpperCase();
      if (code === 'PEAK15') {
        state.promoApplied = true;
        renderCart();
        showToast('Promo code PEAK15 applied (15% off)!');
      } else {
        showToast('Try code PEAK15 for 15% off');
      }
    }

    function renderCart() {
      const container = document.getElementById('cart-items-container');
      const totalCount = state.cart.reduce((sum, item) => sum + item.qty, 0);
      const subtotal = state.cart.reduce((sum, item) => sum + item.price * item.qty, 0);

      document.getElementById('cart-count-pill').textContent = totalCount;

      // Free Shipping Bar ($300 threshold)
      const pct = Math.min(100, Math.round((subtotal / 300) * 100));
      document.getElementById('shipping-progress-bar').style.width = pct + '%';
      document.getElementById('shipping-progress-pct').textContent = pct + '%';
      document.getElementById('shipping-status-text').textContent = subtotal >= 300
        ? '✓ FREE EXPRESS ALPINE COURIER UNLOCKED'
        : \`ADD $\${300 - subtotal} MORE FOR FREE EXPRESS COURIER\`;

      if (!state.cart.length) {
        container.innerHTML = \`<div class="text-center py-12 text-slate-500 font-mono text-xs">YOUR ALPINE BAG IS EMPTY</div>\`;
      } else {
        container.innerHTML = state.cart.map((item, idx) => \`
          <div class="flex gap-3.5 p-3 rounded-2xl bg-slate-50 border border-slate-200/80">
            <img src="\${item.image}" alt="\${item.name}" class="w-16 h-16 rounded-xl object-cover shrink-0" />
            <div class="flex-1 min-w-0">
              <h4 class="font-display font-bold text-sm text-obsidian truncate">\${item.name}</h4>
              <p class="font-mono text-[11px] text-slate-500">\${item.variant}</p>
              <div class="flex items-center justify-between mt-2">
                <div class="inline-flex items-center rounded-lg bg-white border border-slate-200 font-mono text-xs">
                  <button onclick="updateCartQty(\${idx}, -1)" class="px-2.5 py-1 hover:bg-slate-100">-</button>
                  <span class="px-2 font-bold">\${item.qty}</span>
                  <button onclick="updateCartQty(\${idx}, 1)" class="px-2.5 py-1 hover:bg-slate-100">+</button>
                </div>
                <span class="font-mono font-bold text-sm text-obsidian">$\${(item.price * item.qty).toLocaleString()}</span>
              </div>
            </div>
          </div>
        \`).join('');
      }

      const discount = state.promoApplied ? Math.round(subtotal * 0.15) : 0;
      const finalTotal = subtotal - discount;

      document.getElementById('cart-subtotal').textContent = \`$\${subtotal.toLocaleString()}.00\`;
      if (state.promoApplied && subtotal > 0) {
        document.getElementById('cart-discount-row').classList.remove('hidden');
        document.getElementById('cart-discount-val').textContent = \`-$\${discount.toLocaleString()}.00\`;
      } else {
        document.getElementById('cart-discount-row').classList.add('hidden');
      }
      document.getElementById('cart-total').textContent = \`$\${finalTotal.toLocaleString()}.00\`;
    }

    function checkoutOrder() {
      if (!state.cart.length) return;
      state.cart = [];
      state.promoApplied = false;
      renderCart();
      closeAllDrawers();
      showToast('Order Confirmed! Dispatch telemetry sent to your email.');
    }

    // Wishlist
    function toggleWishlistItem(productId) {
      const idx = state.wishlistIds.indexOf(productId);
      if (idx > -1) {
        state.wishlistIds.splice(idx, 1);
        showToast('Removed from Saved Gear');
      } else {
        state.wishlistIds.push(productId);
        showToast('Saved to Expedition Wishlist');
      }
      updateWishlistUI();
      renderHomeBestsellers();
      renderCatalog();
    }

    function updateWishlistUI() {
      const badge = document.getElementById('wishlist-badge');
      badge.textContent = state.wishlistIds.length;
      badge.classList.toggle('hidden', state.wishlistIds.length === 0);

      const container = document.getElementById('wishlist-items-container');
      if (!state.wishlistIds.length) {
        container.innerHTML = \`<div class="text-center py-12 font-mono text-xs text-slate-400">NO SAVED ITEMS YET</div>\`;
        return;
      }
      container.innerHTML = state.wishlistIds.map(id => {
        const p = PRODUCTS.find(item => item.id === id);
        return \`
          <div class="flex items-center justify-between gap-3 p-3 rounded-2xl border border-slate-200">
            <div class="flex items-center gap-3">
              <img src="\${p.image}" alt="\${p.name}" class="w-14 h-14 rounded-xl object-cover" />
              <div>
                <h4 class="font-display font-bold text-sm">\${p.name}</h4>
                <span class="font-mono text-xs text-slate-600">$\${p.price}</span>
              </div>
            </div>
            <button onclick="quickAddProduct('\${p.id}'); closeAllDrawers(); toggleDrawer('cart');" class="px-3 py-2 rounded-xl bg-limevolt text-obsidian font-display font-bold text-xs">Move to Bag</button>
          </div>
        \`;
      }).join('');
    }

    // Compare Matrix
    function toggleCompareItem(productId) {
      const idx = state.compareIds.indexOf(productId);
      if (idx > -1) {
        state.compareIds.splice(idx, 1);
      } else {
        if (state.compareIds.length >= 3) {
          state.compareIds.shift();
        }
        state.compareIds.push(productId);
      }
      document.getElementById('compare-count-badge').textContent = state.compareIds.length;
    }

    function openCompareModal() {
      const items = state.compareIds.map(id => PRODUCTS.find(p => p.id === id)).filter(Boolean);
      const container = document.getElementById('compare-table-container');
      if (!items.length) {
        container.innerHTML = \`<p class="text-sm text-slate-500">Select up to 3 garments in the catalog to compare technical specs.</p>\`;
      } else {
        container.innerHTML = \`
          <table class="w-full text-left border-collapse text-sm">
            <thead>
              <tr class="border-b border-slate-200">
                <th class="py-3 font-mono text-xs text-slate-400">SPECIFICATION</th>
                \${items.map(p => \`<th class="py-3 px-3 font-display font-bold text-obsidian">\${p.name}</th>\`).join('')}
              </tr>
            </thead>
            <tbody class="divide-y divide-slate-100 font-mono text-xs">
              <tr><td class="py-3 text-slate-500">PRICE</td>\${items.map(p => \`<td class="py-3 px-3 font-bold text-base">$\${p.price}</td>\`).join('')}</tr>
              <tr><td class="py-3 text-slate-500">WATERPROOFING</td>\${items.map(p => \`<td class="py-3 px-3 text-violetpeak font-bold">\${p.waterproof}</td>\`).join('')}</tr>
              <tr><td class="py-3 text-slate-500">BREATHABILITY</td>\${items.map(p => \`<td class="py-3 px-3">\${p.breathability}</td>\`).join('')}</tr>
              <tr><td class="py-3 text-slate-500">GARMENT WEIGHT</td>\${items.map(p => \`<td class="py-3 px-3">\${p.weight}</td>\`).join('')}</tr>
              <tr><td class="py-3 text-slate-500">THERMAL SCORE</td>\${items.map(p => \`<td class="py-3 px-3 font-bold">\${p.thermalScore} / 10</td>\`).join('')}</tr>
              <tr><td class="py-3"></td>\${items.map(p => \`<td class="py-3 px-3"><button onclick="quickAddProduct('\${p.id}'); closeModals();" class="px-3.5 py-2 rounded-xl bg-limevolt text-obsidian font-display font-bold text-xs">Add to Bag</button></td>\`).join('')}</tr>
            </tbody>
          </table>
        \`;
      }
      openModal('compare-modal');
    }

    // Quick View & Search Modals
    function openQuickView(productId) {
      const p = PRODUCTS.find(item => item.id === productId);
      if (!p) return;
      document.getElementById('qv-img').src = p.image;
      document.getElementById('qv-spec').textContent = p.specShort;
      document.getElementById('qv-title').textContent = p.name;
      document.getElementById('qv-price').textContent = '$' + p.price;
      document.getElementById('qv-desc').textContent = p.desc;
      document.getElementById('qv-add-btn').onclick = () => {
        quickAddProduct(p.id);
        closeModals();
      };
      openModal('quickview-modal');
    }

    function openSearchModal() {
      openModal('search-modal');
      const input = document.getElementById('live-search-input');
      input.value = '';
      runLiveSearch('');
      setTimeout(() => input.focus(), 50);
    }

    function runLiveSearch(query) {
      const q = query.trim().toLowerCase();
      const matches = PRODUCTS.filter(p =>
        p.name.toLowerCase().includes(q) ||
        p.specShort.toLowerCase().includes(q) ||
        p.desc.toLowerCase().includes(q)
      );
      document.getElementById('search-results-list').innerHTML = matches.map(p => \`
        <div onclick="closeModals(); openQuickView('\${p.id}')" class="flex items-center justify-between p-2.5 rounded-2xl hover:bg-slate-100 cursor-pointer transition">
          <div class="flex items-center gap-3">
            <img src="\${p.image}" alt="\${p.name}" class="w-12 h-12 rounded-xl object-cover" />
            <div>
              <p class="font-display font-bold text-sm text-obsidian">\${p.name}</p>
              <span class="font-mono text-[10px] text-violetpeak">\${p.specShort}</span>
            </div>
          </div>
          <span class="font-mono font-bold text-sm">$\${p.price}</span>
        </div>
      \`).join('');
    }

    // Drawer & Modal Helpers
    function toggleDrawer(type) {
      closeAllDrawers();
      document.getElementById('drawer-backdrop').classList.remove('hidden');
      const drawer = document.getElementById(type + '-drawer');
      if (drawer) drawer.classList.remove('translate-x-full');
    }

    function closeAllDrawers() {
      document.getElementById('drawer-backdrop').classList.add('hidden');
      document.getElementById('cart-drawer').classList.add('translate-x-full');
      document.getElementById('wishlist-drawer').classList.add('translate-x-full');
    }

    function openModal(modalId) {
      closeModals();
      document.getElementById('modal-overlay').classList.remove('hidden');
      document.getElementById(modalId).classList.remove('hidden');
    }

    function closeModals() {
      document.getElementById('modal-overlay').classList.add('hidden');
      document.getElementById('quickview-modal').classList.add('hidden');
      document.getElementById('compare-modal').classList.add('hidden');
      document.getElementById('search-modal').classList.add('hidden');
    }

    let toastTimer = null;
    function showToast(msg) {
      const toast = document.getElementById('toast-banner');
      document.getElementById('toast-message').textContent = msg;
      toast.classList.remove('opacity-0');
      clearTimeout(toastTimer);
      toastTimer = setTimeout(() => toast.classList.add('opacity-0'), 2800);
    }

    // Initialize Storefront on Load
    window.addEventListener('DOMContentLoaded', () => {
      updateWeatherSimulator();
      renderHomeBestsellers();
      renderCatalog();
      renderCart();
      updateWishlistUI();
      updatePdpBundlePrice();
    });
  <\/script>
</body>
</html>`,x="aether-peak",F={id:x,category:"ecommerce",name:{en:"AETHER PEAK",ru:"AETHER PEAK"},description:{en:"Technical alpine & ski outerwear: storefront, catalogue, product page, tech lab and checkout — a complete single-file shop.",ru:"Техническая альпийская и лыжная экипировка: витрина, каталог, карточка товара, тех-лаборатория и оформление заказа — магазин в одном файле."},exports:["html","php"],build:I};function D(){if(d.hero.variants.includes(a))return;const e=m.hero,n=A(h,f,C);m.hero=(o,t)=>o.variant===a?n():e(o,t),d.hero.variants.push(a),b.hero=new Set([...b.hero??[],a])}function I(e={}){if(!d.hero.variants.includes(a))throw new Error("AETHER PEAK runtime is not registered yet");const n=g(()=>({id:x,name:"AETHER PEAK",preset:"midnight",noHeader:!0,org:{type:"Organization",name:"AETHER PEAK",address:"Jakarta, Indonesia"},nav:[],pages:[{slug:"",title:["AETHER PEAK — Technical Alpine & Ski Outerwear","AETHER PEAK — Техническая альпийская и лыжная экипировка"],description:["AETHER PEAK — alpine technical apparel shop: 3L shells, down insulation, skis and expedition kits with cart and checkout.","AETHER PEAK — магазин технической альпийской одежды: 3L-куртки, пуховое утепление, лыжи и экспедиционные наборы с корзиной и оформлением заказа."],sections:[["hero",{variant:a}]]}],themePatch:{colors:{background:"#0F172A",surface:"#1E293B",text:"#F8FAFC",primary:"#7C3AED",accent:"#CCFF00",secondary:"#1E293B",muted:"#94A3B8"}}}),e);n.layout.footer=null;for(const[o,t]of Object.entries(c))n.assets.push({path:"/assets/img/aether-peak-"+o+".webp",mime:"image/webp",data:t});return n}export{x as AETHER_ID,F as aetherPeak,I as buildAetherPeak,D as registerAetherPeak};
