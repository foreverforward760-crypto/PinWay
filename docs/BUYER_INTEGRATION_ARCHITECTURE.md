# PinWay Buyer Integration Architecture

**Status:** Proposed target architecture for buyer evaluation; not implemented as a live integration.  
**Branch:** `acquisition-readiness`  
**Purpose:** Explain where PinWay could fit inside an established payment provider's existing infrastructure.

## 1. Product role

PinWay is proposed as a **sender-controlled allocation and access-policy layer**. It is not proposed as a new payment network, bank, issuer, acquirer, processor, wallet, or stored-value operator.

The core product object is one sender-controlled allocation. Multiple recipient credentials can reference that same allocation:

- A PinWay-generated numeric code entered through a supported merchant-terminal workflow.
- A contactless ring or key-fob credential.
- A mobile-wallet credential.

The sender's policy should be evaluated consistently regardless of which credential is presented. A successful purchase consumes the same shared available balance.

## 2. Proposed target architecture

```mermaid
flowchart LR
    S[Sender / administrator] --> C[PinWay control plane]
    C --> A[Allocation and policy service]
    C --> R[Credential registry]
    C --> E[Authorization decision engine]
    R --> E
    A --> E
    E --> L[Allocation event / ledger interface]

    N[Numeric code at participating POS] --> T[Buyer terminal / processor adapter]
    F[Contactless ring or key fob] --> W[Buyer tokenization / credential adapter]
    M[Mobile wallet credential] --> W
    T --> E
    W --> E

    E -->|Decision and policy result| P[Buyer's payment platform]
    P --> X[Issuer / acquirer / processor / network]
    X --> POS[Merchant POS]
    P --> H[Buyer-owned holds, capture, reversal, refund, settlement]
    H --> L
```

**Boundary:** The diagram describes a proposed integration. The current repository does not contain the terminal adapter, wallet tokenization integration, issuer/acquirer/processor connection, payment network connection, or live ledger lifecycle shown above.

## 3. Responsibility split

| Capability | Proposed PinWay role | Acquirer / payment partner role |
|---|---|---|
| Sender allocation | Define allocation amount, restrictions, expiry, freeze and revocation | Fund and custody the underlying value under its program |
| Credential mapping | Associate several credential records with one allocation | Issue, provision, tokenize, authenticate, and revoke physical/mobile credentials |
| Numeric code | Validate a PinWay-specific numeric credential | Provide participating terminal prompts, merchant routing, acquirer/processor connectivity, and code-entry integration |
| Contactless | Map a presented credential to an allocation | Supply NFC hardware, secure elements, tokenization, wallet provisioning, and payment acceptance |
| Mobile | Map a wallet credential to an allocation | Provide wallet/token service provider integration and device authentication |
| Authorization policy | Evaluate shared balance and sender-defined restrictions | Supply merchant identity, transaction context, risk signals, and final payment authorization orchestration |
| Payment lifecycle | Expose allocation decision and event interfaces | Own holds, capture, reversal, refund, clearing, settlement, reconciliation, and disputes |
| Security | Define credential and policy requirements; provide application logic | Own production key management, HSMs, PCI PIN controls, network security, fraud operations, and independent certification |
| Regulatory operations | No regulated payment operation proposed for the seller | Own required licenses, sponsor-bank relationships, compliance, KYC/AML, sanctions, and consumer obligations |

The final contractual and technical allocation of responsibilities would be determined by the buyer and its counsel.

## 4. Credential flows

### A. Numeric code at a participating POS

1. The merchant terminal presents a PinWay-specific alternative-payment option.
2. The customer enters the 16-digit PinWay code through the supported terminal workflow.
3. The buyer's terminal or processor adapter sends a signed request to the PinWay authorization interface. The request includes the credential reference, merchant and terminal identity, amount, category, country, and a unique transaction identifier.
4. PinWay resolves the credential to its allocation and evaluates status, expiry, geography, category, per-transaction limit, daily limit, and shared available balance.
5. PinWay returns an approval or decline decision and a reason code.
6. The buyer's payment platform performs its own payment authorization and payment-lifecycle steps. It must not treat a PinWay policy approval alone as proof that funds have been authorized or settled.

A generic PinWay code is not a conventional debit-card number, card PIN, EMV credential, network token, or universal POS credential. This flow requires a participating terminal and a buyer-supported integration.

### B. Contactless ring or key fob

1. The buyer or its credential partner provisions a secure contactless credential.
2. A terminal or wallet/tokenization service presents a buyer-authenticated credential reference.
3. The adapter resolves that reference to a PinWay credential record.
4. The same allocation policy engine evaluates the request.
5. The buyer's payment platform completes the payment lifecycle.

The current demonstration only represents a ring/fob as a sample credential record. It does not provision or read an NFC device.

