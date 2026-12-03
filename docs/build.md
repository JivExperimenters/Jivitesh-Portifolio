# Portfolio layouts — Build A/B

Compare two ways to present my work. **Build A** leads with case studies; **Build B** offers a project gallery. Both link to my projects, résumé, professional profiles, and repositories.

<div class="layout-switcher">
  <a class="layout-option layout-option--a" href="./build-a">
    <span class="layout-option__eyebrow">Build A · case-study layout</span>
    <strong>Case-study first</strong>
    <span>Start with the individual T-shirt case study, then the shared ClubThread Quotes project.</span>
    <b>Open Build A →</b>
  </a>
  <a class="layout-option layout-option--b" href="./build-b">
    <span class="layout-option__eyebrow">Build B · gallery layout</span>
    <strong>Work gallery</strong>
    <span>Scan the T-shirt and group projects alongside selected design, web, and game work.</span>
    <b>Open Build B →</b>
  </a>
</div>

## Shared destinations

- **GitHub:** [JivExperimenters](https://github.com/JivExperimenters)
- **LinkedIn:** [Jivitesh Duddu](https://www.linkedin.com/in/jivitesh-duddu-4001b0320/)
- **Résumé:** [Read the browser version](./resume)
- **Individual T-shirt project:** [Repository](https://github.com/JivExperimenters/T-Shirt) · [Live Version A](https://jivexperimenters.github.io/T-Shirt/version-a.html) · [Live Version B](https://jivexperimenters.github.io/T-Shirt/version-b.html)
- **Portfolio project:** [Repository](https://github.com/JivExperimenters/Jivitesh-Portifolio) · [Live site](https://jivexperimenters.github.io/Jivitesh-Portifolio/)
- **Shared group project — ClubThread Quotes:** [Repository](https://github.com/JivExperimenters/group-business) · [Published research site](https://jivexperimenters.github.io/group-business/)

## Repository setup

The portfolio is a VitePress site. From the repository root, run:

```sh
npm ci
npm run docs:dev
```

To build the static site for GitHub Pages:

```sh
npm run docs:build
```

The source pages are `docs/build-a.md`, `docs/build-b.md`, and `docs/build.md`. GitHub Actions deploys the built `docs/.vitepress/dist` site.

## Portfolio layout check status

**Classmate walkthrough and layout choice: not completed.** I have not recorded peer results or chosen a preferred portfolio layout. Add those details after the same uncoached check is run on both pages.

The T-shirt repository has its own separately documented live-build checks and provisional launch choice in its [Build A/B record](https://github.com/JivExperimenters/T-Shirt/blob/main/build.md).
