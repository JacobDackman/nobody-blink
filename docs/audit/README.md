# What the auditors said

A fresh AI agent each time, of the same family as the one that built the game, with the code, the built page and the contest's criteria. The order was to find what is wrong and what isn't
true. The first gave 3.6 out of 5. Its report wasn't kept, only what came of it, in [WORKFLOW.md](../../WORKFLOW.md). The second gave 3.8, the third 3.9, the fourth, the fifth and the sixth 4.0, the last three if there is a good film. Their reports ([second](report-2.md), [third](report-3.md), [fourth](report-4.md), [fifth](report-5.md), [sixth](report-6.md)) are here as they were written, without their guesses at the chances of winning and
without the paths of our folders. From the third, two passages with the scores of our other entry are missing, too.

## What became of the second report

| Point | Now |
|---|---|
| B1, clicks on the stranger are swallowed | The button lets them through while it can't be seen. A check clicks the shirt |
| B2, a key in every picture makes the player immortal | A heart is saved only if the friend is in the picture when it goes wrong. A check taps blindly with a key in every picture and runs out of hearts |
| B3 and B4, pages that stay open or close too soon | All of them close a minute after the last touch, and the game waits behind them. (Everybody's picture didn't. The third auditor found that) |
| B5, the same special group twice in a row | Can't happen any more, with a test |
| B6, words and pictures in the way | The words look for a free place. The counter stands beside the ring, the keys of the back row above the heads. Without a keyboard the button says when to press |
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

## What became of the fourth report

| Point | Now |
|---|---|
| A1, the browser checks fail on a busy machine | They ask for a hundred frames at a time, and the README says how long they take |
| A2, the friend plays for almost nothing | Two stars for a picture that failed because the friend cost too much time. The camera waits for the friend from the first key on. `lab` plays three hands against four friends, 200 rounds each (by now it is six friends, see [hands.txt](../hands.txt)): against an ordinary hand a friend then ruined up to 2.9 pictures in a round and was paid for up to 2.8 more |
| A3 and A4, a broken line in the result, *stranger!* behind the clock | Shorter lines, and a word that stays clear of the clock. Both are in the checks |
| A5, a wrong hint for a player with a keyboard | Gone there |
| A6, everybody's picture comes too late | Second in the rotation of the title |
| A7, nothing keeps the screen awake | It stays on once somebody has touched it, and the staff's page has a button for the full screen |
| The sentences that weren't true or misled | Corrected in WORKFLOW.md and in the README. The seven hours are at the top of WORKFLOW.md |
| `live()` with 85 lines, `hold()` without a word of explanation, a test without its indentation | Four functions, a comment, and in line again |
| Found on the way | One browser check failed once in twelve times. Beside a pie, a poke in the photobomber's face counted for the pie. Now it counts for whoever's face is closer |
| Orange corners are never explained | They still aren't, but it's written down [here](../players) |

## What became of the fifth report

It found no bug that stops or spoils a round.

| Point | Now |
|---|---|
| README, "two of them laugh" and three do | There are three, and a friend in front of one of them |
| An old line of the result in [players](../players) | The one that stands there now |
| The JetBrains tool gets half a sentence in the README | It has a part of its own |
| The scores of the auditors in the first sentence of WORKFLOW.md | Where they are told, and not before |
| Hearts and the friend's stars are rules, and no test reaches them | They are in `core`, in [Tally.kt](../../core/src/commonMain/kotlin/blink/Tally.kt), with six tests. The page and the simulated people count with the same lines |
| A long name of the event is cut without a word | The field shows what is left of it |
| Two comments that weren't true | Corrected |
| `lab` waits as long as the page by numbers that were copied | They still are |

## What became of the sixth report

| Point | Now |
|---|---|
| On an upright screen a finger on the face of a friend who has just dodged counts for nobody, in 23 of 45 tries | It counts. A check catches them on three upright screens, and fails on the version before |
| Whoever presses a key only once can score and is then forgotten | It stays like that. Most of those who press once are alone and curious |
| A number in the table about the fourth report | It says now that this was then |
| Two events in the same frame can throw an error | A finger or a key only counts for a group that has been drawn |

The sixth auditor then tried the new version, too: a finger on the friend's face right after a dodge missed in none of 135 tries, and there was nothing left on the list. Real people haven't played it yet, and that's what it asked for.

## What became of the reports on the film

Another fresh auditor looked at the video like somebody who sees it once, twice ([both reports](film.md)). It gave 3.9 and then 4.2 for the film alone.

| Point | Now |
|---|---|
| A key press was shown as the cause of a photobomber who had come by themselves | Filmed again: first the key, then the friend |
| *Every picture they ruin is worth five stars*, and in the whole film none is ruined | One is |
| *Lost a heart anyway*, over a picture with three full hearts | A label says that this was before the repair |
| 99 of 100 lines, said as if it were all of the code | *In this class*, with the row marked |
| It wasn't said that a script plays, and the text at the end stood too short | It is said, and stands longer |
| The voice was hardly louder than the game | The game steps back while somebody speaks |

**Not done:** nobody but AI has played it. There is no build on GitHub's servers. Some lines are still long.
