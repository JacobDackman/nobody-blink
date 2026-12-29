package blink

import blink.Dial.*
import kotlin.math.abs

/** Somebody in the picture. [seed] is the number they were made from, [behind] who stands in the way. */
data class Guest(val seed: Int, val look: Look, val who: Manner, val behind: Int? = null) {
    val name get() = name(seed)
}

/** People who want their picture taken. */
data class Group(val name: String, val guests: List<Guest>, val tries: Int)

/** What is wrong with a face in a picture, the funniest first. */
enum class Flaw(val word: String) {
    GUM("gum!"), SNEEZE("achoo"), TONGUE("bleh"), NOSE("nose!"), YAWN("yawn"), BLINK("blink"), HIDDEN("who?"), AWAY("hello?"), GLUM("smile!")
}

/** Looks at a face the way everybody looks at a picture: at what can be seen, not at what it was meant to be. */
fun flaw(guest: Guest, face: Face): Flaw? = when {
    face[BUBBLE] > 0.22 -> Flaw.GUM
    guest.behind != null && face[HOP] < 0.62 -> Flaw.HIDDEN
    guest.who.habit == Habit.SNEEZE && abs(face[PITCH]) > 0.35 -> Flaw.SNEEZE
    face[TONGUE] > 0.4 -> Flaw.TONGUE
    guest.who.habit == Habit.NOSE && face[ARM_R] > 0.45 -> Flaw.NOSE
    guest.who.habit == Habit.YAWN && face[OPEN] > 0.6 -> Flaw.YAWN
    maxOf(face[LID_L], face[LID_R]) > 0.4 -> Flaw.BLINK
    abs(face[YAW]) > 0.3 || abs(face[LOOK_X]) > 0.5 || abs(face[LOOK_Y]) > 0.6 -> Flaw.AWAY
    face[SMILE] < 0.55 -> Flaw.GLUM
    else -> null
}

/** One picture: when the photographer began to say "cheese" and when the shutter closed, in ticks. */
data class Shot(val from: Int, val at: Int)

/** The face of a guest at a tick, if the photographer says "cheese" since [from]. */
fun Guest.face(tick: Int, from: Int?): Face =
    act(who, tick / SECOND.toDouble(), from?.let { (tick - it) / SECOND.toDouble() })

/** What is wrong with everybody in a picture. */
fun Group.flaws(shot: Shot) = guests.map { flaw(it, it.face(shot.at, shot.from)) }

/** For somebody who starts to say "cheese" at [from]: the longest time in ticks in which the picture would be perfect. */
fun Group.window(from: Int, most: Int = 4 * SECOND): Int {
    var best = 0
    var run = 0
    for (at in from..from + most) {
        run = if (guests.all { flaw(it, it.face(at, from)) == null }) run + 1 else 0
        best = maxOf(best, run)
    }
    return best
}
