package blink

/** What somebody can't help doing, and how long a poke keeps them from it, in seconds. */
private class Slot(val habit: Habit?, val hears: Double, val warms: Double, val holds: Double, val call: Call = Call.CHEESE, val need: Int = 1)

private val EASY = Slot(null, 0.04, 0.13, 3.6)
private val SLEEPY = Slot(Habit.BLINK, 0.04, 0.13, 2.6, need = 2)
private val SLOW = Slot(Habit.SLOW, 0.55, 0.3, 3.2)
private val SNEEZER = Slot(Habit.SNEEZE, 0.04, 0.13, 2.2)
private val CHEWER = Slot(Habit.GUM, 0.04, 0.13, 2.9)
private val PICKER = Slot(Habit.NOSE, 0.04, 0.16, 2.5)
private val YAWNER = Slot(Habit.YAWN, 0.04, 0.16, 1.7)
private val DREAMER = Slot(Habit.DREAM, 0.12, 0.16, 2.6)
private val TALKER = Slot(Habit.TALK, 0.04, 0.13, 1.6)
private val TEASER = Slot(Habit.TONGUE, 0.04, 0.13, 2.4)
private val HIDER = Slot(Habit.HOP, 0.04, 0.16, 2.2)
private val RUNNER = Slot(Habit.RUN, 0.05, 0.42, 2.2)

/** Shy. Has to be fetched, and then stays for a while. */
private val SHY = Slot(Habit.RUN, 0.0, 0.1, 5.0)

/** Very large, and it takes many pokes. */
private val LARGE = listOf(Habit.CRY, Habit.BLINK, Habit.GUM).map { Slot(it, 0.0, 0.15, 5.0, need = 5) }
/** Doesn't belong here, and has to go. */
private val SPY = Slot(Habit.SPY, 0.0, 0.1, 99.0)
private val CLOWN = Slot(null, 0.03, 0.12, 2.3, Call.SILLY)
private val SLEEPER = Slot(null, 0.03, 0.12, 2.1, Call.NAP)
private val GIGGLER = Slot(null, 0.03, 0.12, 2.2, Call.SERIOUS)
private val DANCER = Slot(null, 0.02, 0.08, 2.3, Call.FREEZE)
private val LIFTER = Slot(null, 0.03, 0.14, 2.6, Call.LIFT)

/** The more of them, the higher they have to jump to meet in the air. */
private fun jumpers(n: Int) = Slot(null, 0.02, 0.0, 0.6 + 0.35 * n, Call.JUMP).let { one -> List(n) { one } }

/** All kinds of trouble, in no order. */
private val TROUBLE = listOf(SLEEPY, SLOW, SNEEZER, CHEWER, PICKER, YAWNER, DREAMER, TALKER, TEASER, RUNNER)

/** Those whose trouble anybody sees at once. */
private val FIRST = listOf(SNEEZER, PICKER, TEASER, CHEWER)

/** Somebody from [TROUBLE], and nobody twice in a group. */
private val ANY = Slot(null, 0.0, 0.0, 0.0)

/** How many of the last players stand in the group that is made of them. */
const val CROWD = 6

/** Groups that are something else altogether. */
enum class Special {
    /** Made of those who played last. */
    REUNION,

    /** One very large baby that cries, sleeps or chews gum. */
    NURSERY,

    /** Everybody stands around at the edge, too shy to come into the picture. */
    WALLFLOWERS,

    /** A flock of pigeons, and somebody behind them. */
    PARK,

    /** Somebody in the picture isn't one of them. */
    SPY,

    /** Everybody has a pie in the face. */
    PIES,

    /** They have won something, and it's heavy. */
    TROPHY,

    /** The last picture, with as many as fit in. */
    FINALE,
}

/** So many pictures are on a roll of film, and then it's over, however good somebody is. */
const val FILM = 24

private val PACK = Special.entries - Special.FINALE

/**
 * Two of these, then an ordinary group. Each game has them in an order of its own, and all of them before one comes again.
 * Whoever played last wants to be found, so that group is one of the first two, and the trophy comes soon after.
 */
