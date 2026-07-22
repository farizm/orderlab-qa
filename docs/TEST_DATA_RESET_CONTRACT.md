# Test Data Reset Contract

This document defines the implemented test-only reset endpoint for the OrderLab
demo app and the contract enforced by the automation suite.

The endpoint is not a production business feature. It exists only to make
automated tests deterministic.

## Endpoint

```text
POST /api/public/test/reset
```

Deployed base URL:

```text
https://orderlab-playwright-target.lovable.app/api/public
```

Automation variable:

```env
TEST_API_BASE_URL=https://orderlab-playwright-target.lovable.app/api/public
TEST_RESET_TOKEN=stored-in-github-secrets
```

## Authentication

Require a test-only header:

```http
x-test-token: <token>
```

Expected behavior:

- valid token returns `200`;
- missing token returns `401` or `403`;
- invalid token returns `401` or `403`;
- token must not be reused for real production systems.

## Reset behavior

The endpoint should:

- delete orders created in the demo/test environment;
- delete related order items first if needed;
- re-seed the predictable product catalog;
- keep demo customer/admin accounts usable;
- avoid real customer data, real payments, and production business logic.

## Expected response

```json
{
  "ok": true,
  "ordersDeleted": 12,
  "productsSeeded": 6
}
```

The exact counts may vary. The response shape should remain stable.

## Automation coverage

The automation repo contains reset contract tests in:

```text
tests/api/test-data.spec.ts
```

These tests run when both variables are provided:

```env
TEST_API_BASE_URL
TEST_RESET_TOKEN
```

Both variables are configured in GitHub Actions, so the valid-token and
missing-token checks run in CI. Local runs skip these two checks when the
test-only token is intentionally unavailable.
