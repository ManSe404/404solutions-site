---
data:
  - id: SOL-PD-1
    name: The founder's public profile
    category: name, portrait, e-mail address, LinkedIn profile, short biography
    purpose: saying who is behind the company and how to reach it
    subjects: the founder
    recipients: anyone who opens the site
    retention_target: while the site is published; git history keeps earlier versions
    protection: published on purpose by the person it describes; changed only through a pull request
    source: src/data/company.ts, public/images/stefan-seman.jpg
  - id: SOL-PD-2
    name: Visitor connection data
    category: IP address and browser headers
    purpose: none of the site's own; a side effect of serving pages and fonts
    subjects: visitors
    recipients: GitHub (Pages hosting) and Google (the font stylesheet and files)
    retention_target: not kept by the site; set by GitHub and Google
    protection: the site sets no cookies, has no form backend and no analytics; what a visitor types to Scout stays in the page
    source: src/layouts/Base.astro (the Google Fonts link); GitHub Pages
---

# Personal data

The site keeps no data about visitors: no cookies, no analytics, no storage in the browser and no form that
sends anything. The question a visitor types to Scout is matched in the page by `src/lib/faq.ts` and is never
sent or stored.

| Data | Whose | Where it lives | Who receives it |
|---|---|---|---|
| Name, portrait, e-mail, LinkedIn, short biography | the founder | `src/data/company.ts`, `public/images/stefan-seman.jpg` | every visitor |
| IP address and browser headers | visitors | nowhere in the site; GitHub Pages serves the pages and Google Fonts the fonts, each under its own policy | GitHub, Google |

No partner, client or private person is named in the repository; `tests/no-confidential-names.test.ts` holds
that for partner and client names. The projects carry no company or client field
(`src/content.config.ts`).

**Open:** loading the fonts from Google sends each visitor's IP address to Google. Hosting the two font
families with the site would remove that; it is not planned yet.
