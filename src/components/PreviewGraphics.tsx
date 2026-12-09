const opportunityDrawing = [
  // The projection grid and an object inside a bounded simulation volume.
  <>
    <path d="M32 7 53 19v25L32 56 11 44V19L32 7Zm0 25 21-13M32 32 11 19m21 13v24" />
    <path className="support" d="m21 39 11-6 11 6-11 6-11-6Z" />
    <circle cx="32" cy="24" r="2" />
  </>,
  // Aligned observation layers and individually addressable records.
  <>
    <path d="m32 9 23 12-23 12L9 21 32 9Zm-23 23 23 12 23-12M9 43l23 12 23-12" />
    <path className="support" d="m20 21 12-6m-3 11 12-6" />
    <circle cx="32" cy="33" r="2" />
    <circle cx="32" cy="44" r="2" />
    <circle cx="32" cy="55" r="2" />
  </>,
  // A shared working node connects four engineering inputs.
  <>
    <path d="M32 13 51 32 32 51 13 32 32 13Z" />
    <path className="support" d="M32 17v30M17 32h30" />
    <circle cx="32" cy="32" r="6" />
    <circle cx="32" cy="13" r="4" />
    <circle cx="51" cy="32" r="4" />
    <circle cx="32" cy="51" r="4" />
    <circle cx="13" cy="32" r="4" />
  </>,
];

export function ApplicationIcon({ index }: { index: number }) {
  return (
    <span className="design-graphic application-icon" aria-hidden="true" hidden>
      <svg viewBox="0 0 64 64" width="64" height="64">
        {opportunityDrawing[index]}
      </svg>
    </span>
  );
}

export function CoreConcept() {
  return (
    <figure className="design-graphic core-concept" hidden>
      <svg viewBox="0 0 180 150" width="180" height="150" aria-hidden="true">
        <path className="support" d="M20 20h17l21 23m102-23h-17l-21 23M20 130h17l21-23m102 23h-17l-21-23" />
        <rect x="58" y="43" width="64" height="64" />
        <path d="M90 43v64M58 75h64" />
        <path className="support" d="M74 43v32M58 59h32m16 16v32M90 91h32" />
        <rect x="83" y="68" width="14" height="14" className="core-node" />
        <circle cx="16" cy="20" r="4" />
        <circle cx="164" cy="20" r="4" />
        <circle cx="16" cy="130" r="4" />
        <circle cx="164" cy="130" r="4" />
      </svg>
      <figcaption>Conceptual grouping</figcaption>
    </figure>
  );
}
