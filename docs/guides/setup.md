# Setup

Needs Node.js 24 (CI uses 24; the tests rely on Node running TypeScript files directly), `make` and, for the
generated `docs/index.html`, Python 3.11 or newer and `curl`.

```bash
make install      # npm ci
make dev          # http://localhost:4321/404solutions-site/, reloads on save
make check        # everything CI runs on a pull request
make help         # every target
```

The same through npm is in the root [README](../../README.md#run-it). The site has no environment variables
and no secrets; `site` and `base` in `astro.config.mjs` are its only deployment settings. `PROJECT_ORGS`, read
by `scripts/sync-projects.mjs`, is a setting of that script alone and is kept outside the repository.
