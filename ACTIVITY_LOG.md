# Activity Log

## 14 December 2026

### Project repository and Vite React + TypeScript setup

- The repository contains a Vite React + TypeScript project.
- The package manifest defines `dev`, `build`, `lint`, and `preview` scripts.
- The current application entry is `src/main.tsx`, which mounts `src/App.tsx`.
- The generic Vite starter remains in place.
- **Verified:** `npm run build` completed successfully.
- **Not yet verified:** A clean install from the lockfile, deployment behavior, and application feature behavior.

### ESLint selection

- ESLint is selected and configured in `eslint.config.js`.
- The configuration extends JavaScript recommended rules, TypeScript recommended rules, React Hooks recommended rules, and Vite React Refresh rules.
- **Verified:** `npm run lint` completed successfully.
- **Not yet verified:** Type-aware lint rules and a formal CI lint workflow.

### Lucide React installation

- `lucide-react` is declared in `package.json` and represented in `package-lock.json`.
- The package is present in `node_modules`.
- **Verified:** The dependency is recorded and available in the installed dependency tree.
- **Not yet verified:** Lucide icons have not been used in application UI, and no icon-specific visual test has been performed.

### Tailwind CSS v4 installation and initial configuration

- `tailwindcss` and `@tailwindcss/vite` are declared in `package.json` and represented in `package-lock.json`.
- `vite.config.ts` enables the `@tailwindcss/vite` plugin.
- `src/index.css` imports Tailwind CSS v4 with `@import "tailwindcss";`.
- The global CSS establishes the cream background and forest-green text baseline.
- **Verified:** The production build completed successfully with the Tailwind Vite plugin enabled.
- **Not yet verified:** A complete design system, reusable component library, and Tailwind utility usage in application features.

### Documentation foundation

- Replaced the generic Vite README with project-specific documentation for The Borrow Club.
- Added `IMPLEMENTATION.md` as the master milestone checklist.
- Added this `ACTIVITY_LOG.md` initial entry.
- The documentation clearly distinguishes current foundation from planned features.
- **Verified:** The requested documentation files exist and describe the current repository without claiming unimplemented features.
- **Not yet verified:** Feature completion, automated tests, deployment, and production readiness.

## 14 December 2026 - Milestone 2

### Design system and application shell

- Established Tailwind CSS v4 theme tokens for the cream, forest green, sage, warm neutral, typography, radius, and shadow palette.
- Added reusable typed `Button`, `Card`, and `Badge` components.
- Added a responsive `Navbar` with the The Borrow Club wordmark, tagline, anchor navigation, visual-only sign-in state, and mobile menu.
- Added a reusable `Footer` and `AppShell` layout.
- Added a strongly typed `ProductCard` and realistic sample item data.
- Used Lucide React icons for the mobile navigation and product location detail.
- Replaced the generic Vite starter screen with a component-shell preview. No marketplace, authentication, booking, backend, or persistence behavior was added.
- **Verified:** `npm run build` completed successfully.
- **Verified:** `npm run lint` completed successfully.
- **Not yet verified:** Automated component tests, browser visual review, and accessibility audits.

## 14 December 2026 - Hyderabad Marketplace Preview

### Indian marketplace visual redesign

- Reworked the application shell into a Hyderabad-first rental marketplace preview.
- Added a prominent visual-only search field and Hyderabad location selector.
- Added popular category cards for cameras, projectors, power tools, camping, event supplies, kitchen appliances, and travel essentials.
- Added featured rental cards with realistic Indian product names, Indian Rupee pricing, and Hyderabad locality examples.
- Added a compact how-it-works section and a listing-income encouragement section.
- Updated navigation and footer links for a marketplace-style experience.
- Separated marketplace sample data from presentation components.
- Updated the page title to the selected brand tagline.
- Kept search, authentication, booking, listing creation, and backend behavior non-functional.
- **Verified:** `npm run build` completed successfully.
- **Verified:** `npm run lint` completed successfully.
- **Not yet verified:** Browser visual review, responsive viewport checks, and accessibility audits.

## 14 December 2026 - Approved Homepage Mockup Recreation

### Homepage visual implementation

