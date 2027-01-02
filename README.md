<p align="center">
  <img src="art/banner.jpg" alt="A rendering made to look like a photograph: the box of Hold, Please, a Humans &amp; Tax Evasion adventure, stands on a wooden desk beside an old monitor that is running the game. On its cover, a red telephone's cord winds up into the shell of a very large snail, and demons wait in line behind it." width="960">
  <br><sub>There is no box. The game is real, and it is free.</sub>
</p>

# Hold, Please

**A Humans & Tax Evasion Adventure**

You have a simple question, and there are 46 people ahead of you.

This is a game about waiting on hold. The music goes around, the line gets shorter, and now and then it gets longer. If
you look at another tab, you go to the back. It takes about seven minutes, and somebody does answer.

For mature audiences, 18 and up.\*<br>
<sub>\*There is nothing in here that would harm a 13-year-old. They just have not suffered enough to enjoy it.</sub>

It's one of the games of the tabletop roleplaying game
[Humans & Tax Evasion](https://humansandtaxevasion.com)™, in which demons play humans.

<p align="center">
  <img src="art/line.png" alt="Number 46 in line, behind a snail. The estimated wait is: soon" width="312">
  <img src="art/question.png" alt="To stay on the line, press 4" width="312">
  <img src="art/dale.png" alt="A demon named Dale says: Thank you for holding. What was it about?" width="312">
</p>

## The manual

<p align="center">
  <img src="art/manual.jpg" alt="Pages of the manual. A smiling man holds a red telephone, with a gray beard that reaches the carpet and a very large snail on the sofa beside him. A history of holding, in pictures. The snail travels toward one lit window at night, with a lantern on its shell. The white pages, in which everybody is called Mr. Abernathy" width="940">
</p>

There's a [manual](manual/hold-please-manual.pdf), as there used to be one in the box, and a
[booklet](manual/hold-please-manual-booklet.pdf) of it to print, fold and staple. A telephone company made it, so it won't
let you read it in order: each page sends you to another. Begin at the cover, and do as you're told. Page 11 has the hold
music, in case you'd like to play it yourself.

## Run it

You need [Node.js](https://nodejs.org) 22 or later. There is nothing to install.

```shell
npm run dev      # in a browser, at http://localhost:4360/
npm test
npm run build    # writes dist/, which any web server can serve
```

## Read it

The code is meant to be read. It's plain JavaScript, with no framework, no game engine and no packages.
[How it works](docs/how-it-works.md) is a tour, and there are [cheat codes](docs/extensions.md).

| Folder         | What's in it                                                       |
| -------------- | ------------------------------------------------------------------ |
| `src/call/`    | The rules of one telephone call. They know nothing about a screen  |
| `src/picture/` | Draws it as a page of television text, 40 characters by 18         |
| `src/sound/`   | The hold music, the keys and the ringing, all through a telephone  |
| `src/glass/`   | Shows any canvas on an old television                              |
| `src/machine/` | The keys, the loop, and what a screen reader is told               |
| `content/`     | The writing, the figures and the tune                              |
| `art/`         | The box, the logos and the screenshots                             |
| `manual/`      | The printed manual, to read or to fold                             |
| `test/`        | Holds for several hundred calls, politely, silently and very badly |

## Rules for changing it

- Somebody answers, always, and is glad that you held.
- Nothing needs a quick hand. A question is asked three times, and not answering is an answer.
- It can be played by ear alone, by eye alone, and without a mouse.
- A screen reader is told about questions and answers, and not each time that the line moves.

## Privacy and security

The game has no accounts, no server and no trackers, and it stores nothing. It knows that you went to another tab, and
doesn't know which.

Each change is tested and scanned, and the scans run again every week. The
[OpenSSF Scorecard](https://scorecard.dev/viewer/?uri=github.com/Sunday-Protocol-Games/hate-game-hold) for this
repository is public. To report a problem, see the
[security policy](https://github.com/Sunday-Protocol-Games/.github/blob/main/SECURITY.md).

## License

The code is under the [Apache License 2.0](LICENSE-APACHE-2.0.txt). The writing, figures, music, names and characters are
not licensed. [LICENSE.md](LICENSE.md) says which files are which. The typeface is VT323, by Peter Hull, under the
[SIL Open Font License](fonts/OFL-vt323.txt).

AI tools helped to make the code, the pictures, the words and the music, under a human's direction.

---

<p align="center">
  <a href="https://humansandtaxevasion.com"><picture>
    <source media="(prefers-color-scheme: dark)" srcset="art/hte-initials-on-dark.svg">
    <img src="art/hte-initials-on-light.svg" alt="Humans &amp; Tax Evasion" height="90">
  </picture></a>
  &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;
  <a href="https://github.com/Sunday-Protocol-Games"><picture>
    <source media="(prefers-color-scheme: dark)" srcset="art/spg-full-light-ink.svg">
    <img src="art/spg-full-dark-ink.svg" alt="Sunday Protocol Games" height="90">
  </picture></a>
</p>

<p align="center"><sub>Sunday Protocol Games™ and Humans &amp; Tax Evasion™ are trademarks of their owner.</sub></p>
