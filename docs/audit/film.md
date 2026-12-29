# Audit 1 of nobody-blink.mp4 (2:00.3, 1920x1080, build of 14:34)

Looked at: one frame a second for the whole film, denser strips where something is fast, single frames in the IDE part; sound measured on the finished file and on the maker's mix against the clean narration files; whole narration transcribed with small.en; claims compared with code, docs and the filming scripts. Tests: Gradle from a copy, green, 60 of 60 (the build cache supplied the result for identical sources). The 27 browser checks were counted, not run.

## Scores, the film alone

| Criterion | Score |
|---|---|
| Technological Implementation | 4.0 |
| Design | 4.5 |
| Potential Impact | 3.5 |
| Quality of the Idea | 4.0 |
| Presentation | 3.5 |
| Mean | 3.9 |

Presentation would be 4.0 to 4.5 with M1 and M2 repaired.

## What a stranger understands

- **After 15 s:** cartoon team photo, somebody spoils it, you poke them, the camera clicks by itself, it's for an event booth. Very good. Unclear: the first 2.5 s are a busy late-game picture (stranger, orange "again!", a missing person, a dying clock); the "one job" is named only at 0:08.5. The red circle with "nose!" at 0:04 rescues it.
- **After 30 s:** the order changes and with it what is right; 24 pictures, three hearts; odd special groups. Unclear: what green, white and orange corners mean (not needed).
- **After 60 s:** variety, funny losing, a second player who disturbs. Unclear: what the second player achieves. Nobody ever sees a ruined picture (M2). Also not said: how long a round takes.

## Claims

| Claim | Verdict |
|---|---|
| 24 pictures, 3 hearts | true (FILM, LIVES) |
| Camera clicks by itself | true |
| "The friend presses T" and a photobomber | **false as shown**, see M1 |
| Q, then P, photobomber changes sides | true and real |
| Five stars per ruined picture, swap places | true (SPOILS = 5), never shown |
| Wall of pictures, code, phone draws them again | true; both codes in the film can be read from a frame |
| Next player finds you | true (5th or 6th picture) |
| Title shows everybody who came | true from the 10th visitor, in rotation with the normal title |
| Staff picks shirts and event name | true, shirts shown being changed |
| No account, no server | true |
| Runs without Wi-Fi | true after the first visit; the film leaves that out |
| Mouse, touch, keyboard, gamepad | true |
| Debugger story | true to WORKFLOW.md and to the picture (pokes 5 ticks ago, 0.175, tick >= due). What was stopped is a test that replays the case, not the game; the tab says so. "One player" is an AI player, see S1 |
| Coverage story | true in substance. The picture shows the state after the repair (Scene 99%), so no untested line is seen. "By hand" is not what the documents say ("after complaints") |
| 49 tests that day, 60 now | true |
| 27 checks in a real browser | true, counted |
| Thousands of rounds | true: 4 hands x 300 alone + 18 pairs x 200 = 4,800 |
| "Simulated players, 200 rounds each" | only for the pairs; alone it is 300 each, which is also what WORKFLOW.md says |

## Rules

- Third party: only IntelliJ IDEA itself, which the contest is about. Tune and sounds are self-made, fonts OFL. No logos.
- Personal data: only the entrant's own GitHub address.
- Staged and disclosed: 150 visitors (on the picture and at the end), AI voice.
- Staged and **not** disclosed: the hand on the mouse and the friend are scripts (S1); one key press is shown as the cause of something it didn't cause (M1).
- Captions: all 31 match the spoken words, none cut off, the shortest stands 1.2 s for five words. Burned in and as .srt: uploading the .srt too would show them twice only if a viewer turns captions on.
- No unreadable text; the IDE close-ups are readable.
- Sound: -15.9 LUFS, peak below full scale, no clicks found. Longest stretches without voice: 0:27.9 to 0:42.3 (14.3 s), then 0:02.6 to 0:05.7 and 0:22.8 to 0:26.1.

## Findings

