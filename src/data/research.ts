export interface ResearchPaper {
  id: string;
  title: string;
  status: "Under review" | "Published" | "In preparation";
  plainSummary: string;
  findings: string[];
  codeUrl?: string;
}

export const researchData: ResearchPaper[] = [
  {
    id: "carla-td3-lane-changing",
    title: "Evidential Reinforcement Learning under Continuous POMDPs for Safe Autonomous Navigation",
    status: "Under review",
    plainSummary:
      "A car never sees the whole road. Sensors are noisy, other drivers are unpredictable, and a standard learning algorithm tends to be overconfident about both. This work trains a driving policy that measures its own uncertainty and limits its risk accordingly.",
    findings: [
      "Fuses radar, depth cameras and obstacle sensors into one picture of the road",
      "Replaces DDPG with TD3, whose twin critics curb overconfident value estimates",
      "Tested on 48 scenarios, including emergency braking and tight merges",
    ],
  },
  {
    id: "conformance-constraint-discovery",
    title: "Low-Variance Projections for Robust Conformance Constraint Discovery in High-Dimensional Systems",
    status: "Under review",
    plainSummary:
      "Models fail quietly when live data stops looking like the data they were trained on. This work finds the constraints normal data obeys, so anything that breaks them can be caught before a model acts on it. Started at IIT Guwahati.",
    findings: ["40% better detection of non-conforming data", "30% fewer false alarms"],
    codeUrl: "https://github.com/AnimeshBasak-14/ConformanceConstraintsReproducibility",
  },
];

/** Average reward per episode over the CARLA lane-changing benchmark. */
export const rewardComparison = [
  { policy: "TD3", reward: 1277.3 },
  { policy: "DDPG", reward: -267.4 },
];
