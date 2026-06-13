# Quercus

**Guidance Rooted In You**

Quercus is a personalized guidance platform that combines journaling, numerology,
natal chart insights, life pattern tracking, and daily reflection into a single,
calming experience. This repository contains the initial application foundation,
built to be expanded into a full production product.

## Tech stack

- [Next.js 15](https://nextjs.org/) (App Router)
- [React 18](https://react.dev/)
- [TypeScript](https://www.typescriptlang.org/)
- [Tailwind CSS 3](https://tailwindcss.com/)

## Getting started

```bash
npm install
cp .env.example .env.local   # optional — only needed once Supabase is wired up
npm run dev
```

Then open [http://localhost:3000](http://localhost:3000).

## Available scripts

| Command            | Description                              |
| ------------------ | ---------------------------------------- |
| `npm run dev`      | Start the development server (port 3000) |
| `npm run build`    | Create a production build                |
| `npm run start`    | Run the production build                 |
| `npm run lint`     | Lint with ESLint (`next lint`)           |
| `npm run typecheck`| Type-check with the TypeScript compiler  |

## Project structure

```
src/
├── app/                     # App Router pages
│   ├── page.tsx             # Home (marketing landing)
│   ├── login/               # Login
│   ├── signup/              # Sign Up
│   ├── dashboard/           # Dashboard
│   ├── daily-guidance/      # Daily Guidance
│   ├── numerology/          # Numerology Profile
│   ├── natal-chart/         # Natal Chart Profile
│   ├── journal/             # Journal
│   └── settings/            # Settings
├── components/
│   ├── icons/               # Inline SVG icon set
│   ├── layout/              # AppShell, Header, Sidebar, MobileNav, PageContainer, AuthShell
│   ├── journal/             # Journal-specific components
│   └── ui/                  # Button, Input, Textarea, Card, DashboardCard, Toggle, Logo
├── config/                  # Navigation configuration
├── lib/
│   ├── supabase/            # Supabase config + client/server placeholders
│   ├── constants.ts
│   └── utils.ts
└── types/                   # Shared domain types (profiles, journal, numerology, natal chart)
```

## Pages

Home · Login · Sign Up · Dashboard · Daily Guidance · Numerology Profile ·
Natal Chart Profile · Journal · Settings

## Roadmap (architecture prepared)

The codebase is structured for future integration with:

- **Supabase Authentication** — see `src/lib/supabase/`
- **Supabase Database** — user profiles, journaling data, numerology & natal chart data
- Numerology calculations and natal chart generation derived from the user profile

Environment variables for these integrations are documented in `.env.example`.
