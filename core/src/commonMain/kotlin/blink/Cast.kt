package blink

/** What somebody can't help doing, and how long a poke keeps them from it, in seconds. */
private class Slot(val habit: Habit?, val hears: Double, val warms: Double, val holds: Double, val call: Call = Call.CHEESE, val need: Int = 1)

private val EASY = Slot(null, 0.04, 0.13, 3.6)
private val SLEEPY = Slot(Habit.BLINK, 0.04, 0.13, 2.6, need = 3)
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

private val BABY = Slot(Habit.CRY, 0.0, 0.15, 5.0, need = 8)
private val CLOWN = Slot(null, 0.03, 0.12, 2.3, Call.SILLY)
private val SLEEPER = Slot(null, 0.03, 0.12, 2.1, Call.NAP)

/** The more of them, the higher they have to jump to meet in the air. */
private fun jumpers(n: Int) = Slot(null, 0.02, 0.0, 0.45 + 0.3 * n, Call.JUMP).let { one -> List(n) { one } }

/** All kinds of trouble, in no order. */
private val TROUBLE = listOf(SLEEPY, SLOW, SNEEZER, CHEWER, PICKER, YAWNER, DREAMER, TALKER, TEASER, RUNNER)

/** Somebody from [TROUBLE], and nobody twice in a group. */
private val ANY = Slot(null, 0.0, 0.0, 0.0)

/** How many of the last players stand in the group that is made of them. */
const val CROWD = 6

/** The group that the last players stand in, and every sixth after it. */
const val REUNION = 4

/** One very large baby, and every sixth after it. */
const val NURSERY = 5

/** A group too shy to come into the picture, and every sixth after it. */
const val WALLFLOWERS = 7

/** A flock of pigeons, and every sixth after it. */
const val PARK = 8

private fun special(n: Int) = n < 2 || n % 6 == REUNION || n % 6 == NURSERY || n >= WALLFLOWERS && n % 6 == WALLFLOWERS % 6 || n >= PARK && n % 6 == PARK % 6

val Group.baby get() = guests.size == 1

/** Everybody stands around at the edge. */
val Group.shy get() = guests.size > 1 && guests.all { it.who.habit == Habit.RUN }

/** The kinds of groups there are after the first two. */
private enum class Kind { JUMP, HIDE, SILLY, NAP }

/** The most who fit into a picture. */
const val MOST = 7

/**
 * Who comes in for picture [n]. The same numbers always bring the same people. The first two groups are the same kind in every
 * game, then the order changes from game to game, and there is always more trouble than before.
 */
private fun slots(seed: Int, n: Int): List<Slot> {
    if (n == 0) return listOf(EASY, SNEEZER)
    if (n == 1) return listOf(PICKER, EASY, ANY)
    if (n % 6 == NURSERY) return listOf(BABY)
    if (n >= WALLFLOWERS && n % 6 == WALLFLOWERS % 6) return List(minOf(3 + n / 7, 5)) { SHY }
    if (n >= PARK && n % 6 == PARK % 6) return List(5) { EASY }
    // Six people of whom anything can be expected.
    if (n % 6 == REUNION) return listOf(HIDER, EASY, ANY, ANY, ANY, ANY)
    // How far beyond the first few.
    val late = (n - 5).coerceAtLeast(0)
    // Every few pictures, each kind once, in an order of their own.
    val order = Kind.entries.toMutableList()
    val deal = (2 until n).count { !special(it) }
    val shuffle = Rng(seed xor (deal / order.size * 7919 + 77))
    repeat(deal % order.size) { order -= shuffle.pick(order) }
    fun more(most: Int, every: Int) = List(minOf(late / every, most)) { ANY }
    return when (shuffle.pick(order)) {
        Kind.JUMP -> jumpers(minOf(3 + late / 5, 5))
        Kind.SILLY -> List(minOf(4 + late / 4, 6)) { CLOWN }
        Kind.NAP -> List(minOf(4 + late / 4, 6)) { SLEEPER }
        Kind.HIDE -> listOf(HIDER, EASY, ANY, SLEEPY) + more(MOST - 4, 4)
    }
}

private fun hasTwist(n: Int) = n >= 3 && !special(n)

/** Something else happens in most pictures, first each kind once. */
private fun twist(seed: Int, n: Int): Twist? {
    if (n % 6 == REUNION) return if (Rng(seed + n * 53).unit() < 0.5) Twist.GHOST else null
    if (!hasTwist(n)) return null
    val order = Twist.entries.filter { it != Twist.GHOST }.toMutableList()
    val deal = (3 until n).count(::hasTwist)
    val shuffle = Rng(seed xor (deal / order.size * 3571 + 5))
    repeat(deal % order.size) { order -= shuffle.pick(order) }
    return shuffle.pick(order)
}

/** How much time there is for so many people who need [pokes], in ticks. */
private fun time(n: Int, people: Int, pokes: Int): Int =
    ((2.0 + 0.22 * people + 0.62 * pokes) * maxOf(0.6, 1.5 - 0.075 * n) * SECOND).toInt()

/** How much of their patience everybody has left. */
private fun nerves(n: Int) = if (n < 7) 1.75 - 0.1 * n else maxOf(0.62, 1.22 - 0.026 * n)

/** The group for picture [n] of a round. Some of them are made of [visitors]. */
fun cast(seed: Int, n: Int, visitors: List<Int> = emptyList()): Group {
    val rng = Rng(seed * 131 + n)
    val slots = slots(seed, n)
    val flock = n >= PARK && n % 6 == PARK % 6
    val people = fill(slots, rng, visitors.takeIf { n % 6 == REUNION }, nerves(n), n > 0)
    // At least two need somebody. Under a pigeon, everybody keeps smiling.
    val busy = people.indices.filter { !people[it].ready }.ifEmpty { listOf(0) }.let { if (it.size < 2) it + (people.indices - it.toSet()).take(1) else it }
    val guests = people.mapIndexed { i, g -> if (flock) g.copy(ready = true, who = g.who.copy(holds = 9.0)) else g.copy(ready = i !in busy) }
    val time = if (guests.size == 1) maxOf(3 * SECOND, 7 * SECOND - 8 * n) else time(n, guests.size, if (flock) guests.size else guests.sumOf { if (it.ready) 0 else it.need })
    // One and the same friend spoils the whole round.
    return Group(guests, time, Rng(seed).below(SEEDS), twist(seed, n), rng.below(1000), flock)
}

private fun fill(slots: List<Slot>, rng: Rng, visitors: List<Int>?, nerves: Double, some: Boolean): List<Guest> {
    val shirt = if (visitors == null) rng.pick(Shirt.entries) else null
    val guests = mutableListOf<Guest>()
    val trouble = TROUBLE.filter { it !in slots }.toMutableList()
    val trick = rng.below(TRICKS)
    val waiting = visitors.orEmpty().toMutableList()
    slots.forEachIndexed { i, planned ->
        val slot = if (planned === ANY) rng.pick(trouble).also { trouble -= it } else planned
        val size = if (slot === HIDER || slot === BABY) Size.SMALL else if (i > 0 && slots[i - 1] === HIDER) Size.TALL else null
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
            if (slot === HIDER) i + 1 else null, slot.need,
            some && slot !== HIDER && slot.habit != Habit.RUN && slot.need == 1 && slot.call != Call.JUMP && rng.unit() < 0.42,
        )
    }
    return guests
}

private val FLAT = setOf(Top.NONE, Top.HEADSET, Top.TUFT, Top.EARS)

/** There are so many different guests. */
const val SEEDS = 1 shl 24
