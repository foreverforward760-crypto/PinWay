# Backend dependency management

The backend uses a committed `package-lock.json` so installs and container builds can be reproduced with `npm ci`.

The buyer-readiness workflow regenerates the lockfile from `package.json`, installs the locked dependencies, runs the existing Jest tests, and reports dependency advisories. Any dependency changes should be reviewed before being merged into `main`.