private fun special(seed: Int, n: Int): Special? {
    if (n == FILM - 1) return Special.FINALE
    if (n < 4 || n % 3 == 0) return null
    val rng = Rng(seed * 13 + 1)
    val first = pack(PACK, seed * 7 + 3, 0).filter { it != Special.REUNION && it != Special.TROPHY }.toMutableList()
    first.add(rng.below(2), Special.REUNION)
    first.add(2 + rng.below(2), Special.TROPHY)
    return deal(first, seed * 7 + 3, before(n))
}

/** How many of them came before this one. */
private fun before(n: Int) = (n - 4) / 3 * 2 + (n - 4) % 3

/** All the [cards] in the order they come in for the [round]th time. */
private fun <T> pack(cards: List<T>, seed: Int, round: Int): List<T> {
    val rest = cards.toMutableList()
    val shuffle = Rng(seed xor (round * 7919 + 77))
    return List(cards.size) { shuffle.pick(rest).also { rest -= it } }
}

/** The [n]th card. The [first] pack is in order already, and then it is shuffled again each time all of them have been dealt. Nothing comes twice in a row. */
private fun <T> deal(first: List<T>, seed: Int, n: Int): T {
    var order = first
    for (round in 1..n / first.size) {
        val next = pack(first, seed, round)
        order = if (next[0] == order.last()) listOf(next[1], next[0]) + next.drop(2) else next
    }
    return order[n % first.size]
}

val Group.giant get() = special == Special.NURSERY
val Group.shy get() = special == Special.WALLFLOWERS
val Group.flock get() = special == Special.PARK
val Group.messy get() = special == Special.PIES

/** On a stage, with lights, in front of a lot of people. */
val Group.hall get() = special == Special.TROPHY || special == Special.FINALE

/** The kinds of groups there are after the first two. */
private enum class Kind { JUMP, HIDE, SILLY, NAP, SERIOUS, FREEZE }

/** The most who fit into a picture. */
const val MOST = 7

/**
 * Who comes in for picture [n]. The same numbers always bring the same people. The first two groups are easy in every
 * game, then the order changes from game to game, and there is always more trouble than before.
 */
private fun slots(seed: Int, n: Int, special: Special?): List<Slot> {
    if (n == 0) return listOf(EASY, Rng(seed * 11 + 5).pick(FIRST))
    if (n == 2) return listOf(ANY, EASY, ANY)
    // How far beyond the first few.
    val late = (n - 5).coerceAtLeast(0)
    fun some(slot: Slot) = List(if (n == 1) 3 else minOf(4 + late / 4, 6)) { slot }
    return when (special) {
        Special.NURSERY -> listOf(deal(pack(LARGE, seed * 3 + 2, 0), seed * 3 + 2, before(n) / PACK.size))
        Special.WALLFLOWERS -> List(minOf(3 + n / 7, 4)) { SHY }
        Special.PARK -> List(5) { EASY }
        Special.PIES -> List(minOf(3 + n / 8, 4)) { EASY }
        // Anywhere among them.
        Special.SPY -> List(minOf(5 + late / 5, MOST)) { EASY }.toMutableList().also { it[Rng(seed * 17 + n).below(it.size)] = SPY }
        Special.TROPHY -> List(minOf(4 + late / 5, 6)) { LIFTER }
        // As many as there is room for, and of each of them anything can be expected.
        Special.FINALE -> listOf(EASY) + List(MOST - 1) { ANY }
        // Six people of whom anything can be expected.
        Special.REUNION -> listOf(HIDER, EASY, ANY, ANY, ANY, ANY)
        null -> when (kind(seed, n)) {
            Kind.JUMP -> jumpers(minOf(3 + late / 5, 5))
            Kind.SILLY -> some(CLOWN)
            Kind.NAP -> some(SLEEPER)
            Kind.SERIOUS -> some(GIGGLER)
            Kind.FREEZE -> some(DANCER)
            Kind.HIDE -> listOf(HIDER, EASY, ANY, SLEEPY) + List(minOf(late / 4, MOST - 4)) { ANY }
        }
    }
}

/** Groups where the words on top say at once what to do. */
private val PLAIN = setOf(Kind.NAP, Kind.SILLY, Kind.SERIOUS)

/** What the group is about, if it isn't special. The first of them is the second picture, where somebody finds out what the words on top are for. */
private fun kind(seed: Int, n: Int): Kind {
    val order = pack(Kind.entries, seed, 0)
    val first = order.first { it in PLAIN }
    return deal(listOf(first) + (order - first), seed, ordinary(n))
}

