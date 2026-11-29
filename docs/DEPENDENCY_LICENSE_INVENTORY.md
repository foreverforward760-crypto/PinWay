# PinWay Preliminary Dependency and License Inventory

**Reviewed ref:** `main` baseline  
**Review date:** 2026-11-28  
**Method:** Parsed the committed root `package-lock.json` and both package manifests. No package installation, vulnerability scan, or external license-text verification was performed.

## 1. Summary

| Area | Result |
|---|---:|
| Frontend lockfile | Present; lockfile version 3 |
| Resolved frontend package entries | 186 |
| Entries with license metadata | 186 |
| Entries without license metadata | 0 |
| Backend package manifest | Present |
| Backend lockfile | Not present |
| Complete backend transitive inventory | Not available from the repository snapshot |

### License metadata in the frontend lockfile

| Declared SPDX/license label | Package entries |
|---|---:|
| MIT | 140 |
| Apache-2.0 | 13 |
| MPL-2.0 | 12 |
| ISC | 10 |
| BSD-2-Clause | 6 |
| BSD-3-Clause | 2 |
| Python-2.0 | 1 |
| CC-BY-4.0 | 1 |
| 0BSD | 1 |
| **Total** | **186** |

The 12 MPL-2.0 entries are the `lightningcss` package and platform-specific binary packages at version 1.32.0. This is not, by itself, a blocker to a sale. It does require preservation of applicable notices and compliance with the MPL's source-distribution requirements for covered MPL files and modifications. The exact applicability should be reviewed by counsel or a software-license specialist. Official text: https://www.mozilla.org/en-US/MPL/2.0/.

## 2. Frontend direct dependencies

### Runtime
- `react` — ^19.2.4
- `react-dom` — ^19.2.4

### Development/build
- `@eslint/js` — ^9.39.4
- `@types/react` — ^19.2.14
- `@types/react-dom` — ^19.2.3
- `@vitejs/plugin-react` — ^6.0.1
- `autoprefixer` — ^10.4.27
- `eslint` — ^9.39.4
- `eslint-plugin-react-hooks` — ^7.0.1
- `eslint-plugin-react-refresh` — ^0.5.2
- `globals` — ^17.4.0
- `postcss` — ^8.5.8
- `tailwindcss` — ^4.2.2
- `vite` — ^8.0.1

The committed root lockfile includes the resolved frontend package tree and license metadata for all 186 entries. A buyer-facing SBOM should be generated in a standard format (CycloneDX or SPDX) from the actual project checkout and should be regenerated whenever dependencies change.

## 3. Backend direct dependencies

### Runtime
- `bcrypt` — ^5.1.1
- `cors` — ^2.8.5
- `dotenv` — ^16.4.5
- `express` — ^4.19.2
- `express-rate-limit` — ^7.3.1
- `express-validator` — ^7.1.0
- `helmet` — ^7.1.0
- `jsonwebtoken` — ^9.0.2
- `pg` — ^8.12.0
- `uuid` — ^10.0.0
- `@sendgrid/mail` — ^8.1.3
- `twilio` — ^5.2.3
- `winston` — ^3.13.0
- `compression` — ^1.7.4
- `morgan` — ^1.10.0

### Development/test
- `nodemon` — ^3.1.4
- `jest` — ^29.7.0
- `supertest` — ^7.0.0

**Important:** The backend manifest has no matching `server/package-lock.json` in the inspected repository tree. These are declared version ranges, not verified resolved versions. No transitive dependency or license conclusion should be made for the backend until a lockfile and SBOM are produced.

## 4. Items requiring follow-up

1. Add and commit a backend lockfile generated with a controlled, reproducible install.
2. Generate one combined CycloneDX or SPDX SBOM for the full application.
3. Verify every direct and transitive dependency's license against its published license file, not only package metadata.
4. Preserve required license notices and attribution for MPL-2.0 and other third-party components.
5. Review the source and licensing of `src/assets/hero.png`, `public/favicon.svg`, `public/icons.svg`, and retained React/Vite starter assets.
6. Run a dependency vulnerability scan separately. A license inventory does not assess known vulnerabilities or package maintenance status.

## 5. Status

This is a preliminary inventory, not a legal opinion, complete SBOM, or dependency security assessment. The frontend package counts and license labels are taken from the committed root lockfile. The backend dependency list is taken from `server/package.json` only.
