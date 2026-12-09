export const company = {
  name: "Raven Bionics",
  description: "An independent, research-led technology venture developing architectures for Physical AI, with a focus on spatial intelligence and autonomous systems.",
  founder: "",
  officialDetails: "",
  email: "contact@ravenbionics.com"
};

export const navigation = [
  {
    label: "Home",
    to: ""
  },
  {
    label: "Technology",
    to: "technology/"
  },
  {
    label: "Research",
    to: "research/"
  },
  {
    label: "About",
    to: "#about"
  },
  {
    label: "Contact",
    to: "#contact"
  }
];

export const home = {
  hero: {
    label: "Independent Research & Development",
    title: "Spatial Intelligence",
    emphasis: "for Autonomous Systems",
    intro: "Developing technology for autonomous systems to understand their surroundings, coordinate their actions and adapt to a changing world.",
    primary: "Explore Our Technology",
    secondary: "Our Research",
  },
  problem: {
    label: "The Challenge",
    title: "Intelligence in a Complex World",
    paragraphs: [
      "Physical environments are complex, dynamic and only partially observable. Autonomous systems must transform incomplete information into meaningful knowledge and effective action, within finite computational and physical resources.",
      "We develop technologies to address this challenge.",
    ],
    caption: "Three illustrative views of the same terrain show surfaces, semantic cues and coordinate-colored observations. Object samples are denser than terrain samples.",
  },
  demo: {
    label: "Our Development Platform",
    title: "Autonomous Systems Research Platform",
    text: "An integrated 3D environment for developing and evaluating autonomous systems, combining simulated sensing, adaptive spatial memory, multi-agent coordination and experimental data infrastructure.",
    cta: "Discover the Platform",
  },
  focus: {
    label: "Core Technology",
    title: "Architectures for Physical AI",
    pillars: [
      {
        title: "Spatial Intelligence",
        text: "Transforming observations into structured, adaptive representations of the physical world.",
      },
      {
        title: "Collective Intelligence",
        text: "Coordinating agents, shared knowledge and complementary capabilities towards common objectives.",
      },
      {
        title: "Adaptive Autonomy",
        text: "Connecting environmental information and changing objectives to autonomous decisions.",
      },
      {
        title: "Predictive Intelligence",
        text: "Exploring learning architectures that anticipate changes and the consequences of actions.",
      },
    ],
    cta: "Explore Our Technology",
  },
  collaboration: {
    label: "Applications & Opportunities",
    title: "Accelerating Physical AI Development",
    text: "We are developing technology and infrastructure to support the next generation of autonomous systems.",
    opportunities: [
      {
        title: "Simulation & Evaluation",
        text: "Develop and investigate autonomous behavior in controlled, configurable environments.",
      },
      {
        title: "Structured Robotics Data",
        text: "Explore spatial, semantic and action-conditioned data for learning, research and evaluation.",
      },
      {
        title: "Applied Research & Development",
        text: "Collaborate on technological challenges in spatial computing, robotics and autonomous intelligence.",
      },
    ],
    cta: "Explore Applications",
  },
  evidence: {
    label: "Research & Engineering",
    title: "From the Lab",
    text: "Explore the experiments, engineering developments and scientific ideas advancing our technology.",
    metrics: [
      {
        value: "24 agents",
        label: "Comparative simulation workload",
      },
      {
        value: "5.7×",
        label: "Ray throughput from original baseline to v6",
      },
      {
        value: "82×",
        label: "Processing speedup in a matched object-memory workload",
      },
    ],
    caption: "The 180-second browser comparison and the matched-input processing fixture measured separate workloads.",
  },
  about: {
    label: "About Raven Bionics",
    title: "Towards More Capable Intelligence",
    paragraphs: [
      "Raven Bionics is an independent, research-led technology venture working towards more adaptive, efficient and generalizable intelligence for physical systems.",
      "Our approach brings together scientific inquiry, computational experimentation and engineering development.",
    ],
  },
  contact: {
    label: "Collaboration",
    title: "Work with Us",
    text: "We welcome research, technology development and commercial collaborations in robotics and Physical AI.",
  },
};

export const media = {
  raven: {
    src: "media/raven/hero.webp",
    small: "media/raven/hero-small.webp",
    alt: "A black raven in profile, its eye and layered feathers catching the light.",
    eye: [73.31, 25.39],
    eyeDetail: "",
  },
  world: [
    {
      label: "Environment",
      src: "media/world/world.svg",
      alt: "Illustrated terrain with a field station, trees and rocky slopes.",
    },
    {
      label: "Structure",
      src: "media/world/structure.svg",
      alt: "Structural lines trace the terrain and station; three callouts identify a terrain ridge, field station and trees.",
    },
    {
      label: "Observations",
      src: "media/world/samples.svg",
      alt: "XYZ coordinate-colored samples of the same illustrative landscape, with dense tree and infrastructure observations against sparse terrain.",
    },
  ],
  demo: {
    video: "",
    poster: "media/research/simulator-spatial-memory-2026-11-15.png",
    width: 1891,
    height: 861,
    alt: "Raven Bionics simulator showing the terrain and sensing overlays on the left and the accumulated point cloud with object relationships on the right.",
    caption:
      "Simulator capture supplied by the founder, 15 November 2026. Scene and sensing overlays at left, full-memory point-cloud view at right. Visible profile ex-incremental-parts, code v6. On-screen performance readings describe this moment in the run.",
  },
};
