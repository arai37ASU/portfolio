export type Role = {
  title: string;
  organization: string;
  start: string; // "YYYY-MM"
  end?: string; // "YYYY-MM", or leave out for a current role
  mode?: "Remote" | "On-site";
  summary?: string;
};

// Titles and dates are exactly as on LinkedIn. The list is sorted when shown, so order here doesn't matter.
export const roles: Role[] = [
  {
    title: "Learning Experience Design Assistant",
    organization: "Learning and Teaching Hub, ASU",
    start: "2026-05",
    mode: "Remote",
    summary:
      "Support the development and upkeep of digital course content used by 300+ students and faculty, including quality and accessibility checks across 100+ course assets.",
  },
  {
    title: "Administrative & Technical Operations Lead",
    organization: "Engineering Technical Services, ASU",
    start: "2025-08",
    mode: "On-site",
    summary:
      "Coordinate service requests, purchasing and reporting across ServiceNow and Workday for 500+ faculty, staff and students, and write Python automation for repetitive tasks.",
  },
  {
    title: "Frontend Developer Intern",
    organization: "JobQue.ai, Qualaces",
    start: "2025-08",
    end: "2026-05",
    mode: "Remote",
    summary: "Built and refined 15+ React components and integrated Firebase and AWS-backed APIs, working in weekly sprints with 5+ developers.",
  },
  {
    title: "Business Operations & Data Analyst",
    organization: "School of Electrical, Computer and Energy Engineering (ECEE), ASU",
    start: "2025-02",
    end: "2026-05",
    mode: "On-site",
    summary: "Supported financial documentation, resource requests and data management, coordinating operations across multiple teams.",
  },
  {
    title: "Technical Services Operations Analyst",
    organization: "Engineering Technical Services, ASU",
    start: "2025-05",
    end: "2025-08",
    mode: "On-site",
    summary:
      "Kept business processes running during limited staffing, supporting 200+ faculty, staff, students and vendors and tracking 150+ purchasing and travel transactions.",
  },
  {
    title: "Section Leader",
    organization: "Arizona State University",
    start: "2024-08",
    end: "2025-05",
    mode: "On-site",
    summary: "Led weekly ASU 101 sessions for 100+ first-year engineering students.",
  },
  {
    title: "E2 Camp Counselor",
    organization: "Arizona State University",
    start: "2024-07",
    end: "2024-08",
  },
];

export const education: { period: string; degree: string; school: string; detail: string }[] = [
  {
    period: "May 2026 – Dec 2027",
    degree: "M.S. Computer Science",
    school: "Ira A. Fulton Schools of Engineering, ASU",
    detail: "4.0 GPA so far.",
  },
  {
    period: "Aug 2022 – May 2026",
    degree: "B.S. Computer Science, minor in Data Science",
    school: "Ira A. Fulton Schools of Engineering, ASU",
    detail: "3.79 GPA.",
  },
];
