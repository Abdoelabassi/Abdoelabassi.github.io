// Travels & gallery data for /travels.
//
// Photos: drop image files into src/assets/travels/<trip slug>/ — they are picked
// up automatically, optimised at build time, and shown in filename order
// (prefix them 01-, 02-, … to choose the order). Add a caption for a photo by
// listing its filename under `captions`.
//
// Videos: put a compressed .mp4 (H.264, ≤720p, a few MB) in
// public/travels/<trip slug>/ and list it under `videos`, or give a YouTube id.

export type TripVideo = {
  /** Path under /public, e.g. "/travels/cern/atlas.mp4" */
  src?: string;
  /** YouTube video id, as an alternative to a local file */
  youtube?: string;
  /** Poster image path under /public (optional) */
  poster?: string;
  caption?: string;
};

export type Trip = {
  slug: string; // folder name under src/assets/travels/ and public/travels/
  title: string;
  place: string;
  country: string;
  /** Free-form date label, e.g. "November 2026" */
  date?: string;
  summary?: string;
  /** Filename (inside the trip folder) of the photo to use as the chapter cover */
  cover?: string;
  captions?: Record<string, string>;
  videos?: TripVideo[];
};

/** Most recent journey first. */
export const trips: Trip[] = [
  {
    slug: 'cern',
    title: 'CERN',
    place: 'Meyrin, Geneva',
    country: 'Switzerland',
    date: 'August 2025',
    summary:
      'At CERN for the CERN–Fermilab Hadron Collider Physics Summer School (HCPSS 2025): lectures on collider physics by day, with Geneva, the lake and Montreux in between.',
    cover: "24-img-1883.jpg",
    captions: {
      "01-img-20250818-121558.jpg": "Rabat → Paris → Geneva: off to CERN",
      "02-img-20250818-wa0009.jpg": "Wheels down: arriving for the school",
      "03-qef748.jpg": "With my HCPSS badge, looking out over the Geneva basin",
      "04-img-20250819-131447.jpg": "At the Globe of Science and Innovation",
      "05-img-20250819-131830.jpg": "\"Accelerating Science\": an LHC dipole on display at CERN",
      "06-img-20250821-wa0028.jpg": "Along the Rhône in Geneva",
      "07-img-20250821-wa0029.jpg": "By the Rhône, Geneva",
      "08-img-20250821-wa0033.jpg": "Under the equestrian statue on the quai, Geneva",
      "09-img-20250821-wa0036.jpg": "The Rhône leaving Lake Geneva",
      "10-img-20250821-wa0040.jpg": "The Jet d'Eau over Lake Geneva",
      "11-img-20250821-wa0043.jpg": "Geneva, by the Île Rousseau",
      "12-img-20250821-wa0045.jpg": "Swiss flags lining the Pont du Mont-Blanc",
      "13-img-20250821-200938.jpg": "The Jet d'Eau in the evening light",
      "14-img-20250822-174718.jpg": "Inside the Synchrocyclotron, CERN's first accelerator (1957)",
      "15-img-20250822-174836.jpg": "The founders' wall in the Synchrocyclotron hall, with the V–A blackboard",
      "16-img-20250822-185039.jpg": "The Globe of Science and Innovation in the evening sun",
      "17-img-20250822-202227.jpg": "\"Wandering the immeasurable\": Maxwell, Mendeleev and Fourier in steel",
      "18-img-20250823-195554.jpg": "The Monument National on the Geneva lakefront",
      "19-img-20250824-163921.jpg": "Lake Geneva from the Montreux shore",
      "20-img-20250824-175307.jpg": "A mountain stream running down to the lake",
      "21-img-20250824-180813.jpg": "The walls of the Château de Chillon",
      "22-img20250824185324.jpg": "A jetty on Lake Geneva, the Alps behind",
      "23-img20250824190721.jpg": "Framed by a steel ring on the lakeshore",
      "24-img-1883.jpg": "HCPSS 2025: the whole school at CERN, with the Jura behind",
      "25-img-20250825-155248-407.jpg": "Under the Swiss flag on the Rhône, Geneva",
      "26-img-20250825-211709.jpg": "The Jet d'Eau lit up at night",
      "27-img-20250828-095046.jpg": "Lectures at the CERN–Fermilab Hadron Collider Physics Summer School",
      "28-img-20250828-214824.jpg": "The Globe glowing on a rainy night",
      "29-img-20250828-222120-037.jpg": "One last evening at the Globe",
    },
    videos: [],
  },
  {
    slug: 'france',
    title: 'France',
    place: '',
    country: 'France',
    captions: {},
    videos: [],
  },
];
