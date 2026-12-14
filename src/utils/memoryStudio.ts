export type MemoryCategory = 'workshop' | 'candid' | 'studio-drop';
export type FrameStyle = 'batik' | 'polaroid' | 'archival';

export interface MemoryItem {
  id: string;
  title: string;
  caption: string;
  photographer: string;
  dateLabel: string;
  imageUrl: string;
  category: MemoryCategory;
  frameStyle: FrameStyle;
  isCustomDrop?: boolean;
}

export interface NewMemoryDraft {
  title: string;
  caption: string;
  photographer: string;
  imageUrl: string;
  frameStyle: FrameStyle;
}

export interface ValidationResult {
  valid: boolean;
  errors: {
    title?: string;
    imageUrl?: string;
    photographer?: string;
  };
}

export const SEED_MEMORIES: MemoryItem[] = [
  {
    id: 'mem-1825',
    title: 'First Molding Session under the Pendopo',
    caption: 'Aprons on and smiles ready as our group gathered along the woven tikar mats to begin shaping clay molds together.',
    photographer: 'Kayla',
    dateLabel: 'Cu.Lex Day 1 · Kasongan',
    imageUrl: '/assets/aistudio/IMG_1825_53461190.jpeg',
    category: 'workshop',
    frameStyle: 'batik',
  },
  {
    id: 'mem-1826',
    title: 'Side-by-Side at the Clay Mats',
    caption: 'Working with wooden molds and wet sponges along the long studio rows inside Nangsib Keramik.',
    photographer: 'Almeera',
    dateLabel: 'Cu.Lex Day 1 · Kasongan',
    imageUrl: '/assets/aistudio/IMG_1826_aff8a1ae.jpeg',
    category: 'workshop',
    frameStyle: 'archival',
  },
  {
    id: 'mem-1949',
    title: 'Listening to the Artisan Briefing',
    caption: 'Local instructors walking our cohort through traditional Kasongan techniques before our hands touched the clay.',
    photographer: 'Saffannah',
    dateLabel: 'Cu.Lex Day 1 · Briefing',
    imageUrl: '/assets/aistudio/IMG_1949_3b194a4d.jpeg',
    category: 'workshop',
    frameStyle: 'polaroid',
  },
  {
    id: 'mem-1987',
    title: 'Inside the Timber Pavilion',
    caption: 'Rows of orange vests and shared clay blocks beneath the warm Javanese joglo timber roof.',
    photographer: 'Ryu',
    dateLabel: 'Cu.Lex Day 1 · Studio Hall',
    imageUrl: '/assets/aistudio/IMG_1987_1bbf7b30.jpeg',
    category: 'workshop',
    frameStyle: 'batik',
  },
  {
    id: 'mem-1971',
    title: 'Stepping into Nangsib Courtyard',
    caption: 'Shoes lined neatly along the terrace step as students arrived at the Nangsib Pottery Training Hall.',
    photographer: 'Fikri',
    dateLabel: 'Cu.Lex Arrival · Bantul',
    imageUrl: '/assets/aistudio/IMG_1971_c221b636.jpeg',
    category: 'candid',
    frameStyle: 'archival',
  },
  {
    id: 'mem-1980',
    title: 'Focus & Craftsmanship in Progress',
    caption: 'Kneading, pressing, and smoothing the clay edges patiently so every piece could dry evenly.',
    photographer: 'Hafiz',
    dateLabel: 'Cu.Lex Workshop · Afternoon',
    imageUrl: '/assets/aistudio/IMG_1980_8c46b1a8.jpeg',
    category: 'workshop',
    frameStyle: 'polaroid',
  },
  {
    id: 'mem-1974',
    title: 'Capturing Moments Across the Courtyard',
    caption: 'Between workshop turns, documenting friends and instructors moving across the bustling Kasongan studio.',
    photographer: 'Alfi',
    dateLabel: 'Cu.Lex Behind the Lens',
    imageUrl: '/assets/aistudio/IMG_1974_a6914691.jpeg',
    category: 'candid',
    frameStyle: 'batik',
  },
  {
    id: 'mem-1956',
    title: 'Shared Tables, Shared Stories',
    caption: 'Looking down the length of the pendopo floor as dozens of fresh clay creations began taking shape.',
    photographer: 'Seanan',
    dateLabel: 'Cu.Lex Day 1 · Finale',
    imageUrl: '/assets/aistudio/IMG_1956_9b32b0e0.jpeg',
    category: 'candid',
    frameStyle: 'archival',
  },
];

export function validateMemoryDraft(draft: NewMemoryDraft): ValidationResult {
  const errors: ValidationResult['errors'] = {};

  if (!draft.title || draft.title.trim().length < 2) {
    errors.title = 'Please enter a memory title (at least 2 characters).';
  }
  if (!draft.photographer || draft.photographer.trim().length < 2) {
    errors.photographer = 'Please enter the shop owner or member name.';
  }
  if (!draft.imageUrl || draft.imageUrl.trim().length === 0) {
    errors.imageUrl = 'Please drop or choose a memory photo first.';
  }

  return {
    valid: Object.keys(errors).length === 0,
    errors,
  };
}

export function createMemoryItem(draft: NewMemoryDraft, now = new Date()): MemoryItem {
  const cleanTitle = draft.title.trim();
  const cleanCaption =
    draft.caption.trim() || 'Dropped into Our Beloved Memories studio keepsake wall.';
  const cleanPhotographer = draft.photographer.trim();

  return {
    id: `drop-${now.getTime()}-${Math.random().toString(36).slice(2, 7)}`,
    title: cleanTitle,
    caption: cleanCaption,
    photographer: cleanPhotographer,
    dateLabel: `Studio Drop · ${now.toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
    })}`,
    imageUrl: draft.imageUrl.trim(),
    category: 'studio-drop',
    frameStyle: draft.frameStyle,
    isCustomDrop: true,
  };
}

export type MemoryFilter = 'all' | MemoryCategory;

export function filterMemories(items: MemoryItem[], filter: MemoryFilter): MemoryItem[] {
  if (filter === 'all') {
    return items;
  }
  return items.filter((item) => item.category === filter);
}

export function parseStoredCustomMemories(raw: string | null): MemoryItem[] {
  if (!raw) return [];
  try {
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return parsed.filter(
      (item): item is MemoryItem =>
        typeof item === 'object' &&
        item !== null &&
        typeof item.id === 'string' &&
        typeof item.title === 'string' &&
        typeof item.imageUrl === 'string' &&
        item.imageUrl.length > 0
    );
  } catch {
    return [];
  }
}