- Recreated the approved homepage structure with a photo-free cream hero, sage decorative shapes, search preview, Hyderabad location selector, and popular search chips.
- Added reusable homepage sections for category browsing, featured rentals, how it works, and the dark forest-green List Your Item banner.
- Added image-led category cards and five featured rental cards using realistic Indian marketplace names and Hyderabad localities.
- Separated homepage sample data from presentation components.
- Added a local SVG marked as a temporary image placeholder because no design/assets image directory was present.
- Kept search, booking, authentication, listing creation, and backend behavior non-functional.
- **Verified:** `npm run build` completed successfully.
- **Verified:** `npm run lint` completed successfully.
- **Not yet verified:** Desktop/mobile visual comparison against the attached mockup, browser viewport checks, and accessibility audits.

## 14 December 2026 - Category Icon Refinement

### Category browsing UI

- Replaced all eight category photographs with consistent Lucide React line icons.
- Applied a consistent forest-green stroke, 28px icon size, and cream, sage, or beige card backgrounds.
- Kept category cards compact and responsive across the approved homepage layout.
- Removed the temporary marketplace placeholder SVG and all category placeholder references.
- Retained verified product photography for featured rental listings.
- Kept search, booking, authentication, listing creation, and backend behavior non-functional.
- **Verified:** `npm run build` completed successfully.
- **Verified:** `npm run lint` completed successfully.
- **Not yet verified:** Browser visual comparison and accessibility audits.

## 15 December 2026 - Functional Marketplace Search

### Search and category filtering

- Made the homepage search input controlled by React state.
- Added case-insensitive matching across rental names, categories, and descriptive text.
- Made all eight category cards selectable with accessible pressed states.
- Combined search and category filters in one filtered rental list.
- Added visible result counts and a clear-filters reset action.
- Added a clean empty state with a reset action when no rentals match.
- Kept the Hyderabad context, existing visual design, product imagery, and sample rental data.
- Kept backend, authentication, booking, and payment behavior out of scope.
- **Verified:** `npm run build` completed successfully.
- **Verified:** `npm run lint` completed successfully.
- **Not yet verified:** Browser interaction tests, automated filter tests, and accessibility audits.

## 15 December 2026 - Filtered Results Layout

### Search result placement

- Positioned active filtered rental results immediately after the hero/search section.
- Kept category browsing below active results and restored the original category-first order when filters are cleared.
- Reused the existing filtering state, `FeaturedRentals`, and `CategorySection` components without duplicate filter logic.
- Updated the active results heading to distinguish matching rentals from the default featured section.
- Preserved the existing result count, clear-filters control, empty state, responsive layout, and Hyderabad context.
- **Verified:** `npm run build` completed successfully.
- **Verified:** `npm run lint` completed successfully.
- **Verified:** `git diff --check` completed successfully.
- **Not yet verified:** Browser interaction tests and responsive visual comparison.

## 15 December 2026 - Complete Navigation System

### Desktop and mobile navigation

- Replaced the previous compact navigation with a premium desktop marketplace navbar.
- Added a compact desktop category mega menu using all eight main categories from the canonical taxonomy.
- Added a mobile category drawer with Browse, List Your Item, account placeholder, Hyderabad location, and all eight main categories.
- Added React Router `Link` and `NavLink` destinations for all internal navigation.
- Added Escape handling, focus restoration, keyboard focus trapping, and background-scroll prevention to the mobile drawer.
- Added click-outside and Escape handling to the desktop category menu.
- Reused the shared category icon component across category cards and navigation.
- Updated the Footer category destination to a canonical category slug.
- Kept listing data, listing types, homepage composition, and page functionality unchanged.
- **Verified:** `npm run build` completed successfully.
- **Verified:** `npm run lint` completed successfully.
- **Verified:** `git diff --check` completed successfully.
- **Verified:** Direct Vite requests for `/browse`, `/list-item`, and all eight canonical category routes returned 200.
- **Not yet verified:** Browser viewport, mouse, keyboard, focus, console, and visual behavior at 320px, 375px, 768px, and 1024px+.

## 15 December 2026 - Main-Category Navigation Refinement

### Category navigation

- Removed subcategory names and subcategory links from the desktop category mega menu.
- Removed subcategory names and nested lists from the mobile category drawer.
- Kept all eight canonical main categories in a compact desktop grid and a clean mobile vertical list.
- Preserved canonical category routes, Lucide icons, cream/forest/sage styling, and existing drawer accessibility behavior.
- Kept subcategory definitions in the shared taxonomy for future Browse-page use.
- **Verified:** `npm run build` completed successfully.
- **Verified:** `npm run lint` completed successfully.
- **Verified:** `git diff --check` completed successfully.
- **Not yet verified:** Browser visual and interaction review at desktop and mobile widths.

