// Copyright 2027 Sunday Protocol Games
// SPDX-License-Identifier: Apache-2.0

// The number in the middle of the screen is made of blocks, five rows of three to a digit. Each row is
// written as one digit in binary: 5 is 101, which is a block, a gap and a block.
const DIGITS = [
  '75557',
  '26227',
  '71747',
  '71717',
  '55711',
  '74717',
  '74757',
  '71122',
  '75757',
  '75717',
];

const GAP = 1;

/** Draws a whole number with its middle at `center`, in blocks of `size`. */
export function drawNumber(pen, number, center, y, size, color) {
  const digits = String(number);
  const width = digits.length * (3 + GAP) - GAP;
  const left = center - (width * size) / 2;
  for (const [index, digit] of [...digits].entries()) {
    for (const [row, bits] of [...DIGITS[digit]].entries()) {
      for (let column = 0; column < 3; column++) {
        if (!(Number(bits) & (4 >> column))) continue;
        pen.box(left + (index * (3 + GAP) + column) * size, y + row * size, size, size, color);
      }
    }
  }
}
