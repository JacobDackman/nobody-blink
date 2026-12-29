package blink.web

import blink.*
import kotlin.random.Random

enum class Phase { TITLE, POSE, HOLD, REVEAL, ALBUM }

enum class News { HOLD, BOMB, TAP, CLICK, DROP, NEXT, AGAIN, ALBUM, HOME }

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

    /** The first group comes with help, and so does every other after a picture that went wrong. */
    val learned get() = !demo && number > 0 && tries == 0

    /** When the photobomber last came up. */
    private var bombAt = -NERVE

    /** How long the photobomber has been there, or 0. */
    val bomb get() = (tick - bombAt + 1).let { if (it in 1..BOMB) it else 0 }
    val nerve get() = tick - bombAt >= NERVE

    /** A friend has the other button: up comes somebody who has no business in the picture. */
    fun bomb() {
        if (demo || number == 0 || !nerve || phase != Phase.POSE && phase != Phase.HOLD) return
        bombAt = tick
        on(News.BOMB)
    }
    /** Would it still be perfect after the time a finger needs to obey? Only then "Let go!" is good advice. */
    val now get() = ripe && (3..REACT step 3).all { ahead -> group.flaws(Shot(from, tick + ahead)).all { it == null } }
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
        bombAt = -NERVE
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
        prints += Print(number, group, group.shoot(from, tick, bomb))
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
        bombAt = -NERVE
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
                ripe = bomb == 0 && group.flaws(Shot(from, tick)).all { it == null }
                if (demo && (ripe && lateness-- < 0 || !ripe && since > 200) || since >= BREATH) shoot()
            }
            Phase.REVEAL -> if (since > if (print.perfect) PERFECT else FLAWED) proceed()
            Phase.POSE -> if (since > AWAY) home()
            Phase.ALBUM -> if (since > AWAY) home()
        }
    }

    companion object {
        /** Nobody can say "cheese" for longer than this. */
        const val BREATH = 8 * SECOND - 1

        /** A group needs so long to come in, and a finger so long to stop skipping. */
        const val ARRIVAL = 26

        /** Anything shorter isn't a hold. */
        const val TAP = 20
        private const val REACT = 12
        const val SKIP = 80
        const val PERFECT = 165
        const val FLAWED = 235

        /** Whoever does nothing for so long has left the booth. */
        const val AWAY = 60 * SECOND
    }
}
