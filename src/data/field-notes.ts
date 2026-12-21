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
    slug: 'aussois',
    title: 'From the cavern to the stars',
    kicker: 'Field Notes · No. 02',
    dates: '27 Nov – 9 Dec 2026',
    place: 'CERN & Aussois',
    country: 'Switzerland · France',
    dek: 'One more day underground at CERN, then a school in Aussois, high in the French Alps: frozen waterfalls, snow on every peak, and the Milky Way rising over the ski slopes.',
    cover: '17',
    coverFocus: '50% 70%',
    captions: {
      '01': 'The ATLAS cavern, about a hundred metres underground',
      '02': 'GBAR: will antihydrogen fall like ordinary matter?',
      '03': 'AEgIS and BASE in the Antimatter Factory',
      '04': 'Beamline magnets under the concrete',
      '05': 'First morning in the Haute-Maurienne',
      '06': 'Aussois, with the peaks across the valley',
      '07': 'The ski area above the village, waiting for more snow',
      '08': 'Fresh snow on the slopes above Aussois',
      '09': 'The peaks above the dams',
      '10': 'Looking across to the dam wall',
      '11': 'The frozen reservoir, through a film filter',
      '12': 'A waterfall turned to ice',
      '13': 'An icicle held up to the sun',
      '14': 'Chasing the light by the stone huts',
      '15': 'Snowfields and the valley below',
      '16': 'The sun slipping behind the ridge',
      '17': 'The Milky Way over the Aussois ski slopes',
      '18': 'Stargazing by a snow cannon',
      '19': 'Clouds rolling in, stars still out',
      '20': 'Under the Alpine night sky',
      '21': 'On the terrace in the winter sun',
      '22': 'The village church at dusk',
      '23': 'The nave, almost empty',
      '24': 'A side altar',
      '25': 'Back at the school, late at night',
      '26': 'A ski-touring trail sign: 300 m of climbing',
      '27': 'The whole school on the deck, Aussois and the peaks behind',
    },
    chapters: [
      {
        id: 'underground',
        label: 'Underground',
        title: 'A hundred metres down',
        date: 'Thu 27 Nov',
        place: 'CERN, Meyrin',
        intro:
          'Before the mountains, one more day at CERN: down into the ATLAS cavern, then across to the Antimatter Factory, where antiprotons are slowed almost to a standstill so that they can be studied.',
        beats: [
          { kind: 'plate', photo: '01', tall: true, focus: '50% 45%', caption: 'The ATLAS cavern: the detector fills it wall to wall' },
          { kind: 'video', name: 'atlas-1', caption: 'Looking up into the detector' },
          { kind: 'video', name: 'atlas-2', wide: true, caption: 'Layer after layer of ATLAS' },
          { kind: 'video', name: 'atlas-3', caption: 'Hard hats on, a hundred metres down' },
          { kind: 'plate', photo: '02', caption: 'GBAR: will antihydrogen fall like ordinary matter?' },
          { kind: 'quote', text: 'Does antimatter fall down?', by: 'the question GBAR and AEgIS are built to answer' },
          { kind: 'pair', photos: ['03', '04'], caption: 'AEgIS and BASE, and the magnets that bring them their beam' },
          { kind: 'video', name: 'antimatter-1', caption: 'Inside the Antimatter Factory' },
          { kind: 'video', name: 'antimatter-2' },
          { kind: 'video', name: 'antimatter-3' },
          { kind: 'video', name: 'alpha-g', caption: 'ALPHA-g on screen: antihydrogen released, annihilations counted above and below' },
        ],
      },
      {
        id: 'aussois',
        label: 'Aussois',
        title: 'A village above the valley',
        date: 'Mon 1 Dec',
        place: 'Aussois, Haute-Maurienne',
        intro:
          'The school was held in Aussois, a village on a sunny plateau in the Haute-Maurienne, in Savoie. Winter was only just arriving: brown meadows below, fresh snow on every peak.',
        beats: [
          {
            kind: 'split',
            photo: '05',
            text: [
              'The first morning: frost on the meadows, and a wall of snowy peaks closing off the end of the valley.',
              'Lectures filled the days. Between them, there was always this view.',
            ],
          },
          { kind: 'pair', photos: ['06', '07'], caption: 'The village, and the ski area above it' },
          { kind: 'trio', photos: ['22', '23', '24'], caption: 'At dusk, the village church' },
          { kind: 'plate', photo: '25', tall: true, focus: '50% 45%', caption: 'Back at the school, late at night' },
        ],
      },
      {
        id: 'dams',
        label: 'The dams',
        title: 'Ice and blue sky',
        date: 'Tue 2 Dec',
        place: 'Above Aussois',
        intro:
          'One afternoon we walked up toward the dams above the village. The reservoirs were starting to freeze, and the waterfalls had already turned to ice.',
        beats: [
          { kind: 'plate', photo: '08', caption: 'Fresh snow on the slopes above Aussois' },
          { kind: 'split', photo: '26', text: ['On the way up, a marker for the ski-touring route: 300 metres of climbing.', 'The panel below it explains the little discs on the lift cables: they make the wires visible, so the mountain birds do not fly into them.'] },
          { kind: 'strip', photos: ['09', '10', '11', '15', '16'], caption: 'Up toward the dams' },
          { kind: 'pair', photos: ['12', '13'], caption: 'A waterfall turned to ice, and an icicle held up to the sun' },
          { kind: 'video', name: 'slide-loop', ambient: true, caption: 'The fast way down' },
          { kind: 'plate', photo: '14', tall: true, focus: '50% 40%', caption: 'Chasing the last light by the stone huts' },
        ],
      },
      {
        id: 'stars',
        label: 'The stars',
        title: 'The Milky Way over the slopes',
        date: 'Thu 4 Dec',
        place: 'Aussois',
        intro:
          'Far from city lights, the night sky opened up. We walked out onto the empty ski slopes, set our phones to long exposures, and watched the Milky Way rise over the mountains.',
        beats: [
          { kind: 'plate', photo: '27', caption: 'By day, the whole school on the deck, with Aussois and the peaks behind' },
          { kind: 'plate', photo: '17', tall: true, focus: '50% 55%', caption: 'The Milky Way over the Aussois ski slopes' },
          { kind: 'pair', photos: ['18', '19'], caption: 'Snow cannons, silhouettes, and clouds rolling in' },
          {
            kind: 'split',
            photo: '20',
            side: 'right',
            text: [
              'Working on neutrinos, you spend a lot of time thinking about particles that arrive from the sky.',
              'It is something else to stand under it on a cold night in the Alps and simply look up.',
            ],
          },
        ],
      },
      {
        id: 'winter-sun',
        label: 'Winter sun',
        title: 'Winter sun',
        date: 'Early December',
        place: 'Aussois',
        beats: [
          { kind: 'plate', photo: '21', tall: true, focus: '50% 30%', caption: 'On the terrace in the winter sun' },
          { kind: 'video', name: 'flight-sunset', caption: 'Sunset over the mountains, from the plane window' },
        ],
      },
    ],
  },
  {
    slug: 'cern',
    title: 'August at CERN',
    kicker: 'Field Notes · No. 01',
    dates: '18–29 August 2025',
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
      '30': 'Midnight on the first night: the LHC dipole outside the main entrance',
      '31': 'The entrance to the Globe of Science and Innovation',
      '32': 'Badge on, at the Globe',
      '33': 'Badge on, at the Globe',
      '34': 'At the Globe of Science and Innovation',
      '35': 'At the Globe of Science and Innovation',
      '36': 'With the "Accelerating Science" dipole',
      '37': 'With the "Accelerating Science" dipole',
      '38': 'Company for the afternoon in Geneva',
      '39': 'Under the equestrian statue on the quai',
      '40': "On the Rhône, the Jet d'Eau behind me",
      '41': "The Jet d'Eau from the bridge",
      '42': "A gull, a mooring post and the Jet d'Eau",
      '43': "A rainbow over the harbour and the Jet d'Eau",
      '44': 'The Synchrocyclotron',
      '45': 'The Synchrocyclotron, lit in blue',
      '46': 'The Synchrocyclotron and its magnet yoke',
      '47': 'The Standard Model, engraved in steel beside the Globe',
      '48': 'The Globe at dusk',
      '49': '"Wandering the immeasurable", with the Globe behind',
      '50': '"Wandering the immeasurable": a century of physics on a steel ribbon',
      '51': 'The big wheel on the Geneva lakefront',
      '52': 'A paddleboarder off Montreux, the Alps beyond',
      '53': 'A tower of the Château de Chillon',
      '54': 'The sun over the Château de Chillon',
      '55': 'On a jetty near Chillon',
      '56': 'On a jetty near Chillon',
      '57': 'On a jetty near Chillon',
      '58': 'Inside the steel ring, Chillon behind',
      '59': 'Inside the steel ring, Chillon behind',
      '60': 'Lecture: rare decays of heavy-flavoured particles',
      '61': 'The auditorium from the back row',
      '62': 'Lecture: plasma wakefield acceleration and PETRA IV',
      '63': 'Lecture: the AWAKE plasma source',
      '64': 'Under the giant CMS mural',
      '65': 'The Globe on my very last night',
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
          { kind: 'video', name: 'arrival-1', caption: 'On the way: the wing over the coast' },
          { kind: 'video', name: 'arrival-2', caption: 'Above the clouds, on the way to Geneva' },
          { kind: 'plate', photo: '30', caption: 'Midnight on the first night: the LHC dipole outside the main entrance' },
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
          { kind: 'strip', photos: ['31', '32', '33', '34', '35', '36', '37'], caption: 'Tourist duty: the Globe and the dipole' },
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
          { kind: 'pair', photos: ['38', '40'], caption: "Company for the afternoon, and the Rhône with the Jet d'Eau behind" },
          { kind: 'strip', photos: ['06', '07', '08', '39', '09', '10', '11', '12', '41'], caption: 'Along the river, bridge by bridge' },
          { kind: 'plate', photo: '13', focus: '50% 40%', tall: true, caption: "By evening the clouds broke, and the Jet d'Eau caught the last light" },
          { kind: 'plate', photo: '43', caption: 'Then a rainbow over the harbour' },
          { kind: 'plate', photo: '42', tall: true, focus: '50% 45%', caption: "A gull, a mooring post and the Jet d'Eau" },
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
          { kind: 'trio', photos: ['44', '45', '46'], caption: 'The machine from every side' },
          { kind: 'video', name: 'synchrocyclotron-1', wide: true, caption: 'The light show that plays across the machine' },
          { kind: 'video', name: 'synchrocyclotron-2', wide: true, caption: 'Projected on the walls: the machine’s story, from 1957' },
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
          { kind: 'strip', photos: ['17', '47', '49', '50'], caption: 'A century of physics, engraved on a steel ribbon' },
          { kind: 'pair', photos: ['16', '48'], caption: 'Evening at the Globe' },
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
          { kind: 'pair', photos: ['18', '51'], caption: 'Saturday evening on the Geneva lakefront' },
          { kind: 'video', name: 'lavaux-1', caption: 'Sunday: the train along the Lavaux vineyards' },
          { kind: 'video', name: 'lavaux-2', caption: 'Vines, the lake, the Alps' },
          { kind: 'video', name: 'lavaux-3', caption: 'Terraces all the way down to the water' },
          { kind: 'pair', photos: ['19', '52'], caption: 'The eastern end of the lake' },
          { kind: 'trio', photos: ['20', '21', '22'], caption: 'Montreux and the Château de Chillon' },
          { kind: 'pair', photos: ['53', '54'], caption: 'The Château de Chillon, against the sun' },
          { kind: 'video', name: 'lavaux-4', caption: 'Back through Lavaux' },
          { kind: 'trio', photos: ['55', '56', '57'], caption: 'On a jetty near Chillon' },
          { kind: 'video', name: 'lavaux-5', caption: 'A tower among the vines' },
          { kind: 'video', name: 'lavaux-6', caption: 'Gardens and rooftops above the lake' },
          { kind: 'plate', photo: '23', focus: '50% 55%', tall: true, caption: 'Framed by a steel ring on the lakeshore' },
          { kind: 'pair', photos: ['58', '59'], caption: 'Inside the ring, with Chillon behind' },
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
          { kind: 'pair', photos: ['25', '26'], caption: "Afternoon under the Swiss flag; night at the Jet d'Eau" },
        ],
      },
      {
        id: 'last-light',
        label: 'Last light',
        title: 'Last light',
        date: 'Thu 28 – Fri 29 Aug',
        place: 'CERN',
        intro:
          'The last full day was lectures, from flavour physics to plasma accelerators, then rain, then one more walk to the Globe, glowing copper in the dark across the road from the main entrance. I went back once more the next night to say goodbye.',
        beats: [
          { kind: 'pair', photos: ['27', '60'], caption: 'The last lectures: flavour physics in the morning' },
          { kind: 'trio', photos: ['61', '62', '63'], caption: 'And in the afternoon, the accelerators of the future: plasma wakefields, PETRA IV and AWAKE' },
          {
            kind: 'split',
            photo: '64',
            text: [
              'Between sessions, the buildings are their own museum: a wall-sized photograph of the CMS detector, opened up during construction, hangs over the hall.',
              'Ten days of lectures make you look at it differently. Every layer has a name now.',
            ],
          },
          { kind: 'pair', photos: ['28', '29'], caption: 'Then rain, and the Globe glowing copper in the dark' },
          { kind: 'plate', photo: '65', tall: true, focus: '50% 45%', caption: 'The Globe on my very last night' },
        ],
      },
    ],
  },
];

/** Journeys still to be written up, shown as a teaser at the end. */
export const upcoming: { title: string; note: string }[] = [];
