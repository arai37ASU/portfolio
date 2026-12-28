import type { ProjectImage } from "./projects";

// The bridge between the professional sections and "Away from the keyboard".
// Each line is a list of pieces; marked pieces get a drawn underline.
export const interlude: { text: string; mark?: boolean }[][] = [
  [{ text: "Five semesters", mark: true }, { text: " on the Dean's List, and a " }, { text: "Fulton Schools Graduate Scholarship", mark: true }, { text: "." }],
  [{ text: "Since 2024, a seat on the " }, { text: "General Member Board", mark: true }, { text: " of the Society of Women Engineers." }],
  [{ text: "Since 2023, a " }, { text: "Fulton Ambassador", mark: true }, { text: " for the engineering school." }],
];

export type StackPhoto = ProjectImage & {
  focus?: string; // which part stays in view when a wide photo is cropped to a card, as in "92% 50%"
};

// Each section shows its photos as a stack of cards, first one on top.
// To add a photo: put the file in public/images, then add it to the list.
export const interests: { title: string; plate: string; text: string; photos: StackPhoto[] }[] = [
  {
    title: "Painting",
    plate: "Painting",
    text: "Painting is how I make something with no brief and no tests. It's the part of my week that's only about colour.",
    photos: [
      {
        src: "/images/painting-carnations-one.jpg",
        alt: "A small painting of pink and purple carnations tied with a lace bow, in an ornate gold oval frame.",
        width: 429,
        height: 572,
      },
      {
        src: "/images/painting-carnations-two.jpg",
        alt: "A second small painting of pink and purple carnations tied with a lace bow, in an ornate gold oval frame.",
        width: 429,
        height: 572,
      },
    ],
  },
  {
    title: "Traveling",
    plate: "Traveling",
    text: "I like arriving somewhere new, and learning how a place and its people work.",
    photos: [
      {
        src: "/images/travel-temple.jpg",
        alt: "A Buddhist temple courtyard with a carved stone wall, a blue-roofed shrine and striped flags under a bright sky.",
        width: 1600,
        height: 1066,
        focus: "92% 50%",
      },
      {
        src: "/images/travel-rocks.jpg",
        alt: "Anshika in sunglasses, making a peace sign on a narrow path between tall rock walls.",
        width: 724,
        height: 965,
      },
      {
        src: "/images/travel-coast.jpg",
        alt: "A city coastline at night from high up, with lit towers beside dark waves.",
        width: 576,
        height: 768,
      },
      {
        src: "/images/travel-stupa.jpg",
        alt: "A white stupa with two bronze statues in front and a glass tower behind it.",
        width: 360,
        height: 480,
      },
    ],
  },
  {
    title: "Volunteering & Community Service",
    plate: "Volunteering",
    text: "I like giving my time close to home, from Pitchfork Pantry to helping new students find their way around ASU.",
    photos: [],
  },
];
