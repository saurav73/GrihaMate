# GrihaMate

A room rental platform for Nepal that connects verified landlords with seekers. Users verify with citizenship/KYC documents, browse property listings, and pay rent through integrated payment gateways. An admin panel handles verifications.

Live stack: **Spring Boot backend** + **React frontend**.

## Features

- **Three roles** — SEEKER (browse & rent), LANDLORD (list & manage properties), ADMIN (verify users, manage properties)
- **Verification system** — seekers verify with citizenship; landlords with KYC + property documents
- **Property listings** — CRUD, detail pages, premium listings
- **Payments** — eSewa integration + Stripe card-payment endpoints (`/api/payment/stripe/initiate`, `/api/payment/stripe/process` in `PaymentController`)
- **AI features** — natural-language property search (text input, optional voice) powered by Gemini (see `griha-mate-react/AI_FEATURES.md`)
- **Uploads** — Cloudinary for property images and verification documents
- **Auth** — JWT, email verification with resend

## Structure

| Path | What it is |
|---|---|
| `griha-mate-backend/` | Spring Boot 3.2.0 / Java 17 API (JWT, MySQL, Cloudinary, eSewa) across 12 controllers (auth, admin, properties, payments, notifications, contact, feedback, images, availability subscriptions, property requests, room requests, subscriptions) — 56 Java files across 8 packages (`config`, `controller`, `dto`, `entity`, `exception`, `repository`, `security`, `service`), counted from `griha-mate-backend/src/` — breakdown: 12 controllers, 10 entities, 10 repositories, 9 DTOs, 9 services, 3 config, 1 security, 1 exception, plus the application class — the 12 controllers expose 67 endpoint mappings (25 GET, 25 POST, 11 PUT, 6 DELETE), counted from the controller sources — re-verified 2026-12-04 |
| `griha-mate-react/` | React 19 + Vite 7 frontend (44 page components across 8 groups: admin 10, public 13, auth 5, landlord 6, seeker 6, payment 2, property 1, user 1) — plus 77 component files in `components/` (12 top-level, 60 `ui/`, 2 `admin/`, 2 `landlord/`, 1 `payment/`), 3 hooks (`use-mobile`, `use-toast`, `useIdleTimer`), and 10 `lib/` modules, counted from `griha-mate-react/src/` — re-verified 2026-12-26 |
| `griha-mate-react/.env.example` | Frontend env template (`VITE_API_URL`, numbered `VITE_GEMINI_API_KEY_1/2/3` plus the legacy `VITE_GEMINI_API_KEY` fallback) — copy to `.env.local`; read by `src/lib/config.ts`, where `VITE_API_URL` defaults to `http://localhost:8081/api` when unset, counted from `.env.example` and `src/lib/config.ts` — re-verified 2026-12-04 |
| `DOCUMENTATION.md` | Full platform documentation |
| `COMPLETION_STATUS.md` | Build completion status |
| `IMPLEMENTATION_SUMMARY.md` | Implementation notes |
| `REACT_MIGRATION_SUMMARY.md` | React migration notes |
| `CHANGELOG.md` | Dated build history |

## Setup

**Backend** (runs on `http://localhost:8081`):
```bash
cd griha-mate-backend
# configure MySQL, JWT secret, Cloudinary, eSewa, Gmail SMTP in application.properties
mvn spring-boot:run
```

**Frontend**:
```bash
cd griha-mate-react
npm install
# copy .env.example to .env.local and set VITE_API_URL=http://localhost:8081/api
npm run dev
```

## Docs

Start with `DOCUMENTATION.md` — it covers every feature, role, and setup step.
