# Build A/B — Portfolio Live Versions, Checks & Version Choice (IS117-007)

**Student:** Jivitesh Duddu (`@JivExperimenters`)  
**Target Readers:** NYC/NJ Summer 2027 **Product Design** & **AI / Software Engineering** internship reviewers (plus 2027 AI Product Designer Graduate tracks)  
**Private Career Reflection:** Kept private in Canvas (not published in this public repository).

## 1. Live Build A/B Links, Repository & Professional Profiles

| Resource | Direct Link | Status |
| --- | --- | --- |
| **Live Layout A (Case-Study-First)** | [https://jivexperimenters.github.io/Jivitesh-Portifolio/layout-a.html](https://jivexperimenters.github.io/Jivitesh-Portifolio/layout-a.html) | **Finished & Deployed** |
| **Live Layout B (Flat Project Gallery)** | [https://jivexperimenters.github.io/Jivitesh-Portifolio/layout-b.html](https://jivexperimenters.github.io/Jivitesh-Portifolio/layout-b.html) | **Finished & Deployed** |
| **Portfolio Repository & Setup** | [https://github.com/JivExperimenters/Jivitesh-Portifolio](https://github.com/JivExperimenters/Jivitesh-Portifolio) | **Live (VitePress + GitHub Actions)** |
| **Readable Résumé Draft** | [https://jivexperimenters.github.io/Jivitesh-Portifolio/resume.html](https://jivexperimenters.github.io/Jivitesh-Portifolio/resume.html) (`docs/resume.md`) | **Draft Live** |
| **Real GitHub Profile** | [https://github.com/JivExperimenters](https://github.com/JivExperimenters) | **Live** |
| **Real LinkedIn Profile** | [https://www.linkedin.com/in/jivitesh-duddu-4001b0320/](https://www.linkedin.com/in/jivitesh-duddu-4001b0320/) | **Live** |
| **IS117 T-Shirt Store Repo & Site** | [Repo](https://github.com/JivExperimenters/T-Shirt) · [Live Site](https://jivexperimenters.github.io/T-Shirt/) | **Research & Demo Finished** |
| **IS117 Group Business Repo & Site (*ClubThread Quotes*)** | [Repo](https://github.com/JivExperimenters/group-business) · [Current Site](https://jivexperimenters.github.io/group-business/) | **In Progress** *(Research & docs finished; calculator planned)* |

## 2. Repository & GitHub Pages Setup

Both standalone HTML layouts live inside `docs/public/` (`docs/public/layout-a.html` and `docs/public/layout-b.html`) alongside our in-repo screenshots (`docs/public/screenshots/*.png`). When pushed to `main`, VitePress copies `docs/public/*` directly into the GitHub Pages build root so both layouts load cleanly with zero login walls at `/layout-a.html` and `/layout-b.html`, while sharing the same `/resume.html`, `/plan.html`, and `/build.html` documentation pages.

## 3. What I Built Myself vs. How AI Helped (and How I Checked It)

* **Built & Decided Myself:**
  * Designed the *Idea Thinker* and *Offline TV* Figma wireframes, coded my Ren'Py visual novels and BizFirst AI internship work, and authored the competitive pricing audits for the T-Shirt Store (`E01–E12`) and *ClubThread Quotes* (Custom Ink & Printful).
  * Chose a dual-track target audience (**NYC/NJ Product Design + AI/Software Engineering internships**), managed GitHub repositories and Pages deployments, verified every external URL in incognito mode, and fixed peer issues (`#4`, `#5`, `#6`).
* **How AI Helped (and How I Checked It):**
  * Used an AI assistant to review my Plan one decision at a time, generate semantic HTML/CSS scaffolding for both standalone layouts (`layout-a.html` and `layout-b.html`), and check keyboard focus and `375px` mobile layout rules.
  * Checked and edited AI outputs before publishing: replaced placeholder LinkedIn links with my real profile (`https://www.linkedin.com/in/jivitesh-duddu-4001b0320/`), confirmed the Group Business project is clearly labeled **In Progress** (separating finished research from planned calculator features), and kept unrun classmate checks explicitly marked **Pending** instead of inventing test results.

## 4. Finished vs. Planned Work Across Projects

| Project | Finished Now | Still Planned / In Progress | My Personal Contribution |
| --- | --- | --- | --- |
| **Portfolio (This Repo)** | Career research, Portfolio Plan, Readable Résumé draft, standalone Layout A & Layout B on GitHub Pages, in-repo screenshots. | Uncoached classmate A/B walkthrough and final post-test polish. | Sole designer, developer, and GitHub Pages maintainer. |
| **T-Shirt Store (`JivExperimenters/T-Shirt`)** | 3-retailer audit (`E01–E12`), VitePress site, `localStorage` save-and-reload demo checkout, local SQLite prototype. | Final A/B storefront refinements based on peer feedback. | Sole researcher and developer. |
| **Group Business: *ClubThread Quotes* (`JivExperimenters/group-business`)** | Shared repo setup, VitePress docs site, Custom Ink/Bonfire/Printful pricing audit, 4-field quote specification. | Interactive 4-field quote calculator, itemized `DEMO ESTIMATE` receipt view, and shop request queue. | Co-developer with `@mnguyenht`: repo/VitePress setup, Custom Ink & Printful audits, quote-persistence architecture. |

## 5. Same Checks Run in Both Layouts (Uncoached Classmate Test)

Ask a classmate (e.g., `@mnguyenht`) to run these exact checks on **Layout A** and **Layout B** without coaching and record the observed result below before final submission:

| Check (No Coaching) | Layout A Result (`layout-a.html`) | Layout B Result (`layout-b.html`) |
| --- | --- | --- |
| **1. Find T-Shirt & Group projects + my personal part** | *Pending classmate run (record time/notes)* | *Pending classmate run (record time/notes)* |
| **2. Find & open Readable Résumé draft** | *Pending classmate run* | *Pending classmate run* |
| **3. Open real GitHub, LinkedIn & code repos** | *Pending classmate run* | *Pending classmate run* |
| **4. No-login check (incognito window)** | *Pending classmate run* | *Pending classmate run* |
| **5. Keyboard-only check (`Tab`, `Shift+Tab`, `Enter`)** | *Pending classmate run* | *Pending classmate run* |
| **6. Phone check (`375px` width, zero horizontal clip)** | *Pending classmate run* | *Pending classmate run* |

## 6. Which Version I Would Use & Why

* **Working Choice: Layout A (Case-Study-First Portfolio + Professional Materials Hub)**
* **Why:** Both Product Design reviewers and AI/Software Engineering recruiters scan for **how you think and what you actually built** within 15–30 seconds. Layout A puts my flagship *Idea Thinker* 3-state AI wireframe directly beside the decision it proves, immediately followed by the T-Shirt Store and *ClubThread Quotes* case studies with explicit **Finished vs. In Progress** tags and a single **Résumé + All 3 Repos** table. Layout B's flat gallery is useful for filtering all 8 items at once, but it gives equal visual weight to small web experiments and major course case studies, making it slower to spot my engineering and product-design depth. *(I will confirm or revise this choice after recording my classmate's uncoached test results above.)*

## 7. Peer Feedback & Issue Tracking

* Prior peer issues from `@mnguyenht` ([Issue #4](https://github.com/JivExperimenters/Jivitesh-Portifolio/issues/4), [Issue #5](https://github.com/JivExperimenters/Jivitesh-Portifolio/issues/5), [Issue #6](https://github.com/JivExperimenters/Jivitesh-Portifolio/issues/6)) shaped both layouts (in-repo screenshots, no-login links, NYC/NJ internship framing, and clean live links).
* **Build A/B Reviewer Request:** Ready for classmate uncoached check on `layout-a.html` and `layout-b.html`.
