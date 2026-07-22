# Project

OrderLab Playwright Automation is the regression framework for the OrderLab
application. It includes:

- Playwright with TypeScript;
- Page Object Model for UI flows;
- reusable fixtures and support helpers;
- API tests with direct auth client usage;
- stable selectors and `data-testid` contracts;
- GitHub Actions CI with reports and artifacts;
- architecture, test strategy, debugging, and release documentation.

## Current scope

The automation repo targets:

- public demo app: `https://orderlab-playwright-target.lovable.app`;
- public API base: `https://orderlab-playwright-target.lovable.app/api/public`;
- customer and admin demo users;
- product catalog, cart, checkout, order confirmation, order retrieval, and
  admin order status management.

The target is an isolated test application. It uses public fixtures only and
must not contain real customer data, payment processing, or private credentials.

## Principles

- Reliability and explainability matter more than raw test count.
- Tests should cover user-visible or API-visible behavior.
- Prefer role, label, and text locators; use `data-testid` as an explicit test
  contract when needed.
- Keep abstractions small and useful.
- Prepare data through API helpers where possible.
- Keep CI green from a clean checkout.
- Document meaningful trade-offs so future changes preserve the original
  engineering intent.

## Current release state

The project has passed the original `v0.1` release gate:

- public app is reachable;
- UI and API suites exist and pass;
- GitHub Actions has a verified green run;
- reports and artifacts are uploaded by CI;
- `.env.example` documents required variables without private secrets;
- README, architecture, test strategy, debugging, and quality engineering
  workflow docs exist.

The current focus is expanding risk coverage while preserving deterministic
test data, clear ownership boundaries, and stable CI execution.
