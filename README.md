<div align="center">

<img src="./Frontend/public/favicon.svg" width="64" height="64" alt="Oikko Logo" />

# Oikko (ঐক্য)

**Oikko, ekshathe poth chola.**  
*One community, One Bangladesh.*

A community-driven social initiative &amp; disaster relief platform connecting volunteers, organizers, and supporters across Bangladesh.

[Visit Live Platform →](https://oikko-hub.vercel.app) &nbsp;•&nbsp; [Documentation (/docs) →](https://oikko-hub.vercel.app/docs) &nbsp;•&nbsp; [Live API →](https://oikko-api.vercel.app)

![Next.js](https://img.shields.io/badge/Next.js-16_(Turbopack)-000000?style=flat-square&logo=nextdotjs)
![TypeScript](https://img.shields.io/badge/TypeScript-5.x-3178C6?style=flat-square&logo=typescript&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-v4-06B6D4?style=flat-square&logo=tailwindcss&logoColor=white)
![Deployment](https://img.shields.io/badge/Deployment-Vercel-000000?style=flat-square&logo=vercel)
![License](https://img.shields.io/badge/License-MIT-22C55E?style=flat-square)

</div>

---

## 🌟 About Oikko

Across Bangladesh, countless citizens and youth groups step forward every day to serve — whether by donating blood, packing relief during flash floods, organizing winter clothes for the homeless, or planting trees.

**Oikko** brings these humanitarian efforts under one unified platform. It bridges the gap between passionate volunteers, local community organizers, and supporters, making social action transparent, accessible, and organized.

---

## ✨ Features

- **🔍 Discover Initiatives Near You:** Explore verified social drives with instant category filters (**Blood Donation**, **Emergency Relief**, **Cleanups**, **Tree Plantation**, **Health Camps**, and **Street Children Education**) and real-time search.
- **⚡ 1-Click Volunteer Sign-Up:** Step forward in seconds with zero friction. View exact dates, times, and gathering spots, with instant confirmation.
- **📢 Role-Based Access Control (RBAC):** Dedicated workflows for **Volunteers** (join &amp; support events), **Organizers** (create &amp; manage their own events), and **Admins** (platform moderation &amp; IP firewall).
- **💳 Optional SSLCommerz Donation Gateway:** Organizers can toggle donations ON or OFF per event; supporters can donate in BDT via **bKash, Nagad, Cards, or Net Banking** with transactions stored in Neon PostgreSQL.
- **⭐ Organizer Trust &amp; Reliability Ratings:** Transparent organizer ratings and concluded event history help volunteers choose verified community initiatives.
- **🔔 Real-Time Notifications &amp; Relief Alerts:** In-app notifications and newsletter alerts keep communities updated during crises and upcoming drives.
- **🌓 Modern Liquid Glass UI:** Frosted glass depth, ambient lighting, and smooth Dark &amp; Light mode support.

---

## 🛠️ Tech Stack

- **Frontend:** Next.js 16 (App Router + Turbopack), TypeScript, Tailwind CSS v4, Lucide React, Sonner
- **Authentication:** Better Auth (Google OAuth &amp; Email/Password) backed by Neon PostgreSQL
- **Backend:** Node.js, Express 5, TypeScript, Zod, Helmet, CORS, Express Rate Limit
- **Databases:** MongoDB Atlas (Events, Joins, Organizers, Subscribers) + Neon PostgreSQL (Auth &amp; SSLCommerz Payments)
- **Payment Gateway:** SSLCommerz Sandbox API (`sandbox.sslcommerz.com`)

---

## 🔐 Role-Based Demo Credentials

Judges can test all roles immediately at `https://oikko-hub.vercel.app/login`:

- **Admin:** `admin@oikko.com` (Full moderation, event/user management, IP firewall)
- **Organizer:** Register or sign in via `/register` with the **Organizer** role to create/manage events and toggle SSLCommerz donations.
- **Volunteer:** Register or sign in via `/register` with the **Volunteer** role to browse events, 1-click join, and donate.

---

## 📄 Third-Party, AI &amp; Simulation Disclosures

- **Third-Party Libraries &amp; APIs:** Next.js, Express, Better Auth, MongoDB Atlas, Neon PostgreSQL, SSLCommerz Sandbox, Zod, Helmet, Sonner, Lucide React.
- **AI Assistance:** AI coding assistants were used for UI refinement, TypeScript type safety, and documentation formatting; all system architecture, API integration, and deployments were configured and verified by the team.
- **Simulated Data:** Sample community events use synthetic/dummy data, and payments operate in SSLCommerz Sandbox mode.

---

## 📄 License

This project is licensed under the [MIT License](./LICENSE).

<div align="center">
  <em>One community, One Bangladesh.</em>
</div>