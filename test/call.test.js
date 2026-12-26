// Copyright 2027 Sunday Protocol Games
// SPDX-License-Identifier: Apache-2.0

import assert from 'node:assert/strict';
import test from 'node:test';
import * as words from '../content/words.js';
import { Call, LAST_PLACE } from '../src/call/call.js';

const TICK = 0.25;
const AN_HOUR = 3600;

/** The same numbers every time for the same seed, so that a test which fails, fails again. */
function randomFrom(seed) {
  let state = seed * 7919 + 1;
  return () => {
    state = (state * 1103515245 + 12345) & 0x7fffffff;
    return state / 0x7fffffff;
  };
}

function holdUntil(call, isDone, keyFor = () => null) {
  for (let held = 0; !isDone(call); held += TICK) {
    assert.ok(held < AN_HOUR, 'nobody ever answered');
    const key = keyFor(call);
    if (key !== null) call.press(key);
    call.step(TICK);
  }
}

/** Reads the question, and gives the answer that moves the line the furthest. */
function helpful({ accountNumber, question, stage }) {
  if (stage === 'dale') return '1';
  if (!question) return null;
  if (question.remember) return '7';
  if (question.recall) return accountNumber;
  const [key, best] = Object.entries(question.keys ?? {}).reduce(
    (one, other) => (other[1].move > one[1].move ? other : one),
    [null, question.silence],
  );
  return best === question.silence ? null : key;
}

const silent = ({ stage }) => (stage === 'dale' ? '3' : null);
const minutes = (calls) => calls.map(({ seconds }) => seconds / 60).sort((one, two) => one - two);

test('it is answered in the end, whoever holds, and takes as long as we say', (t) => {
  for (const [name, player, longest] of [
    ['helpful', helpful, 9],
    ['silent', silent, 15],
  ]) {
    const calls = Array.from({ length: 100 }, (_, seed) => {
      const call = new Call(randomFrom(seed + 1));
      holdUntil(call, () => call.isOver, player);
      return call;
    });
    const times = minutes(calls);
    t.diagnostic(`${name}: ${times[0].toFixed(1)} to ${times.at(-1).toFixed(1)} minutes`);
    assert.ok(times[0] > 3 && times.at(-1) < longest);
  }
});

test('the snail is always served first', () => {
  const call = new Call(randomFrom(5));
  holdUntil(call, () => call.stage !== 'line', helpful);
  assert.equal(call.stage, 'snail');
  assert.equal(call.place, 2);
});

test('looking at another tab puts you at the back, and it gets longer each time', () => {
  const call = new Call(randomFrom(2));
  holdUntil(call, () => call.place < 40);
  call.leave();
  assert.equal(call.place, LAST_PLACE + 1);
  call.leave();
  assert.equal(call.place, LAST_PLACE + 2);
  assert.equal(call.question, null);
});

test('once Dale has answered, you can look away, and he waits', () => {
  const call = new Call(randomFrom(3));
  holdUntil(
    call,
    () => call.stage === 'dale',
    (now) => (now.stage === 'dale' ? null : helpful(now)),
  );
  call.leave();
  for (let second = 0; second < 600; second++) call.step(1);
  assert.equal(call.stage, 'dale');
  assert.equal(call.timesLeft, 0);
  call.press('2');
  assert.equal(call.said, words.front.answers[2][0]);
});

test('a question is asked three times, and not answering is an answer', () => {
  const call = new Call(randomFrom(4));
  holdUntil(call, () => call.question);
  const { silence, text } = call.question;
  for (let second = 0; second < 25; second++) call.step(1);
  assert.equal(call.said, text);
  for (let second = 0; second < 3; second++) call.step(1);
  assert.equal(call.said, silence.text);
});

test('it remembers your account number, and so should you', () => {
  const [first, second] = ['remember', 'recall'].map((name) =>
    words.questions.find((question) => question[name]),
  );
  for (const [key, move] of [
    ['7', second.right.move],
    ['8', second.others.move],
  ]) {
    const call = new Call(randomFrom(1));
    call.questionsLeft = [first, second];
    holdUntil(call, () => call.question?.remember);
    call.press('7');
    assert.equal(call.said, words.remembered('7'));
    holdUntil(call, () => call.question?.recall);
    const { place } = call;
    call.press(key);
    assert.equal(call.place, place - move);
  }
});

test('extensions work, and the certificate says that you had help', () => {
  for (const extension of Object.keys(words.extensions)) {
    const call = new Call(randomFrom(6));
    for (const key of [...extension, '#']) call.press(key);
    assert.equal(call.said, words.extensions[extension]);
    assert.ok(call.helped);
  }
  const wrong = new Call(randomFrom(6));
  for (const key of '1234#') wrong.press(key);
  assert.equal(wrong.said, words.noSuchExtension);
  assert.ok(!wrong.helped);
});

test('any key, at any time, does no harm', () => {
  const random = randomFrom(9);
  for (let game = 0; game < 100; game++) {
    const call = new Call(random);
    holdUntil(
      call,
      () => call.isOver,
      () => {
        if (random() < 0.0002) call.leave();
        assert.ok(call.place >= 1 && call.said !== undefined);
        return random() < 0.3 ? '1234567890*#'[Math.floor(random() * 12)] : null;
      },
    );
  }
});
