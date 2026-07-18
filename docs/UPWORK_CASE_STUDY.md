# Playwright QA Automation Case Study

## Client context

A web application with customer ordering and administrative order management
needs confidence that high-impact workflows remain usable after each change.
Manual regression alone is slow, difficult to repeat, and does not leave useful
failure evidence for developers.

## Goal

Build a maintainable QA automation framework that validates the most important
business risks without trying to automate every click in the application.

## Solution

The framework uses Playwright and TypeScript to combine browser and API checks:

- customer login, product search, cart behavior, checkout validation, and
  created-order verification in customer history;
- admin order-status updates;
- API order creation, contracts, authorization, malformed payloads, and missing-resource handling;
- lightweight accessibility checks on high-value pages;
- reusable Page Objects, authenticated fixtures, API clients, and test-data factories;
- GitHub Actions jobs for typecheck, smoke, API, and UI checks;
- HTML reports, screenshots, traces, and artifacts for fast failure triage.

## Why the approach is practical

The suite separates UI and API risks. Browser tests cover journeys where the
user experience matters; API tests validate server behavior directly and faster.
The result is a smaller, more explainable regression suite with evidence that is
useful to both developers and stakeholders.

## Deliverables represented by this project

- Playwright and TypeScript project setup.
- Prioritized automated UI and API scenarios.
- Reusable test architecture and stable locator strategy.
- CI quality gates and downloadable artifacts.
- HTML reports, screenshots, traces, and a handoff-ready README.

## Verification

The public [latest verified CI run](https://github.com/farizm/orderlab-qa/actions/runs/29176158639)
completed successfully with TypeScript typecheck, smoke, API, and UI jobs. It
also publishes separate Playwright reports and test-result artifacts.

## Scope boundaries

This is a focused web-application automation project. It does not claim
performance testing, vulnerability testing, real payment testing, a full
cross-browser matrix, or a complete manual accessibility audit. Cross-customer
authorization is covered with a second demo account configured in CI.

## Portfolio gallery order

1. `docs/assets/upwork-cover.png` - service overview.
2. `docs/assets/github-actions-current-run.png` - real CI proof.
3. `docs/assets/upwork-coverage-map.png` - scope and deliverables.
