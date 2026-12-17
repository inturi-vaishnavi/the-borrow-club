# The Borrow Club - Implementation Master Checklist

This checklist is the master implementation plan for The Borrow Club. Every task begins unchecked unless it has been genuinely implemented and verified.

## Milestone 1: Project Setup and Foundation

- [ ] Confirm the repository is initialized and the expected project files are tracked.
- [ ] Verify Node.js and npm versions required by the selected Vite toolchain.
- [ ] Verify `npm ci` installs the locked dependency graph without errors.
- [ ] Verify `npm run dev` starts the application and serves the expected local URL.
- [x] Verify `npm run build` completes successfully.
- [x] Verify `npm run lint` completes successfully.
- [ ] Verify the React entry point mounts the application in `src/main.tsx`.
- [x] Verify Tailwind CSS v4 is loaded through `@tailwindcss/vite`.
- [x] Verify `@import "tailwindcss";` is present in the global stylesheet.
- [ ] Verify Lucide React is installed and importable without adding dependencies.
- [x] Review the Vite and TypeScript configuration for project-specific requirements.
- [x] Install React Router for initial multi-page routing.
- [x] Add shared route layout with Navbar, route outlet, and Footer.
- [x] Add initial routes for Home, Browse Rentals, Item Details, Category, and List Your Item.
- [x] Add a 404 route with a link back home.
- [x] Use React Router Link/NavLink for internal navigation.

**Acceptance criteria:** A clean install, development server, production build, and lint command all complete without errors. The current starter remains visible until application work begins.

## Milestone 2: Design System and Reusable Components

- [x] Define Tailwind theme tokens for cream, forest green, muted sage, and neutral colors.
- [x] Define typography tokens for editorial headings and readable body text.
- [x] Define spacing, border, radius, shadow, and focus-ring tokens.
- [x] Define reusable button variants and sizes.
- [ ] Define reusable input, textarea, checkbox, radio, and select styles.
- [x] Create a reusable card component with consistent spacing and borders.
- [x] Create reusable badges and status indicators.
- [ ] Create a reusable modal/dialog component with focus handling.
- [ ] Create reusable toast/notification components.
- [ ] Create reusable loading and skeleton components.
- [ ] Create reusable empty-state and error-state components.
- [ ] Document component usage and variant decisions.
- [x] Create a responsive Navbar with brand, tagline, navigation links, visual-only Login/Profile, and mobile navigation.
- [x] Create a compact desktop category mega menu from the canonical category taxonomy.
- [x] Create an accessible mobile category drawer with main-category navigation only.
- [x] Close mobile navigation after route selection and prevent background scrolling while open.
- [x] Support Escape, focus restoration, and keyboard focus trapping in the mobile drawer.
- [x] Create a reusable Footer with brand identity and useful navigation links.
- [x] Create a consistent application shell layout for future pages.
- [x] Create a strongly typed ProductCard with realistic sample item data.
- [x] Use Lucide React icons for appropriate shell and card UI.
- [x] Create a reusable MarketplaceSearch preview with Hyderabad location.
- [x] Create reusable category cards for planned Indian rental categories.
- [x] Create a responsive marketplace shell preview with hero, categories, featured rentals, how-it-works, and listing CTA sections.

**Acceptance criteria:** Components use the shared tokens, support keyboard interaction, and remain visually consistent across responsive breakpoints.

## Milestone 3: Landing Page

- [x] Replace the generic Vite starter with The Borrow Club landing page.
- [x] Add the tagline "Borrow. Share. Belong."
- [ ] Create a clear hero section with primary and secondary calls to action.
- [x] Explain the renter and owner value propositions.
- [x] Add a concise "how it works" section.
- [x] Add a featured or recently available items section using planned sample data.
- [ ] Add trust, safety, and community messaging without unsupported claims.
- [x] Add footer navigation and legal placeholders only where required.
- [ ] Verify that all links and calls to action lead to implemented destinations.
- [ ] Verify responsive behavior from mobile to desktop.

- [x] Create a photo-free hero with cream space and subtle sage decorative shapes.
- [x] Add a visual-only search field, Hyderabad selector, and popular search chips.
- [x] Create a compact category browsing section with Lucide line icons and cream, sage, and beige tones.
- [x] Create featured rental cards for Canon DSLR, projector, cordless drill, camping tent, and stand mixer.
- [x] Create a dark forest-green List Your Item banner.
- [x] Remove temporary category placeholder images and references.

