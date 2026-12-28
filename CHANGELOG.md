# GrihaMate Changelog

## 2026-12-28
- a11y: `PropertyDetail` gallery is keyboard-operable — the hero image is a focusable `role="button"` (Enter/Space opens the lightbox, keys from the nested prev/next/dot buttons ignored), and the thumbnails plus the +N tile are real buttons with aria-labels (`aria-pressed` on the selected thumbnail) instead of clickable divs
- a11y: `MapViewSplit` "Update Location / Search Nearby" is a real `type="button"` instead of a clickable span, so it is focusable and Enter/Space-operable; handler unchanged
- chore: the 0-byte `griha-mate-react/postcss.config.js` is removed — it sat next to the real `postcss.config.mjs` (@tailwindcss/postcss) and config loaders search `.js` first, risking Tailwind being silently dropped; `vite build` verified after removal (237 kB stylesheet with utilities)
- `npm run lint` stays at 0 problems and `npx tsc -b` stays clean
- Frontend README project-structure count refreshed — `components/ui/` is 63 files (was 57, stale since the variant/context files landed)
- No repo-relevant work shipped since 2026-12-27 — only maintenance commits; no user-facing change beyond keyboard access to the gallery and map location action

## 2026-12-27
- lint: `buttonGroupVariants` moves from `components/ui/button-group.tsx` to a new `components/ui/button-group-variants.ts`, clearing one `react-refresh/only-export-components` error; no class strings changed and nothing imported it externally
- lint: `useFormField` and the form field/item contexts move from `components/ui/form.tsx` to a new `components/ui/form-context.ts`, clearing one `react-refresh/only-export-components` error; hook logic unchanged and nothing imported it externally
- lint: `useSidebar` and `SidebarContext` move from `components/ui/sidebar.tsx` to a new `components/ui/sidebar-context.ts`, clearing the last `react-refresh/only-export-components` error; hook logic unchanged and nothing imported it externally
- `npm run lint` drops 3 to 0 problems and now passes; `npx tsc -b` stays clean
- Frontend README Known Issues updated to match (lint passes); root README frontend counts refreshed — 80 component files (63 `ui/`, after the three new variant/context files were added)
- No repo-relevant work shipped since 2026-12-26 — only maintenance commits; no user-facing change

## 2026-12-26
- lint: `badgeVariants` moves from `components/ui/badge.tsx` to a new `components/ui/badge-variants.ts`, clearing one `react-refresh/only-export-components` error; no class strings changed and nothing imported it externally
- lint: `toggleVariants` moves from `components/ui/toggle.tsx` to a new `components/ui/toggle-variants.ts` (consumer `toggle-group` updated), clearing one `react-refresh/only-export-components` error; no class strings changed
- lint: `navigationMenuTriggerStyle` moves from `components/ui/navigation-menu.tsx` to a new `components/ui/navigation-menu-variants.ts`, clearing one `react-refresh/only-export-components` error; no class strings changed and nothing imported it externally
- `npm run lint` drops 6 to 3 problems (3 errors, 0 warnings), all remaining `react-refresh/only-export-components` in `components/ui/` (button-group, form, sidebar); `npx tsc -b` stays clean
- Frontend README Known Issues updated to match (lint 3); root README frontend counts refreshed — 77 component files (60 `ui/`, after the three variant files were added)
- No repo-relevant work shipped since 2026-12-25 — only maintenance commits; no user-facing change

## 2026-12-25
- hooks: admin `Users` fetches through a stable `useCallback` the effect depends on (matching the admin detail pages), clearing the last `react-hooks/set-state-in-effect` error; the page also gains the loading spinner its sibling admin lists already have, so it no longer flashes "No Seekers Found" with zero counts while the request is in flight
- fix: `SidebarMenuSkeleton` no longer calls `Math.random` during render (the last `react-hooks/purity` error) — its 50-89% width is hashed from `React.useId()`, so render is pure and stable while skeletons in a list still vary
- lint: `buttonVariants` moves from `components/ui/button.tsx` to a new `components/ui/button-variants.ts` (consumers `alert-dialog`, `calendar`, `pagination` updated), clearing one `react-refresh/only-export-components` error; no class strings changed
- `npm run lint` drops 9 to 6 problems (6 errors, 0 warnings), all remaining `react-refresh/only-export-components` in `components/ui/`; `set-state-in-effect` and `purity` are cleared; `npx tsc -b` stays clean
- Frontend README Known Issues updated to match (lint 6); root README frontend counts refreshed — 74 component files (57 `ui/`, after `button-variants.ts` was added)
- No repo-relevant work shipped since 2026-12-24 — only maintenance commits; no user-facing change beyond the admin Users loading spinner

