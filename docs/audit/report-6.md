# Audit 6 of "Nobody Blink!" (commit 988906a)

## 1. Scores

| Criterion | Score | Why |
|---|---|---|
| Technological implementation | 4.3 | One rule engine shared by page, tests and simulation. 60 unit tests and 26 browser checks, all green here. The debugger story is a real find, but the logged IDE use is modest: 70 calls, 36 of them inspections. |
| Design | 3.9 | Clear after one poke, funny when frozen, and it recovers from being abandoned. The newest part, the friend's dodge, is broken on upright screens. |
| Potential impact | 3.6 | The booth's needs are thought through, but no human has played it. The link to esports is shirts, a trophy and an event name. |
| Quality of the idea | 3.9 | "The order changes what a good face is" is fresh, on top of WarioWare and whack-a-mole. The README says so itself. |
| Presentation | 4.2 | Strong pictures and unusually honest text. WORKFLOW.md is long. This judges repository and text only, not the missing film. |

**Average today: 3.98. With a good film and point 1 repaired: about 4.05** (Presentation 4.4, Design 4.0).

## 2. What is wrong, worst first

### 1. [must] On upright screens, clean taps on a friend who has just dodged count for nobody

After a dodge, `Screen.hit` (web/.../Screen.kt:542) throws away every tap near the *old* place for half a second. It does so before it looks at where the photobomber is *now*. The dead zone is 1.35 face radii to each side and reaches down to the floor. On an upright screen the neighbouring place lies inside it. So the player taps the visible face under *Catch me!*, and nothing happens. The camera clicks 0.65 seconds after the dodge, which leaves about 0.15 seconds in which a tap can work.

**Measured on the page as delivered.** Everybody looks good, the friend presses the on-screen button and presses it again to dodge. The player makes one tap on the middle of the visible face, 0.30 to 0.40 seconds after the dodge:

| Screen | Picture ruined although the tap was on the face |
|---|---|
| 1080x1920 | 23 of 45 |
| 820x1180 | 25 of 45 |
| 1280x720 | 1 of 45 |

With keys, and only dodges to a neighbouring place, 16 of 16 taps failed at 390x844 and 16 of 16 at 360x640. At 0.53 seconds all of them counted. On a touch screen the button only uses the three left places (`PLACES - 2` in Input.kt), so neighbours are common. Phones up to 700 pixels wide have no button, so there it takes a keyboard. The one miss at 1280x720 is probably the very large guest: in a separate run with keys, neighbour dodges in front of that guest failed on wide screens, too.

**To reproduce:** window 820x1180, reach picture 2 or later, make everybody look good, press Q, then E half a second later. Click the face at once.

**Why nobody saw it.** Round 14 had nobody on an upright screen. The new browser check covers pokes at a guest behind the friend, not at the friend. `lab` knows no screen, so its "1.9 pictures" doesn't hold there.

**Sentences it makes untrue on upright screens:**
- WORKFLOW.md, section 6: the swallowed pokes are told as repaired. That is true for guests and not for the photobomber.
- docs/players/README.md, round 14, "After a dodge I had no chance": answered with "a bit more time to follow".

**A repair I tried** in a copy of the built page: before the half-second rule, return the photobomber if the tap is within their reach and closer to the new place than to the old one. Then 120 of 120 taps counted on the same three screens, and the four browser checks about the friend stayed green. It needs a check of its own at an upright size. Run all 26 again after it.

### 2. [taste] A friend who presses only once scores, and is then forgotten

Since the last commit it takes two presses to be a friend (`Game.friend`). If one press ruins a picture, the page says "★ 5 for your friend!" and "Player 2: ★ 5". The last page then says "Next, please!", without a swap or a word about the five stars. I reproduced this. It is the price of the repair for somebody alone who tries a key, and that case is probably more common. The README promises the swap without this condition.

### 3. [taste] One number in docs/audit/README.md is out of date

The fourth report's row A2 says that a friend ruins "up to 2.9" pictures against an ordinary hand and is paid for "up to 2.8 more", with a link to hands.txt. That file now says 2.745 and 2.715.

### 4. [taste] An error when two events arrive in the same frame

If one tap brings in the next group and another arrives before the next frame, the old positions are used with the new group, and `Scene.way` throws `IndexOutOfBoundsException`. This happened once in 6,150 random inputs with several in one frame, and never in 5,850 with one per frame. The game went on. At worst one poke is lost.

**Nothing qualifies as [worth it].**

## 3. The two changes you asked about

- **Which figure a click counts for.** Right for guests. In well over 1,000 sampled faces, at the middle and at four points around it, on a wide screen and a phone, the tap went to the guest under it. A handful of points at the edge of a face, or in *Closer!*, went to a neighbour. It is wrong for the photobomber after a dodge, see point 1.
- **The dodge.** The rules in `Scene` are sound, and the history told in WORKFLOW.md is true: I set `CATCH` to 30, 36 and 39 and got 7.1, 4.5 and 1.9 ruined pictures. On wide screens it works. The fault is only in how the page reads the tap.

## 4. What held

- `docs/hands.txt` comes out identical, byte for byte. The page built from the source is identical to the one I was given.
- All 26 browser checks passed in 3:46, which fits "three to four minutes". They cover walking away, no network, no storage, gamepads, a keyboard alone, the swap and nine screen sizes.
- Confirmed: 28 dials, 70 IDE calls, the commit times in the table, the first IDE call an hour after the first commit, the renames, about 310 older lines, 88 and 74 seconds, 5 pictures and 20 stars for blind tapping, and the comparisons of grades in docs/players. The debugger picture shows the values that the text quotes.
- In real time at 1280x720 it ran at 60 frames a second here.

## 5. Is anything left for an AI agent alone?

One thing: point 1. It is a few lines and one check, and it matters because the match between two friends is the main selling point and an upright touch screen is a normal booth screen. It protects the Design score more than it raises it. After that the list of [must] and [worth it] is empty, and I see nothing else an agent alone could do that would raise the scores noticeably. More rules, groups or text would not. What could still move them needs people: the film, and a few real pairs playing it, best on the screen the booth would use.

## 6. What I ran, and what I couldn't check

**Ran:** unit tests without the cache, `lab`, a rebuild of the page, all 26 browser checks, my own scripts for dodges, tap targets, random input and a friend with one key, and one 70-second game against the real clock with a scripted mouse and friend. That script knew who was wrong, so it says nothing about how hard the game is.

**Not checked:** sound, real touch screens and gamepads, Safari and Firefox, scanning the code with a phone, the public links, and people. My random-input run with changing window sizes was cut off by its time limit, so I make no claim from it. What can't be proven from the repository: the first auditor's 3.6, the grades before round 9, and the date of the ideas. The documents say so for the most part.

**Independence:** no project notes reached me. I am from the same model family as the author. I wrote my scores before opening docs/audit, but WORKFLOW.md, which I had to read first, names the earlier ones (3.6 to 4.0), so mine may be pulled towards them.
