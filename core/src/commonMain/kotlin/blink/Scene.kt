package blink

/** A group needs so long to come in, in ticks. */
const val ARRIVAL = 24

/** So long a pigeon takes to come or go. */
const val FLIGHT = 26

/** So long everybody has to look good at the same time until the camera believes it. */
const val SURE = 18

/** With a friend around it looks twice as long, and that's the moment the friend waits for. */
const val HEED = 36

/** When only the photobomber is in the way, the camera waits no longer than this. */
const val TRAP = 44

/** Whoever goes somewhere else in the last moment leaves at least so much time to follow them. */
const val CATCH = 39

/** For a stranger, whom nobody has asked for, there is more time. */
const val STRANGE = 90

/** However late somebody comes up, there is still so much time to see them and to do something about it. */
const val CHANCE = 75

/** Two pokes as fast as this were meant as one. */
private const val TWICE = 16

/** Nobody can see something and stop their finger any faster. */
const val SIGHT = 14

/** Whoever has just chased a pigeon off a face didn't mean the face. */
private const val SLIP = 30

/** Something that a finger can hit. */
sealed interface Target
data class Someone(val guest: Int) : Target
data class Pigeon(val guest: Int) : Target
data object Bomber : Target

/** What a finger did. */
enum class Touch { NOTHING, POKE, NUDGE, WARN, CROSS, SHOO, WIPE, BONK, CLING }

/** The first time a friend comes up, one poke sends them away. After that they hold on, and it takes so many. */
const val GRIP = 2

/** So long a friend who was sent away is still to blame when time is up. */
const val TEASED = 2 * SECOND

/** So often a face with a pie in it has to be wiped. */
const val WIPES = 4

/** Where a pigeon is on its way: [near] is 1 on the face of [guest]. */
class Wings(val guest: Int, val near: Double, val side: Int)

/**
 * Everything that happens in front of the camera until it takes its picture, which it does as soon as everybody looks good:
 * from that moment on nobody gets any worse by themselves, and only a friend or a finger can still spoil it.
 * Whoever plays [alone] sometimes meets a stranger. With a friend, that's what the friend is for. In a [gentle] scene the first
 * poke for nothing is only a warning.
 */
class Scene(val group: Group, private val patient: Boolean = false, private val alone: Boolean = true, private var gentle: Boolean = false) {
    /** Since the group came in. */
    var tick = 0
        private set

    /** When time is up. A [patient] camera only starts with the first poke. */
    private var due = if (patient) Int.MAX_VALUE else ARRIVAL + group.time
    val left get() = if (due == Int.MAX_VALUE) group.time else due - tick
    private val size = group.guests.size

    // Whoever comes in ready has just been told off by somebody else.
    private val poked = IntArray(size) { if (group.guests[it].ready) -20 else NONE }
    private val cross = mutableSetOf<Int>()
    private val hits = IntArray(size)

    /** When somebody last felt a finger, whether it helped or not. */
    val felt = IntArray(size) { NONE }
    private val landings = group.landings
    private val shooed = IntArray(landings.size) { NONE }
    private val wiped = IntArray(landings.size)
    private val cleared = IntArray(size) { NONE }
    private var bombAt = NONE
    private var place = 0
    private var gone = NONE
    private var good = 0
    private var trap = 0

    /** How often the photobomber has been hit since they came up. */
    private var smacks = 0

    /** So many hits it still takes until they let go. Whoever has just changed places has nothing to hold on to. */
    val grip get() = if (bomb == 0 || falling) 0 else (if (invited && !dodged && bombs < BOMBS - 1) GRIP else 1) - smacks

    /** The friend was in the picture already and has gone somewhere else before a finger came. */
    var dodged = false
        private set

    /** The photobomber was sent away and is on the way down. */
    var falling = false
        private set

    /** It is a friend who has come up, and not a stranger. */
    var invited = false
        private set

    /** A friend is around, or has just turned up. The camera takes its time then, because that's what a friend waits for. */
    private var watched = !alone

    /** Whether a friend has been in the way in the last few seconds. */
    val teased get() = bombs < BOMBS && tick - gone < TEASED

    /** Everybody has looked good at the same time, and they keep it up until the camera has clicked. */
    val sure get() = good > 0

    /** A finger hit the photobomber before anybody could have seen them. */
    private var early = false

    /** How long the photobomber has been there, or 0. */
    val bomb get() = if (bombAt == NONE) 0 else (tick - bombAt + 1).let { if (it in 1..BOMB) it else 0 }

