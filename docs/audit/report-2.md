# Audit 2 of "Nobody Blink!" (commit 6f4d47f)

Method: I built the repository, and its page is byte for byte the one in the folder I was given. I ran the unit tests, `:lab:run` (its output equals docs/hands.txt exactly) and 7 of the 22 browser checks one by one: all green. I played with my own driver, partly by eye. Whole rounds were played by a bot that reacts 420 to 600 ms late, and I looked at its pictures: solo with a mouse at 1280x720, two friends who swap, iPhone 13, 1080x1920 touch, keyboard only, staff panel at 1920x1080, and the page behind the code on three devices. Pictures are in a folder outside.
Not checked: sound, a real touch screen, a real gamepad, real people, Safari and Firefox, the live links, and whether the IDE log is complete.

## 1. Scores, as a busy judge would give them

| Criterion | Score | Why |
|---|---|---|
| Technological implementation | 3.9 | Clean three-module Kotlin with one rule engine shared by page, tests and simulation, no libraries, 34 tests and 22 browser checks. The JetBrains use is real and logged, but thin: 55 calls, 10 of them failed, about 3 minutes of IDE time in total, in a few bursts, 17 of them single-file inspections, 15 of those within 17 seconds. No debugger, profiler or coverage. One real input bug (B1) and an untested QR writer. |
| Design | 4.1 | Understood in one poke, funny faces, readable at all sizes, attract mode, album, code to take home. Against it: with a friend the hearts mean nothing (B2), the wide last page wastes nearly half its area, late pictures are crowded. |
| Potential impact | 3.4 | Booth needs are thought through (offline, staff panel, crowd picture, table). But no human has played it, and the link to esports is shirts, headsets and a trophy. |
| Quality of the idea | 4.0 | "The order changes what a good face is" is fresh and funny. The base is still WarioWare plus whack-a-mole, and the README says so. |
| Presentation | 3.6 | README and WORKFLOW are honest and well written, but the README holds a single picture, and that is a title drawing, not the game. Judged as if a decent film existed. Without a film and a live page: about 2.8. |

**Average 3.8** (about 3.6 as it stands today). These are judgments, not measurements.

*[Left out here: a guess at the chances of winning.]*

## 2. Playing it

**Good:** the first 10 seconds work without a word. The second picture teaches the game. Pigeons, pies, trophy, dark and "wait!" are funny as still pictures. Phone and upright screen look designed, not adapted. The code on the last page decodes from a screenshot, and the phone page is right on all three devices, with the event's name. The crowd picture with 150 visitors is the best picture in the project, and nobody will see it.

**B1. Clicks on the stranger are swallowed, and can turn into a photobomb.** While the photobomber stands on the right, `#bomb.aside{opacity:0}` (style.css:99) makes the purple button invisible, but it still takes clicks. Seen in picture 7 at 1280x720: a click on the stranger's body at (1174, 650) did nothing, he stayed (st0-078.jpg; the button covers x 899 to 1254, y 602 to 700). If the click comes just after he has gone, it presses the button. In one solo round of mine without any friend the last page said "1 ruined: your friend starts with ★ 5" and "Swap places!". This click is the likely cause; I didn't catch the moment itself. The browser checks poke only the middle of faces, so they can't see it.

**B2. One key per picture makes you immortal.** `sabotaged = meddled && ...` (Game.kt:212): if a friend came up at any time in a picture, a failure costs no heart, even if the photobomber was long gone. Measured in the page, two rounds each:

| | without a key | with one key at the start of each picture |
|---|---|---|
| slow player (one poke in 650 ms, 600 ms late) | 16 and 16 pictures, 160 and 172 stars | **24 and 24, "The whole film!"**, 198 and 202 stars |
| blind tapping, never looking | 9 and 8 pictures, 73 and 56 stars | **24 and 24, "The whole film!"**, 118 and 110 stars |

Two ordinary friends lost no heart at all in the first film (9 pictures ruined), and both reached picture 24. So a match has no danger and always lasts two full films, about 110 to 150 seconds each: some four to five minutes per pair, not a minute and a half. A single player with one hand on the space bar gets a better place in "Best today", which the staff may use for prizes.

