import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import ideaThinkerImage from "../../site/projects/idea-thinker.png";

type ProjectLevel = {
  id: "level-01" | "level-02" | "level-03";
  number: "01" | "02" | "03";
  category: string;
  title: string;
  detail: string;
};

const projectLevels: readonly ProjectLevel[] = [
  {
    id: "level-01",
    number: "01",
    category: "Concept",
    title: "Idea Thinker",
    detail: "Explore an early AI product idea",
  },
  {
    id: "level-02",
    number: "02",
    category: "Individual build",
    title: "ComfyCloth 404",
    detail: "Build and check a storefront flow",
  },
  {
    id: "level-03",
    number: "03",
    category: "Team research",
    title: "ClubThread Quotes",
    detail: "Explore a shared product direction",
  },
];

function LevelSelect() {
  return (
    <section
      className="level-select"
      id="level-select"
      aria-labelledby="level-select-title"
    >
      <div className="level-select-heading">
        <div>
          <p className="eyebrow">Project select · Three stages of product work</p>
          <h2 id="level-select-title">Choose a level</h2>
        </div>
        <p>Each stop shows a different part of how I explore, build, and work with others.</p>
      </div>
      <nav className="level-select-grid" aria-label="Project levels">
        {projectLevels.map((level) => (
          <a className="level-select-card" href={`#${level.id}`} key={level.id}>
            <div className="level-select-meta">
              <span>LEVEL {level.number}</span>
              <span>{level.category}</span>
            </div>
            <strong>{level.title}</strong>
            <span className="level-select-detail">{level.detail}</span>
            <span className="level-select-action">
              View level <span aria-hidden="true">↗</span>
            </span>
          </a>
        ))}
      </nav>
    </section>
  );
}

function LevelMarker({ number }: { number: ProjectLevel["number"] }) {
  return (
    <div className="level-marker" aria-hidden="true">
      <span>LEVEL</span>
      <strong>{number}</strong>
      <span className="level-track" />
    </div>
  );
}

