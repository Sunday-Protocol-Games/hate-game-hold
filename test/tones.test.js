// Copyright 2026 Sunday Protocol Games
// SPDX-License-Identifier: Apache-2.0

import assert from 'node:assert/strict';
import { test } from 'node:test';
import { tonesFor } from '../src/sound/telephone.js';

// Written out from ITU-T Q.23, and not worked out from rows and columns, or it would repeat a mistake.
const STANDARD = {
  1: [697, 1209],
  2: [697, 1336],
  3: [697, 1477],
  4: [770, 1209],
  5: [770, 1336],
  6: [770, 1477],
  7: [852, 1209],
  8: [852, 1336],
  9: [852, 1477],
  '*': [941, 1209],
  0: [941, 1336],
  '#': [941, 1477],
};

test('each key sounds as it does on a real telephone', () => {
  for (const [key, tones] of Object.entries(STANDARD)) assert.deepEqual(tonesFor(key), tones, key);
});
