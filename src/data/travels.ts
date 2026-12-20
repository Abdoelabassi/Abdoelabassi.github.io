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
    captions: {},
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
