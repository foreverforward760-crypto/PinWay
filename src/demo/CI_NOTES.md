# CI notes

The buyer-demo workflow installs the locked frontend dependencies, reports full and production-only npm audit results, runs the shared-allocation unit tests, and builds the frontend.

The repository's root dependency tree currently reports development-tool advisories. Production-only audit results are tracked separately so that build tooling issues are not misrepresented as runtime dependency exposure.
