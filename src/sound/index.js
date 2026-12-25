// Copyright 2026 Sunday Protocol Games
// SPDX-License-Identifier: Apache-2.0

import { chords, melody } from '../../content/tune.js';
import { Telephone } from './telephone.js';

const STEP_SECONDS = 0.21;
const STEPS_PER_BAR = 8;
const BASS_STEPS = [0, 3, 4];
const CHORD_STEPS = [2, 5];

// Timers in a browser are often late, and an ear notices. So this wakes up more often than it has to,
// and hands the notes of the next moment to the audio clock, which is never late.
const CHECK_EVERY = 40; // milliseconds
const LOOK_AHEAD = 0.16; // seconds

/** The hold music, and what is heard over it. */
export class Sound {
  #telephone = null;
  #timer = 0;
  #step = 0;
  #nextStepAt = 0;
  #playing = false;
  #hushedUntil = 0;
  music = { speed: 1, shift: 0 };
  isHolding = false;

  /** Browsers allow sound only after a press, so this waits for one. */
  start() {
    if (!this.#telephone) {
      const AudioContext = window.AudioContext ?? window.webkitAudioContext;
      if (!AudioContext) return;
      this.#telephone = new Telephone(AudioContext);
    }
    this.#playing = true;
    this.resume();
    this.#nextStepAt = this.#telephone.now + 0.05;
    clearInterval(this.#timer);
    this.#timer = setInterval(() => this.#playAhead(), CHECK_EVERY);
  }

  stop() {
    this.#playing = false;
    clearInterval(this.#timer);
    this.pause();
  }

  pause() {
    void this.#telephone?.audio.suspend();
  }

  resume() {
    if (this.#playing) void this.#telephone.audio.resume();
  }

  close() {
    this.stop();
    void this.#telephone?.audio.close();
  }

  key(key) {
    if (this.#playing) this.#telephone.key(key);
  }

  effect(name) {
    if (!this.#playing) return;
    const seconds = this.#telephone.effect(name);
    // The music stops for whatever interrupts it, and starts where it was, as it does.
    this.#hushedUntil = Math.max(this.#hushedUntil, this.#telephone.now + seconds);
  }

  #playAhead() {
    const { now } = this.#telephone;
    if (this.#nextStepAt < now) this.#nextStepAt = now + 0.02;
    while (this.#nextStepAt < now + LOOK_AHEAD) {
      if (this.isHolding && this.#nextStepAt > this.#hushedUntil) {
        this.#playStep(this.#nextStepAt);
        this.#step = (this.#step + 1) % melody.length;
      }
      this.#nextStepAt += STEP_SECONDS / this.music.speed;
    }
  }

  #playStep(time) {
    const { shift } = this.music;
    const inBar = this.#step % STEPS_PER_BAR;
    const [bass, ...chord] = chords[Math.floor(this.#step / STEPS_PER_BAR)];
    const note = melody[this.#step];
    if (note) this.#telephone.note(note + shift, time, 0.42, 0.3);
    if (BASS_STEPS.includes(inBar)) this.#telephone.note(bass + shift, time, 0.3, 0.28);
    if (CHORD_STEPS.includes(inBar)) {
      for (const one of chord) this.#telephone.note(one + shift, time, 0.16, 0.09);
    }
    this.#telephone.brush(time, inBar % 4 === 2 ? 0.07 : 0.03);
  }
}