## 2026-12-24
- hooks: the navbar no longer copies the stored session into state from effects (2 `set-state-in-effect` cleared) — `readStoredUser()` seeds the initial state (no logged-out flash on first render), `isLoggedIn` is derived from `user !== null` instead of a parallel boolean, and the session re-read plus mobile-menu close on route change use React's adjust-state-during-render pattern; a missing token or unparseable stored user now also clears the stale user instead of only flipping the boolean
- hooks: `MapViewSplit` derives its center/zoom from the `userLocation` prop (`useMemo`, Kathmandu/12 without a location, user/13 with one) instead of copying them into state in an effect (1 `set-state-in-effect` cleared); the memoized center keeps `MapController` from re-centering on unrelated renders
- lint: the byte-identical duplicate `components/ui/use-toast.ts` (nothing imported it; `toaster.tsx` uses `hooks/use-toast`) is deleted, and in the kept copy `actionTypes` — only ever used as a type — is declared as a type instead of a runtime constant, clearing both remaining `no-unused-vars` errors
- `npm run lint` drops 14 to 9 problems (9 errors, 0 warnings), `set-state-in-effect` 4 to 1 (admin `Users`), `no-unused-vars` 2 to 0; the rest is `react-refresh/only-export-components` (7) and 1 `purity`; `npx tsc -b` stays clean
- Frontend README Known Issues updated to match (lint 9); root README frontend counts refreshed — 73 component files (56 `ui/`, after the duplicate's removal) and 10 `lib/` modules (was 9, stale since `errors.ts` landed), page/hook counts re-verified
- No repo-relevant work shipped since 2026-12-23 — only maintenance commits; no user-facing change beyond the navbar rendering the correct signed-in state on first paint

## 2026-12-23
- types: `ai-search-dialog` no longer uses `any` for voice search (6 removed) — lib.dom ships no SpeechRecognition types, so the dialog now declares the minimal Web Speech surface it uses (recognizer, result/error events, window constructors) and narrows the start-listening catch with `instanceof Error` before reading `error.name`
- types: `MapViewSplit`'s popup reads the locally computed distance through a typed `MapProperty` (`PropertyDto & { distance?: number }`) instead of `(property as any).distance` (4 removed), and its cluster icon factory takes the `getChildCount` slice it uses; a distance of exactly 0 now renders instead of being treated as absent
- types: the Leaflet maps drop the last `any` casts (5 removed) — the default-icon fix deletes Leaflet's undeclared `_getIconUrl` through a typed prototype slice in `EnhancedPropertyMap`/`PropertyMap`, the enhanced map's cluster factory is typed, and `PropertyMap`'s `onPropertySelect` admits `null` (as the other maps already did) instead of passing `null as any`. No explicit `any` remains in `src`
- `npm run lint` drops 29 to 14 problems (14 errors, 0 warnings), `no-explicit-any` 15 to 0; the rest is `react-refresh/only-export-components` (7), `set-state-in-effect` (4), the 2 `use-toast` unused vars and 1 `purity`; `npx tsc -b` stays clean
- Frontend README Known Issues updated to match (lint 14)
- No repo-relevant work shipped since 2026-12-22 — only maintenance commits; no user-facing change beyond a 0 km distance now showing in the split-map popup

## 2026-12-22
- types: signed-in user state is `UserDto | null` instead of `any` (8 removed) in the navbar, landlord dashboard/list/manage/profile, seeker dashboard, user profile and admin shell — the type `authAPI.getProfile` already returns, so role, verification and subscription access is checked
- types: admin `Users`/`PremiumUsers` lists, both user-detail pages and the admin dashboard no longer hold API results or card props as `any` (14 removed) — they use `UserDto`/`PropertyDto`/`AdminStats`, `CSSProperties` for animation-delay styles and `LucideIcon` for card icons; frontend `UserDto` gains `subscriptionExpiry`, which the backend DTO sends and the premium pages already read
- types: remaining helper/card `any`s narrowed (7 removed) — `chatWithAI` context is `unknown` (only JSON-stringified), the humanLanguage fallback takes the string its caller passes, `RoomRequest` property types are a const tuple so no cast is needed, OSRM route coordinates are `[lon, lat]` tuples, and admin `Properties`/`Requests` plus landlord `StatsCard` take `CSSProperties`, string class names and `LucideIcon` props
- `npm run lint` drops 58 to 29 problems (29 errors, 0 warnings), `no-explicit-any` 44 to 15, 0 auto-fixable; `npx tsc -b` stays clean
- Frontend README Known Issues updated to match (lint 29)
- No repo-relevant work shipped since 2026-12-21 — only maintenance commits; no user-facing change

## 2026-12-21
- types: `PropertyDetail` and the user `Profile` page no longer use `catch (err: any)` (6 removed) — they use the shared `getErrorMessage` helper, keeping each existing fallback; the request-status check now tests the narrowed message instead of `err.message?.includes`
- types/a11y: `FilterSidebar` takes a typed `ExploreFilters` state (all-string values, `Dispatch<SetStateAction<...>>` setter, `keyof` change handler) instead of `any` (4 removed), and the property-type chips are real toggle `<button>`s with `aria-pressed` instead of clickable `<div>`s, so they are keyboard-operable
- types: landlord `EditProperty`/`ListProperty` form handlers take `ChangeEvent<...>` instead of `any` and build `Partial<PropertyDto>` payloads (the type `propertiesAPI.create`/`update` already accept) instead of `any` objects (7 removed); the video upload narrows `files?.[0]` once
- `npm run lint` drops 75 to 58 problems (58 errors, 0 warnings), `no-explicit-any` 61 to 44, 0 auto-fixable; `npx tsc -b` stays clean
- Frontend README Known Issues updated to match (lint 58)
- No repo-relevant work shipped since 2026-12-20 — only maintenance commits; no user-facing change beyond keyboard-operable property-type filter chips

## 2026-12-20
- types: the five landlord pages (`DashboardLandlord`, `EditProperty`, `ListProperty`, `ManageProperties`, `Profile`) no longer use `catch (err: any)` (10 removed) — they use the shared `getErrorMessage` helper, keeping each existing fallback; `ListProperty`'s free-plan-limit check now tests the narrowed message, so a non-Error throw no longer crashes on `err.message.includes`
- types: `Admin`, `PaymentModal` and `PaymentSuccess` no longer use `catch (err: any)` (7 removed) — same `getErrorMessage` narrowing where a message is shown, plain `catch (err)` where the block only logs
- fix: `Explore`'s reset fetched with the pre-reset filters — `setTimeout(fetchProperties, 0)` kept the old closure, so clearing filters refetched the old search; `fetchProperties` now takes filters/query explicitly as a stable `useCallback`, reset fetches the cleared values directly, and the initial-load effect lists its real deps (the last `exhaustive-deps` warning) without refetching on every keystroke; the mock fallback moved to module scope
- `npm run lint` drops 93 to 75 problems (75 errors, 0 warnings), `no-explicit-any` 78 to 61, `exhaustive-deps` 1 to 0, 0 auto-fixable; `npx tsc -b` stays clean
- Frontend README Known Issues updated to match (lint 75)
- No repo-relevant work shipped since 2026-12-19 — only maintenance commits; no user-facing change beyond Explore reset now actually clearing the search

## 2026-12-19
- hooks: `ai-search-dialog` created its speech recognizer once, so the `onend` callback captured the first render's `onSearch` prop (the remaining `exhaustive-deps` warning there); the prop is now mirrored into a ref the callback reads, so voice search always calls the current handler without recreating the recognizer on every parent render — `exhaustive-deps` down to 1 (`Explore`'s initial-load effect)
- types: the five seeker pages (`AvailabilitySubscriptions`, `DashboardSeeker`, `Feedback`, `MyRequests`, `RoomRequest`) no longer use `catch (err: any)` (11 removed) — they use the shared `getErrorMessage` helper, keeping each existing fallback; `Explore` builds its search query as `PropertySearchParams` instead of `any`, converting the string filter values to numbers as the API client expects
- a11y: the `Explore` search input now carries an `aria-label` (it relied on its placeholder as its only name), and the Search Nearby toggle plus Grid/Map view switcher expose `aria-pressed`
- `npm run lint` drops 106 to 93 problems (92 errors, 1 warning), `no-explicit-any` 90 to 78, `exhaustive-deps` 2 to 1, 0 auto-fixable; `npx tsc -b` stays clean
- Frontend README Known Issues updated to match (lint 93)
- No repo-relevant work shipped since 2026-12-18 — only maintenance commits; no user-facing change beyond the voice-search handler no longer being stale

## 2026-12-18
- hooks: the admin detail pages (`AdminPropertyDetail`, `AdminUserDetail`, `PremiumUserDetail`) recreated their fetch functions every render and omitted them from the `useEffect` dependency arrays; each fetcher is now wrapped in `useCallback([id, navigate])` and the effect depends on it — same fetch-on-id-change behavior, 3 `exhaustive-deps` warnings cleared (2 remain: `Explore`, `ai-search-dialog`)
- types: `Login`, `AdminLogin`, `ForgotPassword` and `ResetPassword` no longer use `catch (err: any)` (4 removed) — the `getErrorMessage` helper `Register` defined locally now lives in `src/lib/errors.ts` (`instanceof Error` narrowing, caller fallback otherwise) and all five auth pages import it; non-Error throws now show the fallback instead of `undefined`. `src/lib/` grows to 10 modules
- a11y: icon-only admin controls now carry `aria-label`s — the property-gallery and KYC-document external-link icons name the image/document, and the Eye buttons in the admin property lists name the property; the `PremiumUserDetail` Eye button also had no `onClick` at all and now navigates to `/admin/properties/:id`
- `npm run lint` drops 113 to 106 problems (104 errors, 2 warnings), `no-explicit-any` 94 to 90, `exhaustive-deps` 5 to 2, 0 auto-fixable; `npx tsc -b` stays clean
- Frontend README Known Issues and the `lib/` module count updated to match (lint 106, 10 modules)
- No repo-relevant work shipped since 2026-12-17 — only maintenance commits; no user-facing change beyond the previously dead Eye button now working

