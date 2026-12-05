# Jivitesh Duddu — Portfolio

A static portfolio made from editable HTML and CSS. No React, TSX, JavaScript, framework, or build step is required.

## Two portfolio versions

- [Build A · Proof First](https://jivexperimenters.github.io/Jivitesh-Portifolio/build-a.html) leads with a case study and explains the work behind it.
- [Build B · Work Index](https://jivexperimenters.github.io/Jivitesh-Portifolio/build-b.html) presents the projects as a visual gallery.

The [home page](https://jivexperimenters.github.io/Jivitesh-Portifolio/) introduces the work and links to both versions. Each version links to the case studies, résumé, career research, and project evidence.

The [Build A/B results](https://jivexperimenters.github.io/Jivitesh-Portifolio/build.html) record contains the same project, contribution, résumé, profile, and code checks for both layouts. The source of record is [`portfolio-build.md`](portfolio-build.md); the former [`docs/build.md`](docs/build.md) and [`build.md`](build.md) paths point readers there.

## Edit and preview

Edit the HTML files in `site/`; shared colors, layout, and responsive styles are in `site/styles.css`. Images are in `site/projects/`.

To preview locally with Python:

```sh
python -m http.server 8000 --directory site
```

Then open `http://localhost:8000`. Or open `site/index.html` directly in a browser.

GitHub Actions publishes the contents of `site/` to GitHub Pages when it changes on `main`.

## Files

- `site/index.html` — home page
- `site/build-a.html` — case-study-first portfolio
- `site/build-b.html` — project gallery
- `site/build.html` — published Build A/B results and version choice
- `site/idea-thinker.html`, `site/comfycloth.html`, `site/clubthread.html` — project case studies
- `site/resume.html`, `site/research.html` — résumé and career direction
- `site/styles.css` — shared responsive styles
- `portfolio-plan.md`, `portfolio-build.md` — portfolio intent and build record
