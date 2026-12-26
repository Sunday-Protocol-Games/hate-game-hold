// Copyright 2027 Sunday Protocol Games
// SPDX-License-Identifier: Apache-2.0

import { createGlass } from './glass/index.js';
import { Machine } from './machine/index.js';

const find = (selector) => document.querySelector(selector);
const certificate = find('#certificate');

await document.fonts.load('40px VT323');
const machine = new Machine({
  createGlass,
  screen: find('#screen'),
  pad: find('#pad'),
  status: find('#status'),
  onEnd({ time, note }) {
    find('#time').textContent = time;
    find('#note').textContent = note;
    find('#print').hidden = false;
  },
});
void machine.power(true);

function connectSwitch(button, change) {
  button.addEventListener('click', () => {
    const on = button.getAttribute('aria-pressed') !== 'true';
    button.setAttribute('aria-pressed', String(on));
    change(on);
  });
}

connectSwitch(find('#sound'), (on) => machine.setSound(on));
connectSwitch(find('#glass'), (on) => machine.setGlass(on));
find('#print').addEventListener('click', () => {
  certificate.hidden = false;
  window.print();
  certificate.hidden = true;
});
