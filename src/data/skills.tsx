export interface SkillSubCategory {
  skillSubCategory: string;
  skillSubNames: string[];
}

export interface Skill {
  id: number;
  skillCategory: string;
  skillNames: SkillSubCategory[];
}

export const skills: Skill[] = [
  {
    id: 1,
    skillCategory: "Programming Languages",
    skillNames: [
      {
        skillSubCategory: "Programming",
        skillSubNames: [
          "Python",
          "Java",
          "JavaScript",
          "TypeScript",
          "CSS",
          "Go",
          "R",
        ],
      },
      {
        skillSubCategory: "Database",
        skillSubNames: ["SQL", "Cypher"],
      },
    ],
  },
  {
    id: 2,
    skillCategory: "Libraries / Frameworks",
    skillNames: [
      {
        skillSubCategory: "Machine Learning & Optimisation",
        skillSubNames: [
          "Scikit-learn",
          "XGBoost",
          "PyTorch",
          "Tensorflow",
          "Keras",
          "Pymoo",
        ],
      },
      {
        skillSubCategory: "Large Language Models (LLM)",
        skillSubNames: [
          "LangGraph",
          "LangChain",
          "RAG",
          "LLM-as-a-judge",
          "MCP",
          "DeepEval",
          "OpenRouter",
          "LiteLLM",
          "Transformers",
          "HuggingFace",
          "Ollama",
        ],
      },
      {
        skillSubCategory: "Backend & Web",
        skillSubNames: ["Spring Boot", "FastAPI", "Express", "Playwright"],
      },
      {
        skillSubCategory: "Data Visualisation",
        skillSubNames: ["Matplotlib", "Seaborn"],
      },
      {
        skillSubCategory: "Frontend",
        skillSubNames: ["Streamlit", "Gradio", "React", "Vite"],
      },
      {
        skillSubCategory: "Testing",
        skillSubNames: ["Pytest"],
      },
    ],
  },
  {
    id: 3,
    skillCategory: "Data Engineering",
    skillNames: [
      {
        skillSubCategory: "Databases",
        skillSubNames: [
          "MySQL",
          "PostgreSQL",
          "Snowflake",
          "SQLAlchemy",
          "Alembic",
          "MongoDB",
          "Neo4j",
          "Graphiti",
        ],
      },
      {
        skillSubCategory: "Data Manipulation",
        skillSubNames: ["NumPy", "Pandas", "PySpark", "GeoPandas"],
      },
    ],
  },
  {
    id: 4,
    skillCategory: "Software Engineering",
    skillNames: [
      {
        skillSubCategory: "Version Control",
        skillSubNames: ["Git"],
      },
      {
        skillSubCategory: "Containerisation & CI/CD",
        skillSubNames: ["Docker", "Kubernetes", "GitHub Actions"],
      },
    ],
  },
  {
    id: 5,
    skillCategory: "Cloud & Certifications",
    skillNames: [
      {
        skillSubCategory: "Cloud & Data Platforms",
        skillSubNames: ["GCP", "Azure", "Databricks"],
      },
      {
        skillSubCategory: "Certification",
        skillSubNames: ["Google Cloud Certified Professional Machine Learning Engineer"],
      },
    ],
  },
];
