# TEDxVeritasUniversity 2.0 — *Hidden Gaps*

The official website for **TEDxVeritasUniversity 2.0**, Abuja, Nigeria.

> *Uncovering what we overlook. Exploring what we could become.*

**Saturday, 17 July 2027 · New Lecture Theatre, Veritas University, Abuja**

Built with Next.js 14 (App Router), TypeScript, Tailwind CSS and Framer Motion, and ready to deploy on Vercel.

---

## Features

- **Tunnel hero**: an off-white tunnel of past-event photos that opens onto a black "rift", the visual idea behind the theme *Hidden Gaps*.
- **Creation of Adam in ASCII**: the Michelangelo fresco drawn as animated ASCII characters. The gap between the two hands is the theme.
- **Theme section**: a split-horizon layout with a deck of theme dossiers.
- **Speakers carousel**: speaker cards hung like polaroids, with a full `/speakers` page.
- **Registration**: a `/register` form with ticket tiers (Student, General, VIP), backed by a `/api/register` route that validates input.
- **Live countdown** to the event, in Africa/Lagos time, with unit tests.
- **FAQ page** and an animated wave footer.
- Accessibility basics: skip link, focus states, semantic landmarks.

## Tech stack

| Layer      | Choice                                 |
| ---------- | -------------------------------------- |
| Framework  | Next.js 14 (App Router)                |
| Language   | TypeScript (strict)                    |
| Styling    | Tailwind CSS 3, CSS custom properties  |
| Motion     | Framer Motion                          |
| Testing    | Vitest                                 |
| Hosting    | Vercel                                 |

## Getting started

You need Node.js 18.17 or newer (20 recommended, see `.nvmrc`).

```bash
git clone https://github.com/<your-username>/tedx-veritas-2.git
cd tedx-veritas-2
npm install
npm run dev
```

Then open http://localhost:3000.

### Scripts

| Command             | What it does                      |
| ------------------- | --------------------------------- |
| `npm run dev`       | Start the dev server              |
| `npm run build`     | Build for production              |
| `npm start`         | Serve the production build        |
| `npm run lint`      | Run ESLint                        |
| `npm run typecheck` | Run the TypeScript compiler check |
| `npm test`          | Run the unit tests (Vitest)       |

## Project structure

```
app/
  page.tsx              Home: hero, ASCII Adam, theme, speakers, footer
  speakers/page.tsx     Speakers page
  register/page.tsx     Registration form
  faq/page.tsx          FAQ
  api/register/route.ts Registration API (POST)
  layout.tsx            Root layout and metadata
  globals.css           Design tokens and global styles
components/
  navigation-bar.tsx    Top navigation with Register button
  tunnel-hero.tsx       Hero section
  creation-of-adam.tsx  ASCII artwork section
  theme-section.tsx     "Hidden Gaps" theme section
  speakers-carousel.tsx Polaroid speakers carousel
  wave-footer.tsx       Animated footer
  ui/                   Button, Container, Countdown, Input, Label…
config/event.ts         Event details: theme, date, venue, tickets
data/                   Speakers, programme, pillars, sponsors
lib/countdown.ts        Countdown logic (+ tests in lib/__tests__)
public/                 Images
```

## Updating event content

All event content lives in `config/` and `data/`, so you can change it without touching the components.

- **Theme, date, venue, stats, tickets:** `config/event.ts`.
  `EVENT_DATE` takes an ISO string with the Lagos offset (`+01:00`). If it is empty or invalid, the countdown shows "Date to be announced".
- **Speakers:** `data/speakers.ts`
- **Programme:** `data/programme.ts`
- **Sponsors and partners:** `data/sponsors.ts`
- **Colors:** the CSS custom properties at the top of `app/globals.css` (`--tedx-red`, `--veritas-green`, and so on).
- **Hero photos:** replace the files in `public/past-event/` and keep the names `01.jpg` to `09.jpg`.

## Registration storage

`app/api/register/route.ts` validates the payload, but it does **not** store registrations yet. `saveRegistrationToDatabase` is a placeholder. Before you open registration, connect it to a database such as Supabase, Vercel Postgres or Prisma, and put the credentials in environment variables.

## Deploying to Vercel

1. Push this repository to GitHub.
2. On [vercel.com/new](https://vercel.com/new), import the repository.
3. Keep the defaults: framework **Next.js**, build command `next build`, no root directory.
4. Click **Deploy**.

No environment variables are needed today. When you add a database, set its variables in **Project → Settings → Environment Variables**.

Or deploy from the CLI:

```bash
npm i -g vercel
vercel        # preview
vercel --prod # production
```

## License and TEDx notice

This independent TEDx event is operated under license from TED. The TED and TEDx names and logos belong to TED Conferences, LLC.
