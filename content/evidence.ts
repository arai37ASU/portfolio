export type Entry = {
  term: string;
  where: string;
  href: string;
};

const repo = "https://github.com/arai37ASU/opspilot-ai";
const code = (path: string, kind: "tree" | "blob" = "tree") => `${repo}/${kind}/main/${path}`;

// A skill only goes here with a link to where it was used. Keep the list alphabetical.
export const evidence: Entry[] = [
  { term: "Accessibility review", where: "course materials at the Learning and Teaching Hub", href: "/#record" },
  { term: "AWS-backed APIs", where: "the JobQue.ai frontend", href: "/work/jobque-ai/" },
  { term: "Claude API", where: "explanations checked against verified numbers", href: code("src/opspilot/ai") },
  { term: "Data quality checks", where: "SQL rules with a command-line runner", href: code("sql/checks/data_quality.sql", "blob") },
  { term: "Docker", where: "the OpsPilot API image", href: code("Dockerfile", "blob") },
  { term: "FastAPI", where: "scoring and metrics service", href: code("src/opspilot/api") },
  { term: "Feature engineering", where: "a leakage-safe view in SQL", href: code("sql/features/ticket_features.sql", "blob") },
  { term: "Firebase", where: "the JobQue.ai frontend", href: "/work/jobque-ai/" },
  { term: "JavaScript", where: "the OpsPilot dashboard, by hand", href: code("src/opspilot/api/static/js") },
  { term: "Model evaluation", where: "time-based folds and a model card", href: code("docs/model_card.md", "blob") },
  { term: "Next.js", where: "this site", href: "/#contact" },
  { term: "PostgreSQL", where: "schema, constraints and loader", href: code("sql/schema") },
  { term: "Python", where: "generator, pipeline, model, API", href: code("src/opspilot") },
  { term: "R", where: "the gender pay gap study", href: "/work/gender-pay-gap/" },
  { term: "React", where: "15+ components at JobQue.ai, and this site", href: "/work/jobque-ai/" },
  { term: "scikit-learn", where: "the OpsPilot model pipeline", href: code("src/opspilot/modeling") },
  { term: "ServiceNow", where: "request coordination at ASU", href: "/#record" },
  { term: "SQL analysis", where: "nine business questions", href: code("sql/analysis") },
  { term: "Tableau", where: "dashboards for the COVID-19 study", href: "/work/covid-analysis/" },
  { term: "Tailwind CSS", where: "this site", href: "/#contact" },
  { term: "TypeScript", where: "this site", href: "/#contact" },
  { term: "Workday", where: "purchasing and reporting at ASU", href: "/#record" },
  { term: "XGBoost", where: "the SLA breach risk model", href: code("src/opspilot/modeling") },
];