    /** How often the friend can still come up in this picture. */
    var bombs = BOMBS
        private set
    val nerve get() = bombs > 0 && if (bomb == 0) gone == NONE || tick - gone >= NERVE else invited && !falling && bomb >= SIGHT

    private fun sits(n: Int) = tick >= landings[n].at + FLIGHT && shooed[n] == NONE

    val shot get() = Shot(
        tick, poked.map { if (it == NONE) NEVER else minOf(tick - it, NEVER - 1) }, cross.toSet(), bomb,
        landings.indices.filter(::sits).map { landings[it].guest }.toSet(), place,
    )

    /** All pigeons in the air or on somebody. */
    val wings get() = landings.withIndex().mapNotNull { (n, l) ->
        val side = if ((n + group.shift) % 2 == 0) -1 else 1
        // Whoever hasn't sat down yet goes back to where they came from.
        val back = if (shooed[n] < l.at + FLIGHT) side else -side
        if (shooed[n] == NONE) ease((tick - l.at).toDouble(), 0.0, FLIGHT.toDouble()).takeIf { it > 0 }?.let { Wings(l.guest, it, side) }
        else ease((tick - shooed[n]).toDouble(), 0.0, FLIGHT.toDouble()).takeIf { it < 1 }?.let { Wings(l.guest, 1 - it, back) }
    }

    /** The pigeon on [guest], or on its way to them, can still be chased away. */
    fun around(guest: Int) = sitting(guest) != null

    private fun sitting(guest: Int) = landings.indices.firstOrNull { landings[it].guest == guest && shooed[it] == NONE && tick > landings[it].at + FLIGHT / 2 }

    /** How much of the pie is left in the face of [guest], from 1 to 0. */
    fun mess(guest: Int): Double {
        val n = landings.indexOfFirst { it.guest == guest }
        return if (!group.messy || n < 0 || shooed[n] != NONE) 0.0 else 1 - wiped[n].toDouble() / WIPES
    }

    private fun start() {
        if (due == Int.MAX_VALUE) due = tick + group.time
    }

    fun touch(target: Target): Touch = when (target) {
        is Someone -> poke(target.guest)
        is Pigeon -> {
            // One that is still on its way can be shooed, too.
            val n = sitting(target.guest)
            if (n == null) Touch.NOTHING
            else if (group.messy && ++wiped[n] < WIPES) Touch.WIPE
            else Touch.SHOO.also { shoo(n); cleared[target.guest] = tick }
        }
        Bomber -> if (bomb in SIGHT..BOMB - FALL && !falling) smack() else Touch.NOTHING.also { if (bomb in 1 until SIGHT) early = true }
    }

    /** Down again, faster than they came, or not yet. */
    private fun smack(): Touch {
        early = false
        if (grip > 1) return Touch.CLING.also { smacks++ }
        trap = 0
        bonk()
        return Touch.BONK
    }

    /** One that is still on its way turns around where it is. */
    private fun shoo(n: Int) {
        shooed[n] = minOf(tick, tick - (landings[n].at + FLIGHT - tick))
    }

    private fun bonk() {
        falling = true
        bombAt = tick - BOMB + FALL
        gone = tick + FALL
    }

    /** How much of what [guest] needs they have had: 0 before the first poke, 1 with the last. */
    fun part(guest: Int) = (hits[guest].toDouble() / group.guests[guest].need).coerceAtMost(1.0)

    /** So many pokes are still missing. */
    fun lacks(guest: Int) = (group.guests[guest].need - hits[guest]).coerceAtLeast(0)

    /** A poke that shows how it's done. The camera doesn't start for that. */
    fun show(guest: Int) {
        felt[guest] = tick
        poked[guest] = tick
    }

