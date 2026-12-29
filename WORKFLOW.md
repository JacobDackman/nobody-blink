# How Nobody Blink! was made

One AI agent, an IDE without a window, a person who wanted ten ideas judged before one was built, auditors who gave it 3.6 and 3.8 out of 5, and players who
are AI, too.

**In short**

- Ten ideas were written down and scored by three judges who hadn't made any of them, under a rule that was fixed before the first
  score. Then the winner was built, and nothing else.
- The first version was a wrong game: hold a button, wait, let go. Ninety minutes later the button was gone and you poked.
- Simulated hands play hundreds of rounds in a few seconds. They found a spy who came back when poked twice.
- Players kept beating the game in a way we hadn't meant: *tap whoever has no frame, never mind the words.* We had put the frames there to help.
- An auditor found what all of our tests had missed: one tap by somebody passing by froze the booth. The next one found that a friend's key made the player immortal.
- IntelliJ IDEA found code that nobody used, renamed what a search and replace would have broken, showed which rules no test had ever touched, and once broke something itself by being exact.

| Who | What they did |
|---|---|
| **Claude Code** (Claude Opus 5.6) | Rules, code, drawings, sounds, tests |
| **IntelliJ IDEA 2026.3.2**, open-source build | Inspections, call trees, renames, imports, builds and test runs, through its built-in MCP server. Test coverage in its window |
| **Four simulated hands** the agent wrote | Play 300 rounds each, and say how long a round is and which group is too hard |
| **Fresh AI players**, three at a time | Play from the screen alone and say where it is unclear, unfair or dull |
| **Independent AI auditors**, a new one each time | Read and play everything, with the contest's criteria in hand, and write down what is wrong or not true |
| **A person** | Decides to enter, and to have the ideas judged by somebody impartial before one is built |

## 1. Ten ideas, and judges who hadn't made them

The person who entered asked for ten concepts, an impartial ranking, and an honest answer. So the rule came first, in writing: an
idea is out if two of three judges doubt that it can be finished in twelve days, if a newcomer's first minute scores under 3.5, or if
it isn't among the five best on the contest's own criteria. Among those that are left, the one that fits best with what
people play now wins.

An agent that wasn't told about any game wrote nine of the ten. The tenth was a game we had already finished, under a neutral name. Three
other agents scored all ten alone, each in a different order. Four passed. The photo won, by a tie-break: 3.90 against 3.77 for the first
minute. All three judges guessed which idea was the finished game, so that one wasn't judged blind. It was too far from the gate for that to matter.
The rule, the nine ideas and their scores are in [docs/ideas](docs/ideas).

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

`lab` plays whole rounds with hands that are quick, ordinary, slow, or blind: they react late and tap next to somebody, and the blind one pokes
everybody in turn without looking. The result says how long a round is and how often each kind of group goes wrong ([docs/hands.txt](docs/hands.txt)).

- **It sets the length of a round.** An ordinary hand needs 98 seconds, a quick one 84 for the whole film. At a booth that is the number that matters.
- **It finds what is unfair.** When spies and pies came in, the hand poked the spy, saw them still there a moment later, and poked again. The second poke called the spy back.
- **It makes the groups alike.** At first a round was easy for ten pictures and then a wall. The table by kind of group showed that some kinds, such as hide and seek, went wrong
  much more often than others. So each kind has a pace of its own now.
- **It keeps blind luck out.** Whoever taps without looking gets 5 pictures and 19 stars, an ordinary hand mostly all 24 and more than 300.

A hand like that isn't a person. It says what is possible, not what is clear. It knows at once who the spy is, and it taps faster than anybody who has to look first. The table said that a
sleeping giant was fair with 1.3 seconds for five pokes. A player said that it wasn't, and the player was right.

## 4. An IDE as a second opinion

The agent worked in a Linux container without a screen. IntelliJ IDEA runs there too:

```
idea mcpServer --port=64342 --invocation-mode=direct --project=nobody-blink
```

The agent wrote the files itself. It asked the IDE after a stretch of work, for what an IDE knows better than somebody who reads text:

