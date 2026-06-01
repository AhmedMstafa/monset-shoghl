# App Router Pages Map

Base path: `src/app/`. Route groups `(auth)`, `(main)`, `(customer)`, `(worker)`, `(add-new)` do not appear in URLs.

Unless noted, pages use the **main layout** (`Header` + `Footer` from `src/app/(main)/layout.tsx`).

---

## Public / marketing

| Route | File | Purpose | Access | Data / services | Main components | Redirects |
|-------|------|---------|--------|-----------------|-----------------|-----------|
| `/` | `(main)/page.tsx` | Landing: hero, quote section, top 4 ads | **public** | `getAllAdsAction` → `AdService.getAllAds` | `HeroSection`, `QuoteSection`, `ServiceCard` | — |
| `/ads` | `(main)/ads/page.tsx` | Browse all worker ads | **public** | `getAllAdsAction`, `getCategoriesAction`; `auth()` for UI only | `AdsClient` | — |
| `/ads/[id]` | `(main)/ads/[id]/page.tsx` | Ad detail + similar ads | **public** | `getAdDetailsAction`, `getSimilarAdsAction`, `auth()` | `AdImagesSlider`, `SimilarAds`, `StartConversationButton` | `notFound` if invalid ad; login link for guests |
| `/orders` | `(main)/orders/page.tsx` | Public order marketplace | **public** | `getPublicOrdersAction`; `prisma.skill.findMany` | `OrdersClient` | — |
| `/orders/[id]` | `(main)/orders/[id]/page.tsx` | Public order detail | **public** | `OrderService.findOrderById`, `auth()` | Inline layout (share, skills, proposals count) | Logged-in **worker** → `/worker-dashboard/orders/[id]`; **customer** → `/customer-dashboard/orders/[id]` |
| `/workers` | `(main)/workers/page.tsx` | Worker directory with filters | **public** | Client: `getAllWorkersAction`, `getAllLookupsAction` | `Breadcrumb`, filters, worker cards | — |
| `/workers/[id]` | `(main)/workers/[id]/page.tsx` | Public worker profile | **public** | Client: `getWorkerDetailByIdAction`, `getAllAdsAction` | `TopActionNavbar`, `StartConversationButton`, `QRCodeModal` | — |
| `/categories` | `(main)/categories/page.tsx` | Service categories showcase | **public** | None (static array in page) | `Breadcrumb`, category cards | — |
| `/articles` | `(main)/articles/page.tsx` | Blog listing | **public** | Hardcoded `articles` array | `Breadcrumb`, search UI (non-functional) | — |
| `/faq` | `(main)/faq/page.tsx` | FAQ accordion | **public** | `dictionaries/ar.json` → `faqPage.faqs` | `Breadcrumb` | — |
| `/help` | `(main)/help/page.tsx` | Help center | **public** | `dictionaries/ar.json` → `helpPage` | `Breadcrumb`, category cards | — |
| `/partners` | `(main)/partners/page.tsx` | External freelance platform links | **public** | `dictionaries/ar.json` → `partnersPage` | `Breadcrumb` | CTA `href="/contact"` (no `/contact` route) |
| `/become-partner` | `(main)/become-partner/page.tsx` | Partner application marketing + form | **public** | Dictionary copy only | Form (no submit handler) | — |
| `/contact-us` | `(main)/contact-us/page.tsx` | Contact methods | **public** | `dictionaries/ar.json` | `Breadcrumb` | — |
| `/guarantee` | `(main)/guarantee/page.tsx` | Rights / guarantee info | **public** | `dictionaries/ar.json` | `Breadcrumb` | — |
| `/terms-of-use` | `(main)/terms-of-use/page.tsx` | Terms of use | **public** | `dictionaries/ar.json` | `Breadcrumb` | — |

---

## Authentication

| Route | File | Purpose | Access | Data / services | Main components | Redirects |
|-------|------|---------|--------|-----------------|-----------------|-----------|
| `/login` | `(auth)/login/page.tsx` | Email + password login | **public** | `loginUserAction` | Register form components (`Form`, `FormInput`, …) | Client navigates on success |
| `/register` | `(auth)/register/page.tsx` | Multi-step registration | **public** | `registerUserAction`, `checkPhoneAvailability`, `checkEmailAvailability`, `getAllLookupsAction`; Firebase OTP | `StepRenderer`, `ProgressBar` | Steps via `?step=` query param |

**Layout:** `(auth)/layout.tsx` — minimal auth shell (no main header).

---

## Create flows (`(add-new)` layout: footer + progress bar only)

| Route | File | Purpose | Access | Data / services | Main components | Redirects |
|-------|------|---------|--------|-----------------|-----------------|-----------|
| `/order` | `(add-new)/order/page.tsx` | Post a new customer order | **public** (form uses `createOrderAction` → requires customer session) | `prisma.skill.findMany`; submit: `createOrderAction` | `AddOrderForm` | Action returns unauthorized if not customer |
| `/ad` | `(add-new)/ad/page.tsx` | Post a new worker ad | **public** (submit requires worker) | `prisma.category.findMany`; submit: `createAdAction` | `AddAdForm` | Action returns unauthorized if not worker |

---

## Customer dashboard

Profile routes share `(profile)/profile/layout.tsx`: loads `getMyCustomerProfileAction`, `redirect('/login')` if fail; sidebar + `CustomerReduxInitializer`.

