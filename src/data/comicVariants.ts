// Variant covers for comics on the Books page, grouped by issue.
// Images are reduced copies of the publishers' promotional covers, credited per issue.

export type VariantCover = { src: string; w: number; h: number; main?: boolean };
export type VariantSet = { id: string; issue: string; credit: string; source: string; covers: VariantCover[] };

export const variantSets: VariantSet[] = [
  {
    id: "absolute-batman",
    issue: "Absolute Batman #1 (2024)",
    credit: "Main cover by Nick Dragotta & Frank Martin. Variants by Wes Craig & Mike Spicer, Jim Lee, Scott Williams & Alex Sinclair and Mitch Gerads, plus a foil logo cover.",
    source: "https://bleedingcool.com/comics/absolute-batman-1-preview-bruce-wayne-goes-broke/",
    covers: [
      { src: "/variants/absolute-batman-1.webp", w: 760, h: 1168, main: true },
      { src: "/variants/absolute-batman-2.webp", w: 760, h: 1168 },
      { src: "/variants/absolute-batman-3.webp", w: 760, h: 1168 },
      { src: "/variants/absolute-batman-4.webp", w: 760, h: 1168 },
      { src: "/variants/absolute-batman-5.webp", w: 760, h: 1168 },
    ],
  },
  {
    id: "absolute-wonder-woman",
    issue: "Absolute Wonder Woman #1 (2024)",
    credit: "Main cover by Hayden Sherman & Jordie Bellaire. Variants by Jim Lee, Scott Williams & Alex Sinclair, Wes Craig & Mike Spicer, Jeff Dekal and Dan Panosian, plus a foil logo cover.",
    source: "https://bleedingcool.com/comics/absolute-wonder-woman-1-preview-amazon-unplugged/",
    covers: [
      { src: "/variants/absolute-wonder-woman-1.webp", w: 760, h: 1168, main: true },
      { src: "/variants/absolute-wonder-woman-2.webp", w: 760, h: 1168 },
      { src: "/variants/absolute-wonder-woman-3.webp", w: 760, h: 1168 },
      { src: "/variants/absolute-wonder-woman-4.webp", w: 760, h: 1168 },
      { src: "/variants/absolute-wonder-woman-5.webp", w: 760, h: 1168 },
    ],
  },
  {
    id: "absolute-martian-manhunter",
    issue: "Absolute Martian Manhunter #1 (2025)",
    credit: "Main cover by Javier Rodríguez. Variants by Guillem March, Marcos Martín, Rafael Albuquerque, David Aja and Daniel Warren Johnson & Mike Spicer, plus a foil logo cover.",
    source: "https://bleedingcool.com/comics/absolute-martian-manhunter-1-preview-alien-existential-crisis/",
    covers: [
      { src: "/variants/absolute-martian-manhunter-1.webp", w: 760, h: 1168, main: true },
      { src: "/variants/absolute-martian-manhunter-2.webp", w: 760, h: 1168 },
      { src: "/variants/absolute-martian-manhunter-3.webp", w: 760, h: 1168 },
      { src: "/variants/absolute-martian-manhunter-4.webp", w: 760, h: 1168 },
      { src: "/variants/absolute-martian-manhunter-5.webp", w: 760, h: 1168 },
    ],
  },
  {
    id: "dc-k-o",
    issue: "DC K.O. #1 (2025)",
    credit: "Main cover by Javier Fernández & Alejandro Sánchez. Variants by Daniel Warren Johnson & Mike Spicer, Frank Cho & Sabine Rich, Jae Lee & June Chung, Mike Del Mundo, Jim Lee & Alex Sinclair, Ben Oliver, Dan Mora, Mark Spears, Scott Koblish & Hi-Fi and Noobovich.",
    source: "https://bleedingcool.com/comics/dc-ko-1-preview-justice-leagues-punchiest-soap-opera-yet/",
    covers: [
      { src: "/variants/dc-k-o-1.webp", w: 760, h: 1169, main: true },
      { src: "/variants/dc-k-o-2.webp", w: 760, h: 1168 },
      { src: "/variants/dc-k-o-3.webp", w: 760, h: 1168 },
      { src: "/variants/dc-k-o-4.webp", w: 760, h: 1168 },
      { src: "/variants/dc-k-o-5.webp", w: 760, h: 1168 },
      { src: "/variants/dc-k-o-6.webp", w: 760, h: 1168 },
      { src: "/variants/dc-k-o-7.webp", w: 760, h: 1168 },
      { src: "/variants/dc-k-o-8.webp", w: 760, h: 1166 },
      { src: "/variants/dc-k-o-9.webp", w: 760, h: 1168 },
      { src: "/variants/dc-k-o-10.webp", w: 760, h: 1168 },
      { src: "/variants/dc-k-o-11.webp", w: 760, h: 1140 },
    ],
  },
  {
    id: "ultimate-spider-man-hickman",
    issue: "Ultimate Spider-Man #1 (2024)",
    credit: "Main cover by Marco Checchetto & Matthew Wilson. Variants by Mark Bagley & Edgar Delgado, J. Scott Campbell & Sabine Rich, Tony Daniel & Jay David Ramos, Nic Klein, Mateus Manhanini, David Marquez & Marte Gracia, Ryan Stegman, JP Mayer & Matt Milla and Elizabeth Torque.",
    source: "https://bleedingcool.com/comics/ultimate-spider-man-1-preview-hickman-spins-a-new-web/",
    covers: [
      { src: "/variants/ultimate-spider-man-hickman-1.webp", w: 760, h: 1153, main: true },
      { src: "/variants/ultimate-spider-man-hickman-2.webp", w: 760, h: 1168 },
      { src: "/variants/ultimate-spider-man-hickman-3.webp", w: 760, h: 1153 },
      { src: "/variants/ultimate-spider-man-hickman-4.webp", w: 760, h: 1154 },
      { src: "/variants/ultimate-spider-man-hickman-5.webp", w: 760, h: 1153 },
      { src: "/variants/ultimate-spider-man-hickman-6.webp", w: 721, h: 1170 },
      { src: "/variants/ultimate-spider-man-hickman-7.webp", w: 760, h: 1168 },
      { src: "/variants/ultimate-spider-man-hickman-8.webp", w: 760, h: 1168 },
      { src: "/variants/ultimate-spider-man-hickman-9.webp", w: 760, h: 1153 },
      { src: "/variants/ultimate-spider-man-hickman-10.webp", w: 760, h: 1153 },
      { src: "/variants/ultimate-spider-man-hickman-11.webp", w: 760, h: 1153 },
      { src: "/variants/ultimate-spider-man-hickman-12.webp", w: 760, h: 1153 },
    ],
  },
  {
    id: "fall-of-the-house-of-x-rise-of-the-powers-of-x-omnibus",
    issue: "Fall of the House of X #1 (2024)",
    credit: "Main cover and variants by various Marvel artists.",
    source: "https://bleedingcool.com/comics/fall-of-the-house-of-x-1-preview-krakoas-last-stand/",
    covers: [
      { src: "/variants/fall-of-the-house-of-x-rise-of-the-powers-of-x-omnibus-1.webp", w: 760, h: 1153, main: true },
      { src: "/variants/fall-of-the-house-of-x-rise-of-the-powers-of-x-omnibus-2.webp", w: 760, h: 1153 },
      { src: "/variants/fall-of-the-house-of-x-rise-of-the-powers-of-x-omnibus-3.webp", w: 756, h: 1170 },
      { src: "/variants/fall-of-the-house-of-x-rise-of-the-powers-of-x-omnibus-4.webp", w: 756, h: 1170 },
      { src: "/variants/fall-of-the-house-of-x-rise-of-the-powers-of-x-omnibus-5.webp", w: 760, h: 1153 },
      { src: "/variants/fall-of-the-house-of-x-rise-of-the-powers-of-x-omnibus-6.webp", w: 760, h: 1153 },
      { src: "/variants/fall-of-the-house-of-x-rise-of-the-powers-of-x-omnibus-7.webp", w: 760, h: 1153 },
    ],
  },
  {
    id: "batman-and-robin-year-one",
    issue: "Batman and Robin: Year One #1 (2024)",
    credit: "Main cover by Chris Samnee & Matheus Lopes. Variants by Mikel Janín, Matteo Scalera & Matheus Lopes, Karl Kerschl and Lee Weeks & Dave Stewart.",
    source: "https://bleedingcool.com/comics/batman-and-robin-year-one-1-preview-daddy-issues-in-tights/",
    covers: [
      { src: "/variants/batman-and-robin-year-one-1.webp", w: 760, h: 1168, main: true },
      { src: "/variants/batman-and-robin-year-one-2.webp", w: 760, h: 1168 },
      { src: "/variants/batman-and-robin-year-one-3.webp", w: 760, h: 1168 },
    ],
  },
  {
    id: "batman-the-long-halloween-the-last-halloween",
    issue: "Batman: The Long Halloween – The Last Halloween #1 (2024)",
    credit: "Main cover by Tim Sale. Variants by various artists, including Jim Lee.",
    source: "https://bleedingcool.com/comics/batman-the-long-halloween-the-last-halloween-1-preview/",
    covers: [
      { src: "/variants/batman-the-long-halloween-the-last-halloween-1.webp", w: 760, h: 1168, main: true },
      { src: "/variants/batman-the-long-halloween-the-last-halloween-2.webp", w: 760, h: 1168 },
      { src: "/variants/batman-the-long-halloween-the-last-halloween-3.webp", w: 760, h: 1168 },
    ],
  },
  {
    id: "batman-dark-patterns",
    issue: "Batman: Dark Patterns #1 (2024)",
    credit: "Main cover by Hayden Sherman. Variant by Stevan Subic.",
    source: "https://bleedingcool.com/comics/batman-dark-patterns-1-preview-gothams-gruesome-puzzle-awaits/",
    covers: [
      { src: "/variants/batman-dark-patterns-1.webp", w: 760, h: 1168, main: true },
      { src: "/variants/batman-dark-patterns-2.webp", w: 760, h: 1168 },
    ],
  },
  {
    id: "assorted-crisis-events",
    issue: "Assorted Crisis Events #1 (2025)",
    credit: "Cover A by Eric Zawadzki. Variants include a cover by Mike Del Mundo.",
    source: "https://graphicpolicy.com/2025/03/10/preview-assorted-crisis-events-1/",
    covers: [
      { src: "/variants/assorted-crisis-events-1.webp", w: 450, h: 691, main: true },
      { src: "/variants/assorted-crisis-events-2.webp", w: 450, h: 691 },
      { src: "/variants/assorted-crisis-events-3.webp", w: 450, h: 691 },
    ],
  },
  {
    id: "wonder-woman-historia",
    issue: "Wonder Woman Historia: The Amazons #1 (2021)",
    credit: "Main cover by Phil Jimenez with Romulo Fajardo Jr. Variant by Olivier Coipel with Alex Sinclair.",
    source: "https://bleedingcool.com/comics/wonder-woman-historia-the-amazons-1-preview-big-promises/",
    covers: [
      { src: "/variants/wonder-woman-historia-1.webp", w: 760, h: 972, main: true },
      { src: "/variants/wonder-woman-historia-2.webp", w: 760, h: 982 },
    ],
  },
  {
    id: "king-in-black",
    issue: "King in Black #1 (2020)",
    credit: "Main cover by Ryan Stegman, JP Mayer & Frank Martin. Variants by Leinil Francis Yu & Sunny Gho, Superlog, Peach Momoko, Philip Tan & Sebastian Cheng and Ian Bederman.",
    source: "https://www.marvel.com/articles/comics/knull-s-takeover-begins-in-king-in-black-1-variant-covers",
    covers: [
      { src: "/variants/king-in-black-1.webp", w: 760, h: 1169, main: true },
      { src: "/variants/king-in-black-2.webp", w: 760, h: 1154 },
      { src: "/variants/king-in-black-3.webp", w: 760, h: 1154 },
      { src: "/variants/king-in-black-4.webp", w: 760, h: 1154 },
      { src: "/variants/king-in-black-5.webp", w: 760, h: 1154 },
      { src: "/variants/king-in-black-6.webp", w: 760, h: 1154 },
    ],
  },
];

export const getVariants = (id: string) => variantSets.find((v) => v.id === id);
