export type MoodId = 'calm' | 'focus' | 'energy' | 'night';

export type MoodFilter = 'all' | MoodId;

export type OrbitRing = 1 | 2 | 3;

export interface MoodConfig {
  id: MoodId;
  labelKo: string;
  labelEn: string;
  accent: string;
  glowBg: string;
  description: string;
  frequencyLabel: string;
}

export interface VideoChapter {
  timeSec: number;
  label: string;
}

export interface ProceduralVisual {
  variant: 'horizon' | 'eclipse' | 'prism' | 'meridian';
  primaryHex: string;
  secondaryHex: string;
  tertiaryHex: string;
}

export interface VideoItem {
  id: string;
  title: string;
  subtitle: string;
  creator: string;
  mood: MoodId;
  ring: OrbitRing;
  durationSec: number;
  durationLabel: string;
  year: string;
  aspectLabel: string;
  location: string;
  description: string;
  directorNote: string;
  imageUrl?: string;
  proceduralVisual?: ProceduralVisual;
  chapters: VideoChapter[];
  initialAngleDeg: number;
  orbitSpeed: number;
}

export interface CuratedJourney {
  id: string;
  indexLabel: string;
  title: string;
  mood: MoodId;
  summary: string;
  videoIds: string[];
}

export interface ViewerNote {
  id: string;
  videoId: string;
  timestampSec: number;
  text: string;
  createdAt: string;
}
