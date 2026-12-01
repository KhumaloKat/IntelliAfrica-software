# Deploy checklist: IntelliAfrica

Date: 2026-12-01  Go from user: yes (`ship it`)

## Preflight

- [x] production Next.js compile passed (`npx next build`; TypeScript finished; `/learners`, `/consulting`, `/corporate-training` in the route list)
- [ ] full `npm run build` locally: Prisma generate can hit EPERM on Windows if `next dev` holds the engine. Host build generates Prisma in a clean environment.
- [ ] e2e suite: this repo has no Playwright script in `package.json`; not run
- [x] no open S1 or S2 bugs filed against this slice
- [x] learners must-haves in `replica/features.csv` are marked yes; partner logos, fake testimonials, job-placement and free-tuition claims stay skipped
- [ ] `sweep.py` / `brand.json`: not present; not run
- [x] store listing: not shipping to App Store or Play
- [x] `/privacy` and `/terms` are live
- [x] favicon and titles use IntelliAfrica assets (`/intelliafrica-logo.png`)

Local `npx next build` noted a Prisma URL warning on `/schedule` because production `DATABASE_URL` is not a local postgres URL. Host env already has Postgres.

## Production

Existing host: Vercel at https://intelli-africa-software.vercel.app  
Repo: https://github.com/KhumaloKat/IntelliAfrica-software (`main`)

- [x] production Postgres is already expected on the host via `DATABASE_URL`
- [x] env names match `.env.example`; live keys stay in the host dashboard
- Stripe / new OAuth / new domain: not part of this ship

## This ship

Admin teal/navy palette and a shorter sidebar. Learner portal chrome, empty state, and nav. Homepage phone layout, figures in one row, and a drifting tools orbit.

## Domain

Canonical today: `intelli-africa-software.vercel.app`. Custom domain DNS is unchanged by this ship.

## Watch

After this push: confirm the Vercel production deployment is green, then click through home (phone and desktop stack), `/learners`, `/login`, and the learner/admin portals.