## 2026-12-17
- lint: dropped the remaining 14 unused catch bindings (navbar, humanLanguage, ResetPassword, landlord Dashboard/EditProperty/ManageProperties/Profile, PropertyDetail, seeker AvailabilitySubscriptions/Dashboard/Favorites/MyRequests, user Profile) whose blocks only show a fixed toast/fallback/redirect — 4 were `catch (x: any)`, clearing those `no-explicit-any` errors too — and made `processedQuery` (nlpParser) and `DefaultIcon` (RoomRequest) `const`, clearing both `prefer-const` errors. The only remaining `no-unused-vars` are the two `use-toast` `actionTypes` constants, used only as types
- fix: `ListProperty`'s `formData` `useState` sat after the unverified-account early return, so a landlord whose profile loaded as unverified rendered fewer hooks than the loading render (`react-hooks/rules-of-hooks`); the state declaration now sits with the other hooks at the top
- types: `Register` no longer uses `catch (err: any)` (9 removed) — a `getErrorMessage(err: unknown, fallback)` helper narrows with `instanceof Error` (what `api.ts` and `location.ts` throw) and keeps each existing fallback message; non-Error throws now show the fallback instead of `undefined`
- `npm run lint` drops 143 to 113 problems (108 errors, 5 warnings), `no-explicit-any` 107 to 94, `no-unused-vars` 16 to 2, `prefer-const` and `rules-of-hooks` cleared, 0 auto-fixable left; `npx tsc -b` stays clean
- Frontend README Known Issues updated to match (lint 113, type-check clean)
- No repo-relevant work shipped since 2026-12-16 — only maintenance commits; no user-facing change

## 2026-12-16
- types: `src/lib/api.ts` no longer uses `any` (19 removed) — property search takes `PropertySearchParams`; feedback and availability-subscription clients return `FeedbackDto`/`AvailabilitySubscriptionDto` mirroring the backend DTO/entity; eSewa/Stripe initiate and payment-status responses and `CardDetails` are typed from `PaymentController`'s response maps; the image-upload catch narrows `unknown`. Admin Settings and AvailabilitySubscriptions list state now use those DTOs instead of `any[]`
- lint: dropped 19 unused catch bindings (admin pages plus the two in `api.ts`) whose blocks only show a fixed toast/fallback; 10 were `catch (err: any)`, so those `no-explicit-any` errors clear too. `npm run lint` drops 193 to 143 problems (138 errors, 5 warnings), `no-explicit-any` 138 to 107 and `no-unused-vars` 35 to 16; `npx tsc -b` stays clean
- Frontend README Known Issues updated to match (lint 143, type-check clean)
- No repo-relevant work shipped since 2026-12-15 — only maintenance commits; no user-facing change

## 2026-12-15
- types: frontend `PropertyDto` now declares `landlordEmail`/`landlordPhone` (optional), matching the backend DTO that sends both when a landlord exists — fixes the 2 TS2551 errors in `AdminPropertyDetail.tsx`
- a11y: the five admin images with empty `alt=""` now carry meaningful text — user profile photos name the user (`Users`, `PremiumUsers`, `AdminUserDetail`, `PremiumUserDetail`) and the `Requests` property thumbnail uses the property title
- fix: cleared the remaining `tsc` errors — `PropertyDetail`'s inline card payment now passes `'booking'` and `property.id` to `processStripe` (was 2 of 4 arguments, mirroring `PaymentModal`), and unused declarations were removed (`navigate` in `ForgotPassword`, the never-read `paymentStatus` decode in `PaymentSuccess`, `requests`/`handlePayClick`/`setSelectedRequest` in `DashboardSeeker`); `npx tsc -b` passes clean, `npm run lint` drops 198 to 193 problems (188 errors, 5 warnings)
- Frontend README Known Issues updated to match (lint 193, type-check clean)
- No repo-relevant work shipped since 2026-12-14 — only maintenance commits; no user-facing change

## 2026-12-14
- lint: removed 32 unused imports — admin area (`Properties.tsx` 7, `AdminPropertyDetail.tsx` 3, `Dashboard.tsx` 2, `PremiumUserDetail.tsx` 1, admin `Sidebar.tsx` 2) and landlord/seeker/payment pages (`DashboardLandlord.tsx` 3, `EditProperty.tsx` 3, `LandlordRequests.tsx` 4, `ListProperty.tsx` 1, `ManageProperties.tsx` 2, `AvailabilitySubscriptions.tsx` 1, `DashboardSeeker.tsx` 1, `Feedback.tsx` 1, `PaymentFailure.tsx` 1); `npm run lint` drops from 230 problems (225 errors, 5 warnings) to 198 (193 errors, 5 warnings), with `no-unused-vars` down from 72 to 40 — the remaining backlog is mostly `no-explicit-any` (138)
- a11y: pagination first/previous/next/last icon buttons now carry `aria-label`s (they only had `title`s), page-number buttons get `aria-label="Page N"` plus `aria-current="page"` on the active page; map zoom/locate icon buttons in `EnhancedPropertyMap.tsx` and the `+`/`−` zoom buttons in `PropertyMap.tsx` now carry `aria-label`s
- forms: auth inputs now carry `name` and `autoComplete` attributes — login and admin login (`email`, `current-password`), forgot password (`email`), reset password (`new-password` ×2), and register (`name`, `email`, `one-time-code` for the OTP, `tel`, `new-password` ×2) — so browsers and password managers can fill them correctly
- Frontend README Known Issues updated to match: lint 198 problems (193 errors, 5 warnings) and `tsc -b` down to 7 pre-existing errors (4 TS6133 unused declarations, 2 TS2551 `landlordEmail` references in `AdminPropertyDetail.tsx`, 1 TS2554 in `PropertyDetail.tsx`), both verified today; no new lint or type errors on the changed lines
- No repo-relevant work shipped since 2026-12-13 — only maintenance commits; no user-facing change

## 2026-12-13
- Frontend README: documented the `lint` script (`eslint .`, flat config in `eslint.config.js`, `dist/` ignored, no `--fix` script) and the Vite dev-server port fallback (`strictPort: false` in `vite.config.ts`, so a busy 3000 falls back to 3001+; `host: true` exposes it on the LAN; the backend `cors.allowed-origins` is configured for `http://localhost:3000`, so a fallback origin needs a backend config update); Known Issues now records that `npm run lint` currently reports 230 problems (225 errors, 5 warnings, verified today)
- Root `.gitignore`: added the missing frontend/tooling patterns — `griha-mate-react/coverage/`, `griha-mate-react/.vite/`, `*.tsbuildinfo`, and root `.DS_Store`/`Thumbs.db` (env variants were already covered by `griha-mate-react/.gitignore`; the root file now states `.env.*` with the `.env.example` negation explicitly too, verified with `git check-ignore`)
- a11y: icon-only buttons now carry `aria-label`s — the 360 viewer controls (zoom in/out, reset view, fullscreen, tour hotspot), the AI search dialog mic toggle (with `aria-pressed`) and clear-search button, the mobile filter-sidebar close button, and both map clear-route buttons; targeted ESLint on the touched files shows only pre-existing `no-explicit-any` errors, none on the changed lines
- No repo-relevant work shipped since 2026-12-12 — only maintenance commits; no user-facing change

