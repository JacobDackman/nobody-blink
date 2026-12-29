package blink.web

import blink.*
import kotlin.random.Random

/** In [POSE] the camera counts down. */
enum class Phase { TITLE, POSE, REVEAL, ALBUM }

enum class News { POKE, SHOO, BONK, LAND, BOMB, BEEP, CLICK, NEXT, AGAIN, ALBUM, HOME }

/** Something that a finger can hit. */
sealed interface Target
data class Someone(val guest: Int) : Target
data object Pigeon : Target
data object Bomber : Target

/** Where the pigeon is on its way: [near] is 1 on the face of [guest]. */
class Flight(val guest: Int, val near: Double, val side: Int)

/** On the title, so long without a visitor until the camera plays by itself. */
private const val ALONE = 11 * SECOND

/** A round: one group after the other, until three pictures went wrong. */
class Game(private val book: Book) {
    var phase = Phase.TITLE
        private set
    var seed = 0
        private set
    var visitors = emptyList<Int>()
        private set
    var number = 0
        private set

    /** Time since the group came in, and since the phase began, in ticks. */
    var tick = 0
        private set
    var since = 0
        private set

    /** When the shutter closes. */
    private var due = 0
    val left get() = due - tick

    /** The camera plays by itself, to show how it's done. */
    var demo = false
        private set
    private var clumsy = false
    val prints = mutableListOf<Print>()
    lateinit var group: Group
        private set

    /** The group before this one. */
    var before: Group? = null
        private set

    /** Another two pictures may go wrong, and then one, and then none. */
    var lives = LIVES
        private set
    val score get() = prints.sumOf { it.stars }
    val print get() = prints.last()
    lateinit var round: Round
        private set

    /** When each guest was poked last. */
    private var poked = IntArray(0)

    /** Whom the finger on the title or in the demonstration has poked last, and when. */
    var shown = 0
        private set
    var shownAt = -NEVER
        private set

    private var visit = 0
    private var lands = 0
    private var sits = false
    private var left0 = -NEVER
    private var sat = 0

    /** When the photobomber last came up. */
    private var bombAt = -NEVER

    /** When a friend last pressed the other button. */
    private var dared = -NEVER

    /** How long the photobomber has been there, or 0. */
    val bomb get() = (tick - bombAt + 1).let { if (it in 1..BOMB) it else 0 }
    val nerve get() = tick - dared >= NERVE && bomb == 0
    var on: (News) -> Unit = {}

    /** Who was poked last, for the voice that answers. */
    var last = 0
        private set

    init {
        home()
    }

    /** What the camera sees now. */
    val shot get() = Shot(tick, poked.map { if (it < 0) NEVER else minOf(tick - it, NEVER) }, bomb, if (sits) group.perch(visit) else null)

    /** The pigeon that comes, and the one that has had enough. */
    val flights get() = buildList {
        if (group.twist != Twist.BIRD) return@buildList
        val near = ease((tick - lands).toDouble(), -LANDING.toDouble(), 0.0)
        if (near > 0) add(Flight(group.perch(visit), near, side(visit)))
        val far = ease((tick - left0).toDouble(), 0.0, LANDING.toDouble())
        if (tick - left0 < LANDING && left0 >= 0) add(Flight(sat, 1 - far, -side(visit)))
    }

    private fun side(n: Int) = if (n % 2 == 0) -1 else 1

    private fun enter(next: Group) {
        group = next
        poked = IntArray(next.guests.size) { -1 }
        visit = 0
        sits = false
        lands = FIRST_LANDING
        left0 = -NEVER
        bombAt = -NEVER
        dared = -NEVER
        tick = 0
        due = ARRIVAL + next.time
    }

    /** The first group already waits behind the title: the first poke starts the camera. */
    fun home() {
        seed = Random.nextInt(1, 1 shl 20)
        visitors = book.visitors()
        prints.clear()
        number = 0
        lives = LIVES
        before = null
        enter(cast(seed, 0, visitors))
        demo = false
        shownAt = -NEVER
        to(Phase.TITLE)
        on(News.HOME)
    }

    private fun to(next: Phase) {
        phase = next
        since = 0
    }

    private fun start() {
        poked.fill(-1)
        // What a code can keep.
        if (tick > (1 shl Round.TICK_BITS) - 20 * SECOND) tick = 0
        due = tick + group.time
        to(Phase.POSE)
    }

