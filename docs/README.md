---
project: 404 Solutions site
prefix: SOL
valid_as_of: 2026-12-26
owner: Stefan Seman
---

# Documentation

The company site of 404 Solutions: a static Astro site (a home page that is a hub of five cells and a page per
topic, the Services page also listing every delivered project), no backend, live on GitHub Pages at <https://manse404.github.io/404solutions-site/>. Work on it continues; the [roadmap](roadmap.md) lists what is open.

Read in this order:

| # | Document | What it answers | Status | Last checked |
|---|---|---|---|---|
| 0 | [index.html](index.html) | All of the below on one generated page (`make docs`); never edited by hand | current | 2026-12-26 |
| 1 | [product/vision.md](product/vision.md) | Why the site exists, for whom, what it is not | current | 2026-12-26 |
| 2 | [product/features/README.md](product/features/README.md) | What the site offers, section by section and page by page, with status and where each lives in the code | current | 2026-11-16 |
| 3 | [roadmap.md](roadmap.md) | What is open and what comes next, in priority order | current | 2026-12-26 |
| 4 | [guides/setup.md](guides/setup.md) | How to install and run it | current | 2026-12-26 |
| 5 | [design/README.md](design/README.md) | The design the site is built from, and where the code departs from it | current | 2026-11-16 |
| 6 | [architecture/overview.md](architecture/overview.md) | How it is built, what it depends on, how it is checked and published | current | 2026-12-26 |
| 7 | [diagrams/context.md](diagrams/context.md) | Who uses the site and what it touches outside itself | current | 2026-12-26 |
| 8 | [diagrams/container.md](diagrams/container.md) | The parts of the repository and where each runs | current | 2026-12-26 |
| 9 | [diagrams/flow-copies.md](diagrams/flow-copies.md) | How the copies from the portfolio are kept in step | current | 2026-12-26 |
| 10 | [architecture/personal-data.md](architecture/personal-data.md) | Whose personal data the site holds and who receives it | current | 2026-12-26 |
| 11 | [reference/codebase.md](reference/codebase.md) | Where each part lives in the code | current | 2026-12-26 |
| 12 | [guides/development.md](guides/development.md) | The loop, and how the declared copies are compared, refreshed and recorded | current | 2026-12-26 |
| 13 | [guides/testing.md](guides/testing.md) | What the checks and tests cover and what they leave out | current | 2026-12-26 |
| 14 | [guides/release.md](guides/release.md) | That a merge is the release | current | 2026-12-26 |
| 15 | [operations/README.md](operations/README.md) | Publishing, checking a publish, taking one back, what to do when the build fails | current | 2026-12-26 |
| 16 | [adr/README.md](adr/README.md) | Why there are no decision records, and where the rules are instead | current | 2026-12-10 |

The root `README.md` has the commands and the table of which file to edit for what.

**Layout.** `product/` says why the site exists and what it offers, `roadmap.md` what comes next, `design/` the visual design,
`architecture/` how it is built, `diagrams/` holds the Mermaid diagrams, `adr/` why it holds no decision records, `reference/` what
exists and can be checked against the code, `guides/` how to do things, `operations/` how the site is published and taken back. A change updates the documents it makes wrong in the same commit.