private val SAME = setOf(Call.SILLY, Call.NAP, Call.SERIOUS, Call.FREEZE, Call.LIFT)

/** How many groups of the usual kinds came before this one. They are 1, 3, 6, 9 and so on. */
private fun ordinary(n: Int) = n / 3

private val TWISTS = Twist.entries.filter { it != Twist.GHOST }

/** Something else happens in most pictures, first each kind once. */
private fun twist(seed: Int, n: Int, special: Special?): Twist? {
    if (special == Special.REUNION) return if (Rng(seed + n * 53).unit() < 0.5) Twist.GHOST else null
    if (n < 3 || special != null) return null
    val one = ordinary(n) - 1
    val first = pack(TWISTS, seed * 5 + 1, 0)
    fun plan(k: Int) = deal(first, seed * 5 + 1, k)
    // Nobody finds somebody who hides in the dark, and nobody sees who dances, so the light goes out in another group nearby.
    val near = (one / TWISTS.size * TWISTS.size).let { it until it + TWISTS.size }
    fun hides(k: Int) = kind(seed, 3 * k + 3).let { it == Kind.HIDE || it == Kind.FREEZE }
    val dark = near.first { plan(it) == Twist.DARK }
    val other = if (hides(dark)) near.firstOrNull { !hides(it) } ?: near.first { kind(seed, 3 * it + 3) != Kind.HIDE } else dark
    return plan(when (one) { dark -> other; other -> dark; else -> one })
}

/** How much time there is for so many people who need [pokes], in ticks. It gets less and less. */
private fun time(n: Int, people: Int, pokes: Int) =
    ((2.0 + 0.22 * people + 0.62 * pokes) * maxOf(0.36, 1.5 - 0.08 * n) * SECOND)

/**
 * Some kinds of groups are harder than others, as the simulated hands in `lab` found out. These numbers make them alike. Null is for hide and seek.
 * A spy keeps more time than the hands would need: they know at once who it is, and people have to look.
 */
private val PACE = mapOf(null to 1.4, Call.JUMP to 1.35, Call.NAP to 1.2, Call.FREEZE to 1.1, Call.SERIOUS to 1.1, Call.SILLY to 1.05)
private val SPECIAL_PACE = mapOf(
    Special.REUNION to 1.05, Special.NURSERY to 0.6, Special.WALLFLOWERS to 1.15, Special.PARK to 0.65,
    Special.SPY to 0.8, Special.PIES to 1.45, Special.TROPHY to 0.6, Special.FINALE to 1.15,
)

/** Nobody can look and decide in less, however good they are, and then every poke takes a moment, and fetching somebody takes longer. */
private const val LOOK = 1.3 * SECOND
private const val STROKE = 0.28 * SECOND
private const val FETCH = 0.6 * SECOND
private const val LEAST = 2.0 * SECOND

/** The nerves of the first three groups are better than this. */
private const val CALM = 2.6

/** How much of their patience everybody has left. */
private fun nerves(n: Int) = maxOf(1.0, 2.9 - 0.13 * n)

