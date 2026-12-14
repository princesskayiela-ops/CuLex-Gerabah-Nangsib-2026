export interface JazzChord {
  name: string;
  /** MIDI note numbers for warm electric piano chord voicing */
  notes: number[];
  /** MIDI note number for upright bass root */
  bass: number;
  /** Duration in beats */
  beats: number;
}

export interface JazzTrack {
  id: string;
  title: string;
  subtitle: string;
  mood: string;
  bpm: number;
  durationSeconds: number;
  swingRatio: number;
  chords: JazzChord[];
  /** Pentatonic / lyrical melody note pool (MIDI) */
  melodyPool: number[];
}

export const JAZZ_TRACKS: JazzTrack[] = [
  {
    id: 'kasongan-afternoon',
    title: 'Kasongan Afternoon',
    subtitle: 'Rhodes & Upright Bass',
    mood: 'Warm Smooth Jazz',
    bpm: 72,
    durationSeconds: 160,
    swingRatio: 0.58,
    chords: [
      { name: 'Fmaj9', notes: [64, 67, 69, 72, 76], bass: 41, beats: 4 },
      { name: 'Dm9', notes: [64, 65, 69, 72, 76], bass: 38, beats: 4 },
      { name: 'Gm9', notes: [65, 69, 70, 74, 79], bass: 43, beats: 4 },
      { name: 'C13', notes: [64, 69, 70, 74, 77], bass: 36, beats: 4 },
    ],
    melodyPool: [72, 74, 76, 79, 81, 84, 77, 76, 74],
  },
  {
    id: 'pendopo-twilight',
    title: 'Pendopo Twilight',
    subtitle: 'Bossa Nova & Soft Brush',
    mood: 'Calm Bossa Jazz',
    bpm: 80,
    durationSeconds: 144,
    swingRatio: 0.52,
    chords: [
      { name: 'Cmaj9', notes: [62, 64, 67, 71, 74], bass: 36, beats: 4 },
      { name: 'A7b13', notes: [61, 65, 67, 71, 76], bass: 45, beats: 4 },
      { name: 'Dm9', notes: [64, 65, 69, 72, 76], bass: 38, beats: 4 },
      { name: 'G13', notes: [64, 65, 69, 71, 74], bass: 43, beats: 4 },
    ],
    melodyPool: [74, 76, 79, 81, 83, 79, 76, 72, 74],
  },
  {
    id: 'clay-and-rain',
    title: 'Clay & Rain',
    subtitle: 'Late-Night Jazz Waltz',
    mood: 'Serene Lounge',
    bpm: 64,
    durationSeconds: 180,
    swingRatio: 0.56,
    chords: [
      { name: 'Bbmaj7', notes: [62, 65, 69, 72], bass: 46, beats: 3 },
      { name: 'Ebmaj9', notes: [62, 65, 67, 70, 74], bass: 39, beats: 3 },
      { name: 'Am7b5', notes: [63, 67, 70, 72], bass: 45, beats: 3 },
      { name: 'D7alt', notes: [63, 66, 68, 72], bass: 38, beats: 3 },
    ],
    melodyPool: [70, 72, 74, 77, 79, 82, 77, 74, 72],
  },
  {
    id: 'megamendung-breeze',
    title: 'Megamendung Breeze',
    subtitle: 'Javanese Pentatonic Jazz',
    mood: 'Heritage Acoustic',
    bpm: 70,
    durationSeconds: 168,
    swingRatio: 0.55,
    chords: [
      { name: 'Em9', notes: [62, 66, 67, 71, 74], bass: 40, beats: 4 },
      { name: 'Cmaj9', notes: [62, 64, 67, 71, 74], bass: 36, beats: 4 },
      { name: 'Am11', notes: [62, 64, 67, 71, 76], bass: 45, beats: 4 },
      { name: 'Bm7', notes: [62, 66, 69, 71, 74], bass: 47, beats: 4 },
    ],
    melodyPool: [71, 72, 76, 78, 79, 83, 79, 76, 74],
  },
];

export function midiToFrequency(midi: number): number {
  return 440 * Math.pow(2, (midi - 69) / 12);
}

export function formatTrackTime(seconds: number): string {
  const clamped = Math.max(0, Math.floor(seconds));
  const mins = Math.floor(clamped / 60);
  const secs = clamped % 60;
  return `${mins}:${secs.toString().padStart(2, '0')}`;
}

export function getNextTrackIndex(currentIndex: number, totalTracks: number): number {
  if (totalTracks <= 0) return 0;
  return (currentIndex + 1) % totalTracks;
}

export function getPrevTrackIndex(currentIndex: number, totalTracks: number): number {
  if (totalTracks <= 0) return 0;
  return (currentIndex - 1 + totalTracks) % totalTracks;
}