    private fun poke(g: Int): Touch {
        start()
        val before = felt[g]
        felt[g] = tick
        if (g in cross) {
            // A finger that hits twice doesn't mean to say sorry. Later, one more poke makes up for it.
            if (tick - before < TWICE) return Touch.NUDGE
            val over = tick - poked[g] >= SULK * SECOND
            cross -= g
            poked[g] = tick
            if (!over) return Touch.POKE
            poked[g] = NONE
        }
        // A spy who was found runs and doesn't turn back, and the next tap in the same place means nobody else.
        if (group.guests.indices.any { group.guests[it].who.habit == Habit.SPY && poked[it] != NONE } && g !in cross) return Touch.NUDGE
        val way = way(g)
        // Under a pigeon, too, somebody can be fine.
        if (g in shot.birds && flaw(group.guests[g], group.face(g, shot)) == null) return Touch.NUDGE
        if (group.content(g, shot)) {
            // Whoever pushes somebody aside means the one behind.
            behind(g)?.let { return poke(it) }
            // The first group is for trying things out.
            if (patient) return Touch.NUDGE
            // In the air nobody can be helped, and a finger that hits twice, or before it could see what the first time did, means no harm.
            if (group.call == Call.JUMP || before != NONE && tick - before < TWICE || poked[g] != NONE && tick - poked[g] < way + SIGHT || tick - cleared[g] < SLIP) return Touch.NUDGE
            if (gentle) return Touch.WARN.also { gentle = false }
            cross += g
            poked[g] = tick
            return Touch.CROSS
        }
        if (++hits[g] < group.guests[g].need) return Touch.NUDGE
        // It is on its way already.
        if (poked[g] != NONE && tick - poked[g] < way) return Touch.NUDGE
        // One poke is enough for both.
        behind(g)?.let { poked[it] = tick }
        poked[g] = tick
        return Touch.POKE
    }

    /** Whoever can't be seen behind [front]. */
    fun behind(front: Int) = group.guests.indices.firstOrNull { group.guests[it].behind == front && group.flaw(it, shot) == Flaw.HIDDEN }

    /** How long a poke takes to show, in ticks. */
    private fun way(g: Int) = group.guests[g].who.let { if (it.habit == Habit.SPY) RUN else maxOf(TWICE, ((it.hears + it.warms) * SECOND).toInt() + 6) }

    /** Somebody who was poked in time is still about to do what they were told. */
    private fun coming(now: Shot) = poked.indices.any { poked[it] in tick - way(it)..due && it !in cross && group.flaw(it, now) != null }

    /**
     * A friend can't resist and comes up [at] a place from 0 on the left to 4 on the right. Whoever is there already goes somewhere else.
     * False if they have to wait or have had their share.
     */
    fun bomb(at: Int = 0): Boolean {
        if (!nerve) return false
        dodged = bomb > 0
        trap = if (dodged) minOf(trap, TRAP - CATCH) else 0
        early = false
        bombs--
        watched = true
        bombAt = tick
        falling = false
        invited = true
        smacks = 0
        // The other side is always somewhere else.
        place = if (!dodged || at != place) at else if (at == PLACES / 2) 0 else PLACES - 1 - at
        gone = tick + BOMB
        linger()
        return true
    }

    private fun linger() {
        if (due != Int.MAX_VALUE) due = maxOf(due, tick + CHANCE)
    }

    /**
     * All of them hold their breath, except those who have been poked for nothing. A face follows from when it was poked, so whoever
     * is about to change was poked a tick later than they really were. The picture is drawn from the same numbers.
     */
    private fun hold() {
        for (g in poked.indices) if (g !in cross && group.flaw(g, shot) != null) poked[g]++
        for (n in landings.indices) if (shooed[n] == NONE && tick >= landings[n].at) shoo(n)
    }

    /** The next tick. Gives back the picture, once there is one. */
    fun step(): Shot? {
        tick++
        if (sure) hold()
        if (alone && !sure && tick in group.entrances && bomb == 0) {
            bombAt = tick
            falling = false
            invited = false
            dodged = false
            smacks = 0
            linger()
            // On one of the sides, where nobody is hidden for long.
            place = if ((group.shift + tick) % 2 == 0) 0 else PLACES - 1
        }
        if (early && bomb >= SIGHT) smack()
        // Whoever has done everything right mustn't lose because something came down in the last second.
        if (landings.indices.any { shooed[it] == NONE && landings[it].at + FLIGHT == tick }) linger()
        val now = shot
        good = if (due != Int.MAX_VALUE && group.pretty(now)) good + 1 else 0
        if (bomb == 0) { falling = false; early = false }
        // While the friend changes places the camera goes on waiting for them.
        trap = if (good > 0 && !falling && (now.bombed || dodged && bomb > 0)) trap + 1 else 0
        // What a code can keep.
        if (due == Int.MAX_VALUE && tick > (1 shl Round.TICK_BITS) / 2) tick = 0
        return if (good >= (if (watched) HEED else SURE) && now.bomb == 0 || trap >= (if (invited) TRAP else STRANGE)) now else if (tick >= due && !falling && !coming(now)) group.shoot(now) else null
    }

    private companion object {
        const val NONE = Int.MIN_VALUE / 2

        /** So long a spy needs to run away. */
        const val RUN = 36

        /** So long the photobomber takes to go down. */
        const val FALL = 12
    }
}