**M1 [must] 0:47.9 to 0:49.5, a wrong cause.** The photobomber comes up at 0:47.9, more than half a second before "The friend presses T" appears (0:48.5). It carries the label "stranger!", which the game shows only when it is NOT a friend (Screen.kt:223, Scene.invited == false). The key at 0:48.6 is refused by the game, because somebody is there already (Scene.nerve). So the central feature is demonstrated with the game's own passer-by and labelled as a key press. A careful viewer sees "stranger!" and the wrong order; a rules-minded one calls it fake. "Any key sends in a photobomber" is then said (0:49.2) while that figure is sinking away.
Fix: film the scene again with a seed or picture without a stranger, key first, then the figure, with the sentence on it.

**M2 [must] 0:47 to 0:58, the photobomb never works.** Both photobombs end in "Perfect! +8", and "Every picture they ruin is worth five stars" is spoken over "411 stars, The whole film!", a round in which nothing was ruined. The film sells a duel and shows only the friend failing. The game has the right picture: "5 for your friend!".
Fix: let the scene of M1 end with the ruined picture and put "Every picture they ruin..." on it. One new clip repairs M1 and M2.

**S1 [should] 1:56, end card, incomplete disclosure.** It names the voice and the visitors, but not that the mouse and the friend are played by a script, and "One player caught the spy in time" (1:26) sounds like a human tester; there were none (README: the players are AI).
Fix: "The narrator, the hand and the friend in this film are software. The 150 visitors were made up.", and "An AI test player caught the spy in time, and lost a heart anyway."

**S2 [should] 1:26 to 1:28, the picture contradicts the sentence.** "Lost a heart anyway" runs over a spy who is caught, with three full hearts and white frames, everything right.
Fix: a pill "Before the fix, this cost a heart", or cut to the debugger before "and lost".

**S3 [should] 1:43 to 1:46, coverage.** "Repaired by hand" is unclear, and odd after "Claude wrote it". The picture shows green bars, not what was missing.
Fix: say "That was exactly what we had repaired after complaints. Four tests later, 99 of 100 lines of the rules are covered." and hold the zoom on the Scene row (99%), which is on screen anyway.

**S4 [should] voice under the game's sounds.** Narration is 14 to 16 dB above the rest over the IDE, but only 1 to 3 dB at 0:26.1 ("Twenty-four pictures"), 0:47.1 to 0:51 ("Any key sends in", transcribed as "he key") and 1:05.8 to 1:09.4 ("And you join", heard as "When you join"); single bursts are louder than the voice by 3 to 5 dB at 0:01.1, 0:26.1, 0:52.9 and 1:17.
Fix: duck the game's sound (own) about 6 dB more than the band while somebody speaks.

**S5 [should] 1:58.3 to 2:00.3, the end.** The game's fanfare starts under the still end card, is among the loudest passages of the film (about -11 dB) and stops hard with the last frame; only the band is faded.
Fix: put the 1.6 s fade on the whole mix.

**S6 [should] 0:27.9 to 0:42.3, no words for 14 s, and the booth case is thin.** Nowhere does the film say how long a round is, the first question of anybody who runs a booth, or that the booth is Cloud9's.
Fix: one line there, "A round takes about a minute and a half", and "for a Cloud9 booth" instead of "for an event booth" at 0:07.

**S7 [should] 1:50 to 1:53.** "Thousands of rounds" is spoken while the pill says "200 rounds each".
Fix: pill "Simulated players, 4,800 rounds".

**T1 [taste] 1:01 to 1:08.** The phone says "You're Sleepy Taco 61"; the visitor who is then found is "Sleepy Pebble 93". With the same one, "finds you" would be proved.

**T2 [taste] 1:10 to 1:12.** The yellow pill covers the end of the game's "Touch to play!". Put it at the lower left.

**T3 [taste] 0:52.4 against 0:53.1.** The photobomber has changed sides and is gone before "One more key, and they are somewhere else" is said. Say it 0.8 s earlier, or press P later.

**T4 [taste] 1:16.** "Runs without Wi-Fi" is true once the page has been open. Put "after the first visit" in the video's description.

Something is left to change: M1 and M2 before publishing. Without them nothing breaks a rule outright, and S1 to S7 are small.

# Audit 2 of nobody-blink.mp4 (second cut, 2:06.9, build of 14:44)

Same method as report 1: contact sheets of every second, dense strips of the new scenes, narration transcribed, the voice compared with everything else in the mix, claims compared with code and documents. The unit tests were not run again.

## Earlier findings

