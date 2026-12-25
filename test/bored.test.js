// Copyright 2026 Sunday Protocol Games
// SPDX-License-Identifier: Apache-2.0

import assert from 'node:assert/strict';
import test from 'node:test';
import { callers, colors, snail, you } from '../content/figures.js';
import { bored, boredSnail, fidgets } from '../src/picture/bored.js';

const isDrawing = (rows, like) => {
  assert.equal(rows.length, like.length);
  for (const row of rows) {
    assert.equal(row.length, like[0].length, row);
    for (const letter of row.replaceAll('.', '')) assert.ok(colors[letter], letter);
  }
};

test('whatever anybody does, they are still a drawing of the same size, and it shows', () => {
  for (const figure of [...callers, you]) {
    for (const { act } of fidgets) {
      isDrawing(act(figure, 0), figure);
      assert.notDeepEqual(act(figure, 0), figure, act.name);
    }
  }
});

test('people mostly stand there, and now and then they do each of the things', () => {
  const seen = new Set();
  let still = 0;
  let looks = 0;
  for (let now = 0; now < 600_000; now += 100) {
    for (let who = 1; who < 9; who++) {
      const rows = bored(you, who, now);
      looks++;
      if (rows === you) still++;
      else seen.add(rows.join());
    }
    isDrawing(boredSnail(snail, now), snail);
  }
  assert.ok(seen.size >= fidgets.length, `${seen.size} things`);
  assert.ok(still / looks > 0.6 && still / looks < 0.9, `still ${still / looks}`);
});
