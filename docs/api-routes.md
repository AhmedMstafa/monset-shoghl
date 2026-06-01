# Server Actions API Reference

All server actions live under `src/lib/actions/` and are marked with `'use server'`. They return `ActionResponse<T>` from `src/types/api.ts`:

```ts
type ActionResponse<T = any> = {
  success: boolean;
  data?: T;
  message?: string;
  errors?: Record<string, string[] | string | undefined>;
};
```

**Access legend:** `public` = no session required; `authenticated` = any logged-in user; `customer` / `worker` = `session.user.accountType` must match.

---

## `register.ts`

### `registerUserAction`

| | |
|---|---|
| **Description** | Validates registration payload, creates `User` plus `WorkerProfile` / `CustomerProfile` / `CompanyDetails`, seeds skills, sub-skills, and portfolio images, then signs in via NextAuth credentials. |
| **Input** | `input: MasterRegistrationInput` (`src/lib/validations/auth.ts`) — phone, email, password, `accountType`, `entityType`, `location`, optional `skills`, `subSkills`, `portfolioImages`, and one of `workerProfile`, `companyDetails`, or `customerProfile`. |
| **Return** | `Promise<ActionResponse>` (no typed `data` on success) |
| **Services** | `user.service` (`isUserExist`, `createUser`), `worker.service` (`createWorker`), `customer.service` (`createCustomer`), `company.service` (`createCompany`), `worker-details.service` (`createWorkerProfileDetail`), `portfolio-image.service` (`createPortfolioImage`), `auth` (`signIn`) |
| **Access** | **public** |

### `checkPhoneAvailability`

| | |
|---|---|
| **Description** | Checks whether a phone number is already registered. |
| **Input** | `phone: string` |
| **Return** | `Promise<{ exists: boolean; message?: string \| null; error?: string }>` (not `ActionResponse`) |
| **Services** | `user.service` (`isUserExist`) |
| **Access** | **public** |

### `checkEmailAvailability`

| | |
|---|---|
| **Description** | Checks whether an email is already registered. |
| **Input** | `email: string` |
| **Return** | `Promise<{ exists: boolean; message?: string \| null; error?: string }>` |
| **Services** | `user.service` (`isUserExist`) |
| **Access** | **public** |

---

## `login.ts`

### `loginUserAction`

| | |
|---|---|
| **Description** | Signs in with email or phone + password via NextAuth credentials provider. |
| **Input** | `formData: { email?: string; phone?: string; password: string }` |
| **Return** | `Promise<ActionResponse>` |
| **Services** | `auth` (`signIn` → `auth.login.service` `loginUser` inside `authorize`) |
| **Access** | **public** |

### `logoutAction`

| | |
|---|---|
| **Description** | Signs out and redirects (default `/login`). |
| **Input** | `route?: string` |
| **Return** | `Promise<void>` (redirect) |
| **Services** | `auth` (`signOut`) |
| **Access** | **authenticated** (callable by anyone who can invoke the action; no explicit session check) |

---

## `user.ts`

### `toggleAvailabilityAction`

| | |
|---|---|
| **Description** | Sets `User.isOnline` for the current session user and revalidates the profile path. |
| **Input** | `isOnlineValue: boolean` |
| **Return** | `Promise<ActionResponse>` with `data` = updated user |
| **Services** | `user.service` (`updateUser`) |
| **Access** | **authenticated** (customer or worker) |

---

## `customer.ts`

### `getMyCustomerProfileAction`

| | |
|---|---|
| **Description** | Loads the logged-in customer's profile and linked user fields. |
| **Input** | none |
| **Return** | `Promise<ActionResponse<{ firstName, lastName, gender, nationality, country, city, district, nationalId, socialLinks, completionRate, user: { email, phone, image, isOnline } }>>` |
| **Services** | `customer.service` (`findCustomerById`) |
| **Access** | **customer** |

### `updateCustomerProfileAction`

