export type SkillGroup = {
  mark: string;
  title: string;
  titleEn: string;
  focus: boolean;
  items: string[];
};

export const SKILL_GROUPS: SkillGroup[] = [
  {
    mark: "AI",
    title: "AI & Machine Learning",
    titleEn: "AI & Machine Learning",
    focus: true,
    items: ["LLM", "RAG", "AI Agent", "Computer Vision", "PyTorch", "TensorFlow", "Transformers", "Hugging Face", "LangChain", "FAISS", "OpenCV", "YOLO"],
  },
  {
    mark: "API",
    title: "Backend & Web",
    titleEn: "Backend & Web",
    focus: true,
    items: ["Python", "FastAPI", "Flask", "REST API", "JavaScript", "TypeScript", "Next.js", "React", "HTMX", "C++"],
  },
  {
    mark: "OPS",
    title: "Cloud & DevOps",
    titleEn: "Cloud & DevOps",
    focus: true,
    items: ["AWS", "Kubernetes", "Docker", "Linux", "Nginx", "Jenkins", "GitLab", "Argo CD", "Harbor", "SonarQube", "RPA"],
  },
  {
    mark: "DATA",
    title: "Data & Monitoring",
    titleEn: "Data & Monitoring",
    focus: false,
    items: ["MySQL", "MongoDB", "Redis", "Prometheus", "Grafana", "Weights & Biases", "Tableau", "Plotly", "SQLite"],
  },
  {
    mark: "TEAM",
    title: "Collaboration & Tools",
    titleEn: "Collaboration & Tools",
    focus: false,
    items: ["Git", "GitHub Actions", "Confluence"],
  },
];
