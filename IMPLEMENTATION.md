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

## Milestone 7: Rental Booking Workflow

- [ ] Define typed booking and booking-status models.
- [ ] Create a booking form with start and end dates.
- [ ] Validate required dates and enforce a valid date range.
- [ ] Prevent booking dates that overlap existing unavailable periods.
- [ ] Calculate rental duration and total price deterministically.
- [ ] Display all fees and totals before confirmation.
- [ ] Add confirmation and cancellation actions.
- [ ] Persist successful bookings through the LocalStorage data layer.
- [ ] Add booking success, validation, and failure notifications.
- [ ] Prevent duplicate submissions while a booking is being created.
- [ ] Add an empty or unavailable state for items that cannot be booked.

**Acceptance criteria:** A valid booking can be created, stored, and displayed; invalid ranges, overlaps, and duplicate submissions are rejected with clear feedback.

## Milestone 8: Listing Creation and Management

- [ ] Define a typed listing model and creation payload.
- [ ] Create a listing form for title, description, category, price, and availability.
- [ ] Add image URL or upload strategy appropriate to the MVP.
- [ ] Validate required fields and numeric constraints.
- [ ] Add listing creation confirmation and error feedback.
- [ ] Persist new listings through the LocalStorage data layer.
- [ ] Create a listing management view.
- [ ] Support editing existing listing fields.
- [ ] Support removing a listing with an explicit confirmation.
- [ ] Prevent removal or editing of data that does not belong to the current local user context.
- [ ] Verify newly created listings appear in marketplace discovery.

**Acceptance criteria:** Owners can create, edit, and remove valid listings; invalid submissions do not mutate stored data.

## Milestone 9: User Dashboard

- [ ] Define the MVP user/profile state.
- [ ] Create a dashboard layout with renter and owner sections.
- [ ] Display summary counts for listings and bookings.
- [ ] Add navigation to listing management.
- [ ] Add navigation to booking management.
- [ ] Add recent activity or upcoming bookings using real stored data.
- [ ] Add empty states for users with no listings or bookings.
- [ ] Ensure dashboard actions are role-appropriate.
- [ ] Verify dashboard behavior after storage is cleared or malformed.

**Acceptance criteria:** Dashboard values derive from stored domain data and no placeholder counts or actions remain.

## Milestone 10: Booking Management

- [ ] Create renter booking history and upcoming-booking views.
- [ ] Create owner booking-request and booking-management views.
- [ ] Display booking status, dates, item, price, and participant context.
- [ ] Support status transitions defined by the MVP workflow.
- [ ] Prevent invalid status transitions.
- [ ] Add cancellation behavior with clear confirmation.
- [ ] Update availability after a booking status change where applicable.
- [ ] Add filters for active, past, and cancelled bookings.
- [ ] Add empty states for each booking category.
- [ ] Verify booking updates persist after page reload.

**Acceptance criteria:** Booking statuses and availability remain consistent across renter, owner, and marketplace views.

## Milestone 11: LocalStorage and Data Management

- [ ] Define versioned LocalStorage keys and a storage schema.
- [ ] Create typed storage read/write helpers.
- [ ] Validate data read from LocalStorage before use.
- [ ] Add migration or reset behavior for incompatible stored versions.
- [ ] Add safe handling for unavailable, denied, or full storage.
- [ ] Add a development-only sample-data seeding strategy.
- [ ] Add a user-visible reset option only if it is safe and clearly described.
- [ ] Centralize all domain persistence through repository/service functions.
- [ ] Add optimistic UI updates only where rollback is defined.
- [ ] Verify persistence across reloads in the same browser profile.
- [ ] Verify the app recovers from malformed JSON and invalid object shapes.

**Acceptance criteria:** Storage failures do not crash the app, malformed data is isolated, and all domain reads/writes use the same typed layer.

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