| | |
|---|---|
| **Description** | Updates customer profile and `User.fullName`. |
| **Input** | `data: UpdateCustomerProfileInput` (`src/lib/validations/customer.validator.ts`) |
| **Return** | `Promise<ActionResponse>` |
| **Services** | `user.service` (`updateUser`), `customer.service` (`updateCustomer`) |
| **Access** | **customer** |

### `saveCustomerImageAction`

| | |
|---|---|
| **Description** | Saves Cloudinary URL to `User.image`. |
| **Input** | `imageUrl: string` (must start with `http`) |
| **Return** | `Promise<ActionResponse>` |
| **Services** | `user.service` (`updateUser`) |
| **Access** | **customer** |

### `deactivateMyAccountAction`

| | |
|---|---|
| **Description** | Soft-deletes/deactivates the customer account. |
| **Input** | none |
| **Return** | `Promise<ActionResponse>` |
| **Services** | `customer.service` (`softDeleteCustomer`) |
| **Access** | **customer** |

---

## `worker.ts`

### `getWorkerProfileAction`

| | |
|---|---|
| **Description** | Full worker profile for the session user (`WorkerDetail`). |
| **Input** | none |
| **Return** | `Promise<ActionResponse<WorkerDetail>>` |
| **Services** | `worker.service` (`findWorkerById`) |
| **Access** | **worker** |

### `updateWorkerProfileAction`

| | |
|---|---|
| **Description** | Updates worker core fields, syncs skills/languages/badges/certifications/external profiles via `WorkerProfileDetail`, recalculates completion rate. Uses `prisma` directly for some verification rows. |
| **Input** | `formData` with `firstName`, `lastName`, `gender`, `jobTitle`, `categoryId?`, `nationality`, `country`, `city`, `district?`, `nationalId?`, `bio?`, optional arrays: `skills`, `certifications`, `languages`, `badges`, `externalProfiles` |
| **Return** | `Promise<ActionResponse>` |
| **Services** | `user.service`, `worker.service`, `worker-details.service`, `external-profile.service`, `verification.service`, `prisma` (direct) |
| **Access** | **authenticated** (session required; not restricted to `WORKER` in code — intended for workers) |

### `saveWorkerImageAction`

| | |
|---|---|
| **Description** | Saves avatar URL and recalculates profile completion. |
| **Input** | `imageUrl: string` |
| **Return** | `Promise<ActionResponse>` |
| **Services** | `user.service`, `worker.service` (`recalculateWorkerCompletion`) |
| **Access** | **worker** |

### `getAllWorkersAction`

| | |
|---|---|
| **Description** | Lists active workers for the public directory. |
| **Input** | none |
| **Return** | `Promise<ActionResponse>` |
| **Services** | `worker.service` (`getAllActiveWorkers`) |
| **Access** | **public** |

### `getWorkerDetailByIdAction`

| | |
|---|---|
| **Description** | Public worker profile by ID, merged with review averages. |
| **Input** | `workerId: number` |
| **Return** | `Promise<ActionResponse>` (worker + `ratingQuality`, `reviewsList`) |
| **Services** | `worker.service` (`findWorkerById`), `review.service` (`getReviewsForWorker`) |
| **Access** | **public** |

---

## `order.ts`

### `createOrderAction`

| | |
|---|---|
| **Description** | Creates an order for the logged-in customer. |
| **Input** | `data: CreateOrderInput` (`src/lib/validations/order.validator.ts`) |
| **Return** | `Promise<ActionResponse>` |
| **Services** | `order.service` (`createOrder`) |
| **Access** | **customer** |

### `updateOrderAction`

| | |
|---|---|
| **Description** | Updates an order; validates with `updateOrderSchema`. **No session check in action** — caller must pass correct `customerId`. |
| **Input** | `orderId: number`, `customerId: number`, `data: UpdateOrderInput` |
| **Return** | `Promise<ActionResponse>` |
| **Services** | `order.service` (`updateOrder`) |
| **Access** | **customer** (enforced by pages, not inside action) |

### `getCustomerOrdersAction`

| | |
|---|---|
| **Description** | All orders for the session customer. |
| **Input** | none |
| **Return** | `Promise<ActionResponse>` |
| **Services** | `order.service` (`findCustomerOrders`) |
| **Access** | **customer** |

