// Copyright 2026 Sunday Protocol Games
// SPDX-License-Identifier: Apache-2.0

import { front, minutesAndSeconds, screen as words } from '../../content/words.js';
import { dale } from '../../content/figures.js';
import { drawNumber } from './digits.js';
import { Line } from './line.js';
import { COLUMNS, Pen, WIDTH, wrap } from './pen.js';

const HEADER_ROW = -0.05; // the middle of its bar, which is taller than a row
const ESTIMATE_SECONDS = 19;
const DALE_SIZE = 13;

/** Returns a function that draws a call on `canvas`. It draws the whole page every time. */
export function createPicture(canvas, isStill = () => false) {
  const pen = new Pen(canvas);
  const line = new Line(isStill);

  return function draw(call, { started, now }) {
    pen.clear();
    drawHeader(pen, call, started);
    if (!started) drawOpening(pen);
    else if (call.isOver) drawCertificate(pen, call);
    else if (call.stage === 'dale' || call.stage === 'answer') drawDale(pen, call);
    else drawWaiting(pen, call);
    if (!started || ['line', 'snail', 'ringing'].includes(call.stage)) line.draw(pen, call, now);
  };
}

function drawHeader(pen, { seconds }, started) {
  pen.bar(-0.35, 'B', 1.6);
  pen.text(words.page, 1, HEADER_ROW, 'Y');
  if (started) pen.right(clock(seconds), HEADER_ROW, 'W');
}

function clock(seconds) {
  const minutes = Math.floor(seconds / 60);
  return `${words.held} ${minutes}:${String(Math.floor(seconds % 60)).padStart(2, '0')}`;
}

function drawOpening(pen) {
  pen.bar(2, 'R', 2);
  pen.centered(words.name, 2.5, 'W');
  for (const [index, text] of words.opening.entries()) {
    pen.centered(text, 5 + index, index === 0 ? 'Y' : 'W');
  }
  pen.centered(words.start, 10, 'G');
}

function drawWaiting(pen, call) {
  const isAsking = Boolean(call.question);
  pen.centered(words.youAre, 1.4, 'C');
  drawNumber(pen, call.place, WIDTH / 2, 73, 20, isAsking ? 'C' : 'Y');
  pen.centered(words.inLine, 6.4, 'C');

  if (isAsking) {
    pen.bar(7.7, 'R', 2.8);
    pen.paragraph(call.said, 9.1 - wrap(call.said, COLUMNS - 2).length / 2, 'W');
  } else {
    pen.paragraph(call.said, 8.1, 'G');
  }

  const estimate = Math.floor(call.seconds / ESTIMATE_SECONDS) % words.estimates.length;
  if (call.dialed) pen.centered(`${words.dialed} ${call.dialed}`, 11, 'M');
  else pen.centered(`${words.estimate}: ${words.estimates[estimate]}`, 11, 'M');
}

function drawDale(pen, call) {
  const isTalking = call.stage === 'answer';
  pen.figure(dale, WIDTH / 2 - (dale[0].length * DALE_SIZE) / 2, 262, DALE_SIZE);
  pen.bar(9.6, 'B', 1.4);
  pen.centered(words.dale, 9.8, 'W');
  pen.paragraph(call.said, 11.2, isTalking ? 'G' : 'Y');
  if (isTalking) return;
  for (const [index, choice] of front.choices.entries()) pen.text(choice, 2, 14 + index, 'W');
}

function drawCertificate(pen, call) {
  pen.bar(2, 'Y', 2);
  pen.centered(words.certificate, 2.5, 'K');
  const [before, after] = words.certifies;
  pen.centered(before, 5.5, 'W');
  pen.centered(minutesAndSeconds(call.seconds), 7, 'G');
  pen.centered(after, 8.5, 'W');
  pen.centered(words.leftTimes(call.timesLeft), 10.5, 'C');
  if (call.helped) pen.centered(words.helped, 12, 'M');
  pen.centered(words.again, 15.5, 'Y');
}