## 15 December 2026 - Multi-page Routing Foundation

### Routing milestone 1

- Installed `react-router-dom` for client-side routing.
- Moved the existing homepage composition into `HomePage` while preserving its current design and filtering behavior.
- Added routes for `/`, `/browse`, `/item/:id`, `/categories/:slug`, and `/list-item`.
- Added a shared `AppShell` route layout with the existing Navbar, route outlet, and Footer.
- Added simple placeholder pages for routes that are not implemented yet.
- Added a 404 route with a link back to the homepage.
- Updated desktop and mobile navigation to use React Router `Link` and `NavLink`.
- Preserved the Hyderabad location and visual-only Login/Profile placeholder.
- **Verified:** `npm run build` completed successfully.
- **Verified:** `npm run lint` completed successfully.
- **Verified:** `git diff --check` completed successfully.
- **Verified:** Direct HTTP requests to `/`, `/browse`, `/item/canon-dslr`, `/categories/cameras`, `/list-item`, and `/unknown-route` returned 200 from the Vite server.
- **Not yet verified:** Browser route navigation, mobile keyboard interaction, and rendered route content.

## 15 December 2026 - Permanent Homepage Order

### Homepage structure

- Made `FeaturedRentals` permanently follow `HomeHero`.
- Made `CategorySection` permanently follow `FeaturedRentals`.
- Removed the conditional section-reordering logic introduced by the earlier layout attempt.
- Kept the existing filtering state, matching results, empty state, and clear-filters behavior unchanged.
- Preserved the approved spacing, responsive layout, and Hyderabad context.
- **Verified:** `npm run build` completed successfully.
- **Verified:** `npm run lint` completed successfully.
- **Verified:** `git diff --check` completed successfully.
- **Not yet verified:** Browser interaction tests and responsive visual comparison.

## 16 December 2026 - Trust & Safety Requirements and Incident Handling Design

### Documentation and product architecture

- Created `TRUST_AND_SAFETY.md` as a proposed operational and technical specification; it does not represent an implemented workflow or legal/insurance determination.
- Documented four risk tiers, explicitly leaving monetary thresholds and restricted-category policy for product, legal, and operations review.
- Defined proposed verification states and action boundaries, high-value listing evidence, and the distinction between owner claims and verified/reviewed facts.
- Specified future rental-agreement contents, transparent risk-based deposit principles, and two-sided handover/return evidence with privacy and access controls.
- Documented incident states, role permissions, separate scenario handling, and an eight-step non-return workflow that does not automatically characterize an overdue item as theft.
- Defined moderation, admin decision, appeal, account-restriction, and auditability requirements.
- Recorded unresolved insurer, payment-provider, legal, privacy, operational, and product-owner questions. No protection, compensation, insurance coverage, or legal outcome is promised.
- Added a future Supabase entity/RLS/storage handoff without implementing SQL, backend functionality, or frontend workflows.
- Added Milestone 16 to `IMPLEMENTATION.md` to preserve existing checklist numbering; mapped future booking, listing, dashboard, storage, quality, and deployment work to this specification's decisions and launch gates.
- **Verified:** Documentation changes were reviewed for scope and consistency; `git diff --check` completed successfully.
- **Not implemented or verified:** Legal review, insurer/provider confirmation, operational policy approval, frontend workflows, Supabase/RLS, evidence storage, and incident handling.

## 16 December 2026 - Rental Request and Approval Workflow (Product Milestone 8)

### Frontend-only rental request demonstration

- Added typed request and status contracts plus a LocalStorage-backed demo request store. This is browser-local sample data only; no request is sent to a person or server.
- Added the item-details request form with pickup/return dates, validation, minimum-duration enforcement, and an estimated rental total. The return date is excluded from rental-day calculation.
- Displayed daily rate, duration, estimated rental cost, and the stated deposit separately; added listing-term acknowledgement and handover expectations.
- Added the exact pending-owner-approval confirmation and explicit no-server/no-payment/no-notification disclosures.
- Extended the single demo profile with separate renter requests and a clearly disclosed simulated owner inbox. The owner inbox can create an illustrative incoming request from existing listing data and simulate approval/decline; renter-side pending requests can be cancelled.
- Added guarded demo state transitions for active, returned, overdue, and disputed states. Overdue is not labelled theft, and disputes do not decide fault or resolve themselves.
- Availability remains unconfirmed because the sample listings provide no usable calendar; no dates are represented as available or reserved. Backend owner identity/authorization, real request delivery, payments/deposits, and notifications remain unimplemented.
- **Verified:** `npm run build`, `npm run lint`, and `git diff --check` completed successfully.
- **Verified in browser:** Rental duration and total calculation, insufficient minimum-duration rejection, terms acknowledgement validation, pending-owner-approval confirmation, simulated owner approval/decline, renter cancellation, and request persistence after profile navigation/reload.
- **Not yet verified:** Mobile/responsive visual review and later-dated active/overdue transitions.

