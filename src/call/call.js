// Copyright 2026 Sunday Protocol Games
// SPDX-License-Identifier: Apache-2.0

import {
  announcements,
  backward,
  extensions,
  forward,
  front,
  left as leftWords,
  noSuchExtension,
  questions,
  remembered,
} from '../../content/words.js';
import { shuffler } from './shuffle.js';

export const LAST_PLACE = 47;
const SHORTEST_GAP = 7; // seconds between one thing and the next
const LONGEST_GAP = 11;
const QUESTION_EVERY = 4; // things that happen
const ASK_SECONDS = 9;
const TIMES_ASKED = 3;
const LINE_SECONDS = 4.5; // to read one line of what Dale says
const SNAIL_SECONDS = 6;
const RINGING_SECONDS = 5;

/**
 * One telephone call. Give `step` the seconds that have gone by, and `press` a key. Nothing in here
 * knows about a screen or a speaker, so a test can hold for ten minutes in no time at all.
 *
 * `stage` is 'line', then 'snail', 'ringing', 'dale', 'answer' and 'done'.
 */
export class Call {
  constructor(random = Math.random) {
    this.random = random;
    this.stage = 'line';
    this.place = LAST_PLACE;
    this.seconds = 0;
    this.timesLeft = 0;
    this.helped = false;

    this.said = '';
    this.question = null;
    this.accountNumber = null;
    this.dialed = '';
    this.music = { speed: 1, shift: 0 };
    this.events = []; // for the sound: whoever plays them empties this

    this.nextAnnouncement = shuffler(announcements, random);
    this.nextForward = shuffler(forward, random);
    this.nextBackward = shuffler(backward, random);
    this.questionsLeft = [...questions];
    this.happened = 0;
    this.wait = 3;
  }

  get isOver() {
    return this.stage === 'done';
  }

  step(seconds) {
    if (this.isOver) return;
    this.seconds += seconds;
    this.wait -= seconds;
    if (this.wait > 0) return;
    if (this.stage === 'line') this.#nextInLine();
    else this.#nextAtFront();
  }

  // ---------- In line

  #nextInLine() {
    if (this.question) return this.#askAgain();
    if (this.place <= 2) return this.#reachFront();

    this.happened++;
    if (this.happened % QUESTION_EVERY === 0 && this.questionsLeft.length > 0) {
      this.#ask(this.questionsLeft.shift());
    } else if (this.happened % 11 === 0) {
      this.#move(-1 - Math.floor(this.random() * 2), this.nextBackward());
    } else if (this.happened % 5 === 0) {
      this.#say(this.nextAnnouncement());
    } else {
      this.#move(1 + Math.floor(this.random() * 2), this.nextForward());
    }
  }

  #say(text) {
    this.said = text;
    this.wait = SHORTEST_GAP + this.random() * (LONGEST_GAP - SHORTEST_GAP);
    this.events.push('say');
  }

  /** The snail is number 1, so this never goes past number 2. */
  #move(places, text) {
    const before = this.place;
    this.place = Math.max(2, this.place - places);
    this.#say(text);
    if (this.place < before) this.events.push('forward');
    if (this.place > before) this.events.push('back');
  }

  #ask(question) {
    this.question = question;
    this.timesAsked = 1;
    this.dialed = '';
    this.said = question.text;
    this.wait = ASK_SECONDS;
    this.events.push('ask');
  }

  /** Nobody is rushed: it's asked three times before it counts as no answer. */
  #askAgain() {
    if (this.timesAsked < TIMES_ASKED) {
      this.timesAsked++;
      this.wait = ASK_SECONDS;
      this.events.push('ask');
    } else {
      this.#answer(this.question.silence);
    }
  }

  #answer({ text, move, music, ring }) {
    this.question = null;
    if (music === 'faster') this.music.speed *= 1.3;
    if (music === 'lower') this.music.shift -= 3;
    this.#move(move, text);
    if (ring) this.events.push('ring');
  }

  // ---------- Keys

  press(key) {
    if (this.isOver) return;
    if (this.stage === 'dale') return this.#tellDale(key);
    if (this.stage !== 'line' || key === '*') return;
    if (this.question) this.#answerWith(key);
    else this.#dial(key);
  }

  #answerWith(key) {
    const { keys = {}, others, recall, remember, right } = this.question;
    if (key === '#') return;
    if (remember) {
      this.accountNumber = key;
      this.#answer({ ...others, text: remembered(key) });
    } else if (recall && key === this.accountNumber) {
      this.#answer(right);
    } else {
      this.#answer(keys[key] ?? others);
    }
  }

  /** Four digits and the pound key: the cheat codes. docs/extensions.md is the directory. */
  #dial(key) {
    if (key !== '#') {
      this.dialed = (this.dialed + key).slice(-4);
      return;
    }
    if (!this.dialed) return;
    const text = extensions[this.dialed];
    if (text) {
      this.helped = true;
      this.#useExtension(this.dialed);
    }
    this.dialed = '';
    // The line doesn't wait for anybody to finish dialing, or somebody who never stops would never arrive.
    this.said = text ?? noSuchExtension;
    this.events.push('dialed');
  }

  #useExtension(extension) {
    if (extension === '1040') this.place = Math.min(this.place, 3);
    if (extension === '1994') this.music.speed *= 1.6;
    if (extension === '4663') this.events.push('honk');
    if (extension === '7625') this.place = Math.max(2, this.place - 5);
    if (extension === '9999') this.seconds += 99 * 60;
  }

  // ---------- Going away

  /** Somebody looked at something else. They go to the end of the line, unless they're being helped. */
  leave() {
    if (this.stage !== 'line') return;
    this.timesLeft++;
    this.place = LAST_PLACE + this.timesLeft;
    this.question = null;
    this.dialed = '';
    this.#say(leftWords(this.timesLeft));
    this.events.push('back');
  }

  // ---------- The front of the line

  #reachFront() {
    this.stage = 'snail';
    this.#read(front.snail, SNAIL_SECONDS);
  }

  #read(lines, seconds) {
    this.lines = [...lines];
    this.lineSeconds = seconds;
    this.#nextLine();
  }

  #nextLine() {
    this.said = this.lines.shift();
    this.wait = this.lineSeconds;
    this.events.push('say');
  }

  #nextAtFront() {
    if (this.stage === 'dale') {
      this.wait = Infinity; // he'll wait as long as you like
    } else if (this.lines.length > 0) {
      this.#nextLine();
    } else if (this.stage === 'snail') {
      this.stage = 'ringing';
      this.place = 1;
      this.#read([front.snailLeaves, front.ringing], RINGING_SECONDS);
      this.events.push('forward', 'ring');
    } else if (this.stage === 'ringing') {
      this.stage = 'dale';
      this.said = front.hello;
      this.wait = Infinity;
      this.events.push('pickUp');
    } else {
      this.stage = 'done';
      this.said = '';
      this.events.push('done');
    }
  }

  #tellDale(key) {
    const answer = front.answers[key];
    if (!answer) return;
    this.stage = 'answer';
    this.#read([...answer, front.goodbye], LINE_SECONDS);
  }
}
