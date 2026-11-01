import { site } from "./site";

export type Project = {
  name: string;
  medium: string;
  dimensions: string;
  provenance: string;
  status: string;
};

export const opspilot: Project = {
  name: "OpsPilot AI",
  medium: "Python, PostgreSQL, XGBoost, FastAPI, Docker, JavaScript, Claude API",
  dimensions: "34,426 training tickets, 11,747 test tickets",
  provenance: "Synthetic university IT service desk, reproducible from a seed",
  status: "Running locally. Not yet deployed.",
};

export const opspilotLinks = {
  code: site.opspilotRepo,
  modelCard: `${site.opspilotRepo}/blob/main/docs/model_card.md`,
};
