# Flow: keeping the copies in step with the portfolio

How a change in the portfolio reaches this site, and what stops a copy from changing unnoticed.

```mermaid
flowchart LR
    usr_owner(["Owner"])
    ext_portfolio["Portfolio clone<br/>git"]
    job_compare["copies.mjs &lt;checkout&gt;<br/>lists copies behind their source"]
    job_sync["sync-projects.mjs<br/>rewrites the project files"]
    st_copies["Declared copies<br/>hive, layout, tokens, schema, projects"]
    job_record["copies.mjs --record &lt;checkout&gt;<br/>writes the hashes"]
    st_manifest["copies.json<br/>commit and two hashes per copy"]
    job_tests["tests/copies.test.ts<br/>offline, in CI"]

    usr_owner -->|"runs"| job_compare
    job_compare -->|"reads, git show"| ext_portfolio
    usr_owner -->|"runs for projects"| job_sync
    usr_owner -->|"edits by hand for components"| st_copies
    job_sync -->|"writes"| st_copies
    usr_owner -->|"runs"| job_record
    job_record -->|"writes"| st_manifest
    job_tests -->|"hashes"| st_copies
    job_tests -->|"reads"| st_manifest

    classDef shipped fill:#e6f4ea,stroke:#2e7d32,color:#1b1b1b
    class job_compare,job_sync,st_copies,job_record,st_manifest,job_tests shipped
```

The steps are in the [development guide](../guides/development.md#declared-copies-from-the-portfolio).
