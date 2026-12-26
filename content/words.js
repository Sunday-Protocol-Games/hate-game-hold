// Copyright 2027 Sunday Protocol Games. All rights reserved: see LICENSE.md.

/** Said while nothing is happening, which is most of the time. */
export const announcements = [
  'YOUR CALL IS IMPORTANT TO US. SO ARE THE OTHER ONES.',
  'DID YOU KNOW THAT MOST QUESTIONS CAN BE ANSWERED ONLINE? YOURS CAN’T. WE LOOKED.',
  'THIS CALL MAY BE RECORDED FOR TRAINING. NOBODY HAS BEEN TRAINED YET.',
  'PLEASE LISTEN CAREFULLY, AS OUR MENU HAS NOT CHANGED SINCE 1994.',
  'ALL OF OUR AGENTS ARE BUSY. HE SAYS THAT HE’S SORRY.',
  'WE ARE EXPERIENCING HIGHER CALL VOLUME THAN WE HAD HOPED.',
  'YOU MAY WANT TO HAVE YOUR LETTER READY. IT’S IN THE OTHER ROOM.',
  'PLEASE DON’T HANG UP. WE WOULD ONLY WORRY.',
  'IF THIS IS AN EMERGENCY, IT WILL BE OVER BY THE TIME WE ANSWER.',
  'WE APPRECIATE YOUR PATIENCE, AND WOULD LIKE TO KNOW WHERE YOU GOT IT.',
  'OUR OFFICE HOURS ARE DURING THIS CALL.',
  'STILL THERE? SO ARE WE. IT’S NICE, IN A WAY.',
];

/** The line gets shorter. Each is followed by a number. */
export const forward = [
  'THANK YOU FOR HOLDING.',
  'SOMEBODY GAVE UP. WE’RE SORRY FOR THEIR LOSS.',
  'A MAN’S LUNCH IS READY, AND HE HAS HUNG UP.',
  'SOMEBODY DROPPED THEIR PHONE IN A SINK.',
  'TWO CALLERS FOUND OUT THAT THEY ARE MARRIED TO EACH OTHER.',
  'SOMEBODY PRESSED MUTE, AND THINKS THAT WE CAN’T HEAR THEM CRY.',
  'WE HAVE HELPED SOMEBODY! WE’RE AS SURPRISED AS THEY ARE.',
];

/** The line gets longer. */
export const backward = [
  'SOMEBODY’S MOTHER HAS CALLED. SHE GOES IN FRONT.',
  'A CALLER SAYS THAT HE WAS HERE BEFORE, AND HE SEEMED VERY SURE.',
  'YOU WERE COUNTED WRONG. IT WAS IN YOUR FAVOR, UNTIL NOW.',
];

/**
 * A question names what each key does. `others` is any other key, and `silence` is no key at all.
 * `move` is how many places you go forward, or back if it's less than nothing.
 */
