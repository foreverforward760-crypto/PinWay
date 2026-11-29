const dollarsToCents = (value) => {
  const amount = Number(value);
  return Number.isFinite(amount) ? Math.round(amount * 100) : NaN;
};

const centsToDollars = (value) => Number((value / 100).toFixed(2));

export function createDemoState(now = new Date()) {
  return {
    allocation: {
      id: "ALLOC-DEMO-001",
      name: "Emergency assistance",
      initialBalance: 100,
      availableBalance: 100,
      status: "active",
      allowedCategories: ["groceries", "pharmacy", "gas"],
      allowedCountry: "US",
      perTransactionLimit: 60,
      dailyLimit: 80,
      dailySpent: 0,
      expiresAt: new Date(now.getTime() + 24 * 60 * 60 * 1000).toISOString(),
      dayNumber: 1,
    },
    credentials: [
      {
        id: "CRED-DEMO-001",
        type: "numeric",
        label: "Numeric PinWay code",
        identifier: "4826195074026318",
        status: "active",
      },
      {
        id: "CRED-DEMO-002",
        type: "contactless",
        label: "Contactless ring / key fob",
        identifier: "RING-DEMO-001",
        status: "active",
      },
      {
        id: "CRED-DEMO-003",
        type: "mobile",
        label: "Mobile credential",
        identifier: "MOBILE-DEMO-001",
        status: "active",
      },
    ],
    transactions: [],
    nextTransactionNumber: 1,
  };
}

export function authorizeDemoTransaction(state, request, now = new Date()) {
  const amountCents = dollarsToCents(request.amount);
  const allocation = state.allocation;
  const credential = state.credentials.find((item) => item.id === request.credentialId);
  let reason = null;

  if (allocation.status === "closed") reason = "Allocation is closed";
  else if (allocation.status === "frozen") reason = "Allocation is frozen by the sender";
  else if (new Date(allocation.expiresAt).getTime() <= now.getTime()) reason = "Allocation has expired";
  else if (!credential) reason = "Credential was not recognized";
  else if (credential.status !== "active") reason = "Credential has been revoked";
  else if (credential.type === "numeric" && request.credentialValue !== credential.identifier) reason = "Numeric PinWay code does not match";
  else if (!Number.isFinite(amountCents) || amountCents <= 0) reason = "Enter a valid purchase amount";
  else if (request.country !== allocation.allowedCountry) reason = "Merchant country is not permitted";
  else if (!allocation.allowedCategories.includes(request.category)) reason = "Merchant category is not permitted";
  else if (amountCents > dollarsToCents(allocation.perTransactionLimit)) reason = "Per-transaction limit exceeded";
  else if (dollarsToCents(allocation.dailySpent) + amountCents > dollarsToCents(allocation.dailyLimit)) reason = "Daily spending limit would be exceeded";
  else if (amountCents > dollarsToCents(allocation.availableBalance)) reason = "Insufficient shared balance";

  const approved = reason === null;
  const before = allocation.availableBalance;
  const after = approved ? centsToDollars(dollarsToCents(before) - amountCents) : before;
  const transaction = {
    id: `SIM-TX-${String(state.nextTransactionNumber).padStart(3, "0")}`,
    merchant: String(request.merchant || "Demo merchant").trim() || "Demo merchant",
    category: request.category,
    country: request.country,
    amount: Number.isFinite(amountCents) ? centsToDollars(amountCents) : 0,
    credentialId: credential?.id ?? request.credentialId ?? "unknown",
    credentialLabel: credential?.label ?? "Unrecognized credential",
    credentialType: credential?.type ?? "unknown",
    status: approved ? "approved" : "declined",
    reason: reason || "Approved under sender-defined allocation rules",
    balanceBefore: before,
    balanceAfter: after,
    createdAt: now.toISOString(),
    demoDay: allocation.dayNumber,
  };

  const nextState = {
    ...state,
    allocation: {
      ...allocation,
      availableBalance: after,
      dailySpent: approved
        ? centsToDollars(dollarsToCents(allocation.dailySpent) + amountCents)
        : allocation.dailySpent,
    },
    transactions: [transaction, ...state.transactions],
    nextTransactionNumber: state.nextTransactionNumber + 1,
  };

  return { state: nextState, result: transaction };
}

export function setCredentialStatus(state, credentialId, status) {
  return {
    ...state,
    credentials: state.credentials.map((credential) =>
      credential.id === credentialId ? { ...credential, status } : credential
    ),
  };
}

export function setAllocationStatus(state, status) {
  return {
    ...state,
    allocation: { ...state.allocation, status },
  };
}

export function advanceDemoDay(state) {
  return {
    ...state,
    allocation: {
      ...state.allocation,
      dailySpent: 0,
      dayNumber: state.allocation.dayNumber + 1,
    },
  };
}

export function expireAllocation(state, now = new Date()) {
  return {
    ...state,
    allocation: {
      ...state.allocation,
      expiresAt: new Date(now.getTime() - 1000).toISOString(),
    },
  };
}