    /** A friend has the other button: up comes somebody who has no business in the picture. */
    fun bomb() {
        if (demo || number == 0 || !nerve || phase != Phase.POSE) return
        dared = tick
        bombAt = tick
        on(News.BOMB)
    }

    /** A finger comes down on somebody, or on nobody. */
    fun poke(target: Target?) {
        if (demo) return home()
        when (phase) {
            Phase.TITLE -> if (target is Someone) {
                start()
                touch(target)
            }
            Phase.POSE -> target?.let(::touch)
            Phase.REVEAL -> if (since > if (print.perfect) SKIP else SEEN) proceed()
            Phase.ALBUM -> Unit
        }
    }

    private fun touch(target: Target) = when (target) {
        is Someone -> {
            last = target.guest
            poked[last] = tick
            on(News.POKE)
        }
        Pigeon -> if (sits) {
            sits = false
            sat = group.perch(visit)
            left0 = tick
            lands = tick + group.rest(++visit)
            on(News.SHOO)
        } else Unit
        // Down again, faster than they came.
        Bomber -> if (bomb in 1..BOMB - 12) {
            bombAt = tick - BOMB + 12
            on(News.BONK)
        } else Unit
    }

    private fun shoot() {
        prints += Print(number, group, group.shoot(shot))
        // The first group is for trying things out.
        if (!print.perfect && number > 0 && !demo) lives--
        to(Phase.REVEAL)
        on(News.CLICK)
    }

    private fun proceed() {
        if (demo) return home()
        if (lives == 0 || number == (1 shl Round.NUMBER_BITS) - 1) {
            round = Round.of(seed, visitors, prints, Book.somebody())
            book.add(round)
            to(Phase.ALBUM)
            return on(News.ALBUM)
        }
        if (number == 0 && !print.perfect) {
            start()
            return on(News.AGAIN)
        }
        number++
        before = group
        enter(cast(seed, number, visitors))
        to(Phase.POSE)
        on(News.NEXT)
    }

    /** The player would rather be somebody else in the next picture. */
    fun another() {
        round = Round.of(seed, visitors, prints, Book.somebody())
        book.change(round)
    }

    private fun show(guest: Int) {
        shown = guest
        shownAt = tick
        poked[guest] = tick
        last = guest
    }

    fun tick() {
        since++
        tick++
        when (phase) {
            Phase.TITLE -> {
                // A finger shows what fingers are for.
                if (since % HINT == HINT / 3) show((since / HINT) % group.guests.size)
                if (since > ALONE) {
                    demo = true
                    clumsy = Random.nextInt(3) > 0
                    start()
                }
            }
            Phase.POSE -> {
                if (demo) play()
                if (group.twist == Twist.BIRD && !sits && tick >= lands) {
                    sits = true
                    on(News.LAND)
                }
                if (group.twist == Twist.STRANGER && left == group.entrance() && bomb == 0) {
                    bombAt = tick
                    on(News.BOMB)
                }
                if (left <= 0) shoot() else if (left % SECOND == 0) on(News.BEEP)
            }
            Phase.REVEAL -> if (since > if (!print.perfect) FLAWED else if (number < 3) PERFECT else QUICK) proceed()
            Phase.ALBUM -> if (since > AWAY) home()
        }
    }

    /** Nobody is at the camera, so it does what a visitor would do. */
    private fun play() {
        if (left % 40 != 0 || clumsy && left < 120) return
        val now = shot
        group.guests.indices.firstOrNull { group.flaw(it, now) != null || group.face(it, now)[Dial.WORRY] > 0.3 }?.let(::show)
    }

    companion object {
        const val LIVES = 3

        /** A group needs so long to come in. */
        const val ARRIVAL = 24
        const val LANDING = 26
        private const val FIRST_LANDING = 70
        private const val HINT = 130

        /** A finger needs so long to stop poking. */
        const val SKIP = 50

        /** By then everybody has seen whose fault it was. */
        const val SEEN = 85
        const val PERFECT = 150

        /** Whoever has seen a few perfect pictures wants the next group. */
        const val QUICK = 105
        const val FLAWED = 200

        /** Whoever does nothing for so long has left the booth. */
        const val AWAY = 60 * SECOND
    }
}
