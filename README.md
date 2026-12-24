# Epsilon Fitness

Next.js 14 premium fitness/gym website — programs, trainers, class timetable,
BMI calculator, pricing, gallery, and blog.

## History: rebuilt from a Vite + Express app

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

## Content

The invented trainer profiles, locations, testimonials, challenges and figures of the original demo were removed: the Trainers page, testimonials and figures appear automatically once the gym adds real ones in `/admin`. Programs, classes, prices, gallery, blog articles and all texts are editable there too.

## Admin page: the client edits the site himself

All texts, photos, contact details, services, projects and lists are edited
at **`/admin`** (e.g. `https://example.com/admin`). Changes are live as soon as
they are saved; no code change or redeploy is needed.

- Sign in with the password set in the `ADMIN_PASSWORD` environment variable.
- **Messages:** every form sent on the site (contact, quote…) is kept in the
  admin page's inbox. With `RESEND_API_KEY` set, each one is also emailed.
- **Earlier versions:** each save keeps the previous version (the last 30,
  plus the original content), so any mistake can be undone.
- Uploaded photos are stored in `DATA_DIR/uploads` and served at `/media/...`.
- Code: content defaults in `content/defaults.ts`, admin forms in
  `content/schema.ts`, the admin kit in `cms/` and `app/admin/`.

### Environment variables (Coolify)

| Variable | Required | Purpose |
|---|---|---|
| `ADMIN_PASSWORD` | **yes** | Password of `/admin` (at least 8 characters). |
| `RESEND_API_KEY` | recommended | Emails each form message ([resend.com](https://resend.com)). |
| `CONTACT_FROM_EMAIL` | with Resend | Sender, e.g. `Website <contact@yourdomain.com>` (domain verified in Resend). |
| `CONTACT_TO_EMAIL` | no | Inbox for form messages (defaults to the email set in `/admin`). |
| `TELEGRAM_TOKEN`, `TELEGRAM_CHAT_ID` | no | Telegram alert for each form message. |

### Persistent storage (required)

Coolify → the application → **Storages** → add a volume with destination
path **`/app/data`**. Without it, every redeploy erases the edits made in
`/admin`, the uploaded photos and the messages. Back it up from time to time.