### C. Mobile credential

1. The buyer or its wallet/tokenization partner provisions a mobile credential.
2. The buyer's payment adapter maps the presented token or wallet credential to a PinWay credential reference.
3. The same allocation policy engine evaluates the request.
4. The buyer's payment platform completes the payment lifecycle.

The current demonstration does not issue a mobile-wallet token or connect to Apple Pay, Google Wallet, or another wallet provider.

## 5. Proposed logical data model

These are target logical entities, not a claim that the current database already contains them.

| Entity | Purpose | Example fields |
|---|---|---|
| Allocation | One sender-controlled value pool and policy | allocation_id, owner_id, funded_amount, available_amount, status, expiry, policy_id |
| Credential | One access method linked to an allocation | credential_id, allocation_id, type, token_reference/hash, status, expiry |
| Policy | Restrictions shared by every credential | allowed_categories, allowed_regions, per_transaction_limit, daily_limit, velocity_rules |
| Authorization request | A merchant or payment-partner request | request_id, merchant_id, terminal_id, credential_reference, amount, currency, timestamp |
| Authorization decision | PinWay's policy outcome | decision_id, allocation_id, credential_id, approved/declined, reason, policy_version |
| Allocation event | Immutable record of policy and balance changes | event_id, allocation_id, event_type, amount, balance_before, balance_after, actor, timestamp |
| External payment reference | Link to the buyer's payment lifecycle | partner_transaction_id, authorization_id, capture_id, reversal/refund references |

The current backend schema stores the amount and remaining balance on individual PIN rows and is not this target model. The buyer demonstration implements a simplified in-memory model only.

## 6. Required production interface characteristics

A buyer's engineering team would need to design and validate, at minimum:

- Mutual authentication between the buyer's adapter and PinWay service.
- Merchant and terminal identity binding.
- Unique request IDs and idempotency handling.
- Replay prevention and credential rate limits.
- Secure credential lookup and rotation.
- Consistent shared-balance reservation to prevent concurrent overspend.
- Policy versioning and immutable audit events.
- Currency, timezone, rounding, and daily-limit semantics.
- Authorization hold, capture, reversal, refund, and reconciliation behavior.
- Fraud monitoring, velocity controls, exception handling, and operational alerting.
- Production key management, HSM integration, encryption, and independent security assessment.

The current demo uses in-memory state and immediate simulated balance deduction. It does not implement these production guarantees.

## 7. Key buyer decisions

Before implementation, a buyer would need to decide:

1. Whether the numeric credential is entered directly at the terminal, entered in a merchant app, or entered in a buyer-controlled checkout flow.
2. Which terminal estate, processor, acquirer, and merchant categories are in scope for an initial pilot.
3. Whether contactless and mobile credentials are issued by the buyer, its tokenization partner, or a third party.
4. Whether the allocation is funded by a bank account, card, prepaid program, employer balance, or another buyer-owned source.
5. Whether the recipient is a known customer, an unregistered recipient, or a gig worker with a limited redemption credential.
6. How the buyer handles authentication, identity, fraud, disputes, and regulatory obligations.
7. Whether PinWay is integrated as a service, embedded as source code, or acquired and rebuilt within the buyer's architecture.

## 8. Current implementation status

| Component | Status |
|---|---|
| Sender PIN creation and hashing | Present in existing prototype |
| Per-PIN restrictions and balance checks | Present in existing prototype |
| First-class shared allocation in production database | Not implemented |
| Multiple credentials sharing one production balance | Not implemented |
| Numeric code entered into a simulated keypad | Implemented in isolated browser demo |
| Contactless ring/fob representation | Simulated credential record only |
| Mobile credential representation | Simulated credential record only |
| Shared-balance authorization logic | Implemented in isolated demo engine; not production backend |
| Merchant/terminal authentication | Not implemented |
| Processor/acquirer/network integration | Not implemented |
| Wallet tokenization / NFC provisioning | Not implemented |
| Authorization holds/capture/reversal/refund/settlement | Not implemented |
| Production HSM / PCI PIN controls | Not implemented |
| Independent security assessment | Not performed |

## 9. Acquisition positioning

The buyer is not being asked to acquire a functioning payment network or assume the seller's payment operations. The proposed acquisition is of the PinWay product concept, documentation, prototype software, and related transferable assets, subject to legal verification and an agreed transaction scope.

The buyer would decide whether to integrate, extend, or rebuild the payment and regulatory infrastructure using its own partners and controls. The strongest product proposition to evaluate is the shared sender-controlled allocation with multiple recipient credential types, including a numeric redemption path through participating merchant infrastructure.

No claim is made that the complete design is unique, production-ready, certified, patented, or already integrated with payment rails.
