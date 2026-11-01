import { site } from "./site";

export type Entry = {
  term: string;
  where: string;
  href: string;
};

const repo = (path: string, kind: "tree" | "blob" = "tree") => `${site.opspilotRepo}/${kind}/main/${path}`;

// A skill only goes here with a link to where it was used. Keep the list alphabetical.
export const evidence: Entry[] = [
  { term: "Claude API", where: "explanations checked against verified numbers", href: repo("src/opspilot/ai") },
  { term: "Data quality checks", where: "SQL rules with a command-line runner", href: repo("sql/checks/data_quality.sql", "blob") },
  { term: "Docker", where: "the OpsPilot API image", href: repo("Dockerfile", "blob") },
  { term: "FastAPI", where: "scoring and metrics service", href: repo("src/opspilot/api") },
  { term: "Feature engineering", where: "a leakage-safe view in SQL", href: repo("sql/features/ticket_features.sql", "blob") },
  { term: "JavaScript", where: "a hand-built dashboard", href: repo("src/opspilot/api/static/js") },
  { term: "Model evaluation", where: "time-based folds and a model card", href: repo("docs/model_card.md", "blob") },
  { term: "Next.js, React", where: "this site", href: "#contact" },
  { term: "PostgreSQL", where: "schema, constraints and loader", href: repo("sql/schema") },
  { term: "Python", where: "generator, pipeline, model, API", href: repo("src/opspilot") },
  { term: "scikit-learn", where: "the OpsPilot model pipeline", href: repo("src/opspilot/modeling") },
  { term: "SQL analysis", where: "nine business questions", href: repo("sql/analysis") },
  { term: "Tailwind CSS", where: "this site", href: "#contact" },
  { term: "TypeScript", where: "this site", href: "#contact" },
  { term: "XGBoost", where: "SLA breach risk model", href: repo("src/opspilot/modeling") },
];
