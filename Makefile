# One command per verb. CI (.github/workflows/site.yml) runs the same npm scripts.
.DEFAULT_GOAL := help

.PHONY: help install lint typecheck test build check-links check-copies check dev

help: ## Show this help.
	@awk 'BEGIN {FS = ":.*##"} /^[a-zA-Z_-]+:.*?##/ { printf "  \033[36m%-13s\033[0m %s\n", $$1, $$2 }' $(MAKEFILE_LIST)

install: ## Install the locked dependencies.
	npm ci

lint: ## astro check: diagnostics for every Astro and TypeScript file, the typed data included.
	npm run check

typecheck: lint ## The same command: astro check is the linter and the type checker of this site.

test: ## Offline tests: Scout, the reducers, the declared copies, no personal links, no partner or client names.
	npm test

build: ## Build the site into dist/.
	npm run build

check-links: ## Every internal link and anchor in dist/ resolves (after build).
	npm run check:links

check-copies: ## The declared copies from the portfolio are as recorded; PORTFOLIO=<checkout> also compares with its origin/main.
	node scripts/copies.mjs $(PORTFOLIO)

check: lint test build check-links docs-check ## Everything CI runs on a pull request.

dev: ## Start the dev server.
	npm run dev

# --- The project notebook (docs_page.py from claude-role-skills) ---
# docs/index.html is drawn from the Markdown and the YAML headers under docs/ by one generator at a pinned
# commit, fetched into the cache, never copied into this repository and never edited. A newer generator is
# this one line. Both targets need the network once per revision and Python 3.11 or newer.
DOCS_PAGE_REV ?= aee1dd8f999f14fbd4f8e1a9a325a294bccb8b72
DOCS_PAGE_URL := https://codeload.github.com/ManSe404/claude-role-skills/tar.gz/$(DOCS_PAGE_REV)
DOCS_PAGE := $(or $(XDG_CACHE_HOME),$(HOME)/.cache)/claude-role-skills/docs-page/$(DOCS_PAGE_REV)

.PHONY: docs docs-check
$(DOCS_PAGE)/shared/docs_page.py:
	@rm -rf $(DOCS_PAGE).part && mkdir -p $(DOCS_PAGE).part
	curl -fsSL --max-time 60 $(DOCS_PAGE_URL) | tar -xz -C $(DOCS_PAGE).part --strip-components=1 \
		--wildcards '*/shared' '*/plugins/software-engineering/.claude-plugin/plugin.json'
	@rm -rf $(DOCS_PAGE) && mv $(DOCS_PAGE).part $(DOCS_PAGE)

docs: $(DOCS_PAGE)/shared/docs_page.py ## Rebuild docs/index.html, the project notebook.
	python3 $(DOCS_PAGE)/shared/docs_page.py .

docs-check: $(DOCS_PAGE)/shared/docs_page.py ## Fail on a notebook error, or when docs/ changed after docs/index.html was built.
	python3 $(DOCS_PAGE)/shared/docs_page.py check .
	python3 $(DOCS_PAGE)/shared/docs_page.py . --check