- **What is left over?** An unused `copy()`, three unused colors, a variable set to a value that nobody reads.
  Out they went, in [`321ea5a`](https://github.com/JacobDackman/nobody-blink/commit/321ea5a). Later a loop that never used its number.
- **Is that name still right?** `PARTY` was the number of the group that is too shy to come in, and also a party hat. The IDE changed the
  group into `WALLFLOWERS`, five places in two files, and left `Top.PARTY`, the hat, alone. A search and replace takes both. Later a group with one baby had
  grown into three kinds of giants, and `baby` became `giant`, ten places in six files.
- **When it was too exact.** A film has a number of pictures, and we called it `ROLL`. There was a `ROLL` already, for how far a head is tilted, and in the drawing code the compiler now
  took one for the other. We asked the IDE to rename the new one to `FILM`. It did, faithfully, in 21 places in four files, and some of those meant a head. An IDE
  renames what the code means, not what we meant, so those went back by hand.
- **Who else calls this?** `Scene.touch` is where every finger, key and test meets the rules, and the call tree shows that the title uses the same way in as the game.
  Before `cast` got a new argument, the team's color, its callers were the list of what had to follow. When two friends could swap places, the tree of `Game.swap` showed that button, keyboard and gamepad
  all go through one function, so none of them can forget to.
- **What would somebody else see who opens this?** Once the IDE underlined half of `lab` in red, although Gradle built it without a word. The project didn't say which Java
  it is for. [`.idea/misc.xml`](.idea/misc.xml) says it now.
- **What does no test ever touch?** *Tests* with coverage, in the IDE's window: 93 of 100 lines of `core`, but only 87 in `Scene`, where the rules are. Red were a pigeon that is sent away
  halfway and turns around in the air, a poke for the one in front that means the one behind, and the words that count how many pokes are missing. All of that had been repaired after
  complaints, and nothing would have noticed if it broke again. Four tests later it is 95, and 99 in `Scene`. They found no mistake this time. What is still red belongs to the page, and the browser checks play that.
- **Imports, builds and tests**, the tests through the run configuration that is in `.idea`, beside the ones for the page, the browser checks and the simulated people.

Hints that are left are matters of taste, such as taking a loop variable apart, and we like it better whole.

![The project in the IDE's window, on a pretend screen: everything that calls `Scene.touch`, and the tests.](docs/intellij.png)

![Coverage of the tests, class by class.](docs/coverage.png)

All calls to the server are in [docs/intellij-calls.jsonl](docs/intellij-calls.jsonl), the failed ones too, with long answers cut at 4,000 characters. The first is an hour younger than the first commit. What was done in the window isn't in there.
Most of the failed ones are the agent guessing the name of a setting. When files change behind the IDE's back it can answer about the past. Once it didn't know a function that was half an hour old, and once it inspected a
version of a file that no longer existed. So: build *in the IDE*, then ask, and start it again if the lines it quotes aren't yours. The last pass over the finished code found one `!!` that a repair had made pointless.

## 5. Players who know nothing

Ten rounds, each with three new ones: at a computer, on a phone, and one who plays both of two friends at the same computer. They got a screen and a finger and no explanation.
Their grades and complaints, and what came of each, are in [docs/players](docs/players).

**The hint that pointed at the wrong one.** On the title a hand pokes somebody who then looks good. It stayed there. Newcomers saw a hand on a face and
poked that face, the only one that was fine, and it got cross. Now the hand points first and pokes later.

**The help that became the game.** To show that a face was fine, the camera drew a green frame around it, as cameras do. Round 6 put it best: never mind the
headline, tap whoever has no frame. They were right, and it worked in every group. We had written a game about reading faces and then
printed the answers on top. Now only a poke earns a frame, except in the first three pictures, where the frames still show how it works. In a group that is asked to look silly or serious or asleep, half of them do
it already, and nobody tells you who. In every round one or two try to win without reading. In round 10 that got them through four pictures, and then everybody was angry.

**The friend.** The second player had a key and nothing to win. In round 6 they had so much power that the first one lost every heart to them. So a ruined picture cost nothing any more, and in round 9 two friends
found out what that means: *the friend's key saves the enemy's hearts.* Now it is worth something. A ruined picture gives the friend five stars, the two swap places, and the friend starts with them. That was still
only half of it: in round 10 the friend was paid for mistakes that weren't theirs. Now they have to be in the picture when it goes wrong.

**Pigeons.** When a test failed after all that, the test was right and the game wrong: whoever got poked while a pigeon sat on them went back to where they
had started from. No player had written that down.

**The frame that was taken back.** In round 10 two of three had everybody right, saw all frames turn white, and lost the picture because somebody slipped before the camera clicked. *If all the frames are white, take the photo.*
Now nobody slips any more from the moment when all look good.

**The second picture.** For nine rounds the game began with two pictures that both wanted a smile, and players said that it began slowly. Now the second one wants something else,
and *Everybody blink!* in a game called *Nobody Blink!* is where they find out what the words are for.

**What this can't tell.** Every look cost the AI players half a second, and apart from that the clock stood still while they were thinking. They heard no sound. So they say whether it is clear, not
whether it is too fast or too loud. For eight rounds their last game was less fun to them than their first minute: in rounds 7 and 8 whoever poked gave it 2.6 to 3.0, against 3.4 to 4.3 for the beginning. The friend gave 2.4 and 3.7.
After the first audit, with a film that ends, a score to beat, a trophy and fairer groups, whoever plays alone gives the last game 4.0 to 4.4. Two friends still like the
beginning better. Those are two rounds with three AI players each. Only people can say, and none has played it yet.

## 6. Auditors who don't like us

After eight rounds of players, 31 tests and 18 checks in a browser we thought that it was good. Then a fresh agent got the code, the page and the contest's criteria, and the order to find what is wrong. It gave 3.6 out of 5. The worst of its
list:

- One tap, and then nobody: the first group waits for ever, and the booth stands still. None of our checks had ever walked away in the first picture.
- The staff could name the event, and the name was on none of the pictures.
- The verdict said *Point for your friend!*, and the heart was gone all the same.
- The friend's keys turned the last page before the player had seen it.
- The score to beat lay on top of the words that say how to start.
- Somebody good went on and on, with no end to look forward to and a queue behind them.
- This page said things that we couldn't prove, for example how often a simulated hand had failed.

All of that is repaired, and the checks in the browser now look for all but the last. Working through the list brought the best things in the game, too: a film with 24 pictures and a last one, stars for three perfect pictures in a row,
the trophy, the team's shirts, and two friends who swap places.

The second auditor, also a fresh one, gave 3.8. The [report](docs/audit/report-2.md) is here as it was written. What hurt most:

- One key per picture made the player immortal. Two rounds of tapping blindly filled the whole film twice. We had only ever tested blind tapping *alone*.
- The button for the photobomb was invisible for a while and still took clicks, so a click on the stranger did nothing. Our checks poke faces, and the button lay over the shirt.
- An enlarged photo and the staff's panel stayed open for ever. Again somebody had walked away, and again we hadn't.
- The writer of QR codes had no test, and a change of the rules would have redrawn every link that somebody had taken home.
- Fourteen sentences in this file, the README and the ideas were wrong, or right only under a condition that we didn't mention. *"This entry sells honesty; a judge who finds one false detail doubts the rest."* They are corrected.

What became of each point is in [docs/audit](docs/audit).

## 7. Playing the page the way a booth does

[`web/check/booth.cjs`](web/check/booth.cjs) opens the built page in a real browser and goes through what happens at a booth, in 25 checks: a whole film, a round with nothing but a keyboard, one
with a gamepad, two friends who swap places, a phone that opens the code, no network, no sound, no storage, somebody who leaves in the middle, and nine sizes of screen where no word may lie on a face or on another word. It found that short rubs did nothing to a pie. It also
plays blind, five games, because what the simulation says about luck has to be true on the page as well. There it was a bit luckier, 4 to 11 pictures.

## 8. What we would do again

1. Write down how the winner is chosen before anybody scores.
2. Ask the judges what would kill the idea, and test that first.
3. Throw the first version away while it is young. Ninety minutes was cheap.
4. Watch how players win. When they win without playing the game, the game is telling them too much.
5. Let the IDE look at code that the agent believes is finished, check what it renamed, and look at what is red before writing another test.
6. Ask somebody who gains nothing from being nice, before we like it too much.
7. When a test fails after a change of the rules, find out which of the two is wrong.