## 2026-12-12
- Frontend README: API Configuration now states `VITE_API_URL` is read independently in `src/lib/api.ts`, `src/lib/emailService.ts` (its own `API_BASE_URL` copy) and `src/lib/config.ts`, each defaulting to `http://localhost:8081/api` — so the env var is the way to change it, not editing one constant; the Gemini keys (`VITE_GEMINI_API_KEY_1/2/3` plus legacy fallback, read only in `config.ts`) are documented there too
- Backend README: Security Configuration completed against `SecurityConfig` — landlord property-request routes, seeker `my-requests`, authenticated payment/contact, and the `anyRequest().authenticated()` catch-all (which is what covers `GET /api/properties/city/{city}`); noted `/api/auth/profile` sits after the `/api/auth/**` permitAll matcher, so its controller check is the real guard
- Backend README: Database Schema completed from the entities — User gains `profileImageUrl`, `active`, `emailVerified`, subscription fields and timestamps (and the `KycDocumentType` values); Property gains `latitude`/`longitude`, `imageUrls`, `virtualTourUrl`, `features`, `rentedDate` and timestamps (and the `PropertyType` values); PropertyVerification gains timestamps
- No repo-relevant work shipped since 2026-12-11 — only maintenance commits; no user-facing change

## 2026-12-11
- Fixed the last three stale flat page paths in the frontend docs (`TEST_VIRTUAL_TOUR.md`, `VIRTUAL_TOUR_LOCATION_FEATURE.md`, `VOICE_SEARCH_SIMPLIFIED.md`): `src/pages/PropertyDetail.tsx` is now `src/pages/property/PropertyDetail.tsx` and `src/pages/Explore.tsx` is now `src/pages/public/Explore.tsx`, each verified against the tracked file list; a repo-wide grep now finds no remaining flat `src/pages/*.tsx` references in docs except `ADMIN_CREDENTIALS.md`, which was deliberately left untouched because it prints the default admin password in plaintext
- No repo-relevant work shipped since 2026-12-10 — only maintenance commits; no user-facing change

## 2026-12-10
- Fixed stale flat page paths in eight frontend docs (`IMPLEMENTATION_SUMMARY.md`, `HUMAN_AI_IMPLEMENTATION_SUMMARY.md`, `CARD_AVATAR_FIX.md`, `PAGINATION_MOCKDATA_FEATURE.md`, `CONTACT_BUTTON_FIX.md`, `GEMINI_AI_INTEGRATION.md`, `MAP_VIEW_IMPROVEMENTS.md`, `NEARBY_SEARCH_FEATURE.md`): pages now live in grouped folders under `src/pages/` (public, auth, landlord, seeker, property, admin, user), each verified against the tracked file list
- No repo-relevant work shipped since 2026-12-09 — only maintenance commits; no user-facing change

## 2026-12-09
- Fixed stale flat page paths in four frontend docs (`COLOR_PALETTE_GUIDE.md` 15 paths, `QUICK_REFERENCE.md` 2 lines, `FAVORITES_FEATURE.md` 3 paths, `AI_LANGUAGE_QUICK_START.md` 3 paths): pages now live in grouped folders under `src/pages/` (public, auth, landlord, seeker, property, admin, user), so e.g. `src/pages/Explore.tsx` is now `src/pages/public/Explore.tsx` and `src/pages/PropertyDetail.tsx` is now `src/pages/property/PropertyDetail.tsx`, each verified against the tracked file list; other docs still carry the same stale flat paths and were left for a later pass
- Re-verified: the backend still has 56 Java files with 67 endpoint mappings across 12 controllers; the frontend still has 44 page components, 3 hooks and 9 `lib/` modules as the READMEs state
- No repo-relevant work shipped since 2026-12-08 — only maintenance commits; no user-facing change

## 2026-12-08
- Removed three committed one-off div-mismatch debug artifacts from `griha-mate-react/` — `close_divs.txt`, `open_divs.txt` (line dumps from `PropertyDetail.tsx`) and `find_mismatch.py` (a local div-balance checker hardcoding a personal Windows path); nothing references them
- DOCUMENTATION.md: added the two missing payment callbacks — `GET /api/payment/success` and `GET /api/payment/failure` (the eSewa redirect targets in `PaymentController`); the Frontend env section now documents the Gemini keys (`VITE_GEMINI_API_KEY_1/2/3` plus the legacy `VITE_GEMINI_API_KEY` fallback) from `.env.example`, matching `src/lib/config.ts`
- `griha-mate-backend/LINTER_FIXES_PLAN.md`: Spring Boot 3.2.0 commercial support ended 2025-12-31 (now past — 3.2.0 is fully out of support); latest available is 4.2.0 and latest 3.x is 3.5.16 (checked via Maven Central), so the Option A upgrade target moves from 3.5.9 to 3.5.16; the unused-imports section is marked resolved — the three imports are already gone from the code
- Re-verified: the backend still has 56 Java files with 67 endpoint mappings (25 GET, 25 POST, 11 PUT, 6 DELETE) across 12 controllers; the frontend still has 44 page components across the same 8 groups, 74 component files (12 top-level, 57 `ui/`, 2 `admin/`, 2 `landlord/`, 1 `payment/`), 3 hooks and 9 `lib/` modules as the READMEs state; the Technologies versions in the frontend README still match `package.json` (React 19.2.0, Router 7.12.0, Vite 7.2.4, TypeScript 5.9.3, Tailwind 4.1.18); `.env.example` still lists `VITE_API_URL` (default `http://localhost:8081/api`), the numbered `VITE_GEMINI_API_KEY_1/2/3` keys plus the legacy `VITE_GEMINI_API_KEY` fallback, matching `src/lib/config.ts` exactly; the Available Routes list still resolves to the same 40 paths plus the landlord `<Route index>` and the `*` catch-all (41 `path=` attributes in `src/App.tsx`); the backend README's JWT 24-hour claim matches `jwt.expiration=86400000` in `application.properties`, and its CORS `localhost:3000` claim matches both `vite.config.ts` (`server.port: 3000`) and `SecurityConfig`
- No repo-relevant work shipped since 2026-12-07 — only maintenance commits; no user-facing change

## 2026-12-07
- DOCUMENTATION.md: completed the API endpoint lists — Properties gains `GET /api/properties/city/{city}`, `GET /api/properties/search` and `PUT /api/properties/{id}/status`; Admin gains 10 endpoints (stats, property-requests, user-by-id, premium users, landlord properties, reset-verification, both downgrade-subscription variants, property verify/reject); new sections document Contact, Feedback, Notifications, Availability Subscriptions, Property Requests, Room Requests and Subscriptions — all 67 mappings across the 12 controllers are now covered, each verified against its controller and role guard
- DOCUMENTATION.md: corrected the Stripe flow — yesterday's fix presented `PaymentModal` as the only card form, but the property detail page has its own inline "Card Payment" dialog in `PropertyDetail.tsx` (PaymentModal is never imported there); the doc now describes both entry points
- DOCUMENTATION.md: completed the backend env-var list — added `server.port`, `app.base.url`, `app.frontend.url`, `cors.allowed-origins`, the 100MB multipart upload limits, `spring.mail.host`/`port` and `cloudinary.url`, all with placeholder values; corrected the datasource URL to the real one (`createDatabaseIfNotExist`, `useSSL=false`, `serverTimezone=UTC`)
- Re-verified: the backend still has 56 Java files with 67 endpoint mappings (25 GET, 25 POST, 11 PUT, 6 DELETE) across 12 controllers; the frontend still has 44 page components across the same 8 groups, 74 component files (12 top-level, 57 `ui/`, 2 `admin/`, 2 `landlord/`, 1 `payment/`), 3 hooks and 9 `lib/` modules as the READMEs state; the Technologies versions in the frontend README still match `package.json` (React 19.2.0, Router 7.12.0, Vite 7.2.4, TypeScript 5.9.3, Tailwind 4.1.18); `.env.example` still lists `VITE_API_URL` (default `http://localhost:8081/api`), the numbered `VITE_GEMINI_API_KEY_1/2/3` keys plus the legacy `VITE_GEMINI_API_KEY` fallback, matching `src/lib/config.ts` exactly; the Available Routes list still resolves to the same 40 paths plus the landlord `<Route index>` and the `*` catch-all (41 `path=` attributes in `src/App.tsx`)
- No repo-relevant work shipped since 2026-12-06 — only maintenance commits; no user-facing change

