# GrihaMate React Application

This is the React.js version of the GrihaMate application, migrated from Next.js while preserving all the original designs and functionality.

## 🚀 Getting Started

### Prerequisites

- Node.js (v18 or higher)
- npm or pnpm

### Installation

```bash
# Install dependencies
npm install

# or using pnpm
pnpm install
```

### Development

```bash
# Start the development server
npm run dev

# The app will be available at http://localhost:3000/ (see `vite.config.ts`)
```

`vite.config.ts` sets `server.port: 3000` with `strictPort: false`, so if
port 3000 is busy Vite falls back to the next free port (3001, 3002, ...)
instead of failing — check the URL Vite prints on startup. `server.host`
is `true`, so the dev server is also reachable on your LAN address. Note
the backend's `cors.allowed-origins` is configured for
`http://localhost:3000`; if Vite falls back to another port, API calls
from that origin will be blocked by CORS until the backend config is
updated to match.

### Lint

```bash
npm run lint
```

This runs `eslint .` (see `package.json`) with the flat config in
`eslint.config.js`: ESLint recommended, typescript-eslint recommended,
react-hooks and react-refresh rules over `**/*.{ts,tsx}`, with `dist/`
ignored. There is no `--fix` script; run `npx eslint . --fix` manually if
you want the auto-fixable subset applied.

### Build for Production

```bash
# Build the application
npm run build

# Preview the production build
npm run preview
```

## 📁 Project Structure

```
griha-mate-react/
├── src/
│   ├── components/      # Reusable UI components
│   │   ├── ui/          # Shadcn/ui components (57 files)
│   │   ├── admin/       # Admin layout + sidebar
│   │   ├── landlord/    # Landlord layout + sidebar
│   │   ├── payment/     # Payment modal
│   │   ├── navbar.tsx   # Navigation bar
│   │   ├── footer.tsx   # Footer component
│   │   └── ...          # Property cards, maps, search dialogs
│   ├── pages/           # Page components (44 files, grouped by area)
│   │   ├── public/      # Home, About, Explore, Contact, ... (13)
│   │   ├── admin/       # Admin panel pages (10)
│   │   ├── auth/        # Login, Register, password reset (5)
│   │   ├── landlord/    # Landlord dashboard pages (6)
│   │   ├── seeker/      # Seeker dashboard pages (6)
│   │   ├── payment/     # Payment result pages (2)
│   │   ├── property/    # Property detail (1)
│   │   └── user/        # User profile (1)
│   ├── lib/             # Utility functions and API (9 modules)
│   │   ├── api.ts       # API client
│   │   ├── config.ts    # Env config (VITE_API_URL, Gemini keys)
│   │   └── utils.ts     # Helper functions
│   ├── hooks/           # Custom React hooks (use-mobile, use-toast, useIdleTimer)
│   ├── App.tsx          # Main app component with routing
│   ├── main.tsx         # Application entry point
│   └── index.css        # Global styles
├── public/              # Static assets (images, icons)
└── package.json
```

## 🔑 Key Features

- **React Router v7** - Client-side routing
- **Vite** - Fast build tool and dev server
- **TypeScript** - Type-safe code
- **Tailwind CSS v4** - Utility-first styling
- **Radix UI** - Accessible UI components
- **React Hook Form** - Form management
- **React Toastify** - Toast notifications
- **Leaflet** - Interactive maps
- **Lucide React** - Beautiful icons

## 🎨 Design

All designs from the Next.js version have been preserved:
- ✅ Same color scheme and branding
- ✅ Mobile-first responsive design
- ✅ All animations and transitions
- ✅ 360° virtual tour functionality
- ✅ AI-powered voice search

## 🔧 API Configuration

The application connects to the backend API at `http://localhost:8081/api` by default.

To change this, copy `.env.example` to `.env.local` and set it there:

```env
VITE_API_URL=http://your-api-url.com/api
```

Set the env var rather than editing a constant: `VITE_API_URL` is read
independently in three modules, each with the same
`http://localhost:8081/api` fallback — `src/lib/api.ts` (the API client),
`src/lib/emailService.ts` (its own `API_BASE_URL` copy for
`/notifications/email`), and `src/lib/config.ts` (exported as
`config.apiUrl`). Editing only the `api.ts` constant would leave the
email service pointing at the old backend.

The same `.env.local` also carries the Gemini keys for the AI features:
`VITE_GEMINI_API_KEY_1`, `_2` and `_3` are tried in order as fallbacks,
with the legacy `VITE_GEMINI_API_KEY` last — all read only in
`src/lib/config.ts` and consumed via `config.geminiApiKeys` /
`config.geminiApiKey`.