**Acceptance criteria:** The landing page communicates the concept, uses the design system, and contains no generic Vite content or dead primary actions.

## Milestone 4: Marketplace and Product Discovery

- [ ] Define typed product/listing models.
- [ ] Define a marketplace data source for the MVP.
- [ ] Create a marketplace page layout.
- [ ] Render product cards from typed data.
- [ ] Show item name, image, price, availability, location, and category.
- [ ] Add a clear empty state when no listings are available.
- [ ] Add loading and error states for data retrieval.
- [ ] Add navigation from product cards to product details.
- [ ] Verify stable behavior for missing optional fields.
- [ ] Verify that marketplace content is readable on narrow screens.

**Acceptance criteria:** Marketplace items render from a typed source and all visible fields have defined fallback behavior.

## Milestone 5: Search, Categories and Filters

- [x] Add a search input with accessible labeling.
- [x] Implement case-insensitive text search across relevant listing fields.
- [x] Add category options derived from available listing data.
- [ ] Add price-range filtering.
- [ ] Add availability/date filtering where booking dates are available.
- [ ] Add location or distance filtering only when location data is defined.
- [x] Add clear/reset filter controls.
- [x] Add visible result counts.
- [x] Handle no-results states with useful reset actions.
- [x] Keep featured rentals immediately after the hero in every filter state.
- [x] Keep category browsing after featured rentals in every filter state.
- [ ] Preserve filter state during in-session navigation where appropriate.
- [ ] Verify search and filters compose correctly rather than overwrite one another.

**Acceptance criteria:** Search and filters produce predictable results, reset cleanly, and remain usable with keyboard and screen readers.

## Milestone 6: Product Details

- [ ] Create a product detail route/view.
- [ ] Show the complete item description and rental terms.
- [ ] Show the owner identity and relevant public information.
- [ ] Show price, minimum/maximum rental period, and deposit if applicable.
- [ ] Show availability and item condition.
- [ ] Show image gallery or a clear image fallback.
- [ ] Add an accessible rental date/booking entry point.
- [ ] Add related-item suggestions only when data exists.
- [ ] Handle invalid or missing product IDs with an error state.
- [ ] Verify browser back navigation and direct-link behavior.

**Acceptance criteria:** Every product detail view is deterministic, handles missing data safely, and exposes a valid path to booking.

## Milestone 7 (product sequence Milestone 8): Rental Request and Approval Workflow

The product request calls this Milestone 8. This master checklist retains its existing numbering to avoid shifting the later checklist milestones. This milestone currently implements local frontend demonstrations only; a request is never a confirmed booking.

- [x] Define typed rental request and request-status models for the frontend demo.
- [x] Add an item-details request form with pickup and return dates.
- [x] Validate required dates, reject past pickup dates, require return after pickup, and enforce each listing's minimum duration.
- [ ] Check date selections against reliable availability data. Current sample listings have no usable availability calendar; the UI must not imply dates are available.
- [x] Calculate rental duration with the return date excluded and calculate estimated rental cost deterministically.
- [x] Display duration, daily price, estimated rental cost, and the separately stated deposit before submission.
- [x] Require acknowledgement of listing terms and handover expectations before request submission.
- [x] Create a stable-ID local demo request with Pending owner approval status; explicitly state no owner is contacted and no booking/payment occurs.
- [x] Persist demo requests in this browser's LocalStorage and surface when browser persistence is unavailable.
- [x] Add distinct renter-request and simulated owner-inbox sections to the single-profile model.
- [x] Add simulated owner approve/decline and renter pending-cancel actions; prevent invalid status transitions.
- [x] Add demo transitions for approved, active, returned, overdue, and disputed states without automatic return or fault decisions.
- [ ] Implement a real backend request, owner identity/authorization, notifications, or booking confirmation.
- [ ] Implement payment/deposit collection, cancellation/refund policy, or reliable booking availability.
- [ ] Add a workflow test suite when a project test runner is introduced.

**Acceptance criteria:** A valid request is saved only to the local browser and displayed as pending owner approval. It is not a real booking, is not sent to an owner, and does not trigger a payment or notification. Invalid dates and insufficient duration are rejected. The return date is exclusive when calculating rental days. The local demo owner view can approve/decline an explicitly illustrative incoming request; invalid transitions are blocked. Availability, backend identity/authorization, payment, and real notification behavior remain deferred.

## Milestone 8 (product sequence Milestone 9): Listing Creation and Management

