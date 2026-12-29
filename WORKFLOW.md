# How Nobody Blink! was made

One AI agent, an IDE without a window, a person who wanted ten ideas judged before one was built, and eight rounds of players who are AI, too.

**In short**

- Ten ideas were written down and scored by three judges who hadn't made any of them, under a rule that was fixed before the first
  score. Then the winner was built, and nothing else.
- The first version could be played within half an hour, and it was the wrong game: hold a button, wait, let go. Ninety minutes later the button was gone
  and you poked.
- Simulated hands played hundreds of rounds after every change of the rules. They found a spy who came back when they were poked twice.
- Players kept beating the game in a way we hadn't meant: *tap whoever has no frame, never mind the words.* We had put the frames there to help.
- IntelliJ IDEA read the finished code four times: unused things out, two names changed in every place at once, and one name left alone that a
  search and replace would have broken.

| Who | What they did |
|---|---|
| **Claude Code** (Claude Opus 5.6) | Rules, code, drawings, sounds, tests |
| **IntelliJ IDEA 2026.3.2**, open-source build | Inspections, call tree, renames, imports, builds and test runs, through its built-in MCP server |
| **Four simulated hands** the agent wrote | Play 300 rounds each, and say how long a round is and which group is too hard |
| **Fresh AI players**, three at a time | Play from the screen alone and say where it is unclear, unfair or dull |
| **A person** | Decides to enter, and to have the ideas judged by somebody impartial before one is built |

## 1. Ten ideas, and judges who hadn't made them

The person who entered asked for ten concepts, an impartial ranking, and an honest answer. So the rule came first, in writing: an
idea is out if two of three judges doubt that it can be finished in twelve days, if a newcomer's first minute scores under 3.5, or if
it isn't among the five best on the contest's own criteria. Among those that are left, the one that fits best with what
people play now wins.

An agent that wasn't told about any game wrote nine of the ten. The tenth was a game we had already finished, under a neutral name. Three
other agents scored all ten alone, each in a different order. Four passed. The photo won, by a tie-break: 3.90 against 3.77 for the first
minute. All three judges guessed which idea was the finished game, so that one wasn't judged blind. It was too far from the gate for that to matter.

They also said what would kill the photo: faces that aren't funny when they freeze, and *waiting* as the best way to play.

## 2. The game that waited

![Above, the first version: hold the button and let go at the right moment. Below, what it became: poke whoever spoils the picture.](docs/before-and-after.jpg)

*Above: hold, wait for the moment, let go. Below: poke, and the camera clicks by itself.*

The first version did what the idea said. You hold the shutter, everybody smiles and slips, and you let go when all look good at once. It had the
fault that the judges had named: the clever thing to do was nothing, until it was time.

So the button went. Now everybody already looks wrong, you poke them right, one by one, and each of them slips back sooner
or later. The camera clicks as soon as all look good together. Waiting became the thing that loses.

A new question came with it: if a poke helps, why not poke everybody, always? So whoever is fine doesn't want to be poked and gets cross, and the
words on top change what fine means. Somebody asleep is wrong for *Say cheese!* and right for *Everybody blink!*

## 3. Simulated hands

`lab` plays whole rounds with hands that are quick, ordinary, slow, or blind: it reacts late, taps next to somebody, and the blind one pokes
everybody in turn without looking. 300 rounds each take a few seconds, and the result says how long a round is and how often each group
goes wrong ([docs/hands.txt](docs/hands.txt)).

- **It sets the length of a round.** An ordinary hand needs about a minute and a half. At a booth that is the number that matters.
- **It finds what is unfair.** When spies and pies came in, the simulated hands failed the new groups one time in eight. The hand had poked the spy, had
  seen them still there a moment later, and poked again. The second poke called the spy back.
- **It keeps blind luck out.** Whoever taps without looking gets about 5 groups, an ordinary hand 21. A test makes sure of it.

A hand like that isn't a person. It says what is possible, not what is clear.

## 4. An IDE as a second opinion

The agent worked in a Linux container without a screen. IntelliJ IDEA runs there too:

```
idea mcpServer --port=64342 --invocation-mode=direct --project=nobody-blink
```

