# Portfolio Build A/B Record

This is the canonical source record for the two published portfolio layouts. Build A uses React and TypeScript; Build B and supporting pages remain static HTML/CSS. The live results page is [`site/build.html`](site/build.html); the retired VitePress-era [`build.md`](build.md) is kept as a pointer here so older repository links remain useful.

## Current build and links

- [Portfolio home](https://jivexperimenters.github.io/Jivitesh-Portifolio/)
- [Build A · Proof First](https://jivexperimenters.github.io/Jivitesh-Portifolio/build-a.html) — case-study-first
- [Build B · Work Index](https://jivexperimenters.github.io/Jivitesh-Portifolio/build-b.html) — project gallery
- [Published Build A/B results](https://jivexperimenters.github.io/Jivitesh-Portifolio/build.html)
- [Portfolio source repository](https://github.com/JivExperimenters/Jivitesh-Portifolio)

The GitHub Actions workflow installs dependencies, type-checks Build A, builds the React page, and publishes the assembled `site-build/` directory to GitHub Pages. Preview and validate locally with `npm ci`, `npm run dev`, `npm run typecheck`, and `npm run build`.

## Same task outcomes in both layouts

These are direct page-content and link-destination checks, not uncoached classmate usability results.

| Task | Build A · Proof First | Build B · Work Index | Observed outcome |
| --- | --- | --- | --- |
| Find the projects | ComfyCloth and ClubThread have dedicated case-study entries. | Both projects appear as cards in the work gallery. | The project pages [`comfycloth.html`](site/comfycloth.html) and [`clubthread.html`](site/clubthread.html) are published and returned HTTP 200. |
| Find my contribution | The ClubThread entry describes my repository/Pages setup, research, architecture, and quality-check work. | The ClubThread card links to the same contribution case study. | The case study labels my contribution separately from work that remains planned. |
| Open the résumé | Résumé is linked in the main navigation. | Résumé is linked in the main navigation and the gallery end section. | [`resume.html`](site/resume.html) is published and returned HTTP 200. |
| Open professional profiles | GitHub and LinkedIn are linked in the main navigation and footer. | GitHub and LinkedIn are linked in the main navigation and footer. | GitHub returned HTTP 200. LinkedIn is linked in both layouts; the scripted request returned HTTP 999, so its availability could not be independently confirmed by this check. |
| Open project/source code | The ComfyCloth and ClubThread case studies link to their repositories; the navigation now links directly to this portfolio repository. | The project cards link to their repositories; the navigation now links directly to this portfolio repository. | T-Shirt, Group Business, and portfolio GitHub repository URLs returned HTTP 200. |

Both deployed layouts and the résumé, ComfyCloth, and ClubThread pages returned HTTP 200 during the published-site check. Existing project and profile links are visible in both layouts; the GitHub destinations above were also checked directly.

## Selected version

**Build A · Proof First** is my current choice. Its case-study-first presentation puts project context and my specific contribution next to the work, while Build B remains useful for quickly scanning the complete gallery. This is my content/design choice, not a claim that a classmate preferred it.

## Scope of the checks

I inspected the same five tasks in both layouts and checked the published page and repository destinations listed above. No classmate walkthrough is claimed. The portfolio itself is static HTML/CSS; there is no JavaScript framework or build step.
