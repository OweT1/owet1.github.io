interface Project {
  id: number;
  title: string;
  description: string;
  link: string;
  tags: string[];
}

export const projects: Project[] = [
  {
    id: 5,
    title: "TelePromos",
    description:
      "Telegram Mini App for discovering Singapore promotion deals on an interactive map, with 100+ deals listed within days of running. Automates Instagram ingestion with LLM-based extraction, deduplication, geocoding, and brand-based location discovery via Google Text Search, served through GeoJSON APIs with bounding-box and active-date filtering.",
    link: "https://github.com/OweT1/fooglemaps",
    tags: ["React", "TypeScript", "FastAPI", "PostGIS", "Fly.io"],
  },
  {
    id: 1,
    title: "Job Finder",
    description:
      "Fully automated job aggregation pipeline that scrapes, classifies, and routes 100+ tech roles daily to targeted Telegram channels using LLM-based categorization. Productionised with exponential-backoff retries, structured logging, and CI checks, sustaining more than 95% successful hourly runs with 10+ active daily users.",
    link: "https://github.com/OweT1/jobs-are-the-way",
    tags: ["GitHub Actions", "OpenRouter", "Postgres", "Alembic"],
  },
  {
    id: 2,
    title: "Personal Chatbot",
    description:
      "Local-first RAG assistant with a Streamlit UI, Ollama embeddings, and Tavily web retrieval so answers stay grounded in up-to-date sources.",
    link: "https://github.com/OweT1/personal-chatbot",
    tags: ["Streamlit", "Ollama", "Tavily Search", "RAG"],
  },
  {
    id: 3,
    title: "Resume Evaluator",
    description:
      "LLM pipeline that crawls a target role's requirements and scores a resume against them with LangGraph, surfacing gaps and a prioritised fix plan.",
    link: "https://github.com/OweT1/resume-evaluator",
    tags: ["Gradio", "LangChain", "LangGraph", "Crawl4AI"],
  },
  {
    id: 4,
    title: "Personal Website",
    description:
      "This portfolio - a React + TypeScript single-page app with markdown-driven module reviews and a responsive, accessible layout.",
    link: "https://github.com/OweT1/personal-website",
    tags: ["TypeScript", "React", "Tailwind CSS", "Vite"],
  },
];
