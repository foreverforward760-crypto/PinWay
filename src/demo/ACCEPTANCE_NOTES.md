# Buyer demo acceptance test notes

The automated tests are in `simulationEngine.test.js` and run with Node's built-in test runner.

The shared-balance scenario must respect the $60 per-transaction maximum and the $80 daily cap: spend $60, then $20 on a second credential, advance the demo day, and verify that a $21 request is declined because only $20 remains.

The demo's values and transactions are local simulation data. This file does not establish live payment functionality.
