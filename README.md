# Nobody Blink!

![Nobody Blink!, a team photo that is about to go wrong](web/src/jsMain/resources/card.jpg)

Every team has its photo taken, and every team photo has somebody in it who is asleep, picking their nose or looking the
other way. This is a booth game about that moment. You are the photographer's one free finger: poke whoever spoils the
picture. The camera clicks by itself once everybody looks good at the same time.

Then the next group comes in, and wants something else. *Say cheese!* *Everybody blink!* *Don't laugh!* Whoever was right
a moment ago is wrong now, so you have to read the words and the faces. Three ruined pictures and the round is over.

And whoever stands beside you has a key for a photobomb.

**Play it:** https://jacobdackman.github.io/nobody-blink/ (mouse, touch, keyboard or gamepad)

Made for *Sky's the Limit 2026* by Cloud9 and JetBrains, category Event Mini Game.

## Why a booth would want it

- **It explains itself with one finger.** On the title a hand points at the one who isn't smiling, and pokes them. The first
  group waits for the first poke and can't be lost.
- **A round takes about a minute and a half.** That is what simulated players with ordinary hands need
  ([docs/hands.txt](docs/hands.txt)). There is less and less time, so every round ends, and the next person in the queue is up.
- **The queue plays, too.** Any key sends in a friend's photobomber, and where the key sits on the keyboard is where they pop up.
  What only the friend has spoiled is a point for them and costs no heart.
- **Losing is the funny part.** The camera zooms in on the worst face and puts a red circle around it: *nose!* *pigeon!* *nobody!*
  That picture gets the most room at the end.
- **Everybody who plays joins the crowd.** After a round you are somebody: *Grumpy Taco*, number 45. The next players will find
  you in one of their groups, with your name on, and will have to wake you up. By the evening the staff has a picture
  of everybody who came today.
- **People take it home.** A QR code holds the round itself, and the visitor's phone draws all its pictures again from that. No server,
  no account, nothing about the player is collected.
- **It doesn't need the Wi-Fi.** After the first visit the page starts from its own copy. (The visitor's phone needs a
  connection to open the link.)
- **It fits what is there:** a wide screen, an upright one, a tablet, a phone. The title plays by itself, and a
  minute after the last touch it is back.

The small sun on the title opens a panel for the staff. There they put the event's name on every picture, set a password, show
everybody who came today, and save all rounds as a table, for instance for a prize draw. The rounds stay in that browser.

## How it is built

Kotlin Multiplatform, no game engine, and no libraries beyond Kotlin's own.

| Module | What it is |
|---|---|
| `core` | Who is in a group, what they can't help doing, what is wrong with a face, and when the camera clicks. Also a QR code writer. |
| `web` | The page: every face drawn on a canvas, every sound made from plain waves, mouse, touch, keyboard and gamepads. |
| `lab` | Simulated people with quick, ordinary, slow and careless hands, sharing `core` with the page. |

- **A face is 29 dials.** Eyelids, brows, mouth, tongue, a bubble of gum. [`Guest.kt`](core/src/commonMain/kotlin/blink/Guest.kt) turns
  them over time: a yawn, a sneeze that builds up, a laugh.
- **The judge looks at the face, not at the plan.** [`Shoot.kt`](core/src/commonMain/kotlin/blink/Shoot.kt) reads those dials the way
  everybody looks at a picture. Eyes shut is wrong for *Say cheese!* and right for *Everybody blink!*, so whatever it
  says is what can be seen.
- **A picture is a few numbers.** Who was there, when the camera clicked, and how long ago each of them had been poked. From that
  every face comes back exactly, on any machine, and that's why six pictures and the worst one fit into a code
  ([`Round.kt`](core/src/commonMain/kotlin/blink/Round.kt)).
- **Pokes without looking don't win.** One simulated hand taps everybody in turn and never looks. It gets about 5 groups, an ordinary one 21.
  A test makes sure that it stays that way, and a check does the same on the real page.
- **Nothing flickers.** The light goes out with a single flicker, and whoever asks their device for less motion gets a soft flash,
  no confetti and a camera that doesn't shake. Frames differ in shape and movement as well as in color.

## Run it

You need JDK 21.

```
./gradlew :web:site        # the whole page, ready to serve from web/build/site
./gradlew :core:jvmTest    # the tests
./gradlew :web:booth       # plays the page in a real browser (needs Node and Playwright)
./gradlew :lab:run         # how simulated people do, group by group
```

The same tasks are in the project as IntelliJ IDEA run configurations: *Build the page*, *Tests*, *Play the page in a browser* and
*Simulated people*.

## Who made it

The code, the drawings and the sounds were made by Claude, an AI by Anthropic. It wrote the files in Claude Code and used IntelliJ IDEA, through
its built-in MCP server, to inspect, rename, build and test. A person decided to enter and asked for ten ideas to be
judged by somebody impartial before anything was built. [WORKFLOW.md](WORKFLOW.md) tells how that went, including what failed.

The players who tested it so far are AI, too. What they wrote is in [docs/players](docs/players).

Group photos have been a game before: in *Smile at the Birdie* (Global Game Jam 2024) you pull faces until every friend laughs, and
Mario Party's *Flash Forward* is a brawl for the best place in the picture. We found both only after this one was built. Here the
photographer is a finger, everybody falls back into their habits, and what counts as a good face changes with every group.

## Licence

[MIT](LICENSE). The fonts, Lilita One and Figtree, are under the SIL Open Font License; their texts are beside them in
`web/src/jsMain/resources/fonts`.
