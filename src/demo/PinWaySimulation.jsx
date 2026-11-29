import { useMemo, useState } from "react";
import {
  advanceDemoDay,
  authorizeDemoTransaction,
  createDemoState,
  expireAllocation,
  setAllocationStatus,
  setCredentialStatus,
} from "./simulationEngine.js";
import "./simulation.css";

const money = (value) => new Intl.NumberFormat("en-US", {
  style: "currency",
  currency: "USD",
}).format(value);

const categoryLabels = {
  groceries: "Groceries",
  pharmacy: "Pharmacy",
  gas: "Gas",
  restaurants: "Restaurants",
  electronics: "Electronics",
};

const credentialIcons = {
  numeric: "#",
  contactless: "◉",
  mobile: "▣",
};

export default function PinWaySimulation() {
  const [state, setState] = useState(() => createDemoState());
  const [form, setForm] = useState({
    credentialId: "CRED-DEMO-001",
    credentialValue: "4826195074026318",
    amount: "25",
    merchant: "Harbor Market",
    category: "groceries",
    country: "US",
  });
  const [lastResult, setLastResult] = useState(null);

  const { allocation, credentials, transactions } = state;
  const selectedCredential = credentials.find((item) => item.id === form.credentialId);
  const allocationExpired = new Date(allocation.expiresAt).getTime() <= Date.now();
  const allocationStatus = allocation.status === "closed"
    ? "CLOSED"
    : allocation.status === "frozen"
      ? "FROZEN"
      : allocationExpired ? "EXPIRED" : "ACTIVE";
  const spentPercent = useMemo(() => {
    if (!allocation.initialBalance) return 0;
    return Math.min(100, (allocation.dailySpent / allocation.dailyLimit) * 100);
  }, [allocation.dailySpent, allocation.dailyLimit, allocation.initialBalance]);

  const submitTransaction = (event) => {
    event.preventDefault();
    const outcome = authorizeDemoTransaction(state, form);
    setState(outcome.state);
    setLastResult(outcome.result);
  };

  const toggleFreeze = () => {
    setState(setAllocationStatus(
      state,
      allocation.status === "frozen" ? "active" : "frozen"
    ));
  };

  const closeAllocation = () => {
    setState(setAllocationStatus(state, "closed"));
  };

  const reset = () => {
    setState(createDemoState());
    setLastResult(null);
    setForm({
      credentialId: "CRED-DEMO-001",
      credentialValue: "4826195074026318",
      amount: "25",
      merchant: "Harbor Market",
      category: "groceries",
      country: "US",
    });
  };

  const dayAdvance = () => {
    setState(advanceDemoDay(state));
    setLastResult(null);
  };

  const handleCredential = (credential) => {
    const nextStatus = credential.status === "active" ? "revoked" : "active";
    setState(setCredentialStatus(state, credential.id, nextStatus));
  };

  return (
    <div className="pw-demo">
      <div className="pw-demo-shell">
        <header className="pw-demo-top">
          <div className="pw-demo-brand">
            <div className="pw-demo-mark">PW</div>
            <div>
              <div className="pw-demo-kicker">Buyer demonstration</div>
              <h1 className="pw-demo-title">PinWay shared allocation</h1>
            </div>
          </div>
          <div className="pw-demo-sim">SIMULATION — NO REAL MONEY</div>
        </header>

        <p className="pw-demo-intro">
          One sender-controlled allocation. Multiple recipient credentials.
          Every credential uses the same available balance and the same sender-defined rules.
          This interactive demonstration uses local sample data only.
        </p>

        <div className="pw-demo-grid">
          <section className="pw-panel">
            <h2>Sender allocation</h2>
            <div className="pw-muted" style={{ fontSize: 11 }}>{allocation.name} · {allocation.id}</div>
            <div className="pw-balance">{money(allocation.availableBalance)}</div>
            <div className="pw-meta">Available shared balance of {money(allocation.initialBalance)}</div>
            <div className="pw-meta" style={{ marginTop: 4 }}>Demo expiry: {new Date(allocation.expiresAt).toLocaleString()}</div>

            <div className="pw-statrow">
              <div className="pw-stat">
                <span>Spent today</span>
                <strong>{money(allocation.dailySpent)}</strong>
              </div>
              <div className="pw-stat">
                <span>Daily cap</span>
                <strong>{money(allocation.dailyLimit)}</strong>
              </div>
              <div className="pw-stat">
                <span>Day</span>
                <strong>{allocation.dayNumber}</strong>
              </div>
            </div>
            <div style={{ height: 6, background: "#263950", borderRadius: 99, overflow: "hidden", marginTop: 12 }}>
              <div style={{ height: "100%", width: spentPercent + "%", background: "#b7f36b", transition: "width .2s" }} />
            </div>

            <div className="pw-ruleline" />
            <h2>Sender controls</h2>
            <div className="pw-btn-row">
              <button className="pw-btn" onClick={toggleFreeze} disabled={allocation.status === "closed"}>
                {allocation.status === "frozen" ? "Unfreeze allocation" : "Freeze allocation"}
              </button>
              <button className="pw-btn pw-btn-danger" onClick={closeAllocation} disabled={allocation.status === "closed"}>
                Close allocation
              </button>
              <button className="pw-btn" onClick={dayAdvance} disabled={allocation.status === "closed"}>
                Advance demo day
              </button>
              <button className="pw-btn" onClick={() => setState(expireAllocation(state))} disabled={allocation.status === "closed"}>
                Expire allocation (test)
              </button>
              <button className="pw-btn" onClick={reset}>Reset simulation</button>
            </div>
            <p className="pw-inline-note">
              Allocation status: <strong>{allocationStatus}</strong>.
              Advancing the demo day resets only the daily counter; it does not restore the shared balance.
            </p>

            <div className="pw-ruleline" />
            <h2>Credentials linked to this allocation</h2>
            <div className="pw-credentials">
              {credentials.map((credential) => (
                <div className="pw-credential" key={credential.id}>
                  <div className="pw-credential-icon">{credentialIcons[credential.type]}</div>
                  <div className="pw-credential-main">
                    <strong>{credential.label}</strong>
                    <small>
                      {credential.type === "numeric"
                        ? credential.identifier.replace(/(\d{4})(?=\d)/g, "$1 ")
                        : credential.identifier}
                    </small>
                    <small>Shared allocation: {allocation.id}</small>
                  </div>
                  <div style={{ textAlign: "right" }}>
                    <div className={"pw-status " + (credential.status === "revoked" ? "revoked" : "")}>
                      {credential.status}
                    </div>
                    <button
                      className="pw-btn"
                      style={{ marginTop: 6, padding: "5px 7px" }}
                      disabled={allocation.status === "closed"}
                      onClick={() => handleCredential(credential)}
                    >
                      {credential.status === "active" ? "Revoke" : "Reactivate"}
                    </button>
                  </div>
                </div>
              ))}
            </div>
            <p className="pw-footnote">
              The ring/fob and mobile entries are simulated credential records. No physical device,
              NFC credential, or mobile-wallet token is provisioned.
            </p>
          </section>

          <section className="pw-panel">
            <h2>Merchant transaction simulator</h2>
            <form onSubmit={submitTransaction}>
              <div className="pw-field">
                <label htmlFor="pw-credential">Recipient credential</label>
                <select id="pw-credential" value={form.credentialId} onChange={(e) => setForm({ ...form, credentialId: e.target.value })}>
                  {credentials.map((credential) => (
                    <option value={credential.id} key={credential.id}>
                      {credential.label} — {credential.status}
                    </option>
                  ))}
                </select>
              </div>
              {selectedCredential?.type === "numeric" && (
                <div className="pw-field">
                  <label htmlFor="pw-code">16-digit PinWay code · simulated POS keypad</label>
                  <input
                    id="pw-code"
                    type="text"
                    inputMode="numeric"
                    autoComplete="off"
                    maxLength={16}
                    value={form.credentialValue}
                    onChange={(e) => setForm({
                      ...form,
                      credentialValue: e.target.value.replace(/\D/g, "").slice(0, 16),
                    })}
                  />
                  <span className="pw-muted" style={{ fontSize: 10 }}>
                    Demo credential only. No real merchant terminal is connected.
                  </span>
                </div>
              )}
              <div className="pw-fieldgrid">
                <div className="pw-field">
                  <label htmlFor="pw-amount">Purchase amount (USD)</label>
                  <input id="pw-amount" type="number" min="0.01" step="0.01" value={form.amount} onChange={(e) => setForm({ ...form, amount: e.target.value })} />
                </div>
                <div className="pw-field">
                  <label htmlFor="pw-country">Merchant country</label>
                  <select id="pw-country" value={form.country} onChange={(e) => setForm({ ...form, country: e.target.value })}>
                    <option value="US">United States</option>
                    <option value="CA">Canada</option>
                  </select>
                </div>
              </div>
              <div className="pw-field">
                <label htmlFor="pw-merchant">Merchant name</label>
                <input id="pw-merchant" value={form.merchant} onChange={(e) => setForm({ ...form, merchant: e.target.value })} />
              </div>
              <div className="pw-field">
                <label htmlFor="pw-category">Merchant category</label>
                <select id="pw-category" value={form.category} onChange={(e) => setForm({ ...form, category: e.target.value })}>
                  {Object.entries(categoryLabels).map(([value, label]) => (
                    <option value={value} key={value}>{label}</option>
                  ))}
                </select>
              </div>
              <button className="pw-btn pw-btn-primary" type="submit" disabled={allocation.status === "closed"} style={{ width: "100%", padding: 12 }}>
                Run simulated authorization
              </button>
            </form>

            {lastResult && (
              <div className={"pw-result " + lastResult.status}>
                <strong>
                  {lastResult.status === "approved" ? "APPROVED" : "DECLINED"} · {lastResult.id}
                </strong>
                <p>{lastResult.reason}</p>
                <p style={{ marginTop: 6 }}>
                  Balance: {money(lastResult.balanceBefore)} → {money(lastResult.balanceAfter)}
                </p>
              </div>
            )}

            <div className="pw-ruleline" />
            <h2>Shared sender rules</h2>
            <div className="pw-statrow">
              <div className="pw-stat">
                <span>Allowed categories</span>
                <strong>Groceries · Pharmacy · Gas</strong>
              </div>
              <div className="pw-stat">
                <span>Per transaction</span>
                <strong>{money(allocation.perTransactionLimit)}</strong>
              </div>
              <div className="pw-stat">
                <span>Geography</span>
                <strong>United States</strong>
              </div>
            </div>
            <p className="pw-inline-note">
              These rules are evaluated once against the shared allocation, regardless of which credential is selected.
            </p>
          </section>
        </div>

        <section className="pw-panel pw-history">
          <h2>Simulated transaction history ({transactions.length})</h2>
          {transactions.length === 0 ? (
            <p className="pw-muted" style={{ fontSize: 12 }}>No simulated transactions yet. Submit a merchant request to begin.</p>
          ) : (
            <div className="pw-history-list">
              {transactions.map((transaction) => (
                <div className="pw-event" key={transaction.id}>
                  <div>
                    <strong>{transaction.merchant} · {categoryLabels[transaction.category] || transaction.category}</strong>
                    <small>
                      {transaction.credentialLabel} · {transaction.id} · Day {transaction.demoDay}
                    </small>
                    <small>{transaction.reason}</small>
                  </div>
                  <div>
                    <div className={"pw-event-amount " + transaction.status}>
                      {transaction.status === "approved" ? "−" : ""}{money(transaction.amount)}
                    </div>
                    <small style={{ textAlign: "right" }}>{transaction.status.toUpperCase()}</small>
                  </div>
                </div>
              ))}
            </div>
          )}
        </section>

        <p className="pw-footnote">
          Prototype demonstration only. Numeric entry is represented by a simulated credential and merchant request.
          This does not demonstrate acceptance on existing POS terminals, real contactless payments, wallet tokenization,
          ATM access, issuer authorization, settlement, or any live payment processing.
        </p>
      </div>
    </div>
  );
}
