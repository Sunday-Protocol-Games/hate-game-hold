# How it works

Almost nothing happens in this game, on purpose, and so it's a good first one to read.

## 1. The call

[`src/call/call.js`](../src/call/call.js) is the whole game. It has two ways in. `step(seconds)` lets time go by, and
`press(key)` is a key on the telephone. It keeps one number, `wait`: how long until the next thing. When that runs out,
the next thing happens, and sets `wait` again.

It never asks what time it is. It's told how much has gone by, and so a test can hold for ten minutes in no time.

## 2. The questions are data

There is no code for any one question. Each is an entry in [`content/words.js`](../content/words.js), which says what
every key does, what any other key does, and what silence does:

```js
{
  text: 'TO STAY ON THE LINE, PRESS 4.',
  keys: { 4: { text: 'GOOD. SO FEW PEOPLE DO.', move: 2 } },
  others: { text: 'THAT WASN’T 4, BUT WE LIKED YOUR ENERGY.', move: 0 },
  silence: { text: 'WE THOUGHT THAT YOU HAD GONE. ...', move: -3 },
}
```

To add a question, write one.

## 3. Going away

A browser tells a page when it's hidden, and that is all that it says. The game stops its clock, stops the music, and
puts you at the back. Once somebody has answered, you can look at anything you like. He'll wait.

## 4. The sound of being on hold

A telephone carries only the middle of a sound, from about 300 to 3,000 hertz.
[`telephone.js`](../src/sound/telephone.js) puts everything through two filters that do the same, and the tune
becomes hold music. The keys are real ones: each is two notes at once, one for its row and one for its column.

## 5. The line is bored

The people in line fidget: they yawn, tap a foot, change ears or sit down. [`bored.js`](../src/picture/bored.js) has one
small function for each, which redraws a few squares. What everybody does is worked out from the clock, so nothing has
to be remembered from one picture to the next. If your computer asks for less motion, they stand still.

## 6. For somebody who can't see it

Everything on the screen is a picture, and a screen reader can't read a picture. So
[`machine/index.js`](../src/machine/index.js) also writes the questions and answers into a part of the page that is
read out. It leaves out each step that the line takes, because nobody could bear that. The star key asks for your place.

## Things to try

1. Write a question of your own.
2. Give the line another thing to do in `bored.js`.
3. Change `LAST_PLACE`, run `npm test`, and see how long people would hold.
4. Take out the two filters, and hear what the music was.
