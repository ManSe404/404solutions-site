# Context

Who uses the site and what it touches outside itself.

```mermaid
flowchart LR
    usr_visitor(["Visitor<br/>considering a project"])
    usr_owner(["Owner<br/>edits through pull requests"])

    subgraph site["404 Solutions site"]
        svc_site["Company site<br/>static pages on GitHub Pages"]
    end

    ext_github["GitHub<br/>repository, Actions, Pages"]
    ext_fonts["Google Fonts<br/>stylesheet and font files"]
    ext_contact["Gmail and LinkedIn<br/>contact routes"]
    ext_portfolio["Portfolio repository<br/>local clone, read by hand-run scripts"]

    usr_visitor -->|"reads pages, HTTPS"| svc_site
    usr_visitor -->|"loads fonts, HTTPS"| ext_fonts
    usr_visitor -->|"writes, mailto and link"| ext_contact
    usr_owner -->|"pull request, merge into main"| ext_github
    usr_owner -->|"syncs projects, compares copies, git"| ext_portfolio
    ext_github -->|"builds and publishes, Actions"| svc_site

    classDef shipped fill:#e6f4ea,stroke:#2e7d32,color:#1b1b1b
    class svc_site shipped
```

Nothing on the site sends data anywhere: Scout matches questions in the page, and the contact routes open the
visitor's own mail client or LinkedIn. The portfolio repository is never reached at run time or in CI.
