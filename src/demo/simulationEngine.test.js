import test from "node:test";
import assert from "node:assert/strict";
import {
  advanceDemoDay,
  authorizeDemoTransaction,
  createDemoState,
  expireAllocation,
  setAllocationStatus,
  setCredentialStatus,
} from "./simulationEngine.js";

const request = (credentialId, amount, category = "groceries") => ({
  credentialId,
  credentialValue: credentialId === "CRED-DEMO-001" ? "4826195074026318" : undefined,
  amount,
  merchant: "Harbor Market",
  category,
  country: "US",
});

test("different credentials spend from one shared allocation", () => {
  let state = createDemoState();
  state = authorizeDemoTransaction(state, request("CRED-DEMO-001", 25)).state;
  state = authorizeDemoTransaction(state, request("CRED-DEMO-002", 30, "pharmacy")).state;
  assert.equal(state.allocation.availableBalance, 45);
  assert.equal(state.transactions.length, 2);
});

test("daily limit declines without changing the shared balance", () => {
  let state = createDemoState();
  state = authorizeDemoTransaction(state, request("CRED-DEMO-001", 25)).state;
  state = authorizeDemoTransaction(state, request("CRED-DEMO-002", 30, "pharmacy")).state;
  const outcome = authorizeDemoTransaction(state, request("CRED-DEMO-003", 30));
  assert.equal(outcome.result.status, "declined");
  assert.match(outcome.result.reason, /Daily spending limit/);
  assert.equal(outcome.state.allocation.availableBalance, 45);
});

test("revoking one credential does not revoke the other credentials", () => {
  let state = createDemoState();
  state = setCredentialStatus(state, "CRED-DEMO-002", "revoked");
  const denied = authorizeDemoTransaction(state, request("CRED-DEMO-002", 5, "pharmacy"));
  assert.equal(denied.result.status, "declined");
  const approved = authorizeDemoTransaction(denied.state, request("CRED-DEMO-001", 5));
  assert.equal(approved.result.status, "approved");
  assert.equal(approved.state.allocation.availableBalance, 95);
});

test("freezing the allocation blocks every credential", () => {
  const state = setAllocationStatus(createDemoState(), "frozen");
  const outcome = authorizeDemoTransaction(state, request("CRED-DEMO-003", 5));
  assert.equal(outcome.result.reason, "Allocation is frozen by the sender");
  assert.equal(outcome.state.allocation.availableBalance, 100);
});

test("advancing the demo day resets daily spend but not the shared balance", () => {
  let state = createDemoState();
  state = authorizeDemoTransaction(state, request("CRED-DEMO-001", 25)).state;
  state = advanceDemoDay(state);
  assert.equal(state.allocation.dailySpent, 0);
  assert.equal(state.allocation.availableBalance, 75);
  assert.equal(state.allocation.dayNumber, 2);
});

test("expired allocations decline transactions", () => {
  const now = new Date("2026-11-29T12:00:00.000Z");
  const state = createDemoState(now);
  const outcome = authorizeDemoTransaction(
    state,
    request("CRED-DEMO-001", 5),
    new Date("2026-11-30T13:00:00.000Z")
  );
  assert.equal(outcome.result.reason, "Allocation has expired");
  assert.equal(outcome.state.allocation.availableBalance, 100);
});

test("merchant category and country restrictions are enforced", () => {
  const state = createDemoState();
  const categoryDenied = authorizeDemoTransaction(
    state,
    { ...request("CRED-DEMO-001", 5), category: "electronics" }
  );
  assert.equal(categoryDenied.result.reason, "Merchant category is not permitted");
  const countryDenied = authorizeDemoTransaction(
    state,
    { ...request("CRED-DEMO-001", 5), country: "CA" }
  );
  assert.equal(countryDenied.result.reason, "Merchant country is not permitted");
});

test("expiry control makes the allocation decline future requests", () => {
  const state = expireAllocation(createDemoState());
  const outcome = authorizeDemoTransaction(state, request("CRED-DEMO-001", 5));
  assert.equal(outcome.result.reason, "Allocation has expired");
  assert.equal(outcome.state.allocation.availableBalance, 100);
});

test("per-transaction cap is enforced", () => {
  const state = createDemoState();
  const outcome = authorizeDemoTransaction(state, request("CRED-DEMO-001", 60.01));
  assert.equal(outcome.result.reason, "Per-transaction limit exceeded");
  assert.equal(outcome.state.allocation.availableBalance, 100);
});

test("insufficient shared balance is checked after daily counter resets", () => {
  let state = createDemoState();
  state = authorizeDemoTransaction(state, request("CRED-DEMO-001", 60)).state;
  state = authorizeDemoTransaction(state, request("CRED-DEMO-002", 20, "pharmacy")).state;
  state = advanceDemoDay(state);
  const outcome = authorizeDemoTransaction(state, request("CRED-DEMO-002", 21, "pharmacy"));
  assert.equal(outcome.result.reason, "Insufficient shared balance");
  assert.equal(outcome.state.allocation.availableBalance, 20);
});

test("incorrect numeric code is declined without reducing the shared balance", () => {
  const state = createDemoState();
  const outcome = authorizeDemoTransaction(state, {
    ...request("CRED-DEMO-001", 10),
    credentialValue: "0000000000000000",
  });
  assert.equal(outcome.result.reason, "Numeric PinWay code does not match");
  assert.equal(outcome.state.allocation.availableBalance, 100);
});