export const questions = [
  {
    text: 'TO STAY ON THE LINE, PRESS 4.',
    keys: { 4: { text: 'GOOD. SO FEW PEOPLE DO.', move: 2 } },
    others: { text: 'THAT WASN’T 4, BUT WE LIKED YOUR ENERGY.', move: 0 },
    silence: { text: 'WE THOUGHT THAT YOU HAD GONE. SOMEBODY HAS SAT IN YOUR PLACE.', move: -3 },
  },
  {
    text: 'ARE YOU ENJOYING THE MUSIC? FOR YES, PRESS 1. FOR NO, PRESS 2.',
    keys: {
      1: { text: 'WE’LL TELL HIM! HE’LL PLAY IT FASTER.', move: 2, music: 'faster' },
      2: { text: 'HERE’S SOMETHING ELSE. IT’S THE SAME ONE, LOWER.', move: 1, music: 'lower' },
    },
    others: { text: 'THAT’S WHAT THE COMPOSER SAID.', move: 0 },
    silence: { text: 'YOU WERE LISTENING TO IT. WE UNDERSTAND.', move: 1 },
  },
  {
    text: 'PLEASE ENTER YOUR ONE-DIGIT ACCOUNT NUMBER. IT’S ON YOUR LAST LETTER.',
    remember: true,
    others: { text: 'THANK YOU, MR. ABERNATHY.', move: 1 },
    silence: { text: 'YOU DIDN’T KEEP THE LETTER. NOBODY DOES.', move: 0 },
  },
  {
    text: 'FOR TAXES, PRESS 1. FOR DEATH, PRESS 2.',
    keys: {
      1: { text: 'THAT’S US.', move: 1 },
      2: { text: 'THAT’S ALSO US. IT’S THE SAME DESK.', move: 2 },
    },
    others: { text: 'THERE ARE ONLY THE TWO.', move: 0 },
    silence: { text: 'YES, WE’D PUT OFF BOTH OF THEM TOO.', move: 1 },
  },
  {
    text: 'WE SENT A SNAIL TO HOLD A PLACE. HOW MANY SNAILS ARE IN THE LINE?',
    keys: { 1: { text: 'ONE! IT’S JUST AHEAD OF YOU.', move: 3 } },
    others: { text: 'WE COUNTED AGAIN. WE HOPE THAT YOU’RE WRONG.', move: -1 },
    silence: { text: 'IT SAW YOU LOOKING.', move: 0 },
  },
  {
    text: 'TO PROVE THAT YOU ARE A PATIENT PERSON, DON’T PRESS ANYTHING.',
    others: { text: 'OH.', move: -2 },
    silence: { text: 'THAT WAS BEAUTIFUL.', move: 4 },
  },
  {
    text: 'WOULD YOU LIKE US TO CALL YOU BACK? FOR YES, PRESS 1. FOR NO, PRESS 2.',
    keys: {
      1: { text: 'HELLO! THIS IS US, CALLING YOU BACK. PLEASE HOLD.', move: 1, ring: true },
      2: { text: 'THAT’S WHAT EVERYBODY SAYS, IN THE END.', move: 2 },
    },
    others: { text: 'WE’LL PUT YOU DOWN AS A MAYBE.', move: 0 },
    silence: { text: 'WE’LL PUT YOU DOWN AS SHY.', move: 0 },
  },
  {
    text: 'PLEASE CONFIRM YOUR ONE-DIGIT ACCOUNT NUMBER.',
    recall: true,
    right: { text: 'YOU REMEMBERED! WELCOME BACK, MR. ABERNATHY.', move: 5 },
    others: { text: 'THAT’S SOMEBODY ELSE’S. SHE’S DOING VERY WELL.', move: -1 },
    silence: { text: 'IT WAS A WHILE AGO. WE’VE ALL CHANGED.', move: 0 },
  },
  {
    text: 'FROM 0 TO 9, HOW LIKELY ARE YOU TO TELL A FRIEND ABOUT HOLDING?',
    keys: { 9: { text: 'YOU ARE NOW OUR SPOKESPERSON.', move: 3 } },
    others: { text: 'THANK YOU. WE’VE WRITTEN DOWN 9.', move: 2 },
    silence: { text: 'YOU’RE PROTECTING YOUR FRIENDS. WE RESPECT THAT.', move: 1 },
  },
  {
    text: 'TO SPEAK TO A HUMAN, PRESS 0.',
    keys: { 0: { text: 'SO WOULD WE. LET US KNOW HOW IT GOES.', move: 1 } },
    others: { text: 'YOU’RE RIGHT. THEY’RE HARD TO REACH.', move: 1 },
    silence: { text: 'YOU’RE BETTER OFF.', move: 1 },
  },
];

export const remembered = (digit) => `THANK YOU, MR. ABERNATHY. THAT WAS ${digit}.`;

