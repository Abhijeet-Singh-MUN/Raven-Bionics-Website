import { home, media, company } from "../content/site";
import { PlatformMedia } from "./PlatformMedia";
import { ApplicationIcon, CoreConcept } from "./PreviewGraphics";
import { Arrow, Kicker, type LinkTo } from "./Layout";
import { StudyList } from "./Research";

export function Hero({ to }: { to: LinkTo }) {
  const { hero } = home;
  return (
    <section className="hero-journey" aria-labelledby="hero-title" data-hero>
      <div className="hero-stage">
        <div className="portrait">
          <img
            id="portrait"
            src={to(media.raven.src)}
            srcSet={
              to(media.raven.small) + " 768w, " + to(media.raven.src) + " 1536w"
            }
            sizes="(max-width: 700px) 100vw, 75vw"
            alt={media.raven.alt}
            fetchPriority="high"
            width="1536"
            height="1024"
            data-eye={media.raven.eye.join(",")}
          />
          {media.raven.eyeDetail && (
            <img
              className="eye-detail"
              src={to(media.raven.eyeDetail)}
              alt=""
              width="1536"
              height="1024"
              loading="lazy"
            />
          )}
        </div>
        <div className="hero-shade" />
        <div className="hero-portal" aria-hidden="true">
          <img
            src={to(media.world[0].src)}
            alt=""
            width="1200"
            height="650"
            loading="lazy"
          />
        </div>
        <div className="shell hero-inner">
          <div className="hero-copy">
            <Kicker>{hero.label}</Kicker>
            <h1 id="hero-title">
              {hero.title}
              <br />
              <span className="hero-emphasis">{hero.emphasis}</span>
            </h1>
            <p>{hero.intro}</p>
            <div className="actions">
              <a className="button primary" href={to("technology/")}>
                {hero.primary}
                <Arrow />
              </a>
              <a className="button secondary" href={to("research/")}>
                {hero.secondary}
                <Arrow diagonal />
              </a>
            </div>
          </div>
        </div>
        <div className="shell hero-foot">
          <a href="#perception">
            <span className="scroll-stem" aria-hidden="true">
              ↓
            </span>{" "}
            Scroll to explore
          </a>
          <span className="species">
            <i aria-hidden="true" /> Corvus corax
          </span>
        </div>
      </div>
    </section>
  );
}

