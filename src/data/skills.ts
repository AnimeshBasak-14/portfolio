export interface SkillCategory {
  category: string;
  skills: { name: string }[];
}

const named = (...names: string[]) => names.map((name) => ({ name }));

export const skillsData: SkillCategory[] = [
  {
    category: "Reinforcement learning and driving",
    skills: named("CARLA", "RL models (TD3, DDPG)", "Radar and depth sensor fusion", "Gymnasium", "TensorBoard"),
  },
  {
    category: "Language models",
    skills: named("RAG", "LangChain", "FAISS and ChromaDB", "Hugging Face", "GPT, BERT and LLaMA", "Ollama", "Streamlit"),
  },
  {
    category: "Languages and frameworks",
    skills: named("Python", "PyTorch", "scikit-learn", "TensorFlow", "FastAPI and Flask", "Java", "SQL", "HTML, CSS and JavaScript"),
  },
  {
    category: "Cloud and delivery",
    skills: named("Docker", "AWS (EC2, S3, ECR, IAM)", "Git and GitHub", "Jenkins", "SonarQube", "MLflow", "Linux"),
  },
];