The agent wrote the files itself and asked the IDE at the end of a stretch of work, when it believed that the code was finished:

- **What is left over?** An unused `copy()`, three unused colors, a variable set to a value that nobody reads, and hints.
  All of the first kind went, in [`321ea5a`](https://github.com/JacobDackman/nobody-blink/commit/321ea5a).
- **Is that name still right?** `PARTY` was the number of the group that is too shy to come in, and also a party hat. The IDE changed the
  group into `WALLFLOWERS`, five places in two files, and left `Top.PARTY`, the hat, alone. A search and replace takes both. Later a group with one baby had
  grown into three kinds of giants, and `baby` became `giant`, ten places in six files.
- **Who else calls this?** `Scene.touch` is where every finger, key and test meets the rules. The call tree shows both ways that the page gets
  there, and that the title uses the same one as the game.
- **Imports**, `optimize_imports` for the whole project at once.
- **Builds and tests**, through the run configurations that are in `.idea`: *Build the page*, *Tests*, *Play the page in a browser*, *Simulated
  people*.

On the finished code it had two hints left. One was good, and [`visitors()`](web/src/jsMain/kotlin/blink/web/Book.kt) is shorter to read since then. The other
wants a loop variable taken apart, and we like it better whole.

![The project in the IDE's window, on a pretend screen: everything that calls `Scene.touch`, and the tests.](docs/intellij.png)

All calls are in [docs/intellij-calls.jsonl](docs/intellij-calls.jsonl), the failed ones too. Most of those are the agent guessing the name of a
setting. When files change behind the IDE's back it can answer about the past, so: build *in the IDE*, then inspect.

## 5. Players who know nothing

Eight rounds, each with three new ones: at a computer, on a phone, and one who plays both of two friends at the same computer. They got a screen and a finger and no explanation.
Their grades and complaints, and what came of each, are in [docs/players](docs/players).

**The hint that pointed at the wrong one.** On the title a hand pokes somebody who then looks good. It stayed there. Newcomers saw a hand on a face and
poked that face, the only one that was fine, and it got cross. Now the hand points first and pokes later.

**The help that became the game.** To show that a face was fine, the camera drew a green frame around it, as cameras do. Round 6 put it best: never mind the
headline, tap whoever has no frame. They were right, and it worked in every group. We had written a game about reading faces and then
printed the answers on top. Now only a poke earns a frame. In a group that is asked to look silly or serious or asleep, half of them do
it already, and nobody tells you who. The grade for *clear* went up with it, from 3.8 to 4.2, because now the words matter.

**The friend.** The second player had a key and nothing to win. In round 6 they had so much power that the first one lost every heart to them.
Now a spoiled picture is a point for the friend and costs the other one nothing.

**Pigeons.** When a test failed after all that, the test was right and the game wrong: whoever got poked while a pigeon sat on them went back to where they
had started from. No player had written that down.

**What this can't tell.** Every look cost the AI players half a second, and apart from that the clock stood still while they were thinking. They heard no sound. So they say whether it is clear, not
whether it is too fast or too loud. Their last game is less fun to them than their first minute, 2.6 to 3.0 against about 4 in the last two rounds, and eight rounds of repairs didn't change that
much. We think that a joke at a booth may be like that. Only people can say, and none has played it yet.

## 6. Playing the page the way a booth does

[`web/check/booth.cjs`](web/check/booth.cjs) opens the built page in a real browser and goes through what happens at a booth: a whole round with a finger, one
with a gamepad, two friends, a phone that scans the code, no network, no sound, no storage, a page left alone, nine sizes of screen with
nothing on top of anything else. It found that short rubs did nothing to a pie. It also plays blind, five rounds, because what the simulation says
about luck has to be true on the page as well.

## 7. What we would do again

1. Write down how the winner is chosen before anybody scores.
2. Ask the judges what would kill the idea, and test that first.
3. Throw the first version away while it is an hour old.
4. Watch how players win. When they win without playing the game, the game is telling them too much.
5. Let the IDE look at code that the agent believes is finished.
6. When a test fails after a change of the rules, find out which of the two is wrong.
