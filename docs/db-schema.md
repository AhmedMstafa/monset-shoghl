# Database Schema

# 0. User (Base Entity)

### Fields

- id (PK)
- phone (unique)
- email (unique)
- password
- accountType (customer | worker | company | admin)
- role (optional: superadmin | moderator | support | finance)
- accountStatus (ACTIVE | LOCKED | DEACTIVATED)
- isOnline (boolean)
- lastSeen (datetime)
- createdAt
- updatedAt

---

# 0.1 Admin Permissions (Optional)

### UserPermission

- id (PK)
- userId (FK → Users.id)
- permissionName (e.g., MANAGE_USERS, VIEW_ORDERS, DELETE_ADS)

---

# 1. CustomerProfile (Subtype)

### Fields

- userId (PK, FK → Users.id)
- firstName
- lastName
- gender
- nationality
- country
- city
- nationalId
- socialLinks (JSON)
- completionRate

---

# 2. WorkerProfile (Subtype)

### Fields

- userId (PK, FK → Users.id)
- firstName
- lastName
- gender
- nationality
- country
- city
- jobTitle
- bio
- location
- completedJobs
- totalClients
- ratingQuality
- ratingPrice
- ratingDelivery

## Worker sub-tables

- WorkerSkills
- WorkerSpecializations
- WorkerLanguages
- WorkerTags
- WorkerPortfolioImages
- WorkerVerifications

---

# 3. CompanyDetails (Standalone Table)

### Fields

- id (PK)
- userId (FK → Users.id, unique)
- companyName
- shortDescription
- about
- commercialRecordNumber
- nationality
- country
- city
- district
- logo

---

# 4. Skills

### Skill

- id (PK)
- name

---

# 5. Orders

### Order

- id (PK)
- title
- description
- budget
- expectedDuration
- customerId (FK → CustomerProfile.userId)
- acceptedProposalId (nullable)
- status (OPEN | IN_PROGRESS | CLOSED)
- createdAt

### OrderRequiredSkills

- id (PK)
- orderId (FK → Orders.id)
- skillId (FK → Skills.id)

### OrderAttachments

- id (PK)
- orderId (FK → Orders.id)
- fileUrl

---

# 6. Proposals

### Proposal

- id (PK)
- orderId (FK → Orders.id)
- workerId (FK → WorkerProfile.userId)
- price
- duration
- description
- status (PENDING | ACCEPTED | REJECTED | CANCELLED)
- createdAt

---

# 7. Reviews

### Review

- id (PK)
- reviewerId (FK → CustomerProfile.userId)
- workerId (FK → WorkerProfile.userId)
- projectTitle
- comment
- ratingValue
- createdAt

---

# 8. Ads

### Ads

- id (PK)
- title
- description
- category
- price
- ownerId (FK → Users.id)
- status
- createdAt

### AdAttachments

- id (PK)
- adId (FK → Ads.id)
- fileUrl

---

# 9. Chat System

### ChatRoom

- id (PK)
- createdAt

### RoomUser

- id (PK)
- roomId (FK → ChatRoom.id)
- userId (FK → Users.id)

### ChatMessage

- id (PK)
- roomId (FK → ChatRoom.id)
- senderId (FK → Users.id)
- text
- attachments
- createdAt

---

# 10. Notifications

### Notification

- id (PK)
- userId (FK → Users.id)
- type
- title
- body
- isRead
- createdAt

---

# 11. Reports

### Report

- id (PK)
- reporterId (FK → Users.id)
- targetType (USER | AD | ORDER | PROPOSAL | REVIEW)
- targetId
- reason
- details
- status
- createdAt

---

# 12. System Logs

### SystemLog

- id (PK)
- userId (FK → Users.id)
- actionType (LOGIN, UPDATE_USER, DELETE_AD, BAN_USER, CREATE_ORDER, APPROVE_REVIEW, etc.)
- resourceType (USER | ORDER | AD | COMPANY | WORKER | SYSTEM)
- resourceId (nullable)
- description (JSON)
- userAgent
- createdAt