### `getCustomerOrdersByStatusAction`

| | |
|---|---|
| **Description** | Customer orders filtered by status tab. |
| **Input** | `status?: 'IN_PROGRESS' \| 'OPEN' \| 'CLOSED'` |
| **Return** | `Promise<ActionResponse>` |
| **Services** | `order.service` (`findCustomerOrdersByStatus`) |
| **Access** | **customer** |

### `getPublicOrdersAction`

| | |
|---|---|
| **Description** | All non-deleted public orders (marketplace listing). |
| **Input** | none |
| **Return** | `Promise<ActionResponse>` |
| **Services** | `order.service` (`findAllOrders`) |
| **Access** | **public** |

### `deleteOrderAction`

| | |
|---|---|
| **Description** | Soft-deletes an order. **No session check** — uses passed `customerId`. |
| **Input** | `orderId: number`, `customerId: number` |
| **Return** | `Promise<void>` |
| **Services** | `order.service` (`deleteOrder`) |
| **Access** | **customer** (caller-enforced) |

### `toggleOrderAction`

| | |
|---|---|
| **Description** | Toggles order between `PAUSED` and `OPEN`. |
| **Input** | `orderId: number`, `customerId: number`, `currentStatus: OrderStatus` |
| **Return** | `Promise<void>` |
| **Services** | `order.service` (`toggleOrderStatus`) |
| **Access** | **customer** (caller-enforced) |

### `closeOrderAction`

| | |
|---|---|
| **Description** | Closes an order. |
| **Input** | `orderId: number`, `customerId: number` |
| **Return** | `Promise<ActionResponse>` |
| **Services** | `order.service` (`closeOrder`) |
| **Access** | **customer** (caller-enforced) |

---

## `proposal.ts`

### `acceptProposalAction`

| | |
|---|---|
| **Description** | Customer accepts a proposal; moves order to in-progress and rejects other pending proposals. |
| **Input** | `proposalId: number`, `orderId: number`, `customerId: number` |
| **Return** | `Promise<ActionResponse>` |
| **Services** | `proposal.service` (`acceptProposal`) |
| **Access** | **customer** (`session.user.id` must equal `customerId`) |

### `rejectProposalAction`

| | |
|---|---|
| **Description** | Customer rejects a proposal. |
| **Input** | `proposalId: number`, `orderId: number`, `customerId: number` |
| **Return** | `Promise<ActionResponse>` |
| **Services** | `proposal.service` (`rejectProposal`) |
| **Access** | **customer** |

### `createProposalAction`

| | |
|---|---|
| **Description** | Worker submits a proposal on an open order. |
| **Input** | `orderId: number`, `workerId: number`, `data: CreateProposalInput` |
| **Return** | `Promise<ActionResponse>` |
| **Services** | `proposal.service` (`createProposal`) |
| **Access** | **worker** (`session.user.id` must equal `workerId`) |

### `cancelProposalAction`

| | |
|---|---|
| **Description** | Worker cancels their own proposal. |
| **Input** | `proposalId: number` |
| **Return** | `Promise<ActionResponse>` |
| **Services** | `proposal.service` (`cancelProposal`) |
| **Access** | **worker** |

### `getWorkerProposalsAction`

| | |
|---|---|
| **Description** | Worker's proposals grouped by related order status (`IN_PROGRESS`, `OPEN` mapped from `PENDING`, `CLOSED`). |
| **Input** | `orderStatus?: string` |
| **Return** | `Promise<ActionResponse>` |
| **Services** | `proposal.service` (`findWorkerProposalsByOrderStatus`) |
| **Access** | **worker** |

---

## `payment.ts`

### `initiatePaymentAction`

| | |
|---|---|
| **Description** | Creates Stripe Checkout session and **redirects** to Stripe (not a JSON response). |
| **Input** | `orderId: number` |
| **Return** | `never` (redirect) |
| **Services** | `payment.service` (`createPaymentAndCheckoutSession`) |
| **Access** | **customer** (redirects to `/login` if not customer) |

