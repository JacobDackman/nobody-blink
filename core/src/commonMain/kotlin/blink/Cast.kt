package blink

private class Slot(val habit: Habit?, val hears: Double, val warms: Double, val holds: Double, val call: Call = Call.CHEESE)

private val EASY = Slot(null, 0.25, 0.3, 2.6)
private val BLINKER = Slot(Habit.BLINK, 0.2, 0.3, 2.6)
private val SLOW = Slot(Habit.SLOW, 0.75, 0.75, 2.2)
private val NIMBLE = Slot(null, 0.1, 0.2, 1.1)
private val SNEEZER = Slot(Habit.SNEEZE, 0.25, 0.35, 2.4)
private val HOPPER = Slot(Habit.HOP, 0.2, 0.3, 3.0)
private val CHEWER = Slot(Habit.GUM, 0.25, 0.3, 2.4)
private val PICKER = Slot(Habit.NOSE, 0.4, 0.4, 2.2)
private val YAWNER = Slot(Habit.YAWN, 0.3, 0.4, 2.2)
private val DREAMER = Slot(Habit.DREAM, 0.3, 0.3, 2.4)
private val TALKER = Slot(Habit.TALK, 0.6, 0.35, 2.0)
private val TEASER = Slot(Habit.TONGUE, 0.2, 0.3, 2.6)

private val JUMPER = Slot(Habit.HOP, 0.2, 1.15, 4.0, Call.JUMP)
private val CLOWN = Slot(Habit.HOP, 0.3, 2.1, 3.5, Call.SILLY)
private val SLEEPER = Slot(null, 0.3, 1.9, 4.0, Call.NAP)

/** All kinds of trouble, in no order. */
private val TROUBLE = listOf(BLINKER, SLOW, NIMBLE, SNEEZER, CHEWER, PICKER, YAWNER, DREAMER, TALKER, TEASER)

/** Somebody from [TROUBLE], and nobody twice in a group. */
private val ANY = Slot(null, 0.0, 0.0, 0.0)

/** How many of the last players stand in the group that is made of them. */
const val CROWD = 6

/** The group that the last players stand in, and every sixth after it. */
const val REUNION = 4

/** The kinds of groups there are after the first two. */
private enum class Kind { JUMP, HIDE, SILLY, NAP, CHEESE }

/**
 * Who comes in for picture [n]. The same numbers always bring the same people. The first two groups are the same kind in every
 * game, then the order changes from game to game, and there is always more trouble than before.
 */
private fun slots(seed: Int, n: Int, rng: Rng): List<Slot> {
    if (n == 0) return listOf(EASY, BLINKER)
    if (n == 1) return listOf(EASY, SNEEZER, ANY)
    // Six people of whom anything can be expected.
    if (n % 6 == REUNION) return listOf(HOPPER, EASY, ANY, ANY, if (n > 6) ANY else EASY, ANY)
    // How far beyond the first few.
    val late = (n - 4).coerceAtLeast(0)
    // Every four pictures, each kind once, in an order of their own.
    val order = Kind.entries.filter { it != Kind.CHEESE || n > 7 }.toMutableList()
    val deal = n - 2 - (n + 1) / 6
    val shuffle = Rng(seed xor (deal / order.size * 7919 + 77))
    repeat(deal % order.size) { order -= shuffle.pick(order) }
    return when (shuffle.pick(order)) {
        Kind.JUMP -> List(if (n < 8) 3 else 4) { JUMPER }
        Kind.SILLY -> List(minOf(4 + late / 3, 6)) { CLOWN }
        Kind.NAP -> List(minOf(4 + late / 3, 6)) { SLEEPER }
        Kind.HIDE -> listOf(HOPPER, EASY, ANY, EASY) + List(minOf(late / 4, 3)) { ANY }
        Kind.CHEESE -> List(minOf(3 + late / 3, 6)) { ANY } + listOf(EASY, EASY)
    }.also { rng.unit() }
}

