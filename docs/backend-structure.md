# Backend Architecture

Monset Shoghl (منصة شغل) is a Next.js App Router application. Business logic runs in **Server Actions** and **Route Handlers**; persistence goes through a **Prisma 6+ client** on **PostgreSQL** (typically Neon in production).

---

## Folder structure

```
monset-shoghl/
├── prisma/
│   ├── schema.prisma          # Data model (client output: generated/prisma)
│   └── seed.ts                # Demo/reset data
├── generated/prisma/          # Generated Prisma client (@prisma/client output)
├── scripts/
│   └── reset-cron.ts          # Invoked by cron API (runs seed)
├── src/
│   ├── app/
│   │   ├── api/
│   │   │   ├── auth/[...nextauth]/route.ts
│   │   │   ├── stripe/webhook/route.ts
│   │   │   └── cron/reset/route.ts
│   │   ├── (auth)/            # login, register
│   │   ├── (main)/            # public + dashboards
│   │   └── (add-new)/         # /order, /ad creation flows
│   ├── lib/
│   │   ├── actions/           # Server Actions ('use server')
│   │   ├── services/          # Domain / DB logic
│   │   ├── validations/       # Zod schemas
│   │   ├── auth.ts            # NextAuth instance + providers
│   │   ├── auth.config.ts     # JWT/session callbacks
│   │   ├── prisma.ts          # PrismaClient singleton + pg adapter
│   │   ├── cloudinary.ts      # Client-side upload helper
│   │   ├── firebase.ts        # Phone OTP (registration)
│   │   └── logger.ts
│   ├── components/            # React UI (calls actions)
│   ├── redux/                 # Client UI state (registration, worker UI)
│   ├── constants/enums.ts     # Routes, registration steps
│   ├── dictionaries/ar.json   # Arabic copy
│   └── proxy.ts               # Next.js 16 proxy (middleware successor)
└── vercel.json                # Cron schedule for DB reset
```

| Layer | Role |
|-------|------|
| **Pages / components** | Render UI; call Server Actions or import services in Server Components |
| **`src/lib/actions/`** | Auth checks, Zod validation, `revalidatePath`, thin orchestration |
| **`src/lib/services/`** | Transactions, Prisma queries, side effects (notifications, wallet) |
| **`src/lib/prisma.ts`** | Single `PrismaClient` with `@prisma/adapter-pg` |
| **`prisma/schema.prisma`** | Source of truth for tables and enums |

---

## Server Actions → Services → Prisma

```mermaid
flowchart LR
  UI[React Page / Client Component]
  SA[Server Action src/lib/actions/*.ts]
  SVC[Service src/lib/services/*.service.ts]
  DB[(PostgreSQL via Prisma)]

  UI -->|form submit / useTransition| SA
  SA -->|auth + Zod| SA
  SA --> SVC
  SVC --> DB
  SVC -->|NotificationService.create| DB
  SA -->|revalidatePath| UI
```

**Example — accept proposal**

1. `ProposalActions` UI calls `acceptProposalAction(proposalId, orderId, customerId)`.
2. Action verifies `auth()` and `session.user.id === customerId`.
3. `proposal.service.acceptProposal()` runs a Prisma transaction: set proposal `ACCEPTED`, order `IN_PROGRESS` + `acceptedProposalId`, reject other proposals, create `Notification` rows.
4. Action `revalidatePath` for customer order pages.

**Example — payment**

1. `initiatePaymentAction(orderId)` → `payment.service.createPaymentAndCheckoutSession()` → Stripe Checkout URL → `redirect(url)`.
2. Stripe calls `POST /api/stripe/webhook` → `payment.service.handleCheckoutCompleted()` → updates `Payment`, closes `Order`, `creditWallet`, `NotificationService.create`.

Some actions call `prisma` directly (e.g. `worker.ts` for verification deduplication); most go through services.

---

## Authentication flow

### 1. `src/lib/auth.ts`

- Exports `handlers`, `auth`, `signIn`, `signOut` from **NextAuth v5** (`next-auth@5.0.0-beta.30`).
- Merges `authConfig` with a **Credentials** provider.
- `authorize()` delegates to `loginUser()` in `src/lib/services/auth.login.service.ts` (bcrypt password check, returns user id, email, `accountType`, image, `fullName`).

### 2. `src/lib/auth.config.ts`

- **JWT session** (`strategy: 'jwt'`, 30-day `maxAge`).
- `jwt` / `session` callbacks copy `id`, `accountType`, `picture`, `name` into the session.
- Custom `pages.signIn: '/'` (login UI is at `/login` but NextAuth default sign-in page is root).

### 3. `src/proxy.ts` (route protection)

- Next.js 16 **proxy** wraps `NextAuth(authConfig)` and runs on `matcher: ['/((?!api|_next/static|_next/image|favicon.ico).*)']`.
- Currently only redirects unauthenticated users away from paths starting with **`/dashboard`** (legacy matcher). **Real dashboards** live at `/customer-dashboard` and `/worker-dashboard` and are protected in **layouts/pages** via `auth()` + `redirect('/login')`, not in `proxy.ts`.

### 4. Page-level protection

| Area | Enforcement |
|------|-------------|
| Customer profile layout | `getMyCustomerProfileAction()` → `redirect('/login')` |
| Worker profile layout | `getWorkerProfileAction()` → `redirect('/login')` |
| Customer order detail | `accountType === 'CUSTOMER'` + owner check |
| Worker order detail | `accountType === 'WORKER'` |
| Messages | `auth()` required |
| Public order `/orders/[id]` | Redirects logged-in users to role-specific dashboard order URL |

