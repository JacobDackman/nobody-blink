# Audit 3 of "Nobody Blink!" (commit e940a0a)

**How I worked.** My build of the page is byte for byte the one in the folder I was given. All 44 unit tests pass when run again without the cache. The output of `:lab:run` equals docs/hands.txt. I ran 4 of the 25 browser checks, all green. I played with my own driver and looked at the pictures: 1280x720, 1366x768, 1920x1080, 1080x1920 touch, iPhone 13 upright and sideways, the staff's panel, the crowd picture, the page behind the code. Most rounds were played by a bot that taps with a delay of 330 to 670 ms. I also ran 300 simulated rounds per hand with a changed copy of `lab`.
**Not checked:** sound, a real touch screen or gamepad, Safari and Firefox, scanning the code with a phone, live links, real people. I only looked at a keyboard round briefly.

## 1. Scores

My scores were fixed before I read docs/audit, except that I took 0.1 off three of them afterwards and raised one, when I had counted the IDE time and the last bugs.

| Criterion | Score | Why |
|---|---|---|
| Technological implementation | 4.1 | One rule engine shared by page, tests and simulation, no libraries, 44 tests and 25 browser checks. The JetBrains use is real and logged, but thin: 62 calls, 10 failed, 4.5 minutes of IDE time in all. No CI. |
| Design | 4.2 | Clear after one poke, very good drawings, works on every shape of screen. Against it: the match between friends falls apart after 11 seconds, headlines are cut off on upright screens, and the souvenir often has no face in it. |
| Potential impact | 3.5 | Booth needs are thought through better than in most entries. No human has played it, and the link to esports is thin. |
| Quality of the idea | 3.8 | "The order changes what a good face is" is fresh and funny. Under it are WarioWare and whack-a-mole, and the README says so. |
| Presentation | 4.1 | Assumes a good film. README and WORKFLOW are honest and readable. As it stands, without a film or a live page: about 3.4. |

**Average 3.9 with a good film, about 3.8 without one.**

## 2. What I found while playing, worst first

**A1. The match between two friends is lost after 11 seconds.** After "Swap places!" the title says "Your friend's turn!" and shows the stars to beat. If nobody pokes for 11 seconds, the demonstration starts. The next touch throws the match away: no rival, no head start, "Poke somebody to start!".
Repeat: play with a friend's key twice, lose, press "Swap places!", wait.

| Wait | After the first touch |
|---|---|
| 5 s | "Your friend's turn!", to beat 17. Correct |
| 11 s | back on the title, "Best today", match gone |
| 14 s | the same |
| 40 s | a normal game starts, match gone |

Two people who change seats and laugh about the last page need more than 11 seconds quite often. The README sells this match as a main point. Cause: `Game.tick`, Game.kt:276-279, never looks at `rival`, and `home()` clears it. No check waits on that title.

**A2. The picture that people take home often has no face in it.** The whole joke is funny faces. The large picture on the last page and on the phone is the "worst" one, and the order in Shoot.kt:24 puts the pie and the pigeon before every real face. A pie or a pigeon hides the face. In 300 simulated rounds per hand:

| Hand | Albums with a ruined picture | Large picture is a pie | A pigeon |
|---|---|---|---|
| ordinary | 232 | 131 (56%) | 14 (6%) |
| slow | 300 | 178 (59%) | 84 (28%) |

All four lost games of my bot whose last page I looked at ended with a blank cream circle and "yuck!". The simulated hand and my bot tap pies four times. People who rub are probably faster, so the real share may be lower. The nose, the yawn, the sneeze and the crying baby are the funny ones, and they lose against the cream.

**A3. Headlines are cut off on upright screens.** A new order flies in 2.2 times as large. On upright screens it is wider than the screen for about half a second. Seen at 1080x1920: "e last pictu" instead of "The last picture!", and "Say cheese" without its end. Width of the words, as a share of the screen:

| | 1080x1920 | iPhone 13 | 768x1024 |
|---|---|---|---|
| Wipe them clean! | 174% | 170% | 133% |
| Everybody blink! | 171% | 167% | 131% |
| The last picture! | 162% | 158% | 124% |
| Jump together! | 153% | 150% | 118% |
| Say cheese! | 116% | 114% | 89% |

