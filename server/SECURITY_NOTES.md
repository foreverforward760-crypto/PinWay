# Backend dependency and identifier notes

- Password and PIN hashing use the `bcrypt` package. The backend has been moved to bcrypt 6.x to remove the vulnerable 5.x dependency chain identified by npm audit.
- UUID v4 identifiers are generated with Node's built-in `crypto.randomUUID()` rather than the third-party `uuid` package.
- Backend dependencies are locked in `package-lock.json` and installed with `npm ci`.
- These changes do not constitute a production security review or PCI assessment. Independent security testing remains required before any real-money use.
