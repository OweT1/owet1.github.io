import SATSCompanyLogo from "@/assets/companies/SATS_Company_Logo.jpeg";
import ShopeeCompanyLogo from "@/assets/companies/Shopee_Company_Logo.png";
import DBSCompanyLogo from "@/assets/companies/DBS_Company_Logo.jpg";
import TemasekCompanyLogo from "@/assets/companies/Temasek_Holdings_Company_Logo.png";
import GICCompanyLogo from "@/assets/companies/GIC_Company_Logo.png";
import VisaCompanyLogo from "@/assets/companies/Visa_Company_Logo.jpeg";

interface Experience {
  id: number;
  role: string;
  company: string;
  company_logo: string;
  start_date: string;
  end_date: string;
  description: string[];
}

export const experiences: Experience[] = [
  {
    id: 6,
    role: "Data Engineer",
    company: "Visa",
    company_logo: VisaCompanyLogo,
    start_date: "Jun 2026",
    end_date: "Present",
    description: [
      "Optimised analytical query performance in MySQL: precomputed aggregates and background rollups cut queries that previously timed out after 3+ minutes to 1–2 seconds, and removing redundant B-Tree indexes cut query latency from 6s to 2s and storage by 10%",
      "Reduced the AI marketing agent’s average action runtime by 80% (used by the core marketing team for research, client briefs and internal data retrieval); made long-running research asynchronous with a progress UI and polling endpoint for one-shot workflow completion",
      "Extended the analytics data model to resolve issuers with multiple identifiers across countries, covering 500+ issuers across 200+ countries with historical backfills; using a virtual filesystem over segment data so agents can run grep and ls, making file search easier than querying MySQL",
      "Built internal data tooling: a management page for 10+ MySQL tables (ingestion-gap visibility, backfills with job-status tracking, partition cleanup) replacing ad-hoc production SQL and saving ~1 hour/day, and a Playwright pipeline syncing agent configuration between the agent library and our repository, with config checks across 30+ agents and 20 agent conversation-flow regression tests, to prevent drift across 10+ concurrent developers",
      "Contributed full stack to the Card Finder application (Java Spring Boot, React/TypeScript, MySQL), serving 10,000+ daily visits; owned the data layer for the 3-market rollout (en-US, en-SA, en-AR), with migration and validation scripts verified across environments",
      "Built GitHub Actions CI/CD across 10+ repositories, running unit and integration tests on every pull request to catch failures before merge",
    ],
  },
  {
    id: 5,
    role: "Quantitative Strategist Intern",
    company: "GIC",
    company_logo: GICCompanyLogo,
    start_date: "Jan 2026",
    end_date: "May 2026",
    description: [
      "Architected a high-fidelity PDF-to-Markdown extraction pipeline achieving more than 90% extraction accuracy and cutting end-to-end pipeline runtime by 50%, enabling downstream Q&A use cases for the investment team",
      "Automated manual labelling of investment documents using a LangGraph multi-agent workflow, achieving more than 90% classification accuracy and eliminating hours of analyst labelling effort",
      "Evaluated RAG performance on the department's context retrieval tool using LLM-as-a-judge methodology (Atomic Facts + Context Retrieval), surfacing actionable gaps in retrieval quality",
    ],
  },
  {
    id: 4,
    role: "Machine Learning / Data Engineer Intern",
    company: "Temasek Holdings",
    company_logo: TemasekCompanyLogo,
    start_date: "Aug 2025",
    end_date: "Dec 2025",
    description: [
      "Designed and shipped 2 production LLM tools serving ~1,000 internal users: a slide-generation tool (~700 users) and a financial metrics retrieval tool (~300 users) querying EV, EBITDA, and P/E ratios from Snowflake via dynamic SQL generation",
      "Reduced metadata extraction latency by more than 50% (20s to less than 10s) through prompt decomposition and async processing, improving responsiveness for production workloads",
      "Benchmarked 3 semantic retrieval systems (OpenAI File Search, Snowflake Cortex, Azure AI Search) across latency, Recall@5, and cost, producing a decision framework for production adoption",
      "Built a Neo4j knowledge graph POC to model entity relationships and enable multi-hop document retrieval",
    ],
  },
  {
    id: 3,
    role: "Data Science Intern",
    company: "DBS Bank",
    company_logo: DBSCompanyLogo,
    start_date: "May 2025",
    end_date: "Aug 2025",
    description: [
      "Built LLM-based evaluation pipelines to audit call centre transcripts against regulatory compliance guidelines at scale (thousands of transcripts), achieving more than 95% agreement with human reviewers and reducing manual audit burden",
      "Engineered 3 structured prompt workflows for Claude and Gemini, iterating on evaluation rubrics and negative sampling to improve recall on non-compliant transcript detection",
      "Conducted multimodal Speech-to-Text experiments with Gemini to improve upstream transcript quality, reducing transcription error rate for downstream NLP evaluation pipelines",
    ],
  },
  {
    id: 2,
    role: "Business Analyst Intern",
    company: "Shopee",
    company_logo: ShopeeCompanyLogo,
    start_date: "Jan 2025",
    end_date: "Apr 2025",
    description: [
      "Engineered complex SQL queries for downstream data dashboards using window functions and CTEs",
      "Created a text similarity scoring based algorithm to detect similar product names",
    ],
  },
  {
    id: 1,
    role: "Data Scientist Intern",
    company: "SATS Ltd",
    company_logo: SATSCompanyLogo,
    start_date: "Aug 2024",
    end_date: "Dec 2024",
    description: [
      "Fine-tuned a DeBERTa-based text classification model to categorise operational text across 10 classes, achieving 85% accuracy on an imbalanced production dataset",
      "Engineered an end-to-end baggage allocation optimisation system using Genetic Algorithms in Python, handling 10+ hard and soft constraints across hundreds of bags per flight and reducing manual planning time by >50%",
      "Built Azure-based document digitalisation pipelines (Databricks, Blob Storage, Logic Apps), eliminating paper-based processes entirely and reducing operational costs by 20%",
    ],
  },
];