The checklist keeps its established numbering; this is the listing-creation milestone requested as product Milestone 9. The current implementation is a browser-local demonstration for the illustrative profile only.

- [x] Reuse the canonical marketplace listing contract and category/subcategory taxonomy; add optional owner-provided details and a separate local ownership/status record.
- [x] Build `/list-item` sections for title, canonical category/subcategory, description, condition, optional brand/model, accessories and damage disclosures, INR pricing/deposit/minimum duration, Hyderabad locality, photos, and rental terms.
- [x] Validate required disclosures, valid taxonomy values, positive daily price, non-negative deposit, minimum duration, and owner declarations before showing the preview.
- [x] Add an item preview using the existing product-card conventions, with a return-to-edit path before publishing.
- [x] Select, preview, and remove up to five local JPEG/PNG/WebP images; enforce 1 MB per file and 2 MB combined, store image data URLs locally rather than transient blob URLs, and use existing missing-image fallbacks.
- [x] Save new listings with stable IDs in browser LocalStorage and label them as local demo data, not platform-reviewed/verified/approved or real-marketplace listings.
- [x] Integrate active local listings into Browse and category results and resolve them on Item Details; paused listings are omitted from discovery and cannot receive demo rental requests.
- [x] Add a My Listings view scoped to the current demo owner, with details, same-ID editing, pause/reactivate, and confirmed deletion.
- [x] Validate and ignore malformed listing records; surface local-storage write failures without reporting a successful save.
- [ ] Add automated tests when a project test runner is introduced.
- [ ] Implement authentication/authorization, remote persistence, image hosting, moderation or ownership verification, availability, and real marketplace publishing.

**Acceptance criteria:** A valid owner-provided listing is previewed before being saved locally, can be opened from Browse/category results and Item Details, and can be edited without changing its ID. Only records belonging to the current demo owner expose management controls. Pausing hides a listing from discovery; confirmed deletion removes its local record. Invalid input or a storage failure does not report a successful save. None of these demo states imply identity checks, independent ownership verification, platform moderation, confirmed availability, or publication to a real marketplace.

## Milestone 9: User Dashboard

- [x] Define the MVP single-account demo profile state; one profile can borrow and lend.
- [x] Create a dashboard layout with renter and owner sections.
- [x] Display dynamic counts for the profile's active listings, pending renter requests, upcoming approved rentals, and returned rentals.
- [x] Add navigation to listing management.
- [x] Add navigation to booking management.
- [x] Display renter requests and owner-side examples from browser-local request data, keeping illustrative examples separate from renter activity.
- [x] Add empty states for users with no listings or requests.
- [x] Ensure renter and owner actions are limited to the appropriate local request source and listing ownership records.
- [x] Verify dashboard behavior after storage is cleared, malformed, partially malformed, and inaccessible.

**Acceptance criteria:** Dashboard summary values derive from browser-local domain records. Illustrative examples are clearly separated and excluded from renter counts/history; simulated actions are labeled and role-gated. No static placeholder metrics or actions are represented as real account activity.

## Milestone 10: Booking Management

- [x] Create renter booking history and upcoming-request views using browser-local demo requests.
- [x] Create owner request and booking-management views, clearly separated from renter activity.
- [x] Display request status, dates, item, estimated price, deposit, and participant context.
- [x] Support the existing demo workflow's owner approval/decline, renter cancellation, and eligible rental status actions.
- [x] Prevent invalid status transitions through the existing rental-request transition rules.
- [x] Require confirmation before cancelling a pending renter request.
- [ ] Update availability after a booking status change where applicable. No booking-backed availability model exists; approval does not reserve dates or establish availability.
- [x] Add filters for upcoming, active, past, and cancelled requests/bookings.
- [x] Add empty states for booking categories.
- [x] Verify browser-local request updates persist after navigating to a fresh page.

**Acceptance criteria:** Renter and owner views present the same browser-local request record with transparent demo status, dates, listing and cost context. Invalid transitions are blocked, and pending renter cancellation requires confirmation. These demonstrations do not contact another user, confirm a real booking, collect money, send notifications, or establish listing availability. Availability synchronization remains deferred until a reliable booking-backed availability model exists.

**Checklist note:** Milestone 9 was completed and browser-verified after the follow-up dashboard audit on 16 December 2026.

## Milestone 11: LocalStorage and Data Management

