// Copyright 2027 Sunday Protocol Games
// SPDX-License-Identifier: Apache-2.0

// Everything is heard through a telephone, which carries only the middle of a sound. That is why hold
// music sounds like hold music, whatever it was before.

const LOWEST = 300; // hertz
const HIGHEST = 3000;
const VOLUME = 0.5;

// Every key on a telephone is two notes at once: one for its row, and one for its column. These are the
// real ones (ITU-T Q.23), so a telephone held up to the speaker would dial what you press.
const ROW_TONES = [697, 770, 852, 941];
const COLUMN_TONES = [1209, 1336, 1477];
const PAD = ['123', '456', '789', '*0#'];

// The ring that a caller hears in the United States: two notes, for two seconds.
const RING_TONES = [440, 480];

export function tonesFor(key) {
  const row = PAD.findIndex((keys) => keys.includes(key));
  return [ROW_TONES[row], COLUMN_TONES[PAD[row].indexOf(key)]];
}

const frequencyOf = (note) => 440 * 2 ** ((note - 69) / 12);

export class Telephone {
  constructor(AudioContext) {
    this.audio = new AudioContext();
    this.input = this.audio.createGain();
    this.input.gain.value = VOLUME;

    const low = this.audio.createBiquadFilter();
    low.type = 'highpass';
    low.frequency.value = LOWEST;
    const high = this.audio.createBiquadFilter();
    high.type = 'lowpass';
    high.frequency.value = HIGHEST;
    this.input.connect(low).connect(high).connect(this.audio.destination);
    this.hiss = this.#makeHiss();
  }

  get now() {
    return this.audio.currentTime;
  }

  /** A soft note, as on an electric piano that belongs to a hotel. */
  note(note, start, length, loudness) {
    this.#tone('triangle', frequencyOf(note), start, length, loudness, true);
  }

  brush(start, loudness) {
    const source = this.audio.createBufferSource();
    source.buffer = this.hiss;
    const volume = this.audio.createGain();
    volume.gain.setValueAtTime(loudness, start);
    volume.gain.exponentialRampToValueAtTime(0.0001, start + 0.07);
    source.connect(volume).connect(this.input);
    source.start(start);
    source.stop(start + 0.08);
  }

  key(key) {
    for (const tone of tonesFor(key)) this.#tone('sine', tone, this.now, 0.14, 0.16);
  }

  /** Returns how many seconds the music should wait. */
  effect(name) {
    const { now } = this;
    if (name === 'ask') {
      this.#tone('sine', 880, now, 0.18, 0.3);
      this.#tone('sine', 1175, now + 0.2, 0.3, 0.3);
      return 0.8;
    }
    if (name === 'forward') {
      this.#tone('sine', 660, now, 0.1, 0.2);
      this.#tone('sine', 990, now + 0.11, 0.16, 0.2);
      return 0;
    }
    if (name === 'back') {
      this.#tone('sine', 520, now, 0.16, 0.25);
      this.#tone('sine', 390, now + 0.18, 0.34, 0.25);
      return 0.6;
    }
    if (name === 'ring') {
      for (const tone of RING_TONES) this.#tone('sine', tone, now + 0.4, 2, 0.16);
      return 3;
    }
    if (name === 'pickUp') {
      this.brush(now, 0.6);
      return 0.2;
    }
    if (name === 'honk') {
      this.#tone('sawtooth', 415, now, 0.14, 0.35);
      this.#tone('sawtooth', 370, now + 0.18, 0.26, 0.35);
      return 0.7;
    }
    if (name === 'done') {
      for (const [index, note] of [72, 76, 79, 84].entries()) {
        this.note(note, now + 0.1 + index * 0.14, 0.7, 0.3);
      }
    }
    return 0;
  }

  #tone(type, frequency, start, length, loudness, fades = false) {
    const oscillator = this.audio.createOscillator();
    oscillator.type = type;
    oscillator.frequency.value = frequency;
    const volume = this.audio.createGain();
    volume.gain.setValueAtTime(0, start);
    volume.gain.linearRampToValueAtTime(loudness, start + 0.008);
    if (fades) volume.gain.exponentialRampToValueAtTime(0.001, start + length);
    else volume.gain.setValueAtTime(loudness, start + length - 0.01);
    volume.gain.linearRampToValueAtTime(0, start + length + 0.01);
    oscillator.connect(volume).connect(this.input);
    oscillator.start(start);
    oscillator.stop(start + length + 0.02);
  }

  #makeHiss() {
    const { sampleRate } = this.audio;
    const buffer = this.audio.createBuffer(1, sampleRate / 10, sampleRate);
    const samples = buffer.getChannelData(0);
    for (let index = 0; index < samples.length; index++) samples[index] = Math.random() * 2 - 1;
    return buffer;
  }
}