**B3. An enlarged photo stays for ever.** Tap a photo on the last page and walk away: the album ends after a minute, but the photo stays on top of the title and the demonstration. Still there after more than six minutes (b-280.jpg). `Game.home()` never clears `data-page`. The same goes for the staff panel and the password box, which any visitor opens with one tap on the sun. So "whoever walks away leaves a title" isn't true there.

**B4. The last page ends after 60 seconds even while somebody uses it.** `since > AWAY` (Game.kt:295) counts from the start of the page. I pressed "Not me!" at second 58 and was on the title 2.5 seconds later. Whoever is just scanning the code loses it.

**B5. The same special group twice in a row.** "Find the spy!" was picture 14 and 15 in one game. `deal` (Cast.kt:97) shuffles again after seven, and nothing stops the first of the new pack from being the last of the old: about one game in seven that gets that far. The phone player of round 9 complained about exactly this ("in game 2 it came twice in a row and took two hearts"). It is missing from the table of what was repaired.

**B6. Words and pictures in the way**
- The counter for the giant ("4 more!") lies under the ring at 1280x720 when the giant is tall (kb-288.jpg): Screen.kt:256 draws the word, line 257 draws the ring over it.
- Keyboard only, two rows: the keys 2 and 4 of the back row lie on the faces of the front row, so "2" looks like the face that is 1 (kb-295.jpg). The yellow arrow disappears behind the headline, on the title too.
- On the upright touch screen the friend is told "Your key picks the spot". There is no key, and the place is random (up1.jpg).
- The wide last page: when two lines stand on top, the six small photos lose heads, the ring around the culprit is cut off at the edge, "★ 4" lies on his face, and the area around the button is empty (a2.jpg).
- The hand on the title covers part of "Poke somebody to start!" on every shape of screen.

**B7. The phone page says "You're Sleepy Pebble 29!" and never shows Sleepy Pebble 29.** The poster has seven pictures, none of the visitor (poster-up.jpg). That figure is the reason to keep it.

**B8. Staff panel.** Enter doesn't open the password box, Escape doesn't close it, and there is no way out except "Open" with a wrong password. A password typed with a space at the end is stored without it and then refused. "Everybody today" shows six invented people when nobody has played.

**Fair or not:** late pictures with six or seven people, a pigeon and a stranger are lost more by crowding than by mistakes, but the clock is acceptable. Between two friends the score is balanced; the missing risk (B2) is the problem, not the balance.

## 3. Claims against the evidence

**Not true (1 to 3), or true only under a condition the reader isn't told (4 to 6)**
1. WORKFLOW:98 "once it didn't know a function that was an hour old". The function is `Game.swap`. The failed lookup is at 08:43:15, and the commit at 08:06:27 doesn't contain it: 37 minutes at most.
2. WORKFLOW:119 "For eight rounds the game began with two pictures that both wanted a smile". Nine: commit 6171a65, which round 9 played, still has it (Cast.kt:124 there), and the round 9 reports complain about it.
3. README:26 "Both are on every picture, from the screen at the booth to the phone at home". The photos on the last page don't carry the event's name, the poster carries it once, and the group of former players keeps its own shirts (`fill`; the test `theTeamWearsItsColor` leaves that group out).
4. README:22 "A round takes about a minute and a half": true for one player, not for the match between friends that the next point sells (B2).
5. README:61 "Pokes without looking don't win": not with a friend's key. Blind tapping filled the whole film twice out of twice. True for one hand alone.
6. README:37 "Whoever walks away in the middle of a round leaves a title behind after 20 seconds" is true, but B3 breaks what a reader takes from it.

