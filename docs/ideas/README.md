# The ideas

What was decided before anything was built, on December 28, 2026. The files were kept outside this repository until the ninth round of players, so its history can't prove the date.

## The rule, written before the ideas and before the scores

- **The ideas.** Nine come from an agent that gets the contest's category, its criteria and some research on what people play now. It isn't told that a
  game exists. The tenth is a game we had already finished, in the same form and length and under a neutral name.
- **The judges.** Three agents who hadn't written any of them. Each gets all ten in another order and scores alone, from 1 to 5: the
  contest's five criteria, how much fun it is for somebody who plays it for the first time without an explanation, and how well it fits what is popular now. And: can it be finished and tested in twelve days?
- **The gate.** An idea stays in if at least two judges say that it can be finished in time, if the first-time fun is 3.5 or more, and if its contest score is one of
  the five highest.
- **The winner.** Among those, the one that fits best with what is popular. Less than 0.2 apart is a tie, and then first-time fun decides.

## The result

Averages of the three judges.

| Idea | Contest score | First-time fun | Fits trends | Can be built in time | Through the gate |
|---|---|---|---|---|---|
| Group Photo | 3.97 | 3.90 | 4.37 | 3 of 3 | yes |
| Horse Halves | 3.81 | 3.77 | 4.30 | 3 of 3 | yes |
| Buffet Run | 3.61 | 4.10 | 4.13 | 2 of 3 | yes |
| Odd Waiter | 3.68 | 3.27 | 4.03 | 3 of 3 | no |
| Tablecloth | 3.39 | 3.53 | 3.97 | 3 of 3 | no |
| Pier Shove | 3.86 | 3.63 | 3.90 | 3 of 3 | yes |
| You Cut | 3.46 | 3.63 | 3.77 | 3 of 3 | no |
| Giraffe Taxi | 3.29 | 3.60 | 3.57 | 3 of 3 | no |
| Plug It | 3.30 | 3.53 | 3.37 | 3 of 3 | no |

Group Photo and Horse Halves are 0.07 apart on trends, so first-time fun decided. All three judges would have put their own money on Group Photo, too.

The tenth, our finished game, didn't pass the gate. It is public under its own name, so its row isn't printed here. All three judges guessed which one it was, from
the name of a folder and from messages they had been shown, so it wasn't judged blind. It would have needed 0.9 more on first-time fun, and it
wasn't among the five highest contest scores either, so the four that passed would have passed without it.

The judges are AI, and all of the same family.

## The nine ideas, as the judges read them

### Plug It
**What you see and do:** A cartoon submarine cutaway fills the screen. A leak bursts, marked F. Hold F and an octopus arm plugs it. Another opens at J, then W, then P. Let go and water pours in. Keep the crew dry until the submarine surfaces. On phones, hold the leaks directly.
**How a round goes:** Ninety seconds. One leak becomes eight, further apart, sometimes swapping places. It ends at the surface or underwater. Alone you use ten fingers, then an elbow. With others, everyone reaches across the same keyboard.
**Why a booth wants it:** Tangled hands are visible from the aisle, and the rising water shows the danger. Someone in the queue can lend a finger.
**What's new, and the closest existing games:** Finger-twister games exist, including Fingle on tablets and small keyboard versions. The shared flood and strangers joining mid-round are new.
**Hard part and main risk:** A generator that models hand reach, so each pattern is awkward but possible, plus live water simulation. Many laptop keyboards miss certain key combinations. The game must test the keyboard first and avoid those sets. Judges watching only video need to see hands and screen together.

### Group Photo
**What you see and do:** Through a camera viewfinder, two odd creatures blink, yawn and look away. Press one button to take the photo. It freezes, prints, and red circles mark every closed eye and picked nose. The goal is one picture where everybody looks good.
**How a round goes:** Two minutes, six photos: a couple first, finally a wedding party of twelve with a dog and a bored child. The album closes the round. Alone you fight the habits of the group. With two, the second player is a guest who secretly spoils pictures by pulling faces.
**Why a booth wants it:** Bystanders wait for the same moment and shout "now". Bad photos are the funny result. The idle screen shows the day's worst pictures.
**What's new, and the closest existing games:** Camera games such as Pokémon Snap and timing microgames such as WarioWare are related. Timing many overlapping habits, with a ruined picture as the punchline, is less common.
**Hard part and main risk:** Procedural faces, and a scheduler guaranteeing rare good moments without obvious repetition. The scoring must agree with what people see. If the faces aren't funny when frozen, nothing else saves it.

### Tablecloth
**What you see and do:** A table is laid with one cup. Swipe sideways to yank the cloth away. The cup spins, wobbles and stays. Next comes a teapot, then a tower of glasses. Pull too slowly and everything travels to the floor.
**How a round goes:** Eight tables in about two minutes, with three breakages allowed. Later tables have a sloshing soup bowl, a cat walking across, or a passing train, so when you pull matters as well as how. Alone you try to clear all eight. With others, the last player adds one object to your table.
**Why a booth wants it:** People know the trick and think they could do it. Each attempt has a pause, a yank and a result, so passers-by catch a complete moment.
**What's new, and the closest existing games:** Tablecloth tricks have appeared as small minigames and phone games. Setting the table for the next person, and moving hazards, are the additions.
**Hard part and main risk:** Friction and stacking physics that stay stable at high speed, with cloth that drags believably. If the fastest swipe always wins, the game is finished after three tables, so timing must matter early.

