<div align="center">

<img src="https://raw.githubusercontent.com/Imbin3/gmg-service/main/public/favicon.svg" width="80" />

# GMG SERVICE

### РЕМОНТ КОМПЬЮТЕРОВ И ОРГТЕХНИКИ

**Ташкент · чип-уровневый ремонт · BGA-пайка · гарантия 12 месяцев**

[![Vite](https://img.shields.io/badge/VITE-8-646CFF?style=for-the-badge&logo=vite&logoColor=white)](https://vite.dev)
[![React](https://img.shields.io/badge/REACT-19-61DAFB?style=for-the-badge&logo=react&logoColor=black)](https://react.dev)
[![TypeScript](https://img.shields.io/badge/TYPESCRIPT-6-3178C6?style=for-the-badge&logo=typescript&logoColor=white)](https://typescriptlang.org)
[![Deploy](https://img.shields.io/badge/VERCEL-DEPLOY-000000?style=for-the-badge&logo=vercel&logoColor=white)](https://vercel.com)

<br/>

**[→ САЙТ В ПРОДАКШЕНЕ](https://gmg-service.vercel.app)**

</div>

---

## Что это

Сайт-одностраничник для сервисного центра **GMG Service** в Ташкенте. Ремонтируют компьютеры, ноутбуки, принтеры, консоли и офисную технику на чип-уровне. Бэкенда нет — все формы отправляют сообщения в Telegram через клиентский бот-API.

**Стек:** React 19 · TypeScript · Vite 8 · GSAP · i18next · Lucide

---

## Возможности

| | |
|---|---|
| **3 языка** | Uzbek, русский, английский — с автопереключением по браузеру |
| **Бруталистский дизайн** | Индустриальная эстетика, acid yellow (#ccff00) на тёмном фоне |
| **Telegram-интеграция** | 4 формы — запись, заказ, контакт, отзыв — всё в Telegram |
| **SEO** | JSON-LD, Open Graph, hreflang, sitemap, robots.txt |
| **Безопасность** | Rate limiting, honeypot, валидация телефона, HTML-escaping |
| **Адаптив** | Мобильное меню, адаптивные сетки, поддержка от 320px |
| **Анимации** | GSAP-вход hero, scroll-reveal секций |

---

## Структура проекта

```
src/
├── main.tsx                        Точка входа
├── App.tsx                         Корневой компонент
├── i18n.ts                         Переводы (uz / ru / en)
├── index.css                       Глобальные стили, CSS-переменные
│
├── components/
│   ├── Header.tsx                  Стики-хедер, бургер-меню, выбор языка
│   ├── HeroSection.tsx             Hero-блок с формой записи
│   ├── AdvantagesStrip.tsx         Полоса преимуществ
│   ├── PortfolioSection.tsx        Портфолио с фильтрами
│   ├── PricesSection.tsx           Прайс + аккордеон
│   ├── ReviewsSection.tsx          Отзывы + форма
│   ├── AboutSection.tsx            О сервисе
│   ├── LeadFormSection.tsx         Контактная форма
│   ├── Footer.tsx                  Подвал
│   ├── Modals.tsx                  Модалки: запись, портфолио, toast
│   ├── BrutalCalendarModal.tsx     Календарь-пикер
│   └── CustomSelectModal.tsx       Кастомный селект
│
├── data/
│   └── mockData.ts                 Контент, цены, портфолио
│
└── utils/
    ├── telegram.ts                 Отправка в Telegram + escapeHtml
    └── security.ts                 Rate limit, валидация, honeypot
```

---

## Запуск

```bash
git clone https://github.com/Imbin3/gmg-service.git
cd gmg-service
npm install
```

Создать `.env` в корне проекта:

```
VITE_TELEGRAM_BOT_TOKEN=токен_бота
VITE_TELEGRAM_CHAT_ID=id_чата
```

```bash
npm run dev          # dev-сервер
npm run build        # typecheck + сборка
npm run lint         # eslint
npm run preview      # превью продакшена
vercel --prod --yes  # деплой
```

---

## Как работают формы

Все 4 формы (hero, запись, контакт, отзыв) отправляют сообщения в Telegram.

Каждая форма включает:
- **Honeypot** — скрытое поле, ловит ботов
- **Валидация телефона** — формат `+998 XX XXX-XX-XX`
- **Rate limiting** — кулдаун 30 секунд между отправками
- **HTML-escaping** — весь ввод экранируется перед отправкой

---

## Деплой

Vercel определяет Vite автоматически. Конфиг в `vercel.json`:

```json
{
  "buildCommand": "npm run build",
  "outputDirectory": "dist",
  "framework": "vite"
}
```

> ⚠️ Файл `pnpm-lock.yaml` не должен существовать — Vercel по умолчанию ставит pnpm и ломает npm-зависимости.

---

<div align="center">

**GMG SERVICE · ТАШКЕНТ**

`Услуги` · `Портфолио` · `Цены` · `Отзывы` · `О нас`

</div>
