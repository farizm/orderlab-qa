# Lovable Reset Endpoint Implementation

This records the completed application-side work that makes the automation
framework more deterministic.

The automation repo contains contract tests for this endpoint:

```text
tests/api/test-data.spec.ts
```

Those tests run in CI because both environment variables are configured. They
remain conditional for local runs without the test-only token:

```env
TEST_API_BASE_URL=https://orderlab-playwright-target.lovable.app/api/public
TEST_RESET_TOKEN=<test-only-token>
```

## Implemented contract

The deployed endpoint was specified with the following prompt:

```text
Add a test-only API endpoint POST /api/test/reset.

Purpose:
Make the OrderLab demo app deterministic for Playwright automation.

Security:
- Require header x-test-token.
- Token value must come from an environment variable TEST_RESET_TOKEN.
- If token is missing or invalid, return 401 or 403.
- Do not expose service role keys or private secrets to the client.
- This endpoint is for the demo/test environment only.

Behavior:
- Delete demo/test orders and related order_items.
- Re-seed the predictable product catalog idempotently.
- Keep demo customer/admin accounts usable.
- Do not touch real customer data, payments, or production business logic.

Response:
Return JSON:
{
  "ok": true,
  "ordersDeleted": number,
  "productsSeeded": number
}

Testability:
- Route should be reachable at /api/test/reset.
- It should support CORS preflight if needed.
- It should be safe to call multiple times.
```

## Lovable environment variable

The Lovable project requires this environment variable:

```text
TEST_RESET_TOKEN=<generate-a-random-test-token>
```

Use a random value. Do not reuse a personal password or real production secret.

## Automation configuration

The same token can be configured in these two places:

1. Local `.env` for authorized local verification:

   ```env
   TEST_API_BASE_URL=https://orderlab-playwright-target.lovable.app/api/public
   TEST_RESET_TOKEN=<same-token>
   ```

2. GitHub Actions Secrets for public CI verification. This is configured in the
   repository:

   ```bash
   gh secret set TEST_RESET_TOKEN --repo farizm/orderlab-qa
   ```

The API suite verifies the completed integration with:

   ```bash
   npm run test:api
   ```

Expected result:

- reset tests no longer show as skipped;
- reset with valid token returns `200`;
- reset without token returns `401` or `403`;
- existing API tests still pass.

## Why this matters for SDET framework quality

This shows that the automation project does not only “click through the UI”.
It also defines testability requirements for the app:

- deterministic test data;
- controlled reset mechanism;
- token-protected test-only endpoint;
- CI-ready environment configuration.
