export const researchCategories = [
  {
    id: "technical-proof",
    label: "Technical Proof & Experiments",
    description: "Measured results, experimental methodologies and technical investigations.",
  },
  {
    id: "research-articles",
    label: "Research Articles",
    description: "Scientific and technological ideas underlying our research and development.",
  },
  {
    id: "engineering-notes",
    label: "Engineering Notes",
    description: "Architectural developments, implementation insights and computational challenges.",
  },
  {
    id: "perspectives",
    label: "Perspectives & Outlook",
    description: "Broader scientific questions, technological trajectories and emerging possibilities.",
  },
  {
    id: "research-landscape",
    label: "Research Landscape",
    description: "Selected scientific literature from the fields that intersect with our research.",
  },
] as const;

export type ResearchGroup = Exclude<(typeof researchCategories)[number]["id"], "research-landscape">;

type PublicationBlock =
  | { type: "paragraph" | "emphasis"; text: string }
  | { type: "list" | "sequence"; items: string[] }
  | { type: "measurements" };

export type Study = {
  slug: string;
  group: ResearchGroup;
  title: string;
  summary: string;
  original: { kind: "article" | "update" | "perspective"; href: string; date?: string };
  featured?: boolean;
  figure?: { src: string; alt: string; caption: string; width: number; height: number };
  sections: { heading?: string; blocks: PublicationBlock[] }[];
};

export const researchAuthor = {
  name: "Abhijeet Singh",
  affiliation: "Founder, Raven Bionics",
  profile: "https://www.linkedin.com/in/abhijeet-singh-9aa09b190/",
};

export const metrics = [
  { label: "Median application frame rate", unit: "FPS", before: "0.59", after: "11.51" },
  { label: "LiDAR ray throughput", unit: "rays/s", before: "897", after: "5,080" },
  { label: "Semantic observation throughput", unit: "observations/s", before: "659", after: "3,812" },
];

export const researchArchive = {
  title: "Research at Raven Bionics",
  description: "Our research explores the scientific and engineering foundations of spatial intelligence, collective behavior and autonomous systems.",
  intro: [
    "Our research explores the scientific and engineering foundations of spatial intelligence, collective behavior and autonomous systems.",
    "This archive brings together technical experiments, research articles, engineering developments and broader perspectives on the evolution of artificial intelligence and robotics.",
  ],
};

export const researchRedirects = [
  { from: "research/adaptive-3d-reconstruction/", to: "research/semantic-spatial-representations/" },
  { from: "research/multi-agent-coordination/", to: "research/measurable-collective-intelligence/" },
] as const;

