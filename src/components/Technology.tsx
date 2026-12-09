import { technology } from "../content/technology";
import { ApplicationIcon } from "./HomeGraphics";
import { Arrow, Kicker, type LinkTo } from "./Layout";
import { PlatformMedia } from "./PlatformMedia";
import { ArchitectureDiagram, CapabilityIcon } from "./TechnologyGraphics";

const sections = [
  { id: "platform", label: "Development Platform" },
  { id: "architecture", label: "System Architecture" },
  { id: "capabilities", label: "Core Capabilities" },
  { id: "experimentation-and-data", label: "Experimental Infrastructure & Data" },
  { id: "applications", label: "Practical Applications" },
  { id: "predictive-intelligence", label: "Future Development" },
];

const recordedInformation = ["Observations", "Internal State", "Actions", "Outcomes"];

export function Technology({ to }: { to: LinkTo }) {
  return (
    <div className="technology-page">
      <header className="technology-intro">
        <div className="shell">
          <Kicker>Technology</Kicker>
          <h1>{technology.title}</h1>
          <p>{technology.intro}</p>
          <nav className="technology-index" aria-label="On this page">
            {sections.map(({ id, label }) => (
              <a key={id} href={"#" + id}>{label} <span aria-hidden="true">↓</span></a>
            ))}
          </nav>
        </div>
      </header>

      <section className="technology-section technology-dark" id="platform" aria-labelledby="platform-heading">
        <div className="shell">
          <h2 id="platform-heading">Autonomous Systems Research Platform</h2>
          <p className="technology-lead">{technology.platform}</p>
          <PlatformMedia to={to} />
          <div className="section-links">
            <a className="text-link" href={to("research/semantic-spatial-representations/")}>
              See the spatial memory engineering note <Arrow />
            </a>
          </div>
        </div>
      </section>

      <section className="technology-section" id="architecture" aria-labelledby="architecture-heading">
        <div className="shell">
          <h2 id="architecture-heading">From Observation to Action</h2>
          <ArchitectureDiagram />
        </div>
      </section>

      <section className="technology-section technology-dark" id="capabilities" aria-labelledby="capabilities-heading">
        <div className="shell">
          <h2 id="capabilities-heading">Core Capabilities</h2>
          <div className="technology-triad">
            {technology.capabilities.map(({ id, title, text }) => (
              <div id={id} key={id}>
                <CapabilityIcon capability={id} />
                <h3>{title}</h3>
                <p>{text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="technology-section" id="experimentation-and-data" aria-labelledby="data-heading">
        <div className="shell" id="computational-engineering">
          <h2 id="data-heading">Experimental Infrastructure &amp; Data</h2>
          <p className="technology-lead">{technology.data}</p>
          <ul className="record-types" aria-label="Types of recorded experimental information">
            {recordedInformation.map((type) => <li key={type}>{type}</li>)}
          </ul>
          <div className="section-links">
            <a className="text-link" href={to("research/incremental-computation/")}>
              See the comparative computing study <Arrow />
            </a>
          </div>
        </div>
      </section>

      <section className="technology-section technology-dark" id="applications" aria-labelledby="applications-heading">
        <div className="shell">
          <h2 id="applications-heading">Practical Applications</h2>
          <div className="technology-triad">
            {technology.applications.map(({ title, text }, index) => (
              <div key={title}>
                <ApplicationIcon index={index} />
                <h3>{title}</h3>
                <p>{text}</p>
              </div>
            ))}
          </div>
          <div className="section-links">
            <a className="text-link" href={to("#contact")}>Discuss a Collaboration <Arrow /></a>
          </div>
        </div>
      </section>

      <section className="technology-section" id="predictive-intelligence" aria-labelledby="future-heading">
        <div className="shell">
          <h2 id="future-heading">Future Development</h2>
          <p className="technology-lead">{technology.future}</p>
          <div className="section-links">
            <a className="text-link" href={to("research/")}>Explore the research archive <Arrow /></a>
            <a className="text-link" href={to("#contact")}>Discuss a Collaboration <Arrow /></a>
          </div>
        </div>
      </section>
    </div>
  );
}
