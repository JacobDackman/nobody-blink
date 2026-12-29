# Audit 4 of "Nobody Blink!" (commit 9872292)

**What I did.** The page I built is identical to the one I was given. All 49 unit tests pass, run fresh. `:lab:run` gives exactly docs/hands.txt. I ran the whole browser suite three times. I played with my own driver at 1920x1080, 1366x768, 1280x720, 1080x1920 touch and phone size: alone, a friends' match, keyboard only, the staff's panel, walking away. 
**Not checked:** sound, real touch or gamepads, Safari, Firefox, live links, a phone scanning the code, people. All my players were bots.

No film and no live page costs about 0.8 in Presentation today. No human player costs about 0.3 in Impact. No CI costs about 0.1 in Technology. I won't repeat these below, except in the owner's list.

## 1. Scores

| Criterion | Before docs/audit | Final | Why |
|---|---|---|---|
| Technological implementation | 4.2 | 4.2 | One rule engine for page, tests and simulation. 49 tests, 25 browser checks, no libraries. The debugger story is real and shown. Against it: 65 logged IDE calls, 10 failed, 5 minutes of IDE time in all, and the browser suite came out red here (A1). |
| Design | 4.3 | 4.3 | Clear in two pokes, very well drawn, right on every screen shape. The friend's role is the weak part (A2). |
| Potential impact | 3.6 | 3.6 | Booth needs are thought through. The link to esports is still shirts, headsets and a trophy. |
| Quality of the idea | 3.7 | 3.8 | "The order changes what a good face is" is fresh. WarioWare and whack-a-mole are under it, and the README says so. |
| Presentation | 3.8 | 4.1 | With a good film. README and pictures are strong, WORKFLOW is honest and has real scenes, but it is long. |

**Average 4.0** with a good film.

## 2. Playing it, worst first

**A1. `./gradlew :web:booth` failed here, both times.** This is a shared machine with 4 cores. The one red check: "whatever a friend hits, the album stays, and then the two swap places: the page hangs". Alone, the same check passes (three of three, 49 s each). The page is fine. booth.cjs:276 asks for 4,000 frames in one call, and the limit is 20 seconds (line 57). With a longer limit, and my other jobs beside it, that call took 61 seconds and all 25 passed. The README tells judges to run this command.

**A2. The friend plays for almost nothing.** I let a bot with ordinary speed (sees everything 1/3 s late, one poke every 1/3 s) play against a friend bot at 1280x720:

| Friend | Games | Player reached | Pictures ruined | Stars for the friend |
|---|---|---|---|---|
| presses as soon as one face is left | 3 | 18, 18, 20 | 0 | 0 |
| presses 0.3 s after all look good | 3 | 24, 24, 24 | 0 | 0 |
| presses 0.45 s after all look good | 1 | 24 | never got in | 0 |

The first friend cost the player four to six pictures, and the game said "Late is better!" and gave 0 stars. The others did what the button says and got nothing. The last one shows a trap: until a friend has come up twice, the camera clicks 0.3 s after all look good (`SURE`), and 0.6 s only later (`HEED`). These are few games, and real people are slower than my bot, so their friends will get some stars. But the AI friend in round 11 also gave the last game 2.5, the lowest grade of that round. The repair since then (two pokes from the second time on) has been seen by no player. This is the match that the README sells.

**A3. The result of the match breaks its line.** On all three wide screens it reads "With photobombs: 8 + 0 to 101 +" and then a lone "0" on a second line, which also pushes the photo down (Album.kt:43). It happens with ordinary numbers, too ("214 + 15 to 180 + 10").

**A4. "stranger!" lies behind the time bar on phones** (Screen.kt:185). I saw "…er!" at 390x664, and once at 1080x1920. The phone player of round 11 reported it (their point 10). It is missing from the table in docs/players, and the screen check doesn't look at words drawn on the canvas.

**A5. A wrong hint for keyboard players.** When the player uses the keyboard, only B works for the friend and the place is random (Input.kt:67). The button still says "Keys pick the spot" (Screen.kt:707). I saw it.

**A6. The best picture comes too late.** Everybody's picture on the title needs 120 seconds without a touch, because it is last in the rotation (`SHOW`, Game.kt:12). A busy booth will hardly ever show it.

**A7. Nothing keeps the screen awake.** There is no wake lock and no full-screen button. A laptop at a booth goes dark between visitors.

**Walking away works.** I left on the title, in the first picture, in the middle of a picture, after a photo and after *Swap places!*. A clean title came back each time. The match waits 60 seconds as promised. No error appeared on the page in any run. Blind tapping loses.

## 3. Claims

**False or no longer true**
1. WORKFLOW:112, "The last pass over the finished code found one `!!`". That was the pass at 10:12, one commit earlier. The last pass (11:04 to 11:07) found a `filter` in Pads.kt that became `filterNotNull`.
2. WORKFLOW:178, "Now somebody on the title always needs help". Up to 80 ticks everybody can look good (`CONTENT`, Game.kt). docs/audit says it correctly: never longer than three seconds.
3. README:32, "Every group that comes in wears the color, except for former players". In early pictures the spy wears another shirt on purpose (Cast.kt:252).

