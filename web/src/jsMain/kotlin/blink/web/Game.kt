package blink.web

import blink.*
import kotlin.random.Random

/** In [POSE] the camera waits until everybody looks good, or time is up. */
enum class Phase { TITLE, POSE, REVEAL, ALBUM }

enum class News { TOUCH, LAND, BOMB, BEEP, CLICK, NEXT, AGAIN, ALBUM, HOME }

/** What the title shows by itself, one after the other: how to play, and then the best there is. Null is the first group. */
private val SHOW = listOf(null, Special.TROPHY, Special.SPY, Special.PARK, null, Special.PIES, Special.NURSERY)

/** On the title, so long without a visitor until the camera plays by itself. */
private const val ALONE = 11 * SECOND

/** Two friends who swap places need longer for that. */
private const val SWAP = 60 * SECOND

/** So many have to have been here before all of them are shown, and for so long. */
private const val MANY = 10
private const val PARADE = 9 * SECOND

/** A round: one group after the other, until three pictures went wrong or the film is full. */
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

    /** Everybody who came today is on the screen. */
    var parade = false
        private set
    val prints = mutableListOf<Print>()

    /** The group before this one. */
    var before: Group? = null
        private set

    /** Another two pictures may go wrong, and then one, and then none. */
    var lives = LIVES
        private set
    val score get() = total(prints)

    /** So many perfect pictures one after the other. */
    val row get() = prints.takeLastWhile { it.perfect }.size

    /** Two friends swap places: this is the round to beat. */
    var rival: Round? = null
        private set

    /** What the player has earned as the friend, in the round before. */
    var lead = 0
        private set

    /** All that the player has, and all that the other one has: their stars, and some for every picture they have ruined. */
    val mine get() = score + lead
    val theirs get() = (rival?.score ?: 0) + spoils

    /** What the friend at the other button has earned in this round. */
    val spoils get() = ruined * SPOILS + teased * TEASE
    private var turn = 0

    /** For so long everybody on the title has looked good. */
    private var well = 0

    /** Nobody has touched anything for so long. */
    private var quiet = 0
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

    /** Whether there is a friend at all. Somebody alone tries a key once, and then never again. */
    val friend get() = tries > 1 || spoils > 0

    /** How often a friend has come up. */
    var tries = 0
        private set

    /** A friend couldn't wait for the second group. */
    val eager get() = number == 0 && phase == Phase.POSE && !demo && since - pressed < 2 * SECOND
    private var pressed = -9 * SECOND

    /** The friend was too late: the camera had clicked already. */
    var missed = -9 * SECOND
        private set

    /** The friend's key came too soon after the last time, and did nothing. */
    var refused = -9 * SECOND
        private set

    /** The same two play again, and this is who begins. */
    var rematch = ""
        private set

    /** The first poke for nothing of a game is forgiven. */
    private var warned = false

    /** Somebody has been fetched from the edge, so that doesn't need to be shown any more. */
    var fetched = false

    /** How many pictures a friend has ruined. */
    var ruined = 0
        private set

    /** In how many pictures the friend wasn't there any more at the end, but had cost so much time that it went wrong. */
    private var teased = 0

    /** What the friend gets for the last picture. */
    var prize = 0
        private set

    /** The friend is in the picture. */
    var sabotaged = false
        private set
    var on: (News) -> Unit = {}

    init {
        home()
    }

    private fun enter(next: Group) {
        scene = Scene(next, patient = number == 0, alone = !friend, gentle = !warned)
        shown = -1
        aimed = -1
    }

    /** The other one takes the camera now, and has something to beat. */
    fun swap() {
        val last = round
        val earned = spoils
        home()
        rival = last
        lead = earned
        on(News.HOME)
    }

    /** The first group already waits behind the title: the first poke starts the camera. */
    fun home() {
        rival = null
        lead = 0
        quiet = 0
        seed = Random.nextInt(1, 1 shl 20)
        visitors = book.visitors()
        prints.clear()
        number = 0
        ruined = 0
        teased = 0
        refused = -9 * SECOND
        rematch = ""
        tries = 0
        warned = false
        fetched = false
        lives = LIVES
        before = null
        demo = false
        parade = false
        enter(cast(seed, 0, visitors, book.team))
        to(Phase.TITLE)
        on(News.HOME)
    }

    private fun to(next: Phase) {
        phase = next
        since = 0
        touchedAt = 0
        pressed = -9 * SECOND
        missed = -9 * SECOND
        refused = -9 * SECOND
    }

    /** Both have had the camera, and want to know it again. Whoever is second knows what there is to beat, so the winner begins. */
    fun rematch() {
        val first = if (mine == theirs) "Rematch!" else "Rematch! The winner starts!"
        home()
        rematch = first
    }

    /** Somebody with a phone has seen the title already. The first group waits for a poke all the same. */
    fun again() {
        home()
        enter(group)
        to(Phase.POSE)
    }

    /** A friend has the other button: up comes somebody who has no business in the picture. */
    fun bomb(place: Int = Random.nextInt(PLACES)) {
        quiet = 0
        if (number == 0) pressed = since
        if (phase == Phase.REVEAL && !demo) missed = since
        if (demo || number == 0 || phase != Phase.POSE) return
        if (!scene.bomb(place)) { refused = since; return }
        tries++
        on(News.BOMB)
    }

    /** Somebody is there, whatever it is they touch. */
    fun stir() {
        quiet = 0
    }

    /** A finger comes down on somebody, or on nobody. */
    fun poke(on: Target?) {
        quiet = 0
        if (demo || parade) return home()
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
        sabotaged = shot.bombed && scene.invited
        if (sabotaged) ruined++
        val lost = number > 0 && !demo && !print.perfect
        val late = lost && !sabotaged && scene.teased
        if (late) teased++
        prize = if (sabotaged) SPOILS else if (late) TEASE else 0
        // The first group is for trying things out. A friend in the picture is worth something to the friend, but only faces that aren't right cost a heart.
        if (print.flaws.any { it != null && !(it == Flaw.BOMB && sabotaged) } && number > 0 && !demo) lives--
        to(Phase.REVEAL)
        on(News.CLICK)
    }

    private fun proceed() {
        if (demo) return home()
        if (lives == 0 || number == FILM - 1) {
            round = Round.of(seed, visitors, prints, book.next(), book.event, book.team)
            book.add(round)
            to(Phase.ALBUM)
            return on(News.ALBUM)
        }
        before = group
        val again = number == 0 && !print.perfect
        if (again) prints.clear() else number++
        enter(if (again) group else cast(seed, number, visitors, book.team))
        to(Phase.POSE)
        on(if (again) News.AGAIN else News.NEXT)
    }

    /** The player would rather be somebody else in the next picture. */
    fun another() {
        round = Round.of(seed, visitors, prints, Book.somebody(), book.event, book.team)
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
        if (demo) scene.touch(if (guest in scene.shot.birds) Pigeon(guest) else Someone(guest)) else scene.show(guest)
    }

    fun tick() {
        since++
        quiet++
        // Whoever tapped once and went on, or was called away in the middle of a round.
        if (!demo && quiet > LEFT && (phase == Phase.POSE || phase == Phase.REVEAL)) return home()
        when (phase) {
            Phase.TITLE -> if (parade) { if (since > PARADE) home() } else {
                scene.step()
                // Everybody looks good, so nobody needs a visitor any more. The fun begins again.
                well = if (group.guests.indices.all { group.flaw(it, scene.shot) == null }) well + 1 else 0
                if (well > CONTENT) { well = 0; enter(group) }
                // A finger shows what fingers are for: first whom, then what.
                if (since % HINT == HINT / 6) aim()
                if (since % HINT == HINT / 2 && aimed >= 0) show(aimed)
                // Two who have gone away in the middle of their match won't come back for it.
                if (rival != null) return if (minOf(since, quiet) > SWAP) home() else Unit
                val alone = since > ALONE
                // Everybody who came today is the second thing to see.
                if (alone && turn % (SHOW.size + 1) == 1) {
                    turn++
                    if (book.crowd().size >= MANY) { parade = true; to(Phase.TITLE) }
                } else if (alone) {
                    demo = true
                    clumsy = false
                    val next = (turn++ % (SHOW.size + 1) - 1).coerceAtLeast(0)
                    val what = SHOW[next]
                    if (what == null) {
                        clumsy = next > 0
                        enter(group)
                    } else {
                        // Some game has such a group early on.
                        val (from, n) = generateSequence { Random.nextInt(1, 1 shl 20) }.firstNotNullOf { s -> (4..8).firstOrNull { cast(s, it).special == what }?.let { s to it } }
                        number = n
                        enter(cast(from, n, visitors, book.team))
                    }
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
            Phase.REVEAL -> if (since > if (!print.perfect) FLAWED else if (print.crown) CROWN else if (number < 3) PERFECT else QUICK) proceed()
            Phase.ALBUM -> if (minOf(since, quiet) > AWAY) home()
        }
    }

    /** Nobody is at the camera, so it does what a visitor would do. */
    private fun play() {
        // Some things have to go quickly.
        val beat = when (group.special) { Special.PIES -> 7; Special.NURSERY -> 16; Special.PARK -> 24; Special.TROPHY -> 30; else -> 60 }
        if (group.special == Special.SPY && since < 100) return
        if (since < ARRIVAL + 10) return
        if (since % beat == beat * 2 / 5) aim()
        if (since % beat == beat * 9 / 10) { if (clumsy && since > 60) show(0) else if (aimed >= 0) show(aimed) }
    }

    companion object {
        const val LIVES = 3

        /** So many stars a friend gets for a ruined picture. */
        const val SPOILS = 5

        /** And so many if they had been sent away, but time was up because of them. */
        const val TEASE = 2
        private const val HINT = 210
        private const val PUZZLED = 100

        /** So long everybody on the title may look good. */
        private const val CONTENT = 80

        /** A finger needs so long to stop poking. */
        const val SKIP = 45

        /** By then everybody has seen the last page, and nobody pokes any more. Until then the buttons are pale. */
        const val READY = 60

        /** By then everybody has seen whose fault it was. */
        const val SEEN = 80
        const val PERFECT = 130

        /** Whoever has seen a few perfect pictures wants the next group. */
        const val QUICK = 75
        const val FLAWED = 165

        /** A whole film is worth a moment. */
        const val CROWN = 200

        /** Nobody plays any more, so the booth has to be ready for somebody else. */
        const val LEFT = 20 * SECOND

        /** Whoever does nothing for so long on the last page has their pictures by now. */
        const val AWAY = 60 * SECOND
    }
}
