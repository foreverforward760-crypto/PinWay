# PinWay Ownership and Contributor Confirmation Worksheet

**Purpose:** Collect facts and supporting records needed for an intellectual-property attorney and prospective buyer to assess chain of title. This worksheet is not an assignment, declaration of legal ownership, or legal opinion.

Do not publish completed personal addresses, identification numbers, signatures, private correspondence, or confidential contracts in this public repository. Keep sensitive evidence in a private, access-controlled folder.

## 1. Project and concept origin

**Owner's explicit clarification (2026-11-28):** The complete PinWay concept is the owner's original idea. The development environment supplied the development materials and implementation context; it did not originate the product concept. The owner identifies the demo images as the only materials in the demo that were not supplied/created by him. This is an owner statement to preserve for diligence; dated concept records should still be collected where available.

| Question | Owner's response | Evidence to preserve |
|---|---|---|
| When did you first conceive the PinWay product concept? | [To be completed by owner] | Dated notes, sketches, messages, early documents |
| What was the original problem PinWay was intended to solve? | [To be completed by owner] | Early concept documents and contemporaneous messages |
| What were the earliest core product decisions? | [To be completed by owner] | Dated requirements, diagrams, notes |
| When was the multi-credential/shared-allocation model first described? | [To be completed by owner] | Dated product notes and design history |
| When was direct numeric-code entry at a participating POS terminal first described? | [To be completed by owner] | Dated notes, mockups, conversations |

## 2. Repository identity and access history

The public Git history currently records the following identity variations:

- Initial repository commit (2026-03-23): `Luminark Demo <demo@luminark.ai>`.
- Backend introduction commit (2026-03-27): `Rick Stanfield <info.rstanfield@gmail.com>`.
- June 2026 commits: `Rick Stanfield <rick@maat.dev>`.
- November 2026 commits: `foreverforward760-crypto <foreverforward760@gmail.com>`.

Owner clarification: `Luminark Demo <demo@luminark.ai>` was an automatically assigned Git author identity supplied by the development environment. This is an explanation of the commit label, not proof of who controlled the environment or who created each initial file. The owner further clarifies that the entire PinWay concept originated with him; the development environment was used to produce the development materials and implementation, not to originate the concept.

Owner confirmations:

- `Luminark Demo <demo@luminark.ai>` was automatically assigned by the development environment.
- `info.rstanfield@gmail.com`, `rick@maat.dev`, and `foreverforward760@gmail.com` are all the owner's email identities.
- The owner reports that Claude was the only non-owner authorized to have write access to the PinWay work/repository. No other person or organization was authorized for write access.

Please document any remaining details and preserve available supporting records:

| Question | Owner's response |
|---|---|
| Which development environment automatically supplied the Luminark Demo identity, if known? | [To be completed if known] |
| Who controlled the development environment and GitHub repository at the time of the initial commit? | [To be documented if relevant records are available] |
| Who created the initial React/Vite starter repository and its initial assets? | Owner states that the project materials came from the development environment. The demo images are the only demo materials he identifies as not his own. Exact upstream authorship and license terms for those images remain to be verified. |
| Have you always controlled the GitHub repository, or were there account transfers? | [To be documented] |
| Are there access logs or account records that corroborate the reported write-access history? | [To be preserved if available] |
| Did any person outside the authorized Claude workflow contribute original designs, images, text, or other materials? | Owner states that the demo images are the only demo materials not originating with him; they were supplied through/with the development environment. Their upstream creators and license rights remain to be verified. |

## 3. AI-assisted development record

The backend introduction commit contains this trailer:

`Co-Authored-By: Claude Sonnet 4.6 <noreply@anthropic.com>`

Owner confirmation: Claude was the only non-owner authorized to have write access to the PinWay work/repository. This records the owner's account of authorization; it is not an independent audit of GitHub permissions, access logs, or the exact origin of every line of code.

The project README currently states that the owner originated the underlying concepts and that AI systems generated implementation code and suggested technical mechanisms. It also identifies NSDT and the Container Rule as AI-introduced supporting implementation mechanisms in other framework contexts.

Please document, without overstating:

- Which AI systems were used and approximate dates.
- Which product requirements and architecture decisions were specified by the owner.
- Which code was generated by AI and then reviewed, edited, directed, or accepted by the owner.
- Which AI suggestions were rejected or materially changed.
- Whether any AI tool terms or account terms may affect access, confidentiality, or ownership representations.

Evidence to preserve: exported conversations where available, dated prompts/outputs, development logs, commit history, and notes that show human selection, editing, and direction.

