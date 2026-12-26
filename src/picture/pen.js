// Copyright 2027 Sunday Protocol Games
// SPDX-License-Identifier: Apache-2.0

import { colors } from '../../content/figures.js';

// A page of television text: forty characters across and eighteen down, and nothing in between.
export const COLUMNS = 40;
export const ROWS = 18;
const CELL_WIDTH = 16;
const CELL_HEIGHT = 27;
const FONT = '40px VT323, monospace'; // at this size, each character is exactly one cell wide
const EDGE = 20; // pixels around the page, which the curve of the glass hides

export const WIDTH = COLUMNS * CELL_WIDTH;
export const HEIGHT = ROWS * CELL_HEIGHT;

export class Pen {
  constructor(canvas) {
    canvas.width = WIDTH + EDGE * 2;
    canvas.height = HEIGHT + EDGE * 2;
    this.context = canvas.getContext('2d');
  }

  clear() {
    this.context.setTransform(1, 0, 0, 1, 0, 0);
    this.context.fillStyle = colors.K;
    this.context.fillRect(0, 0, WIDTH + EDGE * 2, HEIGHT + EDGE * 2);
    this.context.translate(EDGE, EDGE);
  }

  /** In pixels, for whatever isn't writing. */
  box(x, y, width, height, color) {
    this.context.fillStyle = colors[color];
    this.context.fillRect(Math.round(x), Math.round(y), width, height);
  }

  /** A bar behind the whole of a row. */
  bar(row, color, rows = 1) {
    this.box(0, row * CELL_HEIGHT, WIDTH, rows * CELL_HEIGHT, color);
  }

  text(text, column, row, color) {
    this.context.font = FONT;
    this.context.fillStyle = colors[color];
    // A font's own middle is not the middle of its capitals, and these are all capitals.
    const capitals = this.context.measureText('H').actualBoundingBoxAscent;
    const y = Math.round((row + 0.5) * CELL_HEIGHT + capitals / 2);
    // One at a time, so that they stay in their columns whatever the font does.
    for (const [index, character] of [...text].entries()) {
      const x = (column + index) * CELL_WIDTH;
      this.context.fillText(character, x, y);
    }
  }

  centered(text, row, color) {
    this.text(text, Math.floor((COLUMNS - [...text].length) / 2), row, color);
  }

  right(text, row, color) {
    this.text(text, COLUMNS - 1 - [...text].length, row, color);
  }

  /** Writes as many rows as it takes, in the middle, and returns how many that was. */
  paragraph(text, row, color) {
    const lines = wrap(text, COLUMNS - 2);
    for (const [index, line] of lines.entries()) this.centered(line, row + index, color);
    return lines.length;
  }

  /** One of the drawings in content/figures.js. Its feet are at `y`. */
  figure(rows, x, y, size) {
    const top = y - rows.length * size;
    for (const [row, letters] of rows.entries()) {
      for (const [column, letter] of [...letters].entries()) {
        if (letter !== '.') this.box(x + column * size, top + row * size, size, size, letter);
      }
    }
  }
}

export function wrap(text, longest) {
  const lines = [''];
  for (const word of text.split(' ')) {
    const longer = `${lines.at(-1)} ${word}`.trim();
    if (longer.length > longest) lines.push(word);
    else lines[lines.length - 1] = longer;
  }
  return lines;
}
