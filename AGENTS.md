# GMG Service — Agent Guide

## What this is

Single-page Vite + React 19 marketing site for a computer repair center in Tashkent (gmgservice.uz). No backend — forms send to Telegram via client-side bot API calls. Deployed to Vercel.

## Commands

- `npm run dev` — Vite dev server
- `npm run build` — `tsc -b && vite build` (typecheck then build)
- `npm run lint` — ESLint
- `npm run preview` — preview production build locally
- Deploy: `vercel --prod --yes`

Always run `npm run build` before deploying. No test suite exists.

## Architecture

- **Entry:** `index.html` → `src/main.tsx` → `src/App.tsx`
- **Components** (`src/components/`): Header, HeroSection, AdvantagesStrip, PortfolioSection, PricesSection, ReviewsSection, AboutSection, LeadFormSection, Footer, Modals (ToastNotification, BookingModal, PortfolioModal), BrutalCalendarModal, CustomSelectModal
- **Data:** `src/data/mockData.ts` — all content, prices, portfolio items
- **i18n:** `src/i18n.ts` — translations for uz/ru/en inline (no JSON files)
- **Telegram:** `src/utils/telegram.ts` — `sendTelegramMessage()` and `buildMessage()`
- **Security:** `src/utils/security.ts` — rate limiting, phone validation, honeypot, HTML escaping

## Key conventions

- **Design system:** Brutalist/industrial aesthetic. CSS variables in `src/index.css` (`:root`). Classes: `.brutal-card`, `.brutal-btn`, `.brutal-badge`, `.brutal-input`. Grid: `.grid-2`, `.grid-3`, `.grid-4`. Responsive breakpoints at 1024px, 768px, 600px, 380px, 320px.
- **Inline styles:** Components use heavy inline styles for one-off layouts; CSS classes for reusable patterns.
- **i18n keys:** All user-facing text must go through `useTranslation()` → `t()`. Three languages: uz (default), ru, en. Keys are nested (e.g. `hero.formTitle`). Error messages use interpolation: `t('modals.errRateLimit', { seconds: ... })`.
- **Forms:** All 4 forms (Hero, Lead, BookingModal, ReviewsSection) send to Telegram. All have honeypot fields. All validate phone with `isValidPhone()`. All check `checkRateLimit()` (30s cooldown). Errors shown via toast, messages go through `t()`.
- **Textarea:** `resize: none` globally. Enter submits form (Shift+Enter for newline).

## Deployment

- Vercel auto-detects Vite. Config in `vercel.json`: `buildCommand: npm run build`, `outputDirectory: dist`.
- `pnpm-lock.yaml` must not exist — Vercel defaults to pnpm and breaks npm deps.
- Domain placeholder: `gmgservice.uz` (in `index.html` canonical/OG tags, `public/sitemap.xml`, `public/robots.txt`).

## Gotchas

- **No git repo** — workspace root has no `.git`.
- **Bundle size** — ~560KB JS (188KB gzipped). Warning is expected; React + i18next + GSAP + Lucide.
- **React Compiler** — Vite config uses `reactCompilerPreset()` via babel plugin. Don't add `useCallback`/`useMemo` unnecessarily; the compiler handles it.
- **GSAP** — `gsap` is in deps but currently only used for HeroSection entrance animation. ScrollTrigger was removed (reverted due to layout issues). Don't re-add without testing on mobile.
- **Telegram token** is in client JS bundle (`.env` → `VITE_TELEGRAM_*`). This is a known tradeoff — real fix requires a backend proxy.
- **HTML escaping** — All user input goes through `escapeHtml()` in `src/utils/telegram.ts` before sending to Telegram. Never skip this.
- **`Console.error`** — Removed from production code. Error messages use i18n `t()` keys only.
