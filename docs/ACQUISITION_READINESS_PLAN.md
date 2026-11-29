# PinWay Acquisition Readiness Plan

**Purpose:** Prepare PinWay for evaluation and potential outright acquisition by an established payments, money-transfer, banking, or fintech company. The intended buyer—not the current project owner—would determine and fund any regulated payment activity, issuing relationships, processor/network integrations, certifications, and production operations.

**Working status:** Planning document. This is not a claim that PinWay is production-ready, legally cleared, independently validated, or valued at any particular amount.

## 1. Transaction objective

The preferred outcome is a one-time asset sale or other clean transfer of the PinWay intellectual-property and software assets, with no requirement that the seller operate a payment business, obtain financial licenses, maintain payment infrastructure, or provide indefinite services. Deal structure, scope of transferred rights, representations, liabilities, and tax treatment require qualified legal and tax advice.

## 2. Product definition to preserve

PinWay's proposed differentiator is a **single sender-controlled allocation with multiple recipient access credentials sharing the same underlying balance and restrictions**.

Proposed recipient access methods:
- A PinWay-generated numeric code entered on the keypad of a participating merchant terminal through a supported PinWay payment workflow.
- Contactless ring or key fob.
- A supported mobile-wallet credential.
- Potential future ATM/cardless access, subject to a participating ATM operator and payment partner.

The sender's control layer is intended to govern the allocation across credentials: amount, permitted merchant categories, geography, transaction limits, time limits, expiration, freeze, revocation, and credential rotation.

The numeric-code workflow is central to the concept. It must not be described as working on every existing POS terminal. It requires a supported terminal, acquirer, processor, or alternative-payment integration. A standalone PinWay code is not itself a conventional card number, card PIN, network token, or universally accepted payment credential.

## 3. What is—and is not—being offered

### Intended asset package
- The PinWay product concept and documented product requirements, as represented by the project owner.
- Existing source code, database schema, frontend, backend, and prototype workflows.
- Product architecture and buyer-integration requirements.
- Demonstration materials using simulated funds and test data only.
- Documentation of known limitations, dependencies, and technical debt.
- Available evidence of development history and third-party component licensing.

### Explicit exclusions unless separately agreed
- A live payment service or stored-value program.
- A payment network, bank, issuer, acquirer, or processor relationship.
- ATM or merchant-terminal acceptance agreements.
- Regulatory approvals, licenses, PCI certification, or independent security certification.
- Any patent rights or patent application. No PinWay patent application is represented as filed.
- Any guarantee of novelty, patentability, freedom to operate, production readiness, revenue, or acquisition value.

## 4. Workstreams and completion criteria

### A. Repository and source-code diligence
1. Preserve the existing `main` branch unchanged while preparing a separate acquisition-readiness branch.
2. Inventory all files, modules, dependencies, deployment files, environment variables, and external services.
3. Identify secrets, sample credentials, personal data, test data, and unsafe defaults; remove exposed secrets and document rotation where needed.
4. Review dependency licenses and create a software bill of materials (SBOM).
5. Identify dead code, incomplete adapters, stubs, duplicated logic, and misleading comments.
6. Establish reproducible setup instructions and a clean test procedure.
7. Do not claim test coverage or passing tests until the tests have actually been run and results recorded.

**Exit criteria:** A buyer's engineer can understand the codebase, install it using documented steps, identify its boundaries, and reproduce the documented prototype behavior without access to real funds or sensitive production credentials.

### B. Demonstration prototype
Build a controlled, simulated walkthrough that shows:
1. A sender creates a test allocation.
2. The sender defines spending controls.
3. The recipient is assigned multiple credentials linked to the same allocation.
4. A simulated purchase is initiated using a numeric PinWay code.
5. The authorization service checks the shared balance and restrictions.
6. A second credential attempts a transaction against the same allocation, demonstrating that the balance is shared rather than duplicated.
7. Freeze, revoke, expiry, and decline cases are demonstrated.
8. A clear audit trail records the simulated decisions.

The demonstration must visibly label all transactions as simulated. It must not connect to live POS terminals, ATMs, card networks, or real bank accounts.

**Exit criteria:** A prospective buyer can understand the user experience, sender-control logic, shared-allocation model, and intended integration boundary in a short demonstration.

### C. Buyer-facing technical architecture
Prepare diagrams and written specifications for:
- Sender, recipient, credential, allocation, policy, authorization, and ledger entities.
- Numeric-code entry at a participating terminal and the processor/acquirer handoff.
- Contactless ring/fob/mobile credential provisioning through a buyer's chosen tokenization and wallet partners.
- A common authorization decision across all credentials.
- Balance reservation, authorization, capture, reversal, refund, and reconciliation lifecycle.
- ATM/cardless withdrawal as a separate future integration path.
- Authentication, merchant/terminal identity, idempotency, replay prevention, rate limiting, fraud controls, audit logging, and key management.

