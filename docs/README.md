# Documentation

The company site of 404 Solutions: a static Astro site (a home page that is a hub of five cells and a page per
topic, the Services page also listing every delivered project), no backend, live on GitHub Pages at <https://manse404.github.io/404solutions-site/>. Work on it continues; the [roadmap](roadmap.md) lists what is open.

Read in this order:

| # | Document | What it answers | Status | Last checked |
|---|---|---|---|---|
| 1 | [product/features/README.md](product/features/README.md) | What the site offers, section by section and page by page, with status and where each lives in the code | current | 2026-11-16 |
| 2 | [roadmap.md](roadmap.md) | What is open and what comes next, in priority order | current | 2026-11-22 |
| 3 | [design/README.md](design/README.md) | The design the site is built from, and where the code departs from it | current | 2026-11-16 |
| 4 | [architecture/overview.md](architecture/overview.md) | How it is built, what it depends on, how it is checked and published | current | 2026-11-22 |
| 5 | [reference/codebase.md](reference/codebase.md) | Where each part lives in the code | current | 2026-11-22 |
| 6 | [adr/README.md](adr/README.md) | Why there are no decision records, and where the rules are instead | current | 2026-12-10 |

The root `README.md` has the commands and the table of which file to edit for what.

**Layout.** `product/` says what the site offers, `roadmap.md` what comes next, `design/` the visual design,
`architecture/` how it is built, `adr/` why it holds no decision records, `reference/` what exists and can be checked against the
code. A change updates the documents it makes wrong in the same commit.
