package blink.web

import blink.*
import kotlin.random.Random

enum class Phase { TITLE, POSE, HOLD, REVEAL, ALBUM }

enum class News { HOLD, TAP, CLICK, DROP, NEXT, AGAIN, ALBUM, HOME }

/** Nobody can say "cheese" for longer than this. */
private const val BREATH = 8 * SECOND - 1

/** On the title, so long without a visitor until the camera plays by itself. */
private const val ALONE = 7 * SECOND

/** A round: six groups, up to three pictures of each. */
class Game(private val book: Book) {
    var phase = Phase.TITLE
        private set
    var seed = 0
        private set
    var visitors = emptyList<Int>()
        private set
    var groups = emptyList<Group>()
        private set
    var number = 0
        private set

    /** Time since the group came in, and since the phase began, in ticks. */
    var tick = 0
        private set
    var since = 0
        private set
    var from = 0
        private set

    /** The camera plays by itself, to show how it's done. */
    var demo = false
        private set
    private var lateness = 0
    val prints = mutableListOf<Print>()
    val group get() = groups[number]
    val tries get() = prints.count { it.number == number }
    val print get() = prints.last()
    lateinit var round: Round
        private set

    /** Would it be a perfect picture now? */
    var ripe = false
        private set

    /** The last press was too short for a picture. */
    var tapped = false
        private set

    /** Whoever has let go at the right moment once needs no more help, until something else is called for. */
    val learned get() = !demo && prints.any { it.group.call == group.call && (it.perfect || it.number < number) }
    var on: (News) -> Unit = {}

    init {
        home()
    }

    /** The first group already waits behind the title: the first press is the first picture. */
    fun home() {
        seed = Random.nextInt(1, 1 shl 20)
        visitors = book.visitors()
        groups = cast(seed, visitors)
        prints.clear()
        number = 0
        tick = SECOND
        demo = false
        to(Phase.TITLE)
        on(News.HOME)
    }

    private fun to(next: Phase) {
        phase = next
        since = 0
    }

    private fun hold() {
        // What a code can keep.
        if (tick > (1 shl Round.TICK_BITS) - BREATH) tick = SECOND
        from = tick
        tapped = false
        to(Phase.HOLD)
        on(News.HOLD)
    }

    fun press() {
        if (demo) {
            demo = false
            prints.clear()
            number = 0
            return hold()
        }
        when (phase) {
            Phase.TITLE -> hold()
            Phase.POSE -> if (since > (if (tries == 0 && !tapped) ARRIVAL else 10)) hold()
            Phase.REVEAL -> if (since > SKIP) proceed()
            else -> Unit
        }
    }

    fun release() {
        if (phase != Phase.HOLD || demo) return
        // Nobody can get ready that fast: a tap costs no picture.
        if (since < TAP) {
            tapped = true
            to(Phase.POSE)
            ripe = false
            return on(News.TAP)
        }
        shoot()
    }

    private fun shoot() {
        prints += Print(number, group, group.shoot(from, tick))
        ripe = false
        to(Phase.REVEAL)
        on(News.CLICK)
    }

    /** The shutter doesn't close: a finger slid off the screen, or the window went away. */
    fun drop() {
        if (phase != Phase.HOLD || demo) return
        to(Phase.POSE)
        ripe = false
        on(News.DROP)
    }

    private fun proceed() {
        if (demo) return home()
        if (!print.perfect && tries < group.tries) {
            to(Phase.POSE)
            return on(News.AGAIN)
        }
        if (number == groups.lastIndex) {
            round = Round.of(seed, visitors, prints, Book.somebody())
            book.add(round)
            to(Phase.ALBUM)
            return on(News.ALBUM)
        }
        number++
        tick = SECOND
        to(Phase.POSE)
        on(News.NEXT)
    }

    /** The player would rather be somebody else in the next picture. */
    fun another() {
        round = Round.of(seed, visitors, prints, Book.somebody())
        book.change(round)
    }

    fun tick() {
        since++
        tick++
        when (phase) {
            Phase.TITLE -> if (since > ALONE) {
                demo = true
                // First a picture that went wrong, then a good one.
                lateness = if (Random.nextInt(3) == 0) 6 else 60 + Random.nextInt(90)
                hold()
            }
            Phase.HOLD -> {
                ripe = group.flaws(Shot(from, tick)).all { it == null }
                if (demo && (ripe && lateness-- < 0 || !ripe && since > 200) || since >= BREATH) shoot()
            }
            Phase.REVEAL -> if (since > if (print.perfect) PERFECT else FLAWED) proceed()
            Phase.POSE -> if (since > AWAY) home()
            Phase.ALBUM -> if (since > AWAY) home()
        }
    }

    companion object {
        /** A group needs so long to come in, and a finger so long to stop skipping. */
        const val ARRIVAL = 26

        /** Anything shorter isn't a hold. */
        const val TAP = 20
        const val SKIP = 80
        const val PERFECT = 165
        const val FLAWED = 235

        /** Whoever does nothing for so long has left the booth. */
        const val AWAY = 60 * SECOND
    }
}
