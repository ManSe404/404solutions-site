# Container

The parts of the repository and where each one runs.

```mermaid
flowchart TB
    subgraph repo["Repository"]
        st_data["Content<br/>src/data/*.ts, src/content/projects/*.md"]
        svc_pages["Pages and components<br/>Astro, src/pages, src/components"]
        svc_lib["Reducers and matching<br/>TypeScript, src/lib"]
        job_sync["sync-projects.mjs<br/>Node, run by hand"]
        job_copies["copies.mjs and copies.json<br/>Node, run by hand and by the tests"]
        job_tests["Tests<br/>node --test, tests/"]
    end

    subgraph ci["GitHub Actions"]
        job_build["build job<br/>check, test, build, link check, docs check"]
        job_deploy["deploy job<br/>main only"]
    end

    subgraph browser["Visitor's browser"]
        svc_static["Built pages<br/>HTML, CSS, four small scripts"]
    end

    ext_portfolio["Portfolio clone<br/>git"]
    ext_pages["GitHub Pages"]

    job_sync -->|"reads frontmatter, git show"| ext_portfolio
    job_sync -->|"writes project files"| st_data
    job_copies -->|"compares hashes, git show"| ext_portfolio
    job_tests -->|"verifies copies against copies.json"| job_copies
    svc_pages -->|"reads at build time"| st_data
    svc_pages -->|"calls"| svc_lib
    job_build -->|"runs"| job_tests
    job_build -->|"astro build"| svc_pages
    job_build -->|"dist/ artifact"| job_deploy
    job_deploy -->|"publishes"| ext_pages
    ext_pages -->|"serves, HTTPS"| svc_static

    classDef shipped fill:#e6f4ea,stroke:#2e7d32,color:#1b1b1b
    class st_data,svc_pages,svc_lib,job_sync,job_copies,job_tests,job_build,job_deploy,svc_static shipped
```
