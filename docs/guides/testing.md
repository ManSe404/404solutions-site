# Testing

Every pull request runs these in the `build` job of `.github/workflows/site.yml`. None needs the network
(except the first fetch of the docs generator), a secret or a running server.

| Check | npm | make | What it catches |
|---|---|---|---|
| Diagnostics | `npm run check` | `make lint` | type errors in `.astro` and `.ts` files, a missing field in the typed data |
| Tests | `npm test` | `make test` | below |
| Build | `npm run build` | `make build` | a project file that breaks the schema, an unknown featured project |
| Links | `npm run check:links` | `make check-links` | an internal link, file or anchor in `dist/` that does not resolve |
| Docs overview | — | `make docs-check` | `docs/index.html` older than `docs/` |

## What the tests cover

`tests/*.test.ts`, run by Node's own test runner with no framework:

| File | Checks |
|---|---|
| `faq.test.ts` | Scout: word stems, every suggestion answers itself, paraphrases find their entry, no placeholders, links only to the site's pages and contact routes |
| `dashboard.test.ts` | the reducers and the honeycomb layout; the fields account for every real project |
| `copies.test.ts` | the declared copies from the portfolio match `scripts/copies.json` ([development guide](development.md#declared-copies-from-the-portfolio)); the check itself is tried on a scratch copy with an edited file, a changed token, a wrong commit and an unrecorded copy |
| `no-confidential-names.test.ts` | no partner or client name anywhere in the repository; holds only hashes |
| `no-personal-links.test.ts` | no link to the founder's personal pages in `src/` or `public/` |

## Not covered

- Whether a copy is behind the portfolio: that needs a clone and is run by hand (`make check-copies
  PORTFOLIO=<portfolio-checkout>`).
- The pages in a browser: layout at 1440 px and 375 px is looked at by hand.

## Writing a test

`tests/<topic>.test.ts`, importing from `node:test` and `node:assert/strict` and the module with its extension.
A new or changed Scout entry comes with a paraphrase test.