### 5. Registration auth

- Phone OTP: **Firebase Auth** (`src/lib/firebase.ts`, `RecaptchaVerifier` in register steps).
- After `registerUserAction`, `signIn('credentials', { email, password, redirect: false })` establishes the session.
- `auth.register.service.ts` exposes JWT helpers (`JWT_SECRET`, `JWT_EXPIRES_IN`) for legacy/auxiliary flows.

### 6. API route

- `src/app/api/auth/[...nextauth]/route.ts` re-exports `handlers` as `GET` / `POST`.

---

## PrismaClient singleton (`src/lib/prisma.ts`)

```ts
import { Pool } from 'pg';
import { PrismaPg } from '@prisma/adapter-pg';
import * as client from '../../generated/prisma/client';

const pool = new Pool({ connectionString: process.env.DATABASE_URL });
const adapter = new PrismaPg(pool);

const prismaClientSingleton = () => new client.PrismaClient({ adapter });

const prisma = globalThis.prismaGlobal ?? prismaClientSingleton();
export { prisma, client };

if (process.env.NODE_ENV !== 'production') globalThis.prismaGlobal = prisma;
```

- Uses the **driver adapter** pattern (Prisma 7 + `pg` pool) instead of a direct connection string on `PrismaClient` alone.
- **Hot reload:** in non-production, the client is stored on `globalThis.prismaGlobal` to avoid connection exhaustion during `next dev`.
- Re-exports generated enums/types as `client` (e.g. `client.OrderStatus`, `client.NotificationType`).

`schema.prisma` sets:

```prisma
generator client {
  provider = "prisma-client"
  output   = "../generated/prisma"
}
datasource db {
  provider = "postgresql"
}
```

---

## Notification system

**Model:** `Notification` (`id` UUID, `userId`, `type` enum, `title`, `message`, optional `data` JSON, `isRead`, soft `deletedAt`).

**Service:** `src/lib/services/notification.service.ts`

| Method | Use |
|--------|-----|
| `create` | Single user (payments, proposals, messages, etc.) |
| `createBulk` | `createMany` for announcements |
| `getUserNotifications` | Paginated inbox, respects `deletedAt` |
| `getUnreadCount` | Badge counts |
| `markAsRead` / `markAllAsRead` | Read state + `readAt` |
| `delete` | Soft delete |

**Producers (examples)**

- `proposal.service` — `PROPOSAL_SUBMITTED`, `PROPOSAL_ACCEPTED`, `PROPOSAL_REJECTED`
- `payment.service.handleCheckoutCompleted` — `PAYMENT_SUCCEEDED` for customer and worker
- `message.service` — `MESSAGE_RECEIVED` (on new message)
- `review.service` — `REVIEW_RECEIVED`

**Consumers**

- Server Actions in `src/lib/actions/notification.ts`
- Pages: `/customer-dashboard/profile/notifications`, `/worker-dashboard/profile/notifications`

Indexes `(userId, isRead)` and `(userId, createdAt)` support fast inbox queries.

---

## Payment flow (Stripe)

```mermaid
sequenceDiagram
  participant C as Customer browser
  participant SA as initiatePaymentAction
  participant PS as payment.service
  participant ST as Stripe Checkout
  participant WH as /api/stripe/webhook
  participant W as wallet.service

  C->>SA: Pay for order
  SA->>PS: createPaymentAndCheckoutSession
  PS->>PS: upsert Payment PENDING
  PS->>ST: checkout.sessions.create
  SA->>C: redirect(session.url)
  C->>ST: Pay card
  ST->>WH: checkout.session.completed
  WH->>PS: handleCheckoutCompleted
  PS->>PS: Payment SUCCEEDED, Order CLOSED
  PS->>W: creditWallet(workerAmount)
  PS->>PS: NotificationService x2
```

**Details**

- Amount: `order.budget` or accepted proposal `price`; **10% platform fee**; remainder `workerAmount`.
- Metadata on session: `orderId`, `customerId`, `paymentId`.
- Webhook verifies signature with `STRIPE_WEBHOOK_SECRET`.
- Success/cancel URLs use `NEXT_PUBLIC_APP_URL`.
- Local testing (comment in webhook route): `stripe listen --forward-to http://localhost:3000/api/stripe/webhook`

**Wallet:** `wallet.service.creditWallet` records `WalletTransaction` type `CREDIT` linked to `orderId`.

---

## Related integrations

| Integration | Location | Purpose |
|-------------|----------|---------|
| **Cloudinary** | `src/lib/cloudinary.ts` | Unsigned uploads (preset `imdf2pqz`, cloud `dkch4ilxx`) for avatars, ads, attachments |
| **Firebase** | `src/lib/firebase.ts` | Phone verification during registration |
| **Redux Toolkit** | `src/redux/` | Multi-step registration state, worker profile UI cache |

---

## Cron / demo reset

- `vercel.json` schedules `GET /api/cron/reset` daily at 03:00 UTC with `Authorization: Bearer ${CRON_SECRET}`.
- Route runs `runSeed()` → `npx tsx prisma/seed.ts` (full reseed for demo environments).
- Local: `npm run cron` → `tsx scripts/reset-cron.ts`.

**Warning:** Do not enable this cron against production data unless intentional.