- [x] Define versioned LocalStorage keys and a schema-versioned storage envelope.
- [x] Create typed storage read/write helpers.
- [x] Validate data read from LocalStorage before use.
- [x] Add migration for compatible legacy values and a confirmed reset for incompatible or unsafe stored versions.
- [x] Add safe handling for unavailable, denied, or full storage.
- [x] Add a development-only sample-data seeding strategy using a query flag.
- [x] Add a clearly described, confirmation-gated reset option for local demo data.
- [x] Centralize domain persistence through typed repository/service functions.
- [x] Avoid optimistic UI updates; domain mutations update only after a successful storage write.
- [x] Verify persistence across reloads in the same browser profile.
- [x] Verify the app isolates malformed JSON and invalid object shapes without overwriting saved data.

**Acceptance criteria:** Storage failures do not crash the app, malformed data is isolated, and all domain reads/writes use the same typed layer. Compatible legacy arrays and location values migrate to the versioned schema; incompatible or invalid data remains unavailable for mutation until a clearly described reset is confirmed. Development-only seeding is opt-in and production builds do not expose it.

## Milestone 12: Validation, Notifications and Error States

- [ ] Define shared validation rules and error-message wording.
- [ ] Validate all form fields on submit and at appropriate interaction points.
- [ ] Associate field errors with inputs using accessible descriptions.
- [ ] Add success notifications for completed mutations.
- [ ] Add failure notifications for storage and data errors.
- [ ] Add loading indicators for asynchronous or simulated operations.
- [ ] Add retry behavior for recoverable errors.
- [ ] Add route-level and component-level error states.
- [ ] Ensure notification messages are announced to assistive technology.
- [ ] Verify that errors do not leave the UI in a misleading success state.

**Acceptance criteria:** Every mutation has a clear success or failure outcome and every form error is understandable and programmatically associated.

## Milestone 13: Responsive Design and Accessibility

- [x] Add a development-only desktop/mobile preview shell that changes the embedded application's actual viewport width (1440px desktop / 390px mobile); exclude its controls from production builds.
- [ ] Define mobile, tablet, and desktop breakpoints.
- [ ] Verify all primary pages at narrow, standard, and wide widths.
- [ ] Ensure no horizontal overflow or clipped controls.
- [ ] Verify touch target sizes and spacing.
- [ ] Provide visible keyboard focus indicators.
- [ ] Use semantic landmarks and heading hierarchy.
- [ ] Add accessible names for icon-only actions.
- [ ] Verify keyboard navigation for menus, dialogs, filters, and forms.
- [ ] Verify color contrast for text and interactive states.
- [ ] Respect reduced-motion preferences.
- [ ] Verify screen-reader labels and status announcements.
- [ ] Run automated accessibility checks and manually review critical flows.

**Acceptance criteria:** Core flows can be completed by keyboard and screen reader, and layouts remain usable across supported viewport sizes.

## Milestone 14: Testing and Quality Assurance

- [ ] Select and install a test runner only when testing is formally added.
- [ ] Add unit tests for validation and calculation helpers.
- [ ] Add unit tests for LocalStorage read/write and migration behavior.
- [ ] Add component tests for reusable UI primitives.
- [ ] Add integration tests for search, filters, and marketplace discovery.
- [ ] Add integration tests for booking creation and validation.
- [ ] Add integration tests for listing creation and management.
- [ ] Add end-to-end tests for critical renter and owner flows.
- [ ] Add tests for malformed storage and unavailable storage.
- [ ] Run TypeScript compilation in CI-equivalent local checks.
- [ ] Run ESLint in CI-equivalent local checks.
- [ ] Run the production build in CI-equivalent local checks.
- [ ] Document test commands and coverage expectations.

**Acceptance criteria:** Tests cover critical domain rules and storage failure paths, and all documented quality commands pass before release.

## Milestone 15: Deployment and Final Documentation

- [ ] Choose a deployment target based on project requirements.
- [ ] Configure deployment-specific build settings only when required.
- [ ] Add a production deployment command or workflow.
- [ ] Verify the production build from a clean install.
- [ ] Verify direct routes or SPA fallback behavior on the deployment target.
- [ ] Verify the production application on supported browsers.
- [ ] Add environment-variable documentation only if environment variables are introduced.
- [ ] Update README with implemented features and verified commands.
- [ ] Update README limitations after the MVP is complete.
- [ ] Add screenshots or demos only when available and approved.
- [ ] Add contributor and license information only when established.
- [ ] Record verified deployment URLs only after deployment is complete.
- [ ] Complete a final security, privacy, accessibility, and quality review.

