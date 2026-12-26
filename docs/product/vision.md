# Vision

## The problem or opportunity

404 Solutions is a consultancy that builds production AI and software. Someone who hears of it needs one place
that says what the company does, what it has delivered and how to start, and the work it can point to is under
confidentiality agreements: the projects may be described, the companies they were built with or for may not be
named. The founder's personal portfolio describes the same projects in the first person and names employers,
so it cannot stand in for the company.

How we know: the owner's decision of 2026-11-16 that this is "a company page, not a portfolio", and the
agreements that cover the work. No visitor numbers exist to go by.

## How we solve it

A small static site: a home page that is a hub of five cells, and one page per topic (services with the
delivered work, how we engage, about, contact). Every project is told in five short lines, synced from the
portfolio so it is written once, with the company's voice and with every identifying field replaced. Scout,
the bee, answers common questions from a fixed list in the browser; nothing a visitor types leaves the page.

## Why this way

- **Static, no backend.** Nothing to run, pay for or secure; a contact form would need a server and would
  collect personal data, so contact is an e-mail link and LinkedIn.
- **Projects copied from the portfolio, not written here.** Two hand-written descriptions of one project drift
  apart. The copy is declared, names its source commit, and is checked (`scripts/copies.json`).
- **A fixed list for Scout, not a language model.** It needs no server, key or per-message cost and sends
  nothing anywhere. A model would first need a written decision on what visitor text goes to which provider
  ([roadmap](../roadmap.md) item 8).
- **Names kept out by a test, not by care.** `tests/no-confidential-names.test.ts` holds only hashes of the
  names and fails the build when one appears anywhere in the repository.

## For whom

Visitors: someone considering the company for a project, who wants to see what was built and how an engagement
runs. The founder decides what the site says.

## What it is not

- Not the founder's portfolio: it links to none of his personal pages except LinkedIn, and roles he holds at
  other companies do not appear.
- Not a case-study library: no long write-ups and no page per project.
- Not a product with accounts, forms, analytics or a backend.

## How we know it works

Not measured yet. The site has no analytics, so the only signal is contact that arrives by e-mail or LinkedIn;
nobody counts it today. **Open:** whether to measure anything, and with what, once the company domain exists.