/** The front of the line. Nobody has written these down before, because nobody has got here. */
export const front = {
  snail: ['YOU ARE NEXT.', 'WE ARE JUST HELPING THE SNAIL.', 'IT HAS A LOT OF QUESTIONS.'],
  snailLeaves: 'THE SNAIL IS VERY HAPPY WITH OUR SERVICE.',
  ringing: 'RINGING.',
  hello: 'THANK YOU FOR HOLDING. THIS IS DALE. WHAT WAS IT ABOUT?',
  choices: [
    '1  I DON’T REMEMBER',
    '2  I WROTE IT DOWN SOMEWHERE',
    '3  I JUST WANTED SOMEBODY TO ANSWER',
  ],
  answers: {
    1: [
      'NOBODY DOES, BY NOW.',
      'I’VE BEEN HERE THREE HUNDRED YEARS, AND NOBODY HAS EVER REMEMBERED.',
      'I’LL PUT DOWN THAT WE FIXED IT.',
    ],
    2: [
      'TAKE YOUR TIME.',
      'NO, REALLY. I’LL WAIT. I’M GOOD AT IT.',
      'WAS IT THE ONE ON THE FRIDGE? IT’S USUALLY THE ONE ON THE FRIDGE.',
    ],
    3: [
      'OH.',
      'WELL, I’M HERE.',
      'IT’S BEEN A QUIET DAY, APART FROM ALL THE CALLS. I’M GLAD YOU HELD.',
    ],
  },
  goodbye: 'IS THERE ANYTHING ELSE THAT I DIDN’T HELP YOU WITH?',
};

export const extensions = {
  1040: 'EXPRESS LINE. SOMEBODY IN HERE LIKES YOU.',
  1994: 'YOU HAVE REACHED THE COMPOSER. HE’S SO PLEASED.',
  4663: 'HONK. PLEASE HOLD FOR THE GOOSE.',
  7625: 'SNAIL HERE. WHERE ARE YOU? I’VE GOT US A GOOD SPOT.',
  9999: 'YOU HAVE BEEN HOLDING FOR A VERY LONG TIME. IT SAYS SO HERE.',
};
export const noSuchExtension = 'NOBODY IS AT THAT EXTENSION. NOBODY SAYS HELLO.';

export const left = (times) =>
  times === 1
    ? 'WELCOME BACK! WE GAVE YOUR PLACE TO SOMEBODY WHO STAYED.'
    : `THAT’S ${times} TIMES NOW. WE’VE STOPPED SAVING YOU A CHAIR.`;

export const screen = {
  name: 'HOLD, PLEASE',
  page: 'DEPARTMENT OF HOLDING',
  opening: [
    'YOU HAVE A SIMPLE QUESTION.',
    'THERE ARE 46 PEOPLE AHEAD OF YOU.',
    'STAY ON THE LINE. ANSWER WHEN ASKED.',
    'IF YOU GO TO ANOTHER TAB, WE’LL KNOW.',
  ],
  start: 'PRESS ANY KEY TO CALL',
  youAre: 'YOU ARE NUMBER',
  inLine: 'IN LINE',
  held: 'HELD',
  estimate: 'ESTIMATED WAIT',
  estimates: ['SOON', '7 MINUTES', 'ALMOST SOON', 'YES', '3 TO 900 MIN', 'A WHILE', 'SOON (OLD)'],
  dialed: 'DIALED',
  dale: 'DALE',
  done: 'CALL ENDED',
  certificate: 'CERTIFICATE OF HOLDING',
  certifies: ['THIS IS TO SAY THAT YOU HELD FOR', 'AND WERE ANSWERED, BY DALE.'],
  leftTimes: (times) =>
    times
      ? `YOU LEFT ${times} ${times === 1 ? 'TIME' : 'TIMES'}. WE KNOW WHY.`
      : 'YOU NEVER ONCE LEFT.',
  helped: 'IT HELPS TO KNOW SOMEBODY.',
  again: 'PRESS ANY KEY TO CALL AGAIN',
};

export const minutesAndSeconds = (seconds) => {
  const minutes = Math.floor(seconds / 60);
  const rest = Math.floor(seconds % 60);
  return `${minutes} ${minutes === 1 ? 'MINUTE' : 'MINUTES'} AND ${rest} ${rest === 1 ? 'SECOND' : 'SECONDS'}`;
};

/** For a screen reader. It's told about questions and answers, and not about each place in line. */
export const spoken = {
  opening:
    'You have a simple question, and there are 46 people ahead of you. Press any key on the pad to call. Star tells you your place in line. There is one snail in the line, just ahead of you.',
  certificate: (time, note) => `You held for ${time}, and were answered, by Dale. ${note}`,
  place: (place) => `You are number ${place} in line.`,
};
