# Database Schema

Source: `prisma/schema.prisma`  
Database: **PostgreSQL**  
Client output: `generated/prisma/` (imported as `@/lib/prisma` → `client`)

Prisma maps model names to table names (default pluralization). Explicit `@map` noted below.

---

## Enums

| Enum | Values | Used by |
|------|--------|---------|
| `TransactionType` | `CREDIT`, `DEBIT` | `WalletTransaction.type` |
| `AccountType` | `CUSTOMER`, `WORKER`, `ADMIN` | `User.accountType` |
| `UserEntityType` | `INDIVIDUAL`, `COMPANY` | `User.entityType` |
| `AccountStatus` | `ACTIVE`, `LOCKED`, `DEACTIVATED` | `User.accountStatus` |
| `Gender` | `MALE`, `FEMALE` | Profiles |
| `OrderStatus` | `OPEN`, `IN_PROGRESS`, `CLOSED`, `CANCELLED`, `PAUSED` | `Order.status` |
| `ProposalStatus` | `PENDING`, `ACCEPTED`, `REJECTED`, `CANCELLED` | `Proposal.status` |
| `ReviewType` | `CUSTOMER_TO_WORKER`, `WORKER_TO_CUSTOMER` | `Review.type` |
| `VerificationType` | `EMAIL`, `FREELANCE_DOCUMENT` | `Verification.type` |
| `VerificationStatus` | `PENDING`, `APPROVED`, `REJECTED` | `Verification.status` |
| `PaymentStatus` | `PENDING`, `SUCCEEDED`, `FAILED`, `REFUNDED`, `DISPUTED`, `TRANSFERRED_TO_WORKER` | `Payment.status` |
| `AttachmentType` | `IMAGE`, `VIDEO`, `FILE` | `OrderAttachment`, `Attachment` |
| `NotificationType` | `ORDER_CREATED`, `PROPOSAL_SUBMITTED`, `PROPOSAL_ACCEPTED`, `PROPOSAL_REJECTED`, `PAYMENT_SUCCEEDED`, `PAYMENT_FAILED`, `MESSAGE_RECEIVED`, `REVIEW_RECEIVED`, `AD_APPROVED`, `AD_REJECTED`, `SYSTEM_ANNOUNCEMENT` | `Notification.type` |

---

## User

**Table:** `User`  
**Purpose:** Core account (login, role, online status).

| Field | Type | Constraints / default |
|-------|------|------------------------|
| `id` | `Int` | PK, autoincrement |
| `phone` | `String` | unique |
| `email` | `String` | unique |
| `password` | `String` | hashed (bcrypt in services) |
| `accountType` | `AccountType` | required |
| `accountStatus` | `AccountStatus` | default `ACTIVE` |
| `entityType` | `UserEntityType?` | optional |
| `isOnline` | `Boolean` | default `false` |
| `lastSeen` | `DateTime?` | default `now()` |
| `createdAt` | `DateTime` | default `now()` |
| `updatedAt` | `DateTime` | `@updatedAt` |
| `image` | `String?` | avatar URL |
| `fullName` | `String?` | display name |
| `completionRate` | `Float` | default `0` |

**Relations**

- `0..1` `CompanyDetails`, `CustomerProfile`, `WorkerProfile`
- `1..*` `Notification`, `Message`, `ConversationParticipant`

**Indexes**

| Index | Reason |
|-------|--------|
| `@@index([accountStatus])` | Filter active vs locked users |
| `@@index([accountType, accountStatus])` | Role + status admin/list queries |
| `@@index([isOnline])` | Online worker/customer listings |

---

## WorkerProfile

**Table:** `WorkerProfile` (PK column `user_id`)  
**Purpose:** Freelancer/company seller profile.

| Field | Type | Constraints / default |
|-------|------|------------------------|
| `userId` | `Int` | PK, FK → `User.id` |
| `firstName` | `String` | |
| `lastName` | `String` | |
| `gender` | `Gender` | |
| `nationality` | `String` | |
| `country` | `String` | |
| `city` | `String` | |
| `jobTitle` | `String` | |
| `bio` | `String` | |
| `completedJobs` | `Int` | default `0` |
| `totalClients` | `Int` | default `0` |
| `ratingQuality` | `Float` | default `0` |
| `ratingPrice` | `Float` | default `0` |
| `ratingDelivery` | `Float` | default `0` |
| `district` | `String?` | |
| `nationalId` | `String?` | |

**Relations:** `User`, `Ad[]`, `Proposal[]`, `Review[]` (as worker), `WorkerProfileDetail[]`, `Skill[]` (M2M `WorkerSkills`), `OrderDelivery[]`, `Wallet?`