**Acceptance criteria:** The deployment is reproducible from repository instructions, all documented claims are verified, and the README reflects actual implementation status.

## Milestone 16: Trust & Safety Requirements and Incident Handling Design

This is the documentation and product-architecture milestone requested as Milestone 7 in the product sequence. It is numbered 16 here to avoid renumbering the existing master checklist, where Milestone 7 covers the rental workflow (called Milestone 8 in the later product request).

### Specification handoff

- [x] Document proposed low-, medium-, high-value, and restricted/high-risk rental eligibility without inventing monetary thresholds.
- [x] Define verification states, proposed permitted actions, account-abuse considerations, recovery, privacy, and data minimization.
- [x] Define high-value listing evidence and distinguish owner-provided claims from provider-confirmed or platform-reviewed facts.
- [x] Specify future rental-agreement contents and risk-based deposit principles without promising recovery or compensation.
- [x] Define two-sided handover and return evidence, access controls, and retention decisions.
- [x] Specify incident states, role permissions, scenario handling, and the required non-return sequence.
- [x] Define moderation, admin decisions, appeals, restrictions, and auditability requirements.
- [x] Record insurance, payment-provider, legal, and privacy dependencies and pre-launch questions.
- [x] Recommend future Supabase entities, relationships, RLS, and private evidence-storage requirements without implementing them.
- [x] Record this documentation milestone in `ACTIVITY_LOG.md`.

### Future implementation work — blocked on the decisions in `TRUST_AND_SAFETY.md`

- [ ] Product, legal, and operations approve risk factors, category restrictions, tier policy, and any monetary thresholds.
- [ ] Legal/privacy advisers approve identity-verification approach, agreement terms, deposit disclosures, evidence handling, and retention schedule.
- [ ] Insurer confirms in writing whether the actual peer-to-peer rental model and relevant loss scenarios are covered; otherwise approve no-coverage disclosures.
- [ ] Payment provider validates permitted charges, deposit holding/release, refunds, deductions, and payment-dispute handling.
- [ ] Operations defines staffing, response targets, evidence requests, escalation contacts, account restrictions, and appeals.
- [ ] Engineering completes a threat model, authorization design, RLS/storage policies, private evidence controls, and audit-log design.
- [ ] Implement listing verification and tier gates before publishing or accepting high-risk listings.
- [ ] Implement verified eligibility and explicit owner approval before any rental request can become a confirmed booking.
- [ ] Implement agreement snapshots, two-sided handover/return records, incident/dispute workflows, and append-only decisions before enabling claims or deposits.
- [ ] Test cross-account access denial, evidence privacy, decision history, recovery, and appeal behavior before launch.
- [ ] Review all user-facing trust claims against implemented provider, insurer, policy, and operational capabilities.

### Future milestone dependencies

| Existing checklist milestone | Dependency on this specification |
|---|---|
| **Milestone 7 / product Milestone 8: Rental Request and Approval Workflow** | Must use explicit owner approval, risk-based eligibility, agreed terms, and truthful request/confirmation states. Do not launch high-risk booking until risk and verification policies are approved. |
| **Milestone 8: Listing Creation and Management** | Listing states, ownership evidence, risk tier, review/approval, and restricted categories must be defined before public high-risk listing publication. |
| **Milestone 9: User Dashboard** and **Milestone 10: Booking Management** | Must represent a single borrower/lender account and show only authorized verification, agreement, handover, incident, and booking information. |
| **Milestone 11: LocalStorage and Data Management** | LocalStorage must not be treated as secure identity/evidence storage or as a substitute for server-enforced authorization, audit, or retention controls. |
| **Milestone 12: Validation, Notifications and Error States** | Must include neutral overdue notices, response opportunities, evidence-request states, and clear non-confirmation/error outcomes; no automatic deposit forfeiture. |
| **Milestone 14: Testing and Quality Assurance** | Must test role boundaries, unauthorized evidence access, state transitions, non-return handling, appeals, and audit history once those features exist. |
| **Milestone 15: Deployment and Final Documentation** | Launch is gated on applicable legal/privacy review, insurer/provider decisions, operational readiness, and claims that match actual coverage and capabilities. |

**Acceptance criteria:** The specification is reviewed by the product owner and appropriate legal, privacy, insurance, payment, security, and operations stakeholders. Its unresolved decisions are recorded before dependent workflows are enabled.