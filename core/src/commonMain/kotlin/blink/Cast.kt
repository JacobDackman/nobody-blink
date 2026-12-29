package blink

private class Slot(val habit: Habit?, val hears: Double, val warms: Double, val holds: Double, val call: Call = Call.CHEESE)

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

private val JUMPER = Slot(Habit.HOP, 0.2, 1.15, 4.0, Call.JUMP)
private val CLOWN = Slot(Habit.HOP, 0.3, 2.1, 3.5, Call.SILLY)

/** All kinds of trouble, in no order. */
private val TROUBLE = listOf(BLINKER, SLOW, QUICK, SNEEZER, CHEWER, PICKER, YAWNER, DREAMER, TALKER, TEASER)

/** Somebody from [TROUBLE], and nobody twice in a group. */
private val ANY = Slot(null, 0.0, 0.0, 0.0)

private class Plan(val name: String, val tries: Int, vararg val slots: Slot)

/** Smiles first, then something new, then more of them. */
private val PLANS = listOf(
    Plan("Two friends", 3, EASY, BLINKER),
    Plan("Hay fever", 3, EASY, SNEEZER, ANY, EASY),
    Plan("All in the air", 3, JUMPER, JUMPER, JUMPER, JUMPER),
    Plan("Down in front", 3, HOPPER, EASY, ANY, ANY, EASY),
    Plan("The clowns", 3, CLOWN, CLOWN, CLOWN, CLOWN, CLOWN, CLOWN),
    Plan("Everybody", 3, HOPPER, EASY, ANY, ANY, EASY, ANY, ANY, EASY),
)

/** A chance has to last this long on average, in ticks. */
private const val LONG = 16.0

/** How often a start leads to a chance, and how long that chance lasts, in ticks. */
class Odds(val chance: Double, val length: Double)

fun Group.odds(): Odds {
    // Jumps and silly faces begin with the call, so one start is like the other.
    val found = (SECOND * 2..(if (call == Call.CHEESE) SECOND * 20 else SECOND * 2) step 18).map { window(it) }
    val good = found.filter { it >= 9 }
    return Odds(good.size / found.size.toDouble(), if (good.isEmpty()) 0.0 else good.average())
}

fun Group.fair() = odds().let { it.chance >= 0.34 && it.length >= LONG }

private const val MOST_CASTS = 200

/** The groups of one round. The same numbers always bring the same people. The last group is made of [visitors]. */
fun cast(seed: Int, visitors: List<Int> = emptyList()): List<Group> {
    val rng = Rng(seed)
    // One and the same friend spoils the whole round.
    val bomber = rng.below(SEEDS)
    return PLANS.map { plan ->
        // Nobody should get a group that can't be photographed.
        var group = plan.fill(rng, if (plan === PLANS.last()) visitors else null, bomber)
        var left = MOST_CASTS
        while (left-- > 0 && !group.fair()) group = plan.fill(rng, if (plan === PLANS.last()) visitors else null, bomber)
        group
    }
}

private fun Plan.fill(rng: Rng, visitors: List<Int>?, bomber: Int = 0): Group {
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
    return Group(name, guests, tries, bomber)
}

/** There are so many different guests. */
const val SEEDS = 1 shl 24

/** For the lab: groups of one kind, fair or not. */
fun sample(plan: Int, count: Int): List<Group> = Rng(99).let { rng -> List(count) { PLANS[plan].fill(rng, null) } }