export function Perception({ to }: { to: LinkTo }) {
  return (
    <section
      id="perception"
      className="section-light pad-section"
      aria-labelledby="problem-title"
    >
      <div className="shell">
        <Kicker>{home.problem.label}</Kicker>
        <div className="section-intro">
          <h2 id="problem-title">{home.problem.title}</h2>
          <div className="editorial-copy">
            {home.problem.paragraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
          </div>
        </div>
        <div className="scene-journey" data-world data-stage="0">
          <figure className="scene">
            <div className="scene-images">
              {media.world.map((state, index) => (
                <img
                  key={state.label}
                  src={to(state.src)}
                  width="1200"
                  height="650"
                  loading="lazy"
                  alt={state.alt}
                  className={index === 0 ? "current" : ""}
                  aria-hidden={index !== 0}
                  data-layer={index}
                />
              ))}
              <svg
                className="structure-cues"
                viewBox="0 0 1200 650"
                aria-hidden="true"
              >
                <g className="semantic-cue">
                  <rect x="410" y="14" width="160" height="145" rx="4" />
                  <path d="M570 61 L650 48 H770 M764 43 L770 48 L764 53" />
                  <text x="790" y="56">Terrain ridge</text>
                </g>
                <g className="semantic-cue">
                  <rect x="530" y="370" width="110" height="70" rx="4" />
                  <path d="M530 418 L400 478 H330 M336 473 L330 478 L336 483" />
                  <text x="300" y="486" textAnchor="end">Field station</text>
                </g>
                <g className="semantic-cue">
                  <rect x="690" y="400" width="110" height="76" rx="4" />
                  <path d="M800 448 L840 498 H875 M869 493 L875 498 L869 503" />
                  <text x="895" y="506">Trees</text>
                </g>
              </svg>
              <div className="observation-key" aria-hidden="true">
                <span>
                  Position color · <b className="axis-x">X</b> /{" "}
                  <b className="axis-y">Y</b> / <b className="axis-z">Z</b>
                </span>
                <span>Dense objects · Sparse terrain</span>
              </div>
            </div>
            <figcaption>
              <span>Illustrative terrain study</span>
              <div
                className="scene-controls"
                role="group"
                aria-label="Terrain representation"
              >
                {media.world.map((state, index) => (
                  <button
                    key={state.label}
                    type="button"
                    aria-pressed={index === 0}
                    data-state={index}
                  >
                    {state.label}
                  </button>
                ))}
              </div>
            </figcaption>
            <noscript>
              <p className="fallback-views">
                View the layers:{" "}
                {media.world.map((state, index) => (
                  <span key={state.label}>
                    {index > 0 && " · "}
                    <a href={to(state.src)}>{state.label}</a>
                  </span>
                ))}
              </p>
            </noscript>
          </figure>
        </div>
        <p className="figure-note">{home.problem.caption}</p>
      </div>
    </section>
  );
}

function Focus({ to, designPreview }: { to: LinkTo; designPreview: boolean }) {
  const { focus } = home;
  return (
    <section id="technology" className="focus section-light" aria-labelledby="technology-heading">
      <div className="shell">
        <Kicker>{focus.label}</Kicker>
        <h2 className="editorial-heading" id="technology-heading">{focus.title}</h2>
        <div className="focus-grid editorial-grid">
          {focus.pillars.map(({ title, text }) => (
            <div key={title}>
              <h3>{title}</h3>
              <p>{text}</p>
            </div>
          ))}
          {designPreview ? <CoreConcept /> : null}
        </div>
        <div className="section-links">
          <a className="text-link" href={to("technology/#capabilities")}>{focus.cta} <Arrow /></a>
        </div>
      </div>
    </section>
  );
}

function ResearchDemo({ to }: { to: LinkTo }) {
  const { demo } = home;
  const hasMedia = Boolean(media.demo.video || media.demo.poster);

  return (
    <section id="experiments" className="demo pad-section" aria-labelledby="platform-heading">
      <div className="shell">
        <div className={"demo-grid" + (hasMedia ? "" : " demo-text")}>
          <div>
            <Kicker>{demo.label}</Kicker>
            <h2 id="platform-heading">{demo.title}</h2>
            <p>{demo.text}</p>
          </div>
          <PlatformMedia to={to} />
        </div>
        <div className="section-links">
          <a className="text-link" href={to("technology/#platform")}>{demo.cta} <Arrow /></a>
        </div>
      </div>
    </section>
  );
}

function Collaboration({ to, designPreview }: { to: LinkTo; designPreview: boolean }) {
  const { collaboration } = home;
  return (
    <section id="collaboration" className="section-light pad-section" aria-labelledby="collaboration-heading">
      <div className="shell">
        <Kicker>{collaboration.label}</Kicker>
        <div className="section-intro editorial-intro">
          <h2 id="collaboration-heading">{collaboration.title}</h2>
          <p>{collaboration.text}</p>
        </div>
        <div className="focus-grid editorial-grid opportunity-grid">
          {collaboration.opportunities.map(({ title, text }, index) => (
            <div key={title}>
              {designPreview ? <ApplicationIcon index={index} /> : null}
              <h3>{title}</h3>
              <p>{text}</p>
            </div>
          ))}
        </div>
        <div className="section-links">
          <a className="text-link" href={to("#contact")}>Discuss a Collaboration <Arrow /></a>
          <a className="text-link" href={to("technology/#applications")}>{collaboration.cta} <Arrow /></a>
        </div>
      </div>
    </section>
  );
}

function Evidence({ to, designPreview }: { to: LinkTo; designPreview: boolean }) {
  const { evidence } = home;
  return (
    <section id="from-the-lab" className="section-light pad-section" aria-labelledby="lab-heading">
      <div className="shell">
        <Kicker>{evidence.label}</Kicker>
        <div className="section-intro editorial-intro">
          <h2 id="lab-heading">{evidence.title}</h2>
          <p>{evidence.text}</p>
        </div>
        <figure className="evidence-summary">
          <dl className="evidence-measures">
            {evidence.metrics.map(({ value, label }) => (
              <div key={label}>
                <dt>{label}</dt>
                <dd>{designPreview && value === "24 agents" ? <>24<span className="metric-unit"> agents</span></> : value}</dd>
              </div>
            ))}
          </dl>
          <figcaption className="figure-note">
            {evidence.caption}{" "}
            <a href={to("research/incremental-computation/")}>See the comparative study.</a>
          </figcaption>
        </figure>
        <StudyList to={to} featured />
        <div className="section-links">
          <a className="text-link" href={to("research/")}>View All Research <Arrow /></a>
        </div>
      </div>
    </section>
  );
}

function About() {
  const { about } = home;
  return (
    <section id="about" className="section-light pad-section" aria-labelledby="about-heading">
      <div className="shell">
        <Kicker>{about.label}</Kicker>
        <div className="section-intro editorial-intro">
          <h2 id="about-heading">{about.title}</h2>
          <div className="editorial-copy">
            {about.paragraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
            {company.founder && <p>{company.founder}</p>}
            {company.officialDetails && <p>{company.officialDetails}</p>}
          </div>
        </div>
      </div>
    </section>
  );
}

export function Home({ to, designPreview = false }: { to: LinkTo; designPreview?: boolean }) {
  return (
    <>
      <Hero to={to} />
      <div className="editorial-flow">
        <Perception to={to} />
        <ResearchDemo to={to} />
        <Focus to={to} designPreview={designPreview} />
        <Collaboration to={to} designPreview={designPreview} />
        <Evidence to={to} designPreview={designPreview} />
        <About />
      </div>
    </>
  );
}
