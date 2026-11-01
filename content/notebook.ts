import type { Filled } from "./types";

export type NotebookEntry = {
  status: "Asking" | "Testing" | "Written";
  question: Filled;
  context: Filled;
};

export const notebook: NotebookEntry[] = [
  {
    status: "Testing",
    question: "Can a language model explain a prediction without getting to touch the numbers?",
    context:
      "In OpsPilot, code fills in every figure and the model only writes the wording. A draft that states an unsupported number is rejected.",
  },
  {
    status: "Asking",
    question: "Where does PostgreSQL stop being enough?",
    context: "A planned scale study: rebuild the OpsPilot features in PySpark on a much larger dataset and measure.",
  },
  {
    status: "Asking",
    question: { pending: "a research question you are following" },
    context: { pending: "course, lab or reading behind it" },
  },
];
