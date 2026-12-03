# Semicolon

Next.js 15 (App Router) + TypeScript + Tailwind CSS v4 front end for a programming learning
platform with four roles: Super Administrator, Instructor, Student, and an optional Department
Coordinator.

## Run it

```bash
npm install
npm run dev
```

Open http://localhost:3000.

## Pages

| Path | What it is |
| --- | --- |
| `/` | Landing page |
| `/login`, `/register` | Sign in and create an account |
| `/admin` | Super Administrator: platform overview |
| `/admin/analytics` | System-wide analytics with a 7, 14 or 30 day period |
| `/admin/users` | Search, filter, add, change role, suspend and reactivate accounts |
| `/admin/registrations` | Approve or reject instructor and student sign-ups (with undo) |
| `/admin/languages` | Turn languages on or off, set time and memory limits, add a language |
| `/admin/activity` | Searchable, filterable activity log with CSV export |
| `/admin/settings` | Registration rules, security, submission defaults |

## Where to change things

- `lib/content.ts` holds the product name, role descriptions, workflow steps and language list.
- `lib/admin-data.ts` holds the mock data behind every admin screen. Replace it with API calls.
- `app/globals.css` holds the Tailwind theme: colors (`bg-cobalt`, `text-ink`, ...) and fonts.
- `lib/ui.ts` and `components/admin/styles.ts` hold shared Tailwind class strings.
- `components/admin/` has one file per admin screen.

## Before you ship

- Everything under `/admin` is open to anyone right now. Protect it so only Super Administrators
  can enter (see the TODO in `app/admin/layout.tsx`).
- Login, register and all admin actions work on mock data in the browser. Nothing is saved.
  `LoginForm.tsx` and `RegisterForm.tsx` have `TODO` comments where your API calls go.
- Links to `/forgot-password`, `/terms` and `/join` don't have pages yet.
