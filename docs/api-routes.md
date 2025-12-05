# API Routes Documentation

This document describes all REST API endpoints for the Mansat Shoghl platform using Next.js Route Handlers.

Base path:

```
/api/*
```

---

# 1. Authentication

### POST /api/auth/register

Register a new user (user / worker).

### POST /api/auth/login

Authenticate a user.

### POST /api/auth/logout

Logout the current session.

### GET /api/auth/session

Get the current authenticated session.

---

# 2. Users

### GET /api/users

Get all users (admin only).

### GET /api/users/:id

Get a single user by ID.

### PATCH /api/users/:id

Update user profile (editable fields).

### PATCH /api/users/:id/status

Change account status (ACTIVE / LOCKED / DEACTIVATED).

### PATCH /api/users/:id/online

Update online status (`isOnline`) and `lastSeen`.

### DELETE /api/users/:id

Delete a user.

---

# 3. Worker Profiles

### GET /api/workers

Get all workers.

### GET /api/workers/:id

Get worker profile by ID.

### POST /api/workers

Create worker profile.

### PATCH /api/workers/:id

Update worker profile.

---

# 4. Companies

### POST /api/companies

Create company profile.

### GET /api/companies/:id

Get company data.

### PATCH /api/companies/:id

Update company info.

### DELETE /api/companies/:id

Delete company.

---

# 5. Ads (Service Listings)

### GET /api/ads

Get all ads.

### POST /api/ads

Create a new ad.

### GET /api/ads/:id

Get ad by ID.

### PATCH /api/ads/:id

Update ad content.

### PATCH /api/ads/:id/status

Change ad status (ACTIVE / PAUSED / ARCHIVED).

### DELETE /api/ads/:id

Delete ad.

---

# 6. Orders (Customer Requests)

### GET /api/orders

Get all orders.

### POST /api/orders

Create a new order.

### GET /api/orders/:id

Get order by ID.

### PATCH /api/orders/:id

Update order.

### PATCH /api/orders/:id/status

Change order status (OPEN / IN_PROGRESS / CLOSED).

### DELETE /api/orders/:id

Delete order.

---

# 7. Proposals (Worker Offers)

### GET /api/proposals

Get all proposals.

### POST /api/proposals

Send proposal for an order.

### GET /api/proposals/:id

Get proposal by ID.

### PATCH /api/proposals/:id

Update proposal.

### PATCH /api/proposals/:id/status

Change proposal status (PENDING / ACCEPTED / REJECTED / CANCELLED).

### POST /api/proposals/:id/accept

User accepts a proposal.

### DELETE /api/proposals/:id

Delete proposal.

---

# 8. Reviews

### GET /api/reviews

Get all reviews.

### POST /api/reviews

Add a new review.

### GET /api/reviews/:id

Get review by ID.

### DELETE /api/reviews/:id

Delete a review.

---

# 9. Notifications

### GET /api/notifications

Get notifications for the current user.

### PATCH /api/notifications/:id/read

Mark a notification as read.

### PATCH /api/notifications/read-all

Mark all notifications as read.

---

# 10. Chat System

## Chat Rooms

### POST /api/chat/rooms

Create a room or return existing.

### GET /api/chat/rooms

Get all rooms for the current user.

### GET /api/chat/rooms/:id

Get room details.

---

## Messages

### GET /api/chat/messages/:roomId

Get messages for a room.

### POST /api/chat/messages

Send a message.

### DELETE /api/chat/messages/:id

Delete a message.

---

# 11. File Uploads

### POST /api/upload

Upload media or attachments.

---

# 12. Reporting System

### POST /api/reports/users

Report a user.

### POST /api/reports/ads

Report an ad.

### POST /api/reports/orders

Report an order.

### POST /api/reports/proposals

Report a proposal.

### POST /api/reports/reviews

Report a review.

### GET /api/reports/:id

Get report by ID (admin only).

### PATCH /api/reports/:id

Update report status (PENDING / REVIEWED / DISMISSED).

### DELETE /api/reports/:id

Delete a report (admin only).

---

# 13. Admin Endpoints

### GET /api/admin/stats

Platform statistics.

### GET /api/admin/users

Get all users with filters.

### GET /api/admin/reports

Get reported users, ads, or other entities.

---

# 14. Health Check

### GET /api/health

Returns API status.

---

# Notes

- All endpoints require authentication except register/login.
- Validation handled using Zod.
- Prisma is used for data access.
- Role-based access control enforced in each route.
- Online status is updated via `/api/users/:id/online`.
