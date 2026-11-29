# PinWay Buyer Demo Walkthrough

**Duration:** approximately 3–5 minutes  
**Environment:** local browser simulation only  
**Safety boundary:** no real funds, payment credentials, merchant terminals, contactless devices, wallets, or payment networks.

## Start the demonstration

From the repository root:

```bash
npm ci
npm run dev
```

Open `http://localhost:5173/demo`.

## Main walkthrough

The demo starts with a $100 Emergency assistance allocation, a $60 per-transaction limit, an $80 daily limit, and three credentials linked to the same allocation.

1. Select **Numeric PinWay code**. Enter the displayed 16-digit demo code in the simulated keypad field. Submit a $25 grocery purchase. Expected: approved; balance becomes $75.
2. Select **Contactless ring / key fob**. Submit a $30 pharmacy purchase. Expected: approved; balance becomes $45.
3. Select **Mobile credential**. Submit a $30 grocery purchase. Expected: declined because it would exceed the $80 daily cap; balance remains $45.
4. Submit a $25 gas purchase using the mobile credential. Expected: approved; balance becomes $20.
5. Select **Advance demo day**. This resets daily usage but does not restore the shared balance.
6. Select the numeric credential and submit a $21 grocery purchase. Expected: declined for insufficient shared balance; balance remains $20.
7. Select **Freeze allocation**. Submit a $1 purchase using the ring/fob. Expected: declined because the allocation is frozen.

## Additional controls to demonstrate

- **Incorrect numeric code:** reset the demo, enter a different 16-digit value, and submit a purchase. Expected: declined; no balance change.
- **Individual credential revocation:** reset, revoke only the ring/fob, and submit a ring/fob purchase. Expected: declined; the other credentials remain active.
- **Expiry:** reset, choose **Expire allocation (test)**, and submit a purchase. Expected: declined because the allocation has expired.
- **Category/geography restrictions:** choose Restaurants or Canada and submit a purchase. Expected: declined.
- **Per-transaction cap:** submit an amount above $60. Expected: declined.
- **Reset simulation:** restores the seeded $100 sample allocation and active demo credentials.

## What this demonstration establishes

It demonstrates the intended software behavior: multiple credential records reference one allocation, and the same sender-defined rules and shared balance are applied regardless of credential type.

## What it does not establish

It does not establish acceptance on existing POS terminals, physical NFC operation, wallet-token issuance, ATM access, recipient identity verification, issuer/acquirer/processor integration, authorization holds, clearing, settlement, refunds, regulatory approval, PCI compliance, or production readiness.
