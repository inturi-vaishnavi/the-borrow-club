# The Borrow Club

> **The Borrow Club**
>
> **Borrow. Share. Belong.**

The Borrow Club is a community-powered peer-to-peer rental marketplace for everyday items. The project aims to help people discover and rent useful belongings from nearby owners instead of purchasing things they only need temporarily.

## Project Overview

The Borrow Club is being developed as a React and TypeScript single-page application. The MVP is designed around a local-first experience: the interface, marketplace data, listings, and bookings will be persisted in the browser with LocalStorage rather than a remote backend.

The current repository contains the Vite React + TypeScript foundation, a Tailwind CSS v4 integration, Lucide React, ESLint configuration, and a reusable Hyderabad-first application shell. Search, authentication, booking, listing creation, and backend features have not yet been implemented.

## Problem Statement

Many useful items are purchased for one-off or infrequent use, then remain unused for long periods. At the same time, people who need those items temporarily may prefer not to buy them.

The Borrow Club addresses this gap by creating a marketplace where:

- renters can discover nearby items without buying them;
- owners can earn from belongings that would otherwise sit unused;
- communities can make more efficient use of existing resources;
- temporary needs can be met with a simpler, more sustainable alternative to ownership.

## Project Objectives

- Create a premium, minimal, and approachable rental marketplace.
- Make product discovery straightforward through search, categories, and filters.
- Provide clear product details and transparent rental terms.
- Support listing creation and owner-side listing management.
- Provide renter and owner dashboards for booking visibility.
- Keep the MVP local-first and easy to run without a backend.
- Establish a reusable design system and accessible component patterns.
- Maintain a documented implementation path from foundation to deployment.

## Planned Features

The following features are planned, not implemented:

- Landing page with brand positioning and primary calls to action.
- Marketplace grid for nearby rental products.
- Search by item name or description.
- Category and availability filters.
- Product detail pages with owner information, pricing, and rental terms.
- Rental booking workflow with date validation and cost calculation.
- Listing creation, editing, and removal.
- Renter dashboard for current and past bookings.
- Owner dashboard for listings and incoming booking requests.
- Booking status management.
- LocalStorage persistence with safe read/write and data-reset behavior.
- Validation, notifications, loading states, empty states, and error states.
- Responsive layouts and accessibility-focused interaction patterns.

## Tech Stack

| Area | Technology |
| --- | --- |
| UI framework | React |
| Language | TypeScript |
| Build tool | Vite |
| Styling | Tailwind CSS v4 |
| Vite integration | `@tailwindcss/vite` |
| Icons | Lucide React |
| Linting | ESLint with TypeScript, React Hooks, and React Refresh rules |
| Persistence | Browser LocalStorage for the MVP |

The repository currently uses npm and includes `package-lock.json`.

## Installation and Setup

### Prerequisites

- Node.js compatible with the current Vite toolchain
- npm

### Install Dependencies

From the repository root:

```bash
npm install
```

The repository already contains a lockfile, so a clean reproducible install can use:

```bash
npm ci
```

### Start Development

```bash
npm run dev
```

Vite will print the local development URL in the terminal.

### Production Build

```bash
npm run build
```

This runs TypeScript project compilation and then creates a production build in `dist/`.

### Preview the Production Build

```bash
npm run preview
```

### Run ESLint

```bash
npm run lint
```

## Project Structure

```text
the-borrow-club/
├── public/
│   ├── favicon.svg
│   └── icons.svg
├── src/
│   ├── assets/
│   │   ├── hero.png
│   │   ├── react.svg
│   │   └── vite.svg
│   ├── components/
│   │   ├── layout/
│   │   │   ├── AppShell.tsx
│   │   │   ├── Footer.tsx
│   │   │   └── Navbar.tsx
│   │   ├── ui/
│   │   │   ├── Badge.tsx
│   │   │   ├── Button.tsx
│   │   │   └── Card.tsx
│   │   ├── CategoryCard.tsx
│   │   ├── MarketplaceSearch.tsx
│   │   └── ProductCard.tsx
│   ├── data/
│   │   └── marketplace.ts
│   ├── lib/
│   │   └── cn.ts
│   ├── App.css
│   ├── App.tsx
│   ├── index.css
│   └── main.tsx
├── .gitignore
├── eslint.config.js
├── index.html
├── package-lock.json
├── package.json
├── README.md
├── IMPLEMENTATION.md
├── ACTIVITY_LOG.md
├── tsconfig.app.json
├── tsconfig.json
├── tsconfig.node.json
└── vite.config.ts
```

