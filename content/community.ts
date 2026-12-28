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
      {
        src: "/images/painting-cherry-hand.jpg",
        alt: "A ceramic hand painted pink with small cherries and the letter A, beside paints and a brush.",
        width: 900,
        height: 1200,
      },
      {
        src: "/images/painting-ceramics.jpg",
        alt: "Painted ceramics on white paper: a red spotted mushroom and two hand-shaped dishes covered in hearts and flowers.",
        width: 540,
        height: 720,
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
      {
        src: "/images/travel-canyon-rail.jpg",
        alt: "Anshika from behind, looking out over a wide red canyon under big clouds.",
        width: 768,
        height: 1024,
      },
      {
        src: "/images/travel-bay.jpg",
        alt: "A brick clock tower above rooftops, with a sailboat crossing a grey bay.",
        width: 768,
        height: 1024,
      },
      {
        src: "/images/travel-redwoods.jpg",
        alt: "Looking straight up at tall redwood trees, with sunlight through the branches.",
        width: 768,
        height: 1024,
      },
      {
        src: "/images/travel-observatory.jpg",
        alt: "Griffith Observatory, white with a dark dome, under a deep blue sky.",
        width: 900,
        height: 1200,
      },
      {
        src: "/images/travel-hillside.jpg",
        alt: "A steep, winding street lined with pink hydrangeas, with cars coming down the bends.",
        width: 768,
        height: 1024,
      },
      {
        src: "/images/travel-square.jpg",
        alt: "The Ghirardelli Square sign in large red and white letters.",
        width: 1024,
        height: 768,
        focus: "35% 50%",
      },
      {
        src: "/images/travel-canyon.jpg",
        alt: "Layered red canyon walls with cloud shadows moving across them.",
        width: 360,
        height: 480,
      },
    ],
  },
  {
    title: "Volunteering & Community Service",
    plate: "Volunteering",
    text: "I like giving my time close to home, from Pitchfork Pantry to helping new students find their way around ASU.",
    photos: [
      {
        src: "/images/volunteering-table.jpg",
        alt: "Anshika in a Fulton Ambassadors polo at an ASU Engineering table.",
        width: 1024,
        height: 768,
        focus: "2% 50%",
      },
      {
        src: "/images/volunteering-hall.jpg",
        alt: "Students at tables in a large gym, seen from behind a table of foam pitchforks and sunglasses.",
        width: 768,
        height: 1024,
      },
      {
        src: "/images/volunteering-books.jpg",
        alt: "Anshika in an ASU Engineering name badge, in front of a bookshelf backdrop.",
        width: 1024,
        height: 768,
        focus: "64% 50%",
      },
      {
        src: "/images/volunteering-archery.jpg",
        alt: "A group watching archery targets under tall pine trees.",
        width: 360,
        height: 480,
      },
      {
        src: "/images/volunteering-evening.jpg",
        alt: "Anshika in a Fulton Ambassadors polo beside a table of giveaways.",
        width: 1024,
        height: 768,
        focus: "19% 50%",
      },
      {
        src: "/images/volunteering-rocks.jpg",
        alt: "Two people in matching black shirts climbing down smooth boulders by a pool.",
        width: 360,
        height: 480,
      },
      {
        src: "/images/volunteering-camp.jpg",
        alt: "A group in ASU shirts outdoors, with pine trees and hills behind them.",
        width: 480,
        height: 360,
        focus: "0% 50%",
      },
    ],
  },
  {
    title: "Matcha",
    plate: "Matcha",
    text: "I know it's a trend, but I think I'm addicted. It's the only drink I have.",
    photos: [],
  },
];
