# Jivitesh Duddu — Portfolio

A static portfolio deployed to GitHub Pages. Build A uses React and TypeScript; Build B and the supporting pages remain HTML and CSS.

## Two portfolio versions

- [Build A · Proof First](https://jivexperimenters.github.io/Jivitesh-Portifolio/build-a.html) leads with a case study and explains the work behind it.
- [Build B · Work Index](https://jivexperimenters.github.io/Jivitesh-Portifolio/build-b.html) presents the projects as a visual gallery.

The [home page](https://jivexperimenters.github.io/Jivitesh-Portifolio/) introduces the work and links to both versions. Each version links to the case studies, résumé, career research, and project evidence.

The [Build A/B results](https://jivexperimenters.github.io/Jivitesh-Portifolio/build.html) record contains the same project, contribution, résumé, profile, and code checks for both layouts. The source of record is [`portfolio-build.md`](portfolio-build.md); the former [`docs/build.md`](docs/build.md) and [`build.md`](build.md) paths point readers there.

## Edit and preview

Edit Build A in `src/build-a/main.tsx`; its page shell is `site/build-a.html`. Build B and the supporting pages are in `site/`. Shared colors, layout, and responsive styles are in `site/styles.css`, and images are in `site/projects/`.

Install the dependencies and start the Vite development server:

```bash
npm ci
npm run dev
```

Open the local URL printed by Vite. To type-check and create the static deployment output:

```bash
npm run typecheck
npm run build
```

The build copies the other static pages and bundles Build A into `site-build/`. GitHub Actions deploys that output when the site, Build A source, or build configuration changes on `main`.

## Files

- `site/index.html` — home page
- `site/build-a.html`, `src/build-a/main.tsx` — React/TypeScript case-study-first portfolio
- `site/build-b.html` — project gallery
- `site/build.html` — published Build A/B results and version choice
- `site/idea-thinker.html`, `site/comfycloth.html`, `site/clubthread.html` — project case studies
- `site/resume.html`, `site/research.html` — résumé and career direction
- `site/styles.css` — shared responsive styles
- `portfolio-plan.md`, `portfolio-build.md` — portfolio intent and build record
