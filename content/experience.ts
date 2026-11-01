export type Role = {
  period: string;
  title: string;
  organization: string;
  summary?: string;
};

// Most recent first. Wording is mine, facts come from the LinkedIn record.
export const roles: Role[] = [
  {
    period: "2025 to now",
    title: "Administrative & Technical Operations Lead",
    organization: "Engineering Technical Services, ASU",
    summary: "Requests, purchasing and reporting across ServiceNow and Workday, plus Python automation for the repetitive parts.",
  },
  {
    period: "2026 to now",
    title: "Learning Experience Design Assistant",
    organization: "Learning and Teaching Hub, ASU",
    summary: "Quality and accessibility checks on 100+ course assets used by 300+ students and faculty.",
  },
  {
    period: "2025 to 2026",
    title: "Frontend Developer Intern",
    organization: "JobQue.ai, Qualaces",
    summary: "React, Firebase and AWS-backed APIs, from sprint planning through testing.",
  },
  {
    period: "2025 to 2026",
    title: "Business Operations & Reporting Aide",
    organization: "School of Electrical, Computer and Energy Engineering, ASU",
    summary: "Financial documentation and structured records that gave leadership a clearer view of the work.",
  },
  {
    period: "2025",
    title: "Office OHR Aide",
    organization: "Engineering Technical Services, ASU",
    summary: "The department's main day-to-day support during limited staffing, with 150+ transactions processed and tracked.",
  },
  {
    period: "2024 to 2025",
    title: "Section Leader",
    organization: "Arizona State University",
    summary: "Weekly ASU 101 sessions for 100+ first-year engineering students.",
  },
  {
    period: "2024",
    title: "E2 Camp Counselor",
    organization: "Arizona State University",
  },
];

export const education: { period: string; degree: string; school: string; detail: string }[] = [
  {
    period: "2026 to 2027",
    degree: "M.S. Computer Science",
    school: "Ira A. Fulton Schools of Engineering, ASU",
    detail: "4.0 GPA so far, finishing December 2027.",
  },
  {
    period: "2022 to 2026",
    degree: "B.S. Computer Science, minor in Data Science",
    school: "Ira A. Fulton Schools of Engineering, ASU",
    detail: "3.79 GPA.",
  },
];
