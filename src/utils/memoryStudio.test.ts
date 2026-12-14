import test from 'node:test';
import assert from 'node:assert/strict';
import {
  SEED_MEMORIES,
  createMemoryItem,
  filterMemories,
  parseStoredCustomMemories,
  validateMemoryDraft,
} from './memoryStudio';

test('validateMemoryDraft rejects empty title, photographer, or imageUrl', () => {
  const invalid = validateMemoryDraft({
    title: ' ',
    caption: '',
    photographer: 'A',
    imageUrl: '',
    frameStyle: 'batik',
  });
  assert.equal(invalid.valid, false);
  assert.ok(invalid.errors.title);
  assert.ok(invalid.errors.photographer);
  assert.ok(invalid.errors.imageUrl);
});

test('validateMemoryDraft accepts valid memory draft', () => {
  const valid = validateMemoryDraft({
    title: 'Clay Vase Drying',
    caption: 'Drying under morning sun',
    photographer: 'Kayla',
    imageUrl: 'data:image/png;base64,abc',
    frameStyle: 'polaroid',
  });
  assert.equal(valid.valid, true);
  assert.deepEqual(valid.errors, {});
});

test('createMemoryItem generates custom studio drop record', () => {
  const created = createMemoryItem(
    {
      title: 'Kiln Glow',
      caption: '',
      photographer: 'Almeera',
      imageUrl: '/assets/aistudio/IMG_1825_53461190.jpeg',
      frameStyle: 'batik',
    },
    new Date('2026-12-13T10:00:00Z')
  );
  assert.equal(created.category, 'studio-drop');
  assert.equal(created.isCustomDrop, true);
  assert.equal(created.title, 'Kiln Glow');
  assert.ok(created.caption.length > 0);
  assert.ok(created.id.startsWith('drop-'));
});

test('filterMemories filters accurately across categories', () => {
  assert.equal(SEED_MEMORIES.length, 8);
  const all = filterMemories(SEED_MEMORIES, 'all');
  assert.equal(all.length, 8);
  const workshops = filterMemories(SEED_MEMORIES, 'workshop');
  assert.ok(workshops.length > 0 && workshops.every((m) => m.category === 'workshop'));
});

test('parseStoredCustomMemories safely handles malformed JSON', () => {
  assert.deepEqual(parseStoredCustomMemories(null), []);
  assert.deepEqual(parseStoredCustomMemories('{broken'), []);
  const validJson = JSON.stringify([
    {
      id: 'drop-1',
      title: 'Test Drop',
      caption: 'Note',
      photographer: 'Ryu',
      dateLabel: 'Studio Drop',
      imageUrl: '/test.jpg',
      category: 'studio-drop',
      frameStyle: 'batik',
      isCustomDrop: true,
    },
  ]);
  assert.equal(parseStoredCustomMemories(validJson).length, 1);
});
