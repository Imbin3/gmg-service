<div align="center">

# [ GMG SERVICE ]

### /// KOMPYUTER VA ORGTEKNIKA SERVIS MARKAZI ///

**Toshkent • Chip-Level Tamir • BGA Rebolling • 12 Oy Kafolat**

[![Vite](https://img.shields.io/badge/VITE-8-646CFF?logo=vite&logoColor=white)](https://vite.dev)
[![React](https://img.shields.io/badge/React-19-61DAFB?logo=react&logoColor=black)](https://react.dev)
[![TypeScript](https://img.shields.io/badge/TypeScript-6-3178C6?logo=typescript&logoColor=white)](https://typescriptlang.org)
[![Deploy](https://img.shields.io/badge/DEPLOY-VERCEL-000000?logo=vercel&logoColor=white)](https://vercel.com)

**[LIVE SITE → gmgservice.vercel.app](https://gmg-service.vercel.app)**

</div>

---

## /// CHIROYLI BRUTALIST SAYT

**GMG Service** — Toshkentdagi professional kompyuter va ofis texnikasi ta'mirlash markazi uchun single-page marketing sayti. Backend yo'q — barcha formalar Telegram orqali client-side yuboriladi.

### Nimasi bor:

- **BIA-LINGUAL / TRI-LINGUAL** — `uz` • `ru` • `en` til almashuv
- **BRUTALIST DIZAYN** — industrial estetika, acid yellow (#ccff00) accent
- **TELEGRAM INTEGRATION** — 4 ta formadan xabarlar to'g'ridan-to'g'ri Telegram botiga
- **SEO OPTIMIZED** — JSON-LD, Open Graph, hreflang, sitemap, robots.txt
- **SECURITY** — rate limiting, honeypot, phone validation, HTML escaping
- **RESPONSIVE** — mobile drawer menu, adaptive grids, 320px+ support
- **ANIMATIONS** — GSAP hero entrance, scroll reveals
- **ZERO BACKEND** — statik sayt, Vercel deploy

---

## /// TEXNIKIY STACK

```
┌─────────────────────────────────────────┐
│  FRAMEWORK      React 19 + TypeScript   │
│  BUNDLER        Vite 8                  │
│  COMPILER       React Compiler (Babel)  │
│  STYLING        CSS Variables + Inline  │
│  i18n           react-i18next           │
│  ICONS          Lucide React            │
│  ANIMATION      GSAP 3                  │
│  DEPLOY         Vercel                  │
│  LANGUAGE       uz / ru / en            │
└─────────────────────────────────────────┘
```

---

## /// LOYIHA TUZILISHI

```
src/
├── main.tsx                    # Entry point
├── App.tsx                     # Root component, state management
├── i18n.ts                     # Translations (uz/ru/en inline)
├── index.css                   # Global styles, CSS variables, responsive
├── components/
│   ├── Header.tsx              # Sticky header, mobile drawer, lang switcher
│   ├── HeroSection.tsx         # Hero with booking form
│   ├── AdvantagesStrip.tsx     # 4-column advantages bar
│   ├── PortfolioSection.tsx    # Portfolio gallery with filters
│   ├── PricesSection.tsx       # Price list + accordion
│   ├── ReviewsSection.tsx      # Reviews + add review form
│   ├── AboutSection.tsx        # About section
│   ├── LeadFormSection.tsx     # Contact/lead form
│   ├── Footer.tsx              # Footer with nav, contacts, socials
│   ├── Modals.tsx              # Toast, BookingModal, PortfolioModal
│   ├── BrutalCalendarModal.tsx # Calendar date picker
│   └── CustomSelectModal.tsx   # Custom select/dropdown
├── data/
│   └── mockData.ts             # All content, prices, portfolio items
└── utils/
    ├── telegram.ts             # sendTelegramMessage(), buildMessage(), escapeHtml()
    └── security.ts             # Rate limiting, phone validation, honeypot
```

---

## /// SETUP

```bash
# Clone
git clone https://github.com/Imbin3/gmg-service.git
cd gmg-service

# Install
npm install

# Environment — create .env
VITE_TELEGRAM_BOT_TOKEN=your_token
VITE_TELEGRAM_CHAT_ID=your_chat_id

# Dev
npm run dev

# Build (typecheck + build)
npm run build

# Preview
npm run preview

# Deploy
vercel --prod --yes
```

---

## /// COMANDalar

| Command           | Description                        |
| ----------------- | ---------------------------------- |
| `npm run dev`     | Vite dev server                    |
| `npm run build`   | `tsc -b && vite build`            |
| `npm run lint`    | ESLint                              |
| `npm run preview` | Preview production build           |
| `vercel --prod --yes` | Deploy to Vercel production    |

---

## /// XUSUSIYATLAR

### Formalar (4 ta)
Barchasi Telegramga yuboriladi:
- **Hero form** — tezkor yozilish
- **Booking modal** — xizmat buyurtma qilish
- **Lead form** — aloqa ma'lumotlari
- **Review form** — sharh qoldirish

Har bir formada:
- Honeypot (botlarga qarshi)
- Phone validation (`+998 XX XXX-XX-XX`)
- Rate limiting (30 soniya cooldown)
- HTML escaping (XSS himoya)

### Til tizimi
- Default: `uz`
- Qo'llab-quvvatlanadi: `ru`, `en`
- Avtomatik aniqlash (browser language)
- Har bir kalit `t()` orqali — `useTranslation()`

### Dizayn tizimi
CSS variables orqali — `src/index.css` `:root`:
- `--bg-accent: #ccff00` (acid yellow)
- `--bg-dark: #0f0f11`
- `--bg-danger: #ff3300`
- `--border-thick: 3px solid #0f0f11`
- `--shadow-hard: 5px 5px 0px #0f0f11`

Brutalist CSS klasslari: `.brutal-card`, `.brutal-btn`, `.brutal-badge`, `.brutal-input`

---

## /// DEPLOY

Vercel avtomatik aniqlaydi:
- `vercel.json`: `buildCommand: npm run build`, `outputDirectory: dist`

**Diqqat:** `pnpm-lock.yaml` bo'lmasligi kerak — Vercel default pnpm ishlatadi va npm dep'larni buzadi.

---

## /// LITSENZIYA

Private — GMG Service uchun maxsus yaratilgan.

---

<div align="center">

**/// GMG SERVICE — TOSHKENT BO'YICHA PROFESSIONAL SERVIS MARKAZI ///**

`[01] XIZMATLAR` ` [02] PORTFOLIO` ` [03] NARXLAR` ` [04] SHARHLAR` ` [05] BIZ HAQIMIZDA`

</div>
