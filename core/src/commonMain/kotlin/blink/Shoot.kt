package blink

import blink.Dial.*
import kotlin.math.abs

/**
 * Somebody in the picture. [seed] is the number they were made from, [behind] who stands in the way. It takes [need] pokes to
 * get through to them the first time. Whoever comes in [ready] doesn't need any, for now.
 */
data class Guest(val seed: Int, val look: Look, val who: Manner, val behind: Int? = null, val need: Int = 1, val ready: Boolean = false) {
    val name get() = name(seed)
}

/**
 * People who want their picture taken. They have [time] ticks to get it right. [bomber] is who comes along when a friend can't
 * resist, and [shift] moves what the [twist] does, so that it's never the same.
 */
data class Group(val guests: List<Guest>, val time: Int, val bomber: Int, val twist: Twist? = null, val shift: Int = 0, val special: Special? = null) {
    val call get() = guests.first().who.call
}

/** What is wrong with a face in a picture, and the word for it. */
enum class Flaw(val word: String) {
    BOMB("photobomb!"), SPY("a spy!"), PIE("yuck!"), BIRD("pigeon!"), CRY("waaah!"), CROSS("hey!"), GUM("gum!"), SNEEZE("achoo"), TONGUE("bleh"), NOSE("nose!"), YAWN("yawn"), GIGGLE("haha!"), BLUR("blurry!"), BLINK("zzz"), GROUND("jump!"), PEEK("peek!"),
    BORING("boring!"), AWAY("hello?"), GLUM("smile!"), HIDDEN("hiding!"), LATE("wait!"), WEAK("lift!");

    /** The funniest first, and last of all those where there is no face to laugh at. */
    val rank get() = ordinal + if (this in FACELESS) 100 else 0
}

private val FACELESS = setOf(Flaw.PIE, Flaw.BIRD, Flaw.HIDDEN, Flaw.LATE)

/** Looks at a face the way everybody looks at a picture: at what can be seen, not at what it was meant to be. */
fun flaw(guest: Guest, face: Face): Flaw? = when {
    face[TEARS] > 0.3 -> Flaw.CRY
    face[WORRY] < -0.4 -> Flaw.CROSS
    guest.who.call == Call.JUMP -> if (face[HOP] < 0.3) Flaw.GROUND else null
    guest.who.call == Call.NAP -> if (minOf(face[LID_L], face[LID_R]) < 0.7) Flaw.PEEK else null
    guest.who.call == Call.SILLY -> if (maxOf(face[TONGUE], face[CROSS]) < 0.35) Flaw.BORING else null
    guest.who.call == Call.SERIOUS -> if (face[SMILE] > 0.12 || face[OPEN] > 0.2) Flaw.GIGGLE else null
    guest.who.call == Call.LIFT -> if (minOf(face[ARM_L], face[ARM_R]) < 0.7) Flaw.WEAK else null
    guest.who.call == Call.FREEZE -> if (face[MOVE] > 0.3) Flaw.BLUR else null
    face[BUBBLE] > 0.22 -> Flaw.GUM
    guest.behind != null && face[HOP] < 0.9 -> Flaw.HIDDEN
    guest.who.habit == Habit.SNEEZE && abs(face[PITCH]) > 0.55 -> Flaw.SNEEZE
    face[TONGUE] > 0.4 -> Flaw.TONGUE
    guest.who.habit == Habit.NOSE && face[ARM_R] > 0.45 -> Flaw.NOSE
    guest.who.habit == Habit.YAWN && face[OPEN] > 0.6 -> Flaw.YAWN
    maxOf(face[LID_L], face[LID_R]) > 0.6 -> Flaw.BLINK
    // Half asleep, or half a sneeze, is only not quite there.
    maxOf(face[LID_L], face[LID_R]) > 0.32 || abs(face[PITCH]) > 0.35 || abs(face[YAW]) > 0.3 || abs(face[LOOK_X]) > 0.5 || abs(face[LOOK_Y]) > 0.6 -> Flaw.AWAY
    face[SMILE] < 0.4 -> Flaw.GLUM
    else -> null
}

/**
 * One picture. The shutter closed [at] ticks after the group had come in, and [pokes] says how long ago each guest was poked,
 * [NEVER] if they weren't. [cross] are those who were poked for nothing. [bomb] is how long the photobomber had been there,
 * 0 if nobody was, [place] where, from 0 on the left to 4 on the right, and [birds] on whose faces the pigeons sat.
 */