| | State | What I saw or measured |
|---|---|---|
| M1 wrong cause | **fixed** | 0:50: key pill and photobomber come together, no "stranger!" label, spoken at the same time |
| M2 no photobomb works | **fixed** | 0:51 to 0:54: red circle "photobomb!", then the game's own "5 for your friend!" under the sentence about five stars |
| S1 disclosure | **fixed** | End card names script, AI voice and made-up visitors; "An AI test player" is spoken. How long it stands: see 3 |
| S2 spy picture | **fixed** | Red pill "Before the fix, this cost a heart" from 1:28 |
| S3 coverage | **partly** | "After complaints" is right and the row is marked, but the new number is too big a claim, see 1 |
| S4 voice under sounds | **fixed** | 0:26: 1 to 7 dB; the key scene: 1 to 12 dB; "And you join": 3 to 10 dB. Only a short burst at 1:18.4 still comes within 1 dB |
| S5 hard end | **fixed** | Falls evenly from -10 to -37 dB over the last 1.8 s |
| S6 silence, booth case | **fixed** | Longest stretch without voice now 7.6 s; round length (88 s in docs/hands.txt) and Cloud9 are spoken |
| S7 two numbers | **fixed** | "4,800 rounds" fits "thousands" and the code |
| T1 another visitor | **fixed** | Sleepy Taco 61 on the phone and in the next group |
| T2 pill over text | **fixed** | "Touch to play!" is free |
| T3 late sentence | **fixed** | "One more key" 0.3 s after the key |
| T4 Wi-Fi | **open** | Belongs in the video's description, which I can't see |

## As a judge who sees it once

After 15 s: what it is, for whom, what the finger does. After 30 s: the order changes what is right. After 60 s: a duel in which both sides can win, and how it goes on. The duel is now the strongest minute. The IDE part (1:21 to 1:53) tells one complete story, bug, breakpoint, number, cause, and can be read. Nothing looks staged without being named.

## Scores, the film alone

| Criterion | First cut | Now |
|---|---|---|
| Technological Implementation | 4.0 | 4.0 |
| Design | 4.5 | 4.5 |
| Potential Impact | 3.5 | 4.0 |
| Quality of the Idea | 4.0 | 4.0 |
| Presentation | 3.5 | 4.5 |
| Mean | 3.9 | 4.2 |

## Still worth changing

**1 [must] 1:49.1 to 1:52.9, a claim that isn't true as spoken.** "Four tests later, ninety-nine of a hundred lines are covered." That is the class Scene only. All of core was 95 (WORKFLOW.md) or 96 (this very screenshot), and the rows around the marked one say 72, 89 and 94%. A technical judge sees the contradiction in the same frame.
Fix: two or three words, "ninety-nine of a hundred lines **of the rules** are covered", as in the README, in voice and caption.

**2 [should] 0:08.5, two sentences without a breath, two captions at once.** The new title line is longer and its file runs to 0:08.88, while the next begins at 0:08.50. The words themselves just miss each other (about 0.05 s apart), but it sounds like one sentence; the burned-in caption changes late, and cues 2 and 3 in the .srt overlap by 0.38 s, so a player shows both.
Fix: start the title line 0.3 s earlier and "Somebody is always asleep" 0.2 s later.

**3 [should] 2:03 to 2:06.9, the disclosure can't be read in time.** 28 words in small type stand 3.9 s, beside address and code.
Fix: hold the card 2 to 3 s longer (the film stays far under 3 minutes), or shorten to "Real game, played by a script. AI voice. The 150 visitors are made up."

**4 [taste] 1:21.5, "Claude".** The clean file is right (recognised with 0.97), in the mix it is heard as "Flawed" each time. The bed isn't too loud there (about 20 dB below); the loud end of the kiosk scene stops 0.15 s before the word. The caption shows the name, so nobody is lost.
Fix: begin the line 0.3 s later, or turn it round: "It was written in Kotlin by Claude, an AI agent, ..."

**5 [taste] 0:07.** "For **the** Cloud9 booth" can sound like a commission. "For **a** Cloud9 booth" is the contest's own wording.

**6 [taste] 0:58.7.** Right after the ruined picture the page says "411 stars, The whole film!" and nothing about the friend. A round in which the friend earned something shows "Your friend starts with 5".

One [must] (a few words) and two [should] are left. After that I would publish; nothing else needs a change.