/** The group for picture [n] of a round. Some of them are made of [visitors], and the others wear the shirts of the [team], if there is one. */
fun cast(seed: Int, n: Int, visitors: List<Int> = emptyList(), team: Shirt? = null): Group {
    val rng = Rng(seed * 131 + n)
    val special = special(seed, n)
    // Under a pigeon or a pie, everybody keeps smiling. With a spy around, too.
    val calm = special in setOf(Special.PARK, Special.PIES, Special.SPY)
    val people = fill(slots(seed, n, special), rng, visitors.takeIf { special == Special.REUNION }, nerves(n), n > 0, n < 9, team)
    // At least two need somebody.
    // When all are asked for the same, half of them do it already, and whoever doesn't look can't tell which.
    val split = people.indices.takeIf { people[0].who.call in SAME }?.let { all -> generateSequence(all.toList()) { rest -> (rest - rng.pick(rest)).ifEmpty { null } }.first { it.size <= (all.count() + 1) / 2 } }
    // Whoever looks good when they come in goes on like that, unless somebody pokes them. What was right goes wrong only if it was a poke that made it right.
    val busy = split ?: people.indices.filter { !people[it].ready }.ifEmpty { listOf(0) }.let { if (it.size < 2) it + (people.indices - it.toSet()).take(1) else it }
    val guests = people.mapIndexed { i, g -> if (calm) g.copy(ready = g.who.habit != Habit.SPY, who = g.who.copy(holds = 99.0)) else if (i in busy) g.copy(ready = false) else g.copy(ready = true, who = g.who.copy(holds = 99.0)) }
    val pokes = guests.sumOf { if (it.ready) 0 else it.need }
    // Whoever has to be fetched or wiped takes longer.
    val work = when (special) { Special.PARK -> guests.size; Special.PIES -> guests.size * 2; Special.SPY -> 3; else -> pokes }
    val pace = if (special == null) (PACE[people.last().let { if (people.any { g -> g.behind != null }) null else it.who.call }] ?: 1.0) else SPECIAL_PACE.getValue(special)
    val hands = LOOK + when (special) { Special.WALLFLOWERS -> pokes * FETCH; Special.PIES -> guests.size * WIPES * STROKE * 0.72; else -> work * STROKE }
    val time = maxOf(LEAST, hands, time(n, guests.size, work) * if (n < 4) maxOf(1.0, pace) else pace).toInt()
    // One and the same friend spoils the whole round.
    return Group(guests, time, Rng(seed).below(SEEDS), twist(seed, n, special), rng.below(1000), special)
}

private fun fill(slots: List<Slot>, rng: Rng, visitors: List<Int>?, nerves: Double, some: Boolean, plain: Boolean, team: Shirt?): List<Guest> {
    val shirt = if (visitors == null) rng.pick(Shirt.entries).let { team ?: it } else null
    val guests = mutableListOf<Guest>()
    // Whoever needs more than one poke, or thinks about it first, comes once everybody knows what a poke does.
    val trouble = TROUBLE.filter { it !in slots && (nerves < CALM || it.need == 1 && it.hears < 0.5) }.toMutableList()
    val trick = rng.below(TRICKS)
    val waiting = visitors.orEmpty().toMutableList()
    slots.forEachIndexed { i, planned ->
        val slot = if (planned === ANY) rng.pick(trouble).also { trouble -= it } else planned
        val size = if (slot === HIDER || slot in LARGE) Size.SMALL else if (i > 0 && slots[i - 1] === HIDER) Size.TALL else null
        // Another team, and later only the disguise gives them away.
        val wears = if (slot === SPY && plain) rng.pick(Shirt.entries - shirt!!) else shirt
        // A hat would hide those behind it.
        fun fits(look: Look) = size == null || size(look.shape) == size && (size == Size.SMALL || look.top in FLAT)
        // The last player isn't the one who hides.
        val visitor = waiting.firstOrNull { fits(look(it)) && (slot !== HIDER || it != visitors!!.first()) }?.also { waiting -= it }
        var look: Look
        var seed: Int
        if (visitor != null) {
            seed = visitor
            look = look(visitor)
        } else {
            // Two alike would be hard to tell apart.
            do seed = rng.below(SEEDS) while (look(seed, size, wears).let { l -> !fits(l) || guests.any { it.look.skin == l.skin || it.look.top == l.top } })
            look = look(seed, size, wears)
            // A bag over the head would be too easy later on.
            if (slot === SPY) look = Rng(seed).pick(if (plain) Disguise.entries else Disguise.entries - Disguise.BAG).let { look.copy(disguise = it, top = if (it == Disguise.BAG) Top.NONE else look.top, glasses = false) }
        }
        // Those who mustn't laugh are about to play.
        if (slot === GIGGLER) look = look.copy(top = Top.HEADSET)
        guests += Guest(
            seed, look,
            Manner(
                slot.habit, slot.hears, slot.warms,
                // Gravity is the same for everybody.
                if (slot.call == Call.JUMP) slot.holds else slot.holds * nerves * rng.between(0.88, 1.12), rng.unit(), slot.call, trick + i,
            ),
            if (slot === HIDER) i + 1 else null, slot.need,
            some && slot !== HIDER && slot.habit != Habit.RUN && slot !== SPY && slot.need == 1 && slot.call != Call.JUMP && rng.unit() < 0.42,
        )
    }
    return guests
}

private val FLAT = setOf(Top.NONE, Top.HEADSET, Top.TUFT, Top.EARS)

/** There are so many different guests. */
const val SEEDS = 1 shl 24