## 📱 Available Routes

Counted from `src/App.tsx` (40 paths, plus the landlord dashboard index route and a `*` catch-all for unknown URLs) — re-verified 2026-12-04 against `App.tsx` (41 `path=` attributes: the 40 listed paths plus the `*` catch-all, and the `<Route index>` landlord dashboard):

**Public**
- `/` - Home page
- `/about` - About GrihaMate
- `/explore` - Browse properties
- `/how-it-works` - How it works page
- `/login` - User login
- `/register` - User registration
- `/forgot-password` - Request a password reset
- `/reset-password` - Set a new password
- `/profile` - User profile
- `/property/:id` - Property details
- `/favorites` - Saved properties
- `/room-request` - Request a room
- `/contact` - Contact page
- `/terms` - Terms of service
- `/privacy` - Privacy policy
- `/help` - Help center
- `/trust-safety` - Trust & Safety

**Seeker dashboard**
- `/dashboard/seeker` - Seeker dashboard
- `/dashboard/seeker/my-requests` - Own room requests
- `/dashboard/seeker/feedback` - Leave feedback
- `/dashboard/seeker/availability-requests` - Availability subscriptions

**Landlord dashboard** (nested under `/dashboard/landlord`)
- `/dashboard/landlord` - Landlord dashboard
- `/dashboard/landlord/requests` - Incoming requests
- `/dashboard/landlord/profile` - Landlord profile
- `/dashboard/landlord/manage-properties` - Manage listings
- `/dashboard/landlord/edit-property/:id` - Edit a listing
- `/dashboard/landlord/properties/:id` - Listing details
- `/dashboard/landlord/list-property` - List a new property

**Admin**
- `/admin` - Admin panel
- `/admin/login` - Admin login
- `/admin/users` and `/admin/users/:id` - Manage users
- `/admin/properties` and `/admin/properties/:id` - Manage properties
- `/admin/premium-users` and `/admin/premium-users/:id` - Premium users
- `/admin/requests` - Property requests
- `/admin/user-feedback` - User feedback

**Payments**
- `/payment/success` - Payment succeeded
- `/payment/failure` - Payment failed

## 🔐 Authentication

The app uses JWT token-based authentication:
- Token is stored in `localStorage`
- User data is stored in `localStorage`
- Protected routes redirect to login if not authenticated

## 🛠️ Technologies Used

- **React 19.2.0** - UI library
- **React Router DOM 7.12.0** - Routing
- **Vite 7.2.4** - Build tool
- **TypeScript 5.9.3** - Type safety
- **Tailwind CSS 4.1.18** - Styling
- **@radix-ui/** - Accessible components
- **Lucide React** - Icon library
- **React Toastify** - Notifications
- **React Hook Form** - Forms
- **Zod** - Schema validation
- **Leaflet** - Maps
- **Recharts** - Charts

## 📝 Migration Notes

This React app was migrated from Next.js with the following changes:

### Replaced:
- ❌ Next.js App Router → ✅ React Router
- ❌ `next/link` → ✅ `react-router-dom` Link
- ❌ `next/navigation` hooks → ✅ React Router hooks
- ❌ Next.js Image → ✅ Standard `<img>` tags
- ❌ Server Components → ✅ Client-side Components

### Preserved:
- ✅ All UI components and designs
- ✅ API integration
- ✅ Authentication logic
- ✅ Form validation
- ✅ State management
- ✅ Styling and animations

## 🐛 Known Issues

- **Lint currently fails**: `npm run lint` reports 198 problems (193 errors, 5 warnings; verified 2026-12-14, down from 230 on 2026-12-13 after removing 32 unused imports) — mostly `@typescript-eslint/no-explicit-any` (138) and unused-variable errors (40), the same pre-existing backlog behind the build failure below. Only 2 are auto-fixable.
- **Build currently fails**: `npm run build` stops at `tsc -b` with 7 pre-existing TypeScript errors (verified 2026-12-14, down from 39 on 2026-12-06 as unused imports were removed) — 4 unused declarations (TS6133: `navigate` in `ForgotPassword.tsx`, `paymentStatus` in `PaymentSuccess.tsx`, `requests` and `handlePayClick` in `DashboardSeeker.tsx`), 2 references to a non-existent `landlordEmail` property on `PropertyDto` (TS2551, `AdminPropertyDetail.tsx`), and one wrong-arity call (TS2554) in `src/pages/property/PropertyDetail.tsx`. `npm run dev` still serves the app, since Vite does not type-check. The remaining `tsc` errors are left for a later pass.

If you encounter any other issues, please report them.

## 📄 License

This project is proprietary software for GrihaMate.

---

Built with ❤️ in Nepal
