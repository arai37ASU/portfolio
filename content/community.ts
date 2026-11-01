import type { ProjectImage } from "./projects";

export const deansList = ["Fall 23", "Spring 24", "Spring 25", "Fall 25", "Spring 26"];

export const scholarship = "Fulton Schools Graduate Scholarship";

export const involvement = [
  { when: "Since December 2023", what: "Fulton Ambassador, guiding 50+ new and prospective students a year" },
  { when: "Since February 2024", what: "General Member Board, Society of Women Engineers" },
  { when: "Member", what: "Women in Computer Science at ASU, and Pitchfork Pantry" },
];

// To add a photo: put the file in public/images, then replace null with
// { src: "/images/your-photo.jpg", alt: "What the photo shows", width: 1200, height: 1500 }
export const interests: { title: string; text: string; ratio: string; image: ProjectImage | null }[] = [
  {
    title: "Painting",
    text: "Painting is how I make something with no brief and no tests. It's the part of my week that's only about colour.",
    ratio: "4 / 5",
    image: null,
  },
  {
    title: "Traveling",
    text: "I like arriving somewhere new, and learning how a place and its people work.",
    ratio: "4 / 3",
    image: null,
  },
];