/** Something else happens in every other picture, and later in every one, first each kind once. */
private fun twist(seed: Int, n: Int): Twist? {
    if (n < 3 || n % 6 == REUNION) return null
    if (n % 2 == 0 && n < 12) return if (Rng(seed + n * 53).unit() < 0.3) Twist.GHOST else null
    val order = Twist.entries.filter { it != Twist.GHOST }.toMutableList()
    val deal = (n - 3) / 2
    val shuffle = Rng(seed xor (deal / order.size * 3571 + 5))
    repeat(deal % order.size) { order -= shuffle.pick(order) }
    return shuffle.pick(order)
}

/** How often a start leads to a chance, and how long that chance lasts, in ticks. */
class Odds(val chance: Double, val length: Double)

fun Group.odds(): Odds {
    // Except for a smile, everything begins with the call, so one start is like the other.
    val found = (SECOND * 2..(if (call == Call.CHEESE) SECOND * 20 else SECOND * 2) step 18).map { window(it) }
    val good = found.filter { it >= 9 }
    return Odds(good.size / found.size.toDouble(), if (good.isEmpty()) 0.0 else good.average())
}

/** A chance has to last this long on average, in ticks. */
private fun long(n: Int) = maxOf(11.0, 24.0 - n)

/** Nobody should get a group that can't be photographed. But nobody should have to wait for one, either. */
private const val MOST_CASTS = 60

/** The group for picture [n] of a round. Some of them are made of [visitors]. */
fun cast(seed: Int, n: Int, visitors: List<Int> = emptyList()): Group {
    val rng = Rng(seed * 131 + n)
    // One and the same friend spoils the whole round.
    val bomber = Rng(seed).below(SEEDS)
    var best: Group? = null
    var most = -1.0
    repeat(MOST_CASTS) {
        val group = fill(slots(seed, n, rng), rng, visitors.takeIf { n % 6 == REUNION }, maxOf(6, 14 - n / 2), bomber).copy(twist = twist(seed, n), shift = rng.below(1000))
        val odds = group.odds()
        if (odds.chance >= 0.34 && odds.length >= long(n)) return group
        if (odds.chance * odds.length > most) {
            most = odds.chance * odds.length
            best = group
        }
    }
    return best!!
}

private fun fill(slots: List<Slot>, rng: Rng, visitors: List<Int>?, kind: Int, bomber: Int): Group {
    val shirt = if (visitors == null) rng.pick(Shirt.entries) else null
    val guests = mutableListOf<Guest>()
    val trouble = TROUBLE.filter { it !in slots }.toMutableList()
    val trick = rng.below(TRICKS)
    val waiting = visitors.orEmpty().toMutableList()
    slots.forEachIndexed { i, planned ->
        val slot = if (planned === ANY) rng.pick(trouble).also { trouble -= it } else planned
        val size = if (slot === HOPPER) Size.SMALL else if (i > 0 && slots[i - 1] === HOPPER) Size.TALL else null
        val visitor = waiting.firstOrNull { size == null || size(look(it).shape) == size }?.also { waiting -= it }
        val look: Look
        var seed: Int
        if (visitor != null) {
            seed = visitor
            look = look(visitor)
        } else {
            // Two alike would be hard to tell apart.
            do seed = rng.below(SEEDS) while (look(seed, size, shirt).let { l -> guests.any { it.look.skin == l.skin || it.look.top == l.top } })
            look = look(seed, size, shirt)
        }
        guests += Guest(
            seed, look,
            Manner(
                slot.habit, slot.hears * rng.between(0.85, 1.15), if (slot.call == Call.CHEESE) slot.warms else slot.warms * rng.between(0.85, 1.15),
                slot.holds * rng.between(0.9, 1.1), rng.unit(), slot.call, trick + i,
            ),
            if (slot === HOPPER) i + 1 else null,
        )
    }
    return Group(guests, kind, bomber)
}

/** There are so many different guests. */
const val SEEDS = 1 shl 24
