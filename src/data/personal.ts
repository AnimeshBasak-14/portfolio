export interface PersonalInfo {
  name: string;
  tagline: string;
  title: string;
  institution: string;
  department: string;
  supervisor: string;
  advisor?: string;
  specialization: string;
  bio: string[];
  huggingface: string;
  linkedin: string;
  x: string;
  github: string;
  medium: string;
  location: string;
  status: string;
  youtubePlaylistUrl: string;
}

export const personalData: PersonalInfo = {
  name: "Animesh Basak",
  title: "Direct Ph.D. in Computer Science and Engineering",
  institution: "Indian Institute of Technology Roorkee (IIT Roorkee)",
  department: "Department of Computer Science and Engineering",
  supervisor: "Dr. Neetesh Kumar",
  advisor: "Dr. Neetesh Kumar",
  specialization: "Evidential Reinforcement Learning under Continuous POMDPs, Safe Autonomous Navigation, and Cyber-Physical Systems",
  tagline: "I research how self-driving cars can make safe decisions when their sensors don't tell them everything.",
  bio: [
    "I'm a direct Ph.D. scholar in Computer Science and Engineering at IIT Roorkee, supervised by Dr. Neetesh Kumar. My thesis is titled \"Evidential Reinforcement Learning under Continuous POMDPs for Safe Autonomous Navigation\".",
    "In practice, I train driving policies in the CARLA simulator that fuse radar, depth cameras and obstacle sensors, and that know how uncertain they are before they change lanes.",
    "Before this I studied Computer Science at NIT Arunachal Pradesh and worked at L&T Construction, Datafoundry, Indian Oil and IIT Guwahati. I also write about engineering on Medium."
  ],
  huggingface: "https://huggingface.co/rohan700",
  linkedin: "https://linkedin.com/in/animeshbasak03/",
  x: "https://x.com/Dystopian_03",
  github: "https://github.com/AnimeshBasak-14",
  medium: "https://medium.com/@basakanimesh16",
  location: "IIT Roorkee, Uttarakhand, India",
  status: "Direct Ph.D. @ IIT Roorkee (Dept. of CSE) under Dr. Neetesh Kumar",
  youtubePlaylistUrl: "https://youtube.com/playlist?list=PLNy_bKEJyhIM&si=VP8HZBgkaJzIxzbY",
};

export const personalFacts = [
  "I write poetry alongside articles about software and machine learning. I’ve published over 20 pieces on Medium.",
  "I trained a neural network to predict IPL scores using the venue, teams, batter and bowler.",
  "I volunteered with Hamari Pahchan, where I wrote campaign material and helped raise funds.",
];
