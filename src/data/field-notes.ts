// Field Notes: the travel journal at /field-notes.
//
// Each journey is told as a sequence of chapters, and each chapter as a
// sequence of "beats" (a full-bleed plate, a pair of photos, a film strip, a
// video, a pull quote…). The page renders them in order.
//
// Photos live in src/assets/field-notes/<journey slug>/ and are referred to
// here by their two-digit prefix ("14" → 14-img-20250822-174718.jpg). They are
// resized and compressed at build time.
//
// Videos live in public/field-notes/<journey slug>/<name>.mp4 (+ <name>.jpg
// poster). A video beat whose file is not there yet is simply skipped, so the
// slots below can wait for the footage. Use scripts/field-notes-videos.sh to
// compress raw phone videos into that folder.

export type Beat =
  /** Full-bleed photograph, slow parallax; caption overlaid. */
  | { kind: 'plate'; photo: string; caption?: string; focus?: string; tall?: boolean }
  /** Two photos side by side, the second dropped lower (editorial stagger). */
  | { kind: 'pair'; photos: [string, string]; caption?: string }
  /** Three photos in a row. */
  | { kind: 'trio'; photos: [string, string, string]; caption?: string }
  /** A photo pinned on one side while the text scrolls past on the other. */
  | { kind: 'split'; photo: string; text: string[]; side?: 'left' | 'right' }
  /** Horizontal, swipeable film strip. */
  | { kind: 'strip'; photos: string[]; caption?: string }
  /** A large pull quote. */
  | { kind: 'quote'; text: string; by?: string }
  /** Paragraphs of narration between pictures. */
  | { kind: 'prose'; text: string[] }
  /** Animated flight path. */
  | { kind: 'route'; stops: { code: string; city: string }[] }
  /**
   * A video. `ambient` videos are silent loops that play by themselves while
   * on screen ("living photos"); the others show a play button and sound.
   */
  | { kind: 'video'; name: string; caption?: string; ambient?: boolean; wide?: boolean };

export type Chapter = {
  id: string;
  /** Short label for the progress rail, e.g. "Departure". */
  label: string;
  title: string;
  date: string;
  place: string;
  intro?: string;
  beats: Beat[];
};

export type Journey = {
  slug: string;
  title: string;
  kicker: string;
  dates: string;
  place: string;
  country: string;
  /** One or two sentences under the title on the cover. */
  dek: string;
  /** Photo prefix used for the full-screen cover. */
  cover?: string;
  coverFocus?: string;
  captions: Record<string, string>;
  chapters: Chapter[];
};

