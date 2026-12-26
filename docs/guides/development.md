# Development

The rules every change keeps are in [AGENTS.md](../../AGENTS.md); which file to edit for what is the table in
the root [README](../../README.md#where-to-change-what).

## The loop

`make dev` reloads on save. Before a commit run `make check` (type check, tests, build, link check, docs
overview) and look at the changed pages at 1440 px and 375 px.

## Declared copies from the portfolio

The project honeycomb, its layout helper, the colour tokens, the project schema and the projects are copies
from the portfolio repository. `scripts/copies.json` records each one: the commit it was copied at, the hash of
the source file at that commit and the hash of the copy here. `npm test` fails when a copy no longer matches
its record, when a file names another commit than its record, or when a file names the portfolio as its source
without being recorded. That check needs no clone of the portfolio.

| To | Run |
|---|---|
| see whether the copies are as recorded | `make check-copies` |
| see which copies are behind the portfolio | `make check-copies PORTFOLIO=<portfolio-checkout>`; it prints the `git diff` to read for each |
| refresh the projects | `PROJECT_ORGS='<org>,<org>' node scripts/sync-projects.mjs <portfolio-checkout>`, then `node scripts/copies.mjs --record <portfolio-checkout>` |
| bring a component, the layout helper, the tokens or the schema up to a newer commit | port the change by hand, write the new commit into the file's header and into `scripts/copies.json`, then `node scripts/copies.mjs --record <portfolio-checkout>` |
| change a copy for this site only | edit it, say what changed in its header, then `node scripts/copies.mjs --record` |

`<portfolio-checkout>` is a local clone of the portfolio repository; the scripts only read it and compare with
its `origin/main`, so fetch it first. For `src/styles/global.css` only the `:root` block is recorded: the rest
of the stylesheet is this site's own. `src/lib/honeycomb.ts` is recorded as unchanged, so below its
three-line header it must equal the source byte for byte.

## Documents

A change updates the documents it makes wrong in the same commit, then `make docs` rebuilds `docs/index.html`;
CI fails when the page is stale.
