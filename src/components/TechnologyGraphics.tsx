import type { ReactNode } from "react";

const loop = [
  { id: "environment", title: "Environment", text: "Configurable scenes and simulated poses" },
  { id: "sensing", title: "Simulated sensing", text: "Range raycasts and metadata-derived camera observations" },
  { id: "memory", title: "Spatial memory", text: "World grid, adaptive object trees and semantic scene graph" },
  { id: "decisions", title: "Decisions", text: "Attention, role allocation and policy parameters" },
  { id: "actions", title: "Actions", text: "Motion and sensor choices shape the next observations" },
];

export function ArchitectureDiagram() {
  return (
    <figure className="architecture-flow">
      <figcaption className="eyebrow">High-level functional architecture</figcaption>
      <div className="architecture-map">
        <svg className="architecture-connections" viewBox="0 0 1000 400" preserveAspectRatio="none" aria-hidden="true">
          <defs>
            <marker id="architecture-arrow" viewBox="0 0 10 10" refX="9" refY="5" markerUnits="userSpaceOnUse" markerWidth="12" markerHeight="12" orient="auto">
              <path d="m2 1 6 4-6 4" fill="none" stroke="currentColor" strokeWidth="1.5" />
            </marker>
          </defs>
          <path d="M605 111 760 141" markerEnd="url(#architecture-arrow)" />
          <path d="M843 254v30" markerEnd="url(#architecture-arrow)" />
          <path d="M679 345H325" markerEnd="url(#architecture-arrow)" />
          <path d="M157 290v-30" markerEnd="url(#architecture-arrow)" />
          <path d="M243 143 393 114" markerEnd="url(#architecture-arrow)" />
        </svg>
        <ol aria-label="Observation-to-action feedback loop" role="list">
          {loop.map(({ id, title, text }) => (
            <li key={id} className={"architecture-" + id}>
              <strong>{title}</strong>
              <span>{text}</span>
            </li>
          ))}
        </ol>
      </div>
      <p className="architecture-return">
        <span aria-hidden="true">↶</span> Actions feed back into the environment. Changes to the scene or agent state shape the next observations.
      </p>
      <div className="architecture-recording">
        <strong>Evaluation and recording</strong>
        <p>Telemetry can capture observations, state, actions and outcomes across the loop.</p>
      </div>
    </figure>
  );
}

const capabilityDrawing: Record<string, ReactNode> = {
  "spatial-intelligence": (
    <>
      <path d="M8 8h30v30H8zM23 8v30M8 23h30M23 15.5h15M30.5 8v15" />
      <path className="support" d="M23 38v12h29V23H38M38 38h14M38 38v12" />
      <circle cx="45" cy="45" r="3" />
    </>
  ),
  "collective-intelligence": (
    <>
      <path className="support" d="M32 34 12 18m20 16 20-16M32 34v18" />
      <path d="m7 24 5-6 7 3m26 0 7-3 5 6M26 48l6 4 6-4" />
      <circle cx="32" cy="34" r="7" />
      <circle cx="12" cy="13" r="4" />
      <circle cx="52" cy="13" r="4" />
      <path d="M24 10h16" />
    </>
  ),
  "adaptive-autonomy": (
    <>
      <path className="support" d="M12 14v9l20 9 20-9v-9M32 37v10" />
      <path d="M6 8h12v7H6zM46 8h12v7H46zM32 24l8 8-8 8-8-8 8-8ZM18 53h28m-15-5 5 5-5 5" />
    </>
  ),
};

export function CapabilityIcon({ capability }: { capability: string }) {
  return (
    <span className="application-icon capability-icon" aria-hidden="true">
      <svg viewBox="0 0 64 64" width="64" height="64">
        {capabilityDrawing[capability]}
      </svg>
    </span>
  );
}
