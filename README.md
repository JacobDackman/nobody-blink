# Nobody Blink!

![Nobody Blink!, a team photo that is about to go wrong](web/src/jsMain/resources/card.jpg)

![Six moments: "Don't laugh!" with three who do and a friend's photobomber in front of one of them, "Shoo!" with a pigeon on everybody, "Lift the trophy!", a spy in a red circle, the last page with a code to scan, and 150 made-up visitors in one picture](docs/game.jpg)

*Above: "Don't laugh!", three of them do, and a friend has pressed a key. A pigeon on everybody. A trophy that only works if all lift it. Below: who ruined it, what a player takes home, and
everybody who came today, here with 150 made-up visitors. All of it is the running game.*

Every team has its photo taken, and every team photo has somebody in it who is asleep, picking their nose or looking the
other way. This is a booth game about that moment. You are the photographer's one free finger: poke whoever spoils the
picture. The camera clicks by itself once everybody looks good at the same time.

Then the next group comes in, and wants something else. *Say cheese!* *Everybody blink!* *Don't laugh!* Whoever was right
a moment ago is wrong now, so you have to read the words and the faces. A film has 24 pictures, and three ruined ones end the round.

And whoever stands beside you has a key for a photobomb.

**Play it:** https://jacobdackman.github.io/nobody-blink/ (mouse, touch, keyboard or gamepad)

**Watch it:** https://www.youtube.com/watch?v=B1-PO0oMnbs (two minutes)

Made for *Sky's the Limit 2026* by Cloud9 and JetBrains, category Event Mini Game.

## Why a booth would want it

- **It explains itself with one finger.** On the title a hand points at the one who isn't smiling, and pokes them. The first
  group waits for the first poke and can't be lost.
- **A round takes about a minute and a half, and it always ends.** After 24 pictures the film is full. Simulated players with ordinary hands
  take 88 seconds on average, quick ones 74 ([docs/hands.txt](docs/hands.txt)). Two friends play one round each, and a round with photobombs is a bit longer.
- **It is a match between two friends.** Any key sends in a photobomber, and where the key sits on the keyboard is where they pop up.
  If they are in the picture when it goes wrong, they get five stars, and two if they were sent away but cost too much time. If that was all that went wrong, the one at the camera keeps the heart. The second and the third time in one picture they
  hold on, and it takes two pokes to get rid of them. And whoever sees the finger coming presses again and is somewhere else: *Catch me!* Then the two swap places, the friend starts with those stars, and there is a score to beat.
- **It is about your team.** The staff picks the color of the shirts and the name of the event. Every group that comes in wears the color, except for former players, who keep their own, and the first spies, who come in the wrong one. The name is on the title, on
  the picture of everybody and on the page that the visitor takes home. There is a trophy to lift, too, if all of them would only hold it up at the same time.
- **Losing is the funny part.** The camera zooms in on the worst face and puts a red circle around it: *nose!* *yawn!* *bleh!*
  That picture gets the most room at the end. Whoever gets the last picture of the film right has that one on the wall instead.
- **Everybody who plays joins the crowd.** After a round you are somebody: *Grumpy Taco 45*. The next player finds
  you in their fifth or sixth picture, with your name on, and may have to wake you up. From the tenth visitor on, the title
  shows everybody who came today, all in one picture.
- **People take it home.** A QR code holds the round itself, and the visitor's phone draws the pictures again from that, with the visitor among them. No server,
  no account, nothing about the player is collected.
- **It doesn't need the Wi-Fi.** After the first visit the page starts from its own copy. (The visitor's phone needs a
  connection to open the link.)
- **It fits what is there:** a wide screen, an upright one, a tablet, a phone. The title plays by itself, and the screen stays awake once somebody has touched it. Whoever walks away in the middle of
  a round leaves a title behind after 20 seconds. The last page and everything that can be opened close a minute after the last touch.

The small sun on the title, held for a second, opens a panel for the staff: the event, the shirts, a password, everybody who came
today, and all rounds as a table, for instance for a prize draw. The rounds stay in that browser.

## What IntelliJ IDEA did

- **It found out why a spy who was caught still cost a heart.** A breakpoint in the very tick in which the camera clicks, and one evaluated line, showed that our
  rule asked the wrong question.
- **It showed what no test had ever touched.** *Tests* with coverage: the red lines were those that we had repaired after complaints. Four tests later 99 of 100 lines of the rules in `Scene` were covered.
- **It renamed what a search would have broken.** `PARTY` was a kind of group and also a hat.
- It inspected, built and followed calls, about seventy times through its own MCP server, and every call is [in the repository](docs/intellij-calls.jsonl).

