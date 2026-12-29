# Audit 5 of "Nobody Blink!" (commit f561c35)

**What I did.** I built the page: it is identical to the one I was given. All 52 unit tests pass when rerun without the cache. `:lab:run` reproduces docs/hands.txt exactly. I ran 8 of the 25 browser checks, all green. With my own driver I played at 1920x1080, 1366x768, 1080x1920 touch, 390x664 and 360x780: alone, two friends including the rematch, keyboard only, five kinds of blind tapping, walking away, the staff's panel, the page behind the code, and 100 seconds of random clicks, keys and window sizes.
**Not checked:** sound, real touch or gamepads, Safari, Firefox, live links, a phone scanning the code, people. My players were scripts that knew who was wrong, and I judged the pictures.

## 1. Scores

| Criterion | Before docs/audit | Final | Why |
|---|---|---|---|
| Technological implementation | 4.3 | 4.2 | One rule engine for page, tests and simulation, and tests of behavior. The IDE use is real and logged, but small: 67 calls, 10 failed, 5.5 minutes of IDE time. The debugger find is the best part. No CI. |
| Design | 4.1 | 4.2 | Clear after one poke, funny as a still picture, right on every shape of screen, and it recovers from everything I did. The friend is still the smaller role. |
| Potential impact | 3.6 | 3.6 | Booth needs are very well thought through. No human has played it, and the link to esports is shirts, headsets and a trophy. |
| Quality of the idea | 3.8 | 3.8 | "The order changes what a good face is" is fresh. WarioWare and whack-a-mole are under it, and the README says so. |
| Presentation | 3.2 (4.2 with a film) | 3.2 (4.1 with a film) | Strong pictures, honest text. The README hides the JetBrains story, and its first caption is wrong. |

**Average today 3.8. With a good film 4.0.** The film costs 0.9 in Presentation, 0.2 on average. That understates it: the film is required, so without one the entry may not count at all.

## 2. What I found while playing, worst first

I found no bug that stops, freezes or spoils a round. No error appeared on the page in any run.

1. **The event's name is cut without a word if it isn't in plain Latin letters.** The field takes 28 characters, but the store keeps 31 bytes (`Round.short`, Round.kt; `Staff.kt`, the `input` listener). Type "Щит Финал Кубка России 26": the field shows all of it, the title says "Щит Финал Кубка Р". "서울 월드컵 결승전 이벤트" loses two letters. "Cloud9 Fan Fest São Paulo 26" fits. Small, and staff would see it on the title.
2. **The hand on the title lies behind "Poke somebody to start!"** at every size, for about a second in each loop. The words stay readable. The comment in `Screen.finger()` says that the hand stays above them, and it doesn't. Reported in audit 2, never answered. Taste.
3. **The friend's stars rarely decide a match.** In my match both friends earned 6, and the result was 177 to 252. hands.txt agrees: at best about 16 stars a round against an ordinary hand that makes 380. Acceptable, but no player has seen the last repair: round 12 came before it.

**What held:**

| Test | Result |
|---|---|
| Walking away in picture 2, in the middle of picture 5 with the button held down, or after a photo | Title after about 20 seconds |
| Staff's panel or last page left open | Closed after a minute |
| Player gone, friend keeps pressing | Round ends by itself |
| Blind tapping, 17 rounds, five patterns | 4 to 9 pictures. A key as well: no better |
| Code on the last page | Read from a screenshot at both wide sizes |

## 3. Claims

**False**
1. **README:7 and the picture's description (README:5): "Don't laugh!", and two of them do. Three do**: the yellow one on the left, 27 and 36. It is the first sentence under the first picture of the game, in a game about reading faces.
2. **docs/players/README.md:88:** the result now says *With photobombs: 133 + 25 to 104 + 10*. It no longer does. It says "177 to 252" and "Photobombs: 6 to 6" (Album.kt). The change after the fourth audit wasn't carried over.

**Misleading**
3. The length of a round comes from `lab` with waiting times copied by hand (lab/Main.kt:115). They are right today, except for the longer pause after the last picture, about two seconds. Nothing notices if the page changes.