Mark each element as **implemented in prototype**, **partially implemented**, **specified only**, or **buyer integration required**. Never present an architecture diagram as proof of a working external integration.

### D. Intellectual-property and provenance file
Assemble:
- A dated chronology of the idea, product decisions, design iterations, and code development.
- Git history and available drafts, notes, diagrams, and correspondence that substantiate the chronology.
- A contribution ledger distinguishing the owner's product concepts and decisions from AI-generated code, AI-suggested implementation mechanisms, and third-party software.
- A complete third-party dependency and license inventory.
- Records of any contractors, collaborators, or other contributors and any relevant written assignments or permissions.
- A list of trademarks, domains, accounts, and other assets, with ownership evidence where available.

The project owner's statement that the underlying PinWay concept originated with him should be documented as his account, not converted into an unsupported legal conclusion. AI-assisted development must be described accurately. The U.S. Copyright Office explains that AI assistance does not automatically bar protection, but copyright claims depend on sufficient human authorship and the scope of human contributions. Obtain an IP attorney's review before making ownership, exclusivity, infringement, or registrability representations.

### E. Commercial and competitive diligence
Document the target use cases and compare the complete PinWay proposition—not merely spending limits—with relevant products and infrastructure. The comparison must test whether competitors already offer:
- A single sender-controlled balance accessible through multiple credential types.
- A numeric code entered at a merchant terminal as an alternative payment workflow.
- Unified controls and revocation across all recipient credentials.
- Emergency assistance and gig-work disbursement use cases.

Do not claim that a feature is unique until the search is sufficiently broad and documented. Separate verified competitor features from assumptions and open questions.

### F. Acquisition package
Prepare:
- A concise, non-confidential teaser that explains the problem, product concept, and buyer fit without disclosing sensitive implementation details.
- A buyer presentation with use cases, architecture, prototype demonstration, current status, gaps, and proposed transaction scope.
- A confidential technical data room with source access controlled by permission and a clear disclosure sequence.
- A due-diligence index and a list of open risks.
- A seller transition proposal limited to a defined handover period, if required and separately negotiated.

## 5. Priority order

1. **Baseline and protect:** confirm the repository's default branch and current state; preserve `main`; work only on the acquisition-readiness branch.
2. **Truthful documentation:** maintain accurate product scope, limitations, provenance, and legal-status statements.
3. **Technical inventory:** inspect every source folder and configuration file; classify implementation status and risks.
4. **Demonstration:** make the shared-allocation and multi-credential concept understandable using simulation only.
5. **IP and license evidence:** assemble the contribution chronology and dependency/license records.
6. **Buyer materials:** produce the technical brief, teaser, presentation, and controlled data room.
7. **Targeted outreach:** approach relevant strategic buyers only after the materials are consistent and disclosure risks are reviewed.

## 6. Initial technical risk register

| Risk | Current assessment | Required treatment |
|---|---|---|
| Direct PIN-to-POS acceptance | Not implemented; requires a participating-terminal and processor workflow | Specify the integration contract; demonstrate only in simulation |
| Recipient access without a PinWay account | Previously identified as a gap | Define a secure recipient redemption model |
| Multiple credentials sharing one balance | Product requirement; not fully implemented in current prototype | Specify credential-to-allocation model and demonstrate shared balance |
| Authorization lifecycle | Current prototype has limited status handling | Specify holds, captures, reversals, refunds, incremental authorization, and reconciliation |
| Merchant/terminal authentication | Not established as a processor-facing production interface | Define partner authentication and authorization API |
| ATM access | No ATM network integration | Treat as a separate buyer-led future integration |
| Key management | Existing HSM/PKCS#11 work is incomplete | Clearly label stubs; buyer-led security engineering and independent review |
| Security and fraud | No independent production security validation | Threat model, testing, and independent assessment required |
| IP ownership and AI provenance | Project-owner account documented; legal chain of title not independently verified | Build evidence file and obtain counsel review |
| Third-party licensing | Not yet fully inventoried | Generate SBOM and review license obligations |

## 7. Rules for all future PinWay materials

- Do not state or imply that PinWay is patent-pending, patented, licensed, certified, bank-connected, processor-connected, or production-ready unless documentary evidence supports the statement.
- Do not describe a numeric code as universally accepted by existing POS or ATM infrastructure.
- Do not use real customer funds, real payment credentials, or sensitive personal information in demonstrations.
- Preserve the distinction between the owner's original product concept and AI-assisted implementation code or mechanisms.
- Keep acquisition price expectations and negotiating limits out of public repository documentation.
- Record what has actually been inspected, changed, tested, and verified. Distinguish plans from completed work.

## 8. Immediate next action

Complete a file-by-file repository inventory on this branch before changing application code. Then prepare a prioritized remediation list, separating low-cost documentation fixes from engineering work that should be left to a buyer or its technical partner.
