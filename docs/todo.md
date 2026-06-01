# Project TODO (codebase-derived)

Status as of the current repository. Priorities reflect user impact and gaps between schema/UI and real functionality.

---

## High priority

| Item | Status | Notes |
|------|--------|-------|
| Route protection via `src/proxy.ts` | 🔄 Partial | Proxy only guards `/dashboard`; dashboards use `/customer-dashboard` and `/worker-dashboard` — protection is page/layout-level only |
| `updateOrderAction` / `deleteOrderAction` / `toggleOrderAction` session checks | 🔄 Partial | Actions trust `customerId` from client; should verify `auth()` inside the action |
| Admin role (`AccountType.ADMIN`) | ❌ Missing | Enum in Prisma; no admin UI, actions, or routes |
| Partner application form (`/become-partner`) | ❌ Missing | UI only; `onSubmit` prevents default — no Server Action or DB model |
| Articles CMS (`/articles`) | ❌ Placeholder | Hardcoded `articles` array in `src/app/(main)/articles/page.tsx` — no DB or API |
| Stripe payout / withdraw from wallet | ❌ Missing | Wallet credits on payment; no withdrawal or Stripe Connect flow |

---

## Medium priority

| Item | Status | Notes |
|------|--------|-------|
| Help center (`/help`) | 🔄 Partial | Static categories/articles from `dictionaries/ar.json`; search and article pages not wired |
| FAQ (`/faq`) | 🔄 Partial | Copy from dictionary only; no CMS or admin edit |
| Categories browse (`/categories`) | 🔄 Partial | Static icon grid; not linked to `Category` / `Skill` tables from Prisma |
| Partners page (`/partners`) | 🔄 Partial | External platform links from dictionary; CTA links to `/contact` (route is `/contact-us`) |
| Contact us (`/contact-us`) | 🔄 Partial | Marketing UI; form does not persist or send email |
| Worker `categoryId` on profile | 🔄 Partial | `updateWorkerProfileAction` accepts `categoryId` but `WorkerProfile` schema has no `categoryId` field (ads use `Category`) |
| Order edit redirect typo | 🔄 Partial | `profile/orders/[id]/edit` redirects to `/customer-dashboard/requests` on lookup failure (route may not exist) |
| Real-time messaging | ❌ Missing | Polling/refetch only; no WebSocket or Firebase listeners |
| Worker-to-customer reviews | ❌ Missing | `ReviewType.WORKER_TO_CUSTOMER` in schema; only customer creates reviews in `review.service` |
| Ad moderation (`AD_APPROVED` / `AD_REJECTED`) | ❌ Missing | Notification types exist; no approval workflow in `ad.service` |
| Email notifications | ❌ Missing | In-app notifications only |

---

## Low priority

| Item | Status | Notes |
|------|--------|-------|
| i18n / English locale | 🔄 Partial | `Languages.ENGLISH` in enums; UI is Arabic (`dictionaries/ar.json`) |
| Cloudinary env-based config | 💡 Suggested | Cloud name and upload preset are hardcoded in `src/lib/cloudinary.ts` |
| `revalidatePath('/my-ads')` | 💡 Suggested | Ad actions revalidate `/my-ads` but worker ads page is `/worker-dashboard/profile/ads` |
| Share routes (`/share/customer/:id`, `/share/worker/:id`) | ❌ Missing | Linked from profile navbar; no `src/app/share` routes found |
| `Routs.PROJECTS`, `REQUEST_A_QUOTE` | ❌ Missing | Enum entries without matching pages |
| Report model in old ERD | ✅ N/A removed | Legacy diagram had `Report`; not in current schema |
| Tests (unit/e2e) | ❌ Missing | No test suite in repo |
| API rate limiting | ❌ Missing | Public actions (`getPublicOrdersAction`, `getAllAdsAction`) unthrottled |

---

## Completed features ✅

| Feature | Implementation |
|---------|----------------|
| User registration (customer / worker individual / worker company) | `registerUserAction`, multi-step UI, Firebase phone OTP |
| Credentials login / logout | `loginUserAction`, `logoutAction`, NextAuth JWT |
| Customer profile CRUD | `customer.ts` actions + profile layout |
| Worker profile CRUD (skills, languages, badges, certs, external links) | `worker.ts` + `worker-details.service` |
| Orders marketplace (public list + detail) | `/orders`, `/orders/[id]`, `order.service` |
| Customer order management | Dashboard orders, edit, pause/close/delete |
| Proposals (create, accept, reject, cancel) | `proposal.service` + notifications |
| Order delivery submission | `delivery.service`, `createDeliveryAction` |
| Reviews (customer → worker) | `review.service`, `ReviewForm` |
| Ads (create, list, detail, similar, categories) | `ad.service`, `/ads`, `/ad` |
| Payments (Stripe Checkout + webhook) | `payment.service`, webhook route |
| Worker wallet + transactions | `wallet.service`, `/worker-dashboard/profile/wallet` |
| In-app notifications | `notification.service` + dashboard pages |
| Messaging (1:1 conversations) | `message.service`, `/messages` |
| Lookup data for forms | `getAllLookupsAction` |
| Landing page with featured ads | `/`, `getAllAdsAction` |
| Workers directory + public profile | `/workers`, `/workers/[id]` |
| Static legal / trust pages | `/terms-of-use`, `/guarantee` |
| Prisma seed + Vercel cron reset | `prisma/seed.ts`, `vercel.json`, `/api/cron/reset` |
| File uploads | Cloudinary from client components |
| Redux client state | Registration + worker UI slices |

---

## Suggested improvements 💡

1. **Centralize auth guards** — Extend `src/proxy.ts` to match `customer-dashboard` and `worker-dashboard` prefixes and `accountType`.
2. **Harden order mutations** — Always derive `customerId` from `session.user.id` inside order actions.
3. **CMS or markdown** — Back articles/help/FAQ with MDX or a simple `Content` Prisma model.
4. **Stripe Connect** — Pay workers outside platform balance for production marketplace use.
5. **Environment-based Cloudinary** — Move `CLOUD_NAME` / `UPLOAD_PRESET` to env vars.
6. **Observability** — Structured logging and error tracking (Sentry) on webhook and payment paths.
7. **Remove or implement cron reset** — Gate demo cron to preview deployments only.
