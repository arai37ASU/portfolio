import type { Filled } from "./types";

export type ProjectImage = {
  src: string;
  alt: string;
  width: number;
  height: number;
};

export type Project = {
  slug: string;
  name: string;
  accent?: string; // the part of the name set in italic champagne
  tag: string;
  summary: string;
  label: { term: string; value: string }[];
  problem: Filled;
  approach: Filled;
  decisions: { title: string; body: string }[];
  // Each result is a claim with the conditions that make it true, shown by Show the work.
  results: { claim: string; detail: string; note: string }[];
  limits: Filled;
  links: { label: string; href: string }[];
  cover?: ProjectImage;
  needsScreens?: boolean; // shows a marker where screens should go
  study?: boolean; // a smaller data study, listed apart from the main case files
  gallery: (ProjectImage & { caption: string })[];
};

const github = "https://github.com/arai37ASU";
const repo = `${github}/opspilot-ai`;

export const projects: Project[] = [
  {
    slug: "opspilot-ai",
    name: "OpsPilot",
    accent: "AI",
    tag: "Case file, 2026",
    summary: "Predicting which service tickets will miss their deadline, at the moment they're created.",
    label: [
      { term: "Medium", value: "Python, PostgreSQL, XGBoost, FastAPI, Docker, JavaScript, Claude API" },
      { term: "Dimensions", value: "34,426 training tickets, 11,747 test tickets" },
      { term: "Provenance", value: "Synthetic university IT service desk, reproducible from a seed" },
      { term: "Status", value: "Running locally. Not yet deployed." },
    ],
    problem:
      "A missed deadline is usually discovered after the fact. A service-desk lead needs to know which new ticket to look at first, while there's still time to reassign it, escalate it or call the requester.",
    approach:
      "I generated a reproducible service desk, loaded it into PostgreSQL with constraints and SQL data-quality checks, and compared baselines, logistic regression, random forest and XGBoost. The result runs behind a FastAPI service with a hand-built dashboard, in Docker.",
    decisions: [
      {
        title: "Use only what's known at creation",
        body: "Reassignments and reopens would improve the score and ruin the point of it. The feature view excludes anything that arrives after a ticket is created.",
      },
      {
        title: "Score the test period once",
        body: "The model, its settings and its threshold were all chosen on three time-ordered validation folds. The test period was touched a single time.",
      },
      {
        title: "Set the threshold by capacity",
        body: "A desk can only review so many tickets. The threshold flags about 10%, an assumed capacity, and a real desk should pick its own point on the curve.",
      },
      {
        title: "Let code own the numbers",
        body: "Claude writes the plain-language explanation and nothing else. Code fills in the risk and the reasons, and a draft stating an unsupported number is rejected.",
      },
    ],
    results: [
      {
        claim: "Average precision of 0.680",
        detail: " on 11,747 held-out tickets, against 0.157 for no information.",
        note: "95% interval 0.661 to 0.699. A rule using the issue type's recent breach rate reached 0.313.",
      },
      {
        claim: "71.3% of flags were real",
        detail: " at the threshold, and those flags reached 46.0% of the tickets that breached.",
        note: "10.1% of tickets were flagged, close to the 10% capacity set on validation.",
      },
      {
        claim: "The probabilities mean what they say",
        detail: ", so risk can be shown to a lead as a percentage.",
        note: "Expected calibration error 0.005 on the test period.",
      },
    ],
    limits:
      "It flagged 1,189 tickets and 848 of them breached, but it missed 995 others that did. The tickets are synthetic, so these figures show the method recovers simulated patterns and say nothing about a real desk. It's a prompt to look at a ticket, and it should never be used to judge a team or an agent.",
    links: [
      { label: "Code", href: repo },
      { label: "Model card", href: `${repo}/blob/main/docs/model_card.md` },
    ],
    cover: {
      src: "/images/opspilot-simulator.jpg",
      alt: "The OpsPilot risk simulator, showing a ticket's 98% chance of missing its deadline, the reasons, and its risk across the day.",
      width: 1440,
      height: 1320,
    },
    gallery: [
      {
        src: "/images/opspilot-incidents.jpg",
        alt: "Incident radar: two years of daily ticket volume with suspected incidents marked.",
        width: 1440,
        height: 1060,
        caption: "Incident radar. Two years of daily volume, with suspected incidents marked.",
      },
      {
        src: "/images/opspilot-model.jpg",
        alt: "The model page: precision, recall and outcomes on the held-out test tickets.",
        width: 1440,
        height: 1130,
        caption: "The model page. Precision, recall and outcomes on the held-out tickets.",
      },
      {
        src: "/images/opspilot-overview.jpg",
        alt: "Overview: breach rate, ticket volume and breach rate over time.",
        width: 1440,
        height: 960,
        caption: "Overview. Breach rate and ticket volume over time.",
      },
    ],
  },
  {
    slug: "jobque-ai",
    name: "JobQue",
    accent: ".ai",
    tag: "Internship and capstone, Aug 2025 to May 2026",
    summary: "Frontend work on a product's workflows, navigation and forms, as an intern with Qualaces.",
    needsScreens: true,
    label: [
      { term: "Medium", value: "React, JavaScript, HTML and CSS, Firebase, REST and AWS-backed APIs" },
      { term: "Dimensions", value: "15+ components, 20+ issues resolved, 5+ developers" },
      { term: "Provenance", value: "Frontend Developer Intern, Qualaces, remote" },
      { term: "Status", value: "Internship complete" },
    ],
    problem: { pending: "what JobQue.ai does and who it's for" },
    approach:
      "I worked with developers and sponsor stakeholders in weekly sprints, turning product requirements into features and carrying them through implementation, code review and testing in GitHub.",
    decisions: [],
    results: [
      {
        claim: "15+ React components",
        detail: " built and refined across responsive workflows, navigation, forms and product interactions.",
        note: "From my LinkedIn record of the internship.",
      },
      {
        claim: "20+ issues resolved",
        detail: " across UI, usability and integration, through testing, debugging and code refinement.",
        note: "From my LinkedIn record of the internship.",
      },
    ],
    limits: { pending: "what you'd do differently, or what you'd want to fix next" },
    links: [],
    gallery: [],
  },
  {
    slug: "covid-analysis",
    name: "COVID-19",
    accent: "in numbers",
    tag: "Data study",
    study: true,
    summary: "Exploring global cases, deaths and vaccination progress in SQL, then building Tableau dashboards on the results.",
    label: [
      { term: "Medium", value: "SQL (joins, CTEs, aggregations, window functions), Tableau" },
      { term: "Dimensions", value: "Global, country-level data across linked tables" },
      { term: "Provenance", value: "Public COVID-19 case, death and vaccination data" },
      { term: "Status", value: "Complete, with queries on GitHub" },
    ],
    problem:
      "In a public health crisis, decision-makers need to see how infection and death rates differ between countries, which regions were hit hardest, and how vaccination changed the picture.",
    approach:
      "I aggregated cases and deaths at global and country level, calculated infection rates and death percentages relative to population, tracked vaccination over time, and created views designed to feed Tableau dashboards.",
    decisions: [],
    results: [
      {
        claim: "Impact looked different per person",
        detail: ". Adjusting for population changed how regions compared with one another.",
        note: "From the project's written findings.",
      },
      {
        claim: "Some countries were hit far harder",
        detail: " than others, with disproportionately high infection or death rates.",
        note: "From the project's written findings.",
      },
    ],
    limits:
      "This is exploratory work on aggregated public data. It shows how the trends moved, and it doesn't establish why.",
    links: [{ label: "Code", href: `${github}/COVID-Analysis` }],
    gallery: [],
  },
  {
    slug: "gender-pay-gap",
    name: "Gender Pay",
    accent: "Gap",
    tag: "Data study",
    study: true,
    summary: "How pay differences shift with education, job title, seniority, performance and bonuses.",
    label: [
      { term: "Medium", value: "R, dplyr, tidyr, readr, ggplot2, plotly" },
      { term: "Dimensions", value: "About 1,000 employee records" },
      { term: "Provenance", value: "Glassdoor Gender Pay Gap dataset, via Kaggle" },
      { term: "Status", value: "Complete, with analysis on GitHub" },
    ],
    problem:
      "A single headline pay gap hides where the difference actually sits. This study asks whether education narrows it, how seniority and performance affect it, and whether bonuses are shared equitably.",
    approach:
      "I removed incomplete records, filtered base-pay outliers by Z-score, and derived total compensation from base pay and bonus. I then compared pay across education, job title, department, seniority and performance in R.",
    decisions: [],
    results: [
      {
        claim: "The gap widened at advanced degrees",
        detail: ", especially at PhD level, even though pay rose with education for both genders.",
        note: "From the project's written findings.",
      },
      {
        claim: "Similar ratings didn't mean similar pay",
        detail: ". At comparable seniority and performance, women often received lower total compensation.",
        note: "From the project's written findings.",
      },
    ],
    limits:
      "The data is self-reported, so it may carry bias, and this is correlation, not causation. It has no multi-year trends, and it leaves out factors like negotiation, career breaks and cost of living.",
    links: [{ label: "Code", href: `${github}/Gender-Pay-Gap-Analysis` }],
    gallery: [],
  },
];

export const planned = "QuantStream Intelligence";

export function fullName(project: Project) {
  if (!project.accent) return project.name;
  return project.accent.startsWith(".") ? `${project.name}${project.accent}` : `${project.name} ${project.accent}`;
}

export function nextProject(slug: string) {
  const index = projects.findIndex((project) => project.slug === slug);
  return projects[(index + 1) % projects.length];
}
