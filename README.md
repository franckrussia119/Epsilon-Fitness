# Epsilon Fitness

Next.js 14 premium fitness/gym website — programs, trainers, class timetable,
BMI calculator, pricing, gallery, and blog.

## Important: rebuilt from a Vite + Express app

The original `Epsilon-Fitness-main.zip` was a Vite + React + Express
full-stack app. This is a rebuild as a Next.js site for consistent, proven
deployment (same stack as your other projects) — but **all the original
content was preserved**: 8 trainer profiles, 12 locations, 20 testimonials,
32 weekly class schedule slots, 5 challenges, and 4 nutrition plans, all
carried over from `src/lib/fitness-data.ts` into `lib/fitness-data.ts`
unchanged.

**Colors were changed** per request, from the original orange/navy/gold to
a new crimson/charcoal/lime palette (`#E1123A` / `#0B0B0F` / `#D4FF3D`),
distinct from both the original and the ThemeForest reference (which
couldn't be accessed to copy literal values — it blocks automated access,
and the spec itself required new colors regardless).

## Local development

```bash
npm ci   # uses the committed package-lock.json
npm run dev
```

**Important:** `package-lock.json` is committed on purpose — the Dockerfile
uses `npm ci`, which requires it to be present and in sync with
`package.json`. `legacy-peer-deps` is set via an environment variable in
the Dockerfile, not a `.npmrc` file.

## Editing content

- **`lib/brand.ts`** — name, tagline, contact info, colors. Several fields
  are still `[INSERT ...]` placeholders — fill in real details before launch.
- **`lib/fitness-data.ts`** — trainers, locations, testimonials, classes,
  challenges, nutrition plans (all preserved from the original app).
- **`lib/programs.ts`** — the 6 programs shown on the Programs pages.
- **`lib/pricing.ts`** — membership plans (prices are `[INSERT PRICE]`
  placeholders — add real pricing before launch).
- **`lib/blog.ts`** — blog articles.

## BMI Calculator

Client-side only, no backend. Includes the required medical disclaimer.

## Membership / Join flow

There's no live payment processing connected (`/quote` submits an inquiry,
not a transaction) — this was a deliberate choice consistent with your other
sites, since wiring up real payment requires your own Stripe (or similar)
merchant account and credentials. `/api/quote` and `/api/contact` forward
submissions to Telegram if `TELEGRAM_TOKEN` and `TELEGRAM_CHAT_ID`
environment variables are set.

## Deploying on Coolify

1. Push this repo to GitHub using `git`:
   ```bash
   git init
   git add .
   git commit -m "Initial commit"
   git branch -M main
   git remote add origin <your-repo-url>
   git push -u origin main
   ```
2. In Coolify, create a new Application from this repo. **Set Build Pack to
   "Dockerfile"** — Coolify defaults to Nixpacks, which ignores the
   Dockerfile in this repo unless you switch it explicitly.
3. Add `TELEGRAM_TOKEN` and `TELEGRAM_CHAT_ID` as environment variables if
   you want form notifications.
4. Port is `3000` (set via `EXPOSE 3000` in the Dockerfile).

## Not included (deferred)

Per the spec, these were left out to focus effort on a fully verified core
site: fitness shop / e-commerce, membership checkout/payment flow, class
detail pages, and challenges/nutrition-plan public pages (the underlying
data still exists in `lib/fitness-data.ts` if you want to add these later).
