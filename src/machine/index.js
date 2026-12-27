// Copyright 2027 Sunday Protocol Games
// SPDX-License-Identifier: Apache-2.0

import { front, minutesAndSeconds, screen as words, spoken } from '../../content/words.js';
import { Call } from '../call/call.js';
import { createPicture } from '../picture/index.js';
import { Sound } from '../sound/index.js';
import { toSentences } from './sentences.js';

const FRAME = 1000 / 30; // milliseconds: nothing in here is in a hurry
const LONGEST_STEP = 0.25; // seconds
const REST_AFTER = 900; // milliseconds, so that the last key doesn't start another call

/**
 * Runs the call in any cabinet that has the parts for it: a canvas, a `pad` with a button for each
 * key, and `status`, which a screen reader reads out. `createGlass` puts the picture on the canvas.
 * `awake` is for a page where somebody has already pressed something to get here, so that the sound
 * needn't wait for another press.
 */
export class Machine {
  #parts;
  #call = new Call();
  #started = false;
  #held = false; // by whoever has opened a menu over it
  #endedAt = 0;
  #lastFrameAt = 0;
  #frame = 0;
  #sound = new Sound();
  #soundWanted;
  #listeners = new AbortController();
  #wasAsking = false;

  constructor({ screen, createGlass, pad, status, onEnd = () => {}, sound = true, awake = false }) {
    this.#parts = { pad, status, onEnd };
    this.#soundWanted = sound;
    const picture = document.createElement('canvas');
    const calm = matchMedia('(prefers-reduced-motion: reduce)');
    this.draw = createPicture(picture, () => calm.matches);
    this.glass = createGlass(screen, picture);
    this.#listen();
    if (awake && sound) this.#sound.start();
    this.#say(spoken.opening);
    this.#frame = requestAnimationFrame((now) => this.#runFrame(now));
  }

  /** Resolves when the tube has warmed up, or gone dark. */
  power(on) {
    return this.glass.power(on);
  }

  setGlass(on) {
    this.glass.setEffects(on);
  }

  setSound(on) {
    this.#soundWanted = on;
    if (!on) this.#sound.stop();
    else this.#sound.start();
    if (this.#paused) this.#sound.pause();
  }

  /**
   * For a menu that opens over the call. Time stops, and the sound, and nothing that's pressed is the
   * call's, until `pause(false)`. It isn't looking away, so nobody loses a place in line for it.
   */
  pause(on) {
    if (this.#held === on) return;
    this.#held = on;
    this.#settle();
  }

  get #paused() {
    return this.#held || document.hidden;
  }

  #settle() {
    if (this.#paused) this.#sound.pause();
    else this.#sound.resume();
    this.#lastFrameAt = performance.now();
  }

  stop() {
    cancelAnimationFrame(this.#frame);
    this.#listeners.abort();
    this.#sound.close();
    this.glass.stop();
  }

  #listen() {
    const { signal } = this.#listeners;
    const { pad } = this.#parts;
    pad.addEventListener(
      'click',
      (event) => {
        const button = event.target.closest('[data-key]');
        if (button) this.#press(button.dataset.key);
      },
      { signal },
    );
    window.addEventListener(
      'keydown',
      (event) => {
        if (event.repeat || event.ctrlKey || event.metaKey || event.altKey) return;
        if (/^[0-9*#]$/.test(event.key)) this.#press(event.key);
      },
      { signal },
    );
    document.addEventListener('visibilitychange', () => this.#lookAway(), { signal });
  }

  /** The clock stops while nobody is looking, and the line does not forgive it. */
  #lookAway() {
    if (document.hidden && this.#started && !this.#held) this.#call.leave();
    this.#settle();
  }

  #press(key) {
    if (this.#held) return;
    if (!this.#started || this.#call.isOver) {
      this.#begin();
      this.#sound.key(key);
      return;
    }
    this.#sound.key(key);
    if (key === '*') this.#say(spoken.place(this.#call.place));
    this.#call.press(key);
  }

  #begin() {
    if (this.#call.isOver) {
      if (performance.now() - this.#endedAt < REST_AFTER) return;
      this.#call = new Call();
    }
    this.#started = true;
    if (this.#soundWanted) this.#sound.start();
  }

  #runFrame(now) {
    this.#frame = requestAnimationFrame((next) => this.#runFrame(next));
    const elapsed = now - this.#lastFrameAt;
    if (this.#paused || elapsed < FRAME - 2) return;
    this.#lastFrameAt = now;

    const call = this.#call;
    if (this.#started) call.step(Math.min(LONGEST_STEP, elapsed / 1000));
    this.#tellSound();
    this.draw(call, { started: this.#started, now });
    this.glass.refresh();
  }

  #tellSound() {
    const call = this.#call;
    this.#sound.music = call.music;
    this.#sound.isHolding = ['line', 'snail'].includes(call.stage) && this.#started;
    for (const event of call.events.splice(0)) {
      this.#sound.effect(event);
      this.#speak(event);
    }
  }

  /**
   * A screen reader is told what a person would hear: the questions, the answers to them, and Dale.
   * It isn't told each time that the line moves, because nobody could bear that.
   */
  #speak(event) {
    const call = this.#call;
    const said = toSentences(call.said);
    if (event === 'done') {
      this.#endedAt = performance.now();
      const time = minutesAndSeconds(call.seconds).toLowerCase();
      const note = toSentences(words.leftTimes(call.timesLeft));
      this.#say(spoken.certificate(time, note));
      this.#parts.onEnd({ time, note });
    } else if (event === 'pickUp') {
      this.#say(`${said} ${front.choices.map(toSentences).join('. ')}.`);
    } else if (
      event === 'ask' ||
      event === 'dialed' ||
      (event === 'say' && call.stage !== 'line')
    ) {
      this.#say(said);
    } else if (event === 'back' || (event === 'say' && this.#wasAsking)) {
      this.#say(`${said} ${spoken.place(call.place)}`);
    }
    if (event === 'ask') this.#wasAsking = true;
    else if (event === 'say') this.#wasAsking = false;
  }

  /** The same text again would make some screen readers say it again. */
  #say(text) {
    const { status } = this.#parts;
    if (status.textContent !== text) status.textContent = text;
  }
}
