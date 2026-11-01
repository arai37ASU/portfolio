import type { Filled } from "./types";

export const deansList = ["Fall 23", "Spring 24", "Spring 25", "Fall 25", "Spring 26"];

export const scholarship = "Fulton Schools Graduate Scholarship";

export const involvement = [
  { when: "Since December 2023", what: "Fulton Ambassador, guiding 50+ new and prospective students a year" },
  { when: "Since February 2024", what: "General Member Board, Society of Women Engineers" },
  { when: "Member", what: "Women in Computer Science at ASU, and Pitchfork Pantry" },
];

export const painting: { text: string; image: Filled } = {
  text: "Painting is how I make something with no brief and no tests. It's the part of my week that's only about colour.",
  image: { pending: "a photo of one of your paintings" },
};

export const travel = {
  text: "I like arriving somewhere new, and learning how a place and its people work.",
  image: {
    src: "/images/travel-coast.jpg",
    alt: "The open sea under a bank of cloud, seen from a high window, with waves breaking near the shore.",
    width: 624,
    height: 580,
  },
};