**Misleading or incomplete**
7. WORKFLOW:97 "All calls are in [the log]". Long answers are cut at 4,000 characters, which isn't said, and the first call is at 05:08, an hour after the first commit. Say so.
8. WORKFLOW:76 and lesson 5 ("Let the IDE look at code that the agent believes is finished"). The last logged call is at 08:46:35. The last commit is at 09:21 and changes 11 Kotlin files (138 lines in, 74 out). The code you hand in has no logged inspection.
9. WORKFLOW:123 "2.6 to 3.0" leaves out the friend's grades (2.4 and 3.7) without saying so.
10. WORKFLOW:139 "the checks in the browser now look for exactly these": not for the last one on the list (claims that can't be proven).
11. WORKFLOW:152 "while it is an hour old" against "ninety minutes" above. The commits say 90.
12. docs/ideas "What was decided before anything was built, on December 28": the file entered the repository at 09:21 on December 29, with the last commit. Probably true, but the history can't show it. The same goes for "the rule was fixed before the first score".
13. docs/ideas hides the tenth idea's scores. If its contest score was above 3.61, Buffet Run wasn't among the five highest and "four passed" would be wrong. One sentence can settle that.
14. README:59 "every face comes back exactly": the faces yes, but people stand elsewhere on another shape of screen. A round 9 player wrote "the photos on the last page aren't the photos I took".

**Not provable from the repository:** the 3.6 (no audit report is there), the judges' and players' grades before round 9, IntelliJ version 2026.3.2, the `ROLL` rename having hit places where a head was meant (the log shows 21 places in 4 files and no damage), the pigeon test story, "nobody has said since then that the words don't matter".

**Checked and true:** 98 and 85 seconds, 23 and 5 pictures, 313 and 19 stars; 22 checks, nine screens, 31 tests and 18 checks at the time; 28 dials; five places in two files and ten in six; unused `copy()`, three colors, the redundant value; `lab` in red; most failed calls are a wrong setting; four ideas through the gate by the printed numbers; the gap of 0.07; all sums I redid in docs/players; the single flicker; the tag in picture five or six; offline use is covered by a check, which I read but didn't run.

## 4. The code, read as a JetBrains engineer

**Good:** small files, immutable data where it counts, `core` free of the browser, tests that check behavior (every picture can be won, blind pokes fail, one damaged character is found), errors in a frame don't kill the loop.

**Weak**
- **QrCode.kt (276 lines) has no test.** The checks read the code from localStorage, never from the drawn picture. If the writer breaks, everything stays green and the souvenir is dead.
- **No test pins the format of a round.** 6f4d47f changed who comes in for picture 2 and left `VERSION = 2` (Round.kt:96). After release such a change would silently redraw every saved link with other people, or fail with an index error in `Screen.page`, which catches nothing.
- **Comments that are no longer true:** Cast.kt:112 and 119 ("the first two groups"), Round.kt:45 ("one star ..., two in a perfect picture": there are bonuses and gifts now), Shoot.kt:91 ("with a head turned after whoever has just come up": it isn't), Picture.kt:163 ("the six best pictures": it takes the last six, Round.kt:114), Screen.kt:685 ("every group's best picture").
- QrCode.kt:7 speaks of "a run" that leaves "without any network". The file came complete in the second commit and never changed. It reads as if taken from the earlier finished game. I can't prove that; if it was, say so in the README, because readers will assume that all of it was written for this contest.
- **Screen.kt is 821 lines** and does drawing, hit testing, dragging, texts, album and phone page. `live()` alone is 76 lines with a chain of six `else if` for the hand.
- Dead branch: `Size.MIDDLE` in `look()` (Look.kt:57) is never passed.
- Many lines over 180 characters: 15 in Screen.kt, 18 in booth.cjs. style.css sets the same `h1` rules several times and uses the odd `#event+h1:not(.x):is(.demo *)`.
- `:web:booth` fails with "Cannot find module 'playwright'" unless NODE_PATH points to a global install. The README names the need but not the command, and no version is pinned.
- No CI. Nothing in the public repository shows that it builds.
- `prefers-reduced-motion` is read in Kotlin only; the CSS pulses go on.

No secrets, no local paths, no logos found.

## 5. The list, by how much it raises the chance

1. **[must] [owner] The film.** Show in the first 10 seconds: poke, wrong face, zoom, "nose!". Then the friend, the crowd picture, the phone, and 20 seconds of IntelliJ.
2. **[must] Pictures of the game in the README.** One strip right under the title: *Don't laugh!*, *Shoo!*, the trophy, a zoomed culprit, the last page, the 150 visitors. Many judges will see nothing else. Today there is one title drawing.
3. **[must] [owner] Page and repository live**, then open every link and scan the code from a real screen.
4. **[must] B2: give hearts a meaning with a friend.** Repair in Game.kt:212: the first three pictures that a friend ruins are free, after that each costs a heart as well. That keeps the rule "it is always the friend's", limits the match, and ends the trick with the space bar. Add a check: blind tapping plus one key per picture must not fill the film. Then correct README:22 and 61.
5. **[must] B1:** `#bomb.aside{opacity:0;pointer-events:none}`, and the same for `.back`. Add a check that clicks the stranger's body, not his face.
6. **[must] B3 and B4:** in `Game.home()` (or on `News.HOME`) remove `data-page` for `large`; close `ask`, `staff` and `crowd` after a minute without input; count `AWAY` from the last touch or key instead of from the start of the page.
7. **[must] Correct sentences 1 to 6 in section 3**, and 7, 8 and 11. This entry sells honesty; a judge who finds one false detail doubts the rest.
8. **[worth it] A last pass in the IDE on the final code, logged**, and one deeper use that shows in the story: coverage of `core` from the *Tests* configuration, the debugger stopped in `Scene.touch`, or a profiler run of `lab`. Tell what it found, also if it is nothing. This is the first tie-breaker and the entry's weakest point there.
9. **[worth it] [people] Five to ten real people for ten minutes each.** Write down where they hesitate, one quote each, and two numbers (pictures reached, "again?"). It lifts impact and the workflow story more than anything an AI can add.
10. **[worth it] Put the first audit's report, and this one, into docs/audit.** It proves the 3.6, and "we published what the auditor wrote" is the strongest scene for the bonus.
11. **[worth it] B7: the visitor on the poster**, at the lower left beside the stars, waving. `figure(...)` exists already.
12. **[worth it] The crowd in public:** show "Everybody today" in the title's rotation (`SHOW`, Game.kt), from about ten visitors on. It is the best reason to play, and it is behind a password now.
13. **[worth it] The wide last page:** button into the right column or beside the stars, photos down to the bottom, `contain` instead of `cover` for small photos, star and ring kept inside.
14. **[worth it] B5:** in `deal`, if the first card of a new pack equals the last of the old one, swap it with the next. Add a test over 200 seeds that no special group follows itself.
15. **[worth it] Two tests:** a drawn QR code read back (a small reader in the test, or known modules for a fixed text), and one fixed code of a round with its expected flaws, so that a forgotten `VERSION` fails. Catch errors in `Screen.page`.
16. **[worth it] B6:** draw the meter before the word (swap lines 256 and 257); put the back row's keys above the heads; on screens without a mouse say "Pop up late!" instead of "Your key picks the spot".
17. **[worth it] GitHub Actions** with `:core:jvmTest` and `:web:site`, and a badge. In the README: `npm install -g playwright && npx playwright install chromium`, and how to set NODE_PATH.
18. **[worth it] The five outdated comments** in section 4, and one sentence on the origin of QrCode.kt if it is older. **[owner]** knows.
19. **[worth it] B8:** a form around the password so that Enter works, a "Back" button, and `trim()` on both sides.
20. **[taste]** Split Screen.kt (hands and hits, album, phone page), drop `Size.MIDDLE`, break the longest lines, a CSS block for reduced motion.
21. **[taste]** On the title let the hand come from the side, so that it never covers the line that says how to start.
22. **[taste]** Keep the six pictures with the most stars instead of the last six, so that the trophy and the ghost are more often on the poster.

**Where nothing is left, in my judgment:** the idea itself, the drawing style, the first 30 seconds, the number of kinds of groups (don't add more), offline use, the licence and the fonts. After 4 to 7 the remaining gain lies almost entirely in film, pictures, real people and the IDE story, not in the game.

## 6. What reached me without asking

I opened no memory, notes or other project folders. Automatically I had: the task text, the name of my working folder ("blink"), general notes about the machine and its tools, and the attribution text for commits, whose session link is the same one that appears in this repository's commits. That suggests that I run inside the same project as the author, and I am a model of the same family. My independence is limited to that extent. HOW.md was named in the task; I read it and listed that folder's first files, but opened no other players' pictures or reports there.
The repository is unchanged (`git status` is clean; only ignored build folders were written).
