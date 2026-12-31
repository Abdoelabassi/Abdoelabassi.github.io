// The comic-book edition of each Field Note, at /field-notes/<slug>/comic/.
//
// An issue is a cover plus pages; a page is rows of panels; a panel is a picture
// (`art` = src/assets/field-notes-comic/<slug>/<art>.webp, made from the photos
// by scripts/ink-comic-panels.py, or `scene` = a drawing in ComicScene.astro)
// with lettering on top. x, y and w are percentages of the panel.
//
// The places, dates and physics come from the Field Notes themselves. Nu, the
// neutrino, and what is said to Nu are fiction.

export type Mood = 'happy' | 'wow' | 'wink' | 'calm' | 'sad' | 'laugh';
export type Flavour = 'e' | 'mu' | 'tau';

export type Item =
  /** Narration box. */
  | { k: 'cap'; t: string; x: number; y: number; w: number; tone?: 'time' | 'dark' }
  /** Speech balloon; `to` is where the tail points, `from` where it leaves the balloon. */
  | { k: 'say'; t: string; x: number; y: number; w: number; to: [number, number]; from?: [number, number]; nu?: boolean }
  | { k: 'nu'; x: number; y: number; w: number; mood?: Mood; as?: Flavour; flip?: boolean; rot?: number; hat?: boolean; behind?: boolean }
  /** A sky full of stars, down to `to` percent of the panel. */
  | { k: 'stars'; to: number; n: number; band?: boolean }
  | { k: 'sfx'; t: string; x: number; y: number; size: number; rot?: number; c?: string };

export type Panel = {
  art?: string;
  scene?: string;
  /** What the picture shows, for screen readers. */
  alt: string;
  focus?: string;
  /** Relative width in its row. */
  w?: number;
  /** Slant of the gutter on the panel's right side. */
  cut?: number;
  items?: Item[];
};
export type Row = { h: number; /** Slant of the gutter below. */ tilt?: number; panels: Panel[] };
export type Page = { rows: Row[]; night?: boolean };
export type Comic = {
  slug: string;
  no: string;
  title: string;
  date: string;
  tagline: string;
  burst: string;
  accent: string;
  coverNu: { mood: Mood; as: Flavour; hat?: boolean };
  pages: Page[];
  next?: { slug: string; tease: string };
};

