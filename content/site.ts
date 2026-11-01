import type { Filled } from "./types";

export const site = {
  name: "Anshika Rai",
  description:
    "Anshika Rai is a Computer Science master's student at Arizona State University who builds software and machine learning systems.",
  intro: "I'm a Computer Science graduate student at Arizona State, working across AI, data science and software.",
  aside: "I'm happiest with a messy real-world problem and a dataset to argue with.",
  openTo: "Open to software engineering and ML roles",
  portrait: {
    src: "/images/anshika-portrait.jpg",
    alt: "Portrait of Anshika Rai, smiling, in glasses, a black blazer and a burgundy top.",
    width: 1140,
    height: 1426,
  },
  linkedin: "https://www.linkedin.com/in/anshika-rai/",
  github: "https://github.com/arai37ASU",
  email: "arai37@asu.edu",
  resume: { pending: "résumé PDF" } as Filled,
};

// Words are lit one at a time on scroll. Figures are set apart in the display face.
export const statement: { text?: string; figure?: string }[] = [
  { text: "I keep technical operations moving for an engineering school: " },
  { figure: "500+" },
  { text: " faculty, staff and students, " },
  { figure: "200+" },
  { text: " requests a year, " },
  { figure: "$100K+" },
  { text: " in purchasing to reconcile. Alongside it, I build software for the same kind of problem." },
];
