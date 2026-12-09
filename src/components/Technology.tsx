import { technology } from "../content/technology";
import { Arrow, Kicker, type LinkTo } from "./Layout";
import { PlatformMedia } from "./PlatformMedia";

const loop = [
  { title: "Environment", text: "Configurable scenes and simulated poses" },
  { title: "Simulated sensing", text: "Range raycasts and metadata-derived camera observations" },
  { title: "Spatial memory", text: "World grid, adaptive object trees and semantic graph" },
  { title: "Decisions", text: "Attention, role allocation and policy parameters" },
  { title: "Actions", text: "Motion and sensor choices shape the next observations" },
];

function ArchitectureDiagram() {
  return (
    <figure className="architecture-flow">
      <ol aria-label="Observation-to-action feedback loop">
        {loop.map(({ title, text }) => (
          <li key={title}>
            <strong>{title}</strong>
            <span>{text}</span>
          </li>
        ))}
      </ol>
      <p className="architecture-return">
        <span aria-hidden="true">↶</span> Each action changes the next observations.
      </p>
      <figcaption>
        <strong>Evaluation and recording</strong>
        <span>Telemetry can capture observations, state, actions and outcomes across the loop.</span>
      </figcaption>
    </figure>
  );
}

export function Technology({ to }: { to: LinkTo }) {
  return (
    <div className="section-light technology-page pad-section">
      <div className="shell">
        <header className="technology-intro">
          <Kicker>Technology</Kicker>
          <h1>{technology.title}</h1>
          <p>{technology.intro}</p>
        </header>

        <section className="technology-section" id="platform" aria-labelledby="platform-heading">
          <div className="section-intro editorial-intro">
            <h2 id="platform-heading">Autonomous Systems Research Platform</h2>
            <p>{technology.platform}</p>
          </div>
          <PlatformMedia to={to} />
          <div className="section-links">
            <a className="text-link" href={to("research/adaptive-3d-reconstruction/")}>
              See the spatial memory experiment <Arrow />
            </a>
          </div>
        </section>

        <section className="technology-section" id="architecture" aria-labelledby="architecture-heading">
          <h2 id="architecture-heading">From Observation to Action</h2>
          <ArchitectureDiagram />
        </section>

        <section className="technology-section" id="capabilities" aria-labelledby="capabilities-heading">
          <h2 id="capabilities-heading">Core Capabilities</h2>
          <div className="focus-grid editorial-grid opportunity-grid">
            {technology.capabilities.map(({ id, title, text }) => (
              <div id={id} key={id}>
                <h3>{title}</h3>
                <p>{text}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="technology-section" id="experimentation-and-data" aria-labelledby="data-heading">
          <div className="section-intro editorial-intro" id="computational-engineering">
            <h2 id="data-heading">Experimental Infrastructure &amp; Data</h2>
            <p>{technology.data}</p>
          </div>
          <div className="section-links">
            <a className="text-link" href={to("research/incremental-computation/")}>
              See the comparative computing study <Arrow />
            </a>
          </div>
        </section>

        <section className="technology-section" id="applications" aria-labelledby="applications-heading">
          <h2 id="applications-heading">Practical Applications</h2>
          <div className="focus-grid editorial-grid opportunity-grid">
            {technology.applications.map(({ title, text }) => (
              <div key={title}>
                <h3>{title}</h3>
                <p>{text}</p>
              </div>
            ))}
          </div>
          <div className="section-links">
            <a className="text-link" href={to("#contact")}>Discuss a Collaboration <Arrow /></a>
          </div>
        </section>

        <section className="technology-section" id="predictive-intelligence" aria-labelledby="future-heading">
          <div className="section-intro editorial-intro">
            <h2 id="future-heading">Future Development</h2>
            <p>{technology.future}</p>
          </div>
        </section>
      </div>
    </div>
  );
}
