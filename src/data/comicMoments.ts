// Story highlights for comics & manga on the Books page.
// Keyed by the book's content-collection id (its filename in src/content/books).
// Panels are low-resolution excerpts stored in /public/panels, credited to their publishers.

export type Moment = {
  title: string;
  where?: string; // issue / chapter / arc
  text: string;
};

export type Panel = {
  src: string;
  caption: string;
  credit: string; // creators + publisher
  source: string; // where the image was obtained
  kind?: "panel" | "artwork" | "page"; // page: a full comic page, shown large
  w?: number; // pixel size, for pages that are not 1000×1536 (spreads)
  h?: number;
};

export type ComicExtras = {
  moments: Moment[];
  panels?: Panel[];
};

const WP = (file: string) => `https://en.wikipedia.org/wiki/File:${file}`;

export const comicExtras: Record<string, ComicExtras> = {
  "v-for-vendetta": {
    moments: [
      { title: "Remember, remember", where: "Book I", text: "V saves Evey from the Fingermen, then blows up the Houses of Parliament on the fifth of November while conducting the explosion like a symphony." },
      { title: "Valerie's letter", where: "Book II", text: "Evey, imprisoned and tortured, finds a letter written on toilet paper by Valerie, a woman jailed for loving another woman. Then she learns who her jailer really was." },
      { title: "Larkhill", where: "Book II", text: "V's past is uncovered: he survived the Larkhill resettlement camp's experiments, and he is killing its former staff one by one." },
      { title: "A Viking funeral", where: "Book III", text: "Mortally wounded, V dies in Evey's arms. She sends his body down the line on a train packed with explosives, then puts on the mask herself." },
    ],
    panels: [
      { src: "/panels/v-for-vendetta-p1.webp", caption: "The Voice: a caped figure drops onto the roof of Lewis Prothero's train as it enters a tunnel.", credit: "Alan Moore, David Lloyd · © DC Comics", source: "https://getcomics.org/dc/v-vendetta-1-10/", kind: "page" },
      { src: "/panels/v-for-vendetta-p2.webp", caption: "The lights go out, Prothero's men call for George, and a voice says \"Hello.\"", credit: "Alan Moore, David Lloyd · © DC Comics", source: "https://getcomics.org/dc/v-vendetta-1-10/", kind: "page" },
      { src: "/panels/v-for-vendetta-p3.webp", caption: "The stopped train, from the same chapter.", credit: "Alan Moore, David Lloyd · © DC Comics", source: "https://getcomics.org/dc/v-vendetta-1-10/", kind: "page" },
      { src: "/panels/v-for-vendetta-1.webp", caption: "V takes a bow.", credit: "Alan Moore & David Lloyd · © DC Comics", source: WP("V_taking_a_bow.jpg"), kind: "panel" },
      { src: "/panels/v-for-vendetta-2.webp", caption: "Evey Hammond, Book II, Chapter 7.", credit: "Alan Moore & David Lloyd · © DC Comics", source: WP("Evey_Hammond_2.jpg"), kind: "panel" },
    ],
  },
  "secret-invasion": {
    moments: [
      { title: "Elektra is a Skrull", where: "New Avengers #31 (prelude)", text: "Elektra is killed, and her body reverts to a Skrull that no power could detect. After that, every hero is a suspect." },
      { title: "The Savage Land ship", where: "#1", text: "A Skrull ship crashes and out step heroes in their 1970s costumes, each claiming to be the real one." },
      { title: "Who do you trust?", where: "#1–7", text: "Jarvis, Hank Pym and Spider-Woman turn out to be Skrull infiltrators, while Skrull armies hit New York." },
      { title: "The kill shot", where: "#8", text: "Norman Osborn kills the Skrull queen Veranke on camera, and the Wasp's apparent death leaves the heroes broken. It sets up Dark Reign." },
    ],
    panels: [
      { src: "/panels/secret-invasion-p1.webp", caption: "The Skrulls' history recap: an empire of shapeshifters.", credit: "Various · © Marvel Comics", source: "https://getcomics.org/marvel/secret-invasion-01-08-all-tie-ins-free-download/", kind: "page" },
      { src: "/panels/secret-invasion-p2.webp", caption: "How the Skrulls first came to Earth, battling the Fantastic Four.", credit: "Various · © Marvel Comics", source: "https://getcomics.org/marvel/secret-invasion-01-08-all-tie-ins-free-download/", kind: "page" },
      { src: "/panels/secret-invasion-p3.webp", caption: "The Skrulls' long grudge, from the Kree-Skrull War to today.", credit: "Various · © Marvel Comics", source: "https://getcomics.org/marvel/secret-invasion-01-08-all-tie-ins-free-download/", kind: "page" },
    ],
  },
  "annihilation": {
    moments: [
      { title: "Xandar falls", where: "Prologue", text: "The Annihilation Wave wipes out the Nova Corps. Richard Rider survives as the last Nova and becomes the host of the Xandarian Worldmind." },
      { title: "Drax kills Thanos", where: "#4", text: "Drax finally does what he was made for and tears out Thanos's heart before he can betray the universe again." },
      { title: "Galactus unleashed", where: "#4–5", text: "Annihilus captures Galactus and the Silver Surfer and turns the Power Cosmic into a weapon, until Galactus breaks free." },
      { title: "Nova vs. Annihilus", where: "#6", text: "Richard Rider rips Annihilus's insides out with his bare hands and ends the war." },
    ],
  },
  "52": {
    moments: [
      { title: "A year without the Trinity", where: "Week 1", text: "After Infinite Crisis, Superman, Batman and Wonder Woman are gone, and 52 weeks are told in real time through the B-list heroes." },
      { title: "The Question's last case", where: "Week 38", text: "Vic Sage dies of lung cancer in Nanda Parbat, and Renee Montoya takes up his faceless mask." },
      { title: "World War III", where: "Week 50", text: "Black Adam's grief turns into a massacre of Bialya that the whole DC Universe has to stop." },
      { title: "Fifty-two worlds", where: "Week 52", text: "The truth comes out: the Multiverse is back, as 52 new Earths." },
    ],
    panels: [
      { src: "/panels/52-p1.webp", caption: "Booster Gold at the memorial statues, arguing with heroes who don't believe him.", credit: "Geoff Johns, Grant Morrison, Greg Rucka, Mark Waid · © DC Comics", source: "https://getcomics.org/dc/52-week-1-52-2006-2007/", kind: "page" },
      { src: "/panels/52-p2.webp", caption: "Booster demands to know where Superman, Batman and Wonder Woman have gone.", credit: "Geoff Johns, Grant Morrison, Greg Rucka, Mark Waid · © DC Comics", source: "https://getcomics.org/dc/52-week-1-52-2006-2007/", kind: "page" },
      { src: "/panels/52-p3.webp", caption: "Week 1, Day 7: a dark Gotham, a bat-signal, and a question mark on the wall.", credit: "Geoff Johns, Grant Morrison, Greg Rucka, Mark Waid · © DC Comics", source: "https://getcomics.org/dc/52-week-1-52-2006-2007/", kind: "page" },
    ],
  },
  "absolute-batman": {
    moments: [
      { title: "A working-class Bruce", where: "#1", text: "No fortune and no manor. This Bruce Wayne grew up working-class with his mother still alive, shaped by his father's death." },
      { title: "The Party Animals", where: "#1–6", text: "Gotham is overrun by Black Mask's masked gang, and a hulking Batman takes them on with an axe-bladed bat-symbol." },
      { title: "Old friends", where: "Opening arc", text: "Oswald, Waylon, Harvey, Selina and Eddie, Bruce's childhood friends, are recast as allies before they become anything else." },
    ],
    panels: [
      { src: "/panels/absolute-batman-p1.webp", caption: "Welcome to the Chiroptera habitat: young Bruce on a school trip to the Gotham Zoo.", credit: "Scott Snyder & Nick Dragotta · © DC Comics", source: "https://graphicpolicy.com/2024/10/05/preview-absolute-batman-1/", kind: "page", w: 999, h: 1536 },
      { src: "/panels/absolute-batman-p2.webp", caption: "Title spread: \"The Zoo\", part one of five.", credit: "Scott Snyder & Nick Dragotta · © DC Comics", source: "https://graphicpolicy.com/2024/10/05/preview-absolute-batman-1/", kind: "page", w: 1800, h: 1384 },
      { src: "/panels/absolute-batman-p3.webp", caption: "\"Hello again, Gotham.\" A rider comes back to a city he barely recognises.", credit: "Scott Snyder & Nick Dragotta · © DC Comics", source: "https://graphicpolicy.com/2024/10/05/preview-absolute-batman-1/", kind: "page", w: 999, h: 1536 },
      { src: "/panels/absolute-batman-p4.webp", caption: "\"My name is Alfred Pennyworth. And I'm here to do some bad things.\"", credit: "Scott Snyder & Nick Dragotta · © DC Comics", source: "https://graphicpolicy.com/2024/10/05/preview-absolute-batman-1/", kind: "page", w: 999, h: 1536 },
    ],
  },
  "absolute-martian-manhunter": {
    moments: [
      { title: "Something in John's head", where: "#1", text: "After an attack nearly kills him, FBI agent John Jones starts sharing his mind with an alien presence, the Martian." },
      { title: "Seeing in colour", where: "Opening arc", text: "Javier Rodríguez's psychedelic pages show people as shapes and colours of feeling, so the art itself becomes a way of reading minds." },
    ],
    panels: [
      { src: "/panels/absolute-martian-manhunter-p1.webp", caption: "\"Why do people do the things they do?\" An explosion, and a man caught in it.", credit: "Deniz Camp & Javier Rodríguez · © DC Comics", source: "https://graphicpolicy.com/2025/03/21/preview-absolute-martian-manhunter-1-of-6/", kind: "page", w: 999, h: 1536 },
      { src: "/panels/absolute-martian-manhunter-p2.webp", caption: "Agent John Jones, bandaged and barely conscious, starts hearing voices.", credit: "Deniz Camp & Javier Rodríguez · © DC Comics", source: "https://graphicpolicy.com/2025/03/21/preview-absolute-martian-manhunter-1-of-6/", kind: "page", w: 999, h: 1536 },
      { src: "/panels/absolute-martian-manhunter-p3.webp", caption: "The doctor calls him a very lucky man. Then where is all this smoke coming from?", credit: "Deniz Camp & Javier Rodríguez · © DC Comics", source: "https://graphicpolicy.com/2025/03/21/preview-absolute-martian-manhunter-1-of-6/", kind: "page", w: 999, h: 1536 },
      { src: "/panels/absolute-martian-manhunter-p4.webp", caption: "Title spread, with the creative team.", credit: "Deniz Camp & Javier Rodríguez · © DC Comics", source: "https://graphicpolicy.com/2025/03/21/preview-absolute-martian-manhunter-1-of-6/", kind: "page", w: 1800, h: 1384 },
    ],
  },
  "absolute-wonder-woman": {
    moments: [
      { title: "Raised in Hell", where: "#1", text: "In this world Diana didn't grow up on Themyscira. She grew up in the Underworld, raised by the witch Circe after the Amazons were cast out." },
      { title: "The Tetracide", where: "#1–3", text: "Diana arrives in Gateway City to fight a monster the military can't touch, armed with sorcery, a battle-scarred lasso and Hell's own arsenal." },
    ],
    panels: [
      { src: "/panels/absolute-wonder-woman-p1.webp", caption: "Gateway City, as the travel brochure sells it.", credit: "Kelly Thompson & Hayden Sherman · © DC Comics", source: "https://graphicpolicy.com/2024/10/18/preview-absolute-wonder-woman-1/", kind: "page", w: 999, h: 1536 },
      { src: "/panels/absolute-wonder-woman-p2.webp", caption: "Gateway City, California, now: an unknown object hangs over the coast.", credit: "Kelly Thompson & Hayden Sherman · © DC Comics", source: "https://graphicpolicy.com/2024/10/18/preview-absolute-wonder-woman-1/", kind: "page", w: 999, h: 1536 },
      { src: "/panels/absolute-wonder-woman-p3.webp", caption: "Live on the news as winged creatures pour out of the object.", credit: "Kelly Thompson & Hayden Sherman · © DC Comics", source: "https://graphicpolicy.com/2024/10/18/preview-absolute-wonder-woman-1/", kind: "page", w: 999, h: 1536 },
      { src: "/panels/absolute-wonder-woman-p4.webp", caption: "Diana arrives on a skeletal pegasus, sword first.", credit: "Kelly Thompson & Hayden Sherman · © DC Comics", source: "https://graphicpolicy.com/2024/10/18/preview-absolute-wonder-woman-1/", kind: "page", w: 1800, h: 1384 },
      { src: "/panels/absolute-wonder-woman-p5.webp", caption: "\"Once upon a time there was a princess.\"", credit: "Kelly Thompson & Hayden Sherman · © DC Comics", source: "https://graphicpolicy.com/2024/10/18/preview-absolute-wonder-woman-1/", kind: "page", w: 999, h: 1536 },
      { src: "/panels/absolute-wonder-woman-p6.webp", caption: "\"...when she was raised in hell.\"", credit: "Kelly Thompson & Hayden Sherman · © DC Comics", source: "https://graphicpolicy.com/2024/10/18/preview-absolute-wonder-woman-1/", kind: "page", w: 999, h: 1536 },
      { src: "/panels/absolute-wonder-woman-p7.webp", caption: "Title spread: \"The Last Amazon\", part 1 of 5.", credit: "Kelly Thompson & Hayden Sherman · © DC Comics", source: "https://graphicpolicy.com/2024/10/18/preview-absolute-wonder-woman-1/", kind: "page", w: 1800, h: 1384 },
    ],
  },
  "all-star-superman": {
    moments: [
      { title: "A dying sun-god", where: "#1", text: "After saving a mission to the Sun, Superman learns the solar overload is killing him, and sets out to put his affairs in order." },
      { title: "Pa Kent", where: "#6", text: "Young Clark learns that even Superman can't save everyone. He loses his father to a heart attack." },
      { title: "\"You're much stronger than you think\"", where: "#10", text: "In the middle of building a universe, Superman stops to talk a girl named Regan down from a ledge. It's the series in one page." },
      { title: "Engine of the Sun", where: "#12", text: "Superman flies into the Sun to keep it burning. Lex, briefly superpowered, sees the world the way Superman always did." },
    ],
    panels: [
      { src: "/panels/all-star-superman-p1.webp", caption: "Inside the sun, Superman rescues the crew of the Quintum ship.", credit: "Grant Morrison, Frank Quitely · © DC Comics", source: "https://getcomics.org/dc/all-star-superman-1-12/", kind: "page" },
      { src: "/panels/all-star-superman-p2.webp", caption: "Superman flies into the sun and comes out supercharged.", credit: "Grant Morrison, Frank Quitely · © DC Comics", source: "https://getcomics.org/dc/all-star-superman-1-12/", kind: "page" },
      { src: "/panels/all-star-superman-p3.webp", caption: "The science domes of P.R.O.J.E.C.T., where Superman's cells are being tested.", credit: "Grant Morrison, Frank Quitely · © DC Comics", source: "https://getcomics.org/dc/all-star-superman-1-12/", kind: "page" },
    ],
  },
  "animal-man": {
    moments: [
      { title: "The Coyote Gospel", where: "#5", text: "A Wile E. Coyote-like creature who suffers for his world's sins shows that this series will be stranger than any other book on the rack." },
      { title: "Loss", text: "Buddy Baker's family is murdered, and the book turns into grief and revenge." },
      { title: "Meeting the writer", where: "#26", text: "Buddy meets Grant Morrison, his author, and asks him why his family had to die." },
    ],
    panels: [
      { src: "/panels/animal-man-p1.webp", caption: "Buddy Baker at home, trying to make a superhero career work.", credit: "Grant Morrison, Chas Truog · © DC Comics", source: "https://getcomics.org/dc/animal-man-by-grant-morrison-30th-anniversary-deluxe-edition-book-1-2018/", kind: "page" },
      { src: "/panels/animal-man-p2.webp", caption: "A beach day with the Bakers, Buddy fishing with Cliff.", credit: "Grant Morrison, Chas Truog · © DC Comics", source: "https://getcomics.org/dc/animal-man-by-grant-morrison-30th-anniversary-deluxe-edition-book-1-2018/", kind: "page" },
      { src: "/panels/animal-man-p3.webp", caption: "Animal Man takes flight over the hills while Ellen watches.", credit: "Grant Morrison, Chas Truog · © DC Comics", source: "https://getcomics.org/dc/animal-man-by-grant-morrison-30th-anniversary-deluxe-edition-book-1-2018/", kind: "page" },
    ],
  },
  "avengers-time-runs-out": {
    moments: [
      { title: "Eight months later", where: "#35", text: "The Avengers and the Illuminati are at war with each other while the incursions keep coming." },
      { title: "The Beyonders", text: "The cosmic hierarchy, the Living Tribunal included, is wiped out by the beings destroying the multiverse." },
      { title: "The last incursion", where: "#44", text: "Earth-616 meets the Ultimate Earth, time runs out, and Secret Wars begins." },
    ],
    panels: [
      { src: "/panels/avengers-time-runs-out-p1.webp", caption: "In the Savage Land, the Avengers inspect the machine they're building.", credit: "Jonathan Hickman, Stefano Caselli, Mike Deodato Jr. · © Marvel Comics", source: "https://getcomics.org/marvel/avengers-time-runs-out-collection-2019/", kind: "page" },
      { src: "/panels/avengers-time-runs-out-p2.webp", caption: "The machine powers up and lightning tears through the lab.", credit: "Jonathan Hickman, Stefano Caselli, Mike Deodato Jr. · © Marvel Comics", source: "https://getcomics.org/marvel/avengers-time-runs-out-collection-2019/", kind: "page" },
      { src: "/panels/avengers-time-runs-out-p3.webp", caption: "Hyperion arrives over the mountains: the machine is almost done.", credit: "Jonathan Hickman, Stefano Caselli, Mike Deodato Jr. · © Marvel Comics", source: "https://getcomics.org/marvel/avengers-time-runs-out-collection-2019/", kind: "page" },
    ],
  },
  "batman-and-robin-year-one": {
    moments: [
      { title: "Learning the job", where: "Opening arc", text: "Dick Grayson's first year as Robin. He is fearless and funny, and he makes rookie mistakes that cost them both." },
      { title: "Is this right?", where: "Throughout", text: "Waid keeps returning to Bruce's doubts about whether a child should be anywhere near Gotham's streets, and Samnee's clean lines keep it light." },
    ],
    panels: [
      { src: "/panels/batman-and-robin-year-one-p1.webp", caption: "Wayne Manor: Alfred worries about letting young Dick Grayson fight alongside Batman.", credit: "Mark Waid & Chris Samnee · © DC Comics", source: "https://graphicpolicy.com/2024/10/17/preview-batman-and-robin-year-one-1-of-12-2/", kind: "page", w: 999, h: 1536 },
      { src: "/panels/batman-and-robin-year-one-p2.webp", caption: "Bruce admits he has no experience as a parent, while Dick reads a criminology book.", credit: "Mark Waid & Chris Samnee · © DC Comics", source: "https://graphicpolicy.com/2024/10/17/preview-batman-and-robin-year-one-1-of-12-2/", kind: "page", w: 999, h: 1536 },
      { src: "/panels/batman-and-robin-year-one-p3.webp", caption: "\"Three weeks ago, Dick had a loving mother and father. Now he's orphaned.\"", credit: "Mark Waid & Chris Samnee · © DC Comics", source: "https://graphicpolicy.com/2024/10/17/preview-batman-and-robin-year-one-1-of-12-2/", kind: "page", w: 999, h: 1536 },
      { src: "/panels/batman-and-robin-year-one-p4.webp", caption: "Title spread: Chapter One.", credit: "Mark Waid & Chris Samnee · © DC Comics", source: "https://graphicpolicy.com/2024/10/17/preview-batman-and-robin-year-one-1-of-12-2/", kind: "page", w: 1800, h: 1384 },
      { src: "/panels/batman-and-robin-year-one-p5.webp", caption: "The public debut of Batman and Robin: \"Let your true self be your disguise.\"", credit: "Mark Waid & Chris Samnee · © DC Comics", source: "https://graphicpolicy.com/2024/10/17/preview-batman-and-robin-year-one-1-of-12-2/", kind: "page", w: 999, h: 1536 },
    ],
  },
  "batman-court-of-owls": {
    moments: [
      { title: "Beware the Court of Owls", where: "Batman #1–2", text: "A Gotham nursery rhyme turns out to be true. A secret society has ruled the city for centuries." },
      { title: "The Labyrinth", where: "Batman #5", text: "Drugged and starving in the Owls' maze, Batman loses his grip, and the comic's pages rotate and invert with him." },
      { title: "Night of the Owls", where: "Batman #8–11", text: "The Talons hit Gotham's leaders in a single night. Lincoln March then claims to be Thomas Wayne Jr." },
    ],
    panels: [
      { src: "/panels/batman-court-of-owls-p1.webp", caption: "Bruce tests a face-changing mask, then heads out with Dick.", credit: "Scott Snyder & Greg Capullo · © DC Comics", source: "https://getcomics.org/dc/batman-the-court-of-owls-saga-dc-essential-edition-2018/", kind: "page" },
      { src: "/panels/batman-court-of-owls-p2.webp", caption: "Dick, Tim and Damian in black tie, ready for Bruce's gala.", credit: "Scott Snyder & Greg Capullo · © DC Comics", source: "https://getcomics.org/dc/batman-the-court-of-owls-saga-dc-essential-edition-2018/", kind: "page" },
      { src: "/panels/batman-court-of-owls-p3.webp", caption: "Bruce Wayne's speech about Gotham's future.", credit: "Scott Snyder & Greg Capullo · © DC Comics", source: "https://getcomics.org/dc/batman-the-court-of-owls-saga-dc-essential-edition-2018/", kind: "page" },
      { src: "/panels/batman-court-of-owls-1.webp", caption: "The Court of Owls gathered.", credit: "Scott Snyder & Greg Capullo · © DC Comics", source: WP("The_Court_of_Owls.jpg"), kind: "panel" },
    ],
  },
  "batman-dark-patterns": {
    moments: [
      { title: "Detective first", where: "Opening case", text: "Early-career Batman, told as a procedural: one grim, grisly case at a time, with clues the reader can follow." },
      { title: "Sherman's Gotham", where: "Throughout", text: "Hayden Sherman's jagged layouts make Gotham feel like a crime scene that is still being processed." },
    ],
    panels: [
      { src: "/panels/batman-dark-patterns-p1.webp", caption: "Gotham's quiet tragedies: children playing chicken on the tracks at Central Station.", credit: "Dan Watters & Hayden Sherman · © DC Comics", source: "https://graphicpolicy.com/2024/12/06/preview-batman-dark-patterns-1-of-12/", kind: "page", w: 999, h: 1536 },
      { src: "/panels/batman-dark-patterns-p2.webp", caption: "Wild dogs in the Bowery, and Batman pulling on his gloves.", credit: "Dan Watters & Hayden Sherman · © DC Comics", source: "https://graphicpolicy.com/2024/12/06/preview-batman-dark-patterns-1-of-12/", kind: "page", w: 999, h: 1536 },
      { src: "/panels/batman-dark-patterns-p3.webp", caption: "A building burns in Cherry Hill: \"I cannot save people from themselves.\"", credit: "Dan Watters & Hayden Sherman · © DC Comics", source: "https://graphicpolicy.com/2024/12/06/preview-batman-dark-patterns-1-of-12/", kind: "page", w: 999, h: 1536 },
      { src: "/panels/batman-dark-patterns-p4.webp", caption: "Title page: \"We Are the Wounded\", part 1.", credit: "Dan Watters & Hayden Sherman · © DC Comics", source: "https://graphicpolicy.com/2024/12/06/preview-batman-dark-patterns-1-of-12/", kind: "page", w: 999, h: 1536 },
    ],
  },
  "batman-grant-morrison": {
    moments: [
      { title: "Batman and Son", where: "Batman #655–658", text: "Talia introduces Damian, the son Bruce never knew about, raised by assassins." },
      { title: "Batman R.I.P.", where: "Batman #676–681", text: "The Black Glove takes Bruce apart, and he answers with the Zur-En-Arrh backup personality." },
      { title: "The Return of Bruce Wayne", where: "2010", text: "Sent back in time by Darkseid's Omega Sanction, Bruce fights his way forward through history." },
      { title: "Batman, Incorporated", where: "2011–2013", text: "Bruce takes Batman global, and Damian falls to Leviathan." },
    ],
  },
  "batman-hush": {
    moments: [
      { title: "The cut line", where: "#608", text: "Batman's grapple line is cut and he falls into Gotham's underworld. Someone has studied him closely." },
      { title: "Bat vs. Superman", where: "#612", text: "With Poison Ivy controlling Superman, Batman fights him with a kryptonite ring Catwoman holds." },
      { title: "Jason?", where: "#617–618", text: "Batman fights a grown-up Jason Todd and goes too far, until the trick is revealed." },
      { title: "Hush unmasked", where: "#619", text: "Tommy Elliot is behind the bandages, and the Riddler is pulling the strings." },
    ],
  },
  "batman-the-long-halloween-the-last-halloween": {
    moments: [
      { title: "Holiday", where: "The Long Halloween", text: "A killer strikes Falcone's empire once a month on a holiday, and Batman, Gordon and Dent swear to bring him down together." },
      { title: "Two-Face is born", where: "The Long Halloween", text: "Acid is thrown in Harvey Dent's face in court, and Gotham's best hope becomes its tragedy." },
      { title: "The Last Halloween", where: "2024–2025", text: "Jeph Loeb's coda is drawn by an all-star line-up of artists in tribute to Tim Sale." },
    ],
    panels: [
      { src: "/panels/batman-the-long-halloween-the-last-halloween-p1.webp", caption: "Title page: \"Law\".", credit: "Jeph Loeb & Eduardo Risso · © DC Comics", source: "https://graphicpolicy.com/2024/09/20/preview-batman-the-long-halloween-the-last-halloween-1-of-10/", kind: "page", w: 999, h: 1536 },
      { src: "/panels/batman-the-long-halloween-the-last-halloween-p2.webp", caption: "Halloween in Gotham, a flipped coin, and the Falcone family.", credit: "Jeph Loeb & Eduardo Risso · © DC Comics", source: "https://graphicpolicy.com/2024/09/20/preview-batman-the-long-halloween-the-last-halloween-1-of-10/", kind: "page", w: 999, h: 1536 },
      { src: "/panels/batman-the-long-halloween-the-last-halloween-p3.webp", caption: "Two-Face, alone with a glass of wine.", credit: "Jeph Loeb & Eduardo Risso · © DC Comics", source: "https://graphicpolicy.com/2024/09/20/preview-batman-the-long-halloween-the-last-halloween-1-of-10/", kind: "page", w: 1800, h: 1384 },
      { src: "/panels/batman-the-long-halloween-the-last-halloween-p4.webp", caption: "Jim Gordon takes the kids trick-or-treating.", credit: "Jeph Loeb & Eduardo Risso · © DC Comics", source: "https://graphicpolicy.com/2024/09/20/preview-batman-the-long-halloween-the-last-halloween-1-of-10/", kind: "page", w: 999, h: 1536 },
      { src: "/panels/batman-the-long-halloween-the-last-halloween-p5.webp", caption: "\"James, where are you?\" Gordon's son goes missing on Halloween night.", credit: "Jeph Loeb & Eduardo Risso · © DC Comics", source: "https://graphicpolicy.com/2024/09/20/preview-batman-the-long-halloween-the-last-halloween-1-of-10/", kind: "page", w: 999, h: 1536 },
    ],
  },
  "batman-three-jokers": {
    moments: [
      { title: "Three crime scenes", where: "Book One", text: "Three Joker killings at the same moment confirm Batman's oldest suspicion: there is more than one Joker." },
      { title: "The Criminal, the Clown, the Comedian", where: "Book Two", text: "Batman, Batgirl and Red Hood face the versions of the Joker that hurt each of them." },
      { title: "Joe Chill", where: "Book Three", text: "The Jokers try to turn the man who killed Bruce's parents into a new Joker." },
    ],
    panels: [
      { src: "/panels/batman-three-jokers-p1.webp", caption: "Rain over the Wayne family grave.", credit: "Geoff Johns & Jason Fabok · © DC Comics", source: "https://graphicpolicy.com/2020/08/22/preview-batman-three-jokers-1/", kind: "page", w: 999, h: 1536 },
      { src: "/panels/batman-three-jokers-p2.webp", caption: "\"Time heals all wounds... if they don't kill you first.\" The Batcave and its trophies.", credit: "Geoff Johns & Jason Fabok · © DC Comics", source: "https://graphicpolicy.com/2020/08/22/preview-batman-three-jokers-1/", kind: "page", w: 999, h: 1536 },
      { src: "/panels/batman-three-jokers-p3.webp", caption: "The suit comes off: tools, scissors and a lot of blood.", credit: "Geoff Johns & Jason Fabok · © DC Comics", source: "https://graphicpolicy.com/2020/08/22/preview-batman-three-jokers-1/", kind: "page", w: 999, h: 1536 },
      { src: "/panels/batman-three-jokers-p4.webp", caption: "Alfred stitches up Batman's scarred back. \"What was it this time?\" \"An umbrella.\"", credit: "Geoff Johns & Jason Fabok · © DC Comics", source: "https://graphicpolicy.com/2020/08/22/preview-batman-three-jokers-1/", kind: "page", w: 999, h: 1536 },
    ],
  },
  "batman-white-knight": {
    moments: [
      { title: "The cure", where: "#1", text: "Batman forces pills down the Joker's throat. Jack Napier wakes up sane and declares war on Batman in the courts and the press." },
      { title: "Napier for council", where: "#2–5", text: "Jack makes a convincing case that Batman's war costs Gotham more than it saves." },
      { title: "Two Harleys", where: "#4–8", text: "The original Harley returns to fight the Neo-Joker who replaced her." },
    ],
    panels: [
      { src: "/panels/batman-white-knight-p1.webp", caption: "The Joker, Harley and a gun: \"Why don't you love me?\"", credit: "Sean Murphy · © DC Comics", source: "https://getcomics.org/dc/batman-white-knight-1-8-2017-2018/", kind: "page" },
      { src: "/panels/batman-white-knight-p2.webp", caption: "A dark room full of Batman memorabilia, and a gasp.", credit: "Sean Murphy · © DC Comics", source: "https://getcomics.org/dc/batman-white-knight-1-8-2017-2018/", kind: "page" },
      { src: "/panels/batman-white-knight-p3.webp", caption: "Batman is told he's out of control.", credit: "Sean Murphy · © DC Comics", source: "https://getcomics.org/dc/batman-white-knight-1-8-2017-2018/", kind: "page" },
    ],
  },
  "batman-year-one": {
    moments: [
      { title: "Gordon arrives", where: "#404", text: "An honest cop transfers into the most corrupt police department in America." },
      { title: "\"I shall become a bat\"", where: "#404", text: "Bleeding in his study, Bruce watches a bat crash through the window and finds his answer." },
      { title: "The bats come", where: "#405", text: "Trapped in a burning tenement by a SWAT team, Batman calls a swarm of bats to cover his escape." },
      { title: "The bridge", where: "#407", text: "Bruce dives after Gordon's baby son without his mask, and Gordon chooses not to see his face." },
    ],
  },
  "berserk": {
    moments: [
      { title: "The Black Swordsman", where: "Vol. 1", text: "Guts drags the Dragon Slayer through a cursed world, hunting apostles and drawing demons to him every night." },
      { title: "Guts vs. Griffith", where: "Golden Age arc", text: "Guts loses the duel and joins the Band of the Hawk. Years later he wins the duel and leaves, and Griffith never recovers." },
      { title: "The Eclipse", where: "Vol. 12–13", text: "Griffith sacrifices the Band of the Hawk to be reborn as Femto. It is one of the most devastating chapters in manga." },
      { title: "The Berserker Armor", where: "Vol. 27+", text: "The armor lets Guts fight past his limits, and it eats away at his humanity each time he uses it." },
    ],
    panels: [
      { src: "/panels/berserk-1.webp", caption: "Guts in the Berserker Armor.", credit: "Kentaro Miura · © Hakusensha", source: WP("GutsBerserkerarmor.png"), kind: "artwork" },
    ],
  },
  "daredevil-brian-michael-bendis": {
    moments: [
      { title: "Outed", where: "Underboss", text: "A tabloid prints that Matt Murdock is Daredevil, and his secret identity is gone." },
      { title: "Kingpin of Hell's Kitchen", where: "Hardcore", text: "Matt beats Wilson Fisk in front of a bar full of criminals and declares himself the Kingpin." },
      { title: "The Murdock Papers", where: "Final arc", text: "The FBI finally gets its proof, and Matt is taken to prison." },
    ],
    panels: [
      { src: "/panels/daredevil-brian-michael-bendis-p1.webp", caption: "Maleev's painted page: a mother tells how her son fell from the ninth floor.", credit: "Brian Michael Bendis, Alex Maleev · © Marvel Comics", source: "https://getcomics.org/marvel/daredevil-brian-michael-bendis-alex-maleev-ultimate-collection-book-1-3/", kind: "page" },
      { src: "/panels/daredevil-brian-michael-bendis-p2.webp", caption: "The parents tell the police, and nobody listens.", credit: "Brian Michael Bendis, Alex Maleev · © Marvel Comics", source: "https://getcomics.org/marvel/daredevil-brian-michael-bendis-alex-maleev-ultimate-collection-book-1-3/", kind: "page" },
      { src: "/panels/daredevil-brian-michael-bendis-p3.webp", caption: "Ben Urich's typed opening: \"You want to know a secret?\"", credit: "Brian Michael Bendis, Alex Maleev · © Marvel Comics", source: "https://getcomics.org/marvel/daredevil-brian-michael-bendis-alex-maleev-ultimate-collection-book-1-3/", kind: "page" },
    ],
  },
  "daredevil-frank-miller": {
    moments: [
      { title: "Sold for a fix", where: "#227", text: "Karen Page sells Daredevil's identity for heroin, and it ends up with the Kingpin." },
      { title: "The brownstone burns", where: "#228–229", text: "Fisk takes Matt's job, money and home, then blows up the building." },
      { title: "Born again", where: "#230–231", text: "Broken and paranoid, Matt is taken in by a nun who is closer to him than he knows." },
      { title: "Nuke", where: "#232–233", text: "The Kingpin sets a super-soldier loose on Hell's Kitchen, which brings the Avengers in and exposes him." },
    ],
    panels: [
      { src: "/panels/daredevil-frank-miller-p1.webp", caption: "Daredevil runs across the rooftops into a fight.", credit: "Frank Miller & David Mazzucchelli · © Marvel Comics", source: "https://getcomics.org/marvel/daredevil-born-again/", kind: "page" },
      { src: "/panels/daredevil-frank-miller-p2.webp", caption: "Daredevil breaks up a mugging.", credit: "Frank Miller & David Mazzucchelli · © Marvel Comics", source: "https://getcomics.org/marvel/daredevil-born-again/", kind: "page" },
      { src: "/panels/daredevil-frank-miller-p3.webp", caption: "Matt Murdock and Karen Page in college, in a flashback.", credit: "Frank Miller & David Mazzucchelli · © Marvel Comics", source: "https://getcomics.org/marvel/daredevil-born-again/", kind: "page" },
    ],
  },
  "dark-phoenix-saga": {
    moments: [
      { title: "The Black Queen", where: "#132–134", text: "Mastermind seduces Jean Grey into the Hellfire Club, and she breaks free as Dark Phoenix." },
      { title: "A star dies", where: "#135", text: "Dark Phoenix devours a star and wipes out the five billion inhabitants of the D'Bari system." },
      { title: "Sacrifice on the Moon", where: "#137", text: "In the Blue Area of the Moon, as the Phoenix takes over again, Jean chooses to die." },
    ],
    panels: [
      { src: "/panels/dark-phoenix-saga-p1.webp", caption: "Jean against the White Queen's psychic attack.", credit: "Chris Claremont, John Byrne · © Marvel Comics", source: "https://getcomics.org/marvel/x-men-the-dark-phoenix-saga-30th-anniversary-edition-2012/", kind: "page" },
      { src: "/panels/dark-phoenix-saga-p2.webp", caption: "Emma Frost and the Hellfire Club take the captured X-Men away.", credit: "Chris Claremont, John Byrne · © Marvel Comics", source: "https://getcomics.org/marvel/x-men-the-dark-phoenix-saga-30th-anniversary-edition-2012/", kind: "page" },
      { src: "/panels/dark-phoenix-saga-p3.webp", caption: "Cover of Uncanny X-Men #130, the debut of Dazzler, inside the saga.", credit: "Chris Claremont, John Byrne · © Marvel Comics", source: "https://getcomics.org/marvel/x-men-the-dark-phoenix-saga-30th-anniversary-edition-2012/", kind: "page" },
      { src: "/panels/dark-phoenix-saga-1.webp", caption: "Phoenix consumes the D'Bari star.", credit: "Chris Claremont & John Byrne · © Marvel Comics", source: WP("Phoenixconsumesstar.png"), kind: "panel" },
    ],
  },
  "doomsday-clock": {
    moments: [
      { title: "A new Rorschach", where: "#1", text: "With his world about to end, Ozymandias recruits a new Rorschach to find Doctor Manhattan in the DC Universe." },
      { title: "Manhattan's experiment", text: "Manhattan admits he has been rewriting the DC timeline, and that Superman's existence keeps resetting it." },
      { title: "The Metaverse", where: "#12", text: "Manhattan restores the Justice Society and finds a reason for hope." },
    ],
    panels: [
      { src: "/panels/doomsday-clock-p1.webp", caption: "The new Rorschach breaks the Marionette out of prison.", credit: "Geoff Johns & Gary Frank · © DC Comics", source: "https://getcomics.org/dc/doomsday-clock-part-1-2-fan-made-2020/", kind: "page" },
      { src: "/panels/doomsday-clock-p2.webp", caption: "The Mime comes out of his cell, his \"weapons\" in his hands.", credit: "Geoff Johns & Gary Frank · © DC Comics", source: "https://getcomics.org/dc/doomsday-clock-part-1-2-fan-made-2020/", kind: "page" },
      { src: "/panels/doomsday-clock-p3.webp", caption: "The getaway car and the prison fence at night.", credit: "Geoff Johns & Gary Frank · © DC Comics", source: "https://getcomics.org/dc/doomsday-clock-part-1-2-fan-made-2020/", kind: "page" },
    ],
  },
  "emerald-twilight": {
    moments: [
      { title: "Coast City is gone", where: "GL #48", text: "Hal Jordan tries to rebuild his destroyed home with his ring, and the Guardians call him back for misuse." },
      { title: "Parallax", where: "GL #49–50", text: "Hal kills Kilowog and Sinestro, absorbs the Central Power Battery, and becomes Parallax." },
      { title: "\"You'll have to do\"", where: "GL #50", text: "Ganthet gives the last power ring to Kyle Rayner, a cartoonist chosen at random." },
    ],
    panels: [
      { src: "/panels/emerald-twilight-p1.webp", caption: "Hal Jordan and Green Arrow fight their way through an ambush.", credit: "Ron Marz, Darryl Banks · © DC Comics", source: "https://getcomics.org/dc/green-lantern-emerald-twilight-story-arc/", kind: "page" },
      { src: "/panels/emerald-twilight-p2.webp", caption: "Hal's face fills the panel: he is back in control, or thinks he is.", credit: "Ron Marz, Darryl Banks · © DC Comics", source: "https://getcomics.org/dc/green-lantern-emerald-twilight-story-arc/", kind: "page" },
      { src: "/panels/emerald-twilight-p3.webp", caption: "TKRASSH: Green Lantern crashes through a wall.", credit: "Ron Marz, Darryl Banks · © DC Comics", source: "https://getcomics.org/dc/green-lantern-emerald-twilight-story-arc/", kind: "page" },
      { src: "/panels/emerald-twilight-1.webp", caption: "Hal Jordan as Parallax.", credit: "Ron Marz & Darryl Banks · © DC Comics", source: WP("Parallax_(Hal_Jordan).png"), kind: "panel" },
    ],
  },
  "fall-of-the-house-of-x-rise-of-the-powers-of-x-omnibus": {
    moments: [
      { title: "Krakoa", where: "House of X #1", text: "Xavier announces a mutant nation on a living island and trades miracle drugs for recognition." },
      { title: "Moira's ten lives", where: "House of X #2", text: "Moira MacTaggert is a mutant reborn into each new life, and every timeline she has lived ends in mutant extinction." },
      { title: "Resurrection", where: "House of X #6", text: "The Five can bring dead mutants back: \"We are not dead. We are not gone.\"" },
      { title: "The fall", where: "Fall of the House of X", text: "Orchis brings Krakoa down, and the dream ends the way Moira feared it would." },
    ],
    panels: [
      { src: "/panels/fall-of-the-house-of-x-rise-of-the-powers-of-x-omnibus-p1.webp", caption: "Then: the \"Fastball Special\", the mutants' oldest weapon.", credit: "Gerry Duggan & Lucas Werneck · © Marvel Comics", source: "https://graphicpolicy.com/2023/12/31/preview-fall-of-the-house-of-x-1/", kind: "page", w: 1000, h: 1519 },
      { src: "/panels/fall-of-the-house-of-x-rise-of-the-powers-of-x-omnibus-p2.webp", caption: "Now: Colossus and Logan in the sewers under the Paris courthouse.", credit: "Gerry Duggan & Lucas Werneck · © Marvel Comics", source: "https://graphicpolicy.com/2023/12/31/preview-fall-of-the-house-of-x-1/", kind: "page", w: 1000, h: 1519 },
      { src: "/panels/fall-of-the-house-of-x-rise-of-the-powers-of-x-omnibus-p3.webp", caption: "Wolverine, claws out: \"Awful!\"", credit: "Gerry Duggan & Lucas Werneck · © Marvel Comics", source: "https://graphicpolicy.com/2023/12/31/preview-fall-of-the-house-of-x-1/", kind: "page", w: 1000, h: 1519 },
      { src: "/panels/fall-of-the-house-of-x-rise-of-the-powers-of-x-omnibus-p4.webp", caption: "\"Let's go liberate Cyclops.\"", credit: "Gerry Duggan & Lucas Werneck · © Marvel Comics", source: "https://graphicpolicy.com/2023/12/31/preview-fall-of-the-house-of-x-1/", kind: "page", w: 1000, h: 1519 },
      { src: "/panels/fall-of-the-house-of-x-rise-of-the-powers-of-x-omnibus-p5.webp", caption: "Cyclops in an interrogation room with Dr. Alia Gregor.", credit: "Gerry Duggan & Lucas Werneck · © Marvel Comics", source: "https://graphicpolicy.com/2023/12/31/preview-fall-of-the-house-of-x-1/", kind: "page", w: 1000, h: 1519 },
    ],
  },
  "final-crisis": {
    moments: [
      { title: "J'onn J'onzz dies", where: "#1", text: "The Martian Manhunter is murdered on page one, which tells you how this will go." },
      { title: "Anti-Life", where: "#3–5", text: "Darkseid's Anti-Life Equation spreads across Earth and humanity falls." },
      { title: "The radion bullet", where: "#6", text: "Batman breaks his one rule to shoot Darkseid, and the Omega Sanction hits him." },
      { title: "The Miracle Machine", where: "#7", text: "Superman sings the frequency that ends Darkseid, then wishes the world back." },
    ],
    panels: [
      { src: "/panels/final-crisis-p1.webp", caption: "Anthro's tribe is attacked in the dawn of man.", credit: "Grant Morrison, J. G. Jones, Carlos Pacheco, Doug Mahnke · © DC Comics", source: "https://getcomics.org/dc/final-crisis-001-007-free-download/", kind: "page" },
      { src: "/panels/final-crisis-p2.webp", caption: "A raid on the camp, a boy grabbing a weapon.", credit: "Grant Morrison, J. G. Jones, Carlos Pacheco, Doug Mahnke · © DC Comics", source: "https://getcomics.org/dc/final-crisis-001-007-free-download/", kind: "page" },
      { src: "/panels/final-crisis-p3.webp", caption: "Fire arrives in the first chapter of the Final Crisis.", credit: "Grant Morrison, J. G. Jones, Carlos Pacheco, Doug Mahnke · © DC Comics", source: "https://getcomics.org/dc/final-crisis-001-007-free-download/", kind: "page" },
    ],
  },
  "flashpoint": {
    moments: [
      { title: "Wrong world", where: "#1", text: "Barry Allen wakes up without his powers. Thomas Wayne is Batman, and Aquaman and Wonder Woman's war is drowning Europe." },
      { title: "Lightning, twice", where: "#2", text: "Barry recreates the accident that gave him his powers and nearly burns to death doing it." },
      { title: "Thawne's reveal", where: "#5", text: "Reverse-Flash tells Barry that Barry caused all of it by saving his mother." },
      { title: "A letter to Bruce", where: "#5", text: "Back home, Barry gives Bruce his father's letter, a message across timelines." },
    ],
    panels: [
      { src: "/panels/flashpoint-p1.webp", caption: "Thomas Wayne's Batman, fighting in a Gotham alley.", credit: "Geoff Johns & Andy Kubert · © DC Comics", source: "https://getcomics.org/dc/flashpoint-tpb-collection-2011-2012/", kind: "page" },
      { src: "/panels/flashpoint-p2.webp", caption: "Cyborg crashes into the fight.", credit: "Geoff Johns & Andy Kubert · © DC Comics", source: "https://getcomics.org/dc/flashpoint-tpb-collection-2011-2012/", kind: "page" },
      { src: "/panels/flashpoint-p3.webp", caption: "Cyborg finds Thomas Wayne's Batman in Gotham.", credit: "Geoff Johns & Andy Kubert · © DC Comics", source: "https://getcomics.org/dc/flashpoint-tpb-collection-2011-2012/", kind: "page" },
    ],
  },
  "gotham-central": {
    moments: [
      { title: "In the Line of Duty", where: "#1–2", text: "Mr. Freeze kills a detective, and the MCU decides to take him down without Batman." },
      { title: "Half a Life", where: "#6–10", text: "Renee Montoya is outed at work and framed for murder. It won the Eisner Award." },
      { title: "Soft Targets", where: "#12–15", text: "The Joker snipes civilians at Christmas, and the city's police are the only shield." },
      { title: "Corrigan", where: "#38–40", text: "Crispus Allen is murdered by a corrupt crime-scene tech. His story continues as the Spectre." },
    ],
    panels: [
      { src: "/panels/gotham-central-p1.webp", caption: "Detectives of the GCPD arrive at a murder scene.", credit: "Ed Brubaker, Greg Rucka, Michael Lark · © DC Comics", source: "https://getcomics.org/dc/gotham-central-1-40-free-download/", kind: "page" },
      { src: "/panels/gotham-central-p2.webp", caption: "A dead officer and a case no one is willing to call easy.", credit: "Ed Brubaker, Greg Rucka, Michael Lark · © DC Comics", source: "https://getcomics.org/dc/gotham-central-1-40-free-download/", kind: "page" },
      { src: "/panels/gotham-central-p3.webp", caption: "Locker room at headquarters: one cop is told he has to go on.", credit: "Ed Brubaker, Greg Rucka, Michael Lark · © DC Comics", source: "https://getcomics.org/dc/gotham-central-1-40-free-download/", kind: "page" },
      { src: "/panels/gotham-central-1.webp", caption: "From \"Half a Life\": Montoya's private life made public.", credit: "Greg Rucka & Michael Lark · © DC Comics", source: WP("GC01.jpg"), kind: "panel" },
    ],
  },
  "green-lantern-by-geoff-johns": {
    moments: [
      { title: "Rebirth", where: "Green Lantern: Rebirth", text: "Hal Jordan returns. Parallax was a fear entity living inside the Central Battery all along." },
      { title: "The Sinestro Corps War", where: "2007", text: "Sinestro arms an army with yellow fear rings, and the Guardians allow lethal force." },
      { title: "The emotional spectrum", where: "2008–2009", text: "Red rage, blue hope, orange avarice, violet love. Johns builds a mythology out of colour." },
      { title: "Blackest Night", where: "2009", text: "The dead rise wearing black rings, and every Corps has to fight together." },
    ],
    panels: [
      { src: "/panels/green-lantern-by-geoff-johns-p1.webp", caption: "Hal Jordan back in Coast City, the hometown that was destroyed.", credit: "Geoff Johns, Ivan Reis, Ethan Van Sciver · © DC Comics", source: "https://getcomics.org/dc/geoff-johns-green-lantern-saga-omnibus-fan-made/", kind: "page" },
      { src: "/panels/green-lantern-by-geoff-johns-p2.webp", caption: "Hal and his friends at the pub, arguing about being Green Lantern.", credit: "Geoff Johns, Ivan Reis, Ethan Van Sciver · © DC Comics", source: "https://getcomics.org/dc/geoff-johns-green-lantern-saga-omnibus-fan-made/", kind: "page" },
      { src: "/panels/green-lantern-by-geoff-johns-p3.webp", caption: "Hal flies over a ballpark in the Bronx.", credit: "Geoff Johns, Ivan Reis, Ethan Van Sciver · © DC Comics", source: "https://getcomics.org/dc/geoff-johns-green-lantern-saga-omnibus-fan-made/", kind: "page" },
    ],
  },
  "hunter-x-hunter": {
    moments: [
      { title: "The Hunter Exam", where: "Vol. 1–5", text: "Gon, Killua, Kurapika and Leorio meet in a deadly exam that is only the warm-up." },
      { title: "Yorknew City", where: "Vol. 8–13", text: "Kurapika's chain-binding revenge on the Phantom Troupe, against Uvogin and Chrollo." },
      { title: "Netero vs. Meruem", where: "Chimera Ant arc", text: "The world's strongest Hunter faces the Ant King with a hundred-type Guanyin Bodhisattva, and finally the Poor Man's Rose." },
      { title: "Meruem and Komugi", where: "Chimera Ant arc", text: "Two people die quietly over a game of gungi. It may be the most tender ending in shōnen manga." },
    ],
    panels: [
      { src: "/panels/hunter-x-hunter-1.webp", caption: "Gon Freecss.", credit: "Yoshihiro Togashi · © Shueisha", source: WP("GonFreecsmanga.png"), kind: "artwork" },
    ],
  },
  "infinite-crisis": {
    moments: [
      { title: "Max Lord pulls the trigger", where: "Countdown", text: "Blue Beetle is shot in the head, and the crisis is set in motion." },
      { title: "Wonder Woman's choice", where: "Sacrifice", text: "Diana breaks Max Lord's neck to free Superman, live on the world's screens." },
      { title: "Superboy-Prime", where: "#4–7", text: "The boy from Earth-Prime murders his way through the Teen Titans and kills Conner Kent." },
      { title: "Two Supermen", where: "#7", text: "Kal-L and Kal-El drive Prime through Krypton's red sun." },
    ],
    panels: [
      { src: "/panels/infinite-crisis-p1.webp", caption: "The Green Lanterns and the Guardians face a tear in reality around Rann and Thanagar.", credit: "Geoff Johns, Phil Jimenez, George Pérez, Ivan Reis, Jerry Ordway · © DC Comics", source: "https://getcomics.org/dc/infinite-crisis-1-7/", kind: "page" },
      { src: "/panels/infinite-crisis-p2.webp", caption: "Gotham: the Riddler leads a riot while a storm of magic breaks over the city.", credit: "Geoff Johns, Phil Jimenez, George Pérez, Ivan Reis, Jerry Ordway · © DC Comics", source: "https://getcomics.org/dc/infinite-crisis-1-7/", kind: "page" },
    ],
  },
  "invincible": {
    moments: [
      { title: "The Guardians of the Globe", where: "#7", text: "Omni-Man murders the world's greatest heroes, and Mark's life changes for good." },
      { title: "Father vs. son", where: "#11–12", text: "Father against son, a city in ruins, and the truth about Viltrum." },
      { title: "Conquest", where: "#60–61", text: "The most brutal fight in the series, and the point where Mark stops being a kid." },
      { title: "The Viltrumite War", where: "#71–78", text: "The war that settles the fate of Nolan's people, and Mark's." },
    ],
    panels: [
      { src: "/panels/invincible-p1.webp", caption: "Mark Grayson confronts the school bully, Todd.", credit: "Robert Kirkman, Cory Walker, Ryan Ottley · © Image Comics", source: "https://getcomics.org/other-comics/invincible-compendium-vol-1-2013-2019/", kind: "page" },
      { src: "/panels/invincible-p2.webp", caption: "DOOM! Mark discovers he's stronger than he knew.", credit: "Robert Kirkman, Cory Walker, Ryan Ottley · © Image Comics", source: "https://getcomics.org/other-comics/invincible-compendium-vol-1-2013-2019/", kind: "page" },
      { src: "/panels/invincible-p3.webp", caption: "In the principal's office, Mark is told not to get into trouble.", credit: "Robert Kirkman, Cory Walker, Ryan Ottley · © Image Comics", source: "https://getcomics.org/other-comics/invincible-compendium-vol-1-2013-2019/", kind: "page" },
    ],
  },
  "jjk": {
    moments: [
      { title: "The finger", where: "Ch. 1", text: "Yuji Itadori swallows a cursed finger to save his friends and becomes host to Sukuna." },
      { title: "The Shibuya Incident", where: "Ch. 79–136", text: "Gojo is sealed, Nanami dies, and Sukuna's rampage flattens the city." },
      { title: "Gojo vs. Sukuna", where: "Ch. 221–236", text: "\"Nah, I'd win.\" The strongest sorcerers of two eras go to war with domain expansions." },
    ],
    panels: [
      { src: "/panels/jjk-1.webp", caption: "Satoru Gojo.", credit: "Gege Akutami · © Shueisha", source: WP("SatoruGojomanga.png"), kind: "artwork" },
    ],
  },
  "jla-by-grant-morrison": {
    moments: [
      { title: "The Hyperclan", where: "#1–4", text: "A team of new 'heroes' arrives and outshines the League, until Batman works out what they are: White Martians." },
      { title: "Rock of Ages", where: "#10–15", text: "A trip into a future where Darkseid has won, and the League has to undo it." },
      { title: "World War III", where: "#36–41", text: "Mageddon attacks, and every human on Earth is given superpowers to fight back." },
    ],
  },
  "kagurabachi": {
    moments: [
      { title: "The swordsmith's son", where: "Ch. 1", text: "Chihiro Rokuhira's father, maker of the Enchanted Blades, is murdered, and his son takes up the blade Enten." },
      { title: "Goldfish", where: "Opening arc", text: "Enten's ink-black goldfish technique becomes the signature image of the series." },
      { title: "The Rakuzaichi auction", where: "Auction arc", text: "Chihiro raids an underworld auction to recover a stolen Enchanted Blade, and the series moves to a bigger stage." },
    ],
  },
  "naruto": {
    moments: [
      { title: "The Land of Waves", where: "Vol. 2–4", text: "Haku and Zabuza show Team 7 what being a tool, and being human, really means." },
      { title: "Naruto vs. Neji", where: "Chūnin Exams", text: "The failure beats the genius and breaks the idea that destiny is fixed." },
      { title: "Pain's assault", where: "Vol. 46–48", text: "Konoha is flattened. Naruto talks to his master's killer instead of finishing him." },
      { title: "The Valley of the End", where: "Vol. 26 & Vol. 72", text: "Naruto and Sasuke fight twice, once as boys and once as equals." },
    ],
    panels: [
      { src: "/panels/naruto-1.webp", caption: "Early character designs for Naruto Uzumaki.", credit: "Masashi Kishimoto · © Shueisha", source: WP("NarutoUzumakiKishimoto.jpg"), kind: "artwork" },
    ],
  },
  "new-avengers-jonathan-hickman": {
    moments: [
      { title: "Incursion", where: "#1", text: "Two Earths collide, and the Illuminati meet again to decide what they're willing to destroy." },
      { title: "The Gauntlet breaks", where: "#3", text: "The Infinity Gems stop one incursion and shatter. There is no easy fix left." },
      { title: "Captain America remembers", where: "#23–24", text: "Steve's mind-wipe fails, and the secret war turns into an open one." },
      { title: "Namor's choice", where: "#21", text: "Namor does what the others can't and destroys a world to save his own." },
    ],
    panels: [
      { src: "/panels/new-avengers-jonathan-hickman-p1.webp", caption: "T'Challa holds the dying N'Kono, who says he saw \"the stars\".", credit: "Jonathan Hickman, Steve Epting, Mike Deodato Jr. · © Marvel Comics", source: "https://getcomics.org/marvel/new-avengers-by-jonathan-hickman-vol-1-tpb-2019/", kind: "page" },
      { src: "/panels/new-avengers-jonathan-hickman-p2.webp", caption: "Black Swan, fighting in the jungle.", credit: "Jonathan Hickman, Steve Epting, Mike Deodato Jr. · © Marvel Comics", source: "https://getcomics.org/marvel/new-avengers-by-jonathan-hickman-vol-1-tpb-2019/", kind: "page" },
      { src: "/panels/new-avengers-jonathan-hickman-p3.webp", caption: "\"If I told you I came here to kill a world, would you try to stop me?\"", credit: "Jonathan Hickman, Steve Epting, Mike Deodato Jr. · © Marvel Comics", source: "https://getcomics.org/marvel/new-avengers-by-jonathan-hickman-vol-1-tpb-2019/", kind: "page" },
    ],
  },
  "nightwing-tom-taylor": {
    moments: [
      { title: "Alfred's inheritance", where: "#78", text: "Dick learns Alfred left him a fortune, and decides to spend it on Blüdhaven." },
      { title: "Haley", where: "#78", text: "A three-legged dog is adopted, and Dick's life immediately improves." },
      { title: "One continuous image", where: "#87", text: "Bruno Redondo draws the whole issue as a single unbroken panorama of the city." },
    ],
    panels: [
      { src: "/panels/nightwing-tom-taylor-p1.webp", caption: "Nightwing stops a mugger and saves a puppy.", credit: "Tom Taylor, Bruno Redondo · © DC Comics", source: "https://getcomics.org/dc/nightwing-vol-1-leaping-into-the-light-tpb-2021/", kind: "page" },
      { src: "/panels/nightwing-tom-taylor-p2.webp", caption: "Nightwing and his new dog, Haley.", credit: "Tom Taylor, Bruno Redondo · © DC Comics", source: "https://getcomics.org/dc/nightwing-vol-1-leaping-into-the-light-tpb-2021/", kind: "page" },
      { src: "/panels/nightwing-tom-taylor-p3.webp", caption: "Blüdhaven's new commissioner meets Roland Desmond.", credit: "Tom Taylor, Bruno Redondo · © DC Comics", source: "https://getcomics.org/dc/nightwing-vol-1-leaping-into-the-light-tpb-2021/", kind: "page" },
    ],
  },
  "old-man-logan": {
    moments: [
      { title: "The night the heroes died", text: "Fifty years ago Mysterio tricked Logan into killing the X-Men. He hasn't popped his claws since." },
      { title: "A road trip", where: "Wolverine #66–72", text: "A blind Hawkeye and a reluctant Logan drive across a wasteland America ruled by villains." },
      { title: "The Hulk Gang", text: "Logan finally lets the claws out and carves his way out of the Hulk's own body." },
    ],
    panels: [
      { src: "/panels/old-man-logan-p1.webp", caption: "The Hulk gang's farm, and Logan's rent is due.", credit: "Mark Millar, Steve McNiven · © Marvel Comics", source: "https://getcomics.org/marvel/wolverine-old-man-logan/", kind: "page" },
      { src: "/panels/old-man-logan-p2.webp", caption: "SNIKT: Logan's claws come out for the first time in fifty years.", credit: "Mark Millar, Steve McNiven · © Marvel Comics", source: "https://getcomics.org/marvel/wolverine-old-man-logan/", kind: "page" },
      { src: "/panels/old-man-logan-p3.webp", caption: "Logan's rage, turned on the Hulk himself.", credit: "Mark Millar, Steve McNiven · © Marvel Comics", source: "https://getcomics.org/marvel/wolverine-old-man-logan/", kind: "page" },
    ],
  },
  "onepiece": {
    moments: [
      { title: "Shanks's arm", where: "Ch. 1", text: "A pirate gives up an arm and a straw hat for a boy who will one day keep that promise." },
      { title: "\"Help me\"", where: "Arlong Park", text: "Nami finally asks Luffy for help, and Luffy puts his hat on her head." },
      { title: "Declaration of war", where: "Enies Lobby", text: "Luffy's crew burns the World Government's flag to get Robin back." },
      { title: "Marineford", where: "Summit War", text: "Ace dies in Luffy's arms, and the series grows up." },
      { title: "Gear 5", where: "Wano", text: "The Sun God awakens against Kaido, and the whole world turns into a cartoon." },
    ],
  },
  "saga-of-the-swamp-thing": {
    moments: [
      { title: "The Anatomy Lesson", where: "#21", text: "Swamp Thing was never Alec Holland. He is a plant that believes it is a man. It is one of the great twists in comics." },
      { title: "Rite of Spring", where: "#34", text: "Abby and Swamp Thing share a psychedelic, impossible love." },
      { title: "American Gothic", where: "#37–50", text: "John Constantine leads Swamp Thing across America's horror landscape to a crisis in Hell." },
    ],
    panels: [
      { src: "/panels/saga-of-the-swamp-thing-p1.webp", caption: "\"Home Free\": the title page of the chapter.", credit: "Alan Moore, Stephen R. Bissette, John Totleben · © DC Comics", source: "https://getcomics.org/dc/saga-of-the-swamp-thing-vol-1-6/", kind: "page" },
      { src: "/panels/saga-of-the-swamp-thing-p2.webp", caption: "Abby Cable in prison, after her arrest.", credit: "Alan Moore, Stephen R. Bissette, John Totleben · © DC Comics", source: "https://getcomics.org/dc/saga-of-the-swamp-thing-vol-1-6/", kind: "page" },
      { src: "/panels/saga-of-the-swamp-thing-p3.webp", caption: "Abby's lawyer explains the charges.", credit: "Alan Moore, Stephen R. Bissette, John Totleben · © DC Comics", source: "https://getcomics.org/dc/saga-of-the-swamp-thing-vol-1-6/", kind: "page" },
    ],
  },
  "secret-wars-2015": {
    moments: [
      { title: "The end of everything", where: "#1", text: "The final incursion destroys the multiverse, and a life raft of survivors escapes." },
      { title: "God Doom", text: "Victor von Doom rules Battleworld as god, with Stephen Strange as his sheriff, until he kills Strange." },
      { title: "\"You could have done it better\"", where: "#9", text: "Doom admits Reed would have been the better god, and the multiverse is reborn." },
    ],
  },
  "the-dark-knight-returns": {
    moments: [
      { title: "The return", where: "Book 1", text: "A 55-year-old Bruce Wayne puts on the cowl again during a heatwave and a crime spree." },
      { title: "In the mud", where: "Book 2", text: "Batman loses to the Mutant leader with his fists, then wins the rematch in the mud with his brain." },
      { title: "The Tunnel of Love", where: "Book 3", text: "The Joker breaks his own neck to frame Batman for his death." },
      { title: "Batman vs. Superman", where: "Book 4", text: "\"I want you to remember, Clark.\" Batman fights Superman in powered armor, then fakes his own death." },
    ],
    panels: [
      { src: "/panels/the-dark-knight-returns-p1.webp", caption: "Alfred finds Bruce up at half past three, as the news reports Harvey Dent's disappearance.", credit: "Frank Miller · © DC Comics", source: "https://getcomics.org/dc/batman-noir-the-dark-knight-returns-2015/", kind: "page" },
      { src: "/panels/the-dark-knight-returns-p2.webp", caption: "A heat wave, an evening news broadcast, and Bruce alone in the manor.", credit: "Frank Miller · © DC Comics", source: "https://getcomics.org/dc/batman-noir-the-dark-knight-returns-2015/", kind: "page" },
      { src: "/panels/the-dark-knight-returns-p3.webp", caption: "The Mark of Zorro on late-night TV takes Bruce back to the night his parents died.", credit: "Frank Miller · © DC Comics", source: "https://getcomics.org/dc/batman-noir-the-dark-knight-returns-2015/", kind: "page" },
    ],
  },
  "the-killing-joke": {
    moments: [
      { title: "One bad day", where: "Flashbacks", text: "A failed comedian, a pregnant wife and the chemical plant. The Joker's origin, maybe." },
      { title: "Barbara", where: "Middle act", text: "The Joker shoots Barbara Gordon, and a whole era of comics reacts to it." },
      { title: "The ghost train", where: "Climax", text: "Jim Gordon stays sane through the Joker's funhouse, and insists Batman bring him in by the book." },
      { title: "The joke", where: "Final pages", text: "Two inmates, a flashlight, and laughter in the rain. Readers still argue about what happens next." },
    ],
    panels: [
      { src: "/panels/the-killing-joke-p1.webp", caption: "The Joker shoots Barbara Gordon and takes photos while his men carry the Commissioner away.", credit: "Alan Moore, Brian Bolland · © DC Comics", source: "https://getcomics.org/dc/batman-the-killing-joke/", kind: "page" },
      { src: "/panels/the-killing-joke-p2.webp", caption: "The failed comedian in a bar with two gangsters who need him for a robbery at the chemical plant.", credit: "Alan Moore, Brian Bolland · © DC Comics", source: "https://getcomics.org/dc/batman-the-killing-joke/", kind: "page" },
      { src: "/panels/the-killing-joke-p3.webp", caption: "He's told the Red Hood is \"just a buncha guys\" and agrees: Friday night, at eleven.", credit: "Alan Moore, Brian Bolland · © DC Comics", source: "https://getcomics.org/dc/batman-the-killing-joke/", kind: "page" },
      { src: "/panels/the-killing-joke-1.webp", caption: "The failed comedian, before the Red Hood.", credit: "Alan Moore & Brian Bolland · © DC Comics", source: WP("Jokerorig.png"), kind: "panel" },
      { src: "/panels/the-killing-joke-2.webp", caption: "The Joker is born.", credit: "Alan Moore & Brian Bolland · © DC Comics", source: WP("Jokerkillingjoke.png"), kind: "panel" },
    ],
  },
  "ultimate-spider-man-hickman": {
    moments: [
      { title: "Bitten at thirty-five", where: "#1", text: "In a world where the Maker stopped the bite, Peter Parker finally gets his powers as a husband and father." },
      { title: "Uncle Ben lives", where: "Opening arc", text: "Ben Parker is alive and still a moral compass, working alongside J. Jonah Jameson." },
      { title: "Spider-Man and the Goblin", where: "Opening arc", text: "Harry Osborn wears the Green Goblin armor as Peter's partner, not his enemy." },
    ],
    panels: [
      { src: "/panels/ultimate-spider-man-hickman-p1.webp", caption: "January: \"Peter Parker, you are not getting any younger.\"", credit: "Jonathan Hickman & Marco Checchetto · © Marvel Comics", source: "https://bleedingcool.com/comics/ultimate-spider-man-1-preview-hickman-spins-a-new-web/", kind: "page", w: 756, h: 1148 },
      { src: "/panels/ultimate-spider-man-hickman-p2.webp", caption: "Getting dressed, a wedding ring, out of the bedroom.", credit: "Jonathan Hickman & Marco Checchetto · © Marvel Comics", source: "https://bleedingcool.com/comics/ultimate-spider-man-1-preview-hickman-spins-a-new-web/", kind: "page", w: 756, h: 1148 },
      { src: "/panels/ultimate-spider-man-hickman-p3.webp", caption: "Breakfast with the kids, Richard and May.", credit: "Jonathan Hickman & Marco Checchetto · © Marvel Comics", source: "https://bleedingcool.com/comics/ultimate-spider-man-1-preview-hickman-spins-a-new-web/", kind: "page", w: 756, h: 1148 },
      { src: "/panels/ultimate-spider-man-hickman-p4.webp", caption: "Mary Jane: \"Morning, Tiger.\"", credit: "Jonathan Hickman & Marco Checchetto · © Marvel Comics", source: "https://bleedingcool.com/comics/ultimate-spider-man-1-preview-hickman-spins-a-new-web/", kind: "page", w: 756, h: 1148 },
      { src: "/panels/ultimate-spider-man-hickman-p5.webp", caption: "\"Today is... well, you know.\" Peter heads to the office.", credit: "Jonathan Hickman & Marco Checchetto · © Marvel Comics", source: "https://bleedingcool.com/comics/ultimate-spider-man-1-preview-hickman-spins-a-new-web/", kind: "page", w: 756, h: 1148 },
    ],
  },
  "vagabond": {
    moments: [
      { title: "After Sekigahara", where: "Vol. 1", text: "Takezō crawls out of a battlefield of corpses, a wild animal with a sword." },
      { title: "The cedar tree", where: "Vol. 2–3", text: "The monk Takuan hangs Takezō from a tree until Takezō becomes Musashi." },
      { title: "Seventy men", where: "Ichijōji", text: "At Ichijōji, Musashi fights the entire Yoshioka school alone, over several chapters of exhausting, bloody pages." },
      { title: "Kojirō", text: "The deaf swordsman's parallel story, which shows Inoue at his most humane." },
    ],
  },
  "watchmen": {
    moments: [
      { title: "The Comedian falls", where: "Ch. I", text: "Someone throws Edward Blake out of a window, and Rorschach starts digging." },
      { title: "Fearful Symmetry", where: "Ch. V", text: "The whole chapter mirrors itself page by page around its centre spread." },
      { title: "\"You're locked in here with me\"", where: "Ch. VI–VIII", text: "Rorschach is unmasked, jailed and still terrifying." },
      { title: "\"I did it thirty-five minutes ago\"", where: "Ch. XII", text: "Veidt's plan has already happened. Millions are dead, and peace has been bought with a lie." },
    ],
    panels: [
      { src: "/panels/watchmen-p1.webp", caption: "Rorschach interrogates the regulars at a bar: \"Who killed Edward Blake?\"", credit: "Alan Moore, Dave Gibbons · © DC Comics", source: "https://getcomics.org/dc/watchmen-collection-1986-2013/", kind: "page" },
      { src: "/panels/watchmen-p2.webp", caption: "Rorschach visits Adrian Veidt in his tower.", credit: "Alan Moore, Dave Gibbons · © DC Comics", source: "https://getcomics.org/dc/watchmen-collection-1986-2013/", kind: "page" },
      { src: "/panels/watchmen-p3.webp", caption: "Veidt watches the city from his office, with his toys of Ozymandias.", credit: "Alan Moore, Dave Gibbons · © DC Comics", source: "https://getcomics.org/dc/watchmen-collection-1986-2013/", kind: "page" },
      { src: "/panels/watchmen-1.webp", caption: "Walter Kovacs and Rorschach.", credit: "Alan Moore & Dave Gibbons · © DC Comics", source: WP("Kovacs_Rorschach.png"), kind: "panel" },
      { src: "/panels/watchmen-2.webp", caption: "The mirrored centre spread of \"Fearful Symmetry\".", credit: "Alan Moore, Dave Gibbons & John Higgins · © DC Comics", source: WP("Watchmen_Fearful_Symmetry.png"), kind: "panel" },
    ],
  },
  "wonder-woman-historia": {
    moments: [
      { title: "The goddesses gather", where: "Book One", text: "The goddesses of Olympus secretly make the Amazons, out of anger at what men have done to women." },
      { title: "Hippolyta's crown", where: "Book Two", text: "A queen rises, and the price of keeping the Amazons hidden grows." },
      { title: "War with Heracles", where: "Book Three", text: "Betrayal, chains and a new home. The founding wound that made Themyscira." },
    ],
    panels: [
      { src: "/panels/wonder-woman-historia-p1.webp", caption: "Title page.", credit: "Kelly Sue DeConnick & Phil Jimenez · © DC Comics", source: "https://bleedingcool.com/comics/wonder-woman-historia-the-amazons-1-preview-big-promises/", kind: "page", w: 1000, h: 1280 },
      { src: "/panels/wonder-woman-historia-p2.webp", caption: "The goddesses: Hestia, Artemis, Demeter, Hecate, Aphrodite and Athena.", credit: "Kelly Sue DeConnick & Phil Jimenez · © DC Comics", source: "https://bleedingcool.com/comics/wonder-woman-historia-the-amazons-1-preview-big-promises/", kind: "page", w: 1800, h: 1151 },
      { src: "/panels/wonder-woman-historia-p3.webp", caption: "Hera, with her peacock.", credit: "Kelly Sue DeConnick & Phil Jimenez · © DC Comics", source: "https://bleedingcool.com/comics/wonder-woman-historia-the-amazons-1-preview-big-promises/", kind: "page", w: 1800, h: 1151 },
      { src: "/panels/wonder-woman-historia-p4.webp", caption: "Painted vases telling what women have suffered.", credit: "Kelly Sue DeConnick & Phil Jimenez · © DC Comics", source: "https://bleedingcool.com/comics/wonder-woman-historia-the-amazons-1-preview-big-promises/", kind: "page", w: 1800, h: 1151 },
      { src: "/panels/wonder-woman-historia-p5.webp", caption: "A hall of painted vases.", credit: "Kelly Sue DeConnick & Phil Jimenez · © DC Comics", source: "https://bleedingcool.com/comics/wonder-woman-historia-the-amazons-1-preview-big-promises/", kind: "page", w: 1800, h: 1151 },
      { src: "/panels/wonder-woman-historia-p6.webp", caption: "Hera in all her finery: \"Enough.\"", credit: "Kelly Sue DeConnick & Phil Jimenez · © DC Comics", source: "https://bleedingcool.com/comics/wonder-woman-historia-the-amazons-1-preview-big-promises/", kind: "page", w: 1800, h: 1151 },
    ],
  },
  "wonder-woman-rebirth": {
    moments: [
      { title: "The Lies", where: "#1–23 (odd)", text: "Diana discovers her memories of home have been tampered with. She can't find Themyscira, and doesn't know what is true." },
      { title: "Year One", where: "#2–24 (even)", text: "A fresh telling of Diana's first days in the world of men, with Steve Trevor and Barbara Minerva." },
      { title: "Cheetah", where: "Throughout", text: "Rucka makes Barbara Minerva a tragic friend cursed by a god, as much as she is a villain." },
    ],
    panels: [
      { src: "/panels/wonder-woman-rebirth-p1.webp", caption: "Diana and Etta Candy at the lab.", credit: "Greg Rucka, Nicola Scott, Liam Sharp · © DC Comics", source: "https://getcomics.org/dc/wonder-woman-rebirth-deluxe-edition-book-3-2019/", kind: "page" },
      { src: "/panels/wonder-woman-rebirth-p2.webp", caption: "A wedding.", credit: "Greg Rucka, Nicola Scott, Liam Sharp · © DC Comics", source: "https://getcomics.org/dc/wonder-woman-rebirth-deluxe-edition-book-3-2019/", kind: "page" },
      { src: "/panels/wonder-woman-rebirth-p3.webp", caption: "The wedding party, with Diana in the crowd.", credit: "Greg Rucka, Nicola Scott, Liam Sharp · © DC Comics", source: "https://getcomics.org/dc/wonder-woman-rebirth-deluxe-edition-book-3-2019/", kind: "page" },
    ],
  },
  "batman-no-mans-land": {
    moments: [
      { title: "Gotham is cut off", where: "No Man's Land #1", text: "After the earthquake, the U.S. government declares Gotham uninhabitable, blows the bridges and leaves the people who refused to go to fend for themselves." },
      { title: "A new Batgirl", where: "Early months", text: "Batman is nowhere to be seen for months. A new Batgirl appears instead, and the city's gangs divide up the ruins." },
      { title: "Gordon on trial", where: "Mid-year", text: "Two-Face puts Jim Gordon on trial for breaking their deal, and the case turns on which side of Harvey Dent shows up." },
      { title: "Christmas Eve", where: "Finale", text: "As the city is reopened, the Joker kills Sarah Essen Gordon, and Batman has to stop Jim from crossing the line." },
    ],
    panels: [
      { src: "/panels/batman-no-mans-land-p1.webp", caption: "A news helicopter is warned out of Gotham's restricted airspace.", credit: "Various · © DC Comics", source: "https://getcomics.org/dc/batman-no-mans-land-vol-1-2011/", kind: "page" },
      { src: "/panels/batman-no-mans-land-p2.webp", caption: "Inside the city, food is what everyone fights over.", credit: "Various · © DC Comics", source: "https://getcomics.org/dc/batman-no-mans-land-vol-1-2011/", kind: "page" },
      { src: "/panels/batman-no-mans-land-p3.webp", caption: "“He took my sandwich!” Theft and payback on the streets.", credit: "Various · © DC Comics", source: "https://getcomics.org/dc/batman-no-mans-land-vol-1-2011/", kind: "page" },
      { src: "/panels/batman-no-mans-land-p4.webp", caption: "The new economy: a phone, a Rolex, a flashlight with batteries, or an apple.", credit: "Various · © DC Comics", source: "https://getcomics.org/dc/batman-no-mans-land-vol-1-5-tpb-1999/", kind: "page" },
    ],
  },
  "batman-curse-of-the-white-knight": {
    moments: [
      { title: "The Joker returns", where: "#1", text: "The Joker is back, and he recruits Azrael, Jean-Paul Valley, to bring Gotham down." },
      { title: "The Wayne secret", where: "#2–5", text: "The Joker exposes what the Wayne family did when Gotham was founded, and Bruce's ancestry stops being something to be proud of." },
      { title: "Gordon falls", where: "#6–7", text: "Azrael kills Jim Gordon." },
      { title: "The unmasking", where: "#8", text: "Bruce tells Gotham that he is Batman, and goes to prison for it." },
    ],
    panels: [
      { src: "/panels/batman-curse-of-the-white-knight-p1.webp", caption: "A secret passage behind the Joker's old cell at Arkham.", credit: "Sean Murphy · © DC Comics", source: "https://getcomics.org/dc/batman-curse-of-the-white-knight-tpb-2020/", kind: "page" },
      { src: "/panels/batman-curse-of-the-white-knight-p2.webp", caption: "At the bottom of an old well: blood on the wall, and a buried body.", credit: "Sean Murphy · © DC Comics", source: "https://getcomics.org/dc/batman-curse-of-the-white-knight-tpb-2020/", kind: "page" },
    ],
  },
  "batman-beyond-the-white-knight": {
    moments: [
      { title: "Behind bars", where: "#1", text: "Years after unmasking, Bruce Wayne is in prison, and Derek Powers has taken the Wayne assets and the GTO." },
      { title: "A new Batman", where: "#1–2", text: "Terry McGinnis steals a Batsuit, and Gotham has a new Batman." },
      { title: "Bruce breaks out", where: "#2–4", text: "Only the original Batman sees the danger in Powers' Gotham, and he breaks out to stop it, and to end the mantle for good." },
    ],
    panels: [
      { src: "/panels/batman-beyond-the-white-knight-p1.webp", caption: "Years in a cell: an old Bruce Wayne looks back on how it all went wrong.", credit: "Sean Murphy · © DC Comics", source: "https://getcomics.org/dc/batman-beyond-the-white-knight-tpb-2023/", kind: "page" },
      { src: "/panels/batman-beyond-the-white-knight-p2.webp", caption: "“My mistake wasn't training you”: Bruce on the Robins he raised.", credit: "Sean Murphy · © DC Comics", source: "https://getcomics.org/dc/batman-beyond-the-white-knight-tpb-2023/", kind: "page" },
      { src: "/panels/batman-beyond-the-white-knight-p3.webp", caption: "An apology through the glass, then something crashes through the wall.", credit: "Sean Murphy · © DC Comics", source: "https://getcomics.org/dc/batman-beyond-the-white-knight-tpb-2023/", kind: "page" },
    ],
  },
  "assorted-crisis-events": {
    moments: [
      { title: "Time is having a crisis", where: "#1", text: "Cavemen and Victorian debutantes on city streets, commuters trapped in time loops, and a bus that turns into the Neolithic." },
      { title: "Crisis on Hearth-Two", where: "#3", text: "When their Earth burns, the people of the town of Hearth escape into a near-identical universe. Will their doubles take them in?" },
      { title: "Slipping through time", where: "#6–9", text: "Sasha cares for a husband who is coming unstuck in time, and Tom keeps finding dead bodies with his face and fingerprints." },
      { title: "Into the gutters", where: "#6–9", text: "A homeless comic book artist falls into the gutters, literally, and the temporal gig economy gets a look." },
    ],
    panels: [
      { src: "/panels/assorted-crisis-events-p1.webp", caption: "\"This is how the world ends\": a broken clock, still ticking.", credit: "Deniz Camp & Eric Zawadzki · © Image Comics", source: "https://graphicpolicy.com/2025/03/10/preview-assorted-crisis-events-1/", kind: "page", w: 1000, h: 1518 },
      { src: "/panels/assorted-crisis-events-p2.webp", caption: "\"It's World War three or four out there today.\" Another apocalypse outside the window.", credit: "Deniz Camp & Eric Zawadzki · © Image Comics", source: "https://graphicpolicy.com/2025/03/10/preview-assorted-crisis-events-1/", kind: "page", w: 1000, h: 1518 },
      { src: "/panels/assorted-crisis-events-p3.webp", caption: "\"Like I said, I can't keep track.\"", credit: "Deniz Camp & Eric Zawadzki · © Image Comics", source: "https://graphicpolicy.com/2025/03/10/preview-assorted-crisis-events-1/", kind: "page", w: 1000, h: 1518 },
      { src: "/panels/assorted-crisis-events-p4.webp", caption: "Mr. Suleiman, the corner store, and a neighbourhood used to explosions.", credit: "Deniz Camp & Eric Zawadzki · © Image Comics", source: "https://graphicpolicy.com/2025/03/10/preview-assorted-crisis-events-1/", kind: "page", w: 1000, h: 1518 },
      { src: "/panels/assorted-crisis-events-p5.webp", caption: "\"All Against All\": the end of the world is a popular genre. Then the phone alert arrives.", credit: "Deniz Camp & Eric Zawadzki · © Image Comics", source: "https://graphicpolicy.com/2025/03/10/preview-assorted-crisis-events-1/", kind: "page", w: 1000, h: 1519 },
      { src: "/panels/assorted-crisis-events-p6.webp", caption: "A man turned to blue light as time breaks down around him.", credit: "Deniz Camp & Eric Zawadzki · © Image Comics", source: "https://graphicpolicy.com/2025/03/10/preview-assorted-crisis-events-1/", kind: "page", w: 1000, h: 1518 },
      { src: "/panels/assorted-crisis-events-p7.webp", caption: "\"Most call it the Crisis\": strange, terrible things happen all the time now.", credit: "Deniz Camp & Eric Zawadzki · © Image Comics", source: "https://graphicpolicy.com/2025/03/10/preview-assorted-crisis-events-1/", kind: "page", w: 1000, h: 1518 },
      { src: "/panels/assorted-crisis-events-p8.webp", caption: "Past, present and future, all mixed up.", credit: "Deniz Camp & Eric Zawadzki · © Image Comics", source: "https://graphicpolicy.com/2025/03/10/preview-assorted-crisis-events-1/", kind: "page", w: 1000, h: 1518 },
      { src: "/panels/assorted-crisis-events-p9.webp", caption: "\"Crisis forever, crisis for always!\" People on the street, screaming about terrible futures.", credit: "Deniz Camp & Eric Zawadzki · © Image Comics", source: "https://graphicpolicy.com/2025/03/10/preview-assorted-crisis-events-1/", kind: "page", w: 1000, h: 1518 },
      { src: "/panels/assorted-crisis-events-1.webp", caption: "Issue #3 cover: Crisis on Hearth-Two.", credit: "Deniz Camp & Eric Zawadzki · © Image Comics", source: "https://getcomics.org/other-comics/assorted-crisis-events-3-2025/", kind: "artwork" },
    ],
  },
  "invincible-universe-battle-beast": {
    moments: [
      { title: "A death wish", where: "#1", text: "Battle Beast's thirst for battle threatens the people he loves, so he goes looking for the one warrior who can kill him." },
      { title: "Betrayed", where: "#3", text: "Someone dares to betray Battle Beast." },
      { title: "Battle Beast goes to war", where: "#6", text: "A threat that longtime Invincible readers will recognise emerges." },
      { title: "The Emissary", where: "#7–12", text: "The titans of Fantania, then visitors from a faraway empire, try to finish him." },
    ],
    panels: [
      { src: "/panels/invincible-universe-battle-beast-1.webp", caption: "Issue #6 cover.", credit: "Robert Kirkman & Ryan Ottley · © Skybound / Image Comics", source: "https://getcomics.org/other-comics/invincible-universe-battle-beast-6-2025/", kind: "artwork" },
    ],
  },
  "dceased": {
    moments: [
      { title: "Anti-Life goes online", where: "DCeased #1", text: "Darkseid's Anti-Life Equation, mixed with Cyborg's technology, spreads through every screen on Earth. Six hundred million people turn in a day." },
      { title: "The Unkillables", where: "Unkillables #1–3", text: "Vandal Savage has prepared for the end of the world for millennia, and assembles mercenaries and killers to see him through it." },
      { title: "Dead Planet", where: "Dead Planet #1–7", text: "Years later, the survivors return to a dead Earth, and an undead Darkseid rises." },
      { title: "War of the Undead Gods", where: "#1–8", text: "The Anti-Life Equation spreads into the cosmos, and the last hope is the most powerful hero to survive the first outbreak." },
    ],
    panels: [
      { src: "/panels/dceased-p1.webp", caption: "Superman visits Mister Miracle and Big Barda, and hears the world start screaming.", credit: "Tom Taylor & Trevor Hairsine · © DC Comics", source: "https://getcomics.org/dc/dceased-1-6-2019/", kind: "page" },
      { src: "/panels/dceased-p2.webp", caption: "“The world is screaming”: the outbreak reaches Metropolis.", credit: "Tom Taylor & Trevor Hairsine · © DC Comics", source: "https://getcomics.org/dc/dceased-1-6-2019/", kind: "page" },
      { src: "/panels/dceased-p3.webp", caption: "Lois and Jon at home in Metropolis.", credit: "Tom Taylor & Trevor Hairsine · © DC Comics", source: "https://getcomics.org/dc/dceased-1-6-2019/", kind: "page" },
      { src: "/panels/dceased-p4.webp", caption: "Dead Planet: the survivors at the new Hall of Justice.", credit: "Tom Taylor & Trevor Hairsine · © DC Comics", source: "https://getcomics.org/dc/dceased-dead-planet-tpb-2021/", kind: "page" },
      { src: "/panels/dceased-3.webp", caption: "Cover of the War of the Undead Gods collection.", credit: "Tom Taylor · © DC Comics", source: "https://getcomics.org/dc/dceased-war-of-the-undead-gods-tpb-2023/", kind: "artwork" },
    ],
  },
  "dc-k-o": {
    moments: [
      { title: "The Heart of Apokolips", where: "#1", text: "Earth becomes a battlefield as Darkseid prepares to return, and the only way to stop him is a tournament forged by gods." },
      { title: "Hero against hero", where: "#1–3", text: "The Justice League and its allies fight each other, and the power at stake corrupts the people who touch it." },
      { title: "The Absolute trinity", where: "#4", text: "Three Omega-charged fighters from the Absolute universe enter the final four, and Booster Gold's true allegiance comes out." },
      { title: "King Omega", where: "#5", text: "Lex Luthor briefly wears the crown before Superman takes it, beats Darkseid, and gives the power up." },
    ],
    panels: [
      { src: "/panels/dc-k-o-p1.webp", caption: "Superman before the bell: \"What's one more fight?\"", credit: "Scott Snyder & Javier Fernández · © DC Comics", source: "https://graphicpolicy.com/2025/10/03/preview-dc-k-o-1/", kind: "page", w: 999, h: 1536 },
      { src: "/panels/dc-k-o-p2.webp", caption: "Title page: \"Chapter One: Into the Ring\".", credit: "Scott Snyder & Javier Fernández · © DC Comics", source: "https://graphicpolicy.com/2025/10/03/preview-dc-k-o-1/", kind: "page", w: 1800, h: 1384 },
      { src: "/panels/dc-k-o-p3.webp", caption: "Game night with the Justice League, their friends and families.", credit: "Scott Snyder & Javier Fernández · © DC Comics", source: "https://graphicpolicy.com/2025/10/03/preview-dc-k-o-1/", kind: "page", w: 999, h: 1536 },
      { src: "/panels/dc-k-o-p4.webp", caption: "An hour later, the game is still not over.", credit: "Scott Snyder & Javier Fernández · © DC Comics", source: "https://graphicpolicy.com/2025/10/03/preview-dc-k-o-1/", kind: "page", w: 999, h: 1536 },
      { src: "/panels/dc-k-o-p5.webp", caption: "Darkseid, and a city on fire.", credit: "Scott Snyder & Javier Fernández · © DC Comics", source: "https://graphicpolicy.com/2025/10/03/preview-dc-k-o-1/", kind: "page", w: 1800, h: 1384 },
      { src: "/panels/dc-k-o-1.webp", caption: "Issue #5 cover: the final battle for the Heart of Apokolips.", credit: "Scott Snyder & Javi Fernández · © DC Comics", source: "https://getcomics.org/dc/dc-k-o-5-2026/", kind: "artwork" },
    ],
  },
  "alias": {
    moments: [
      { title: "The wrong photograph", where: "#1–5", text: "Jessica's first big case leaves her holding proof of Captain America's secret identity, and her life becomes expendable." },
      { title: "Rick Jones", where: "#11–15", text: "A missing-person case about a man who says he is Rick Jones, the Hulk's old sidekick." },
      { title: "The Purple Man", where: "#24–28", text: "The truth about Jessica's past comes out: Zebediah Killgrave held her under mind control for months." },
      { title: "Luke", where: "#28", text: "The series ends with Jessica pregnant, and a future with Luke Cage." },
    ],
    panels: [
      { src: "/panels/alias-p1.webp", caption: "At the station, under a poster of Ms. Marvel, Jessica's old friend Carol Danvers.", credit: "Brian Michael Bendis & Michael Gaydos · © Marvel", source: "https://getcomics.org/marvel/jessica-jones-alias-vol-1-4-tpb-2015/", kind: "page" },
      { src: "/panels/alias-p2.webp", caption: "Leaving the precinct: the police remind Jessica she is not above the law.", credit: "Brian Michael Bendis & Michael Gaydos · © Marvel", source: "https://getcomics.org/marvel/jessica-jones-alias-vol-1-4-tpb-2015/", kind: "page" },
      { src: "/panels/alias-p3.webp", caption: "Alias Investigations, after hours.", credit: "Brian Michael Bendis & Michael Gaydos · © Marvel", source: "https://getcomics.org/marvel/jessica-jones-alias-vol-1-4-tpb-2015/", kind: "page" },
    ],
  },
  "daredevil-chip-zdarsky": {
    moments: [
      { title: "Know Fear", where: "#1–5", text: "Back on the rooftops after nearly dying, Matt fights a burglar, and the man dies. Daredevil hangs up the costume." },
      { title: "Elektra in red", where: "#21–", text: "Elektra puts on the Daredevil costume to protect Hell's Kitchen while Matt can't." },
      { title: "Penance", where: "#25–", text: "Matt turns himself in for the killing and serves his sentence." },
      { title: "Devil's Reign", where: "2021–22", text: "Mayor Wilson Fisk outlaws vigilantes and turns the city's power against every hero in New York." },
    ],
    panels: [
      { src: "/panels/daredevil-chip-zdarsky-p1.webp", caption: "Recovering, Matt feels his world shrink to the walls around him.", credit: "Chip Zdarsky & Marco Checchetto · © Marvel", source: "https://getcomics.org/marvel/daredevil-by-chip-zdarsky-omnibus-vol-1-2024/", kind: "page" },
      { src: "/panels/daredevil-chip-zdarsky-p2.webp", caption: "Daredevil over Hell's Kitchen.", credit: "Chip Zdarsky & Marco Checchetto · © Marvel", source: "https://getcomics.org/marvel/daredevil-by-chip-zdarsky-omnibus-vol-1-2024/", kind: "page" },
    ],
  },
  "planet-hulk": {
    moments: [
      { title: "Exiled", where: "Prologue", text: "The Illuminati trick the Hulk onto a shuttle and launch him into space." },
      { title: "Gladiator", where: "Exile", text: "He crashes on Sakaar and is sold into the arena, where he forms the Warbound with Miek, Korg, Hiroim, Elloe and No-Name." },
      { title: "The Green Scar", where: "Anarchy", text: "The Hulk leads a revolution against the Red King and becomes king of Sakaar, with Caiera at his side." },
      { title: "The ship explodes", where: "Finale", text: "The shuttle that brought him explodes, destroying the capital and killing Caiera. The Hulk sets course for Earth: World War Hulk." },
    ],
    panels: [
      { src: "/panels/planet-hulk-p1.webp", caption: "Caiera and the Red King's forces bring the Hulk down.", credit: "Greg Pak & Carlo Pagulayan · © Marvel Comics", source: "https://getcomics.org/marvel/incredible-hulk-planet-hulk-2007/", kind: "page" },
      { src: "/panels/planet-hulk-p2.webp", caption: "The Hulk against the Red King's gladiators.", credit: "Greg Pak & Carlo Pagulayan · © Marvel Comics", source: "https://getcomics.org/marvel/incredible-hulk-planet-hulk-2007/", kind: "page" },
      { src: "/panels/planet-hulk-p3.webp", caption: "The Hulk fights an armored opponent in the arena.", credit: "Greg Pak & Carlo Pagulayan · © Marvel Comics", source: "https://getcomics.org/marvel/incredible-hulk-planet-hulk-2007/", kind: "page" },
    ],
  },
  "civil-war": {
    moments: [
      { title: "Stamford", where: "#1", text: "The New Warriors attack Nitro on a reality show, and the blast kills hundreds, including a school full of children." },
      { title: "Unmasked", where: "#2", text: "Peter Parker reveals that he is Spider-Man on live television, to support registration." },
      { title: "Goliath", where: "#4", text: "A clone of Thor built by Tony Stark and Reed Richards kills Bill Foster in the first big battle." },
      { title: "Surrender", where: "#7", text: "In the final battle, Captain America sees what the fight is doing to the city and surrenders." },
    ],
    panels: [
      { src: "/panels/civil-war-p1.webp", caption: "Stamford: heroes dig through the ruins of the school for survivors.", credit: "Mark Millar & Steve McNiven · © Marvel", source: "https://getcomics.org/marvel/civil-war-1-7/", kind: "page" },
      { src: "/panels/civil-war-p2.webp", caption: "In the rubble, the first talk of witch hunts.", credit: "Mark Millar & Steve McNiven · © Marvel", source: "https://getcomics.org/marvel/civil-war-1-7/", kind: "page" },
      { src: "/panels/civil-war-p3.webp", caption: "A funeral for the children of Stamford, and a congregation that blames the heroes.", credit: "Mark Millar & Steve McNiven · © Marvel", source: "https://getcomics.org/marvel/civil-war-1-7/", kind: "page" },
    ],
  },
  "house-of-m": {
    moments: [
      { title: "What to do about Wanda", where: "#1", text: "After Avengers Disassembled, the Avengers and the X-Men meet to decide what to do about the Scarlet Witch, whose powers have broken." },
      { title: "A world remade", where: "#1", text: "Wanda rewrites reality: mutants rule the world, Magneto is king, and every hero is living the life they always wanted." },
      { title: "Wolverine remembers", where: "#2–5", text: "Wolverine remembers everything, and Layla Miller helps him wake the others up." },
      { title: "No more mutants", where: "#7–8", text: "Three words from Wanda, and most of the world's mutants lose their powers." },
    ],
    panels: [
      { src: "/panels/house-of-m-p1.webp", caption: "The heroes ask Doctor Strange whether anything can help Wanda. He doesn't know.", credit: "Brian Michael Bendis & Olivier Coipel · © Marvel", source: "https://getcomics.org/marvel/house-of-m-tpb-collection-2006-2016/", kind: "page" },
      { src: "/panels/house-of-m-p2.webp", caption: "Avengers and X-Men argue over Wanda's fate. “Should we vote?”", credit: "Brian Michael Bendis & Olivier Coipel · © Marvel", source: "https://getcomics.org/marvel/house-of-m-tpb-collection-2006-2016/", kind: "page" },
      { src: "/panels/house-of-m-p3.webp", caption: "“Wanda was like a sister to me.” The teams decide to go together.", credit: "Brian Michael Bendis & Olivier Coipel · © Marvel", source: "https://getcomics.org/marvel/house-of-m-tpb-collection-2006-2016/", kind: "page" },
    ],
  },
  "avengers-disassembled": {
    moments: [
      { title: "Jack of Hearts", where: "Avengers #500", text: "A dead Jack of Hearts walks up to the mansion and explodes, killing Scott Lang." },
      { title: "The Vision", where: "#500", text: "The Vision crashes a Quinjet into the mansion and releases a swarm of Ultrons, and She-Hulk tears him apart." },
      { title: "Hawkeye's last flight", where: "#502", text: "A Kree armada attacks, and Hawkeye dies flying a Kree soldier's jetpack into their ship." },
      { title: "The Scarlet Witch", where: "#503", text: "Doctor Strange reveals the truth: Wanda, driven mad by the memory of her lost children, caused it all. Magneto takes her away." },
    ],
    panels: [
      { src: "/panels/avengers-disassembled-p1.webp", caption: "The first explosion tears through the mansion grounds.", credit: "Brian Michael Bendis & David Finch · © Marvel", source: "https://getcomics.org/marvel/avengers-disassembled-tpb-2006/", kind: "page" },
      { src: "/panels/avengers-disassembled-p2.webp", caption: "Avengers Mansion burns.", credit: "Brian Michael Bendis & David Finch · © Marvel", source: "https://getcomics.org/marvel/avengers-disassembled-tpb-2006/", kind: "page" },
      { src: "/panels/avengers-disassembled-p3.webp", caption: "The Vision arrives, no longer in control of his own body.", credit: "Brian Michael Bendis & David Finch · © Marvel", source: "https://getcomics.org/marvel/avengers-disassembled-tpb-2006/", kind: "page" },
    ],
  },
  "days-of-future-past": {
    moments: [
      { title: "2013", where: "Uncanny X-Men #141", text: "In the future, Sentinels rule North America and the last mutants live in internment camps. Kate Pryde is sent back in time." },
      { title: "Back to 1980", where: "#141", text: "Kate's mind wakes up in young Kitty Pryde, with a warning: stop the Brotherhood from assassinating Senator Robert Kelly." },
      { title: "The last stand", where: "#141–142", text: "In the future, Wolverine, Storm, Colossus and the others die one by one attacking the Baxter Building." },
      { title: "Demon", where: "#143", text: "Alone in the mansion at Christmas, Kitty Pryde fights an N'Garai demon." },
    ],
    panels: [
      { src: "/panels/days-of-future-past-p1.webp", caption: "Uncanny X-Men #138: Cyclops remembers Kitty Pryde joining the team.", credit: "Chris Claremont & John Byrne · © Marvel", source: "https://getcomics.org/marvel/x-men-days-of-future-past-tpb-2014/", kind: "page" },
      { src: "/panels/days-of-future-past-p2.webp", caption: "Cyclops remembers Jean: Dark Phoenix, the Shi'ar, and her death on the moon.", credit: "Chris Claremont & John Byrne · © Marvel", source: "https://getcomics.org/marvel/x-men-days-of-future-past-tpb-2014/", kind: "page" },
      { src: "/panels/days-of-future-past-p3.webp", caption: "After Jean: Magneto, Alpha Flight, and an X-Men that has to go on.", credit: "Chris Claremont & John Byrne · © Marvel", source: "https://getcomics.org/marvel/x-men-days-of-future-past-tpb-2014/", kind: "page" },
    ],
  },
  "king-in-black": {
    moments: [
      { title: "The Sentry falls", where: "#1", text: "The Avengers send in the Sentry as their big gun. Knull tears him in half and absorbs the Void." },
      { title: "Lights out", where: "#1", text: "Symbiote dragons wrap the Earth in a sphere and cut off the sun. Knull rips the Venom symbiote off Eddie and drops him from the sky." },
      { title: "Dylan fights back", where: "Main series", text: "Eddie's son can free people from the symbiotes. That makes him both the best hope and Knull's real target." },
      { title: "A new King in Black", where: "#5", text: "Chosen by the Enigma Force, Eddie returns as Captain Universe, destroys Knull in the sun and inherits the symbiote hive." },
    ],
    panels: [
      { src: "/panels/king-in-black-p1.webp", caption: "“He's here.” Eddie Brock warns Captain America that Knull has arrived.", credit: "Donny Cates & Ryan Stegman · © Marvel", source: "https://www.marvel.com/articles/comics/knull-sets-his-sights-on-earth-in-king-in-black-1", kind: "page", w: 1000, h: 1518 },
      { src: "/panels/king-in-black-p2.webp", caption: "Venom swings over the city while the phones light up.", credit: "Donny Cates & Ryan Stegman · © Marvel", source: "https://www.marvel.com/articles/comics/knull-sets-his-sights-on-earth-in-king-in-black-1", kind: "page", w: 1800, h: 1393 },
      { src: "/panels/king-in-black-p3.webp", caption: "Eddie watches Dylan sleep, wishing he could keep him out of this.", credit: "Donny Cates & Ryan Stegman · © Marvel", source: "https://www.marvel.com/articles/comics/knull-sets-his-sights-on-earth-in-king-in-black-1", kind: "page", w: 1000, h: 1518 },
      { src: "/panels/king-in-black-p4.webp", caption: "Avengers Mountain: a leftover Kree and Skrull armada becomes a minefield.", credit: "Donny Cates & Ryan Stegman · © Marvel", source: "https://www.marvel.com/articles/comics/knull-sets-his-sights-on-earth-in-king-in-black-1", kind: "page", w: 1000, h: 1518 },
      { src: "/panels/king-in-black-p5.webp", caption: "The minefield goes off among the symbiote dragons.", credit: "Donny Cates & Ryan Stegman · © Marvel", source: "https://www.marvel.com/articles/comics/knull-sets-his-sights-on-earth-in-king-in-black-1", kind: "page", w: 1800, h: 1390 },
    ],
  },
  "the-sandman": {
    moments: [
      { title: "Sleep of the Just", where: "#1", text: "An occult order tries to capture Death and gets her brother Dream instead. He waits decades in a glass prison for one mistake." },
      { title: "24 Hours", where: "#6", text: "John Dee, holding Dream's ruby, spends a day in a diner slowly destroying everyone inside." },
      { title: "The Sound of Her Wings", where: "#8", text: "Dream spends a day with his sister Death as she does her work, and she turns out to be the kindest of the Endless." },
      { title: "Season of Mists", where: "#21–28", text: "Lucifer closes Hell and gives Dream the key. Gods, demons and faeries all come asking for it." },
      { title: "The Kindly Ones", where: "#57–69", text: "Lyta Hall sends the Furies after Dream. He takes his sister's hand, and Daniel becomes the new Dream." },
    ],
    panels: [
      { src: "/panels/the-sandman-p1.webp", caption: "Wych Cross, June 1916: Dr. Hathaway arrives at Roderick Burgess's house.", credit: "Neil Gaiman, Sam Kieth, Mike Dringenberg · © DC Comics", source: "https://www.dcuniverseinfinite.com/comics/book/the-sandman-1/211cf121-ef88-4aa4-b2e4-97aec2d9edf4", kind: "page", w: 1000, h: 1538 },
      { src: "/panels/the-sandman-p2.webp", caption: "Hathaway hands over the Magdalene Grimoire: “No one need ever die again.”", credit: "Neil Gaiman, Sam Kieth, Mike Dringenberg · © DC Comics", source: "https://www.dcuniverseinfinite.com/comics/book/the-sandman-1/211cf121-ef88-4aa4-b2e4-97aec2d9edf4", kind: "page", w: 1000, h: 1538 },
      { src: "/panels/the-sandman-p3.webp", caption: "Dreamers around the world, four days later, and Burgess dreaming of Death.", credit: "Neil Gaiman, Sam Kieth, Mike Dringenberg · © DC Comics", source: "https://www.dcuniverseinfinite.com/comics/book/the-sandman-1/211cf121-ef88-4aa4-b2e4-97aec2d9edf4", kind: "page", w: 1000, h: 1538 },
    ],
  },
  "batman-dark-victory": {
    moments: [
      { title: "Holiday goes free", where: "Early issues", text: "Alberto Falcone is released to house arrest, and Clancy O'Hara is found hanged from a bridge with a hangman puzzle pinned to him." },
      { title: "Two-Face saves Gordon", where: "Middle issues", text: "Gordon is nearly hanged on the roof of his own precinct. Harvey Dent rescues him and insists he is not the killer." },
      { title: "An orphan at the manor", where: "Middle issues", text: "Dick Grayson's parents are killed in a mob sabotage, and Bruce sees himself in the boy." },
      { title: "Hangman unmasked", where: "Finale", text: "The killer is Sofia Falcone, who faked needing a wheelchair and targeted the people who helped Dent's career." },
      { title: "The oath", where: "Finale", text: "Dick puts on a costume to help Batman, and takes his oath in the Batcave." },
    ],
    panels: [
      { src: "/panels/batman-dark-victory-p1.webp", caption: "The credits page: Batman and Robin over Gotham.", credit: "Jeph Loeb & Tim Sale · © DC Comics", source: "https://www.dcuniverseinfinite.com/comics/book/batman-dark-victory-1999-1/93e9c27d-cc0b-4b58-ba44-30c47a9f8d87", kind: "page", w: 1000, h: 1541 },
      { src: "/panels/batman-dark-victory-p2.webp", caption: "“I am alone.” Young Bruce Wayne in Crime Alley.", credit: "Jeph Loeb & Tim Sale · © DC Comics", source: "https://www.dcuniverseinfinite.com/comics/book/batman-dark-victory-1999-1/93e9c27d-cc0b-4b58-ba44-30c47a9f8d87", kind: "page", w: 1000, h: 1538 },
      { src: "/panels/batman-dark-victory-p3.webp", caption: "The night the Waynes died, in Tim Sale's ink wash.", credit: "Jeph Loeb & Tim Sale · © DC Comics", source: "https://www.dcuniverseinfinite.com/comics/book/batman-dark-victory-1999-1/93e9c27d-cc0b-4b58-ba44-30c47a9f8d87", kind: "page", w: 1000, h: 1538 },
    ],
  },
  "nightwing-chuck-dixon": {
    moments: [
      { title: "Welcome to Blüdhaven", where: "#1", text: "Twenty-one gangsters float into Gotham with broken necks. Batman sends Nightwing south to find out why, and he stays." },
      { title: "Blockbuster's city", where: "Ongoing", text: "Roland Desmond runs Blüdhaven's underworld, and Nightwing and Oracle take his operation apart piece by piece." },
      { title: "Soames becomes Torque", where: "Ongoing", text: "Blockbuster twists the crooked inspector Dudley Soames's head right around. Soames survives, and comes back as Torque." },
      { title: "Nite-Wing", where: "Ongoing", text: "Tad Ryerstad wants to be a hero for all the wrong reasons, and beats an undercover FBI agent to death." },
    ],
    panels: [
      { src: "/panels/nightwing-chuck-dixon-p1.webp", caption: "“Things just aren't working out for me today.” Nightwing, cuffed to a sunken car.", credit: "Chuck Dixon & Scott McDaniel · © DC Comics", source: "https://www.dcuniverseinfinite.com/comics/book/nightwing-1996-1/7a7f7996-7146-495d-8ca1-13e005f13d34", kind: "page", w: 1000, h: 1538 },
      { src: "/panels/nightwing-chuck-dixon-p2.webp", caption: "Four minutes of air, and a lock to pick.", credit: "Chuck Dixon & Scott McDaniel · © DC Comics", source: "https://www.dcuniverseinfinite.com/comics/book/nightwing-1996-1/7a7f7996-7146-495d-8ca1-13e005f13d34", kind: "page", w: 1000, h: 1538 },
      { src: "/panels/nightwing-chuck-dixon-p3.webp", caption: "Twenty-one dead men, and one lead: Blüdhaven.", credit: "Chuck Dixon & Scott McDaniel · © DC Comics", source: "https://www.dcuniverseinfinite.com/comics/book/nightwing-1996-1/7a7f7996-7146-495d-8ca1-13e005f13d34", kind: "page", w: 1000, h: 1538 },
    ],
  },
  "the-final-night": {
    moments: [
      { title: "Dusk's warning", where: "Prologue and #1", text: "New Tamaran is destroyed. The alien Dusk reaches Earth to say it is next, but nobody can understand her." },
      { title: "The sun goes out", where: "#1", text: "Superman and other heroes make a second sun as a decoy. The Sun-Eater swallows it, then takes the real one." },
      { title: "Hope in the cold", where: "Middle issues", text: "Dusk is ready to abandon Earth until a group of strangers offers her shelter." },
      { title: "Parallax", where: "#4", text: "Hal Jordan sacrifices himself to absorb the Sun-Eater and reignite the sun." },
    ],
    panels: [
      { src: "/panels/the-final-night-p1.webp", caption: "The cover of the original sneak-preview prologue.", credit: "Karl Kesel, Stuart Immonen & José Marzán Jr. · © DC Comics", source: "https://www.dcuniverseinfinite.com/comics/book/the-final-night-1996-1/2e8386d8-c18d-4557-9e01-910c9289435f", kind: "page", w: 1000, h: 1532 },
      { src: "/panels/the-final-night-p2.webp", caption: "New Tamaran, already dark: Starfire meets the stranger called a spy.", credit: "Karl Kesel, Stuart Immonen & José Marzán Jr. · © DC Comics", source: "https://www.dcuniverseinfinite.com/comics/book/the-final-night-1996-1/2e8386d8-c18d-4557-9e01-910c9289435f", kind: "page", w: 1000, h: 1538 },
      { src: "/panels/the-final-night-p3.webp", caption: "Queen Komand'r chooses to attack.", credit: "Karl Kesel, Stuart Immonen & José Marzán Jr. · © DC Comics", source: "https://www.dcuniverseinfinite.com/comics/book/the-final-night-1996-1/2e8386d8-c18d-4557-9e01-910c9289435f", kind: "page", w: 1000, h: 1538 },
    ],
  },
  "new-x-men-grant-morrison": {
    moments: [
      { title: "E Is for Extinction", where: "#114–116", text: "Cassandra Nova sends Sentinels to wipe out Genosha. Emma Frost survives in a new diamond form." },
      { title: "Imperial", where: "#118–126", text: "Nova's plan unfolds from inside Xavier's body, while the school fills with new students such as Beak and Angel." },
      { title: "Riot at Xavier's", where: "#134–138", text: "Quentin Quire turns against Xavier's dream and leads a student uprising, fuelled by the drug Kick." },
      { title: "Planet X", where: "#146–150", text: "Xorn takes off his mask in front of Xavier: he is Magneto." },
      { title: "Here Comes Tomorrow", where: "#151–154", text: "A far future, a corrupted Beast, and the last X-Men trying to stop him." },
    ],
    panels: [
      { src: "/panels/new-x-men-grant-morrison-1.webp", caption: "Here Comes Tomorrow, part 3 of 4: the Beast of the far future.", credit: "Marc Silvestri · © Marvel", source: "https://www.marvel.com/comics/issue/14933/new_x-men_2001_114", kind: "artwork" },
    ],
  },
  "the-invisibles": {
    moments: [
      { title: "Dead Beatles", where: "Vol. 1 #1", text: "Dane McGowan, an angry kid from Liverpool, is sent to Harmony House to be made obedient. King Mob breaks him out." },
      { title: "Down and Out in Heaven and Hell", where: "Vol. 1 #2–4", text: "On the streets of London, the old tramp Tom O'Bedlam teaches Dane magic, ending with a leap from Canary Wharf." },
      { title: "Best Man Fall", where: "Vol. 1 #12", text: "The whole life of one faceless guard whom King Mob shot in the first issue. The heroes never look quite the same again." },
      { title: "Entropy in the U.K.", where: "Vol. 1 #17–19", text: "King Mob is captured and tortured by Sir Miles, and hides behind layers of invented identities." },
      { title: "The countdown", where: "Vol. 3 #12–1", text: "The last volume is numbered backwards, down to the end of the world as we know it in 2012." },
    ],
    panels: [
      { src: "/panels/the-invisibles-p1.webp", caption: "The cover of #1.", credit: "Grant Morrison & Steve Yeowell · © DC Comics", source: "https://www.dcuniverseinfinite.com/comics/book/the-invisibles-1994-1/db3d3b70-ce76-4183-933b-c7c248963f16", kind: "page", w: 1000, h: 1549 },
      { src: "/panels/the-invisibles-p2.webp", caption: "“And so we return and begin again.” King Mob meets Elfayed in Egypt.", credit: "Grant Morrison & Steve Yeowell · © DC Comics", source: "https://www.dcuniverseinfinite.com/comics/book/the-invisibles-1994-1/db3d3b70-ce76-4183-933b-c7c248963f16", kind: "page", w: 1000, h: 1538 },
      { src: "/panels/the-invisibles-p3.webp", caption: "Dane's firebomb goes through the school library window.", credit: "Grant Morrison & Steve Yeowell · © DC Comics", source: "https://www.dcuniverseinfinite.com/comics/book/the-invisibles-1994-1/db3d3b70-ce76-4183-933b-c7c248963f16", kind: "page", w: 1000, h: 1538 },
    ],
  },
  "100-bullets": {
    moments: [
      { title: "The briefcase", where: "#1–3", text: "Dizzy Cordova, just out of prison, learns that crooked cops killed her husband and son. Graves gives her the means to answer." },
      { title: "The Trust", where: "Early arcs", text: "The game turns out to be bigger than revenge: thirteen families secretly run the country, and Graves once led their enforcers, the Minutemen." },
      { title: "Croatoa", where: "Throughout", text: "One word wakes the sleeper Minutemen, men living ordinary lives with no memory of what they were." },
      { title: "The last bullet", where: "#100", text: "The war between Graves and the Trust ends as it was always going to, with almost no one left standing." },
    ],
    panels: [
      { src: "/panels/100-bullets-p1.webp", caption: "The cover of #1, by Dave Johnson.", credit: "Brian Azzarello & Eduardo Risso · © DC Comics", source: "https://www.dcuniverseinfinite.com/comics/book/100-bullets-1999-1/ef1a4fd5-9370-4e8c-a9a0-45ddb0beb8fa", kind: "page", w: 1000, h: 1538 },
      { src: "/panels/100-bullets-p2.webp", caption: "The first page: “What's it feel like to be a ghost, Dizzy?”", credit: "Brian Azzarello & Eduardo Risso · © DC Comics", source: "https://www.dcuniverseinfinite.com/comics/book/100-bullets-1999-1/ef1a4fd5-9370-4e8c-a9a0-45ddb0beb8fa", kind: "page", w: 1000, h: 1538 },
    ],
  },
  "red-hood-and-the-outlaws-new-52": {
    moments: [
      { title: "Jailbreak in Qurac", where: "#1", text: "Jason and Starfire break Roy Harper out of a prison in Qurac, and the Outlaws are born in a hail of arrows and bullets." },
      { title: "The All-Caste", where: "Vol. 1: Redemption", text: "Jason's missing years are filled in: he trained with an ancient order of warriors, and their old enemies are back." },
      { title: "The Joker's version", where: "#0", text: "Jason's origin is retold, with a back-up in which the Joker claims he arranged every step of it." },
      { title: "Death of the Family", where: "Tie-in issues", text: "The Joker comes after the whole Bat-family, and Jason has to face the man who killed him." },
    ],
    panels: [
      { src: "/panels/red-hood-and-the-outlaws-new-52-p1.webp", caption: "Roy Harper, prisoner in Qurac, has a visitor.", credit: "Scott Lobdell & Kenneth Rocafort · © DC Comics", source: "https://www.dcuniverseinfinite.com/comics/book/red-hood-and-the-outlaws-2011-1/166fdaab-42e2-4153-855e-a465685b05be", kind: "page", w: 1000, h: 1538 },
      { src: "/panels/red-hood-and-the-outlaws-new-52-p2.webp", caption: "The visitor is a pastor with an unusual prayer book.", credit: "Scott Lobdell & Kenneth Rocafort · © DC Comics", source: "https://www.dcuniverseinfinite.com/comics/book/red-hood-and-the-outlaws-2011-1/166fdaab-42e2-4153-855e-a465685b05be", kind: "page", w: 1000, h: 768 },
      { src: "/panels/red-hood-and-the-outlaws-new-52-p3.webp", caption: "The pastor is Jason Todd, and the rescue begins.", credit: "Scott Lobdell & Kenneth Rocafort · © DC Comics", source: "https://www.dcuniverseinfinite.com/comics/book/red-hood-and-the-outlaws-2011-1/166fdaab-42e2-4153-855e-a465685b05be", kind: "page", w: 1000, h: 768 },
    ],
  },
  "red-hood-and-the-outlaws-rebirth": {
    moments: [
      { title: "Boy meets Bat", where: "Rebirth #1", text: "Jason's first meeting with Batman, stealing from the Batmobile, set against the outlaw he has become." },
      { title: "Dark Trinity", where: "#1–6", text: "Jason goes undercover with Black Mask, crosses Artemis on her hunt for the Bow of Ra, and wakes a weak clone of Superman." },
      { title: "Bizarro grows up", where: "Bizarro Reborn", text: "Bizarro becomes a genius, and hides from his friends that it cannot last." },
      { title: "Batman against Red Hood", where: "#25", text: "After Jason shoots the Penguin, Batman comes for him, and it is one of their ugliest fights." },
    ],
    panels: [
      { src: "/panels/red-hood-and-the-outlaws-rebirth-p1.webp", caption: "Years ago in Gotham: a street kid named Jason Todd steals the wheels off the Batmobile.", credit: "Scott Lobdell & Dexter Soy · © DC Comics", source: "https://www.dcuniverseinfinite.com/comics/book/red-hood-and-the-outlaws-rebirth-2016-1/ca0b4511-20b4-4a8e-adba-49f46ebb7867", kind: "page", w: 1000, h: 1538 },
      { src: "/panels/red-hood-and-the-outlaws-rebirth-p2.webp", caption: "The dark trinity: Bizarro, Red Hood and Artemis.", credit: "Scott Lobdell & Dexter Soy · © DC Comics", source: "https://www.dcuniverseinfinite.com/comics/book/red-hood-and-the-outlaws-rebirth-2016-1/ca0b4511-20b4-4a8e-adba-49f46ebb7867", kind: "page", w: 1000, h: 1538 },
    ],
  },
  "justice-league-dark": {
    moments: [
      { title: "In the Dark", where: "#1–6", text: "The Enchantress loses her mind, Superman and the League fail to stop her, and Madame Xanadu gathers people who might." },
      { title: "Constantine takes over", where: "#9 onwards", text: "Jeff Lemire steps in. Constantine leads the team, with the House of Mystery as its base." },
      { title: "The Books of Magic", where: "Vol. 2", text: "The hunt for the most dangerous books in the world leads to young Timothy Hunter." },
      { title: "Trinity War", where: "#22–23", text: "Three Justice Leagues collide over Pandora's Box, and Constantine is right in the middle." },
    ],
    panels: [
      { src: "/panels/justice-league-dark-p1.webp", caption: "Madame Xanadu has looked into the future, and does not like it.", credit: "Peter Milligan & Mikel Janín · © DC Comics", source: "https://www.dcuniverseinfinite.com/comics/book/justice-league-dark-2011-1/9803a65c-89ce-457c-bf12-3e67b0a71d14", kind: "page", w: 1000, h: 1538 },
      { src: "/panels/justice-league-dark-p2.webp", caption: "June Moone wanders the city with no idea how she got there.", credit: "Peter Milligan & Mikel Janín · © DC Comics", source: "https://www.dcuniverseinfinite.com/comics/book/justice-league-dark-2011-1/9803a65c-89ce-457c-bf12-3e67b0a71d14", kind: "page", w: 1000, h: 1538 },
      { src: "/panels/justice-league-dark-p3.webp", caption: "June walks into a diner and sees herself on the news, many times over.", credit: "Peter Milligan & Mikel Janín · © DC Comics", source: "https://www.dcuniverseinfinite.com/comics/book/justice-league-dark-2011-1/9803a65c-89ce-457c-bf12-3e67b0a71d14", kind: "page", w: 1000, h: 1538 },
    ],
  },
  "batman-zero-year": {
    moments: [
      { title: "Secret City", where: "#21–24", text: "The Red Hood Gang terrorises Gotham, and Bruce fights it from the shadows before he has a symbol to fight under." },
      { title: "“I shall become a bat”", where: "#23", text: "Beaten almost to death, Bruce crawls home to Wayne Manor and finds the idea he was missing." },
      { title: "Dark City", where: "#25–27, 29", text: "Doctor Death's bone-twisting experiments and the Riddler's blackout hit Gotham just as a superstorm arrives." },
      { title: "Savage City", where: "#30–33", text: "The Riddler rules a flooded, overgrown Gotham and will free it only if someone beats him with a riddle." },
    ],
    panels: [
      { src: "/panels/batman-zero-year-p1.webp", caption: "Gotham City, six years ago: a drowned city.", credit: "Scott Snyder & Greg Capullo · © DC Comics", source: "https://www.dcuniverseinfinite.com/comics/book/batman-2011-21/a3dd0b54-96df-4518-8ba4-8aab8dbe0556", kind: "page", w: 1000, h: 1538 },
      { src: "/panels/batman-zero-year-p2.webp", caption: "A boy goes fishing in the subway and is caught by a masked gang.", credit: "Scott Snyder & Greg Capullo · © DC Comics", source: "https://www.dcuniverseinfinite.com/comics/book/batman-2011-21/a3dd0b54-96df-4518-8ba4-8aab8dbe0556", kind: "page", w: 1000, h: 1538 },
      { src: "/panels/batman-zero-year-p3.webp", caption: "Someone comes to help.", credit: "Scott Snyder & Greg Capullo · © DC Comics", source: "https://www.dcuniverseinfinite.com/comics/book/batman-2011-21/a3dd0b54-96df-4518-8ba4-8aab8dbe0556", kind: "page", w: 1000, h: 1538 },
    ],
  },
  "justice-league-dark-rebirth": {
    moments: [
      { title: "The Last Age of Magic", where: "#1–3", text: "Magic starts turning on its users, and the Upside-Down Man steps through to claim what was borrowed from him." },
      { title: "The Witching Hour", where: "#4 and crossover", text: "Hecate comes to take back her magic through the witches she marked long ago, and Wonder Woman is one of them." },
      { title: "Lords of Order", where: "#8–13", text: "The Lords of Order decide that magic itself has to go, and the team stands in their way." },
      { title: "The Witching War", where: "#14–19", text: "Circe shows she has been playing a long game, and builds an Injustice League Dark of her own." },
    ],
    panels: [
      { src: "/panels/justice-league-dark-rebirth-p1.webp", caption: "The cover of #1.", credit: "James Tynion IV & Álvaro Martínez Bueno · © DC Comics", source: "https://www.dcuniverseinfinite.com/comics/book/justice-league-dark-2018-1/2f63a12a-87fd-47e5-b414-eb097cd5b68c", kind: "page", w: 1000, h: 1538 },
      { src: "/panels/justice-league-dark-rebirth-p2.webp", caption: "The team, on a variant cover of #1 by Greg Capullo.", credit: "James Tynion IV & Álvaro Martínez Bueno · © DC Comics", source: "https://www.dcuniverseinfinite.com/comics/book/justice-league-dark-2018-1/2f63a12a-87fd-47e5-b414-eb097cd5b68c", kind: "page", w: 1000, h: 1538 },
      { src: "/panels/justice-league-dark-rebirth-p3.webp", caption: "The team at the foot of the tower, from the opening of Volume 1.", credit: "James Tynion IV & Álvaro Martínez Bueno · © DC Comics", source: "https://www.dcuniverseinfinite.com/comics/book/justice-league-dark-vol-1-the-last-age-of-magic/629abbc6-d09a-4b0b-977c-4a61238e05cd", kind: "page", w: 1000, h: 1538 },
    ],
  },
  "x-men-god-loves-man-kills": {
    moments: [
      { title: "The playground", where: "Opening pages", text: "Stryker's Purifiers murder two mutant children and leave them on display at a school. Magneto is the one who takes them down." },
      { title: "An uneasy alliance", where: "Middle", text: "With Xavier kidnapped and turned into a weapon, the X-Men and Magneto fight on the same side." },
      { title: "“You dare call that thing human?”", where: "Madison Square Garden", text: "Stryker points at Nightcrawler before the crowd. Kitty Pryde answers that she would choose Nightcrawler over Stryker's god." },
      { title: "The shot", where: "Finale", text: "Stryker aims at Kitty on live television, and an ordinary policeman stops him." },
    ],
    panels: [
      { src: "/panels/x-men-god-loves-man-kills-1.webp", caption: "Stryker and Nightcrawler: “You dare call that thing human?”", credit: "Chris Claremont & Brent Anderson · © Marvel", source: WP("God_Loves_Man_Kills_Stryker.png"), kind: "panel" },
    ],
  },
  "punisher-max-garth-ennis": {
    moments: [
      { title: "In the Beginning", where: "#1–6", text: "Microchip offers Frank a way out, working for the CIA. Frank's answer is final." },
      { title: "Up Is Down and Black Is White", where: "#19–24", text: "Nicky Cavella digs up Frank's family to provoke him. It works far too well." },
      { title: "The Slavers", where: "#25–30", text: "Frank meets a woman who escaped a trafficking ring and goes after the people who run it. The darkest arc of the series." },
      { title: "Barracuda", where: "#31–36", text: "Frank finally meets someone as hard to kill as he is, gold teeth and all." },
      { title: "Valley Forge, Valley Forge", where: "#55–60", text: "The generals send Delta Force after Frank, knowing he will not kill American soldiers." },
    ],
    panels: [
      { src: "/panels/punisher-max-garth-ennis-1.webp", caption: "The cover of #1.", credit: "Tim Bradstreet · © Marvel", source: "https://www.marvel.com/comics/issue/116/punisher_2004_1", kind: "artwork" },
    ],
  },
  "saga": {
    moments: [
      { title: "“This is how an idea becomes real”", where: "#1", text: "Hazel is born in the back of a garage, and is already narrating her own story." },
      { title: "Lying Cat", where: "From #1", text: "The Will hunts the family with a giant cat that calls out every lie, and steals every scene." },
      { title: "The rocketship tree", where: "Vol. 1", text: "The family finds a living wooden spaceship, with the ghost of a teenage girl as babysitter." },
      { title: "The lighthouse on Quietus", where: "#12 onwards", text: "Prince Robot IV reaches the home of the novelist D. Oswald Heist, whose romance book started it all." },
      { title: "Issue 54", where: "#54", text: "The most painful last page of the series, followed by a hiatus of more than three years." },
    ],
    panels: [
      { src: "/panels/saga-1.webp", caption: "A medic on the battlefield, from issue #12.", credit: "Fiona Staples & Brian K. Vaughan · © Image Comics", source: WP("Panel_from_Saga_issue_12.jpg"), kind: "panel" },
    ],
  },
  "the-walking-dead": {
    moments: [
      { title: "Days Gone Bye", where: "#1–6", text: "Rick wakes in an empty hospital and finds his family, his best friend and the first hard choices." },
      { title: "The Governor", where: "#27 onwards", text: "A friendly town called Woodbury hides one of the cruellest villains in comics." },
      { title: "The prison falls", where: "#48", text: "The Governor's assault destroys the only home the group had, and the losses are unbearable." },
      { title: "Negan", where: "#100", text: "A baseball bat wrapped in barbed wire, a counting rhyme, and Glenn." },
      { title: "The end nobody announced", where: "#192–193", text: "Rick is killed, and one issue later Kirkman ends the whole series without warning." },
    ],
    panels: [
      { src: "/panels/the-walking-dead-p1.webp", caption: "Rick calls out in an empty hospital, and finds something in the elevator. From the colour edition of #1.", credit: "Robert Kirkman, Tony Moore & Dave McCaig · © Robert Kirkman, LLC", source: "https://monkeysfightingrobots.co/?p=150444", kind: "page", w: 488, h: 750 },
      { src: "/panels/the-walking-dead-p2.webp", caption: "The first look at what happened to everyone.", credit: "Robert Kirkman, Tony Moore & Dave McCaig · © Robert Kirkman, LLC", source: "https://monkeysfightingrobots.co/?p=150444", kind: "page", w: 488, h: 750 },
      { src: "/panels/the-walking-dead-p3.webp", caption: "The hospital cafeteria.", credit: "Robert Kirkman, Tony Moore & Dave McCaig · © Robert Kirkman, LLC", source: "https://monkeysfightingrobots.co/?p=150444", kind: "page", w: 488, h: 750 },
      { src: "/panels/the-walking-dead-p4.webp", caption: "Rick gets away, barely.", credit: "Robert Kirkman, Tony Moore & Dave McCaig · © Robert Kirkman, LLC", source: "https://monkeysfightingrobots.co/?p=150444", kind: "page", w: 488, h: 750 },
    ],
  },
  "attack-on-titan": {
    moments: [
      { title: "The fall of Shiganshina", where: "Ch. 1–2", text: "The Colossal Titan looks over the wall, and Eren watches his mother die." },
      { title: "“I'm the Armored Titan”", where: "Ch. 42", text: "Reiner admits who he is in the middle of an ordinary conversation, and the panel barely draws attention to it." },
      { title: "Midnight sun", where: "Ch. 84", text: "One syringe, two dying friends: Levi has to choose between Armin and Erwin." },
      { title: "The basement", where: "Ch. 85–86", text: "The truth in Grisha's books turns the whole story inside out." },
      { title: "The Rumbling", where: "Ch. 122–123", text: "Eren releases the Titans in the walls and marches against the entire world." },
    ],
    panels: [
      { src: "/panels/attack-on-titan-1.webp", caption: "Eldians wearing the armbands that mark them, inside the Marleyan internment zone.", credit: "Hajime Isayama · © Kodansha", source: "https://en.wikipedia.org/wiki/File:Eldian_arm_band.png", kind: "panel" },
      { src: "/panels/attack-on-titan-2.webp", caption: "Eren's Attack Titan.", credit: "Hajime Isayama · © Kodansha", source: "https://en.wikipedia.org/wiki/File:ErenAttackTitan.png", kind: "artwork" },
    ],
  },
  "bleach": {
    moments: [
      { title: "Death and Strawberry", where: "Ch. 1", text: "Rukia gives Ichigo her power to save his family, and Ichigo takes all of it." },
      { title: "Ichigo vs. Byakuya", where: "Soul Society arc", text: "Ichigo reveals Bankai on the Sōkyoku Hill to save Rukia from execution." },
      { title: "Aizen's betrayal", where: "Soul Society arc", text: "The kindest captain takes off his glasses, crushes them and shows that everything was his plan." },
      { title: "Ulquiorra", where: "Hueco Mundo arc", text: "Above the dome of Las Noches, Ulquiorra finally understands what a heart is, as he turns to ash." },
      { title: "Thousand-Year Blood War", where: "Vol. 55–74", text: "The Quincy return, Yamamoto draws his Bankai, and Ichigo learns the truth about his swords." },
    ],
    panels: [
      { src: "/panels/bleach-1.webp", caption: "Ichigo, from the official Bleach page at Viz.", credit: "Tite Kubo · © Shueisha", source: "https://www.viz.com/shonenjump/chapters/bleach", kind: "artwork" },
      { src: "/panels/bleach-2.webp", caption: "Ichigo Kurosaki in his Soul Reaper uniform.", credit: "Tite Kubo · © Shueisha", source: "https://en.wikipedia.org/wiki/File:IchigoKurosakiBleach.jpg", kind: "artwork" },
    ],
  },
  "arkham-asylum-a-serious-house-on-serious-earth": {
    moments: [
      { title: "April Fool", where: "Opening", text: "The Joker holds the staff hostage and invites Batman in. The invitation sounds like something Batman was waiting for." },
      { title: "Amadeus Arkham", where: "Throughout", text: "The founder's journal runs beside Batman's night: a family murdered, a mind lost, a house built on both." },
      { title: "Two-Face without the coin", where: "The asylum", text: "Doctors replaced Harvey Dent's coin with a die, then tarot cards. Now he cannot decide even the simplest thing." },
      { title: "The last flip", where: "Ending", text: "Batman gives the coin back and lets Two-Face decide his fate. Harvey says he goes free, whatever the coin really showed." },
    ],
    panels: [
      { src: "/panels/arkham-asylum-a-serious-house-on-serious-earth-p1.webp", caption: "The Philip Larkin lines that give the book its title.", credit: "Grant Morrison & Dave McKean · © DC Comics", source: "https://www.dcuniverseinfinite.com/comics/book/batman-arkham-asylum-new-edition/bf717cf5-3388-46fb-b9c2-a74b461a29b6", kind: "page", w: 1000, h: 1538 },
      { src: "/panels/arkham-asylum-a-serious-house-on-serious-earth-p2.webp", caption: "The cover of the 2020 remastered edition.", credit: "Grant Morrison & Dave McKean · © DC Comics", source: "https://www.dcuniverseinfinite.com/comics/book/batman-arkham-asylum-new-edition/bf717cf5-3388-46fb-b9c2-a74b461a29b6", kind: "page", w: 1000, h: 1538 },
    ],
  },
  "dragon-ball-super": {
    moments: [
      { title: "The God of Destruction", where: "Vol. 1", text: "Beerus wakes up and comes to Earth looking for a Super Saiyan God, and Goku learns how far the ladder goes." },
      { title: "Goku Black", where: "Future Trunks arc", text: "Trunks returns from a ruined future hunted by someone wearing Goku's face." },
      { title: "The Tournament of Power", where: "Universe Survival arc", text: "Eight universes fight for survival, Goku touches Ultra Instinct, and Android 17 makes the wish." },
      { title: "Moro", where: "Galactic Patrol Prisoner arc", text: "A planet-eating wizard gives the manga its first long story beyond the anime." },
    ],
    panels: [
      { src: "/panels/dragon-ball-super-1.webp", caption: "SUPER HERO arc: Gohan powers up.", credit: "Akira Toriyama & Toyotarou · © Bird Studio / Shueisha", source: "https://en.dragon-ball-official.com/news/01_2330.html", kind: "panel" },
      { src: "/panels/dragon-ball-super-2.webp", caption: "SUPER HERO arc: Piccolo.", credit: "Akira Toriyama & Toyotarou · © Bird Studio / Shueisha", source: "https://en.dragon-ball-official.com/news/01_2330.html", kind: "panel" },
      { src: "/panels/dragon-ball-super-3.webp", caption: "SUPER HERO arc: the fight against Cell Max.", credit: "Akira Toriyama & Toyotarou · © Bird Studio / Shueisha", source: "https://en.dragon-ball-official.com/news/01_2330.html", kind: "panel" },
    ],
  },
};

export const getComicExtras = (id: string): ComicExtras | undefined => comicExtras[id];
