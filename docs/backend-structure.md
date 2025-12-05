# Backend Structure (Next.js Monolithic Architecture)

This document describes the backend architecture for the "Mansat Shoghl" platform using **Next.js + Prisma + NextAuth** in a monolithic structure.

---

## 1. Folder Structure

```
/src
 ├─ /app
 │   ├─ /api
 │   │   ├─ /auth
 │   │   ├─ /users
 │   │   │    ├─ [id]/
 │   │   │    │    ├─ route.ts       # get/update/delete user
 │   │   │    │    └─ status/route.ts # change account status
 │   │   ├─ /workers
 │   │   ├─ /companies
 │   │   ├─ /ads
 │   │   ├─ /orders
 │   │   ├─ /proposals
 │   │   ├─ /reviews
 │   │   ├─ /notifications
 │   │   ├─ /chat
 │   │   │   ├─ /rooms
 │   │   │   ├─ /messages
 │   │   ├─ /reports
 │   │   │    ├─ /users
 │   │   │    ├─ /ads
 │   │   │    ├─ /orders
 │   │   │    ├─ /proposals
 │   │   │    └─ route.ts
 ├─ /lib
 │   ├─ prisma.ts
 │   ├─ auth.ts
 │   ├─ validators/
 │   └─ utils/
 ├─ /components
 ├─ /constants
 ├─ /types
 └─ /prisma
     └─ schema.prisma
```

---

## 2. Authentication Strategy

- Authentication handled by **NextAuth (Credentials Provider)**
- Account types:
  - `user`
  - `worker`
  - `company` (under worker account)
- JWT-based sessions
- Password hashing with bcrypt

---

## 3. Users

- Users can update their profile (normal editable fields)
- Account status:
  - `ACTIVE` → normal account
  - `LOCKED` → temporarily blocked
  - `DEACTIVATED` → disabled by admin
- API route to change status: `/api/users/:id/status`
- Online status tracking:
  - `isOnline` → boolean
  - `lastSeen` → timestamp of last activity

---

## 4. API Design Guidelines

- REST-based API routes under `/api/*`
- Validation handled using **Zod**
- Business logic in `/lib/services/*`
- Prisma data access layer

---

## 5. Business Logic Structure

- **Route Handlers** → handle requests and validation
- **Service Layer** → CRUD and business rules
- **Prisma Layer** → direct database communication

---

## 6. Notifications System

- Stored in database
- Types:
  - `new_message`
  - `new_proposal`
  - `proposal_accepted`
  - `review_added`

---

## 7. Chat System

- Each conversation has a **ChatRoom**
- Users linked to rooms via `RoomUser`
- Messages stored in `ChatMessage`

---

## 8. Reporting System

### Folder Structure

```
/src/modules/reports/
   ├─ report.service.ts
   ├─ report.repository.ts
```

### Functionality

- Users can report:
  - Users, Ads, Orders, Proposals, Reviews
- Admins can view, update, delete reports

### API Routes

- `/api/reports/users` → POST report a user
- `/api/reports/ads` → POST report an ad
- `/api/reports/orders` → POST report an order
- `/api/reports/proposals` → POST report a proposal
- `/api/reports/reviews` → POST report a review
- `/api/reports/:id` → GET / PATCH / DELETE (admin)

### Database Fields (Prisma)

- id
- reporterId (FK → users.id)
- targetType (enum: user, ad, order, proposal, review)
- targetId
- reason
- details
- status (pending | reviewed | dismissed)
- createdAt

---

## 9. File Uploading

- Cloud storage (Cloudinary / S3)
- URLs stored in database

---

## 10. Security Notes

- Rate limiting per IP
- Role-based access control (user / worker / admin)
- Strong input validation

---