The current `src/` directory contains the reusable application shell and separated marketplace sample data. Future application modules should be introduced only as the implementation milestones are completed.

## Architecture Overview

The current application has a simple client-only architecture:

1. `index.html` provides the root DOM element.
2. `src/main.tsx` mounts the React application in `StrictMode`.
3. `src/App.tsx` composes the Hyderabad marketplace shell preview.
4. `src/index.css` imports Tailwind CSS v4 and defines brand tokens and global styles.
5. `src/components/` contains reusable shell, category, search-preview, and product-card components.
6. `src/data/marketplace.ts` contains separated Hyderabad sample marketplace data.
7. `vite.config.ts` enables the React and Tailwind Vite plugins.

Planned application architecture will separate reusable UI components, domain types, LocalStorage repositories/services, marketplace data, and page-level views as those features are implemented.

## Data Persistence Approach

The MVP is planned to use browser LocalStorage for persistence. This approach will keep the project backend-free and allow listings, bookings, and user-facing state to survive page reloads in the same browser.

No LocalStorage data layer has been implemented yet. Future work must define:

- versioned storage keys;
- typed read/write helpers;
- validation and migration behavior for malformed or outdated data;
- safe fallbacks when storage is unavailable or full;
- a reset or sample-data strategy for development.

LocalStorage is not a substitute for a server database and will not provide cross-device synchronization, authentication, authorization, or durable multi-user data.

## Brand Foundation

The intended visual direction is:

- warm cream background: `#F8F7F2`;
- forest green: `#243B2F`;
- muted sage accents;
- premium minimal aesthetic;
- editorial typography;
- spacious layouts;
- subtle borders and rounded corners.

The current CSS establishes the cream and forest-green baseline but does not yet define a complete design system.

## Current Development Status

### Verified

- The repository contains a Vite React + TypeScript setup.
- `@tailwindcss/vite` is configured in `vite.config.ts`.
- Tailwind CSS v4 is imported with `@import "tailwindcss";`.
- Lucide React is declared in `package.json` and recorded in `package-lock.json`.
- ESLint configuration is present.
- A responsive The Borrow Club application shell is present.
- Hyderabad sample marketplace data and reusable product/category cards are present.
- `npm run build` completed successfully.
- `npm run lint` completed successfully.

### Not Yet Implemented

- Functional marketplace discovery and product data.
- Search, category, and filter behavior.
- Product detail and booking workflows.
- Listing creation and management.
- Dashboards and booking management.
- LocalStorage repositories and persistence behavior.
- Automated test suite.
- Deployment configuration.

The current application is a visual shell preview. Functional marketplace search, authentication, booking, listing creation, and persistence are not implemented.

## MVP Limitations

- No backend or API.
- No real authentication or account system.
- No server-side authorization or transaction processing.
- No payment collection or payout system.
- No real-time messaging or notifications.
- No cross-device or cross-browser synchronization.
- No production-grade image upload or media storage.
- No geolocation or verified nearby-owner matching.
- No automated test suite yet.
- LocalStorage data can be cleared by the browser or user.
- LocalStorage is specific to the browser profile and origin.

## Future Enhancements

After the MVP foundation is verified, future work may include:

- backend APIs and a managed database;
- authentication and secure account management;
- payment and payout integration;
- image upload and media processing;
- map-based discovery and verified location services;
- real-time chat and notifications;
- reviews and trust signals;
- owner verification and item-condition workflows;
- insurance or damage protection options;
- admin tooling and moderation;
- automated tests and continuous integration;
- production hosting and monitoring.

## Implementation Documentation

See [IMPLEMENTATION.md](./IMPLEMENTATION.md) for the master milestone checklist and acceptance notes.

See [ACTIVITY_LOG.md](./ACTIVITY_LOG.md) for the initial project activity record.

## Contributing

No contribution workflow has been established yet. Before adding application features, follow the milestones and acceptance criteria in `IMPLEMENTATION.md`.
