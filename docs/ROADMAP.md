# Roadmap

This roadmap keeps work focused. Only one active item should be in progress at
a time.

## Completed v0.1 scope

- Playwright + TypeScript project setup.
- UI tests for login, product search/filtering, cart, checkout, and admin order
  status update.
- API tests for products, order creation, order reads, auth, invalid tokens,
  invalid payloads, and contract checks.
- Page Objects, fixtures, API clients, test data helpers, and factories.
- GitHub Actions split into typecheck, smoke, API, and UI jobs.
- CI artifacts for Playwright reports and failure diagnostics.
- README, architecture, test strategy, debugging guide, and quality engineering
  workflow docs.
- Release checklist for merge/deploy quality gates.
- Full project structure and implementation documentation.
- GitHub Secrets for demo passwords.
- Opt-in test data reset contract and tests.
- Lightweight axe-core accessibility smoke checks.
- Playwright upgraded to patched version `1.61.1` with matching CI Docker image.
- Admin-only public order-status API plus focused Playwright API coverage for
  persistence, role authorization, and invalid statuses.

## Completed maturity path

### 1. Project source of truth

Status: completed.

Goal: keep project guidance self-contained in version-controlled documentation.

Acceptance criteria:

- `docs/PROJECT.md` explains scope and principles.
- `docs/ROADMAP.md` lists completed and next work.
- `docs/STATUS.md` shows the one active task and latest verification.
- `docs/DECISIONS.md` records meaningful trade-offs.
- `docs/TEST_DATA_RESET_CONTRACT.md` defines the reset endpoint behavior used by
  the automation suite.

### 2. CI execution summary

Status: completed.

Goal: make GitHub Actions failures faster to classify and diagnose.

Acceptance criteria:

- Each CI job writes a concise GitHub Step Summary.
- Summary explains command, purpose, and artifact names.
- README mentions that CI provides job summaries and report artifacts.
- Typecheck and targeted tests remain green.

### 3. Demo app reset endpoint

Status: completed.

Goal: turn the documented reset contract into a working app capability.

Acceptance criteria:

- Demo app exposes `POST /api/public/test/reset`.
- Endpoint requires `x-test-token`.
- Endpoint resets demo orders and re-seeds products idempotently.
- Local and CI API reset tests run without skipping when reset variables are
  configured.
- GitHub Actions is already wired to read `TEST_RESET_TOKEN` from repository
  secrets.

### 4. Reliability operations

Status: completed.

Goal: define how the framework is verified, debugged, and maintained.

Acceptance criteria:

- README links to a recent green CI run.
- Debugging guide explains common failures and fixes.
- Known limitations are explicit and honest.
- No private secrets or `.env` are committed.

### 5. Dependency security upgrade

Status: completed.

Goal: keep the automation runtime patched and compatible with CI.

Acceptance criteria:

- Playwright is upgraded to a version that resolves the current audit advisory.
- CI Docker image matches the Playwright package version.
- `npm run typecheck`, `npm run test:a11y`, `npm run test:api`, and CI pass.

Completed for Playwright `1.61.1`.

## Latest completed improvement

### Customer order-history depth

Status: completed on 2026-07-18.

Goal: strengthen the existing order workflow without redesigning the framework.

Acceptance criteria:

- create a fresh order through existing helpers;
- verify the order ID, status, and total in customer order history;
- avoid assertions against old shared order data;
- keep current Page Objects and fixture patterns;
- pass typecheck, focused tests, and GitHub Actions.

### Admin status API coverage

Status: completed on 2026-07-18.

Goal: add a narrow public admin order-status contract and verify it through the
existing API automation architecture.

Acceptance criteria:

- confirm the public endpoint and authorization behavior before editing tests;
- create a fresh order through existing API helpers;
- update status with an admin token and verify persistence;
- reject customer status updates and unsupported status values;
- keep the current API client and contract patterns.

## Parking lot

Consider these only when they protect a clear project risk:

- Allure reporting;
- multi-browser CI;
- scheduled CI;
- Dockerized local environment;
- visual regression;
- performance checks;
- Jira-style traceability docs.