### `getPaymentAction`

| | |
|---|---|
| **Description** | Fetches `Payment` row for an order. |
| **Input** | `orderId: number` |
| **Return** | `Promise<ActionResponse>` |
| **Services** | `payment.service` (`getPaymentByOrderId`) |
| **Access** | **authenticated** |

---

## `ad.ts`

### `createAdAction`

| | |
|---|---|
| **Description** | Worker creates an ad with optional attachments. |
| **Input** | `formData: CreateAdWithAttachmentsInput` |
| **Return** | `Promise<ActionResponse>` |
| **Services** | `ad.service` (`AdService.create`, `AdService.addAttachment`) |
| **Access** | **worker** |

### `updateAdAction`

| | |
|---|---|
| **Description** | Updates ad owned by session worker. |
| **Input** | `adId: number`, `formData: UpdateAdInput` |
| **Return** | `Promise<ActionResponse>` |
| **Services** | `ad.service` (`AdService.update`) |
| **Access** | **authenticated** (any logged-in user; service enforces worker ownership) |

### `deleteAdAction`

| | |
|---|---|
| **Description** | Soft-deletes ad. |
| **Input** | `adId: number` |
| **Return** | `Promise<ActionResponse>` |
| **Services** | `ad.service` (`AdService.softDelete`) |
| **Access** | **authenticated** |

### `getAllAdsAction`

| | |
|---|---|
| **Description** | Active ads for listings. |
| **Input** | none |
| **Return** | `Promise<ActionResponse>` |
| **Services** | `ad.service` (`AdService.getAllAds`) |
| **Access** | **public** |

### `getMyAdsAction`

| | |
|---|---|
| **Description** | Current worker's ads. |
| **Input** | none |
| **Return** | `Promise<ActionResponse>` |
| **Services** | `ad.service` (`AdService.getMyAds`) |
| **Access** | **worker** |

### `getAdDetailsAction`

| | |
|---|---|
| **Description** | Single ad with worker and attachments. |
| **Input** | `adId: number` |
| **Return** | `Promise<ActionResponse>` |
| **Services** | `ad.service` (`AdService.getAdById`) |
| **Access** | **public** |

### `getSimilarAdsAction`

| | |
|---|---|
| **Description** | Other ads in the same category. |
| **Input** | `categoryId: number`, `excludeId: number` |
| **Return** | `Promise<ActionResponse>` |
| **Services** | `ad.service` (`AdService.getSimilarAds`) |
| **Access** | **public** |

### `getCategoriesAction`

| | |
|---|---|
| **Description** | All ad categories. |
| **Input** | none |
| **Return** | `Promise<ActionResponse>` |
| **Services** | `ad.service` (`AdService.getCategories`) |
| **Access** | **public** |

---

## `review.ts`

### `createReviewAction`

| | |
|---|---|
| **Description** | Customer posts `CUSTOMER_TO_WORKER` review after order completion. |
| **Input** | `orderId: number`, `data: { rating: number; comment?: string }` |
| **Return** | `Promise<ActionResponse>` |
| **Services** | `review.service` (`createReview`) |
| **Access** | **customer** |

### `getReviewForOrderAction`

| | |
|---|---|
| **Description** | Review for an order if it exists. |
| **Input** | `orderId: number` |
| **Return** | `Promise<ActionResponse>` |
| **Services** | `review.service` (`getReviewForOrder`) |
| **Access** | **authenticated** |

---

## `wallet.ts`

### `getWalletAction`

| | |
|---|---|
| **Description** | Worker wallet balance and transactions. |
| **Input** | none |
| **Return** | `Promise<ActionResponse>` |
| **Services** | `wallet.service` (`getWalletByWorkerId`) |
| **Access** | **worker** |

---

## `message.ts`

### `getConversationsAction`

| | |
|---|---|
| **Description** | Inbox list for current user. |
| **Input** | none |
| **Return** | `Promise<ActionResponse>` |
| **Services** | `message.service` (`getUserConversations`) |
| **Access** | **authenticated** |

### `getMessagesAction`

