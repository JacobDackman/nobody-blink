package blink

/** A group needs so long to come in, in ticks. */
const val ARRIVAL = 24

/** So long a pigeon takes to come or go. */
const val FLIGHT = 26

/** So long everybody has to look good at the same time until the camera believes it. */
const val SURE = 18

/** With a friend around it looks twice as long, and that's the moment the friend waits for. */
const val HEED = 36

/** When only the photobomber is in the way, the camera waits no longer than this. Whoever jumps can't wait at all. */
const val TRAP = 60

/** Two pokes as fast as this were meant as one. */
private const val TWICE = 16

/** Nobody can see something and stop their finger any faster. */
private const val SIGHT = 14

/** Whoever has just chased a pigeon off a face didn't mean the face. */
private const val SLIP = 30

/** Something that a finger can hit. */
sealed interface Target
data class Someone(val guest: Int) : Target
data class Pigeon(val guest: Int) : Target
data object Bomber : Target

/** What a finger did. */
enum class Touch { NOTHING, POKE, NUDGE, WARN, CROSS, SHOO, WIPE, BONK }

/** So often a face with a pie in it has to be wiped. */
const val WIPES = 4

/** Where a pigeon is on its way: [near] is 1 on the face of [guest]. */
class Wings(val guest: Int, val near: Double, val side: Int)

/**
 * Everything that happens in front of the camera until it takes its picture, which it does as soon as everybody looks good.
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

    /** The photobomber was sent away and is on the way down. */
    private var falling = false

    /** When the photobomber could be seen last. */
    private var seen = NONE

    /** Whether a photobomber was just there, or still is: long enough for somebody to have missed something else. */
    val spooked get() = tick - seen < SECOND

    /** A finger hit the photobomber before anybody could have seen them. */
    private var early = false

    /** How long the photobomber has been there, or 0. */
    val bomb get() = if (bombAt == NONE) 0 else (tick - bombAt + 1).let { if (it in 1..BOMB) it else 0 }

    /** How often the friend can still come up in this picture. */
    var bombs = BOMBS
        private set
    val nerve get() = bombs > 0 && bomb == 0 && (gone == NONE || tick - gone >= NERVE)

    private fun sits(n: Int) = tick >= landings[n].at + FLIGHT && shooed[n] == NONE

    val shot get() = Shot(
        tick, poked.map { if (it == NONE) NEVER else minOf(tick - it, NEVER - 1) }, cross.toSet(), bomb,
        landings.indices.filter(::sits).map { landings[it].guest }.toSet(), place,
    )

    /** All pigeons in the air or on somebody. */
    val wings get() = landings.withIndex().mapNotNull { (n, l) ->
        val side = if ((n + group.shift) % 2 == 0) -1 else 1
        if (shooed[n] == NONE) ease((tick - l.at).toDouble(), 0.0, FLIGHT.toDouble()).takeIf { it > 0 }?.let { Wings(l.guest, it, side) }
        else ease((tick - shooed[n]).toDouble(), 0.0, FLIGHT.toDouble()).takeIf { it < 1 }?.let { Wings(l.guest, 1 - it, -side) }
    }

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
            val n = landings.indices.firstOrNull { landings[it].guest == target.guest && shooed[it] == NONE && tick > landings[it].at + FLIGHT / 2 }
            if (n == null) Touch.NOTHING
            else if (group.messy && ++wiped[n] < WIPES) Touch.WIPE
            else Touch.SHOO.also { shooed[n] = tick; cleared[target.guest] = tick }
        }
        // Down again, faster than they came.
        Bomber -> if (bomb in SIGHT..BOMB - FALL) Touch.BONK.also { bonk() } else Touch.NOTHING.also { if (bomb in 1 until SIGHT) early = true }
    }

    private fun bonk() {
        falling = true
        early = false
        bombAt = tick - BOMB + FALL
        gone = tick + FALL
    }

    /** How much of what [guest] needs they have had: 0 before the first poke, 1 with the last. */
    fun part(guest: Int) = (hits[guest].toDouble() / group.guests[guest].need).coerceAtMost(1.0)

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
        // How long the last poke takes to show.
        val who = group.guests[g].who
        val way = maxOf(TWICE, ((who.hears + who.warms) * SECOND).toInt() + 6)
        // Under a pigeon, too, somebody can be fine.
        if (g in shot.birds && flaw(group.guests[g], group.face(g, shot)) == null) return Touch.NUDGE
        if (group.content(g, shot)) {
            // Whoever pushes somebody aside means the one behind.
            group.guests.indices.firstOrNull { group.guests[it].behind == g && group.flaw(it, shot) == Flaw.HIDDEN }?.let { return poke(it) }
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
        poked[g] = tick
        return Touch.POKE
    }

    /** A friend can't resist and comes up [at] a place from 0 on the left to 4 on the right. False if they have to wait or have had their share. */
    fun bomb(at: Int = 0): Boolean {
        if (!nerve) return false
        bombs--
        bombAt = tick
        falling = false
        place = at
        gone = tick + BOMB
        return true
    }

    /** The next tick. Gives back the picture, once there is one. */
    fun step(): Shot? {
        tick++
        if (alone && tick in group.entrances && bomb == 0) {
            bombAt = tick
            falling = false
            // On one of the sides, where nobody is hidden for long.
            place = if ((group.shift + tick) % 2 == 0) 0 else PLACES - 1
        }
        if (early && bomb >= SIGHT) bonk()
        val now = shot
        if (now.bombed) seen = tick
        good = if (due != Int.MAX_VALUE && group.pretty(now)) good + 1 else 0
        if (bomb == 0) { falling = false; early = false }
        trap = if (good > 0 && now.bombed && !falling) trap + 1 else 0
        // What a code can keep.
        if (due == Int.MAX_VALUE && tick > (1 shl Round.TICK_BITS) / 2) tick = 0
        return if (good >= (if (alone || group.call == Call.JUMP) SURE else HEED) && now.bomb == 0 || trap >= if (group.call == Call.JUMP) SURE else TRAP) now else if (tick >= due && !falling) group.shoot(now) else null
    }

    private companion object {
        const val NONE = Int.MIN_VALUE / 2

        /** So long the photobomber takes to go down. */
        const val FALL = 12
    }
}