At 1080x1920, 9 of 13 orders don't fit. The words are what the game asks people to read. The check for all screen sizes switches animations off first (booth.cjs:403), so it can't see this.

**A4. The crowd picture stays open for ever, and its "Close" button goes around the password.** With the password set I opened the panel, then "Everybody today", and left. After 100 seconds it was still there. "Close" then opened the staff's panel without asking, with "Delete all" active. Staff will want to leave exactly this picture on the screen. Cause: `PANELS` holds only `staff` and `ask` (Main.kt:20), and Staff.kt:96. The panel itself does close after a minute.

**A5. Smaller things**
- The large headline lies on one or two faces until 0.7 to 0.8 seconds after a group starts to come in (measured with a real clock at 1366x768). Late pictures give as little as 2.0 seconds after the first 0.4, so about a sixth of that time is spent under the words.
- After a perfect film the large picture on the last page is the same as the sixth small one. In the simulation that is 260 of 300 rounds for the quick hand and 68 for the ordinary one.
- "Your friend" can press three times in every picture without looking and loses nothing by it. In my match most early presses did nothing, which is right.

**What is good.** The first ten seconds need no words. Pigeons, spy, trophy and giants are funny as still pictures. The verdict page is clear. A Korean event name works on the title. The page is ready in under 0.2 seconds from a local server and draws at 60 frames per second, also at 3840x2160 in a headless browser. No error appeared on the page in any run. Blind tapping loses, with and without a friend's key.

## 3. Claims

