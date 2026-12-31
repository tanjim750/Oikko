# Oikko — Community-Driven Social Events Platform

**Oikko** (*"ekshathe poth chola"*) is a unified platform to organize, join, and support community social events and disaster relief across Bangladesh — from flood relief and emergency response to blood donation, cleanups, and tree plantations.

- **Live Frontend:** https://oikko-hub.vercel.app
- **Live Backend API:** https://oikko-api.vercel.app
- **Live Documentation:** https://oikko-hub.vercel.app/docs

---

## Key Features

- **Role-Based Access Control (RBAC):** Separate tailored workflows for **Volunteers** (discover & join events), **Organizers** (create & manage their own events), and **Admins** (platform moderation & security).
- **1-Click Event Participation:** Volunteers can browse community initiatives across Bangladesh (blood donation, flood relief, cleanups, tree plantations) and join instantly.
- **Optional SSLCommerz Donation Gateway:** Organizers can enable or disable donations per event; supporters can donate in BDT via bKash, Nagad, Cards, or Net Banking with transactions recorded in Neon PostgreSQL.
- **Organizer Trust & Reliability Ratings:** Transparent organizer ratings and event history help volunteers choose verified community initiatives.
- **Secure Authentication:** Email/Password and Google OAuth sign-in powered by Better Auth with PostgreSQL session persistence.
- **Automated Security & Moderation:** Built-in IP firewall with timed block expiry, rate limiting, Helmet security headers, and strict CORS protection.

---

## Tech Stack & Dependency Versions

- **Frontend:** Next.js 16.5.3 (React 19, TypeScript, Tailwind CSS), Better Auth (`better-auth`), `lucide-react`, `sonner`
- **Backend:** Node.js, Express 5, TypeScript, `mongodb` (MongoDB Atlas), `pg` (Neon PostgreSQL), `zod`, `helmet`, `cors`, `express-rate-limit`
- **Payments:** SSLCommerz Sandbox API (`sandbox.sslcommerz.com`)

---

## Local Setup

### 1. Backend
```bash
cd Backend
npm install
# Configure Backend/.env with PORT, MONGODB_URI, MONGODB_DB, FRONTEND_URL, CLIENT_URL, DATABASE_URL, SSLCZ_STORE_ID, SSLCZ_STORE_PASS, SSLCZ_IS_LIVE=false
npm run dev
```

### 2. Frontend
```bash
cd Frontend
npm install
# Configure Frontend/.env with NEXT_PUBLIC_API_URL, DATABASE_URL, BETTER_AUTH_SECRET, BETTER_AUTH_URL
npm run dev
```

---

## Role-Based Demo Credentials

- **Admin:** `admin@oikko.com` (Full moderation, event/user management, IP firewall)
- **Organizer:** Register or sign in via `/register` with the **Organizer** role to create/manage events and toggle SSLCommerz donations.
- **Volunteer:** Register or sign in via `/register` with the **Volunteer** role to browse events, 1-click join, and donate.

---

## Third-Party, AI & Simulation Disclosures

- **Third-Party Libraries & APIs:** Next.js, Express, Better Auth, MongoDB Atlas, Neon PostgreSQL, SSLCommerz Sandbox, Zod, Helmet, Sonner, Lucide.
- **AI Tools:** AI coding assistants were used for UI refinement, TypeScript type safety, and documentation formatting; all system architecture, API integration, and deployments were configured and verified by the team.
- **Simulated Data:** Sample community events use synthetic/dummy data, and payments operate in SSLCommerz Sandbox mode.