function App() {
  return (
    <main id="main">
      <section className="hero">
        <p className="eyebrow">
          <span className="status-dot" />
          Build A · Case studies · AI product interaction
        </p>
        <h1>
          AI product interactions, built into{" "}
          <em>useful experiences.</em>
        </h1>
        <p className="hero-copy">
          I’m an Enterprise AI student at NJIT. From early interface concepts to
          deployed prototypes and games, I focus on clear interactions and
          useful next steps.
        </p>
        <p className="hero-target">
          Targeting NYC/NJ Summer 2027 Product Design &amp; AI / Software
          Engineering Internships
        </p>
        <a className="button button-outline hero-inline-link" href="#level-select">
          Choose a level <span aria-hidden="true">↓</span>
        </a>
      </section>

      <LevelSelect />

      <section
        className="section level-section featured-case"
        id="work"
        aria-labelledby="idea-thinker-title"
      >
        <LevelMarker number="01" />
        <div className="level-content" id="level-01">
          <div className="section-heading">
            <div>
              <p className="eyebrow">Concept design</p>
              <h2 id="idea-thinker-title">Idea Thinker</h2>
            </div>
            <span className="project-label">AI product · Figma</span>
          </div>
          <a className="feature-image" href="idea-thinker.html">
            <img
              src={ideaThinkerImage}
              alt="Idea Thinker screens for guided ideation, Movie Twist, and word games"
            />
            <span className="image-stamp">Concept · Not a live AI service</span>
          </a>
          <div className="feature-summary">
            <div>
              <p className="feature-lead">
                A guided way to get from “I have an idea” to “what’s next?”
              </p>
              <p className="muted">
                The Figma concept explores Guided Thinking, Movie Twist, and
                word-game flows. Empty, loading, and recovery states—and peer
                testing—are planned, not complete.
              </p>
              <p className="project-impact">
                <strong>Impact:</strong> I translated a peer-observed dead-end
                reset into a three-state AI recovery specification in the Figma
                flow; effectiveness remains unvalidated, and no live AI service
                is connected.
              </p>
            </div>
            <div className="button-row proof-actions">
              <a className="button button-primary" href="idea-thinker.html">
                Read the case study <span aria-hidden="true">↗</span>
              </a>
              <a
                className="button button-outline"
                href="https://www.figma.com/design/7pKC9IzbJfw51wonL2CNi1/IDEA-THINKER?t=N3qugy3usVNQrT7o-1"
                target="_blank"
                rel="noopener noreferrer"
              >
                Open Figma <span aria-hidden="true">↗</span>
              </a>
              <a
                className="button button-outline"
                href="https://github.com/JivExperimenters/Jivitesh-Portifolio"
                target="_blank"
                rel="noopener noreferrer"
              >
                Portfolio Repo <span aria-hidden="true">↗</span>
              </a>
            </div>
          </div>
        </div>
      </section>

      <section
        className="section level-section"
        id="level-02"
        aria-labelledby="comfycloth-title"
      >
        <LevelMarker number="02" />
        <div className="level-content">
          <div className="section-heading">
            <div>
              <p className="eyebrow">Individual build · Validate the flow</p>
              <h2 id="comfycloth-title">ComfyCloth 404</h2>
            </div>
            <span className="project-label">E-commerce · Two live builds</span>
          </div>
          <article className="proof-card">
            <div className="shirt-art" aria-hidden="true">
              <span>404</span>
              <small>COMFYCLOTH</small>
            </div>
            <div className="proof-copy">
              <p>
                An audit of three apparel retailers across 12 buying stages
                surfaced hidden shipping thresholds and a preselected $0.49
                protection fee. I built two storefront approaches to make
                pricing and demo-order totals easier to inspect, then checked
                prices, totals, invalid entries, and saved history after reload
                in both.
              </p>
              <p className="project-impact">
                <strong>Impact:</strong> I excluded the preselected $0.49
                protection fee from the demo checkout and added localStorage
                order persistence, then verified prices, totals, invalid
                entries, and saved history after reload in both storefronts.
              </p>
              <p className="small-note">
                Classroom demo only; no live retail or payment service.
              </p>
              <div className="button-row proof-actions">
                <a className="button button-outline" href="comfycloth.html">
                  Read the case study <span aria-hidden="true">↗</span>
                </a>
                <a
                  className="button button-outline"
                  href="https://github.com/JivExperimenters/T-Shirt"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  View repository <span aria-hidden="true">↗</span>
                </a>
              </div>
              <div className="inline-links">
                <a
                  href="https://jivexperimenters.github.io/T-Shirt/version-a.html"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Live catalog ↗
                </a>
                <a
                  href="https://jivexperimenters.github.io/T-Shirt/version-b.html"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Live guided flow ↗
                </a>
              </div>
            </div>
          </article>
        </div>
      </section>

      <section
        className="section level-section level-section-last"
        id="level-03"
        aria-labelledby="clubthread-title"
      >
        <LevelMarker number="03" />
        <div className="level-content">
          <div className="section-heading">
            <div>
              <p className="eyebrow">Team research · In progress</p>
              <h2 id="clubthread-title">ClubThread Quotes</h2>
            </div>
            <span className="project-label">
              <span className="status-dot" />
              Research site live
            </span>
          </div>
          <article className="proof-card">
            <div className="group-art" aria-hidden="true">
              <strong>CT</strong>
              <small>CLUBTHREAD QUOTES</small>
            </div>
            <div className="proof-copy">
              <p>
                For a working scenario around club shirt orders, I helped
                publish research on supplier pricing and turnaround. Our audit,
                four-field quote specification, and persona hypotheses are
                available to review; the estimator remains planned.
              </p>
              <p className="project-impact">
                <strong>Impact:</strong> I helped map the team’s comparison of
                three bulk-shirt printers into a four-field quote specification
                and published research site; the estimator is still In Progress.
              </p>
              <p className="planned-note">
                <strong>Still planned:</strong> quote estimator, itemized demo
                estimate, saved request queue, and peer check.
              </p>
              <div className="button-row proof-actions">
                <a className="button button-outline" href="clubthread.html">
                  Read my contribution <span aria-hidden="true">↗</span>
                </a>
                <a
                  className="button button-outline"
                  href="https://github.com/JivExperimenters/group-business"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  View repository <span aria-hidden="true">↗</span>
                </a>
              </div>
              <div className="inline-links">
                <a
                  href="https://jivexperimenters.github.io/group-business/"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Research site ↗
                </a>
              </div>
            </div>
          </article>
        </div>
      </section>

      <section className="section more-work">
        <div className="section-heading">
          <div>
            <p className="eyebrow">More work</p>
            <h2>Interfaces, prototypes, play.</h2>
          </div>
          <a className="text-link" href="build-b.html">
            See the full gallery <span aria-hidden="true">↗</span>
          </a>
        </div>
        <div className="small-project-list">
          <a
            href="https://www.figma.com/design/1dhaIImEsfI7EQQCd9t8kF/OFFLINE-TV?node-id=0-1&p=f&t=QdVnJVRqyrqCE2mm-0"
            target="_blank"
            rel="noopener noreferrer"
          >
            <span>Interface concept</span>
            <strong>Offline TV</strong>
            <span>Open Figma ↗</span>
          </a>
          <a
            href="https://reckoner-son-of-soil.base44.app/"
            target="_blank"
            rel="noopener noreferrer"
          >
            <span>Interactive web app</span>
            <strong>The Reckoner</strong>
            <span>Play ↗</span>
          </a>
          <a
            href="https://jiviteshdjollygamers.itch.io/"
            target="_blank"
            rel="noopener noreferrer"
          >
            <span>Game collection</span>
            <strong>Playable experiments</strong>
            <span>Explore ↗</span>
          </a>
        </div>
      </section>

      <section className="about-band">
        <p className="eyebrow">About</p>
        <h2>Curious about how people and technology meet.</h2>
        <p>
          I study Enterprise AI at NJIT and previously interned as a software
          developer at BizFirst AI. I’m interested in making new technology
          useful, understandable, and enjoyable.
        </p>
        <a className="text-link" href="resume.html">
          More about my experience <span aria-hidden="true">↗</span>
        </a>
      </section>
    </main>
  );
}

const rootElement = document.getElementById("build-a-root");

if (!rootElement) {
  throw new Error("Build A root element was not found.");
}

createRoot(rootElement).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