| Route | File | Purpose | Access | Data / services | Main components | Redirects |
|-------|------|---------|--------|-----------------|-----------------|-----------|
| `/customer-dashboard/profile` | `.../profile/page.tsx` | Profile overview | **customer** | `getMyCustomerProfileAction` | Profile summary UI | → `/login` if no data |
| `/customer-dashboard/profile/edit` | `.../profile/edit/page.tsx` | Edit profile | **customer** | `getMyCustomerProfileAction`, `updateCustomerProfileAction` | `EditProfileForm` (customer mode) | → `/login` |
| `/customer-dashboard/profile/orders` | `.../profile/orders/page.tsx` | Orders by status tabs | **customer** | `getCustomerOrdersByStatusAction` ×3 | `CustomerOrdersTabs` | — |
| `/customer-dashboard/profile/orders/[id]/edit` | `.../orders/[id]/edit/page.tsx` | Edit order | **customer** | `getAllLookupsAction`; `updateOrderAction` | `EditOrderForm` | → `/customer-dashboard/requests` if lookups fail |
| `/customer-dashboard/profile/notifications` | `.../notifications/page.tsx` | Notifications inbox | **authenticated** | `getMyNotificationsAction` | Notifications list UI | → `/login` if no session |
| `/customer-dashboard/orders/[id]` | `.../orders/[id]/page.tsx` | Order detail: proposals, pay, review | **customer** | `OrderService.findOrderById`, `ProposalService.getOrderProposals`, `DeliveryService.getDeliveryByOrderId`, `getPaymentByOrderId`, `getReviewForOrder`; actions: proposals, payment, review | `OrderActions`, `ProposalActions`, `ReviewForm` | → `/login`; not owner → `/customer-dashboard/orders` |
| `/customer-dashboard/orders/[id]/payment` | `.../orders/[id]/payment/page.tsx` | Payment summary before Stripe | **customer** | `OrderService.findOrderById`, `getPaymentByOrderId`; `initiatePaymentAction` | Payment UI | → `/login`; wrong owner → orders list; already paid → order detail |

**Note:** There is no `page.tsx` at `/customer-dashboard/orders` (list only under profile). Public list uses `/orders`.

---

## Worker dashboard

Profile routes share `worker-dashboard/profile/layout.tsx`: `getWorkerProfileAction`, `redirect('/login')` on failure.

| Route | File | Purpose | Access | Data / services | Main components | Redirects |
|-------|------|---------|--------|-----------------|-----------------|-----------|
| `/worker-dashboard/profile` | `.../profile/page.tsx` | Worker profile overview | **worker** | `getWorkerProfileAction` | Profile sections, stats | → `/login` |
| `/worker-dashboard/profile/edit` | `.../profile/edit/page.tsx` | Edit worker profile | **worker** | `getWorkerProfileAction`, `getAllLookupsAction`, `updateWorkerProfileAction` | `EditProfileForm` (worker) | → `/login` |
| `/worker-dashboard/profile/ads` | `.../profile/ads/page.tsx` | My ads | **worker** | `getMyAdsAction` (client/page checks session) | Ads management UI | → `/login` |
| `/worker-dashboard/profile/proposals` | `.../profile/proposals/page.tsx` | My proposals by order status | **worker** | `getWorkerProposalsAction` | `WorkerProposalsTabs` | → `/login` |
| `/worker-dashboard/profile/wallet` | `.../profile/wallet/page.tsx` | Wallet balance & history | **worker** | `getWalletAction` | Wallet UI | → `/login` |
| `/worker-dashboard/profile/notifications` | `.../notifications/page.tsx` | Notifications | **authenticated** | `getMyNotificationsAction` | Notifications UI | → `/login` |
| `/worker-dashboard/orders/[id]` | `.../orders/[id]/page.tsx` | Order detail: propose, deliver | **worker** | Same order/proposal/delivery/payment services as customer view | `WorkerProposalForm`, `DeliveryForm` | → `/login` |

---

## Authenticated (any role)

| Route | File | Purpose | Access | Data / services | Main components | Redirects |
|-------|------|---------|--------|-----------------|-----------------|-----------|
| `/messages` | `(main)/messages/page.tsx` | Chat inbox | **authenticated** | `message.service.getUserConversations` (server); client: message actions | `MessagesClient` | → `/login` |

---

## API routes (reference)

| Route | Methods | Purpose |
|-------|---------|---------|
| `/api/auth/*` | GET, POST | NextAuth |
| `/api/stripe/webhook` | POST | Stripe payment completion |
| `/api/cron/reset` | GET | Secured DB reseed |

---

## Access control summary

| Level | Mechanism |
|-------|-----------|
| **public** | No `auth()` or optional session for UI only |
| **authenticated** | `auth()` + `redirect('/login')` |
| **customer** | `session.user.accountType === 'CUSTOMER'` in action or page |
| **worker** | `session.user.accountType === 'WORKER'` |
| **admin** | Not implemented |

---

## Broken / missing routes referenced in UI

| Link | Issue |
|------|--------|
| `/share/customer/[id]`, `/share/worker/[id]` | Used in `TopActionNavbar`; no app routes |
| `/customer-dashboard/settings` | Linked from customer navbar |
| `/contact` | Linked from partners page; actual route is `/contact-us` |
| `/home` | Customer profile back link |
| `/worker-dashboard/orders` | Breadcrumb on worker order page; no index `page.tsx` |
| `/my-ads` | Used in `revalidatePath` from ad actions |
