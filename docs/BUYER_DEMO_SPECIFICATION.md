# PinWay Buyer Demonstration — Functional Specification

**Status:** Proposed implementation specification  
**Branch:** `acquisition-readiness`  
**Purpose:** Demonstrate PinWay's defining product proposition without real money, live payment credentials, external processors, merchant terminals, or regulated payment activity.

## 1. Demonstration objective

Show one sender-created allocation with one shared balance and several recipient credentials that can independently request access to that same balance.

The demonstration must make the distinction unmistakable:

- The allocation is the controlled value container.
- Credentials are access methods, not separate balances.
- The sender's policy applies to every credential.
- A simulated merchant request is evaluated by the same authorization rules regardless of credential type.

## 2. Demo boundary

The demo is a client-side simulation using seeded test data and in-memory state. It must not call the existing PinWay API, create real PINs in the database, send SMS/email, connect to a POS terminal, create wallet tokens, contact an ATM, or initiate a payment.

A persistent backend, if introduced later, must use a separate demo-only data store and must not be confused with live payment infrastructure.

Every screen that displays an amount, transaction, or authorization result must visibly display **SIMULATION — NO REAL MONEY**.

## 3. Main user journey

### A. Sender creates an allocation

The first demonstration loads a seeded $100 sample allocation representing an allocation created by the sender. The current simulation does not include an allocation-creation form or editable policy controls. The sample allocation has a name, permitted merchant categories and geography, per-transaction and daily limits, and an expiry time.

### B. Sender provisions credentials

The sender attaches multiple credentials to the same allocation:

1. **Numeric code:** a demo-only 16-digit numeric code entered into a simulated merchant keypad. The entered value must match the seeded demo credential.
2. **Contactless ring/key fob:** a simulated credential identifier and status.
3. **Mobile credential:** a simulated wallet credential identifier and status.

The demo must show all three credential records pointing to the same allocation ID. It must not imply that the demo issues an actual wallet token or provisions a physical ring/fob.

### C. Merchant transaction simulation

The merchant simulator collects:

- Credential type and credential selection.
- A 16-digit numeric code when the numeric credential is selected; contactless and mobile credentials are selected from the demo credential list.
- Purchase amount.
- Merchant name.
- Merchant category.
- Country/region.

The simulation evaluates the transaction against the allocation's current state and policy.

On approval, the shared available balance decreases exactly once. A subsequent attempt through another credential sees the reduced balance.

On decline, the available balance does not change. The event history records the decline reason.

### D. Sender controls

The sender can:

- Freeze or unfreeze the entire allocation.
- Revoke an individual credential.
- Revoke all credentials / close the allocation.
- View remaining balance and usage.
- Review the event history.

The demo should make the distinction between freezing the entire allocation and revoking one credential visible.

## 4. Required acceptance scenarios

Use the following default scenario for the buyer walkthrough:

- Allocation: $100.00.
- Allowed categories: groceries, pharmacy, gas.
- Per-transaction maximum: $60.00.
- Daily maximum: $80.00.
- Geography: United States.
- Three credentials linked to one allocation.

Expected sequence:

| Step | Credential | Merchant request | Expected result | Shared balance |
|---|---|---|---|---:|
| 1 | Numeric code | Groceries, $25, US | Approved | $75 |
| 2 | Ring/fob | Pharmacy, $30, US | Approved | $45 |
| 3 | Mobile | Groceries, $30, US | Declined: daily cap would be exceeded | $45 |
| 4 | Mobile | Gas, $25, US | Approved | $20 |
| 5 | Numeric code | Groceries, $21, US after advancing the demo day | Declined: insufficient balance | $20 |
| 6 | Ring/fob | Groceries, $1, US after sender freezes allocation | Declined: allocation frozen | $20 |

The daily cap is $80. After step 4, advance the simulation to the next demo day. This resets daily spending to zero but preserves the $20 shared balance, allowing step 5 to isolate the insufficient-balance decline.

For a separate credential-revocation demonstration, reset the sample scenario, revoke only the ring/fob, then show that the ring/fob is declined while the numeric and mobile credentials remain usable. The interface also includes an explicit expiry test control.

For policy demonstrations, also show a disallowed category, a disallowed country, an expired allocation, and a per-transaction amount above the configured cap.

## 5. Decision order

The simulated authorization engine should apply rules in a consistent, documented order:

1. Allocation exists and is open.
2. Allocation is not frozen or expired.
3. Credential exists, belongs to the allocation, and is active.
4. If the credential is numeric, the entered code matches that demo credential.
5. Merchant country is permitted.
6. Merchant category is permitted.
7. Purchase amount is positive and within the per-transaction cap.
8. Purchase amount does not exceed the remaining daily allowance.
9. Purchase amount does not exceed the shared available balance.
10. If all checks pass, record approval and subtract the amount once from the shared balance.

A decline records a reason and does not debit the allocation.

For this simulation, daily usage can reset at a clearly stated demo-local calendar boundary. Production timezone, ledger, reservation, and settlement semantics are not part of the demo and must be specified with a buyer.

## 6. Minimum screens

1. **Sender dashboard:** seeded sample allocation balance, restrictions, credentials, and recent events.
2. **Sender controls:** freeze/unfreeze, close, advance demo day, reset, and force-expiry test. Allocation creation and editable policy configuration are outside this first simulation build.
3. **Credential panel:** numeric, ring/fob, and mobile entries with status.
4. **Merchant simulator:** choose credential, enter merchant/purchase details, submit simulated request.
5. **Result panel:** approved/declined, reason, balance before/after.
6. **Activity log:** chronological approved/declined events with credential type and merchant details.

## 7. Technical design recommendation

Implement the first buyer demonstration as a self-contained React view that runs without authentication and without the existing API. Keep its state and authorization logic isolated from the existing sender-PIN application.

Suggested separation:

- `src/demo/PinWaySimulation.jsx`: demo UI and in-memory state.
- `src/demo/simulationEngine.js`: pure authorization/policy functions.
- `src/demo/simulation.css` (only if needed): demo-specific styling.
- A clearly named `/demo` path selected in `src/main.jsx` before the authentication provider is mounted.

The simulator should use deterministic sample credential labels and clearly fake IDs. Never use a real payment credential or store the simulated numeric code as if it were a production secret.

## 8. Out of scope

- Real POS acceptance or terminal certification.
- Real contactless credential issuance, NFC, ring/fob provisioning, or wallet tokenization.
- ATM access.
- Issuer/acquirer/processor/network integration.
- Real funds, bank accounts, cards, settlement, or refunds.
- Production authentication, fraud controls, compliance, PCI certification, or legal claims.
- Claims that the numeric code works on arbitrary terminals.

## 9. Acceptance criteria

The demonstration is ready for buyer review only when:

- One allocation is visibly shared by all three credential types.
- The numeric credential is entered into a simulated keypad and an incorrect code is declined.
- Spending through one credential reduces the balance seen by the other credentials.
- Policy checks produce repeatable approvals and declines.
- Freeze, unfreeze, individual credential revocation, and allocation closure work.
- Declined transactions do not reduce the balance.
- Event history records the credential used and decision reason.
- The simulation label is visible throughout.
- No real payment service or existing production API is called.
- A clean frontend build and an explicit manual acceptance test are completed and recorded.
