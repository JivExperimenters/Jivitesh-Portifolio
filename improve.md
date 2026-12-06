# Improve — Portfolio Revision & Peer Retry Log (IS117-007)

**Student:** Jivitesh Duddu (`@JivExperimenters`)  
**Chosen Layout:** **Build A · Proof First** ([`build-a.html`](https://jivexperimenters.github.io/Jivitesh-Portifolio/build-a.html))  
**Alternative Layout Kept Live:** **Build B · Work Index** ([`build-b.html`](https://jivexperimenters.github.io/Jivitesh-Portifolio/build-b.html))  
**Repository:** [github.com/JivExperimenters/Jivitesh-Portifolio](https://github.com/JivExperimenters/Jivitesh-Portifolio) · **Build A/B Record:** [`portfolio-build.md`](./portfolio-build.md)  
**Private Career Reflection:** Kept private in Canvas (not published in this repository).

---

## 1. Peer Walkthrough & Issue Found

* **Classmate Reviewer:** Minh Nguyen (`@mnguyenht`) — [Issue #22 (`Review 2 (BUILD A)`)](https://github.com/JivExperimenters/Jivitesh-Portifolio/issues/22)
* **What Worked on First Run:** Build A looked like a real portfolio site rather than default VitePress, text length was concise, Résumé/LinkedIn/GitHub/repo links opened cleanly, strongest work came first, and the reviewer got an initial sense of the target role.
* **What Made Work Harder to Find / Less Clear:**
  1. **Repository link prominence:** Repo links were smaller than the contribution/case-study buttons, making the underlying code less prominent.
  2. **Case-study text size:** Body copy in the case-study cards felt slightly too small to scan comfortably.
  3. **Impact & "why" framing:** Case studies needed clearer impact/outcomes (XYZ / STAR method) and a sharper statement of the exact target role.
  4. **Résumé project links:** Selected projects in `site/resume.html` were plain text rather than clickable links.

---

## 2. Meaningful Fixes Made (Linked to Issue #22)

| Feedback Point | Change Made | Files Updated |
| --- | --- | --- |
| **1. Repo link prominence** | Styled `Repo ↗` links as full buttons matching the case-study buttons on *ComfyCloth 404* and *ClubThread Quotes* (and *Portfolio Repo* in nav/footer). | `site/build-a.html` |
| **2. Case-study text size** | Increased case-study card copy size and line height for clearer legibility on desktop and mobile. | `site/styles.css` |
| **3. Impact (XYZ) & target role** | Added 1-sentence XYZ impact framing to each case study, clarified **Product Design & AI/Software Engineering internships** in the hero, and kept *ClubThread Quotes* explicitly labeled **In Progress**. | `site/build-a.html` |
| **4. Résumé project links** | Linked *ComfyCloth 404*, *ClubThread Quotes (In Progress)*, and *Idea Thinker* directly from `site/resume.html`. | `site/resume.html` |

---

## 3. Link, Layout, Date Accuracy & Classmate Retry Check

* **Links & Dates Verified:** Verified all internal links (`build-a.html`, `build-b.html`, `resume.html`, `idea-thinker.html`, `comfycloth.html`, `clubthread.html`, `research.html`), external profiles (`github.com/JivExperimenters`, `linkedin.com/in/jivitesh-duddu-4001b0320/`), all 3 code repositories (`T-Shirt`, `group-business`, `Jivitesh-Portifolio`), and résumé dates (BizFirst AI `May–Aug 2025`, NJIT `2025–2029`, Parsippany HS `2021–2025`).
* **Group Project Status:** *ClubThread Quotes* remains clearly labeled **In Progress** (`site/build-a.html`, `site/build-b.html`, `site/resume.html`).
* **Classmate Retry (`@mnguyenht` on Issue #22):** Retry requested on [Issue #22](https://github.com/JivExperimenters/Jivitesh-Portifolio/issues/22) — *(paste Minh's retry confirmation here once he replies, or note that you are awaiting his retry and notified Professor Williams).*
