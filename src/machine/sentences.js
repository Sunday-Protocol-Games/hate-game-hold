// Copyright 2027 Sunday Protocol Games
// SPDX-License-Identifier: Apache-2.0

const NAMES = /\b(dale|abernathy|mr)\b/g;

/** "HELLO. I AM DALE." becomes "Hello. I am Dale." Some screen readers spell out capitals. */
export function toSentences(capitals) {
  const upper = (text) => text.toUpperCase();
  return capitals
    .toLowerCase()
    .replace(/(^|[.!?] +|\d {2})[a-z]/g, upper)
    .replace(/\bi\b/g, upper)
    .replace(NAMES, (name) => upper(name[0]) + name.slice(1));
}
