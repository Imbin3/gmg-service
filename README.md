<div align="center">

# [ GMG SERVICE ]

### /// РЕМОНТ КОМПЬЮТЕРОВ И ОРГТЕХНИКИ ///

**Ташкент • Чип-уровневый ремонт • BGA-пайка • Гарантия 12 месяцев**

[![Vite](https://img.shields.io/badge/VITE-8-646CFF?logo=vite&logoColor=white)](https://vite.dev)
[![React](https://img.shields.io/badge/React-19-61DAFB?logo=react&logoColor=black)](https://react.dev)
[![TypeScript](https://img.shields.io/badge/TypeScript-6-3178C6?logo=typescript&logoColor=white)](https://typescriptlang.org)
[![Deploy](https://img.shields.io/badge/DEPLOY-VERCEL-000000?logo=vercel&logoColor=white)](https://vercel.com)

**[ПЕРЕЙТИ НА САЙТ → gmgservice.vercel.app](https://gmg-service.vercel.app)**

</div>

---

## /// БРУТАЛИСТСКИЙ САЙТ ДЛЯ СЕРВИСА

**GMG Service** — сайт-одностраничник для сервисного центра по ремонту компьютеров и офисной техники в Ташкенте. Без бэкенда — все формы отправляют сообщения в Telegram через клиентский API.

### Что внутри:

- **ТРИ ЯЗЫКА** — `uz` • `ru` • `en` с автопереключением
- **БРУТАЛИСТСКИЙ ДИЗАЙН** — индустриальная эстетика, acid yellow (#ccff00) акцент
- **ИНТЕГРАЦИЯ С TELEGRAM** — 4 формы, сообщения прямиком в Telegram-бот
- **SEO** — JSON-LD, Open Graph, hreflang, sitemap, robots.txt
- **БЕЗОПАСНОСТЬ** — rate limiting, honeypot, валидация телефона, HTML-escaping
- **АДАПТИВНОСТЬ** — мобильное меню-выдвижка, адаптивные сетки, поддержка от 320px
- **АНИМАЦИИ** — GSAP для входа hero-секции и scroll-reveal
- **НИКАКОГО БЭКЕНДА** — статический сайт, деплой на Vercel

---

## /// ТЕХСТЕК

```
┌─────────────────────────────────────────┐
│  ФРЕЙМВОРК     React 19 + TypeScript    │
│  БАНДЛЕР       Vite 8                   │
│  КОМПИЛЯТОР    React Compiler (Babel)   │
│  СТИЛИ         CSS-переменные + Inline   │
│  i18n          react-i18next            │
│  ИКОНКИ        Lucide React             │
│  АНИМАЦИИ      GSAP 3                   │
│  ДЕПЛОЙ        Vercel                   │
│  ЯЗЫКИ         uz / ru / en             │
└─────────────────────────────────────────┘
```

---

## /// СТРУКТУРА ПРОЕКТА

```
src/
├── main.tsx                    # Точка входа
├── App.tsx                     # Корневой компонент, управление состоянием
├── i18n.ts                     # Переводы (uz/ru/en, инлайн)
├── index.css                   # Глобальные стили, CSS-переменные, адаптив
├── components/
│   ├── Header.tsx              # Стики-хедер, мобильное меню, переключатель языков
│   ├── HeroSection.tsx         # Hero с формой записи
│   ├── AdvantagesStrip.tsx     # Полоса преимуществ (4 колонки)
│   ├── PortfolioSection.tsx    # Галерея работ с фильтрами
│   ├── PricesSection.tsx       # Прайс-лист + аккордеон
│   ├── ReviewsSection.tsx      # Отзывы + форма добавления отзыва
│   ├── AboutSection.tsx        # Секция «О нас»
│   ├── LeadFormSection.tsx     # Контактная форма
│   ├── Footer.tsx              # Подвал: навигация, контакты, соцсети
│   ├── Modals.tsx              # Toast, модалка записи, модалка портфолио
│   ├── BrutalCalendarModal.tsx # Календарь-пикер дат
│   └── CustomSelectModal.tsx   # Кастомный селект/дропдаун
├── data/
│   └── mockData.ts             # Весь контент, цены, работы портфолио
└── utils/
    ├── telegram.ts             # sendTelegramMessage(), buildMessage(), escapeHtml()
    └── security.ts             # Rate limiting, валидация телефона, honeypot
```

---

## /// ЗАПУСК

```bash
# Клонируем
git clone https://github.com/Imbin3/gmg-service.git
cd gmg-service

# Устанавливаем зависимости
npm install

# Создаём .env с ключами Telegram
VITE_TELEGRAM_BOT_TOKEN=ваш_токен
VITE_TELEGRAM_CHAT_ID=ваш_chat_id

# Разработка
npm run dev

# Сборка (typecheck + build)
npm run build

# Превью продакшена
npm run preview

# Деплой
vercel --prod --yes
```

---

## /// КОМАНДЫ

| Команда             | Описание                           |
| ------------------- | ---------------------------------- |
| `npm run dev`       | Сервер разработки Vite             |
| `npm run build`     | `tsc -b && vite build`            |
| `npm run lint`      | ESLint                              |
| `npm run preview`   | Превью продакшена                  |
| `vercel --prod --yes` | Деплой на Vercel production      |

---

## /// ФУНКЦИОНАЛ

### Формы (4 штуки)
Все отправляют сообщения в Telegram:
- **Hero-форма** — быстрая запись
- **Модалка записи** — заказ услуги
- **Lead-форма** — контактные данные
- **Форма отзыва** — оставить отзыв

Каждая форма включает:
- Honeypot (защита от ботов)
- Валидация телефона (`+998 XX XXX-XX-XX`)
- Rate limiting (кулдаун 30 секунд)
- HTML-escaping (защита от XSS)

### Система языков
- По умолчанию: `uz`
- Поддерживаемые: `ru`, `en`
- Автоопределение по языку браузера
- Все тексты через `t()` — `useTranslation()`

### Дизайн-система
CSS-переменные — `src/index.css` `:root`:
- `--bg-accent: #ccff00` (кислотный жёлтый)
- `--bg-dark: #0f0f11`
- `--bg-danger: #ff3300`
- `--border-thick: 3px solid #0f0f11`
- `--shadow-hard: 5px 5px 0px #0f0f11`

Бруталистские CSS-классы: `.brutal-card`, `.brutal-btn`, `.brutal-badge`, `.brutal-input`

---

## /// ДЕПЛОЙ

Vercel определяет автоматически:
- `vercel.json`: `buildCommand: npm run build`, `outputDirectory: dist`

**Важно:** `pnpm-lock.yaml` не должен существовать — Vercel по умолчанию использует pnpm и ломает npm-зависимости.

---

## /// ЛИЦЕНЗИЯ

Закрытый проект — разработан специально для GMG Service.

---

<div align="center">

**/// GMG SERVICE — ПРОФЕССИОНАЛЬНЫЙ СЕРВИСНЫЙ ЦЕНТР В ТАШКЕНТЕ ///**

`[01] УСЛУГИ` ` [02] ПОРТФОЛИО` ` [03] ЦЕНЫ` ` [04] ОТЗЫВЫ` ` [05] О НАС`

</div>
