import type { ProjectImage } from "./projects";

// The bridge between the professional sections and "Away from the keyboard".
// Each line is a list of pieces; marked pieces get a drawn underline.
export const interlude: { text: string; mark?: boolean }[][] = [
  [{ text: "Five semesters", mark: true }, { text: " on the Dean's List, and a " }, { text: "Fulton Schools Graduate Scholarship", mark: true }, { text: "." }],
  [{ text: "Since 2024, a seat on the " }, { text: "General Member Board", mark: true }, { text: " of the Society of Women Engineers." }],
  [{ text: "Since 2023, a " }, { text: "Fulton Ambassador", mark: true }, { text: " for the engineering school." }],
];

// To add a photo: put the file in public/images, then replace null with
// { src: "/images/your-photo.jpg", alt: "What the photo shows", width: 1200, height: 1500 }
export const interests: { title: string; plate: string; text: string; ratio: string; image: ProjectImage | null }[] = [
  {
    title: "Painting",
    plate: "Painting",
    text: "Painting is how I make something with no brief and no tests. It's the part of my week that's only about colour.",
    ratio: "4 / 5",
    image: null,
  },
  {
    title: "Traveling",
    plate: "Traveling",
    text: "I like arriving somewhere new, and learning how a place and its people work.",
    ratio: "4 / 3",
    image: null,
  },
  {
    title: "Volunteering & Community Service",
    plate: "Volunteering",
    text: "I like giving my time close to home, from Pitchfork Pantry to helping new students find their way around ASU.",
    ratio: "1 / 1",
    image: null,
  },
];