export const comics: Comic[] = [
  {
    slug: 'cern',
    no: '01',
    title: 'August at CERN',
    date: 'Aug 2025',
    tagline: 'I went for the lectures. Something else came up through the floor.',
    burst: 'First appearance of Nu!',
    accent: '#ff9d2e',
    coverNu: { mood: 'wow', as: 'e' },
    next: { slug: 'aussois', tease: 'Does antimatter fall down?' },
    pages: [
      {
        rows: [
          { h: 40, tilt: 2, panels: [
            { art: 'wing', alt: 'The wing of the plane above the coast', focus: '50% 25%', items: [
              { k: 'cap', tone: 'time', t: 'Monday 18 August 2025', x: 3, y: 5, w: 34 },
              { k: 'cap', t: 'It started the way these things do: a boarding pass, a passport, and a connection in Paris.', x: 3, y: 19, w: 44 },
              { k: 'sfx', t: 'WHOOOSH', x: 46, y: 74, size: 6, rot: -9, c: '#ffe14d' },
            ] },
          ] },
          { h: 42, tilt: -2, panels: [
            { art: 'passport', w: 40, cut: 3, alt: 'A Moroccan passport and a boarding pass', focus: '45% 70%' },
            { scene: 'route', w: 60, alt: 'A map of the flight: Rabat, Paris, Geneva', items: [
              { k: 'cap', t: 'By the afternoon I was in Geneva, a short ride from the laboratory.', x: 4, y: 5, w: 43 },
            ] },
          ] },
          { h: 60, panels: [
            { art: 'dipole-night', alt: 'An LHC magnet on the grass outside CERN at midnight', focus: '55% 50%', items: [
              { k: 'cap', tone: 'dark', t: 'Midnight. The first night.', x: 3, y: 5, w: 30 },
              { k: 'cap', tone: 'dark', t: 'Outside the main entrance, one of the magnets of the Large Hadron Collider lay asleep on the grass.', x: 55, y: 5, w: 42 },
              { k: 'cap', tone: 'dark', t: 'I thought I was alone.', x: 68, y: 88, w: 29 },
              { k: 'sfx', t: 'fzzt?', x: 33, y: 68, size: 4.4, rot: -12, c: '#7fd4ff' },
            ] },
          ] },
        ],
      },
      {
        night: true,
        rows: [
          { h: 62, tilt: 3, panels: [
            { scene: 'arrive', alt: 'A small glowing creature shoots up out of the ground beside the magnet', items: [
              { k: 'cap', tone: 'dark', t: 'Something was coming up through the ground.', x: 3, y: 4, w: 38 },
              { k: 'nu', x: 40, y: 21, w: 23, mood: 'wow', as: 'e' },
              { k: 'sfx', t: 'VWOOOP!', x: 55, y: 62, size: 6.6, rot: -10, c: '#ffe14d' },
            ] },
          ] },
          { h: 34, tilt: -2, panels: [
            { scene: 'burst-blue', w: 52, cut: 2, alt: 'The creature stares back, surprised', items: [
              { k: 'nu', x: 6, y: 38, w: 42, mood: 'wow', as: 'e' },
              { k: 'say', nu: true, t: 'Oh! You can <b>see</b> me?', x: 47, y: 8, w: 48, to: [43, 52] },
            ] },
            { scene: 'burst-amber', w: 48, alt: 'The creature smiles', items: [
              { k: 'nu', x: 50, y: 40, w: 44, mood: 'happy', as: 'e', flip: true },
              { k: 'say', t: 'What <b>are</b> you?', x: 4, y: 6, w: 44, to: [6, 58], from: [16, 16] },
              { k: 'say', nu: true, t: 'A neutrino! Call me <b>Nu</b>.', x: 50, y: 14, w: 48, to: [70, 52] },
            ] },
          ] },
          { h: 46, panels: [
            { scene: 'through', alt: 'A diagram: a path from the Sun, through the edge of the Earth, up to CERN at night', items: [
              { k: 'say', nu: true, t: 'I left the Sun eight minutes ago. It’s midnight here, so the Sun is on the <b>other side of the Earth</b>.', x: 32, y: 4, w: 40, to: [80, 26], from: [60, 17] },
              { k: 'say', nu: true, t: 'So I came straight <b>through</b> it. A fiftieth of a second. Nothing stopped me. <b>Almost</b> nothing ever does.', x: 26, y: 69, w: 46, to: [80, 38], from: [58, 82] },
              { k: 'nu', x: 78, y: 14, w: 15, mood: 'wink', as: 'e' },
            ] },
          ] },
        ],
      },
      {
        rows: [
          { h: 50, tilt: -2, panels: [
            { art: 'dipole-day', alt: 'Me beside the blue “Accelerating Science” magnet at CERN', focus: '30% 50%', items: [
              { k: 'cap', tone: 'time', t: 'Tuesday 19 August. Badge on.', x: 3, y: 5, w: 34 },
              { k: 'say', t: 'Magnets like this one bend protons around a ring 27 kilometres long.', x: 40, y: 5, w: 34, to: [39, 36], from: [50, 18] },
              { k: 'nu', x: 78, y: 48, w: 17, mood: 'calm', as: 'e', flip: true },
              { k: 'say', nu: true, t: 'Doesn’t work on me. No charge. I only go <b>straight</b>.', x: 47, y: 68, w: 32, to: [80, 64], from: [70, 78] },
            ] },
          ] },
          { h: 92, panels: [
            { art: 'badge', w: 56, cut: 4, alt: 'Me with my summer school badge, the Geneva basin behind', focus: '50% 40%', items: [
              { k: 'cap', t: 'The CERN–Fermilab Hadron Collider Physics Summer School: students from around the world, and ten days of lectures, from theory to the detectors.', x: 4, y: 79, w: 80 },
              { k: 'say', nu: true, t: 'What’s the badge for?', x: 3, y: 4, w: 32, to: [-4, 25], from: [14, 9] },
              { k: 'say', t: 'It gets me through the doors.', x: 60, y: 3, w: 34, to: [60, 22], from: [72, 8] },
            ] },
            { art: 'globe-me', w: 44, alt: 'Me in front of the Globe of Science and Innovation', focus: '45% 55%', items: [
              { k: 'nu', x: 56, y: 33, w: 38, mood: 'laugh', as: 'e' },
              { k: 'say', nu: true, t: 'You need a badge to go through <b>doors?!</b>', x: 36, y: 6, w: 60, to: [74, 36] },
              { k: 'cap', t: 'The Globe of Science and Innovation.', x: 6, y: 88, w: 62 },
            ] },
          ] },
        ],
      },
      {
        rows: [
          { h: 50, tilt: 2, panels: [
            { art: 'rhone', w: 54, cut: -3, alt: 'Me on the quay of the Rhône in Geneva', focus: '60% 50%', items: [
              { k: 'cap', tone: 'time', t: 'Thursday 21 August. Geneva.', x: 4, y: 5, w: 58 },
              { k: 'say', t: 'This is where the Rhône pours out of the lake.', x: 4, y: 32, w: 42, to: [53, 24], from: [36, 38] },
            ] },
            { art: 'statue', w: 46, alt: 'Me under the equestrian statue on the quay', focus: '50% 50%', items: [
              { k: 'nu', x: 6, y: 12, w: 32, mood: 'happy', as: 'e' },
              { k: 'say', nu: true, t: 'Does the horse go anywhere?', x: 3, y: 48, w: 50, to: [22, 38], from: [22, 54] },
              { k: 'say', t: 'It’s a statue, Nu.', x: 44, y: 76, w: 42, to: [36, 80], from: [60, 82] },
            ] },
          ] },
          { h: 46, tilt: -2, panels: [
            { art: 'rainbow', alt: 'A rainbow over the harbour, with the Jet d’Eau', focus: '40% 50%', items: [
              { k: 'cap', t: 'By evening the clouds broke, and there was a rainbow over the harbour.', x: 3, y: 5, w: 38 },
              { k: 'nu', x: 78, y: 26, w: 17, mood: 'wow', as: 'e', flip: true },
              { k: 'say', nu: true, t: 'The light! It’s coming apart into <b>colours!</b>', x: 58, y: 66, w: 32, to: [84, 54], from: [76, 74] },
              { k: 'say', t: 'It was all the colours to begin with.', x: 16, y: 67, w: 30, to: [6, 102], from: [24, 80] },
            ] },
          ] },
          { h: 46, panels: [
            { scene: 'flavours', alt: 'Nu changes from blue to orange to pink: electron, muon and tau neutrino', items: [
              { k: 'say', nu: true, t: 'Ha! Same here. <b>Watch this.</b>', x: 2, y: 5, w: 25, to: [16, 40], from: [15, 14] },
              { k: 'nu', x: 5, y: 34, w: 21, mood: 'happy', as: 'e' },
              { k: 'nu', x: 40, y: 34, w: 21, mood: 'wink', as: 'mu' },
              { k: 'nu', x: 75, y: 34, w: 21, mood: 'laugh', as: 'tau' },
              { k: 'cap', t: 'Neutrinos change flavour as they travel: electron, muon, tau. It is called <b>oscillation</b>, and it can only happen because they have mass.', x: 31, y: 5, w: 66 },
              { k: 'sfx', t: 'electron', x: 6, y: 84, size: 3.2, rot: -3, c: '#7fd4ff' },
              { k: 'sfx', t: 'muon', x: 43.5, y: 84, size: 3.6, rot: 2, c: '#ffb13d' },
              { k: 'sfx', t: 'tau!', x: 79, y: 84, size: 3.8, rot: -4, c: '#ff7ac6' },
            ] },
          ] },
        ],
      },
      {
        night: true,
        rows: [
          { h: 84, tilt: 3, panels: [
            { art: 'sc', alt: 'The Synchrocyclotron, lit in red and blue', focus: '50% 40%', items: [
              { k: 'cap', tone: 'time', t: 'Friday 22 August', x: 3, y: 3, w: 24 },
              { k: 'cap', t: 'The Synchrocyclotron. CERN’s first accelerator, switched on in 1957.', x: 3, y: 10, w: 36 },
              { k: 'nu', x: 74, y: 34, w: 18, mood: 'wow', as: 'mu', flip: true },
              { k: 'say', nu: true, t: 'It’s <b>beautiful</b>. Does it still run?', x: 62, y: 17, w: 32, to: [82, 38], from: [78, 23] },
              { k: 'say', t: 'Not any more. Now it tells stories.', x: 5, y: 78, w: 32, to: [-3, 104], from: [16, 85] },
              { k: 'sfx', t: 'HMMMMMM', x: 42, y: 86, size: 7, rot: -5, c: '#5fd0ff' },
            ] },
          ] },
          { h: 58, panels: [
            { art: 'wall', w: 46, cut: 3, alt: 'Portraits of physicists above a blackboard, in blue light', focus: '20% 0%', items: [
              { k: 'cap', t: 'One wall holds the people who built the field, beside a blackboard of the left-handed weak force.', x: 4, y: 79, w: 80 },
              { k: 'nu', x: 6, y: 46, w: 32, mood: 'laugh', as: 'mu' },
              { k: 'say', nu: true, t: 'Left-handed? So is every one of us you’ve ever caught!', x: 40, y: 42, w: 54, to: [36, 58], from: [56, 52] },
            ] },
            { art: 'decay', w: 54, alt: 'The light show on the wall: “1957”, and a pion decaying to an electron and a neutrino', focus: '0% 40%', items: [
              { k: 'cap', t: 'And the light show wrote out a decay first seen in this very machine, in 1958: a pion turning into an electron and a…', x: 5, y: 4, w: 88 },
              { k: 'nu', x: 60, y: 48, w: 30, mood: 'wow', as: 'mu', flip: true },
              { k: 'say', nu: true, t: 'That last letter! That’s <b>my family!</b>', x: 8, y: 72, w: 50, to: [64, 66], from: [44, 80] },
            ] },
          ] },
        ],
      },
      {
        rows: [
          { h: 46, tilt: -2, panels: [
            { art: 'lavaux', w: 40, cut: -3, alt: 'The Lavaux vineyards above Lake Geneva', items: [
              { k: 'cap', tone: 'time', t: 'Sunday 24 August', x: 5, y: 5, w: 56 },
              { k: 'cap', t: 'The train along the Lavaux vineyards.', x: 5, y: 82, w: 64 },
            ] },
            { art: 'paddle', w: 30, alt: 'A paddleboarder on the glittering lake', focus: '70% 40%' },
            { art: 'chillon', w: 30, cut: 3, alt: 'A tower of the Château de Chillon', focus: '40% 40%', items: [
              { k: 'cap', t: 'The Château de Chillon.', x: 8, y: 86, w: 74 },
            ] },
          ] },
          { h: 96, panels: [
            { art: 'ring', alt: 'Me sitting inside a steel ring on the shore of the lake, the Alps behind', focus: '50% 60%', items: [
              { k: 'cap', t: 'No lectures. No detectors. Just the lake, and the Alps coming right down to meet it.', x: 3, y: 3, w: 34 },
              { k: 'nu', x: 76, y: 32, w: 17, mood: 'happy', as: 'tau', flip: true },
              { k: 'say', nu: true, t: 'Another <b>ring!</b> What does this one accelerate?', x: 62, y: 15, w: 33, to: [84, 36], from: [80, 21] },
              { k: 'say', t: 'Nothing. It’s a bench.', x: 14, y: 44, w: 24, to: [44, 42], from: [28, 47] },
              { k: 'say', nu: true, t: '…I like it.', x: 74, y: 56, w: 19, to: [84, 46], from: [84, 59] },
            ] },
          ] },
        ],
      },
      {
        rows: [
          { h: 40, tilt: 2, panels: [
            { art: 'group', alt: 'The whole summer school on the lawn at CERN', focus: '50% 60%', items: [
              { k: 'cap', tone: 'time', t: 'Monday 25 August. The whole school.', x: 3, y: 6, w: 38 },
              { k: 'say', nu: true, t: 'I’m in it too. About a hundred trillion of us <b>every second</b>, through each person there.', x: 56, y: 5, w: 42, to: [103, 44], from: [84, 24] },
            ] },
          ] },
          { h: 102, panels: [
            { art: 'mural', w: 56, cut: -3, alt: 'Me under a wall-sized photograph of the CMS detector', focus: '55% 60%', items: [
              { k: 'cap', t: 'A wall-sized photograph of the CMS detector. Ten days of lectures make you look at it differently. Every layer has a name now.', x: 4, y: 3, w: 58 },
              { k: 'nu', x: 6, y: 48, w: 30, mood: 'wink', as: 'e' },
              { k: 'say', nu: true, t: 'And not <b>one</b> of those layers can see me.', x: 4, y: 33, w: 46, to: [22, 52], from: [24, 39] },
              { k: 'say', t: 'That’s how we know you were there. We add up everything else, and see what’s <b>missing</b>.', x: 38, y: 53, w: 56, to: [69, 74], from: [66, 60] },
            ] },
            { art: 'awake', w: 44, alt: 'A lecture on the AWAKE plasma source', focus: '22% 30%', items: [
              { k: 'cap', tone: 'time', t: 'Thursday 28 August', x: 6, y: 3, w: 60 },
              { k: 'cap', t: 'The last lectures: accelerators of the future, where particles surf on waves of plasma.', x: 6, y: 74, w: 86 },
              { k: 'say', nu: true, t: 'Surfing!', x: 54, y: 52, w: 38, to: [43, 60], from: [70, 56] },
              { k: 'nu', x: 16, y: 55, w: 32, mood: 'laugh', as: 'mu' },
            ] },
          ] },
        ],
      },
      {
        night: true,
        rows: [
          { h: 58, tilt: -3, panels: [
            { art: 'rain', w: 44, cut: 3, alt: 'The Globe glowing on a rainy night', focus: '50% 40%', items: [
              { k: 'cap', tone: 'dark', t: 'Then rain, and the Globe glowing copper in the dark.', x: 5, y: 4, w: 78 },
              { k: 'sfx', t: 'plip plip plip', x: 14, y: 84, size: 3.4, rot: 4, c: '#9fd8ff' },
            ] },
            { art: 'goodbye', w: 56, alt: 'Me in front of the Globe on the last evening', focus: '60% 60%', items: [
              { k: 'cap', tone: 'dark', t: 'I went back to say goodbye.', x: 50, y: 4, w: 46 },
              { k: 'nu', x: 5, y: 30, w: 25, mood: 'sad', as: 'mu' },
              { k: 'say', nu: true, t: 'I should go. We’re not really the stopping kind.', x: 4, y: 64, w: 46, to: [18, 50], from: [22, 72] },
              { k: 'say', t: 'Where to?', x: 70, y: 28, w: 26, to: [58, 56], from: [80, 32] },
            ] },
          ] },
          { h: 84, panels: [
            { scene: 'leave', alt: 'Nu streaks up over the Globe and away into the stars', items: [
              { k: 'nu', x: 62, y: 9, w: 18, mood: 'happy', as: 'mu', rot: 24 },
              { k: 'say', nu: true, t: 'Up. Straight on. But if you ever build something <b>really</b> big, deep under a mountain, and fill it with water…', x: 8, y: 14, w: 42, to: [63, 20], from: [40, 22] },
              { k: 'say', nu: true, t: '…I’ll drop by!', x: 78, y: 32, w: 20, to: [75, 22], from: [86, 35] },
              { k: 'say', t: 'We’re working on it.', x: 6, y: 63, w: 28, to: [40, 83], from: [24, 67] },
              { k: 'cap', tone: 'dark', t: 'It’s called Hyper-Kamiokande. I work on it.', x: 64, y: 86, w: 33 },
            ] },
          ] },
        ],
      },
    ],
  },
  {
    slug: 'aussois',
    no: '02',
    title: 'From the cavern to the stars',
    date: 'December',
    tagline: 'A hundred metres down. Three hundred metres up. Then look up.',
    burst: 'Does antimatter fall down?',
    accent: '#5fd0ff',
    coverNu: { mood: 'happy', as: 'tau', hat: true },
    pages: [
      {
        night: true,
        rows: [
          { h: 88, tilt: 3, panels: [
            { art: 'cavern', alt: 'The ATLAS detector filling its cavern from wall to wall', focus: '50% 45%', items: [
              { k: 'cap', tone: 'time', t: '27 November. CERN.', x: 3, y: 3, w: 32 },
              { k: 'cap', t: 'Before the mountains, one more day underground. This is ATLAS. It fills the cavern wall to wall.', x: 60, y: 5, w: 37 },
              { k: 'cap', t: 'A hundred metres of rock, straight up, to daylight.', x: 3, y: 88, w: 40 },
            ] },
          ] },
          { h: 54, panels: [
            { art: 'helmet', w: 44, cut: 3, alt: 'A red hard hat in front of the lift down to the cavern', focus: '50% 60%', items: [
              { k: 'cap', t: 'Hard hats on.', x: 5, y: 5, w: 40 },
              { k: 'say', nu: true, t: 'You took the <b>lift?</b>', x: 50, y: 7, w: 46, to: [104, 32], from: [82, 15] },
            ] },
            { scene: 'burst-blue', w: 56, alt: 'Nu pops out of the rock', items: [
              { k: 'nu', x: 32, y: 32, w: 34, mood: 'laugh', as: 'mu' },
              { k: 'say', t: 'Nu! Are you the <b>same</b> neutrino?', x: 4, y: 5, w: 44, to: [-4, 46], from: [16, 16] },
              { k: 'say', nu: true, t: 'We’re identical. Nobody can tell us apart, not even <b>us</b>.', x: 46, y: 70, w: 50, to: [54, 58], from: [68, 80] },
            ] },
          ] },
        ],
      },
      {
        rows: [
          { h: 48, tilt: -2, panels: [
            { art: 'factory', alt: 'The Antimatter Factory hall at CERN', focus: '50% 50%', items: [
              { k: 'cap', t: 'Across the site: the Antimatter Factory. Antiprotons arrive fast, and are slowed almost to a standstill, so that they can be studied.', x: 3, y: 5, w: 44 },
              { k: 'nu', x: 80, y: 40, w: 16, mood: 'wow', as: 'mu', flip: true },
              { k: 'say', nu: true, t: 'Slowed <b>down?</b> On <b>purpose?</b>', x: 58, y: 70, w: 26, to: [84, 62], from: [74, 78] },
            ] },
          ] },
          { h: 52, tilt: 2, panels: [
            { art: 'magnets', w: 50, cut: -3, alt: 'Red and blue beamline magnets', focus: '50% 50%', items: [
              { k: 'cap', t: 'Magnets bring them their beam.', x: 5, y: 86, w: 60 },
            ] },
            { art: 'aegis', w: 50, alt: 'The AEgIS experiment behind its yellow fence', focus: '40% 30%', items: [
              { k: 'cap', t: 'AEgIS. GBAR. ALPHA-g. Different machines, and one very simple question.', x: 18, y: 78, w: 76 },
            ] },
          ] },
          { h: 42, panels: [
            { scene: 'question', alt: 'An anti-atom hangs in the air under a giant question mark', items: [
              { k: 'sfx', t: 'DOES ANTIMATTER', x: 4, y: 14, size: 5.6, rot: -3, c: '#ffe14d' },
              { k: 'sfx', t: 'FALL DOWN?', x: 4, y: 42, size: 9.6, rot: -3, c: '#ff5a4d' },
            ] },
          ] },
        ],
      },
      {
        rows: [
          { h: 62, tilt: 2, panels: [
            { art: 'alphag', w: 46, cut: 3, alt: 'The ALPHA-g screen: annihilations, 24 up and 66 down', focus: '40% 20%', items: [
              { k: 'cap', t: 'On the ALPHA-g screen: let the antihydrogen go, and count the flashes as it hits the walls.', x: 5, y: 78, w: 84 },
            ] },
            { scene: 'trap', w: 54, alt: 'A drawing of the trap: some anti-atoms leave upwards, more fall out of the bottom', items: [
              { k: 'sfx', t: 'UP 24', x: 62, y: 8, size: 5, rot: 5, c: '#7fd4ff' },
              { k: 'sfx', t: 'DOWN 66', x: 50, y: 85, size: 4.3, rot: -5, c: '#ff5a4d' },
              { k: 'nu', x: 4, y: 40, w: 30, mood: 'wow', as: 'e' },
              { k: 'say', nu: true, t: 'Some of them go <b>up!</b>', x: 3, y: 7, w: 38, to: [20, 44], from: [20, 13] },
            ] },
          ] },
          { h: 34, tilt: -2, panels: [
            { scene: 'burst-amber', alt: 'Nu listens', items: [
              { k: 'nu', x: 42, y: 30, w: 16, mood: 'calm', as: 'e' },
              { k: 'say', t: 'They’re warm, so they jiggle out both ways. But <b>more</b> of them go down.', x: 4, y: 10, w: 34, to: [-3, 86], from: [12, 36] },
              { k: 'say', nu: true, t: 'So it falls. Just like everything else.', x: 65, y: 16, w: 30, to: [57, 50], from: [74, 38] },
            ] },
          ] },
          { h: 46, panels: [
            { scene: 'apple', alt: 'An apple and an anti-apple falling side by side', items: [
              { k: 'cap', t: 'ALPHA-g published it in 2023: antimatter falls <b>down</b>. The next question is whether it falls at <b>exactly</b> the same rate.', x: 3, y: 6, w: 38 },
              { k: 'say', nu: true, t: 'And if it doesn’t?', x: 74, y: 8, w: 22, to: [102, 44], from: [88, 18] },
              { k: 'say', t: 'Then somebody has to rewrite the textbooks.', x: 5, y: 60, w: 30, to: [-3, 102], from: [16, 70] },
            ] },
          ] },
        ],
      },
      {
        rows: [
          { h: 58, tilt: -2, panels: [
            { art: 'village', alt: 'Aussois, with the snowy peaks across the valley', focus: '50% 45%', items: [
              { k: 'cap', tone: 'time', t: '1 December. Aussois, in the French Alps.', x: 3, y: 4, w: 40 },
              { k: 'cap', t: 'A school on a sunny plateau above the valley. Winter was only just arriving.', x: 46, y: 83, w: 36 },
              { k: 'nu', x: 44, y: 9, w: 14, mood: 'wow', as: 'tau', hat: true },
              { k: 'say', nu: true, t: 'You put a physics school <b>here?!</b> How does anyone listen?', x: 60, y: 6, w: 30, to: [57, 21], from: [68, 14] },
            ] },
          ] },
          { h: 84, panels: [
            { art: 'meadow', w: 32, cut: 2, alt: 'A frosty meadow and a wall of peaks', focus: '60% 40%', items: [
              { k: 'cap', t: 'Lectures filled the days. Between them, there was always this.', x: 6, y: 4, w: 84 },
            ] },
            { art: 'church', w: 36, cut: -2, alt: 'The village church, almost empty', focus: '50% 50%', items: [
              { k: 'cap', tone: 'dark', t: 'At dusk, the village church.', x: 7, y: 4, w: 76 },
              { k: 'nu', x: 39, y: 60, w: 23, mood: 'calm', as: 'tau' },
              { k: 'cap', tone: 'dark', t: 'Even Nu went quiet.', x: 32, y: 91, w: 60 },
            ] },
            { art: 'night', w: 32, alt: 'The school late at night, its windows lit', focus: '50% 40%', items: [
              { k: 'cap', tone: 'dark', t: 'Then back to the school, late, with the lights still on.', x: 8, y: 84, w: 84 },
            ] },
          ] },
        ],
      },
      {
        rows: [
          { h: 48, tilt: 2, panels: [
            { art: 'hike', w: 62, cut: 3, alt: 'A walker with a backpack facing the mountains', focus: '45% 60%', items: [
              { k: 'cap', tone: 'time', t: '2 December. Up toward the dams.', x: 3, y: 5, w: 50 },
            ] },
            { art: 'sign', w: 38, alt: 'A trail sign: 300 metres of climbing', focus: '45% 25%', items: [
              { k: 'say', nu: true, t: 'Three hundred metres? I did the whole <b>Earth</b> before breakfast.', x: 4, y: 68, w: 80, to: [100, 104], from: [66, 82] },
            ] },
          ] },
          { h: 54, tilt: -2, panels: [
            { art: 'icefall', w: 56, cut: -3, alt: 'A waterfall frozen solid', focus: '50% 40%', items: [
              { k: 'cap', t: 'The waterfalls had already turned to ice.', x: 4, y: 86, w: 56 },
              { k: 'sfx', t: 'KRRRK', x: 48, y: 42, size: 6.4, rot: -8, c: '#c9f2ff' },
            ] },
            { art: 'icicle', w: 44, alt: 'An icicle held up to the sun', focus: '40% 45%', items: [
              { k: 'nu', x: 62, y: 42, w: 32, mood: 'wow', as: 'tau', hat: true, flip: true },
              { k: 'say', nu: true, t: 'A <b>sword!</b>', x: 58, y: 24, w: 36, to: [78, 46], from: [76, 30] },
              { k: 'say', t: 'An icicle.', x: 6, y: 80, w: 34, to: [18, 104], from: [22, 86] },
            ] },
          ] },
          { h: 40, panels: [
            { art: 'slide', alt: 'Sliding down a snowy slope while the others watch from the top', focus: '50% 50%', items: [
              { k: 'sfx', t: 'WHEEEEEEE!', x: 6, y: 50, size: 7.4, rot: 8, c: '#ffe14d' },
              { k: 'cap', t: 'The fast way down.', x: 74, y: 84, w: 22 },
            ] },
          ] },
        ],
      },
      {
        rows: [
          { h: 92, tilt: 3, panels: [
            { art: 'huts', alt: 'Chasing the last light by the stone huts, the sun low over the ridge', focus: '40% 45%', items: [
              { k: 'cap', t: 'We chased the last light down past the stone huts.', x: 3, y: 3, w: 34 },
              { k: 'nu', x: 60, y: 25, w: 16, mood: 'sad', as: 'e', hat: true, flip: true },
              { k: 'say', nu: true, t: 'See that? That’s <b>home</b>.', x: 68, y: 13, w: 28, to: [69, 29], from: [78, 18] },
              { k: 'say', t: 'It’s 150 million kilometres away.', x: 62, y: 50, w: 32, to: [104, 72], from: [82, 55] },
              { k: 'say', nu: true, t: 'Eight minutes.', x: 80, y: 38, w: 18, to: [73, 34], from: [88, 41] },
            ] },
          ] },
          { h: 50, panels: [
            { scene: 'rain', alt: 'Countless tiny neutrinos streaming from the Sun through a mountain and a hiker', items: [
              { k: 'cap', t: 'About sixty-five billion neutrinos from the Sun cross every square centimetre of you, <b>every second</b>.', x: 3, y: 6, w: 40 },
              { k: 'cap', t: 'You never feel a thing.', x: 68, y: 84, w: 28 },
            ] },
          ] },
        ],
      },
      {
        night: true,
        rows: [
          { h: 62, tilt: -3, panels: [
            { art: 'stars', alt: 'The night sky over the empty ski slopes', focus: '50% 60%', items: [
              { k: 'stars', to: 56, n: 260, band: true },
              { k: 'cap', tone: 'dark', t: '4 December. Far from city lights, the sky opened up.', x: 3, y: 4, w: 42 },
              { k: 'cap', tone: 'dark', t: 'We walked out onto the empty ski slopes, and watched the Milky Way rise.', x: 55, y: 81, w: 42 },
            ] },
          ] },
          { h: 80, panels: [
            { art: 'me-stars', w: 52, cut: 3, alt: 'Me under the night sky, smiling', focus: '45% 50%', items: [
              { k: 'stars', to: 24, n: 70 },
              { k: 'say', t: 'There’s something holding that whole galaxy together, and nobody has ever seen it.', x: 40, y: 4, w: 56, to: [50, 35], from: [62, 11] },
              { k: 'say', t: 'If it gathers inside the Sun, and destroys itself there, only one thing we know of could get out and tell us.', x: 46, y: 60, w: 52, to: [55, 42], from: [70, 70] },
              { k: 'say', nu: true, t: 'Dark matter.', x: 3, y: 38, w: 30, to: [-4, 60], from: [16, 42] },
            ] },
            { scene: 'burst-night', w: 48, alt: 'Nu realises', items: [
              { k: 'nu', x: 20, y: 34, w: 60, mood: 'wow', as: 'mu', hat: true },
              { k: 'say', nu: true, t: '…<b>Me?</b>', x: 30, y: 10, w: 40, to: [50, 42], from: [50, 15] },
              { k: 'cap', tone: 'dark', t: 'That’s what I work on: neutrinos that would come from dark matter in the Sun.', x: 8, y: 82, w: 84 },
            ] },
          ] },
        ],
      },
      {
        rows: [
          { h: 42, tilt: 2, panels: [
            { art: 'group', w: 58, cut: -3, alt: 'The whole school on the deck, with the peaks behind', focus: '50% 55%', items: [
              { k: 'cap', t: 'The whole school on the deck, with the peaks behind.', x: 4, y: 5, w: 56 },
            ] },
            { art: 'terrace', w: 42, alt: 'Me on the terrace in the winter sun', focus: '50% 25%', items: [
              { k: 'cap', t: 'On the terrace, in the winter sun.', x: 6, y: 84, w: 66 },
            ] },
          ] },
          { h: 40, tilt: -2, panels: [
            { art: 'sunset', w: 38, cut: 3, alt: 'Sunset from the plane window', focus: '40% 25%', items: [
              { k: 'cap', t: 'Then home.', x: 6, y: 84, w: 42 },
            ] },
            { scene: 'burst-amber', w: 62, alt: 'Nu waves goodbye', items: [
              { k: 'nu', x: 36, y: 34, w: 26, mood: 'happy', as: 'mu', hat: true },
              { k: 'say', t: 'If one of you ever comes up out of the Earth from the Sun, I’ll be watching.', x: 3, y: 5, w: 42, to: [-3, 74], from: [14, 24] },
              { k: 'say', nu: true, t: 'It won’t be me. But <b>wave</b> anyway.', x: 63, y: 14, w: 34, to: [59, 54], from: [74, 28] },
            ] },
          ] },
          { h: 60, panels: [
            { scene: 'cherenkov', alt: 'Inside a giant water tank lined with light sensors, a muon travelling upwards leaves a ring of light', items: [
              { k: 'cap', tone: 'dark', t: 'Somewhere under a mountain, in a very big tank of very dark water, a muon goes <b>up</b>…', x: 3, y: 5, w: 38 },
              { k: 'cap', tone: 'dark', t: '…and leaves a ring of light.', x: 69, y: 84, w: 28 },
              { k: 'sfx', t: 'fwoosh', x: 53, y: 66, size: 4.6, rot: -14, c: '#c9f2ff' },
            ] },
          ] },
        ],
      },
    ],
  },
];
