// Copyright 2027 Sunday Protocol Games
// SPDX-License-Identifier: Apache-2.0

/** Returns a function that deals the items in a random order, and shuffles again when it runs out. */
export function shuffler(items, random) {
  let deck = [];
  return () => {
    if (deck.length === 0) {
      deck = [...items];
      for (let last = deck.length - 1; last > 0; last--) {
        const other = Math.floor(random() * (last + 1));
        [deck[last], deck[other]] = [deck[other], deck[last]];
      }
    }
    return deck.pop();
  };
}