## 2026-12-06
- Backend README: fixed the Features list — property viewing is now stated as available to any signed-in user (any role, after login), not seekers only, since `PropertyController` guards the three viewing GET endpoints with `isAuthenticated()`; JWT authentication is now stated as covering Seekers, Landlords and Admins, not just Seekers and Landlords
- Backend README: removed the wrong `Authorization: Bearer {token}` header from the "Upload Image (Public)" snippet — `POST /api/images/upload` is public (`SecurityConfig` permitAll, no auth guard in `ImageController`), matching the other four upload snippets, which correctly show no auth header
- DOCUMENTATION.md: completed the API lists — Authentication now lists all 10 `AuthController` endpoints (added `POST /api/auth/send-otp`, `/verify-otp`, `/forgot-password`, `/validate-reset-token`, `/reset-password`) and Images now lists all 5 `ImageController` endpoints (added `POST /api/images/upload-document`), each verified against its controller
- DOCUMENTATION.md: fixed the Stripe flow — step 2 cited a `/payment/stripe` route that does not exist in `App.tsx`; the card form is the "card" tab inside the `PaymentModal` dialog (`src/components/payment/PaymentModal.tsx`), alongside the eSewa tab
- Frontend README: corrected the false "Known Issues: None at the moment!" line — `npm run build` fails at `tsc -b` with 39 pre-existing TypeScript errors (verified 2026-12-06; mostly TS6133 unused declarations, plus one TS2554 in `PropertyDetail.tsx`); the `tsc` cleanup itself was deliberately left alone, pending the owner's go-ahead
- No repo-relevant work shipped since 2026-12-05 — only maintenance commits; no user-facing change

## 2026-12-05
- Frontend README: fixed the stale Project Structure section — pages are grouped into 8 subfolders (public 13, admin 10, auth 5, landlord 6, seeker 6, payment 2, property 1, user 1 = 44 files), not the flat list shown before; components/ now lists the admin/, landlord/ and payment/ subfolders and the 57 `ui/` files, and lib/ now lists 9 modules including `config.ts`
- Backend README: documented the 6 previously undocumented endpoints — `POST /api/contact/landlord/{propertyId}` (verified seeker contacts a verified landlord), `POST /api/feedbacks/submit`, `GET /api/feedbacks`, `GET /api/feedbacks/check`, `DELETE /api/feedbacks/{id}`, and `POST /api/notifications/email` — the API section now documents 25 of the 67 mappings
- Backend README: fixed wrong role labels — the three property-viewing GET endpoints are `isAuthenticated()` (any signed-in role), not seeker-only, and the Security Configuration section now lists the five public image-upload endpoints alongside `/api/auth/**`
- Re-verified: the backend still has 56 Java files with 67 endpoint mappings (25 GET, 25 POST, 11 PUT, 6 DELETE) across 12 controllers; the frontend still has 44 page components across the same 8 groups, 74 component files (12 top-level, 57 `ui/`, 2 `admin/`, 2 `landlord/`, 1 `payment/`), 3 hooks and 9 `lib/` modules as the READMEs state; the Technologies versions in the frontend README still match `package.json` (React 19.2.0, Router 7.12.0, Vite 7.2.4, TypeScript 5.9.3, Tailwind 4.1.18); `.env.example` still lists `VITE_API_URL` (default `http://localhost:8081/api`), the numbered `VITE_GEMINI_API_KEY_1/2/3` keys plus the legacy `VITE_GEMINI_API_KEY` fallback, matching `src/lib/config.ts` exactly
- No repo-relevant work shipped since 2026-12-04 — only maintenance commits; no user-facing change

## 2026-12-04
- Backend README: documented the Stripe test-mode flow in `PaymentController` (`/api/payment/stripe/initiate` and `/stripe/process` are simulated, no gateway is called) and the `SPRITE_API_KEY` / `SPRITE_API_SECRET` quirk — the vars are read but never sent, default to `test_api_key` / `test_api_secret` when unset, and the name is misspelled `SPRITE` (not `STRIPE`) in the code, so it must not be "fixed"
- README: the backend, frontend and `.env.example` rows now record re-verification 2026-12-04; the frontend README's Available Routes list now records re-verification 2026-12-04
- Re-verified: the backend still has 56 Java files with 67 endpoint mappings (25 GET, 25 POST, 11 PUT, 6 DELETE) across 12 controllers, and all 17 endpoints documented in the backend README still exist in the controllers (auth register/login/profile, properties list/detail/city-search/create/my-properties, the 5 image upload endpoints, eSewa initiate/verify/success/failure); the frontend still has 44 page components across the same 8 groups, 74 component files (12 top-level, 57 `ui/` including the `use-toast.ts` helper, 2 `admin/`, 2 `landlord/`, 1 `payment/`), 3 hooks and 9 `lib/` modules as the README states; the Available Routes list still resolves to the same 40 paths plus the landlord `<Route index>` and the `*` catch-all (41 `path=` attributes in `src/App.tsx`); the Technologies versions in the frontend README still match `package.json` (React 19.2.0, Router 7.12.0, Vite 7.2.4, TypeScript 5.9.3, Tailwind 4.1.18); `.env.example` still lists `VITE_API_URL` (default `http://localhost:8081/api`), the numbered `VITE_GEMINI_API_KEY_1/2/3` keys plus the legacy `VITE_GEMINI_API_KEY` fallback, matching `src/lib/config.ts` exactly
- No repo-relevant work shipped since 2026-12-03 — only maintenance commits; no user-facing change

## 2026-12-03
- README: the backend, frontend and `.env.example` rows now record re-verification 2026-12-03
- Fixed a stale page path in `griha-mate-react/AI_FEATURES.md`: the Files list cited `src/pages/Explore.tsx`, but the Explore page lives at `src/pages/public/Explore.tsx` (as imported in `src/App.tsx`); the other three listed files were already correct
- Re-verified: the backend still has 56 Java files with 67 endpoint mappings (25 GET, 25 POST, 11 PUT, 6 DELETE) across 12 controllers; the frontend still has 44 page components across the same 8 groups (admin 10, public 13, auth 5, landlord 6, seeker 6, payment 2, property 1, user 1), 74 component files (12 top-level, 57 `ui/`, 2 `admin/`, 2 `landlord/`, 1 `payment/`), 3 hooks and 9 `lib/` modules as the README states; `.env.example` still lists `VITE_API_URL` (default `http://localhost:8081/api`), the numbered `VITE_GEMINI_API_KEY_1/2/3` keys plus the legacy `VITE_GEMINI_API_KEY` fallback, matching `src/lib/config.ts` exactly; every public backend method still carries a Javadoc (re-scanned today, zero undocumented) and all 9 `lib/` modules carry a file docblock; no user-facing change shipped since 2026-11-24