## 4. Human contributors and third-party work

List every person or organization that contributed any potentially protectable material:

| Person/entity | Contribution | Dates | Payment/contract | Written assignment or permission located? |
|---|---|---|---|---|
| [To be completed] | [To be completed] | [To be completed] | [To be completed] | [Yes / No / Unknown] |

Include contractors, developers, designers, consultants, collaborators, and anyone who supplied original images, logos, illustrations, documentation, or code.

## 5. Development-environment materials and demo images

**Owner clarification (2026-11-28):** The complete PinWay concept is the owner's original idea. The development environment was used to produce the project materials and implementation. The owner identifies the demo images as the only demo materials that did not originate with him. The environment's contribution to implementation does not change the stated origin of the concept.

For acquisition diligence, keep three questions separate:
1. **Concept origin:** Owner states that the full PinWay concept is his original work.
2. **Implementation provenance:** The repository's code, starter structure, and other development materials were produced through the development environment and AI-assisted workflow. Preserve prompts, outputs, environment terms, and commit history where available. Do not automatically describe every generated line as owner-authored human expression.
3. **Demo image rights:** The demo images are not claimed as owner-created. Identify each image, its source, creator, license, and whether the rights are transferable. Replace or exclude any image whose rights cannot be documented.

Known files requiring asset review:

| Asset/file | Current understanding | Rights/provenance action |
|---|---|---|
| Demo image(s), including `src/assets/hero.png` if it is one of the displayed images | Owner says demo images are the only demo materials not originating with him; supplied through/with the development environment | Identify exact source, creator, license, and transfer rights; replace or exclude if unclear |
| `public/favicon.svg`, `public/icons.svg` | Development-environment project materials; owner does not identify these as externally sourced demo images | Confirm whether environment-generated, starter, or third-party; check applicable terms |
| `src/assets/react.svg`, `src/assets/vite.svg` | Development-environment project materials / apparent framework starter assets | Verify exact starter source and license; remove if unused |
| Other code, UI, documentation, and project structure | Produced through the development environment and AI-assisted implementation workflow around the owner's concept | Preserve development records and applicable tool terms; distinguish AI-generated implementation from owner-directed product requirements and decisions |

Do not claim exclusive rights in demo images without documentary support. A buyer can exclude them from the transferred asset package or require replacement before closing. Also preserve the software bill of materials and license notices for all direct and transitive dependencies.

### Asset-audit cross-reference

A static demo-asset provenance review was added at [`docs/DEMO_ASSET_PROVENANCE_AUDIT.md`](./DEMO_ASSET_PROVENANCE_AUDIT.md). It identifies `src/assets/hero.png` as the principal raster-image candidate, notes that it was present in the initial development-environment commit, and records that it was not referenced in the reviewed main component/styles. The active favicon and the unused/unconfirmed icon sprite are separately identified. The PNG itself and the development environment's source/license records have not yet been independently inspected. Do not treat the image-rights question as resolved.

## 6. Other rights and accounts

List any related names, domains, design files, prototypes, documentation, business entities, repositories, cloud accounts, or vendor accounts that might be included in a transaction.

| Asset | Registered/owned by | Transferable? | Evidence/location |
|---|---|---|---|
| PinWay name/brand | [To be confirmed] | [To be confirmed] | [To be completed] |
| Domain(s) | [To be confirmed] | [To be confirmed] | [To be completed] |
| GitHub repository | [To be confirmed] | [To be confirmed] | [To be completed] |
| Design/source files outside GitHub | [To be confirmed] | [To be confirmed] | [To be completed] |
| Other related accounts | [To be confirmed] | [To be confirmed] | [To be completed] |

## 7. Legal review questions

Ask qualified IP counsel to assess:

1. Whether the owner has sufficient rights to transfer the relevant source code and product materials.
2. Which portions, if any, contain protectable human-authored expression and who owns those rights.
3. Whether any contributor assignments or permissions are missing.
4. Whether the initial repository identity and account history create a chain-of-title issue that needs additional evidence.
5. Whether any third-party or open-source license obligations limit the scope or terms of an exclusive sale.
6. Whether the product name or any design marks require separate trademark review.
7. What representations, warranties, indemnities, exclusions, and transition obligations are appropriate for a one-time asset sale.

## 8. Completion status

Do not mark this worksheet complete until the owner has answered the identity/contributor questions and supporting evidence has been collected. Do not make public legal ownership or exclusivity claims based solely on this worksheet.