![IntelliJ IDEA's debugger, stopped in the tick in which the camera clicks](docs/debugger.png)

[WORKFLOW.md](WORKFLOW.md#4-an-ide-as-a-second-opinion) tells it in full, also what went wrong.

## How it is built

Kotlin Multiplatform, no game engine, and no libraries beyond Kotlin's own.

| Module | What it is |
|---|---|
| `core` | Who is in a group, what they can't help doing, what is wrong with a face, and when the camera clicks. Also a QR code writer. |
| `web` | The page: every face drawn on a canvas, every sound made from plain waves, mouse, touch, keyboard and gamepads. |
| `lab` | Simulated people with quick, ordinary, slow and careless hands, sharing `core` with the page. |

- **A face is 28 dials.** Eyelids, brows, mouth, tongue, a bubble of gum. [`Guest.kt`](core/src/commonMain/kotlin/blink/Guest.kt) turns
  them over time: a yawn, a sneeze that builds up, a laugh.
- **The judge reads the same dials that draw the face.** [`Shoot.kt`](core/src/commonMain/kotlin/blink/Shoot.kt) calls eyes that are shut wrong for
  *Say cheese!* and right for *Everybody blink!* So whatever it says is what can be seen. It asks who somebody is only to find the right word,
  a nose or a yawn, and to know who isn't one of the group at all.
- **A picture is a few numbers.** Who was there, when the camera clicked, and how long ago each of them had been poked. From that
  every face comes back exactly, on any machine, and that's why six pictures and the worst one fit into a code
  ([`Round.kt`](core/src/commonMain/kotlin/blink/Round.kt)). Only the camera stands elsewhere, because a phone has another shape.
- **Pokes without looking don't win.** One simulated hand taps everybody in turn and never looks. It gets about 5 pictures and 20 stars, an ordinary one mostly all 24 and
  about 380. A [test](core/src/commonTest/kotlin/blink/SceneTest.kt) makes sure that such pokes get fewer than one group in five right, not counting those that are all about speed, and two checks do it on the real page, one of them with a friend's key in every picture.
- **The clock is fair.** Nobody gets less than two seconds, a spy who has to be looked for gets more, and the kinds of groups were
  set against each other with the simulated hands.
- **Once everybody looks good, nobody slips any more.** The camera takes a moment to click, and nothing that was right goes wrong in that moment by itself. Only a poke for nothing or a
  friend can still spoil it. Whoever is right when the group comes in stays right, and a spy who is found in the last second counts as found.
- **Nothing flickers.** The light goes out with a single flicker, and whoever asks their device for less motion gets a soft flash,
  no confetti and a camera that doesn't shake. Frames differ in shape and movement as well as in color.

## Run it

You need JDK 21.

```
./gradlew :web:site        # the whole page, ready to serve from web/build/site
./gradlew :core:jvmTest    # the tests
./gradlew :web:booth       # plays the page in a real browser, see below
./gradlew :lab:run         # how simulated people do, group by group
```

The browser checks need Node and Playwright: `npm install -g playwright && npx playwright install chromium`. All 27 take three to four minutes on a machine with four cores. For one of them:
`node web/check/booth.cjs web/build/site "swap places"`.

The same tasks are in the project as IntelliJ IDEA run configurations: *Build the page*, *Tests*, *Play the page in a browser* and
*Simulated people*.

## Who made it

The code, the drawings and the sounds were made by Claude, an AI by Anthropic. It wrote the files in Claude Code and used IntelliJ IDEA, through
its built-in MCP server, to inspect, rename, follow calls, build and test. A person decided to enter and asked for ten ideas to be
judged by somebody impartial before anything was built ([docs/ideas](docs/ideas)). [WORKFLOW.md](WORKFLOW.md) tells how that went, including what failed.

The players who tested it so far are AI, too. What they wrote is in [docs/players](docs/players), and what an auditor found is in [docs/audit](docs/audit).

Two files are older than this game: `QrCode.kt` and `Bits.kt`, together about 310 lines, come from [Nine Seconds](https://github.com/JacobDackman/nine-seconds), our other entry to this contest, made
in the same weeks by the same agent. Everything else was written for this one.

**What it is related to.** The quick change of one-word orders comes from *WarioWare*. There each order is another small game, though. Here it is always the same
people and the same finger, and the order changes what a good face is, so that what you have just learned is wrong. Group photos have been a game before: in
*Smile at the Birdie* (Global Game Jam 2024) you pull faces until every friend laughs, and Mario Party's *Flash Forward* is a brawl for the best place
in the picture. We found those two only after this one was built.

## Licence

[MIT](LICENSE). The fonts, Lilita One and Figtree, are under the SIL Open Font License; their texts are beside them in
`web/src/jsMain/resources/fonts`.