**Misleading**
4. WORKFLOW:125, trying to win without reading "got them through three or four pictures, and then everybody was angry". That is how many they got without losing a heart. Those four games reached pictures 7, 10, 8 and 6.
5. README:83, the browser checks as a plain command, without saying that the suite takes three to four minutes and can fail on a loaded machine.
6. WORKFLOW never says that everything from the first commit to the last took **seven hours** (04:06 to 11:07 on December 29). The ideas were planned for "twelve days". A judge who opens the history sees this and will wonder. Said openly, it is a strength.

**Can't be proven from the repository:** the first auditor's 3.6, grades before round 9, the date of the ideas, coverage before the last tests, the debugger session beyond its picture, that only `QrCode.kt` and `Bits.kt` are older, that the two related games were found afterwards. Most of this is admitted.

**Checked and true:** hands.txt and every number taken from it; 28 dials; 25 checks and nine screens; ninety minutes to the first turn; first IDE call an hour after the first commit; renames of 5, 10 and 21 places; 96 and 99 percent coverage in the picture; fewer than one in five for blind pokes; the reunion in picture five or six; the match and staff repairs.

## 4. The code

**Strong:** `core` knows nothing of the browser. Rules live only in `Scene`. Round.kt keeps version, checksum and a fixed old link in a test. The QR code is read back by a reader of its own. Errors in a frame don't stop the loop. Tests check behavior over many seeds.

**Weak**
- `Screen.kt` has 756 lines. `live()` (line 145) is about 85 lines, with six `else if` for the hand. 18 lines there are over 180 characters, 24 in booth.cjs.
- `Scene.hold()` (line 245) keeps faces good by moving their poke time forward each tick. It works, but it rewrites the record that the picture is drawn from. That needs a comment.
- SceneTest.kt:242 has lost its indentation. The IDE's *Reformat code* would have seen it. For an entry about the IDE that is a bad line to find.

## 5. Were the earlier reports repaired?

Yes, nearly all. I tried the third report's A1 (match), A3 (headlines on upright screens) and A4 (crowd and password, by its check) and read A2 (faces before pies) with its test: all done. Open: the friend, reported in rounds 9, 10 and 11 in different words, and never finished. "Orange corners are never explained" (rounds 10 and 11, several players) is in no table either.

## 6. What should still change, by how much it helps

**An agent can do these**
1. **[must] A1.** booth.cjs:276: ask for 200 frames at a time. Run the whole suite three times on a busy machine. Then write "about four minutes" in the README.
2. **[must] A2, give the friend something.** If a friend came up in a picture and it is lost by time, pay 2 stars and say "Distracted! ★ 2", but let the heart go as now. No heart is saved, so the round 10 complaint stays repaired. Let the camera wait 0.6 s from the first press on. Then put a friend into `lab` and aim at one to four paid pictures per round. Then one more round with two friends.
3. **[must] A3 and A4.** Let the match line break before "to", or make it shorter. Keep "stranger!" above the time bar. Add both to the check for screens.
4. **[must] Claims 1 to 4**, and SceneTest.kt:242.
5. **[worth it] The seven hours.** A small timeline at the top of WORKFLOW: first commit, button gone, first auditor, debugger, last commit. Shorten sections 4 and 6 by a third. This helps the bonus most.
6. **[worth it] A6.** With ten visitors, show everybody's picture second in the rotation, after about 25 seconds.
7. **[worth it] A7.** Ask for a wake lock on the first touch, and put "Full screen" into the staff's panel.
8. **[worth it] A5.** Say "B" and nothing about the spot when the player uses the keyboard.
9. **[taste]** Explain the orange corners once, with "again!" the first time they appear, also for faces nobody has poked.
10. **[taste]** Split `live()`, break the longest lines.

**An agent alone can't do these**
- **[must]** The film. Poke, zoom and "nose!" in the first ten seconds, then the friend, the crowd, the phone, and 20 seconds of the debugger.
- **[must]** Page and repository public, then scan the code with a real phone.
- **[worth it]** Five to ten people, best in pairs. Count how often the friend ruins a picture. One quote each.
- **[worth it]** A green build on GitHub, if the owner changes the decision.

**Nothing worth doing is left in:** the drawings, the number of groups, the length of a round, the title, the phone page, what happens when somebody walks away, the simulation, the QR code, storage without a network. More groups would not help.

## 7. How independent I am

I opened no memory, notes or other projects, and no project notes reached me. My tools showed that a project memory exists; I didn't read it. I am of the same model family as the author, and the commits carry the same session link as the one I was given. I read WORKFLOW.md, which names the scores 3.6, 3.8 and 3.9, before I wrote mine down. That may have pulled me towards them.