## 16 December 2026 - Listing Creation and Management (Product Milestone 9)

### Browser-local listing demonstration

- Implemented the existing `/list-item` route with basic information, canonical category/subcategory selection, item condition and disclosures, INR daily price and separate deposit, minimum rental duration, Hyderabad locality, photos, and owner-provided rental terms.
- Added field validation, required ownership-authority and accuracy acknowledgements, a listing preview, edit-before-publish, stable listing IDs, and browser LocalStorage persistence.
- Local photos accept JPEG, PNG, or WebP up to 1 MB per image, five images, and 2 MB combined. They are stored as data URLs in browser storage, not uploaded; storage quota failures are surfaced without reporting a successful save.
- Added a demo-owner-scoped My Listings section with details links, same-ID editing, pause/reactivate, and confirmed deletion. Active demo listings appear in Browse/category results and Item Details; paused listings are hidden from discovery and cannot receive rental requests.
- Kept existing sample listings and rental-request storage intact. Owner declarations and all listing information remain unverified; no moderation, identity verification, ownership review, availability calendar, backend publishing, or real marketplace status is claimed.
- **Verified in browser:** Invalid empty-form feedback; local photo selection and preview; listing preview and local save; Item Details, Browse, and canonical category integration; editing while preserving the listing ID; pause/reactivate behavior; paused-item request boundary; and confirmed local deletion.
- **Not yet verified:** Responsive/mobile visual and keyboard review, a full browser reload check for stored listing photos, malformed-storage and quota-failure behavior, and automated tests (no test runner is configured).
- **Verified:** `npm run build`, `npm run lint`, and `git diff --check` completed successfully.

## 16 December 2026 - Booking Management and Developer Responsive Preview (Milestone 10)

### Browser-local booking management

- Added separate renter and owner booking-management sections to the illustrative Profile page, reusing the existing rental-request types, LocalStorage service, listing data, and guarded status transitions.
- Added upcoming, active, past, and cancelled filters; booking/request details; and empty states. Owner-side illustrative requests remain clearly identified as simulated and are limited to the current demo profile's listings.
- Added a confirmation step for cancelling pending renter requests. Declining the confirmation leaves the request unchanged.
- Kept rental request and approval actions browser-local. No owner/renter is contacted, no real booking is confirmed, and no payment, deposit collection, notification, insurance, or recovery is claimed.
- Availability updates remain deferred: the project has no reliable booking-backed availability model, and approval must not be presented as a reservation.
- **Verified in browser:** Renter and owner sections render with separate roles; an owner-side illustrative request was approved and its state persisted when opening a fresh page; the cancellation confirmation appeared and declining it left the renter request pending. The existing renter/owner examples, listing details, prices, and deposits remained visible.
- **Not yet verified:** Full manual coverage of every status/filter combination, including active, returned, overdue, disputed and cancelled views; storage recovery from malformed/unavailable storage; automated tests (no test runner is configured).

### Development-only responsive preview

- Added a separate top-level preview shell with an iframe running the normal routed application, avoiding recursive embedding.
- Added accessible desktop (1440px) and mobile (390px) modes with a centered, scaled viewport frame and mode indication. The iframe's actual layout viewport changes with the selected mode; normal visitors are not forced into either layout.
- Preview loading is gated to development and top-level browsing; production builds use the normal application entry without preview controls.
- **Verified in browser:** Desktop and mobile modes rendered the application at their configured viewport widths; route navigation worked; desktop Browse sorting and mobile navigation/filter interactions worked. A fresh page retained existing local listing and booking data.
- **Verified in production output:** The production asset search found no preview-control, component, or 1440px-preview strings; the development-only toolbar is tree-shaken from the production bundle.
- **Verified:** `npm run build`, `npm run lint`, and `git diff --check` completed successfully.
- **Not yet verified:** Manual visual review across additional device/browser sizes, a production browser session, and assistive-technology testing.

