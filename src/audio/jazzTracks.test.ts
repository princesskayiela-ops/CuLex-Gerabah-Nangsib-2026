import test from 'node:test';
import assert from 'node:assert/strict';
import {
  JAZZ_TRACKS,
  formatTrackTime,
  getNextTrackIndex,
  getPrevTrackIndex,
  midiToFrequency,
} from './jazzTracks';

test('midiToFrequency converts A4 (69) to 440Hz', () => {
  assert.equal(Math.round(midiToFrequency(69)), 440);
  assert.equal(Math.round(midiToFrequency(57)), 220);
});

test('formatTrackTime formats seconds as M:SS', () => {
  assert.equal(formatTrackTime(0), '0:00');
  assert.equal(formatTrackTime(65), '1:05');
  assert.equal(formatTrackTime(160), '2:40');
  assert.equal(formatTrackTime(-5), '0:00');
});

test('track navigation wraps cleanly around track count', () => {
  assert.equal(getNextTrackIndex(0, 4), 1);
  assert.equal(getNextTrackIndex(3, 4), 0);
  assert.equal(getPrevTrackIndex(0, 4), 3);
  assert.equal(getPrevTrackIndex(2, 4), 1);
});

test('all jazz tracks have rich chord voicings and melody notes', () => {
  assert.equal(JAZZ_TRACKS.length, 4);
  for (const track of JAZZ_TRACKS) {
    assert.ok(track.chords.length >= 4);
    assert.ok(track.melodyPool.length >= 6);
    assert.ok(track.bpm >= 60 && track.bpm <= 90);
  }
});
