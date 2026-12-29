package blink

private class Slot(val habit: Habit?, val hears: Double, val warms: Double, val holds: Double)

private val EASY = Slot(null, 0.25, 0.3, 2.6)
private val BLINKER = Slot(Habit.BLINK, 0.2, 0.3, 2.6)
private val SLOW = Slot(Habit.SLOW, 0.75, 0.75, 2.2)
private val QUICK = Slot(null, 0.1, 0.2, 1.1)
private val SNEEZER = Slot(Habit.SNEEZE, 0.25, 0.35, 2.4)
private val HOPPER = Slot(Habit.HOP, 0.2, 0.3, 3.0)
private val CHEWER = Slot(Habit.GUM, 0.25, 0.3, 2.4)
private val PICKER = Slot(Habit.NOSE, 0.4, 0.4, 2.2)
private val YAWNER = Slot(Habit.YAWN, 0.3, 0.4, 2.2)
private val DREAMER = Slot(Habit.DREAM, 0.3, 0.3, 2.4)
private val TALKER = Slot(Habit.TALK, 0.6, 0.35, 2.0)
private val TEASER = Slot(Habit.TONGUE, 0.2, 0.3, 2.6)

private class Plan(val name: String, val tries: Int, vararg val slots: Slot)

/** One new kind of trouble at a time. */
private val PLANS = listOf(
    Plan("Two friends", 3, EASY, BLINKER),
    Plan("The late one", 3, EASY, SLOW, QUICK),
    Plan("Hay fever", 3, EASY, SNEEZER, BLINKER, TALKER),
    Plan("Down in front", 3, HOPPER, EASY, PICKER, SLOW, EASY),
    Plan("The whole team", 3, CHEWER, BLINKER, TALKER, EASY, YAWNER, QUICK),
    Plan("Everybody", 3, HOPPER, SNEEZER, EASY, SLOW, TEASER, EASY, EASY, TALKER),
)

/** How often a start leads to a chance, and how long that chance lasts, in ticks. */
class Odds(val chance: Double, val length: Double)

fun Group.odds(): Odds {
    val found = (SECOND * 2..SECOND * 22 step 9).map { window(it) }
    val good = found.filter { it >= 9 }
    return Odds(good.size / found.size.toDouble(), if (good.isEmpty()) 0.0 else good.average())
}

/** The groups of one round. The same numbers always bring the same people. The last group is made of [visitors]. */
fun cast(seed: Int, visitors: List<Int> = emptyList()): List<Group> {
    val rng = Rng(seed)
    return PLANS.map { plan ->
        var group: Group
        // Nobody should get a group that can't be photographed.
        do group = plan.fill(rng, if (plan === PLANS.last()) visitors else null) while (group.odds().chance < 0.34)
        group
    }
}

private fun Plan.fill(rng: Rng, visitors: List<Int>?): Group {
    val shirt = if (visitors == null) rng.pick(Shirt.entries) else null
    val guests = mutableListOf<Guest>()
    val waiting = visitors.orEmpty().toMutableList()
    slots.forEachIndexed { i, slot ->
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
            Manner(slot.habit, slot.hears * rng.between(0.85, 1.15), slot.warms, slot.holds * rng.between(0.9, 1.1), rng.unit()),
            if (slot === HOPPER) i + 1 else null,
        )
    }
    return Group(name, guests, tries)
}

/** There are so many different guests. */
const val SEEDS = 1 shl 24
