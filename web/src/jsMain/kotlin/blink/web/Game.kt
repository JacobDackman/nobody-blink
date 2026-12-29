package blink.web

import blink.*
import kotlin.random.Random

/** In [POSE] the camera waits until everybody looks good, or time is up. */
enum class Phase { TITLE, POSE, REVEAL, ALBUM }

enum class News { TOUCH, LAND, BOMB, BEEP, CLICK, NEXT, AGAIN, ALBUM, HOME }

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
    lateinit var scene: Scene
        private set
    val group get() = scene.group

    /** Time since the phase began, in ticks. */
    var since = 0
        private set

    /** The camera plays by itself, to show how it's done. */
    var demo = false
        private set
    private var clumsy = false
    val prints = mutableListOf<Print>()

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

    /** What was touched last, and what came of it. */
    var target: Target = Someone(0)
        private set
    var touch = Touch.NOTHING
        private set

    /** Whom the finger on the title or in the demonstration has poked last, and when. */
    var shown = -1
        private set
    var shownAt = 0
        private set

    /** Whom the finger points at before it pokes, and since when. */
    var aimed = -1
        private set
    var aimedAt = 0
        private set

    /** The round is played with a finger or a mouse, so the keyboard belongs to the friend. */
    var fingers = true

    /** When a finger last came down. */
    private var touchedAt = 0

    /** Whether a friend had a hand in this picture. */
    private var meddled = false

    /** Whether there is a friend at all. */
    var friend = false
        private set

    /** How often a friend has come up. */
    var tries = 0
        private set

    /** A friend couldn't wait for the second group. */
    val eager get() = number == 0 && phase == Phase.POSE && !demo && since - pressed < 2 * SECOND
    private var pressed = -9 * SECOND

    /** The first poke for nothing of a game is forgiven. */
    private var warned = false

    /** Somebody has been fetched from the edge, so that doesn't need to be shown any more. */
    var fetched = false

    /** How many pictures a friend has ruined. */
    var ruined = 0
        private set

    /** Whoever had to look at a friend instead of the others missed something, and that's the friend's doing, too. */
    val sabotaged get() = meddled && !print.perfect
    var on: (News) -> Unit = {}

    init {
        home()
    }

    private fun enter(next: Group) {
        scene = Scene(next, patient = number == 0, alone = !friend, gentle = !warned)
        meddled = false
        shown = -1
        aimed = -1
    }

    /** The first group already waits behind the title: the first poke starts the camera. */
    fun home() {
        seed = Random.nextInt(1, 1 shl 20)
        visitors = book.visitors()
        prints.clear()
        number = 0
        ruined = 0
        tries = 0
        warned = false
        fetched = false
        friend = false
        lives = LIVES
        before = null
        demo = false
        enter(cast(seed, 0, visitors))
        to(Phase.TITLE)
        on(News.HOME)
    }

    private fun to(next: Phase) {
        phase = next
        since = 0
        touchedAt = 0
        pressed = -9 * SECOND
    }

    /** A friend has the other button: up comes somebody who has no business in the picture. */
    fun bomb(place: Int = Random.nextInt(PLACES)) {
        if (number == 0) pressed = since
        if (demo || number == 0 || phase != Phase.POSE || !scene.bomb(place)) return
        meddled = true
        friend = true
        tries++
        on(News.BOMB)
    }

    /** A finger comes down on somebody, or on nobody. */
    fun poke(on: Target?) {
        if (demo) return home()
        when (phase) {
            Phase.TITLE -> if (on is Someone) {
                // What the finger has shown doesn't count.
                enter(group)
                to(Phase.POSE)
                hit(on)
            }
            Phase.POSE -> on?.let(::hit)
            Phase.REVEAL -> if (since > if (print.perfect) SKIP else SEEN) proceed()
            Phase.ALBUM -> Unit
        }
    }

    private fun hit(what: Target) {
        target = what
        aimed = -1
        touchedAt = since
        touch = scene.touch(what)
        if (touch == Touch.WARN) warned = true
        on(News.TOUCH)
    }

    private fun shoot(shot: Shot) {
        prints += Print(number, group, shot)
        if (sabotaged) ruined++
        // The first group is for trying things out, and what only a friend has spoiled is the friend's point, but costs nobody a heart.
        if (!print.perfect && number > 0 && !demo && !(meddled && print.good == print.faces)) lives--
        to(Phase.REVEAL)
        on(News.CLICK)
    }

    private fun proceed() {
        if (demo) return home()
        if (lives == 0 || number == (1 shl Round.NUMBER_BITS) - 1) {
            round = Round.of(seed, visitors, prints, book.next())
            book.add(round)
            to(Phase.ALBUM)
            return on(News.ALBUM)
        }
        before = group
        val again = number == 0 && !print.perfect
        if (again) prints.clear() else number++
        enter(if (again) group else cast(seed, number, visitors))
        to(Phase.POSE)
        on(if (again) News.AGAIN else News.NEXT)
    }

    /** The player would rather be somebody else in the next picture. */
    fun another() {
        round = Round.of(seed, visitors, prints, Book.somebody())
        book.change(round)
    }

    /** The finger goes to whoever spoils the picture. */
    private fun aim() {
        val now = scene.shot
        aimed = group.guests.indices.firstOrNull { group.flaw(it, now) != null } ?: -1
        aimedAt = scene.tick
    }

    private fun show(guest: Int) {
        shown = guest
        aimed = -1
        shownAt = scene.tick
        if (demo) scene.touch(Someone(guest)) else scene.show(guest)
    }

    fun tick() {
        since++
        when (phase) {
            Phase.TITLE -> {
                scene.step()
                // A finger shows what fingers are for: first whom, then what.
                if (since % HINT == HINT / 6) aim()
                if (since % HINT == HINT / 2 && aimed >= 0) show(aimed)
                if (since > ALONE) {
                    demo = true
                    clumsy = Random.nextInt(3) == 0
                    enter(group)
                    to(Phase.POSE)
                }
            }
            Phase.POSE -> {
                if (demo) play()
                // Whoever doesn't know what to do in the first picture is shown.
                else if (number == 0 && since - touchedAt > PUZZLED && (aimed < 0 || group.flaw(aimed, scene.shot) == null)) aim()
                val birds = scene.shot.birds.size
                val bomb = scene.bomb
                val shot = scene.step()
                if (scene.shot.birds.size > birds && scene.tick > 1) on(News.LAND)
                if (bomb == 0 && scene.bomb > 0) on(News.BOMB)
                if (shot != null) shoot(shot) else if ((number > 0 || scene.left < group.time) && scene.left % SECOND == 0) on(News.BEEP)
            }
            Phase.REVEAL -> if (since > if (!print.perfect) FLAWED else if (number < 3) PERFECT else QUICK) proceed()
            Phase.ALBUM -> if (since > AWAY) home()
        }
    }

    /** Nobody is at the camera, so it does what a visitor would do. */
    private fun play() {
        if (since % 60 == 25) aim()
        if (since % 60 == 55) { if (clumsy && since > 60) show(0) else if (aimed >= 0) show(aimed) }
    }

    companion object {
        const val LIVES = 3
        private const val HINT = 210
        private const val PUZZLED = 100

        /** A finger needs so long to stop poking. */
        const val SKIP = 45

        /** By then everybody has seen whose fault it was. */
        const val SEEN = 80
        const val PERFECT = 130

        /** Whoever has seen a few perfect pictures wants the next group. */
        const val QUICK = 90
        const val FLAWED = 165

        /** Whoever does nothing for so long has left the booth. */
        const val AWAY = 60 * SECOND
    }
}