**Not true**
1. README:43, "everything that can be opened close a minute after the last touch". The crowd picture doesn't (A4).
2. docs/audit/README.md:13, "All of them close a minute after the last touch". Same reason. So one repair of the second audit is only half done.
3. README:29-30, "If they are in the picture when it goes wrong, they get five stars, and the one at the camera keeps the heart". Only if every face was right. If a face was wrong too, the heart is lost (`Game.shoot`; the project's own check expects exactly this: "Ruined: 2" with two hearts lost).
4. WORKFLOW:133, "For eight rounds their last game was less fun to them than their first minute". The table in docs/players shows exceptions: phone and mouse in round 2, the friend in rounds 4, 6 and 8. docs/players words it correctly.

**Misleading**
5. README:8, "150 visitors of one day. All of it is the running game." Nobody has visited. The people are generated. Say "150 made-up visitors".
6. README:30, "Then the two swap places, the friend starts with those stars". Only if they start within 11 seconds (A1).
7. README:32-33, "Losing is the funny part ... the worst face". For more than half of the ordinary simulated losers it is a pie (A2). Picture.kt says "close enough to count the teeth".
8. WORKFLOW:98, the first IDE picture shows 31 tests and an older `Scene.touch`; the second shows 44. The caption doesn't say that the first is older. Both show a banner that asks to install the Kotlin Multiplatform plugin, in a Kotlin Multiplatform project. A JetBrains judge will notice.

**Can't be proven from the repository:** the 3.6 of the first auditor, grades before round 9, the date of the ideas, coverage before the last tests (93 and 87), the damage done by the `ROLL` rename, that only `QrCode.kt` and `Bits.kt` are older. The documents admit the first and third themselves.

**Checked and true:** 98 and 84 seconds, 91% whole films, 5 pictures and 19 stars for blind hands; 28 dials; 25 checks and nine screens; coverage 95 and 99; renames of 5 places in 2 files, 10 in 6 and 21 in 4; the unused `copy()`; the first IDE call an hour after the first commit; the last logged inspection is of the final state, seconds before the last commit; the four ideas through the gate; at least 2.0 seconds per picture over 400 games; a link gives a code of 53 to 57 modules.

**The second report against the present state.** I checked the repairs that a visitor can see. Clicks through the invisible button, hearts with a friend, the minute counted from the last touch, special groups twice in a row, the visitor on the poster, the password box, QR and old-link tests, the crowd on the title: repaired, by code or by check. Not fully: pages that stay open (A4). Open and admitted: no humans, no CI, long lines.

## 4. The code

**Strong**
- `core` knows nothing of the browser. `Scene` is the only place with rules, and page, tests and `lab` all use it.
- A picture is a handful of numbers and is drawn again from them (Round.kt, Shoot.kt). Links have a version, a checksum and a test with a fixed old link.
- The QR test reads the code back with a reader of its own.
- An error in a frame doesn't stop the loop (Main.kt:128 on). Storage, sound and gamepads may all be missing.
- The browser checks play real booth situations with a clock of their own.

**Weak**
- The order of `enum class Flaw` (Shoot.kt:23) is also the ranking of what is funniest. Two places use `ordinal` for it (Round.kt:21 and 116). That is how A2 came about.
- State of the page is spread over `Game.phase`, `demo`, `parade`, `rival` and the attribute `data-page`. A1 and A4 are both gaps between them.
- `main()` (Main.kt:31) is one function of about 130 lines with keyboard, mouse, gamepad, clock and panel timeout. `Screen.live()` (Screen.kt:144) is about 100 lines. `Screen.kt` still has 740 lines.
- Two special numbers stand for "never": `NEVER = 511` and `NONE = Int.MIN_VALUE / 2`, and "-20" means "came in ready" (Scene.kt).
- Browser code as text in `js("...")` for gamepads (end of Main.kt).
- 18 lines over 200 characters in style.css, 15 in booth.cjs, 10 in Screen.kt. A judge who opens style.css sees a wall.
- No `.github` folder. Nothing public shows that it builds.

## 5. What should still change, by how much it raises the chance

1. **[must] [owner] The film.** First ten seconds: poke, zoom, "nose!". Then the friend's photobomb, the swap, the crowd, the phone. At least 20 seconds of IntelliJ.
2. **[must] [owner] Page and repository public**, then open every link and scan the code with a real phone.
3. **[must] A1, keep the match.** While `rival` isn't null, start no demonstration for 60 seconds, and let the first touch after that keep the rival. Add a check: swap, wait 30 seconds, poke, "Beat ..." must be there.
4. **[must] A2, a face on the souvenir.** Give the choice of the blooper its own order: faces first (crying, nose, yawn, sneeze, tongue, gum, cross), pie and pigeon last. Change it in `Round.of` (Round.kt:116) and leave `Flaw` alone, so old links stay as they are. Count with `lab` afterwards.
5. **[must] A3, headlines that fit.** On upright screens fly in at about 1.25 instead of 2.2, or let long orders break into two lines. Add a check that measures `#call` at its largest at 1080x1920 and 390x664.
6. **[must] A4.** Put `crowd` into the pages that close, let "Close" go to the title or ask for the password again. If staff should be able to leave the crowd on the screen, say so in the README.
7. **[must] Correct claims 1 to 5** in part 3. The entry sells honesty.
8. **[worth it] [people] Five to ten real players for ten minutes each**, best at a table with two friends. One quote each, pictures reached, "again?". This lifts impact and the workflow story more than anything an agent can add.
9. **[worth it] New IDE picture** with the current code and 44 tests, and the Kotlin Multiplatform plugin installed or the banner dismissed.
10. **[worth it] One deeper use of the IDE that finds something**, logged: for example a debugger stop in `Game.tick` for A1, before and after. Tell it in WORKFLOW section 4. This is the first tie-breaker.
11. **[worth it] A third-audit paragraph in WORKFLOW.** "All our checks switched the animation off, so none saw the headline cut" is a good, true story for the bonus.
12. **[worth it] GitHub Actions** with `:core:jvmTest` and `:web:site`, and a badge.
14. **[taste]** Let the headline leave the faces 0.2 seconds earlier in pictures with little time.
15. **[taste]** After a perfect film show a picture in large that isn't among the six small ones.
16. **[taste]** Break the long lines in style.css, and split `main()` into input, clock and panels.

Nothing else in the rules, the drawings or the number of groups needs work. More kinds of groups would not help. After 3 to 7, what is left lies almost entirely in the film, real people and the IDE story.

## 6. What I knew before I started

Nothing about the game itself. I opened no memory, notes or other project folders. What I had: the task text, CRITERIA.md, and general information about this machine. The attribution lines I was given for commits hold the same session link as this repository's commits, so I run inside the same project as the author, and I am a model of the same family. My independence is limited to that extent. While reading the documents I saw the scores of earlier auditors (3.6 and 3.8) in WORKFLOW.md before I wrote mine down. That may have pulled my numbers towards them.
