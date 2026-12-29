package blink

import blink.Dial.*
import kotlin.math.abs

/** Somebody in the picture. [seed] is the number they were made from, [behind] who stands in the way. */
data class Guest(val seed: Int, val look: Look, val who: Manner, val behind: Int? = null) {
    val name get() = name(seed)
}

/**
 * People who want their picture taken. [kind] is how many ticks late a finger may be, [bomber] who comes along when a friend
 * can't resist, and [shift] moves what the [twist] does, so that it's never the same.
 */
data class Group(val guests: List<Guest>, val kind: Int, val bomber: Int, val twist: Twist? = null, val shift: Int = 0) {
    val call get() = guests.first().who.call

    /** So long the photographer can hold the button, in ticks. Shortly after that there's nobody left who still smiles. */
    val breath get() = guests.minOf {
        val w = it.who
        ((w.hears + w.holds + if (w.call == Call.CHEESE) w.warms + 1.6 else w.warms + 0.6) * SECOND).toInt()
    }.coerceAtLeast(guests.maxOf { ((it.who.hears + it.who.warms) * SECOND).toInt() } + SECOND)
}

/** What is wrong with a face in a picture, the funniest first. */
enum class Flaw(val word: String) {
    BOMB("photobomb!"), BIRD("pigeon!"), LATE("wait!"), GUM("gum!"), SNEEZE("achoo"), TONGUE("bleh"), NOSE("nose!"), YAWN("yawn"), BLINK("blink"), GROUND("jump!"), PEEK("peek!"), BORING("boring!"),
    AWAY("hello?"), GLUM("smile!"), HIDDEN("hiding!")
}

/** Looks at a face the way everybody looks at a picture: at what can be seen, not at what it was meant to be. */
fun flaw(guest: Guest, face: Face): Flaw? = when {
    guest.who.call == Call.JUMP -> if (face[HOP] < 0.3) Flaw.GROUND else null
    guest.who.call == Call.NAP -> if (minOf(face[LID_L], face[LID_R]) < 0.7) Flaw.PEEK else null
    guest.who.call == Call.SILLY -> if (face[SILLY] < 0.55) Flaw.BORING else null
    face[BUBBLE] > 0.22 -> Flaw.GUM
    guest.behind != null && face[HOP] < 0.62 -> Flaw.HIDDEN
    guest.who.habit == Habit.SNEEZE && abs(face[PITCH]) > 0.35 -> Flaw.SNEEZE
    face[TONGUE] > 0.4 -> Flaw.TONGUE
    guest.who.habit == Habit.NOSE && face[ARM_R] > 0.45 -> Flaw.NOSE
    guest.who.habit == Habit.YAWN && face[OPEN] > 0.6 -> Flaw.YAWN
    maxOf(face[LID_L], face[LID_R]) > 0.32 -> Flaw.BLINK
    abs(face[YAW]) > 0.3 || abs(face[LOOK_X]) > 0.5 || abs(face[LOOK_Y]) > 0.6 -> Flaw.AWAY
    face[SMILE] < 0.4 -> Flaw.GLUM
    else -> null
}

/**
 * One picture: when the photographer began to say "cheese" and when the shutter closed, in ticks. [bomb] is how long the
 * photobomber had been there, 0 if nobody was.
 */
data class Shot(val from: Int, val at: Int, val bomb: Int = 0) {
    /** -1 if the photobomber comes from the left, 1 if from the right. */
    val side get() = if ((at - bomb) % 2 == 0) -1 else 1
    val bombed get() = bomb > 0 && bombFace(this)[HOP] > 0.35
}

/** So long somebody stays who has no business in the picture, and so long until they dare again. */
const val BOMB = 54
const val NERVE = 150

/** The face of the photobomber: up from below, the silliest there is, and gone. */
fun bombFace(shot: Shot): Face {
    val t = shot.bomb / SECOND.toDouble()
    val trick = (shot.at - shot.bomb) / 7
    return act(Manner(Habit.HOP, 0.0, 2.6, 9.0, 0.0, Call.SILLY, trick), t, t + 0.3).also {
        it[HOP] = bump(t, 0.0, 0.13, 0.66, BOMB / SECOND.toDouble())
        it[LEAN] -= 0.18 * shot.side
    }
}

/** The face of a guest at a tick, if the photographer says "cheese" since [from]. */
fun Guest.face(tick: Int, from: Int?): Face =
    act(who, tick / SECOND.toDouble(), from?.let { (tick - it) / SECOND.toDouble() })

/** Everybody's face, with a head turned after whoever has just come up. */
fun Group.face(guest: Int, tick: Int, from: Int?, bomb: Int): Face {
    val face = guests[guest].face(tick, from)
    if (guest == runner) hurry(face, tick, away(tick))
    if (bomb == 0) return face
    val t = bomb / SECOND.toDouble()
    val k = bump(t, 0.12, 0.3, 0.75, 1.0)
    val side = Shot(tick, tick, bomb).side
    face.pull(Dial.YAW, side * 0.95, k)
    face.pull(Dial.LOOK_X, side * 0.9, k)
    face.pull(Dial.LOOK_Y, 0.4, k)
    face.pull(Dial.BROW, 1.0, k)
    if (call == Call.CHEESE) face.pull(Dial.SMILE, 0.45, k)
    return face
}

private fun Group.flaw(guest: Int, tick: Int, from: Int?, bomb: Int = 0) =
    outside(guest, tick) ?: flaw(guests[guest], face(guest, tick, from, bomb))

/** What is wrong with everybody in a picture. */
fun Group.flaws(shot: Shot) = guests.indices.map { flaw(it, shot.at, shot.from, shot.bomb) }

/** Whether everybody looks good. */
fun Group.fine(tick: Int, from: Int?, bomb: Int = 0) = guests.indices.all { flaw(it, tick, from, bomb) == null }

/** The picture somebody gets who lets go at [at]. A finger is always a bit late, so the camera keeps the best of the last moments, as real ones do. */
fun Group.shoot(from: Int, at: Int, bomb: Int = 0): Shot =
    (maxOf(from, at - kind)..at).map { Shot(from, it, (bomb - at + it).coerceAtLeast(0)) }
        .maxWith(compareBy({ s -> flaws(s).count { it == null } - if (s.bombed) 1 else 0 }, { it.at }))

/** For somebody who starts to say "cheese" at [from]: the longest time in ticks in which the picture would be perfect. */
fun Group.window(from: Int, most: Int = 4 * SECOND): Int {
    var best = 0
    var run = 0
    // Every third tick will do, and phones have to do it too.
    for (at in from..from + most step 3) {
        run = if (fine(at, from)) run + 3 else 0
        best = maxOf(best, run)
    }
    return best
}