## 2026-11-24
- README: the backend, frontend and `.env.example` rows now record re-verification 2026-11-24
- Re-verified: the backend still has 56 Java files with 67 endpoint mappings (25 GET, 25 POST, 11 PUT, 6 DELETE) across 12 controllers; the frontend still has 44 page components, 74 component files (12 top-level, 57 `ui/` including the `use-toast.ts` helper, 2 `admin/`, 2 `landlord/`, 1 `payment/`), 3 hooks and 9 `lib/` modules as the README states; `.env.example` still lists `VITE_API_URL` (default `http://localhost:8081/api`), the numbered `VITE_GEMINI_API_KEY_1/2/3` keys plus the legacy `VITE_GEMINI_API_KEY` fallback, matching `src/lib/config.ts` exactly

## 2026-11-22
- README: the root structure table now records the `.env.example` row as re-verified 2026-11-22
- Re-verified: `.env.example` still lists `VITE_API_URL` (default `http://localhost:8081/api`), the numbered `VITE_GEMINI_API_KEY_1/2/3` keys plus the legacy `VITE_GEMINI_API_KEY` fallback, matching `src/lib/config.ts` exactly; the backend still has 56 Java files with 67 endpoint mappings across 12 controllers and the frontend still has 44 page components, 74 component files, 3 hooks and 9 `lib/` modules as the README states

## 2026-11-20
- README: the root structure table now records the backend and frontend rows as re-verified 2026-11-20
- Backend README: the API Endpoints section now says it is a selected subset (17 documented endpoints) of the 67 mappings the 12 controllers expose, with a pointer to the root README's full breakdown
- Re-verified: the backend still has 56 Java files with 67 endpoint mappings (25 GET, 25 POST, 11 PUT, 6 DELETE) across 12 controllers, and all 17 endpoints documented in the backend README exist in the controllers (auth register/login/profile, properties CRUD + city search + my-properties, the 5 image upload endpoints, eSewa initiate/verify/success/failure); the frontend still has 44 page components across the same 8 groups, 74 component files, 3 hooks and 9 `lib/` modules as the README states, the Available Routes list still resolves to the same 40 paths (6 landlord routes are nested relative paths under `/dashboard/landlord`, plus the landlord index route and the `*` catch-all), and `.env.example` still matches `src/lib/config.ts`

## 2026-11-19
- Fixed the React Router version in `griha-mate-react/README.md`: the Key Features list said v6, but `package.json` pins `react-router-dom` ^7.12.0 (the Technologies section already said 7.12.0)
- Fixed the API Configuration section in `griha-mate-react/README.md`: the snippet read the backend URL from `process.env.VITE_API_URL`, which Vite does not provide — `src/lib/api.ts` uses `import.meta.env.VITE_API_URL`; the env-file instruction now says to copy `.env.example` to `.env.local`, as `.env.example` itself instructs
- Expanded the Available Routes list in `griha-mate-react/README.md` to match `src/App.tsx`: it listed 17 routes but the router defines 40 paths (password-reset pages, `/favorites`, `/room-request`, payment result pages, seeker sub-pages, all landlord nested routes, and most admin routes were missing) — now grouped by area and counted from the router
- Re-verified: the backend still has 56 Java files with 67 endpoint mappings (25 GET, 25 POST, 11 PUT, 6 DELETE) across 12 controllers, including the Stripe endpoints `/api/payment/stripe/initiate` and `/api/payment/stripe/process` in `PaymentController`; the frontend still has 44 page components, 74 component files, 3 hooks and 9 `lib/` modules as the README states, and `.env.example` still matches `src/lib/config.ts`

## 2026-11-18
- Fixed a stale frontend directory name in `IMPLEMENTATION_SUMMARY.md`: the TestSprite section told readers to `cd griha-mate-frontend` and passed it as `--projectPath` / `--projectName`, but the frontend lives in `griha-mate-react` (`griha-mate-frontend` never existed in this repo) — all four references updated so the documented commands work as written
- Fixed the frontend dev-server port in `REACT_MIGRATION_SUMMARY.md`: it cited `http://localhost:5173` (the Vite default) in three places, but `vite.config.ts` sets `server.port` to 3000
- Removed dead code in `PaymentController.processStripePayment` (`/stripe/process`): `expiryDate`, `cvv` and `cardholderName` were extracted from the payload but never read — only `cardNumber` is validated in the simulated Stripe test-mode flow; the standing finding in `LINTER_FIXES_PLAN.md` section 3.1 is now closed and recorded there
- Re-verified: the backend still has 56 Java files with 67 endpoint mappings (25 GET, 25 POST, 11 PUT, 6 DELETE) across 12 controllers; the frontend still has 44 page components, 74 component files, 3 hooks and 9 `lib/` modules as the README states


## 2026-11-17
- Fixed wrong eSewa endpoint paths in `DOCUMENTATION.md`: the Payment Integration flow cited `/api/payments/esewa/initiate` and `/api/payments/esewa/verify`, but `PaymentController` is mapped to `/api/payment` with `POST /esewa` and `POST /verify` — now matches the code and the API Endpoints section of the same document
- Fixed the API client claim in `DOCUMENTATION.md`: the frontend uses Axios (`src/lib/api.ts` imports it), not the Fetch API
- Fixed the deployment commands in `DOCUMENTATION.md`: the built JAR is `griha-mate-backend-1.0.0.jar` (default Maven artifactId-version name, no `finalName` in `pom.xml`), and the production build is served with `npm run preview`, not `npm run dev`
- Closed a `.gitignore` gap: `griha-mate-react/.gitignore` now ignores all `.env.*` variants except `.env.example` — `.env.production` / `.env.staging` holding real Gemini keys were previously committable
- Re-verified: the backend still has 56 Java files with 67 endpoint mappings (25 GET, 25 POST, 11 PUT, 6 DELETE) across 12 controllers; the frontend still has 44 page components, 74 component files, 3 hooks and 9 `lib/` modules as the README states


## 2026-11-16
- Re-verified: the backend still has 56 Java files with 67 endpoint mappings (25 GET, 25 POST, 11 PUT, 6 DELETE) across 12 controllers; every public method in the backend still carries a Javadoc (re-scanned today, zero undocumented)


## 2026-11-15
- Docs: method-level Javadoc added to the last 57 undocumented public methods — all 47 controller endpoints (`Auth` 10, `Property` 9, `PropertyRequest` 7, `RoomRequest` 6, `Payment` 6, `Image` 5, `AvailabilitySubscription` 3, `Subscription` 1) plus the five `SecurityConfig` beans, `DataSeeder.run`, the three `GlobalExceptionHandler` handlers and `UserDetailsServiceImpl.loadUserByUsername`; every public method in the backend now carries a Javadoc
- Re-verified: the backend still has 56 Java files with 67 endpoint mappings (25 GET, 25 POST, 11 PUT, 6 DELETE) across 12 controllers


