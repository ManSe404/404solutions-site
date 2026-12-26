# Operations

The site is static files on GitHub Pages. Nothing of it runs after the deploy, so operating it means
publishing, checking what was published and taking a bad publish back.

## Publish

A merge into `main` starts `.github/workflows/site.yml`: the `build` job checks, tests, builds and checks the
links, the `deploy` job publishes `dist/` to Pages. To publish without a change, run the workflow by hand
(`gh workflow run site.yml`).

## Check a publish

- The workflow run is green and its `deploy` step prints the page address.
- `/`, `/services/`, `/how-we-work/`, `/about/` and `/contact/` open; a project cell opens its box; Scout
  answers a suggestion.

## Take a bad publish back

Revert the pull request that caused it and merge the revert; the deploy that follows publishes the previous
state. `main` accepts no direct push, so the revert is a pull request like any change.

**If a partner's or client's name was published:** revert at once, then add the hash of the name to
`tests/no-confidential-names.test.ts` so it cannot return. The name stays in git history; removing it from
there is the owner's decision.

## When the build fails

| Step | Usual cause | What to do |
|---|---|---|
| `Type-check` | a type error, or a field missing from `src/data/` | the message names the file |
| `Test` | Scout no longer finds an entry; a copy from the portfolio changed without its record; a confidential name or a personal link | [testing guide](../guides/testing.md) |
| `Build` | a project file that breaks the schema, an unknown id in `featuredProjects` | fix the data, or sync the projects again |
| `Check internal links` | a link or anchor that points nowhere | the script prints the page and the link |
| `Check the docs overview` | `docs/` changed after `docs/index.html` was built | `make docs`, commit the page |

## Monitoring

None. The site has no analytics and GitHub Pages gives the owner no log; a broken publish is noticed by
looking at the site.

## Postmortems

None so far. One would live in `postmortems/YYYY-MM-DD-<title>.md`.
