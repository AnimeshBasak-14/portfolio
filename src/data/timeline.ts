export interface TimelineEvent {
  year?: string;
  score?: string;
  role: string;
  organization?: string;
  location?: string;
  description: string;
  technologies: string[];
  certificateUrl?: string;
  type: "work" | "education" | "research";
  current?: boolean;
}

type SchoolStage = "school" | "higher" | "btech" | "phd";

export const educationData: Record<SchoolStage, TimelineEvent> = {
  school: {
    role: "Secondary Education (Class X)",
    score: "88.8%",
    description: "During my school years, I volunteered with HelpAge India. From 2013 to 2017, I helped raise funds for older people in need.",
    technologies: [],
    type: "education",
  },
  higher: {
    year: "Aug 2018 to May 2020",
    role: "Senior Secondary Education (Class XII, Science)",
    organization: "Kendriya Vidyalaya No. 2 Itanagar",
    location: "Itanagar, Arunachal Pradesh",
    score: "91.8%",
    description: "I ranked first at my school in the CBSE Class XII board exams. That year, I was the only student there to score 90+ in Mathematics.",
    technologies: ["Physics", "Chemistry", "Mathematics", "Computer Science"],
    type: "education",
  },
  btech: {
    year: "Oct 2021 to May 2025",
    role: "Bachelor of Technology in Computer Science & Engineering",
    organization: "National Institute of Technology Arunachal Pradesh (NITAP)",
    location: "Itanagar, Arunachal Pradesh",
    description: "Graduated with a CGPA of 8.19 / 10.",
    technologies: [
      "C / C++",
      "Java",
      "Python",
      "Data Structures & Algorithms",
      "DBMS",
    ],
    type: "education",
  },
  phd: {
    year: "July 2026 to Present",
    role: "Direct Ph.D. in Computer Science and Engineering",
    organization: "Indian Institute of Technology Roorkee (IIT Roorkee)",
    location: "Roorkee, Uttarakhand",
    description: "Doctoral research on safe reinforcement learning for autonomous vehicles, supervised by Dr. Neetesh Kumar.",
    technologies: [
      "Reinforcement Learning",
      "CARLA Simulator",
      "TD3 / DDPG",
      "Autonomous Vehicles",
      "Sensor Fusion",
      "PyTorch",
    ],
    type: "education",
    current: true,
  },
};

export const timelineData: TimelineEvent[] = [
  educationData.phd,
  {
    year: "June 2025 to Jan 2026",
    role: "Graduate Engineer Trainee, QA team",
    organization: "L&T Construction, PT&D IC",
    location: "Indore, Madhya Pradesh",
    description: "Deployed digital energy products for the Power Transmission & Distribution unit. Built the CI/CD pipelines, test automation and QA process behind each rollout.",
    technologies: [
      "QA Frameworks",
      "CI/CD Pipelines",
      "Jenkins",
      "Sonarqube",
      "Automation",
    ],
    type: "work",
  },
  {
    year: "Dec 2024 to Mar 2025",
    role: "Machine Learning Engineer Intern",
    organization: "Datafoundry",
    location: "Bengaluru, Karnataka",
    description: "Built LLM deployment pipelines and explainability tooling. Automated data workflows in Python, cutting manual effort by 30% and inference latency by 18%.",
    technologies: [
      "LLM Deployment",
      "Explainable AI (XAI)",
      "Python Workflows",
      "Model Optimization",
    ],
    certificateUrl: "https://drive.google.com/file/d/17IaQi9EciAaroqY8qEtyG8GGh-5yjOTV/view?usp=sharing",
    type: "work",
  },
  {
    year: "Jan 2024 to June 2024",
    role: "Google Research RL Intern",
    organization: "Indian Institute of Technology Roorkee (IIT Roorkee)",
    location: "Roorkee, Uttarakhand",
    description: "Trained reinforcement learning models to change lanes in CARLA, reaching an 85%+ success rate over 5,000+ simulations with 20% faster manoeuvres. Moved the policy from DDPG to TD3, which made training more stable and cut training time by 15%.",
    technologies: [
      "CARLA Simulator",
      "Twin Delayed DDPG (TD3)",
      "DDPG",
      "PyTorch",
      "Sensor Fusion",
    ],
    certificateUrl: "https://drive.google.com/file/d/1qKYa1k7J43_SlgI0YeybKruXTh_WqBZZ/view?usp=drive_link",
    type: "research",
  },
  {
    year: "Jan 2024 to Feb 2024",
    role: "Machine Learning Intern",
    organization: "Indian Oil Corporation Limited (IOCL)",
    location: "Digboi, Assam",
    description: "Built a real-time sign language recogniser with LSTM networks that reached 99% accuracy on live webcam gestures. MediaPipe hand tracking made it 25% faster than the TensorFlow version.",
    technologies: [
      "MediaPipe",
      "LSTM",
      "Computer Vision",
      "OpenCV",
      "Python",
    ],
    certificateUrl: "https://drive.google.com/file/d/1in79FJbNS_-q_D2LmV4ZjrHp9aD2FfFn/view",
    type: "work",
  },
  {
    year: "Dec 2023 to Jan 2024",
    role: "Research Intern",
    organization: "Indian Institute of Technology Guwahati (IIT Guwahati)",
    location: "Guwahati, Assam",
    description: "Worked on conformance constraint discovery: finding data that breaks the patterns a system was built on. Low-variance projections improved detection by 40% and cut false positives by 30%.",
    technologies: [
      "Data Conformance",
      "Statistical Analysis",
      "Tuple Identification",
      "Python",
    ],
    certificateUrl: "https://drive.google.com/file/d/1PSKcm_dN4U56aKE1h_Ee4OLiHiPeJyWA/view",
    type: "research",
  },
  educationData.btech,
  educationData.higher,
  educationData.school,
];
