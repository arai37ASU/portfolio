export type Entry = {
  term: string;
  where: string;
  href: string;
};

const repo = "https://github.com/arai37ASU/opspilot-ai";
const code = (path: string, kind: "tree" | "blob" = "tree") => `${repo}/${kind}/main/${path}`;

const github = "https://github.com/arai37ASU";

// A skill only goes here with a link to where it was used. Keep the list alphabetical.
export const evidence: Entry[] = [
  { term: "Accessibility review", where: "course materials at the Learning and Teaching Hub", href: "/#record" },
  { term: "Airflow", where: "scheduling and retries in QuantStream", href: `${github}/QuantStream/tree/main/orchestration` },
  { term: "AWS infrastructure design", where: "QuantStream, written and tested but not deployed", href: `${github}/QuantStream/tree/main/infra/terraform` },
  { term: "AWS-backed APIs", where: "the JobQue.ai frontend", href: "/work/jobque-ai/" },
  { term: "Budget and variance reporting", where: "the Budget Tracker", href: `${github}/budget-tracker/tree/main/src` },
  { term: "Data pipelines", where: "daily market data in QuantStream", href: "/work/quantstream/" },
  { term: "Data quality checks", where: "SQL rules with a command-line runner", href: code("sql/checks/data_quality.sql", "blob") },
  { term: "Data visualization", where: "an interactive dashboard in Plotly", href: "/work/operations-intelligence/" },
  { term: "Docker", where: "the OpsPilot API image", href: code("Dockerfile", "blob") },
  { term: "Exploratory data analysis", where: "OpsPilot notebooks", href: code("notebooks") },
  { term: "FAISS", where: "vector search in LearnAssist AI", href: `${github}/learnassist-ai/blob/main/learnassist/vector_store.py` },
  { term: "FastAPI", where: "scoring and metrics service", href: code("src/opspilot/api") },
  { term: "Feature engineering", where: "a leakage-safe view in SQL", href: code("sql/features/ticket_features.sql", "blob") },
  { term: "Firebase", where: "the JobQue.ai frontend", href: "/work/jobque-ai/" },
  { term: "GitHub Actions", where: "tests on every push to QuantStream", href: `${github}/QuantStream/blob/main/.github/workflows/ci.yml` },
  { term: "Hypothesis testing", where: "supplier alerts in Operations Intelligence", href: "/work/operations-intelligence/" },
  { term: "JavaScript", where: "the OpsPilot dashboard, by hand", href: code("src/opspilot/api/static/js") },
  { term: "LLM evaluation", where: "a fixed question set for LearnAssist AI", href: `${github}/learnassist-ai/blob/main/docs/evaluation.md` },
  { term: "LLM integration", where: "explanations checked against verified numbers", href: code("src/opspilot/ai") },
  { term: "Model Context Protocol", where: "the LearnAssist AI server", href: `${github}/learnassist-ai/blob/main/learnassist/mcp_server.py` },
  { term: "Model evaluation", where: "time-based folds and a model card", href: code("docs/model_card.md", "blob") },
  { term: "Next.js", where: "this site", href: "/#contact" },
  { term: "pandas", where: "OpsPilot analysis and modeling", href: code("src/opspilot") },
  { term: "PostgreSQL", where: "schema, constraints and loader", href: code("sql/schema") },
  { term: "Python", where: "generator, pipeline, model, API", href: code("src/opspilot") },
  { term: "PyTorch", where: "GPUInsight benchmarks", href: `${github}/gpuinsight/tree/main/src/gpuinsight/benchmarks` },
  { term: "R", where: "the gender pay gap study", href: "/work/gender-pay-gap/" },
  { term: "React", where: "15+ components at JobQue.ai, and this site", href: "/work/jobque-ai/" },
  { term: "Regression analysis", where: "price premiums in Operations Intelligence", href: "/work/operations-intelligence/" },
  { term: "Retrieval-augmented generation", where: "cited answers in LearnAssist AI", href: `${github}/learnassist-ai/blob/main/learnassist/rag.py` },
  { term: "scikit-learn", where: "the OpsPilot model pipeline", href: code("src/opspilot/modeling") },
  { term: "ServiceNow", where: "request coordination at ASU", href: "/#record" },
  { term: "SQL analysis", where: "nine business questions", href: code("sql/analysis") },
  { term: "Streamlit", where: "the GPUInsight dashboard", href: `${github}/gpuinsight/tree/main/dashboard` },
  { term: "Tailwind CSS", where: "this site", href: "/#contact" },
  { term: "Terraform", where: "the QuantStream AWS setup", href: `${github}/QuantStream/tree/main/infra/terraform` },
  { term: "TimescaleDB", where: "price history in QuantStream", href: `${github}/QuantStream/blob/main/sql/schema.sql` },
  { term: "TypeScript", where: "this site", href: "/#contact" },
  { term: "Workday", where: "purchasing and reporting at ASU", href: "/#record" },
  { term: "XGBoost", where: "the SLA breach risk model", href: code("src/opspilot/modeling") },
];
