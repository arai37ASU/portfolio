import type { Filled } from "./types";

export const site = {
  name: "Anshika Rai",
  description:
    "Anshika Rai is a Computer Science master's student at Arizona State University who builds software and machine learning systems.",
  degree: "M.S. Computer Science, Arizona State University",
  lede: "I build software and machine learning systems. At ASU, I also lead administrative and technical operations for Engineering Technical Services.",
  personal:
    "My favourite problems are practical ones, like working out which support ticket needs attention first. Away from the keyboard, I paint and travel.",
  openTo: "Open to software engineering and ML roles",
  portrait: {
    src: "/images/anshika-portrait.jpg",
    alt: "Anshika Rai, in glasses and a striped shirt, smiling beside a window overlooking the sea.",
    width: 944,
    height: 1180,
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
