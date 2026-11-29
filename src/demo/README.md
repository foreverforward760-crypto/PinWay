# PinWay buyer demonstration

This folder contains the isolated, client-side buyer demonstration for the shared-allocation proposition.

## Run

Start the frontend with the repository's normal development command, then open:

`http://localhost:5173/demo`

The demo route bypasses the existing account authentication and does not call the PinWay API. It uses seeded in-memory sample data only.

## Test the authorization rules

From the repository root, run:

`node --test src/demo/simulationEngine.test.js`

The tests cover shared balance behavior across credentials, spending limits, category and country restrictions, freezing, credential revocation, expiry, and demo-day reset.

## Important boundary

All values, credentials, and transactions are simulated. The demo does not connect to a merchant POS terminal, contactless hardware, a mobile wallet, an ATM, an issuer, an acquirer, a payment processor, or a card network. It does not move money.
