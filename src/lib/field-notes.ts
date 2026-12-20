// Build-time loader for Field Notes: turns a journey from src/data/field-notes.ts
// into what the pages render (optimised photos, videos that exist, counts).
import fs from 'node:fs';
import path from 'node:path';
import { getImage } from 'astro:assets';
import type { ImageMetadata } from 'astro';
import { journeys, type Beat, type Journey } from '../data/field-notes';

// Every image under src/assets/field-notes/<slug>/ belongs to that journey.
const files = import.meta.glob<{ default: ImageMetadata }>(
  '../assets/field-notes/*/*.{jpg,jpeg,png,webp,avif,JPG,JPEG,PNG,WEBP}',
  { eager: true },
);

export type Photo = { key: string; img: ImageMetadata; full: string; caption: string; index: number };
export type Video = { src: string; poster?: string; ratio: string; portrait: boolean; caption?: string; ambient?: boolean; wide?: boolean };

export type RBeat =
  | { kind: 'plate'; photo: Photo; caption?: string; focus?: string; tall?: boolean; landscape?: boolean }
  | { kind: 'pair' | 'trio' | 'strip'; photos: Photo[]; caption?: string }
  | { kind: 'split'; photo: Photo; text: string[]; side: 'left' | 'right' }
  | { kind: 'quote'; text: string; by?: string }
  | { kind: 'prose'; text: string[] }
  | { kind: 'route'; stops: { code: string; city: string }[] }
  | ({ kind: 'video' } & Video);

const publicDir = path.join(process.cwd(), 'public');

export async function loadStory(j: Journey) {
  const own = Object.entries(files)
    .filter(([p]) => p.split('/').at(-2) === j.slug)
    .sort(([a], [b]) => a.localeCompare(b, undefined, { numeric: true }));

  const byKey = new Map<string, Omit<Photo, 'index'>>();
  for (const [p, mod] of own) {
    const key = p.split('/').at(-1)!.split('-')[0];
    const full = await getImage({ src: mod.default, width: Math.min(mod.default.width, 2000), format: 'webp', quality: 82 });
    byKey.set(key, { key, img: mod.default, full: full.src, caption: j.captions[key] ?? '' });
  }

  // Photos are numbered in the order they appear in the story (for the viewer).
  let n = 0;
  const seen = new Map<string, Photo>();
  const photo = (key: string): Photo => {
    const base = byKey.get(key);
    if (!base) throw new Error(`field-notes: no photo "${key}" in src/assets/field-notes/${j.slug}/`);
    if (!seen.has(key)) seen.set(key, { ...base, index: n++ });
    return seen.get(key)!;
  };

  const video = (name: string): Omit<Video, 'caption' | 'ambient' | 'wide'> | null => {
    const rel = `/field-notes/${j.slug}/${name}`;
    if (!fs.existsSync(path.join(publicDir, `${rel}.mp4`))) return null;
    const meta = path.join(publicDir, `${rel}.json`);
    const { width = 16, height = 9 } = fs.existsSync(meta) ? JSON.parse(fs.readFileSync(meta, 'utf8')) : {};
    return {
      src: `${rel}.mp4`,
      poster: fs.existsSync(path.join(publicDir, `${rel}.jpg`)) ? `${rel}.jpg` : undefined,
      ratio: `${width} / ${height}`,
      portrait: height > width,
    };
  };

  const render = (b: Beat): RBeat | null => {
    switch (b.kind) {
      case 'plate': {
        const p = photo(b.photo);
        return { ...b, photo: p, landscape: p.img.width > p.img.height * 1.15 };
      }
      case 'pair': case 'trio': case 'strip': return { ...b, photos: b.photos.map(photo) };
      case 'split': return { ...b, photo: photo(b.photo), side: b.side ?? 'left' };
      case 'video': {
        const v = video(b.name);
        return v ? { kind: 'video', ...v, caption: b.caption, ambient: b.ambient, wide: b.wide } : null;
      }
      default: return b;
    }
  };

  const chapters = j.chapters.map((c) => ({ ...c, beats: c.beats.map(render).filter((b): b is RBeat => b !== null) }));
  const cover = j.cover ? photo(j.cover) : undefined;
  const videoCount = chapters.reduce((s, c) => s + c.beats.filter((b) => b.kind === 'video').length, 0);
  return { ...j, chapters, cover, photoCount: byKey.size, videoCount };
}

/** Journeys in reading order for the index: newest first. */
export const journeysNewestFirst = journeys; // the data file lists the newest first
