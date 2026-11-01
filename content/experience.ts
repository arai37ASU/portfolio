import type { Filled } from "./types";

export type Role = {
  title: Filled;
  organization: Filled;
  dates: Filled;
  scope: string;
  mine: Filled;
  changed: Filled;
  learned: Filled;
};

export const roles: Role[] = [
  {
    title: { pending: "job title" },
    organization: "Arizona State University",
    dates: { pending: "dates" },
    scope: "Technical and administrative operations",
    mine: { pending: "what you were responsible for" },
    changed: { pending: "what changed because of you" },
    learned: { pending: "what you took from it" },
  },
  {
    title: "Frontend development intern",
    organization: { pending: "company" },
    dates: { pending: "dates" },
    scope: "Frontend development",
    mine: { pending: "what you built" },
    changed: { pending: "what shipped" },
    learned: { pending: "what you took from it" },
  },
];
