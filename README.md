# Valorant Progress Tracker

A minimal Next.js (App Router) + Supabase app to track Valorant performance with CRUD for matches, drills, and goals, protected by Supabase Auth and RLS. Includes a dashboard with averages, week-over-week improvement, and a performance chart (Recharts).

## Tech
- Next.js App Router (TypeScript)
- Tailwind + shadcn/ui
- Supabase (DB + Auth)
- SWR + Recharts

## Environment Variables
Add these in the Vars sidebar (or via Vercel integration):
- NEXT_PUBLIC_SUPABASE_URL
- NEXT_PUBLIC_SUPABASE_ANON_KEY
- SUPABASE_SERVICE_ROLE_KEY (server-only; optional but recommended)
- NEXT_PUBLIC_DEV_SUPABASE_REDIRECT_URL (optional for sign-up email confirmation local dev)

## Database Setup
Run the SQL scripts in `/scripts`:
1. `scripts/001_init_schema.sql`
2. `scripts/002_policies.sql`

These create tables for `matches`, `drills`, `goals` (and an optional `profiles`) and enable strict Row Level Security (RLS) so users can only access their own data.

## Development
- Start the app in v0 preview or run locally with the provided UI.
- Auth:
  - Register at `/register`
  - Login at `/login`
- App pages (protected):
  - `/dashboard` – averages from last 10 matches, WoW improvement, Recharts trend
  - `/matches` – CRUD for match records
  - `/drills` – CRUD for aim practice sessions
  - `/goals` – CRUD for weekly/monthly targets

## Notes for Students
- API routes enforce per-user access using `supabase.auth.getUser()` and table RLS.
- Important functions are commented to show intent and flow (client submit -> API -> DB).
- You can extend with filters (map/agent), CSV export, or a public read-only profile page.

## Run
- Install via the v0 UI. Use the shadcn CLI integration or publish to Vercel directly.
- Then open the Preview and browse to `/register` to create an account.
