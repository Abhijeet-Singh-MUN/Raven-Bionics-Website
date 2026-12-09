export const technology = {
  title: "Technology for Physical AI",
  description: "Explore the Raven Bionics research platform, its observation-to-action architecture and experimental infrastructure.",
  intro: "See how our research platform turns simulated sensor observations into spatial memory, sensing priorities and coordinated behavior.",
  platform: "The browser-based 3D platform runs configurable scenes and agent experiments. Inspect sensor returns alongside the evolving geometry, point cloud and object relationships. The platform is an internal research and development system.",
  capabilities: [
    {
      id: "spatial-intelligence",
      title: "Spatial and semantic memory",
      text: "A sparse world grid accumulates spatial evidence. Adaptive object trees allocate finer detail where needed, while a semantic scene graph connects object observations and relationships.",
    },
    {
      id: "collective-intelligence",
      title: "Coordination and shared attention",
      text: "Agents share spatial evidence. A central coordinator allocates roles and sensing priorities, allowing experiments on when another view adds information.",
    },
    {
      id: "adaptive-autonomy",
      title: "Interpretable decisions",
      text: "Adjustable policy parameters connect objectives and resource constraints to task selection, sensing and motion. Experiments expose how those choices affect group behavior.",
    },
  ],
  data: "Versioned experiment profiles, configurable scenes and telemetry support repeatable comparisons. Recording can capture observations, internal state, actions and outcomes. Matched-input workloads isolate algorithm costs, while browser runs measure the behavior of the integrated system.",
  applications: [
    {
      title: "Scenario and policy evaluation",
      text: "Define scenarios, change sensor settings or policies, and compare how agents explore, share observations and allocate tasks.",
    },
    {
      title: "Robotics data development",
      text: "Explore recording aligned poses, observations, semantic state and actions to study which data formats support a given learning or evaluation task.",
    },
    {
      title: "Joint engineering studies",
      text: "Work together to define a spatial computing or autonomy problem, build an experimental prototype and agree on how to evaluate it.",
    },
  ],
  future: "We are exploring how temporal models could use structured spatial memory to predict scene changes and action outcomes. Distributed coordination and learned policies are further research directions.",
};
