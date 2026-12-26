// Copyright 2027 Sunday Protocol Games
// SPDX-License-Identifier: Apache-2.0

// What people do while they wait. Each of these takes a figure from content/figures.js, and returns the
// same figure doing something. None of them knows whose figure it is: a face is found by its eyes.

const EYE = 'K';
const TAP = 260; // milliseconds that a foot is up, or down

const put = (row, column, letter) => row.slice(0, column) + letter + row.slice(column + 1);
const eyesOf = (rows) => rows.findIndex((row) => row.includes(EYE));
const skinOf = (rows) => {
  const row = rows[eyesOf(rows)];
  return row[row.indexOf(EYE) + 1];
};
const change = (rows, index, edit) => rows.map((row, at) => (at === index ? edit(row) : row));
const empty = (rows) => '.'.repeat(rows[0].length);

const shutEyes = (rows) => change(rows, eyesOf(rows), (row) => row.replaceAll(EYE, skinOf(rows)));

const lookBack = (rows) =>
  change(rows, eyesOf(rows), (row) =>
    [...row]
      .map((letter, at) => (row[at + 1] === EYE ? EYE : letter === EYE ? skinOf(rows) : letter))
      .join(''),
  );

const yawn = (rows) => {
  const mouth = rows[eyesOf(rows)].indexOf(EYE) + 1;
  return change(shutEyes(rows), eyesOf(rows) + 1, (row) => put(row, mouth, EYE));
};

/** The head sinks, and the eyes sink further. The rest of the figure stays where it was. */
const nodOff = (rows) => {
  const eyes = eyesOf(rows);
  const neck = eyes + 2;
  const face = shutEyes(rows).slice(0, neck);
  const cheeks = [...face[eyes + 1]].map((letter, at) => (rows[eyes][at] === EYE ? EYE : letter));
  return [empty(rows), ...face.slice(0, -1), cheeks.join(''), ...rows.slice(neck + 1)];
};

const checkWatch = (rows) => {
  const shoulder = eyesOf(rows) + 3;
  const raised = change(lookBack(rows), shoulder, (row) => put(row, 0, row[1]));
  return change(raised, shoulder - 1, (row) => put(row, 0, skinOf(rows)));
};

const tapFoot = (rows, time) => {
  if (Math.floor(time / TAP) % 2) return rows;
  return change(rows, rows.length - 1, (row) =>
    put(put(row, row.lastIndexOf(row[1]), '.'), 4, row[1]),
  );
};

/** On the floor, with both legs out in front. */
const sitDown = (rows) => {
  const clothes = rows.at(-1)[1];
  const legs = put(empty(rows), 1, clothes.repeat(5)).slice(0, empty(rows).length);
  return [empty(rows), empty(rows), ...rows.slice(0, -3), legs];
};

const changeEars = (rows) => rows.map((row) => [...row].reverse().join(''));

/** Only a snail can do this. */
export const pullInEyes = (rows) =>
  rows.map((row, at) => (at < 2 ? row.replaceAll('G', '.') : row));

export const fidgets = [
  { act: shutEyes, lasts: 180 },
  { act: lookBack, lasts: 1400 },
  { act: tapFoot, lasts: 2900 },
  { act: yawn, lasts: 1300 },
  { act: checkWatch, lasts: 1700 },
  { act: changeEars, lasts: 5000 },
  { act: nodOff, lasts: 3200 },
  { act: sitDown, lasts: 6500 },
];
const snailFidgets = [
  { act: shutEyes, lasts: 400 },
  { act: pullInEyes, lasts: 2200 },
];

const EVERY = 13000; // milliseconds: each person does one thing in this long, and otherwise stands there

/** A number from 0 to 1 that is always the same for the same two numbers. */
function chance(a, b) {
  const mixed = Math.sin(a * 127.1 + b * 311.7) * 43758.5453;
  return mixed - Math.floor(mixed);
}

/**
 * The figure as it is at this moment. `who` is any number that stays with the person as the line moves,
 * and it keeps two people from yawning together.
 */
export function bored(rows, who, now, choices = fidgets) {
  const time = now + chance(who, 0) * EVERY;
  const turn = Math.floor(time / EVERY);
  const { act, lasts } = choices[Math.floor(chance(who, turn + 1) * choices.length)];
  const since = (time % EVERY) - chance(turn, who + 7) * (EVERY - lasts);
  return since >= 0 && since < lasts ? act(rows, since) : rows;
}

export const boredSnail = (rows, now) => bored(rows, -1, now, snailFidgets);