data class Shot(val at: Int, val pokes: List<Int>, val cross: Set<Int> = emptySet(), val bomb: Int = 0, val birds: Set<Int> = emptySet(), val place: Int = 0) {
    /** Where the photobomber comes up: -1 is far on the left, 1 far on the right. */
    val side get() = place / 2.0 - 1
    val bombed get() = bomb > 0 && bombFace(this)[HOP] > 0.35

    /** The same people a bit later. */
    fun after(ticks: Int) = Shot(at + ticks, pokes.map { if (it == NEVER) NEVER else minOf(it + ticks, NEVER - 1) }, cross, if (bomb == 0) 0 else bomb + ticks, birds, place)
}

/** A poke so long ago is as good as none. */
const val NEVER = 511

/** So long somebody stays who has no business in the picture, and so long until they dare again after that, in ticks. */
const val BOMB = 90
const val NERVE = 15

/** So many places there are for that. */
const val PLACES = 5

/** So often a friend can do that in one picture. */
const val BOMBS = 3

/** The face of the photobomber: up from below, the silliest there is, and gone. */
fun bombFace(shot: Shot): Face {
    val t = shot.bomb / SECOND.toDouble()
    val end = BOMB / SECOND.toDouble()
    val trick = (shot.at - shot.bomb) / 7
    return act(Manner(null, 0.0, 0.1, 9.0, 0.0, Call.SILLY, trick), t, t + 0.5).also {
        it[HOP] = bump(t, 0.0, 0.16, end - 0.2, end)
        it[LEAN] -= 0.18 * shot.side
        it[ARM_L] = 1.0
        it[ARM_R] = 1.0
    }
}

/** The face of a guest at the moment of a picture. */
fun Group.face(guest: Int, shot: Shot): Face {
    val poked = shot.pokes[guest]
    return act(guests[guest].who, shot.at / SECOND.toDouble(), if (poked == NEVER) null else poked / SECOND.toDouble(), guest in shot.cross)
}

fun Group.away(guest: Int, shot: Shot) = away(guests[guest].who, shot.pokes[guest].let { if (it == NEVER || guest in shot.cross) null else it / SECOND.toDouble() })

/** Further away than this somebody isn't there yet. */
private const val GONE = 0.12

fun Group.flaw(guest: Int, shot: Shot): Flaw? = when {
    guest in shot.birds -> if (messy) Flaw.PIE else Flaw.BIRD
    guests[guest].who.habit == Habit.SPY -> if (away(guest, shot) > 0.9) null else Flaw.SPY
    away(guest, shot) > GONE -> Flaw.LATE
    else -> flaw(guests[guest], face(guest, shot))
}

/** Whether somebody stands at the edge who should be in the picture. */
fun Group.missing(guest: Int, shot: Shot) = guests[guest].who.habit != Habit.SPY && away(guest, shot) > 0.5

/** What is wrong with everybody in a picture. */
fun Group.flaws(shot: Shot) = guests.indices.map { flaw(it, shot) }

/** Whether everybody looks good who should be there. */
fun Group.pretty(shot: Shot) = guests.indices.all { flaw(it, shot) == null }

/** Everything alright? */
fun Group.fine(shot: Shot) = !shot.bombed && pretty(shot)

/** Whether somebody looks good, and not only just: a poke would be for nothing. */
fun Group.content(guest: Int, shot: Shot) = flaw(guest, shot) == null && (call == Call.JUMP || face(guest, shot)[WORRY] < 0.25)

/** How much is left of the time that a poke is good for, from 1 to 0. Those who jump come down soon enough. */
fun Group.rest(guest: Int, shot: Shot): Double {
    val who = guests[guest].who
    val poked = shot.pokes[guest]
    if (poked == NEVER || guest in shot.cross) return 0.0
    return (1 - (poked / SECOND.toDouble() - who.hears - who.warms) / who.holds).coerceIn(0.0, 1.0)
}

/** A finger that comes a bit too late isn't: the camera takes the best of a few moments, as real ones do. */
const val KIND = 9

fun Group.shoot(shot: Shot): Shot =
    (0..KIND).map(shot::after).maxWith(compareBy({ s -> flaws(s).count { it == null } - if (s.bombed) 1 else 0 }, { -it.at }))
