# Monset Shoghl (منصة شغل)

Arabic-first freelance marketplace where **customers** post orders, **workers** submit proposals and deliver work, and the platform handles **ads**, **messaging**, **reviews**, and **Stripe payments** with an internal **worker wallet**. Built as an educational/demo project; includes a Vercel cron job that reseeds the database for showcase environments.

**Design reference:** [Adobe XD prototype](https://xd.adobe.com/view/0d1101a9-4733-43ae-891e-2ae2dc66682e-5842/screen/a9344b4d-d642-4bc0-9f70-89a2fdce45ee/)

---

## Tech stack

| Layer | Technology |
|-------|------------|
| Framework | [Next.js](https://nextjs.org/) **16.2.6** (App Router) |
| UI | [React](https://react.dev/) **19**, [Tailwind CSS](https://tailwindcss.com/) **v4**, [Radix UI](https://www.radix-ui.com/) / shadcn-style components |
| Language | TypeScript **5** |
| ORM | [Prisma](https://www.prisma.io/) **6/7** (`prisma` + `@prisma/client` **7.8**) with `@prisma/adapter-pg` |
| Database | PostgreSQL (local or [Neon](https://neon.tech/) on Vercel) |
| Auth | [NextAuth.js](https://authjs.dev/) **v5** (Credentials + JWT session) |
| Validation | [Zod](https://zod.dev/) **v4** |
| Payments | [Stripe](https://stripe.com/) Checkout + webhooks |
| Media | [Cloudinary](https://cloudinary.com/) (unsigned client uploads) |
| Phone OTP | [Firebase](https://firebase.google.com/) Auth (registration) |
| Client state | [Redux Toolkit](https://redux-toolkit.js.org/) |
| Other | `bcryptjs`, `date-fns`, `libphonenumber-js`, `country-state-city`, Swiper |

---

## Project structure

```
src/
├── app/                    # Routes (pages + API)
│   ├── (auth)/             # /login, /register
│   ├── (main)/             # Public site + dashboards
│   ├── (add-new)/          # /order, /ad
│   └── api/                # NextAuth, Stripe webhook, cron
├── components/             # UI (landing, profile, orders, messages, …)
├── lib/
│   ├── actions/            # Server Actions
│   ├── services/           # Business logic + Prisma
│   ├── validations/        # Zod schemas
│   ├── auth.ts             # NextAuth
│   └── prisma.ts           # DB client singleton
├── redux/                  # Client stores
├── dictionaries/ar.json    # Arabic strings
└── proxy.ts                # Next.js proxy (auth edge)
prisma/schema.prisma        # Database schema
generated/prisma/           # Generated client
docs/                       # Architecture & API docs
```

Detailed docs:

- [Server Actions](docs/api-routes.md)
- [Backend architecture](docs/backend-structure.md)
- [Database schema](docs/db-schema.md)
- [Pages map](docs/pages-map.md)
- [TODO / status](docs/todo.md)

---

## Environment variables

Create `.env` in the project root (not committed). Required for core flows:

| Variable | Purpose |
|----------|---------|
| `DATABASE_URL` | PostgreSQL connection string (Neon: pooled URL recommended for serverless) |
| `AUTH_SECRET` | NextAuth v5 secret ([generate](https://generate-secret.vercel.app/32) or `openssl rand -base64 32`) |
| `NEXT_PUBLIC_APP_URL` | Public site URL, e.g. `http://localhost:3000` or `https://your-app.vercel.app` |
| `STRIPE_SECRET_KEY` | Stripe secret key |
| `STRIPE_WEBHOOK_SECRET` | From Stripe CLI or Dashboard webhook endpoint |
| `CRON_SECRET` | Bearer token for `/api/cron/reset` (Vercel cron) |

**Firebase (registration phone OTP):**

- `NEXT_PUBLIC_FIREBASE_API_KEY`
- `NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN`
- `NEXT_PUBLIC_FIREBASE_PROJECT_ID`
- `NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET`
- `NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID`
- `NEXT_PUBLIC_FIREBASE_APP_ID`
- `NEXT_PUBLIC_FIREBASE_MEASUREMENT_ID` (optional)

**Optional / legacy:**

- `JWT_SECRET`, `JWT_EXPIRES_IN` — used in `auth.register.service.ts`
- `NODE_ENV` — set by Next.js

**Cloudinary:** Upload uses hardcoded cloud name `dkch4ilxx` and preset `imdf2pqz` in `src/lib/cloudinary.ts` (no env vars today).

---

## Run locally

### Prerequisites

- Node.js 20+
- PostgreSQL database
- Stripe account (test mode) for payments
- Firebase project for phone auth (registration)

### Install and setup

```bash
git clone <repo-url>
cd monset-shoghl
npm install

# Configure .env (see table above)

# Generate Prisma client and push schema
npx prisma generate
npx prisma db push

# Seed demo data
npm run seed
```

### Development server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

### Stripe webhook (local)

```bash
stripe listen --forward-to http://localhost:3000/api/stripe/webhook
```

Use the printed webhook signing secret as `STRIPE_WEBHOOK_SECRET`.

---

## Cron job (database reset)

**Purpose:** Re-run `prisma/seed.ts` to reset demo data (configured for Vercel preview/demo, not production).

| Method | Command / config |
|--------|------------------|
| **Vercel** | `vercel.json` — daily `GET /api/cron/reset` at `0 3 * * *` with `Authorization: Bearer ${CRON_SECRET}` |
| **Manual script** | `npm run cron` → `tsx scripts/reset-cron.ts` |
| **HTTP** | `curl -H "Authorization: Bearer $CRON_SECRET" https://<host>/api/cron/reset` |

---

## Deployment (Vercel + Neon)

1. **Neon:** Create a project; copy the **pooled** `DATABASE_URL` into Vercel environment variables.
2. **Vercel:** Import the Git repository; framework preset Next.js.
3. Set all env vars from the table above for Production (and Preview if needed).
4. **Build:** `prisma generate` runs via postinstall / build — ensure `npx prisma generate` succeeds (schema outputs to `generated/prisma`).
5. **Migrations:** Use `prisma db push` or migrate deploy in CI for schema sync.
6. **Stripe:** Add production webhook endpoint `https://<domain>/api/stripe/webhook` for `checkout.session.completed`.
7. **Cron:** Enable Vercel Cron; set `CRON_SECRET` in project settings (must match `vercel.json` header substitution).

---

## Scripts

| Command | Description |
|---------|-------------|
| `npm run dev` | Start dev server |
| `npm run build` | Production build |
| `npm run start` | Start production server |
| `npm run lint` | ESLint |
| `npm run seed` | Run `prisma/seed.ts` |
| `npm run cron` | Local cron script (seed reset) |

---

## License

Educational use — see repository maintainers for terms.