## 2026-11-14
- Docs: method-level Javadoc added to the service layer — `CloudinaryService` (all six upload/delete methods), `JwtService` (token creation, extraction and validation), `PropertyService` (all nine listing methods including the search-time RENTED repair and the 3-month re-list lock), `AvailabilitySubscriptionService`, `FeedbackService` and `EmailService` (verification-status and raw-HTML senders), `PropertyRequestService` and `RoomRequestService` (all request lifecycle methods), `UserService` (registration, email verification, admin approve/reject and premium upgrade/downgrade), the three DTO `fromEntity` converters, `PasswordResetToken.isExpired`, the app entry point and the `PaymentController` constructor
- Re-verified: the backend still has 56 Java files with 67 endpoint mappings (25 GET, 25 POST, 11 PUT, 6 DELETE) across 12 controllers



## 2026-11-13
- Docs: method-level Javadoc added to the last 20 undocumented controller endpoints — all 14 `AdminController` endpoints (dashboard stats, user and property management, verification and subscription changes) and the 6 endpoints in `FeedbackController`, `NotificationController` and `ContactController`, including their role checks and 400 cases
- Re-verified: the backend still has 56 Java files with 67 endpoint mappings (25 GET, 25 POST, 11 PUT, 6 DELETE) across 12 controllers

## 2026-11-12
- Docs: class-level Javadoc added to the last 14 undocumented backend classes — all nine DTOs, the security/exception-handling classes (`SecurityConfig`, `UserDetailsServiceImpl`, `JwtAuthenticationFilter`, `GlobalExceptionHandler`) and the `GrihaMateApplication` entry point; every class in the backend now carries a class-level Javadoc
- Re-verified: the backend still has 56 Java files with 67 endpoint mappings (25 GET, 25 POST, 11 PUT, 6 DELETE) across 12 controllers

## 2026-11-11
- `LINTER_FIXES_PLAN.md`: section 3.1 corrected — its Sprite API framing, endpoint, and line numbers are stale since the Nov 9 Stripe correction; the note now records that `spriteApiKey` / `spriteApiSecret` live in `/stripe/initiate`, the flow is documented as simulated Stripe test mode with no production gateway, and that the unused-variable finding still stands for `expiryDate` / `cvv` / `cardholderName` in `/stripe/process` (only `cardNumber` is validated)
- Re-verified: the backend still has 56 Java files with 67 endpoint mappings (25 GET, 25 POST, 11 PUT, 6 DELETE) across 12 controllers, the frontend still holds 44 page components across the 8 groups (admin 10, public 13, auth 5, landlord 6, seeker 6, payment 2, property 1, user 1) and 74 component files (12 top-level, 57 `ui/`, 2 `admin/`, 2 `landlord/`, 1 `payment/`), 3 hooks and 9 `lib/` modules, and no `Sprite` references remain outside the `SPRITE_API_KEY` / `SPRITE_API_SECRET` env-var names in `PaymentController` and the `TestSprite` tool references

## 2026-11-10
- README: the Stripe card-payment endpoints now carry their full paths (`/api/payment/stripe/initiate`, `/api/payment/stripe/process`) — the Payments line listed the bare `/stripe/*` paths, which 404 because `PaymentController` is mapped to `/api/payment`
- `COMPLETION_STATUS.md`: the Sprite gateway name is corrected to Stripe throughout — the completed card-payment feature, the endpoint list (`/api/payment/sprite/*` -> `/api/payment/stripe/*`), and the production next step, which wrongly told setup to add real Sprite API keys (the flow is simulated; the `SPRITE_API_KEY` / `SPRITE_API_SECRET` env vars are read but never sent anywhere, so there is no production gateway to enable)
- `IMPLEMENTATION_SUMMARY.md`: the Sprite gateway name is corrected to Stripe in the payment-integration items; the `TestSprite` testing-tool references stay untouched, as in the other doc
- Re-verified: the backend still has 56 Java files with 67 endpoint mappings (25 GET, 25 POST, 11 PUT, 6 DELETE) across 12 controllers, the frontend still holds 44 page components across the 8 groups (admin 10, public 13, auth 5, landlord 6, seeker 6, payment 2, property 1, user 1) and 74 component files (12 top-level, 57 `ui/`, 2 `admin/`, 2 `landlord/`, 1 `payment/`), and no `Sprite` references remain outside the `SPRITE_API_KEY` / `SPRITE_API_SECRET` env-var names in `PaymentController` and the `TestSprite` tool references

## 2026-11-09
- Fixed a broken card-payment flow: `PropertyDetail.tsx` called `paymentAPI.initiateSprite()` / `processSprite()`, which do not exist — `paymentAPI` only defines `initiateStripe()` / `processStripe()` (backed by `/api/payment/stripe/initiate` and `/stripe/process`), so clicking "Pay with Card" threw a TypeError; the three call sites now use the Stripe methods that exist
- `PaymentController`: corrected the misleading "Sprite Test API" comments — the Stripe flow is fully simulated in test mode (test transaction id fabricated, card validated locally, no external gateway call) and the `SPRITE_API_KEY` / `SPRITE_API_SECRET` env vars are read but never sent anywhere
- `DOCUMENTATION.md`: the "Sprite" gateway story is corrected throughout — no `sprite.api.*` properties exist; the setup list, feature list, tech stack, payment-flow section, env-var block and troubleshooting note now describe the simulated Stripe test-mode flow
- Re-verified: the backend still has 56 Java files with 67 endpoint mappings (25 GET, 25 POST, 11 PUT, 6 DELETE) across 12 controllers, the frontend still holds 44 page components, and no `Sprite` references remain in the frontend sources

## 2026-11-08
- `DOCUMENTATION.md`: frontend stack corrected from stale Next.js 16 to React 19 + Vite 7 (the Next.js to React migration), and the Payments endpoint list corrected to the real `PaymentController` paths (`/api/payment/esewa`, `/verify`, `/stripe/initiate`, `/stripe/process`)
- Re-verified: the backend still has 56 Java files with 67 endpoint mappings (25 GET, 25 POST, 11 PUT, 6 DELETE) across 12 controllers, the frontend still holds 44 page components, and the Stripe endpoints are still in `PaymentController`

## 2026-11-07
- README: `.env.example` row now states it is read by `src/lib/config.ts`, where `VITE_API_URL` defaults to `http://localhost:8081/api` when unset, counted from `.env.example` and `src/lib/config.ts`
- Re-verified: the 12 controller names in the README (auth, admin, properties, payments, notifications, contact, feedback, images, availability subscriptions, property requests, room requests, subscriptions) match the 12 files in `controller/`, and the Stripe endpoints `/stripe/initiate` + `/stripe/process` are still in `PaymentController`

## 2026-11-06
- README: backend row now states the 67 endpoint mappings (25 GET, 25 POST, 11 PUT, 6 DELETE) across the 12 controllers, counted from the controller sources
- Re-verified: all 12 backend controller files still present

## 2026-11-05
- README: frontend row now states the per-group page counts (admin 10, public 13, auth 5, landlord 6, seeker 6, payment 2, property 1, user 1 = 44), counted from `griha-mate-react/src/pages/`
- Re-verified: all 12 backend controller files still present

## 2026-11-04
- README: backend row now states the per-package breakdown (12 controllers, 10 entities, 10 repositories, 9 DTOs, 9 services, 3 config, 1 security, 1 exception, plus the application class), counted from `griha-mate-backend/src/`
- Re-verified: all 12 backend controller files still present