export const studies: Study[] = [
  {
    slug: "incremental-computation",
    group: "technical-proof",
    title: "Scaling Spatial Intelligence: Optimizing Adaptive 3D Reconstruction Through Incremental Computation",
    summary: "An experimental investigation into incremental computation, adaptive spatial representations and the computational trade-offs that emerge as autonomous systems accumulate knowledge.",
    featured: true,
    original: { kind: "article", href: "https://www.linkedin.com/pulse/scaling-spatial-intelligence-optimizing-adaptive-3d-through-singh-cpqrc/" },
    figure: {
      src: "media/research/application-throughput.svg",
      width: 920,
      height: 460,
      alt: "Median frame rates across the original Baseline and versions 1 through 6 were 0.59, 1.01, 1.07, 1.05, 1.64, 13.02 and 11.51 FPS. Range bars span four runs per version.",
      caption: "Application frame rate on one host. Each marker is the median of four instrumented runs over the first 180 wall-clock seconds. The vertical line spans the observed range.",
    },
    sections: [
      {
        blocks: [
          { type: "paragraph", text: "An autonomous robot revisits a building it has already observed. Its sensors capture new information that may strengthen existing evidence, reveal additional spatial detail, or improve its understanding of the object." },
          { type: "paragraph", text: "But should processing that observation require searching the entire object again, recalculating information that hasn't changed, and rebuilding spatial representations already held in memory?" },
          { type: "paragraph", text: "This was one of the computational challenges we encountered while developing Raven Bionics' multi-agent robotics simulator." },
          { type: "paragraph", text: "Over six successive optimization implementations, we investigated these bottlenecks, introduced incremental alternatives, and evaluated their effects through controlled experiments." },
        ],
      },
      {
        heading: "Making computation follow changed information",
        blocks: [
          { type: "paragraph", text: "Our architecture combines sparse world-space memory, adaptive object-centred voxel structures and a semantic scene graph. Together, these representations organize observations and inform subsequent sensing and attention decisions." },
          { type: "paragraph", text: "As spatial information accumulated, individual observations could trigger extensive computation even when the changes themselves were relatively localized." },
          { type: "paragraph", text: "The principle guiding our optimization work was straightforward:" },
          { type: "emphasis", text: "Preserve valid derived information, identify what has changed, and recompute only what depends on those changes." },
          { type: "paragraph", text: "Across the six implementations, we applied this principle to semantic candidate retrieval, geometric calculations, maintained statistics, hierarchical object summaries, scene-level raycasting and point-cloud preparation." },
          { type: "paragraph", text: "The challenge was preserving not only computational results, but also the consistency and timing of the information on which subsequent autonomous decisions depend." },
        ],
      },
      {
        heading: "What the experiments revealed",
        blocks: [
          { type: "paragraph", text: "We evaluated seven historical implementations across two environmental seeds and two repetitions, producing 28 primary browser experiments with 24 simulated agents." },
          { type: "paragraph", text: "A complementary set of 105 matched-input CPU and memory cases examined controlled computational workloads." },
          { type: "paragraph", text: "Between the original Baseline and Version 6:" },
          { type: "measurements" },
          { type: "paragraph", text: "In a separate matched-input experiment involving 35,938 allocated object cells, processing 96 observations and a graph summary decreased from 550.43 ms to 6.70 ms, approximately 82.1 times faster." },
          { type: "paragraph", text: "Yet not every component-level improvement produced a corresponding application-level gain." },
          { type: "paragraph", text: "Version 5 recorded the highest median browser frame rate at approximately 13 FPS. Although Version 6 substantially reduced selected point-cloud preparation costs, its whole-application frame-rate improvement was not statistically resolved." },
        ],
      },
      {
        heading: "More sensing, but how much more spatial information?",
        blocks: [
          { type: "paragraph", text: "Relative to the original Baseline, Version 6 achieved approximately 5.67 times higher LiDAR ray throughput and 5.79 times higher semantic-observation throughput." },
          { type: "paragraph", text: "However, net growth in world cells classified as surface or mixed increased by approximately two times." },
          { type: "paragraph", text: "Why wasn't the increase in newly represented spatial information proportional to the increase in sensing?" },
          { type: "paragraph", text: "Another observation may strengthen existing evidence, improve confidence or refine an already represented region without necessarily creating a new spatial cell." },
          { type: "paragraph", text: "The experiments therefore illustrate an important distinction:" },
          { type: "emphasis", text: "Processing more observations, representing more spatial information, and representing the environment more accurately are three different objectives." },
        ],
      },
      {
        heading: "The price of reusing computation",
        blocks: [
          { type: "paragraph", text: "Maintaining additional derived information introduces storage and bookkeeping costs." },
          { type: "paragraph", text: "In the matched object-processing workload, retained JavaScript heap increased from 31.33 MB to 44.83 MB, approximately 43.1%, alongside the substantial reduction in processing time." },
          { type: "paragraph", text: "The benefit of incremental computation depends on how frequently stored results are reused, how localized changes remain, and how the workload evolves." },
          { type: "paragraph", text: "The reported measurements are specific to the evaluated experimental configuration. They do not establish geometric reconstruction accuracy, physical robotic performance or universal scaling behaviour." },
        ],
      },
      {
        heading: "Computing with what has changed",
        blocks: [
          { type: "paragraph", text: "As knowledge accumulates, the cost of maintaining it need not grow in proportion to everything already known." },
          { type: "paragraph", text: "Efficient spatial memory creates a foundation for investigating adaptive resolution, selective attention, predictive representations and increasingly sophisticated autonomous behaviour." },
          { type: "paragraph", text: "The objective is not merely to accumulate more information about the world, but to make increasingly effective use of what has already been observed." },
        ],
      },
    ],
  },

  {
    slug: "measurable-collective-intelligence",
    group: "research-articles",
    title: "Toward Measurable Collective Intelligence: Engineering an Interpretable Multi-Agent Swarm Research Platform",
    summary: "Developing the architectural and experimental foundations required to study collective behaviour, interpretable autonomy and adaptive multi-agent coordination.",
    featured: true,
    original: { kind: "article", href: "https://www.linkedin.com/pulse/toward-measurable-collective-intelligence-engineering-abhijeet-singh-kgbkc/", date: "2026-05-07" },
    sections: [
      {
        blocks: [
          { type: "paragraph", text: "At Raven Bionics, we have been developing a browser-based autonomous swarm simulation platform where 3–24 drones collaboratively map synthetic environments using simulated LiDAR, adaptive coordination and communication constraints." },
          { type: "paragraph", text: "In May 2026, the project crossed an important threshold." },
          { type: "paragraph", text: "The swarm no longer just looked intelligent." },
          { type: "paragraph", text: "It was becoming measurable, interpretable and experimentally defensible." },
        ],
      },
      {
        heading: "From visual intelligence to research infrastructure",
        blocks: [
          { type: "paragraph", text: "A visually impressive simulation can create the illusion of intelligence even when the underlying coordination system is unstable, poorly optimized, or unintentionally exploiting environmental biases." },
          { type: "paragraph", text: "Our focus shifted towards building the infrastructure required to study swarm behaviour rigorously." },
          { type: "paragraph", text: "The core architectural milestone was formalizing the swarm controller around four interpretable policy coordinates:" },
          { type: "list", items: ["Coverage Area.","AOI Detail.","Risk / Safety.","Resource Efficiency."] },
          { type: "paragraph", text: "These represent high-level behavioural intent for the swarm itself." },
          { type: "paragraph", text: "Should agents maximize environmental coverage, dedicate more attention to areas of interest, prioritize communication and safe movement, or minimize resource expenditure?" },
          { type: "paragraph", text: "The architecture translates these competing objectives into lower-level behavioural parameters while maintaining traceability." },
        ],
      },
      {
        heading: "Why a grey-box architecture?",
        blocks: [
          { type: "paragraph", text: "Fully scripted controllers are comparatively easy to inspect but can become brittle under changing conditions. Entirely learned policies can introduce different challenges concerning interpretability and experimental validation." },
          { type: "paragraph", text: "Our approach occupies an intermediate space." },
          { type: "paragraph", text: "The high-level policy remains human-readable, while lower-level mechanisms respond to changing internal and environmental conditions." },
          { type: "paragraph", text: "The control architecture follows an inspectable sequence:" },
          { type: "sequence", items: ["Policy Coordinates","Derived Behaviour Profile","Swarm Signals","Behaviour Weights","Derived Controls","Agent Actions","Telemetry"] },
          { type: "paragraph", text: "This creates a foundation for studying how changes in behavioural intent propagate through an autonomous system." },
        ],
      },
      {
        heading: "Prioritizing experimental observability",
        blocks: [
          { type: "paragraph", text: "Optimization without observability creates fragile systems." },
          { type: "paragraph", text: "If evaluation metrics are incomplete or poorly aligned with mission objectives, optimization can simply amplify undesirable behaviour." },
          { type: "paragraph", text: "The key question became:" },
          { type: "emphasis", text: "Do different policy pressures produce meaningfully different collective behaviours in stable and observable ways?" },
          { type: "paragraph", text: "Structured telemetry allows us to examine policy changes, coverage, areas of interest, network health, trajectories and resource trade-offs." },
          { type: "paragraph", text: "Dense point generation does not necessarily imply useful mapping. Fast exploration may overlook important regions. Greater caution or communication preservation may reduce overall efficiency." },
          { type: "paragraph", text: "Understanding these relationships is central to studying collective behaviour." },
        ],
      },
      {
        heading: "Interpretability before specialization",
        blocks: [
          { type: "paragraph", text: "The platform provides mechanisms for scouting, mapping, relay preservation and verification-oriented behaviour." },
          { type: "paragraph", text: "However, visually distinct roles are not equivalent to validated distributed specialization." },
          { type: "paragraph", text: "Before introducing more sophisticated expert-routing and learning architectures, we want to establish measurable behavioural differentiation, interpretable coordination dynamics and meaningful experimental comparisons." },
          { type: "paragraph", text: "The original development milestone established a foundation for these investigations, including a planned calibration sweep across four policy presets and five adaptive calibration profiles." },
          { type: "paragraph", text: "It was a step towards a research platform whose behaviour could be systematically examined, rather than a claim of generalizable collective intelligence." },
        ],
      },
      {
        heading: "The broader direction",
        blocks: [
          { type: "paragraph", text: "A swarm is not simply one agent scaled outward." },
          { type: "paragraph", text: "It introduces relationships between individual behaviour, shared knowledge, collective objectives, environmental uncertainty and finite resources." },
          { type: "paragraph", text: "Our longer-term objective is to investigate how these relationships can support increasingly adaptive and capable autonomous systems." },
          { type: "paragraph", text: "The original milestone moved the project from demonstrating coordinated behaviour towards developing the infrastructure required to study it scientifically." },
          { type: "paragraph", text: "That distinction remains fundamental to our work." },
        ],
      },
    ],
  },

  {
    slug: "semantic-spatial-representations",
    group: "engineering-notes",
    title: "Spatial Memory, Semantic Representation & Selective Attention",
    summary: "Exploring how spatial observations can be organized into internal representations that influence subsequent perception and behaviour.",
    featured: true,
    original: { kind: "update", href: "https://www.linkedin.com/posts/abhijeet-singh-9aa09b190_experiment-4-45-weve-achieved-the-activity-7471965737797136384-Xey5", date: "2026-06-14" },
    figure: {
      src: "media/research/simulator-spatial-memory-2026-11-15.png",
      width: 1891,
      height: 861,
      alt: "Simulator interface showing a terrain scene and sensing overlays beside an accumulated point cloud.",
      caption: "A later simulator capture from 15 November 2026. The scene and sensing overlays appear at left, and the accumulated point cloud appears at right.",
    },
    sections: [
      {
        blocks: [
          { type: "paragraph", text: "The acquisition of information alone does not constitute an understanding of the environment." },
          { type: "paragraph", text: "How observations are organized, associated and accessed determines their usefulness to an autonomous system." },
          { type: "paragraph", text: "Our research platform combines simulated range sensing, adaptive spatial memory and semantic scene representation." },
          { type: "paragraph", text: "A sparse world-space grid accumulates spatial evidence, while adaptive object-centred structures represent observations at different levels of detail. A semantic scene graph associates observations with objects and their relationships." },
          { type: "paragraph", text: "These representations serve complementary purposes within the system." },
        ],
      },
      {
        heading: "Where should the system look next?",
        blocks: [
          { type: "paragraph", text: "An autonomous agent operates within finite sensing, computational and physical resource budgets." },
          { type: "paragraph", text: "Allocating additional attention to one region necessarily influences what can be observed elsewhere." },
          { type: "paragraph", text: "Our experimental architecture connects accumulated spatial evidence and contextual priorities to subsequent sensing decisions. Regions requiring further inspection or additional detail can influence where observations are directed." },
          { type: "paragraph", text: "The internal representation therefore becomes more than an output of perception. It becomes an input to subsequent perception and behaviour." },
          { type: "paragraph", text: "Within a multi-agent environment, the value of another observation also depends on what has already been observed by the collective system." },
        ],
      },
      {
        heading: "A continuing research direction",
        blocks: [
          { type: "paragraph", text: "The current simulated environment allows us to investigate these relationships using geometry-derived range observations and metadata-derived camera detections." },
          { type: "paragraph", text: "Further research concerns how uncertainty, adaptive resolution, observational redundancy and resource allocation influence the usefulness of internal spatial representations." },
          { type: "paragraph", text: "Ultimately, we are interested in architectures in which perception, memory and action continually inform one another." },
        ],
      },
    ],
  },

  {
    slug: "adversarial-environments",
    group: "perspectives",
    title: "Optimizing Swarm Behaviour through Adversarial Environments",
    summary: "Why experimental environments must sufficiently stimulate competing behavioural objectives before optimization becomes meaningful.",
    original: { kind: "perspective", href: "https://www.linkedin.com/posts/abhijeet-singh-9aa09b190_starting-to-get-close-to-current-research-activity-7458899264383991808-SFfh", date: "2026-05-09" },
    sections: [
      {
        blocks: [
          { type: "paragraph", text: "Optimizing an autonomous swarm requires more than varying its behavioural parameters." },
          { type: "paragraph", text: "The environment must sufficiently stimulate those parameters in the first place." },
          { type: "paragraph", text: "If an experimental environment predominantly rewards exploration, it may reveal relatively little about how the system responds when safety, spatial detail, communication and resource expenditure become competing priorities." },
          { type: "paragraph", text: "Optimization under such conditions examines a limited subset of the behavioural space the system can occupy." },
          { type: "paragraph", text: "This becomes increasingly important as relationships between behavioural parameters introduce higher-dimensional trade-offs." },
          { type: "paragraph", text: "A more demanding experimental environment can expose these relationships through changing objectives, spatial complexity, incomplete information and resource constraints." },
          { type: "paragraph", text: "The intention is not simply to construct the most difficult environment possible." },
          { type: "paragraph", text: "It is to construct environments that make different dimensions of autonomous behaviour experimentally observable." },
          { type: "paragraph", text: "Before optimizing a system, we should ask whether our experimental conditions reveal enough of the behaviour we are trying to optimize." },
        ],
      },
    ],
  },

  {
    slug: "intelligence-as-a-multi-body-system",
    group: "perspectives",
    title: "Intelligence as a Multi-Body System",
    summary: "An exploratory perspective on individual and collective intelligence, and the relationship between the two.",
    original: { kind: "perspective", href: "https://www.linkedin.com/posts/abhijeet-singh-9aa09b190_when-you-try-to-make-a-multi-body-organism-activity-7469407602817355776-456L" },
    sections: [
      {
        blocks: [
          { type: "paragraph", text: "Consider a multi-body system that must operate simultaneously as a collection of individuals and as a collective entity." },
          { type: "paragraph", text: "How should the relationship between individual intelligence and collective intelligence be structured?" },
          { type: "paragraph", text: "There is an interesting possibility in establishing a bidirectional relationship between the two, through which collective context can inform individual behaviour, while individual observations and actions contribute to collective understanding." },
          { type: "paragraph", text: "A further question concerns metacognition: whether a system could develop mechanisms for assessing aspects of its own knowledge, behaviour and coordination." },
          { type: "paragraph", text: "These are exploratory questions concerning the organization of intelligence across multiple entities, rather than claims about capabilities already demonstrated by our experimental platform." },
        ],
      },
    ],
  },

  {
    slug: "structuring-high-dimensional-latent-spaces",
    group: "perspectives",
    title: "Structuring High-Dimensional Latent Spaces",
    summary: "An exploratory research question concerning the geometry of learned representations and the organization of information within high-dimensional spaces.",
    original: { kind: "perspective", href: "https://www.linkedin.com/posts/abhijeet-singh-9aa09b190_as-we-mentioned-in-one-of-our-recent-experiments-activity-7455262931526737920-AQaN" },
    sections: [
      {
        blocks: [
          { type: "paragraph", text: "One of the questions we are interested in concerns how high-dimensional latent spaces can be structured, explored and understood." },
          { type: "paragraph", text: "Our work on spatial intelligence and autonomous agents provides a useful conceptual starting point for thinking about the organization and navigation of complex information spaces." },
          { type: "paragraph", text: "Could mechanisms developed for collective exploration inform how artificial systems investigate learned representations?" },
          { type: "paragraph", text: "And what role might the geometry and topology of those representations play in the emergence of useful computational structures?" },
          { type: "paragraph", text: "These remain open research questions." },
          { type: "paragraph", text: "Their relevance extends beyond physical spatial environments towards the broader problem of how intelligent systems organize and operate upon internal information." },
        ],
      },
    ],
  },
];