**Indexes:** `[country]`, `[country, city]` — geographic worker search.

---

## CustomerProfile

**Table:** `CustomerProfile` (PK `user_id`)  
**Purpose:** Client/buyer profile.

| Field | Type | Constraints / default |
|-------|------|------------------------|
| `userId` | `Int` | PK, FK → `User.id` |
| `firstName`, `lastName` | `String` | |
| `gender` | `Gender` | |
| `nationality`, `country`, `city` | `String` | |
| `nationalId` | `String?` | |
| `socialLinks` | `Json?` | |
| `completionRate` | `Float` | default `0` |
| `createdAt`, `updatedAt` | `DateTime` | |
| `district` | `String?` | |

**Relations:** `User`, `Order[]`, `Review[]` (as customer)

---

## CompanyDetails

**Table:** `CompanyDetails` (PK `user_id`)  
**Purpose:** Company entity data when `User.entityType = COMPANY`.

| Field | Type | Notes |
|-------|------|-------|
| `userId` | `Int` | PK, FK → `User` |
| `companyName` | `String` | |
| `shortDescription`, `about` | `String?` | |
| `commercialRecordNumber` | `String?` | |
| `nationality` | `String?` | |
| `country`, `city` | `String` | |
| `district` | `String?` | |
| `createdAt`, `updatedAt` | `DateTime` | |

**Relations:** `User` (1:1)

---

## Skill

**Table:** `Skill`  
**Purpose:** Top-level skill taxonomy.

| Field | Type | Constraints |
|-------|------|-------------|
| `id` | `Int` | PK |
| `name` | `String` | unique |
| `createdAt` | `DateTime` | default now |

**Relations:** `SubSkill[]`, `OrderRequiredSkill[]`, `WorkerProfileDetail[]`, `WorkerProfile[]` (M2M)

---

## SubSkill

**Table:** `SubSkill`  
**Purpose:** Nested skills under a parent `Skill`.

| Field | Type | Constraints |
|-------|------|-------------|
| `id` | `Int` | PK |
| `name` | `String` | |
| `skillId` | `Int` | FK → `Skill` |

**Index:** `[skillId]` — load sub-skills per skill.

---

## WorkerProfileDetail

**Table:** `WorkerProfileDetail`  
**Purpose:** Junction-style row linking a worker to one optional facet (skill, language, tag, portfolio, verification, external profile).

| Field | Type | Notes |
|-------|------|-------|
| `id` | `Int` | PK |
| `workerId` | `Int` | FK → `WorkerProfile.userId` |
| `skillId`, `subSkillId` | `Int?` | |
| `skillProficiency` | `Float?` | level 0–5 style |
| `specializationId`, `languageId`, `tagId`, `portfolioId`, `verificationId`, `workerExternalProfileId`, `subSkillId` | `Int?` | FKs |
| `languageProficiency` | `Float?` | |

**Relations:** optional links to `Language`, `PortfolioImage`, `Skill`, `Specialization`, `SubSkill`, `Tag`, `Verification`, `WorkerExternalProfile`, `WorkerProfile`; `OrderDelivery[]`

**Indexes:** `[workerId]`, `[skillId]`, `[subSkillId]`, `[workerId, skillId]` — profile editing and skill-based delivery attribution.

---

## Specialization / Language / Tag

**Tables:** `Specialization`, `Language`, `Tag`  
**Purpose:** Lookup tables for worker profile metadata.

| Model | Unique field | Extra |
|-------|--------------|-------|
| `Specialization` | `name` | |
| `Language` | `name` | |
| `Tag` | `name` | `imageUrl?` |

Each has `WorkerProfileDetail[]`.

---

## PortfolioImage

**Table:** `PortfolioImage`  
**Purpose:** Worker portfolio media.

| Field | Type |
|-------|------|
| `id` | `Int` PK |
| `url` | `String` |
| `title`, `detail` | `String?` |

**Relations:** `WorkerProfileDetail[]`

---

## Verification

**Table:** `Verification`  
**Purpose:** Email or freelance document verification records.

| Field | Type | Default |
|-------|------|---------|
| `id` | `Int` | PK |
| `type` | `VerificationType` | |
| `documentNumber`, `documentUrl`, `email` | `String?` | |
| `status` | `VerificationStatus` | `PENDING` |
| `reviewedAt` | `DateTime?` | |

**Index:** `[status]` — admin queue (future).

---

## WorkerExternalProfile

**Table:** `WorkerExternalProfile`  
**Purpose:** Links to external platforms (LinkedIn, Behance, etc.).

