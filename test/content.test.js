// Copyright 2026 Sunday Protocol Games
// SPDX-License-Identifier: Apache-2.0

import assert from 'node:assert/strict';
import test from 'node:test';
import * as figures from '../content/figures.js';
import { chords, melody } from '../content/tune.js';
import * as words from '../content/words.js';
import { COLUMNS, wrap } from '../src/picture/pen.js';
import { toSentences } from '../src/machine/sentences.js';
import { tonesFor } from '../src/sound/telephone.js';

const textsIn = (value) => {
  if (typeof value === 'string') return [value];
  if (typeof value === 'function') return textsIn(value(2));
  return Object.values(value ?? {}).flatMap(textsIn);
};

test('what is said in line fits in its three rows, and what Dale says in his', () => {
  const { announcements, backward, extensions, forward, front, left, questions } = words;
  for (const text of textsIn([announcements, backward, extensions, forward, left, questions])) {
    assert.ok(wrap(text, COLUMNS - 2).length <= 3, text);
  }
  for (const { text } of questions) assert.ok(wrap(text, COLUMNS - 2).length <= 2, text);
  assert.ok(wrap(front.hello, COLUMNS - 2).length <= 2);
  for (const choice of front.choices) assert.ok(choice.length <= COLUMNS - 2, choice);
});

test('everything else fits on one row', () => {
  for (const text of textsIn(words.screen)) assert.ok(text.length <= COLUMNS, text);
});

test('every figure is a rectangle, in colors that exist', () => {
  const { callers, colors, ...others } = figures;
  for (const rows of [...callers, ...Object.values(others)]) {
    for (const row of rows) {
      assert.equal(row.length, rows[0].length, row);
      for (const letter of row.replaceAll('.', '')) assert.ok(colors[letter], letter);
    }
  }
});

test('the tune has a chord for each bar', () => {
  assert.equal(melody.length, chords.length * 8);
});

test('each key has the two tones that a telephone gives it', () => {
  assert.deepEqual(tonesFor('5'), [770, 1336]);
  assert.deepEqual(tonesFor('#'), [941, 1477]);
});

test('capitals become sentences for a screen reader', () => {
  assert.equal(toSentences('OH. I’M DALE. MR. ABERNATHY?'), 'Oh. I’m Dale. Mr. Abernathy?');
  assert.equal(toSentences('1  I DON’T REMEMBER'), '1  I don’t remember');
});
