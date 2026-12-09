export const landscapeRoute = "research/landscape/";

export const landscape = {
  title: "Research Landscape",
  intro: [
    "The development of intelligent autonomous systems draws upon interconnected fields of scientific research, from spatial representation and collective behaviour to active perception and predictive world modelling.",
    "This collection brings together selected scientific publications relevant to the questions we are exploring at Raven Bionics.",
    "It connects established foundations with emerging approaches and open research directions.",
    "The collection will evolve alongside our research.",
  ],
  areas: [
    {
      title: "Spatial Intelligence & World Representation",
      papers: [
        {
          title: "OctoMap: An Efficient Probabilistic 3D Mapping Framework Based on Octrees",
          authors: "Hornung et al.",
          venue: "Autonomous Robots",
          year: 2013,
          description: "Hierarchical volumetric representations for probabilistic spatial mapping.",
          href: "https://doi.org/10.1007/s10514-012-9321-0",
        },
        {
          title: "Hydra: A Real-time Spatial Perception System for 3D Scene Graph Construction and Optimization",
          authors: "Hughes, Chang & Carlone",
          venue: "Robotics: Science and Systems",
          year: 2022,
          description: "Hierarchical geometric and semantic representations of robotic environments.",
          href: "https://arxiv.org/abs/2201.13360",
        },
        {
          title: "Multi-Resolution 3D Mapping With Explicit Free Space Representation for Fast and Accurate Mobile Robot Motion Planning",
          authors: "Funk et al.",
          venue: "IEEE Robotics and Automation Letters",
          year: 2021,
          description: "Multiresolution spatial representations and explicit free-space modelling for robotic motion planning.",
          href: "https://doi.org/10.1109/LRA.2021.3061989",
        },
      ],
    },
    {
      title: "Collective Intelligence & Multi-Agent Systems",
      papers: [
        {
          title: "Coordinated Multi-Robot Exploration",
          authors: "Burgard et al.",
          venue: "IEEE Transactions on Robotics",
          year: 2005,
          description: "Foundational research on exploration and coordination across multiple robots.",
          href: "https://doi.org/10.1109/TRO.2004.839232",
        },
        {
          title: "Kimera-Multi: Robust, Distributed, Dense Metric-Semantic SLAM for Multi-Robot Systems",
          authors: "Tian et al.",
          venue: "IEEE Transactions on Robotics",
          year: 2022,
          description: "Distributed localisation, semantic mapping and communication between multiple robots.",
          href: "https://doi.org/10.1109/TRO.2021.3137751",
        },
      ],
    },
    {
      title: "Active Perception & Adaptive Autonomy",
      papers: [
        {
          title: "Active Perception",
          authors: "Ruzena Bajcsy",
          venue: "Proceedings of the IEEE",
          year: 1988,
          description: "Foundational work on the control of information acquisition as part of perception.",
          href: "https://doi.org/10.1109/5.5968",
        },
        {
          title: "Learning to Explore Using Active Neural SLAM",
          authors: "Chaplot et al.",
          venue: "ICLR",
          year: 2020,
          description: "Hierarchical learned exploration policies integrated with structured spatial representations.",
          href: "https://arxiv.org/abs/2004.05155",
        },
      ],
    },
    {
      title: "Predictive Intelligence & World Models",
      papers: [
        {
          title: "Mastering Diverse Control Tasks Through World Models",
          authors: "Hafner et al.",
          venue: "Nature",
          year: 2025,
          description: "Learned world models and predictive representations for adaptive control.",
          href: "https://doi.org/10.1038/s41586-025-08744-2",
        },
        {
          title: "V-JEPA 2: Self-Supervised Video Models Enable Understanding, Prediction and Planning",
          authors: "Assran et al.",
          venue: "arXiv preprint",
          year: 2025,
          description: "Predictive video representations and action-conditioned modelling for planning.",
          href: "https://arxiv.org/abs/2506.09985",
        },
        {
          title: "V-JEPA 2.1: Unlocking Dense Features in Video Self-Supervised Learning",
          authors: "Mur-Labadia et al.",
          venue: "arXiv preprint",
          year: 2026,
          description: "Dense, temporally consistent learned visual representations.",
          href: "https://arxiv.org/abs/2603.14482",
        },
      ],
    },
  ],
};