| Field | Type |
|-------|------|
| `id` | `Int` PK |
| `workerProfileDetailId` | `Int?` |
| `platform`, `profileUrl` | `String` |
| `logoUrl` | `String?` |
| `createdAt`, `updatedAt` | `DateTime` |

**Unique:** `[workerProfileDetailId, platform, profileUrl]`

---

## Order

**Table:** `Order`  
**Purpose:** Customer job request / project.

| Field | Type | Default |
|-------|------|---------|
| `id` | `Int` | PK |
| `title`, `description` | `String` | |
| `budget` | `Float?` | |
| `expectedDuration` | `String?` | |
| `status` | `OrderStatus` | `OPEN` |
| `customerId` | `Int` | FK → `CustomerProfile.userId` |
| `acceptedProposalId` | `Int?` | unique FK → `Proposal` |
| `createdAt`, `updatedAt` | `DateTime` | |
| `deletedAt` | `DateTime?` | soft delete |

**Relations:** `CustomerProfile`, `Proposal[]`, `acceptedProposal`, `OrderAttachment[]`, `OrderRequiredSkill[]`, `Payment?`, `Review?`, `OrderDelivery?`

**Indexes**

| Index | Reason |
|-------|--------|
| `[status]` | Marketplace filters |
| `[customerId]` | Customer dashboard |
| `[status, customerId]` | Tabbed order lists |
| `[deletedAt]` | Exclude soft-deleted |
| `[createdAt]` | Sort by newest |

---

## OrderDelivery

**Table:** `OrderDelivery`  
**Purpose:** Worker's final delivery for an order.

| Field | Type |
|-------|------|
| `id` | `Int` PK |
| `orderId` | `Int` unique → `Order` |
| `workerId` | `Int` → `WorkerProfile` |
| `details` | `String` |
| `attachments` | `Json?` |
| `workerProfileDetailId` | `Int?` |
| `createdAt`, `updatedAt` | `DateTime` |

**Index:** `[workerId]` — worker delivery history.

---

## OrderRequiredSkill

**Table:** `OrderRequiredSkill`  
**Purpose:** Skills/sub-skills required for an order.

| Field | Type |
|-------|------|
| `id` | `Int` PK |
| `orderId` | `Int` |
| `skillId`, `subSkillId` | `Int?` |

**Indexes:** `[orderId]`, `[skillId]`, `[subSkillId]`

---

## OrderAttachment

**Table:** `OrderAttachment`  
**Purpose:** Files attached to an order brief.

| Field | Type | Default |
|-------|------|---------|
| `id` | `Int` | PK |
| `orderId` | `Int` | |
| `fileUrl` | `String` | |
| `fileType` | `AttachmentType` | `FILE` |
| `createdAt` | `DateTime` | |

**Index:** `[orderId]`

---

## Proposal

**Table:** `Proposal`  
**Purpose:** Worker's bid on an order.

| Field | Type | Default |
|-------|------|---------|
| `id` | `Int` | PK |
| `orderId`, `workerId` | `Int` | FKs |
| `price` | `Float` | |
| `duration`, `description` | `String` | |
| `status` | `ProposalStatus` | `PENDING` |
| `createdAt`, `updatedAt` | `DateTime` | |

**Unique:** `[orderId, workerId]` — one proposal per worker per order.

**Indexes:** `[workerId]`, `[status]`, `[workerId, status]`, `[orderId, status]` — dashboards and order detail.

**Relations:** `Order` (proposals + optional `acceptedInOrder` back-reference)

---

## Review

**Table:** `Review`  
**Purpose:** Post-order rating.

| Field | Type | Default |
|-------|------|---------|
| `id` | `Int` | PK |
| `orderId` | `Int` | unique |
| `customerId`, `workerId` | `Int` | |
| `type` | `ReviewType` | `CUSTOMER_TO_WORKER` |
| `rating` | `Int` | |
| `comment` | `String?` | |
| `createdAt`, `updatedAt` | `DateTime` | |

**Indexes:** `[workerId]`, `[customerId]`, `[workerId, type]`

---

## Payment

**Table:** `Payment`  
**Purpose:** Stripe payment record per order.

| Field | Type | Default |
|-------|------|---------|
| `id` | `String` | PK, UUID |
| `orderId` | `Int` | unique |
| `stripeCheckoutSessionId` | `String?` | unique |
| `stripePaymentIntentId` | `String?` | |
| `amount`, `platformFee`, `workerAmount` | `Float?` | |
| `currency` | `String` | `usd` |
| `status` | `PaymentStatus` | `PENDING` |
| `createdAt`, `updatedAt` | `DateTime` | |
| `paidAt`, `transferredAt` | `DateTime?` | |