### Giraffe Taxi
**What you see and do:** A small taxi drives by itself with a giraffe's neck sticking out of the roof. A low bridge approaches. Hold one button to duck; release and the neck whips upright. Eat leaves, miss bridges, reach the airport.
**How a round goes:** Ninety seconds. First come trees and one bridge, then washing lines, signs and tunnels with gaps. Whatever you hit stays on the neck: shirts, a lamp, a nest. The extra weight changes how it swings. Four hard bumps end the trip. Alone the taxi drives itself. With two, one person drives and one ducks.
**Why a booth wants it:** One still picture explains the problem, and the next bridge is always visible. The queue sees the collision coming.
**What's new, and the closest existing games:** Underneath it is an obstacle runner, related to Flappy Bird and wobbly driving games. The delayed neck, the growing pile and the split driver are the differences.
**Hard part and main risk:** A jointed neck that whips about yet stays predictable, plus collected objects that hang and swing. Too much wobble feels unfair; too little leaves a plain runner.

### Horse Halves
**What you see and do:** Two people share a pantomime horse costume in a show-jumping ring. One key makes the front half jump, another the back half. The horse trots by itself. Get both halves over the first fence.
**How a round goes:** Two minutes, one course. Low fences come first, then doubles, a ditch and a table to run along. Mistakes stretch and tear the cloth. When it splits, two embarrassed people run off in their underwear. Alone you play one half with each hand. With two, each person owns a half and blames the other.
**Why a booth wants it:** Two strangers can play together after one fence. Everyone sees whose half was late. The course length is fixed.
**What's new, and the closest existing games:** Phogs, Heave Ho and Octodad share the clumsy-body comedy, and rhythm runners share the jumping. One button per half of a costume, with visible tearing, is a narrower and quicker version.
**Hard part and main risk:** Soft-body cloth between two physical characters, tearing in different places, while jumps stay reliable. Alone it may become a plain two-button rhythm exercise, so solo falls must be as funny as shared ones.

### You Cut
**What you see and do:** A lumpy cake turns slowly under a blade between you and a greedy monster. Tap to cut. The monster always takes the bigger piece. You eat what's left, so cut it exactly in half.
**How a round goes:** Two minutes, eight foods. A round cake is easy; then come a fish, a pretzel with holes and a jelly that wobbles. Scales show 49 to 51 after each cut. You win if your total fills your plate. With two players, one cuts and the other has three seconds to choose, then they swap.
**Why a booth wants it:** Spectators judge the pieces by eye and shout "left". The rule is familiar from sharing food at home. Rounds have a fixed length.
**What's new, and the closest existing games:** Fruit Ninja and cut-in-half web games cover the slicing. The "I cut, you choose" rule, which makes both cutting and choosing a contest, is the difference.
**Hard part and main risk:** Exact cutting and area measurement for irregular shapes with holes, followed by believable falling pieces. Slicing games are common on web portals, so it could look like another at first glance.

### Pier Shove
**What you see and do:** Twelve penguins queue on a narrow pier, with a player at each end. Hold a button to lean back, release to shove. The push travels visibly from penguin to penguin and knocks your rival into the water.
**How a round goes:** Best of three, about ninety seconds. Two shoves can meet midway and cancel, or squeeze a penguin into the air. Later queues include a heavy walrus that slows the push and a nervous one that panics. Alone you climb a ladder of five rivals. With two, it is head to head.
**Why a booth wants it:** It is about a queue, for people in one. The travelling shove gives spectators a second of waiting before each result. Winner stays on, so staff needn't organise turns.
**What's new, and the closest existing games:** Sumo party games and tug-of-war minigames are close. Fighting only through a delayed wave in a crowd is unusual, as far as I know.
**Hard part and main risk:** A chain of balancing characters that carries, reflects and combines pushes consistently, plus rivals that read the wave. If players can't see why they lost, it becomes button mashing.

### Odd Waiter
**What you see and do:** Thirty identical waiters wander a ballroom. One was steered by the previous visitor. Tap the waiter you suspect; three guesses. Then you're the hidden one: steal five cakes while walking like everyone else.
**How a round goes:** Twenty-five seconds hunting, forty hiding, then a short replay with your route revealed. A guard watches while you hide and closes in if you move oddly. Your recording goes to the next visitor. The first player of the day hunts recordings we supply. With two, one hides while the other searches live.
**Why a booth wants it:** The queue searches too, over the player's shoulder. Each visitor leaves something for the next, so quiet hours still work.
**What's new, and the closest existing games:** SpyParty and Hidden in Plain Sight already use a human among computer characters. Passing the role down the queue is the main addition.
**Hard part and main risk:** Crowd behaviour convincing enough to hide in, and a guard that measures how a path differs from the crowd. It is slower to understand than one-button games. If people stand still, hunting becomes guesswork, so stealing must force movement.

### Buffet Run
**What you see and do:** You're a raccoon with a plate at a hotel buffet. Steer past the food and each dish lands on your plate. The pile sways when you turn. Get it out of the door before the cook catches you.
**How a round goes:** Three trips, about two minutes. Leave with four cakes, or go back for the turkey. The taller the pile, the slower you turn and the more cooks wake up. Dropped food trips cooks, and you. Alone you beat the day's tallest plate. With two, raccoons bump each other and grab spills.
**Why a booth wants it:** The pile's height shows progress and danger at once. Spectators argue for leaving or for one more dish. The tallest plate gives the next person a target.
**What's new, and the closest existing games:** Stacking phone games, Overcooked-style kitchens and steal-and-escape Roblox games are close. The loot being your balance problem and your weapon is the twist.
**Hard part and main risk:** A tall, swaying stack that topples piece by piece, with cooks finding paths around spills. It has the most parts of all, so twelve days is tight.
