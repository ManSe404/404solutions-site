# Roadmap

The site is live at <https://manse404.github.io/404solutions-site/>. What is open, in priority order.

| # | Item | Status | Touches | Still open |
|---|---|---|---|---|
| 2 | Page by page | next, Stefan leads | `src/pages/*`, the components each page uses, `src/data/` | Stefan improves each page in turn (his words, 2026-11-16: "then we will work page by page"). Services is done: one page with the work, the portfolio's project honeycomb and the 404 cell. After the portfolio's PR #14 merges, compare the three copied hive files with the merged commit. Next pages: How we engage, Stack, About, Contact. `inProgress` in `src/lib/dashboard.ts` is tested but unused; remove it once the pass settles. |
| 3 | Keep the projects in step with the portfolio | ongoing | `src/content/projects/`, `scripts/sync-projects.mjs`, `scripts/project-edits.json`, `src/data/work.ts` (`featuredProjects`) | The twelve projects match ManSe404/webpage at 0dea22c. After each portfolio change to one of them: run `PROJECT_ORGS='<org>,<org>' node scripts/sync-projects.mjs <portfolio-checkout>` (the org list is in the owner's private notes), read its report (a replaced field that changed in the source, a phrase no longer found, a first-person line) and fix `scripts/project-edits.json`; every id in `featuredProjects` must still exist, and `npm test` fails if a partner or client name came in. |
| 4 | Company domain and address | open | `astro.config.mjs`, `public/CNAME`, `src/data/company.ts`, repository Pages settings | Stefan buys the domain later. When he does: set `site` to the domain and drop `base` in `astro.config.mjs`; add `public/CNAME` with the domain; set the custom domain (and HTTPS) in the repository's Pages settings and the DNS records at the registrar; replace the Gmail in `company.email` with the address on the domain. Scout's answers, the Contact box and the footer follow `company.email` by themselves. |
| 5 | Engagement model | open | `src/data/company.ts` (`engagementModel`), `src/data/faq.ts` (pricing answer) | How an engagement is sold (fixed scope, monthly capacity, ...). The line under "How we engage" stays hidden until it is set; Scout's cost answer can then name it. |
| 6 | Portrait at full resolution | open | `public/images/stefan-seman.jpg` | The current file is the 600 × 900 copy from the design canvas; a larger original would stay sharp on high-density screens. |
| 7 | More Scout answers | open | `src/data/faq.ts`, `tests/faq.test.ts` | Questions visitors actually ask, once there are some to go by. Each new entry comes with its paraphrase test. |
| 8 | Scout with a model | parked | — | Only if a fixed list stops being enough. It would need a written decision first: what visitor text goes to which provider, what it costs per month, and how prompt injection is kept away from anything the bot can do. |
| 9 | Bring the copies up to the portfolio | open | the files in `scripts/copies.json` | On 2026-12-26 `node scripts/copies.mjs <portfolio-checkout>` reports 17 of the 19 copies behind the portfolio's `main`: the three hive components, `src/lib/dashboard.ts`, the project schema and all twelve projects (the colour tokens and `src/lib/honeycomb.ts` are current). Porting them changes what the site shows, so the owner reads each diff and decides ([development guide](guides/development.md#declared-copies-from-the-portfolio)). |
| 10 | The rest of the documentation layout | open | `docs/` | `product/users-and-problems.md`, `product/glossary.md`, `architecture/components/`, `runtime.md`, `data.md`, `deployment.md`, `crosscutting.md`, `risks.md`, `reference/configuration.md`; the notebook facts (outcome, problems, components, flows) as YAML headers, which today exist only in `docs/README.md` and `architecture/personal-data.md`. |

Done:

- The declared copies from the portfolio are recorded in `scripts/copies.json` and checked offline by
  `tests/copies.test.ts` (2026-12-26); a root `Makefile` with one target per verb; vision, diagrams, guides,
  operations and personal data added; `docs/index.html` generated from `docs/` and checked in CI.

- Published on GitHub Pages from GitHub Actions, under the ManSe404 account, apart from the founder's portfolio;
  ruleset on `main` (pull request, required `build`, no force push or deletion); link check in CI; Dependabot.
- Hub home and a page per topic; Services and the work as one page, the portfolio's project honeycomb with popups
  and the dashed 404 cell.
- No company or client named anywhere (Stefan, 2026-11-16), checked by `tests/no-confidential-names.test.ts`.
- Contact address: the founder's Gmail until the domain exists (item 4). Share image: `public/images/og.png`.
- Astro 7 (2026-11-22), with TypeScript 6.
- No decision records (2026-12-10): the rules are in `AGENTS.md` and the tests ([adr/README.md](adr/README.md)).