## 2026-11-03
- README: frontend row now names the 3 hooks (use-mobile, use-toast, useIdleTimer), counted from griha-mate-react/src/
- Re-verified: all 12 backend controller files still present

## 2026-11-02
- README: frontend row now counts the component/hook/lib files (74 components, 3 hooks, 9 lib modules), counted from griha-mate-react/src/
- Re-verified: all 12 backend controller files still present

## 2026-11-01
- README: backend row now states 56 Java files across 8 packages, counted from griha-mate-backend/src/
- Re-verified: all 12 backend controller files still present

## 2026-10-31
- README: React row now counts its page components (44 across 8 groups: admin, auth, landlord, payment, property, public, seeker, user), counted from griha-mate-react/src/pages/
- Re-verified: backend still runs on port 8081 and Spring Boot 3.2.0 / Java 17, matching the README setup section

## 2026-10-30
- README: backend structure row now counts its 12 controllers, counted from griha-mate-backend controller sources
- Re-verified: backend still runs on port 8081 and Spring Boot 3.2.0 / Java 17, matching the README setup section

## 2026-10-29
- README: corrected the AI feature description - natural-language property search (text input, optional voice) powered by Gemini, matching AI_FEATURES.md, not voice-only
- Re-verified the README feature claims: Stripe endpoints live in `PaymentController`, backend port 8081 matches `server.port`, React 19 + Vite 7 match griha-mate-react/package.json

## 2026-10-28
- README: documented the frontend env template precisely - numbered `VITE_GEMINI_API_KEY_1/2/3` keys plus the legacy single-key fallback, matching griha-mate-react/.env.example
- Re-verified the README feature claims: Stripe endpoints live in `PaymentController`, backend port 8081 matches `server.port`, `AI_FEATURES.md` exists

## 2026-10-27
- README: pinned the frontend to React 19 + Vite 7 in the structure table, matching griha-mate-react/package.json

## 2026-10-26
- README: pinned the backend to Spring Boot 3.2.0 in the structure table (was unversioned 3.2) and documented `griha-mate-react/.env.example` — the frontend setup now tells developers to copy it to `.env.local` instead of hand-writing variables
- Re-verified the README feature claims: Stripe endpoints live in `PaymentController`, backend port 8081 matches `server.port`, `AI_FEATURES.md` exists — docs accurate

## 2026-10-25
- Added `griha-mate-react/.env.example`: the root README told developers to set `VITE_API_URL` in `.env.local`, but no template existed — it now covers every variable `src/lib/config.ts` reads (`VITE_API_URL`, the Gemini `_1`/`_2`/`_3` fallback chain plus the legacy key), placeholders only
- Re-verified the README feature claims: Stripe endpoints live in `PaymentController`, backend port 8081 matches `server.port`, `AI_FEATURES.md` exists — docs accurate

## 2026-10-24
- Fixed a stale README claim: the Stripe card-payment endpoints (`/stripe/initiate`, `/stripe/process`) are live code in `PaymentController`, not "in history" — the Payments bullet now describes both eSewa and Stripe
- Re-verified the README structure table: `griha-mate-react/AI_FEATURES.md` exists as documented, backend port 8081 matches `server.port` in `application.properties`, frontend README port (3000) and API URL (8081/api) claims still accurate; yesterday's `spring.mail.username` observation remains pending Saurav's call — no changes needed

## 2026-10-23
- Fixed stale dev-server port in `griha-mate-react/README.md` (said `http://localhost:5173`, but `vite.config.ts` sets port 3000) — small docs accuracy fix
- Observation for Saurav: `spring.mail.username` in the backend `application.properties` is a BookBridge-suffixed Gmail address (present since the initial commit); mail IS used (OTP emails via `EmailService`), so confirm whether it is intentional before changing — left untouched
- Re-verified the backend README config section against `application.properties`: ports (8081) and `jwt.secret` guidance still accurate


## 2026-10-22
- Removed three genuinely unused imports in the backend (`PropertyService` in `AdminController`, `java.util.HashMap` in `ContactController`, `java.math.BigDecimal` in `RoomRequestService`) — verified no references in the file bodies
- Re-verified README setup docs against the code: ports (8081) and the `jwt.secret` note are still accurate; no doc changes needed today

## 2026-10-21
- Fixed stale backend port (8080 -> 8081) in `griha-mate-backend/README.md`, `griha-mate-react/GEMINI_AI_INTEGRATION.md`, and `griha-mate-react/HOW_TO_LOGIN_ADMIN.md` to match `server.port=8081` in `application.properties`
- Documented `jwt.secret` as a must-set local value in the backend README setup guide (the committed value is a redacted placeholder)
- Audited the repo for new committed secrets after the 2026-10-20 redaction of the Cloudinary API key/secret and eSewa merchant secret: no new secrets found; Gemini keys in `config.ts` remain environment-backed placeholders

## 2026-10-20
- Removed the real Cloudinary API key/secret (embedded in `cloudinary.url`) and the eSewa merchant secret committed in `griha-mate-backend/src/main/resources/application.properties` in an earlier revision; replaced with placeholders plus warning comments. The old values remain in git history, so rotate the Cloudinary API key/secret in the Cloudinary dashboard and the eSewa secret in the eSewa merchant dashboard

## 2026-10-19
- Removed the real Gmail app password that was committed in `griha-mate-backend/src/main/resources/application.properties` since the initial commit; replaced with a placeholder. The old value remains in git history, so rotate the app password in the Google account
- Added a warning comment above the mail password line pointing to the app-password setup instructions

## 2026-10-17
- Removed leftover debug `console.log` statements from frontend components (AI search dialog, Gemini service, Explore voice search, availability subscriptions); kept logs that record real fallback behavior
- Added file-header JSDoc to App entry, core components, frontend lib modules, and key pages

## 2026-10-15
- Added class-level Javadoc to all REST controllers (11), JPA entities (10), service classes (8), and repository interfaces (10)

## 2026-10-13
- Fixed frontend setup docs: `VITE_API_URL` (not `NEXT_PUBLIC_API_URL`), `npm run dev` (not `npm start`) in root README and `DOCUMENTATION.md`
- Fixed `app.base.url` in `application.properties` to match `server.port` (8081)
- Added class-level Javadoc to `AuthController` and `DataSeeder`

## 2026-10-11
- Added root README: overview, features, structure, docs index, setup
- Added CHANGELOG covering the January 2026 build history
- Fixed `DOCUMENTATION.md`: backend port 8080→8081, frontend directory name

## 2026-01-19
- Applied pending fixes across the platform (`apply all the fixes`)
- Enhanced the voice-interactive search feature (`enhance the voice interactive feaature`)

## 2026-01-18
- Managed system and user flow (`managing the system and the user flow`)
- Processing fixes (`fixing in the processing part`)
- Admin verification adjustments (`Adjusting admin verification`)

## 2026-01-17
- Refined the property detail page (`refining the property detail page`)
- Premium model implementation (`implementing premium model`)
- Premium upgrade payment flow with Stripe and eSewa (`Implement premium upgrade payment flow with Stripe and eSewa`)
- Refined landlord dashboard, added seeker features (`refined landlord dashboard and added seeker features`)

## 2026-01-16
- Subscription logic implementation (`implementing the subscription logic`)
