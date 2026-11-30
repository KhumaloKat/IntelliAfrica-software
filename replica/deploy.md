# Deploy checklist: IntelliAfrica

Date: 2026-11-30  Go from user: yes

## Preflight

- [x] production Next.js compile passed (`npx next build`; TypeScript finished; `/learners`, `/consulting`, `/corporate-training` in the route list)
- [ ] full `npm run build` locally: Prisma generate hit EPERM on Windows because the query engine file was locked (likely the running `next dev` process). Host build generates Prisma in a clean environment.
- [ ] e2e suite: this repo has no Playwright script in `package.json`; not run
- [x] no open S1 or S2 bugs filed against this slice
- [x] learners must-haves in `replica/features.csv` are marked yes; partner logos, fake testimonials, job-placement and free-tuition claims stay skipped
- [ ] `sweep.py` / `brand.json`: not present; not run
- [x] store listing: not shipping to App Store or Play
- [x] `/privacy` and `/terms` are live
- [x] favicon and titles use IntelliAfrica assets (`/intelliafrica-logo.png`)

## Production

Existing host: Vercel at https://intelli-africa-software.vercel.app  
Repo: https://github.com/KhumaloKat/IntelliAfrica-software (`main`)

- [x] production Postgres is already expected on the host via `DATABASE_URL` (empty locally; host must keep it set)
- [x] env names match `.env.example`; live keys stay in the host dashboard
- Stripe / new OAuth / new domain: not part of this ship

## Domain

Canonical today: `intelli-africa-software.vercel.app`. Custom domain DNS is unchanged by this ship.

## Watch

After this push: confirm the Vercel production deployment is green, then click through home, `/learners`, `/consulting`, `/corporate-training`, and the navbar.