**Can't be proven from the repository:** the first auditor's 3.6, the grades before round 9, "each of the sixteen" lazy players, the date of the ideas, coverage before the last tests, the harm done by the `ROLL` rename, that only two files are older. The documents admit most of this.

**Checked and true:** every number from hands.txt; the times in the WORKFLOW table; 31 tests and 18 checks after round eight, 25 checks now; 28 dials; renames of 5 and 21 places; the unused `copy()` and three colors; first IDE call an hour after the first commit, last inspection 12 seconds before the last one; debugger values as in the picture; 2,400 rounds with friends; blind pokes under one in five.

## 4. The code

**Strong**
- `core` knows nothing of the browser, and `Scene` is the only place that decides when the camera clicks.
- A picture is a few numbers and is drawn again from them. Links have a version, a checksum and a fixed old example in a test.
- The browser checks play real booth situations with a clock of their own. An error in a frame doesn't stop the loop.

**Weak**
- **The rules of the match aren't in `core`.** Hearts, the friend's five and two stars, swapping and rematch live in `Game.kt` in the browser module (`shoot`, `spoils`). No unit test reaches them, only browser checks, and `lab` writes the heart rule a second time. Several of the worst bugs in the last three audits were there.
- `Screen.kt` is 785 lines, longer than when the fourth auditor called it too long. 18 of its lines are over 180 characters, and 29 in booth.cjs.
- No CI. That was the owner's decision, but a judge sees no proof that it builds.

## 5. The presentation in four minutes

The first screen works, and I would want to go on. But this is a JetBrains contest, and its first criterion and tie-breaker is the use of the tool. In the README, IntelliJ first gets its own words at line 95, as half a sentence. The best story, the debugger stopped in the tick where a found spy still cost a heart, is only in a text of 3,300 words. Many judges won't get there.

WORKFLOW.md is honest and has real scenes. Its very first sentence tells the judge that auditors gave 3.6 to 4.0 out of 5. That hands over a number before the judge has one.

## 6. What should still change

**An AI agent alone can do these**
1. **[must]** Correct the caption and the description at README:5-7: three laugh.
2. **[must]** Correct docs/players/README.md:88.
3. **[worth it]** A short part in the README, before "How it is built": *What IntelliJ IDEA did*. Three or four lines (debugger, coverage, the rename that a search would have broken), the debugger picture, a link to WORKFLOW section 4. **This is the most useful thing an agent can still do.**
4. **[worth it]** Take the scores out of WORKFLOW's first sentence. They belong in section 6, where they have a story.
5. **[worth it], only with a few quiet days before the deadline:** move hearts and the friend's stars into `core`, use them in `lab`, and test them there. Otherwise leave it, because the page works.
6. **[taste]** Show the event's name in the field as it is stored; "each of the three friends" at lab/Main.kt:79 (there are four); the comment about the hand.

**An AI agent alone can't do these**
1. **[must]** The film. Poke, zoom, "nose!" in the first ten seconds, then the friend, the crowd, the phone, and 20 seconds of the debugger.
2. **[must]** Page and repository public. Open every link and scan the code with a real phone.
3. **[worth it]** Five to ten people, best in pairs, with one quote each. Nothing else would lift Impact as much, and it is the only test of the friend's role that counts.
4. **[worth it]** A green build on GitHub, if the owner changes that decision.

**Nothing worth doing is left in:** the rules, the number of groups, the drawings, the layout on any screen, walking away, the last page, the phone page, the simulation. Another round of AI players or a sixth audit would find little.

## 7. How independent I am

I opened no memory, notes or other projects. My tools announced that a project memory exists; no contents of notes reached me. I am the same model family as the author, and the commit lines I was given carry the same session link as this history, so I run inside the author's project. I wrote my scores down before I opened docs/audit, but after WORKFLOW.md, which names 3.6, 3.8, 3.9 and 4.0. My 4.0 may be pulled towards them.
