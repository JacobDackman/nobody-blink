# What the auditors said

A fresh AI agent each time, of the same family as the one that built the game, with the code, the built page and the contest's criteria. The order was to find what is wrong and what isn't
true. The first gave 3.6 out of 5. Its report wasn't kept, only what came of it, in [WORKFLOW.md](../../WORKFLOW.md). The second gave 3.8 and the third 3.9. [Their](report-2.md) [reports](report-3.md) are here as they were written, without their guesses at the chances of winning and
without the paths of our folders. From the third, two passages with the scores of our other entry are missing, too.

## What became of the second report

| Point | Now |
|---|---|
| B1, clicks on the stranger are swallowed | The button lets them through while it can't be seen. A check clicks the shirt |
| B2, a key in every picture makes the player immortal | A heart is saved only if the friend is in the picture when it goes wrong. A check taps blindly with a key in every picture and runs out of hearts |
| B3 and B4, pages that stay open or close too soon | All of them close a minute after the last touch, and the game waits behind them. (Everybody's picture didn't. The third auditor found that) |
| B5, the same special group twice in a row | Can't happen any more, with a test |
| B6, words and pictures in the way | The words look for a free place. The counter stands beside the ring, the keys of the back row above the heads. Without a keyboard it says *Late is better!* |
| B7, the visitor isn't on the page they take home | Stands in front, at the lower left |
| B8, the staff's panel | Enter, Escape, a way back, and no spaces around the password |
| The sentences that weren't true | Corrected here, in the README, in WORKFLOW.md and in the [ideas](../ideas) |
| No test for the QR code or for old links | The code is read back from what is drawn. An old link has to show the same pictures as ever |
| Comments that were no longer true, a dead branch, `Screen.kt` too long | Corrected, gone, and the last page has a file of its own, `Album.kt` |
| A last pass in the IDE, and coverage | Done, see [WORKFLOW.md](../../WORKFLOW.md) |
| The crowd belongs on the title | From the tenth visitor on |
| The six pictures with the most stars instead of the last six | Yes, after the ghost and the special groups such as the trophy |
| Pictures of the game in the README, how to install Playwright, where `QrCode.kt` is from | All in the README |

## What became of the third report

| Point | Now |
|---|---|
| A1, the match is lost after 11 seconds on the title | It waits a minute, and then it's over and the title is there for everybody. A check waits, pokes and reads *Beat ...* While we wrote it, it failed once in a while: everybody on the title could look good at the same time, so that nobody invited a poke. Now that never lasts longer than three seconds |
| A2, pies and pigeons instead of faces on the souvenir | Mistakes that show a face come first, whatever hides it last. A test says so |
| A3, headlines cut off on upright screens | They fly in smaller there. A check measures the longest ones at their largest on nine screens |
| A4, everybody's picture stays open, and *Close* goes around the password | It closes after a minute, and *Close* goes to the title. Checked, with a password |
| A5, headlines on faces, the same picture twice after a perfect film | They leave sooner. The last picture is on the wall alone, with six others beside it |
| The sentences that weren't true or misled | Corrected in the README and in WORKFLOW.md. The visitors in the picture are called made-up |
| Pictures of the IDE with an old state and a banner | New ones |
| One deeper use of the IDE that finds something | The debugger, for a spy who was found in time and counted as lost, see [WORKFLOW.md](../../WORKFLOW.md) |
| `main()` with 130 lines, a wall of a style sheet | `Input.kt` and `Pads.kt` are files of their own, and the style sheet has one rule per line. The browser reads the same rules from it as before |
| The finished game's scores in [ideas](../ideas) | Left out, and it says that they are. That game is an entry of its own |

**Not done:** nobody but AI has played it. There is no build on GitHub's servers. Some lines are still long.
