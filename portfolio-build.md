# Portfolio Build

The portfolio is published as plain HTML and CSS. It has no JavaScript, framework, or build step.

## Pages

- **Home:** `site/index.html`
- **Build A · Proof First:** `site/build-a.html`
- **Build B · Work Index:** `site/build-b.html`
- **Project case studies:** `site/idea-thinker.html`, `site/comfycloth.html`, `site/clubthread.html`
- **Résumé and career direction:** `site/resume.html`, `site/research.html`

Both layouts link to the same projects and evidence. Build A gives context and case-study details; Build B prioritizes scanning the work gallery.

## Publishing

GitHub Actions uploads `site/` directly to GitHub Pages. To preview locally, run `python -m http.server 8000 --directory site`.

## Checks

- Confirmed all eight HTML pages reference existing local pages, styles, and assets.
- Served the site locally; the home page, both portfolio versions, three case studies, résumé, research page, stylesheet, and project previews all returned HTTP 200.
- No JavaScript or TSX source is required.
- No classmate walkthrough has been run, and no preferred layout is claimed.
