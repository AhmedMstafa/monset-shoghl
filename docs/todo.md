# TODO

## Phase 1 — Documentation Setup

- Create `docs/` folder
- Add `diagrams/` folder inside docs
- Add Git Flow diagram
- Add ERD diagram
- Add Database Schema diagram
- Add `.md` files:

  - Pages Map
  - Database Schema
  - Backend Structure (Next.js Monolithic Architecture)
  - API Routes Documentation

- Keep docs updated with every feature branch

## Phase 2 — Backend Setup

- Initialize Next.js project
- Install Prisma + @prisma/client
- Run `npx prisma init`
- Configure DATABASE_URL in `.env`
- Convert ERD into `schema.prisma`
- Add models (User, Order, Worker, Company, Ads, etc.)
- Setup relations & enums
- Run initial migration: `npx prisma migrate dev --name init`

## Phase 3 — Backend Structure

- Create `src/lib/prisma.ts` (Prisma Client)
- Create `services/` folder (service per module)
- Add Zod validation schemas in `src/lib/validations`
- Add TypeScript types in `src/types`
- Setup NextAuth.js for authentication
- Create middleware to protect routes
- Build core modules: Users, Orders, Workers/Companies, Ads
- Add validation, error handling, unified responses
- Test all API routes and permissions

## Phase 4 — Frontend Initial Setup

- Setup pages structure (Next.js app directory)
- Install required UI libraries (e.g., Shadcn, Tailwind)
- Setup global layout, header, footer, navigation

## Phase 5 — Frontend Pages & Features

### Auth

- Implement pages: register (phone, basic-info, location, otp, account-type, user-type, skills, about-your-skills), login
- Setup form validation & API integration

### Main Pages

- Home, Profile, Notifications

### User Module

- Profile (view, edit)
- Offers (received-list, offer-details)
- Requests (list, request-details)
- Ads (categories: programming, web-design)

### Freelancer Module

- Profile (public-view, private-edit)
- Skills (list, update)
- Ads (my-ads, ad-details)

### Ads Module

- Ads pages: list, create, details, request-quote

### Company Pages

- Info, Documents, Profile, Location

### Static Pages

- FAQ, Terms, Commission Agreement, QR Code

## Phase 6 — Frontend Integration & Testing

- Connect all pages with API endpoints
- Implement state management (Zustand/React Query)
- Add validation & error handling
- Test flows for each module
- Ensure authentication & authorization on frontend

## Phase 7 — Final Review

- Verify backend & frontend consistency
- Complete documentation updates
- Prepare for deployment
