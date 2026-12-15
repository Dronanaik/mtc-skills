# Example Test Suite: Order Discount & Checkout API

- **Feature:** `POST /api/v1/orders/checkout` with Promo Code Calculation
- **Source:** `API-SPEC-CHECKOUT-2.0`
- **Total Test Cases:** 2

## Suite Summary

| Test Case ID | Test Case Title | Priority | Test Type | Requirement ID |
|---|---|---|---|---|
| `TC-CHK-VALID-PROMO-001` | Valid Promo Checkout Discount | P0 (Critical) | Functional | `REQ-CHK-01` |
| `TC-CHK-IDEMPOTENT-RETRY-002` | Duplicate Checkout Idempotency Check | P0 (Critical) | Edge | `REQ-CHK-05` |

---

### TC-CHK-VALID-PROMO-001

- **Test Case ID:** `TC-CHK-VALID-PROMO-001`
- **Test Case Title:** Valid Promo Checkout Discount
- **Test Case Description:** Verifies that applying an active 10% promo code to a cart meeting the minimum subtotal calculates the discounted total and persists the confirmed order.
- **Priority:** P0 (Critical)
- **Test Type:** Functional
- **Requirement ID:** `REQ-CHK-01`
- **Precondition:** Authenticated buyer token is active, cart meets the minimum subtotal threshold, and the 10% promo code is active and unexpired.
- **Test Steps:**

| Step ID | Actual | Expected |
|---|---|---|
| 1 | Send `POST /api/v1/orders/checkout` with valid authorization, cart reference, active 10% promo code, and a unique `Idempotency-Key` header. | API returns `HTTP 201 Created` with a 10% discount deducted from subtotal, accurate final total, and a non-empty `order_id`. |
| 2 | Send `GET /api/v1/orders/{order_id}` using the returned `order_id`. | API returns `HTTP 200 OK` with `status: "CONFIRMED"` and the same discounted total persisted. |

---

### TC-CHK-IDEMPOTENT-RETRY-002

- **Test Case ID:** `TC-CHK-IDEMPOTENT-RETRY-002`
- **Test Case Title:** Duplicate Checkout Idempotency Check
- **Test Case Description:** Verifies that retrying a checkout request with the same `Idempotency-Key` returns the original order without creating a duplicate payment charge.
- **Priority:** P0 (Critical)
- **Test Type:** Edge
- **Requirement ID:** `REQ-CHK-05`
- **Precondition:** Authenticated buyer token is active and a valid non-empty cart exists.
- **Test Steps:**

| Step ID | Actual | Expected |
|---|---|---|
| 1 | Send `POST /api/v1/orders/checkout` with a fixed `Idempotency-Key` header. | API returns `HTTP 201 Created` with a generated `order_id` and records a single payment charge. |
| 2 | Resend the exact same `POST /api/v1/orders/checkout` request with the identical `Idempotency-Key`. | API returns `HTTP 200 OK` (or `201`) with the exact same `order_id`, and the payment ledger contains only one charge. |