**Indexes:** `[status]`, `[stripePaymentIntentId]`

---

## Ad

**Table:** `Ad`  
**Purpose:** Worker service listing (marketplace card).

| Field | Type | Default |
|-------|------|---------|
| `id` | `Int` | PK |
| `workerId` | `Int` | |
| `title`, `description` | `String` | |
| `price` | `Float?` | |
| `isActive` | `Boolean` | `true` |
| `categoryId` | `Int?` | |
| `createdAt`, `updatedAt`, `deletedAt` | `DateTime` | soft delete |

**Indexes:** `[workerId, isActive]`, `[categoryId]`, `[categoryId, isActive]`, `[deletedAt]`, `[isActive, createdAt]`

---

## Category

**Table:** `Category`  
**Purpose:** Ad categories.

| Field | Type |
|-------|------|
| `id` | `Int` PK |
| `name` | `String` unique |

**Relations:** `Ad[]`

---

## Attachment (ad)

**Table:** `Attachment`  
**Purpose:** Media for ads (not order attachments).

| Field | Type |
|-------|------|
| `id` | `Int` PK |
| `adId` | `Int` |
| `type` | `AttachmentType` |
| `url` | `String` |
| `createdAt`, `updatedAt`, `deletedAt` | `DateTime` |

**Index:** `[adId]`

---

## Notification

**Table:** `Notification`  
**Purpose:** In-app notification inbox.

| Field | Type | Default |
|-------|------|---------|
| `id` | `String` | UUID PK |
| `userId` | `Int` | |
| `type` | `NotificationType` | |
| `title`, `message` | `String` | |
| `data` | `Json?` | payload |
| `isRead` | `Boolean` | `false` |
| `readAt` | `DateTime?` | |
| `createdAt` | `DateTime` | |
| `deletedAt` | `DateTime?` | soft delete |

**Indexes:** `[userId, isRead]`, `[userId, createdAt]`, `[deletedAt]`

---

## Wallet

**Table:** `Wallet`  
**Purpose:** Worker balance (credited on successful payment).

| Field | Type | Default |
|-------|------|---------|
| `id` | `Int` | PK |
| `workerId` | `Int` | unique → `WorkerProfile` |
| `balance` | `Float` | `0` |
| `createdAt`, `updatedAt` | `DateTime` | |

**Relations:** `WalletTransaction[]`

---

## WalletTransaction

**Table:** `WalletTransaction`  
**Purpose:** Ledger entries.

| Field | Type |
|-------|------|
| `id` | `Int` PK |
| `walletId` | `Int` |
| `amount` | `Float` |
| `type` | `TransactionType` |
| `description` | `String?` |
| `orderId` | `Int?` |
| `createdAt` | `DateTime` |

**Indexes:** `[walletId]`, `[walletId, createdAt]`, `[orderId]`

---

## Conversation

**Table:** `Conversation`  
**Purpose:** Chat thread container.

| Field | Type |
|-------|------|
| `id` | `Int` PK |
| `createdAt`, `updatedAt` | `DateTime` |

**Index:** `[updatedAt]` — sort inbox by recent activity.

---

## ConversationParticipant

**Table:** `ConversationParticipant`  
**Purpose:** Users in a conversation.

| Field | Type |
|-------|------|
| `id` | `Int` PK |
| `conversationId`, `userId` | `Int` |

**Unique:** `[conversationId, userId]`  
**Index:** `[userId]` — list conversations for a user.

---

## Message

**Table:** `Message`  
**Purpose:** Chat messages.

| Field | Type | Default |
|-------|------|---------|
| `id` | `Int` | PK |
| `conversationId`, `senderId` | `Int` | |
| `content` | `String` | |
| `isRead` | `Boolean` | `false` |
| `createdAt` | `DateTime` | |

**Indexes:** `[conversationId, createdAt]`, `[conversationId, isRead]`, `[senderId]`

---

## Entity relationship overview

```
User ─┬─ CustomerProfile ── Order ─┬─ Proposal ── WorkerProfile
      │                              ├─ Payment
      ├─ WorkerProfile ─┬─ Ad ─ Attachment
      │                 ├─ Wallet ─ WalletTransaction
      │                 └─ WorkerProfileDetail ─ (Skill|Language|Tag|...)
      └─ CompanyDetails

Order ─ OrderDelivery → WorkerProfile
     ─ Review → WorkerProfile + CustomerProfile
     ─ OrderRequiredSkill → Skill / SubSkill

User ─ Notification
User ─ ConversationParticipant ─ Conversation ─ Message
```

See `docs/diagrams/erd.drawio` for a visual diagram aligned with this schema.
