// Copyright 2026 Sunday Protocol Games
// SPDX-License-Identifier: Apache-2.0

import { callers, snail, you } from '../../content/figures.js';
import { HEIGHT, WIDTH } from './pen.js';

const SIZE = 7;
const STEP = 66; // pixels from one person to the next
const PLACE_OF_YOU = WIDTH - 150;
const FLOOR = HEIGHT - 28;
const SETTLE = 0.004; // how much of the way the line shuffles, each millisecond

/** Everybody in line, along the foot of the page. You're near the end, and the snail is next to you. */
export class Line {
  #shown = null;
  #lastAt = 0;

  draw(pen, call, now) {
    const { place } = call;
    if (this.#shown === null) this.#shown = place;
    const part = Math.min(1, (now - this.#lastAt) * SETTLE);
    this.#lastAt = now;
    this.#shown += (place - this.#shown) * part;

    pen.box(0, FLOOR, WIDTH, 4, 'B');
    // As the line moves, everybody ahead slides left, and the front of it comes into view.
    const slide = (this.#shown - place) * STEP;
    pen.figure(you, PLACE_OF_YOU, FLOOR, SIZE);
    if (call.stage !== 'ringing') pen.figure(snail, PLACE_OF_YOU - 98, FLOOR, SIZE);

    for (let ahead = 2; ahead < place; ahead++) {
      const x = PLACE_OF_YOU - 98 - (ahead - 1) * STEP + slide;
      if (x > PLACE_OF_YOU - 98 - 50) continue;
      if (x < -50) break;
      pen.figure(callers[(place - ahead) % callers.length], x, FLOOR, SIZE);
    }
    // And whoever called after you.
    pen.figure(callers[(place + 1) % callers.length], PLACE_OF_YOU + STEP, FLOOR, SIZE);
  }
}