### Scope and checklist notes

- Updated Milestone 10's checklist to reflect the implemented browser-local management behavior, while leaving reliable availability updates unchecked and documenting the missing data model.
- At the time of this entry, recorded the checklist discrepancy that Milestone 9: User Dashboard remained unchecked in `IMPLEMENTATION.md`, although the previous request described Milestones 1–9 as implemented. The follow-up dashboard work below later completed and verified that milestone.

## 16 December 2026 - User Dashboard Completion (Milestone 9)

### Browser-local dashboard and activity integrity

- Added four live summary counts from the existing LocalStorage-backed domain records: active listings belonging to the current demo owner, pending renter-submitted requests, upcoming approved renter-submitted rentals, and returned renter-submitted rentals.
- Kept illustrative owner-request examples separate from renter history and excluded them from all dashboard counts.
- Added in-page navigation from summary cards to My Listings and Booking Management.
- Limited renter actions to renter-submitted requests. Owner approval, decline, and other owner-side state actions are available only for illustrative requests tied to listings present in the current demo profile's existing owned-listing records. Examples for other sample owners are read-only.
- Kept the existing localStorage keys and request/listing records. Invalid records are reported; valid records in partially malformed arrays remain visible. Dashboard mutations are blocked when saved data cannot be read safely, preventing writes from replacing unreadable records. Storage read/write issues show a visible status message, and counts display as unavailable rather than misleading zeroes.
- **Verified in browser:** Existing data produced 1 active listing and 1 pending renter request, while approved/declined owner examples did not affect counts. A simulated approval on the demo profile's own listing left renter counts unchanged. Confirmed renter cancellation reduced the pending count from 1 to 0.
- **Verified in browser:** A pending illustrative request for an unowned sample listing exposed no owner actions. An empty-storage origin showed zero counts and the appropriate empty states. Malformed JSON and partially malformed arrays displayed warnings; valid records remained visible where parseable, persistent controls were disabled, and the original stored values remained unchanged after the smoke test. A simulated `SecurityError` on LocalStorage reads displayed unavailable-state messages and dashes instead of false empty counts.
- Restored the original browser LocalStorage values after temporary browser tests. No test harness, test data, extra storage key, dependency, or test-only source change was retained.
- **Verified:** `npm run build`, `npm run lint`, and `git diff --check` completed successfully.
- **Not implemented:** Server-backed identity/authorization, remote persistence, real owner notifications, payment, or confirmed bookings. This milestone remains a clearly labeled local frontend demonstration.

## 17 December 2026 - LocalStorage and Data Management (Milestone 11)

### Versioned typed persistence

- Added a shared typed LocalStorage layer with versioned keys, schema-versioned envelopes, validated reads, safe writes, and storage-error handling.
- Added compatible legacy migration for existing raw listing/request arrays and the previous unversioned location preference. Incompatible schema versions or invalid root shapes are isolated as malformed data and cannot be overwritten by normal mutations.
- Routed user listings, rental requests, and location preference through the shared typed storage helpers. Domain mutations now update in-memory state only after a successful storage write; failed writes do not create optimistic session-only records.
- Added a confirmation-gated Profile reset for this browser's demo listings, rental requests, and location preference. Reset clears only local demo keys and reports failure without claiming success.
- Added development-only opt-in seeding through `?seed-demo=1`. The seed creates a clearly labelled local demo listing and owner-example request only when the relevant storage is ready and empty.
- Kept the existing LocalStorage key names for listings and requests so saved records remain compatible. The location preference moved to a versioned key with legacy-key migration.
- **Verified in browser:** The development-only seed created a local demo listing and pending owner example, and the records remained visible after reload. A malformed local listing record produced an unavailable-state warning and disabled persistent mutations; the reset control cleared the browser-local demo data and returned the profile to empty states.
- **Verified in browser:** Reset was confirmed with the browser dialog and displayed a local success message. The alias-origin test data was reset afterward so the test browser was left without seeded demo records.
- **Verified:** `npm run build`, `npm run lint`, and `git diff --check` completed successfully.
- **Not yet verified:** A real browser quota-exceeded or denied-storage condition, incompatible schema-version migration behavior, and automated storage tests because no test runner is configured.