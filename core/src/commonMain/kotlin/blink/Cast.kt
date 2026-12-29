package blink

/** What somebody can't help doing, and how long a poke keeps them from it, in seconds. */
private class Slot(val habit: Habit?, val hears: Double, val warms: Double, val holds: Double, val call: Call = Call.CHEESE)

private val EASY = Slot(null, 0.04, 0.13, 3.6)
private val SLEEPY = Slot(Habit.BLINK, 0.04, 0.13, 2.0)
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

private val JUMPER = Slot(null, 0.02, 0.0, 1.25, Call.JUMP)
private val CLOWN = Slot(null, 0.03, 0.12, 2.3, Call.SILLY)
private val SLEEPER = Slot(null, 0.03, 0.12, 2.1, Call.NAP)

/** All kinds of trouble, in no order. */
private val TROUBLE = listOf(SLEEPY, SLOW, SNEEZER, CHEWER, PICKER, YAWNER, DREAMER, TALKER, TEASER)

/** Somebody from [TROUBLE], and nobody twice in a group. */
private val ANY = Slot(null, 0.0, 0.0, 0.0)

/** How many of the last players stand in the group that is made of them. */
const val CROWD = 6

/** The group that the last players stand in, and every sixth after it. */
const val REUNION = 4

/** The kinds of groups there are after the first two. */
private enum class Kind { JUMP, HIDE, SILLY, NAP, RUN }

/** The most who fit into a picture. */
const val MOST = 7

/**
 * Who comes in for picture [n]. The same numbers always bring the same people. The first two groups are the same kind in every
 * game, then the order changes from game to game, and there is always more trouble than before.
 */
private fun slots(seed: Int, n: Int): List<Slot> {
    if (n == 0) return listOf(EASY, SLEEPY)
    if (n == 1) return listOf(PICKER, EASY, ANY)
    // Six people of whom anything can be expected.
    if (n % 6 == REUNION) return listOf(HIDER, EASY, ANY, ANY, if (n > 6) ANY else EASY, ANY)
    // How far beyond the first few.
    val late = (n - 4).coerceAtLeast(0)
    // Every few pictures, each kind once, in an order of their own.
    val order = Kind.entries.toMutableList()
    val deal = n - 2 - (n + 1) / 6
    val shuffle = Rng(seed xor (deal / order.size * 7919 + 77))
    repeat(deal % order.size) { order -= shuffle.pick(order) }
    fun more(most: Int, every: Int) = List(minOf(late / every, most)) { ANY }
    return when (shuffle.pick(order)) {
        Kind.JUMP -> List(minOf(3 + late / 4, 5)) { JUMPER }
        Kind.SILLY -> List(minOf(4 + late / 4, 6)) { CLOWN }
        Kind.NAP -> List(minOf(4 + late / 4, 6)) { SLEEPER }
        Kind.HIDE -> listOf(HIDER, EASY, ANY, ANY) + more(MOST - 4, 4)
        Kind.RUN -> listOf(RUNNER, ANY, EASY) + more(MOST - 3, 3)
    }
}

/** Something else happens in every other picture, and later in every one, first each kind once. */
private fun twist(seed: Int, n: Int): Twist? {
    if (n < 3 || n % 6 == REUNION) return null
    if (n % 2 == 0 && n < 12) return if (Rng(seed + n * 53).unit() < 0.35) Twist.GHOST else null
    val order = Twist.entries.filter { it != Twist.GHOST }.toMutableList()
    val deal = (n - 3) / 2
    val shuffle = Rng(seed xor (deal / order.size * 3571 + 5))
    repeat(deal % order.size) { order -= shuffle.pick(order) }
    return shuffle.pick(order)
}

/** How long the camera counts down for so many people, in ticks. */
private fun time(n: Int, people: Int): Int =
    ((2.3 + 0.45 * people + (2.0 - 0.2 * n).coerceAtLeast(0.0)) * maxOf(0.72, 1 - 0.012 * n) * SECOND).toInt()

/** How much of their patience everybody has left. */
private fun nerves(n: Int) = if (n < 7) 1.75 - 0.1 * n else maxOf(0.62, 1.22 - 0.026 * n)

/** The group for picture [n] of a round. Some of them are made of [visitors]. */
fun cast(seed: Int, n: Int, visitors: List<Int> = emptyList()): Group {
    val rng = Rng(seed * 131 + n)
    val slots = slots(seed, n)
    val guests = fill(slots, rng, visitors.takeIf { n % 6 == REUNION }, nerves(n))
    // One and the same friend spoils the whole round.
    return Group(guests, time(n, guests.size), Rng(seed).below(SEEDS), twist(seed, n), rng.below(1000))
}

private fun fill(slots: List<Slot>, rng: Rng, visitors: List<Int>?, nerves: Double): List<Guest> {
    val shirt = if (visitors == null) rng.pick(Shirt.entries) else null
    val guests = mutableListOf<Guest>()
    val trouble = TROUBLE.filter { it !in slots }.toMutableList()
    val trick = rng.below(TRICKS)
    val waiting = visitors.orEmpty().toMutableList()
    slots.forEachIndexed { i, planned ->
        val slot = if (planned === ANY) rng.pick(trouble).also { trouble -= it } else planned
        val size = if (slot === HIDER) Size.SMALL else if (i > 0 && slots[i - 1] === HIDER) Size.TALL else null
        // A hat would hide those behind it.
        fun fits(look: Look) = size == null || size(look.shape) == size && (size == Size.SMALL || look.top in FLAT)
        val visitor = waiting.firstOrNull { fits(look(it)) }?.also { waiting -= it }
        val look: Look
        var seed: Int
        if (visitor != null) {
            seed = visitor
            look = look(visitor)
        } else {
            // Two alike would be hard to tell apart.
            do seed = rng.below(SEEDS) while (look(seed, size, shirt).let { l -> !fits(l) || guests.any { it.look.skin == l.skin || it.look.top == l.top } })
            look = look(seed, size, shirt)
        }
        guests += Guest(
            seed, look,
            Manner(
                slot.habit, slot.hears, slot.warms,
                // Gravity is the same for everybody.
                if (slot.call == Call.JUMP) slot.holds else slot.holds * nerves * rng.between(0.88, 1.12), rng.unit(), slot.call, trick + i,
            ),
            if (slot === HIDER) i + 1 else null,
        )
    }
    return guests
}

private val FLAT = setOf(Top.NONE, Top.HEADSET, Top.TUFT, Top.EARS)

/** There are so many different guests. */
const val SEEDS = 1 shl 24