| | |
|---|---|
| **Description** | Messages in a conversation (participant check in service). |
| **Input** | `conversationId: number` |
| **Return** | `Promise<ActionResponse>` |
| **Services** | `message.service` (`getConversationMessages`) |
| **Access** | **authenticated** |

### `sendMessageAction`

| | |
|---|---|
| **Description** | Sends a message in an existing conversation. |
| **Input** | `conversationId: number`, `formData: { content: string }` |
| **Return** | `Promise<ActionResponse>` |
| **Services** | `message.service` (`sendMessage`) |
| **Access** | **authenticated** |

### `startConversationAction`

| | |
|---|---|
| **Description** | Creates or reuses a 1:1 conversation and sends the first message. |
| **Input** | `formData: { recipientId: number; content: string }` |
| **Return** | `Promise<ActionResponse<{ conversationId: number }>>` |
| **Services** | `message.service` (`getOrCreateConversation`, `sendMessage`) |
| **Access** | **authenticated** |

### `getUnreadCountAction`

| | |
|---|---|
| **Description** | Total unread messages for the user. |
| **Input** | none |
| **Return** | `Promise<ActionResponse>` |
| **Services** | `message.service` (`getUnreadCount`) |
| **Access** | **authenticated** |

---

## `delivery.action.ts`

### `createDeliveryAction`

| | |
|---|---|
| **Description** | Worker submits order delivery (details + attachment URLs). Redirects to login if not a worker. |
| **Input** | `orderId: number`, `formData: { details: string; attachments: { url: string; type: string }[] }` |
| **Return** | `Promise<ActionResponse>` |
| **Services** | `delivery.service` (`createDelivery`) |
| **Access** | **worker** |

---

## `lookup.ts`

### `getAllLookupsAction`

| | |
|---|---|
| **Description** | Registration/profile lookup data: categories, skills (+ subSkills), specializations, languages, tags, external profile platforms. |
| **Input** | none |
| **Return** | `Promise<ActionResponse<{ categories, skills, specializations, languages, tags, workerExternalProfiles }>>` |
| **Services** | `lookup.service` (`getAllLookups`) |
| **Access** | **public** |

---

## `notification.ts`

### `getMyNotificationsAction`

| | |
|---|---|
| **Description** | Paginated notifications + unread count. |
| **Input** | `options?: { limit?: number; offset?: number; unreadOnly?: boolean }` |
| **Return** | `Promise<ActionResponse<{ notifications, unreadCount }>>` |
| **Services** | `notification.service` (`NotificationService.getUserNotifications`, `getUnreadCount`) |
| **Access** | **authenticated** |

### `markNotificationAsReadAction`

| | |
|---|---|
| **Description** | Marks one notification read. |
| **Input** | `notificationId: string` (UUID) |
| **Return** | `Promise<ActionResponse>` |
| **Services** | `notification.service` (`markAsRead`) |
| **Access** | **authenticated** |

### `markAllNotificationsAsReadAction`

| | |
|---|---|
| **Description** | Marks all notifications read for the user. |
| **Input** | none |
| **Return** | `Promise<ActionResponse>` |
| **Services** | `notification.service` (`markAllAsRead`) |
| **Access** | **authenticated** |

### `deleteNotificationAction`

| | |
|---|---|
| **Description** | Soft-deletes a notification (`deletedAt`). |
| **Input** | `notificationId: string` |
| **Return** | `Promise<ActionResponse>` |
| **Services** | `notification.service` (`delete`) |
| **Access** | **authenticated** |

---

## HTTP routes (not Server Actions)

| Route | Purpose |
|-------|---------|
| `src/app/api/auth/[...nextauth]/route.ts` | NextAuth handlers (`GET`/`POST`) |
| `src/app/api/stripe/webhook/route.ts` | Stripe `checkout.session.completed` webhook |
| `src/app/api/cron/reset/route.ts` | Vercel cron: re-runs `prisma/seed.ts` when `Authorization: Bearer ${CRON_SECRET}` |

**Admin:** `AccountType.ADMIN` exists in Prisma but no dedicated admin actions or pages are implemented.