export const journeys: Journey[] = [
  {
    slug: 'cern',
    title: 'August at CERN',
    kicker: 'Field Notes · No. 01',
    dates: '18–28 August 2025',
    place: 'Geneva & Lake Geneva',
    country: 'Switzerland',
    dek: 'A journal from the CERN–Fermilab Hadron Collider Physics Summer School: the lectures, the lake, the oldest accelerator on site, and the Globe glowing copper in the rain.',
    cover: '28',
    coverFocus: '50% 62%',
    captions: {
      '01': 'Rabat → Paris → Geneva: off to CERN',
      '02': 'Wheels down: arriving for the school',
      '03': 'With my HCPSS badge, looking out over the Geneva basin',
      '04': 'Inside the Globe of Science and Innovation',
      '05': '"Accelerating Science": an LHC dipole on display at CERN',
      '06': 'Along the Rhône in Geneva',
      '07': 'By the Rhône, Geneva',
      '08': 'Under the equestrian statue on the quai',
      '09': 'The Rhône leaving Lake Geneva',
      '10': "The Jet d'Eau over Lake Geneva",
      '11': 'Geneva, by the Île Rousseau',
      '12': 'Swiss flags lining the bridge',
      '13': "The Jet d'Eau in the evening light",
      '14': "Inside the Synchrocyclotron, CERN's first accelerator (1957)",
      '15': 'The founders\' wall in the Synchrocyclotron hall',
      '16': 'The Globe of Science and Innovation in the evening sun',
      '17': '"Wandering the immeasurable": Maxwell, Mendeleev and Fourier in steel',
      '18': 'The Monument National on the Geneva lakefront',
      '19': 'Lake Geneva from the Montreux shore',
      '20': 'A mountain stream running down to the lake',
      '21': 'The walls of the Château de Chillon',
      '22': 'A jetty on Lake Geneva, the Alps behind',
      '23': 'Framed by a steel ring on the lakeshore',
      '24': 'HCPSS 2025: the whole school at CERN, the Jura behind',
      '25': 'Under the Swiss flag on the Rhône, Geneva',
      '26': "The Jet d'Eau lit up at night",
      '27': 'Lectures at the CERN–Fermilab Hadron Collider Physics Summer School',
      '28': 'The Globe glowing on a rainy night',
      '29': 'One last evening at the Globe',
    },
    chapters: [
      {
        id: 'departure',
        label: 'Departure',
        title: 'Two flights to the frontier',
        date: 'Mon 18 Aug',
        place: 'Rabat → Paris → Geneva',
        intro:
          'The trip started the way these things do: a boarding pass, a passport, and a connection in Paris. By the afternoon I was in Geneva, a short ride from the laboratory where so much of particle physics is made.',
        beats: [
          {
            kind: 'route',
            stops: [
              { code: 'RBA', city: 'Rabat' },
              { code: 'CDG', city: 'Paris' },
              { code: 'GVA', city: 'Geneva' },
            ],
          },
          { kind: 'pair', photos: ['01', '02'] },
          { kind: 'video', name: 'arrival-1', caption: 'First day in Geneva' },
          { kind: 'video', name: 'arrival-2', caption: 'First day in Geneva' },
        ],
      },
      {
        id: 'arrival',
        label: 'CERN',
        title: 'Badge on',
        date: 'Tue 19 Aug',
        place: 'CERN, Meyrin',
        beats: [
          {
            kind: 'split',
            photo: '03',
            text: [
              'The first morning: badge around my neck, the Geneva basin below and the Jura at my back.',
              'The CERN–Fermilab Hadron Collider Physics Summer School brings students from around the world together for lectures on collider physics, from theory to the detectors.',
              'Before any of that, a walk to the two landmarks everyone visits first.',
            ],
          },
          { kind: 'pair', photos: ['04', '05'], caption: 'Inside the Globe of Science and Innovation, and an LHC dipole magnet on display outside' },
        ],
      },
      {
        id: 'geneva',
        label: 'Geneva',
        title: 'Where the Rhône leaves the lake',
        date: 'Thu 21 Aug',
        place: 'Geneva',
        intro:
          'On a grey afternoon I went down into the city and followed the river to the point where it pours out of Lake Geneva, under the bridges and past the quais.',
        beats: [
          { kind: 'video', name: 'rhone-loop', ambient: true, wide: true, caption: "The Rhône, with the Jet d'Eau in the distance" },
          { kind: 'strip', photos: ['06', '07', '08', '09', '10', '11', '12'], caption: 'Along the river, bridge by bridge' },
          { kind: 'plate', photo: '13', focus: '50% 40%', tall: true, caption: "By evening the clouds broke, and the Jet d'Eau caught the last light" },
        ],
      },
      {
        id: 'synchrocyclotron',
        label: 'The SC',
        title: 'Where it all began',
        date: 'Fri 22 Aug',
        place: 'The Synchrocyclotron, CERN',
        intro:
          "The Synchrocyclotron was CERN's first accelerator, switched on in 1957. Its hall is now an exhibition: the machine itself, bathed in light, and the faces of the people who started it all.",
        beats: [
          { kind: 'plate', photo: '14', focus: '50% 45%', tall: true, caption: "The Synchrocyclotron: 600 MeV protons, and CERN's beginning" },
          { kind: 'video', name: 'synchrocyclotron-1', wide: true, caption: 'Inside the Synchrocyclotron hall' },
          { kind: 'video', name: 'synchrocyclotron-2', wide: true, caption: 'Inside the Synchrocyclotron hall' },
          {
            kind: 'split',
            photo: '15',
            side: 'right',
            text: [
              'One wall holds the portraits of the physicists who built the field, next to a blackboard of V–A theory, the left-handed weak interaction.',
              'It is strange to stand in front of the equations you learned from textbooks, in the building where they were tested.',
            ],
          },
          { kind: 'quote', text: 'Wandering the immeasurable', by: 'the steel sculpture outside the Globe, engraved with the equations of physics' },
          { kind: 'pair', photos: ['17', '16'], caption: 'Evening at the Globe' },
        ],
      },
      {
        id: 'lake',
        label: 'The lake',
        title: 'The lake, end to end',
        date: 'Sat 23 – Sun 24 Aug',
        place: 'Geneva → Montreux',
        intro:
          'The weekend belonged to the lake. Saturday evening on the Geneva lakefront; Sunday on the far eastern shore, where the water turns deep blue and the Alps come right down to meet it.',
        beats: [
          { kind: 'pair', photos: ['18', '19'] },
          { kind: 'video', name: 'montreux-1', wide: true, caption: 'Lake Geneva' },
          { kind: 'trio', photos: ['20', '21', '22'], caption: 'Montreux and the Château de Chillon' },
          { kind: 'video', name: 'montreux-2', wide: true, caption: 'Lake Geneva' },
          { kind: 'video', name: 'montreux-3', wide: true, caption: 'Lake Geneva' },
          { kind: 'plate', photo: '23', focus: '50% 55%', tall: true, caption: 'Framed by a steel ring on the lakeshore' },
        ],
      },
      {
        id: 'school',
        label: 'The school',
        title: 'The whole school, in one frame',
        date: 'Mon 25 Aug',
        place: 'CERN & Geneva',
        beats: [
          { kind: 'plate', photo: '24', caption: 'HCPSS 2025: everyone at CERN, the Jura behind' },
          { kind: 'video', name: 'school', wide: true, caption: 'HCPSS 2025' },
          { kind: 'pair', photos: ['25', '26'], caption: "Afternoon under the Swiss flag; night at the Jet d'Eau" },
        ],
      },
      {
        id: 'last-light',
        label: 'Last light',
        title: 'Last light',
        date: 'Thu 28 Aug',
        place: 'CERN',
        intro:
          'The last day was lectures, then rain, then one more walk to the Globe, glowing copper in the dark across the road from the main entrance.',
        beats: [
          { kind: 'pair', photos: ['27', '28'] },
          { kind: 'plate', photo: '29', focus: '50% 40%', tall: true, caption: 'One last evening at the Globe' },
        ],
      },
    ],
  },
];

/** Journeys still to be written up, shown as a teaser at the end. */
export const upcoming = [{ title: 'France', note: 'Photos and notes on their way' }];
