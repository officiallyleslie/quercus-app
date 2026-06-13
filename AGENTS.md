# AGENTS.md

## Cursor Cloud specific instructions

Quercus is a single Next.js 15 (App Router) web app — there is one service to run.

- **Dependencies / scripts**: standard npm. Commands are defined in `package.json` and documented in `README.md` (`dev`, `build`, `start`, `lint`, `typecheck`). The startup update script already runs `npm ci`, so dependencies are installed before each session.
- **Run dev server**: `npm run dev` (serves on `http://localhost:3000`). This is the primary way to develop/verify the app.
- **Lint/typecheck/build**: `npm run lint`, `npm run typecheck`, `npm run build`.

Non-obvious caveats:

- `npm run lint` prints a `next lint is deprecated` notice (Next 15) but still runs and passes — that notice is not a failure.
- The root layout loads Google Fonts (Inter + Cormorant Garamond) via `next/font`. `next build` (and first dev render) fetch these fonts, so a network connection is required for a clean build; offline builds may fail at the font step.
- There is **no backend yet**. Auth and data are placeholders: the Login/Sign Up "submit" buttons are links that navigate straight to `/dashboard` (no real authentication), and form/mood/toggle state is local only. Supabase integration is scaffolded but inert in `src/lib/supabase/` until `NEXT_PUBLIC_SUPABASE_URL` / `NEXT_PUBLIC_SUPABASE_ANON_KEY` are set (see `.env.example`) and `@supabase/supabase-js` is installed.
