package blink

import blink.Dial.*
import kotlin.math.PI
import kotlin.math.abs
import kotlin.math.floor
import kotlin.math.sin

const val SECOND = 60

/** What somebody can't help doing. */
enum class Habit { BLINK, SLOW, SNEEZE, HOP, GUM, YAWN, NOSE, DREAM, TALK, TONGUE }

/** What the photographer wants to see. */
enum class Call { CHEESE, JUMP, SILLY, NAP }

/** Who somebody is. Times are in seconds. */
data class Manner(
    val habit: Habit?,
    /** How long until the call gets through. */
    val hears: Double,
    /** How long the smile takes to arrive, or how long one jump or one silly face takes. */
    val warms: Double,
    /** How long it lasts before they've had enough. */
    val holds: Double,
    /** Shifts everything this guest does, so that no two move together. */
    val beat: Double,
    val call: Call = Call.CHEESE,
    /** Which silly face is their favorite. */
    val trick: Int = 0,
)

/**
 * What a guest does at a moment. [t] is the time since the group came in, [cheese] the time since the photographer
 * started to say it, or null.
 */
fun act(who: Manner, t: Double, cheese: Double?): Face {
    val face = Face()
    idle(face, who, t)
    val since = if (cheese == null) -1.0 else cheese - who.hears
    if (who.call == Call.JUMP) return face.also { jump(it, who, since - who.beat * who.warms) }
    if (who.call == Call.NAP) return face.also { nap(it, who, since - who.beat * who.warms * SHY) }
    if (who.call == Call.SILLY) return face.also { silly(it, who, since - who.beat * who.warms * SHY) }
    val smile = ease(since, 0.0, who.warms)
    if (smile > 0) pose(face, smile, since)
    val tired = since - who.warms - who.holds
    if (tired > 0) crack(face, who, tired)
    habit(face, who, t, since, smile)
    return face
}


private fun idle(face: Face, who: Manner, t: Double) {
    val b = who.beat
    // Looks around: the eyes go first, the head follows.
    val turn = 2.3 + (b * 7.1) % 1.4
    val n = floor((t + b * 9) / turn)
    val into = (t + b * 9) - n * turn
    fun spot(k: Double) = sin(k * 12.9898 + b * 78.233).let { val x = it * 43758.5453; (x - floor(x)) * 2 - 1 }
    val from = spot(n - 1)
    val to = spot(n)
    val eyes = from + (to - from) * ease(into, 0.0, 0.12)
    val head = from + (to - from) * ease(into, 0.1, 0.5)
    face[YAW] = head * 0.75
    face[LOOK_X] = (eyes - head * 0.45).coerceIn(-1.0, 1.0)
    face[LOOK_Y] = spot(n + 40) * 0.45
    face[PITCH] = spot(n + 80) * 0.2
    face[ROLL] = sin(t * 0.9 + b * 6) * 0.05
    face[LEAN] = sin(t * 0.7 + b * 11) * 0.05
    face[STRETCH] = sin(t * 2.1 + b * 5) * 0.015
    face[SMILE] = 0.1 + 0.15 * spot(n + 120)
    face[WIDTH] = 0.35 + 0.1 * spot(n + 160)
    face[SKEW] = 0.3 * spot(n + 200)
    // Everybody blinks now and then.
    val every = 2.9 + (b * 3.7) % 1.7
    blink(face, (t + b * 5) % every, 0.0)
}

/** Shut quickly, open slowly, and the eyes roll up behind the lids. */
private fun blink(face: Face, t: Double, at: Double, long: Double = 0.0) {
    val shut = bump(t, at, at + 0.07, at + 0.13 + long, at + 0.36 + long)
    val late = bump(t, at + 0.03, at + 0.11, at + 0.12 + long, at + 0.31 + long)
    if (shut <= 0 && late <= 0) return
    face[LID_L] = maxOf(face[LID_L], shut)
    face[LID_R] = maxOf(face[LID_R], late)
    face.pull(LOOK_Y, -1.0, shut * 0.8)
}

private fun pose(face: Face, k: Double, since: Double) {
    for ((dial, to) in listOf(YAW to 0.0, PITCH to 0.0, LOOK_X to 0.0, LOOK_Y to 0.0, ROLL to 0.0, LEAN to 0.0, SKEW to 0.0))
        face.pull(dial, to, ease(k, 0.0, 0.6))
    face.pull(LID_L, 0.0, ease(k, 0.0, 0.5))
    face.pull(LID_R, 0.0, ease(k, 0.0, 0.5))
    face.pull(SMILE, 1.0, k)
    face.pull(WIDTH, 0.95, k)
    face.pull(OPEN, 0.34, k)
    face.pull(TEETH, 1.0, k)
    face.pull(BROW, 0.5, k)
    face[STRETCH] += 0.05 * bump(since, 0.0, 0.2, 0.2, 0.6)
}

/** Nobody can smile for ever. */
private fun crack(face: Face, who: Manner, t: Double) {
    val k = ease(t, 0.0, 0.7)
    face.pull(SMILE, -0.35, k)
    face.pull(SQUINT, 0.9, k)
    face.pull(WORRY, 1.0, k)
    face[WAVE] = k
    face.pull(BROW, 0.9, k)
    face[ROLL] += sin(t * 47) * 0.02 * k
    face[SKEW] = sin(t * 9 + who.beat * 9) * 0.5 * k
    // One eye goes first.
    val dry = ease(t, 0.15, 0.6)
    face[if (who.beat < 0.5) LID_L else LID_R] = dry * 0.62
    blink(face, t % 0.9, 0.35, 0.05)
    face.pull(LOOK_X, if (who.beat < 0.5) 0.9 else -0.9, ease(t, 0.8, 1.1))
}

/** The part of a jump that is spent in the air. */
private const val AIR = 0.74

/** Up and down, as high as they can, until their legs give in. */
private fun jump(face: Face, who: Manner, since: Double) {
    if (since < 0) return
    val x = since % who.warms / who.warms
    val power = 1 - 0.9 * ease(since, who.holds, who.holds + 1.2)
    pose(face, ease(since, 0.0, 0.25) * power, 1.0)
    val up = if (x < AIR) sin(x / AIR * PI) * power else 0.0
    face[HOP] = up
    face[STRETCH] += if (x < AIR) 0.16 * power * (1 - 2 * abs(x / AIR - 0.5)) - 0.1 * power * ease(x, 0.0, AIR) else -0.26 * power * bump(x, AIR, AIR + 0.08, 0.86, 1.0)
    face[ARM_L] = 0.35 + 0.65 * up
    face[ARM_R] = 0.35 + 0.65 * up
    face.pull(OPEN, 0.75, up)
    face.pull(BROW, 1.0, up)
    face[POP] = 0.5 * up
    face[ROLL] += 0.12 * sin(floor(since / who.warms) * 2.4 + who.beat * 9) * up
    // Out of breath.
    val tired = ease(since, who.holds, who.holds + 1.2)
    face.pull(LID_L, 0.55, tired)
    face.pull(LID_R, 0.55, tired)
    face[TONGUE] = 0.7 * tired
    face.pull(WORRY, 1.0, tired)
}

/** The part of the time that a silly face lasts, before somebody checks who's looking. */
private const val SHAMELESS = 0.72

/** The part of it that the shyest need before they dare. */
private const val SHY = 0.85

private fun silly(face: Face, who: Manner, since: Double) {
    if (since < 0) return
    val x = since % who.warms / who.warms
    val k = bump(x, 0.0, 0.1, SHAMELESS, SHAMELESS + 0.1) * (1 - ease(since, who.holds, who.holds + 0.5))
    // In between they look as if nothing had happened.
    pose(face, 0.0, 1.0)
    face.pull(LOOK_X, sin(since * 3 + who.beat * 9) * 0.9, 1 - k)
    face.pull(SMILE, 0.0, 1 - k)
    for (dial in listOf(YAW, PITCH, LOOK_Y, LID_L, LID_R, SKEW)) face.pull(dial, 0.0, k)
    face[SILLY] = k
    val wag = sin(since * 11 + who.beat * 9)
    fun set(vararg to: Pair<Dial, Double>) = to.forEach { (dial, value) -> face.pull(dial, value, k) }
    when (who.trick % TRICKS) {
        0 -> set(TONGUE to 1.0, OPEN to 0.6, WIDTH to 0.8, SMILE to 0.6, CROSS to 1.0, ROLL to 0.34 + wag * 0.08, POP to 0.5)
        1 -> set(WIDTH to 1.0, SMILE to 1.0, OPEN to 0.5, TEETH to 1.0, TONGUE to 0.5, POP to 1.0, CROSS to 1.0, BROW to 1.0, STRETCH to 0.3 + wag * 0.08)
        2 -> set(SMILE to -1.0, WIDTH to 1.0, OPEN to 0.4, TEETH to 1.0, WAVE to 1.0, LID_L to 0.7, SQUINT to 0.7, SKEW to 0.9, ROLL to -0.3 + wag * 0.06, STRETCH to -0.16)
        3 -> set(OPEN to 1.0, WIDTH to 1.0, SMILE to 0.7, TONGUE to 0.7, POP to 1.0, BROW to 1.0, STRETCH to 0.12 + wag * 0.03, ARM_L to 1.0, ARM_R to 1.0)
        else -> set(SKEW to -1.0, OPEN to 0.3, WIDTH to 0.7, TONGUE to 0.8, LID_R to 1.0, LOOK_X to 0.6, LOOK_Y to -0.6, LEAN to 0.32 + wag * 0.08, BROW to 0.6)
    }
}

/** The part of the time that somebody keeps their eyes shut before they have to look. */
private const val ASLEEP = 0.7

/** Eyes shut, all of them, until curiosity wins. */
private fun nap(face: Face, who: Manner, since: Double) {
    if (since < 0) {
        // Nobody has their eyes shut before they were asked to.
        face[LID_L] = 0.0
        face[LID_R] = 0.0
        return
    }
    val x = since % who.warms / who.warms
    val k = bump(x, 0.0, 0.08, ASLEEP, ASLEEP + 0.06) * (1 - ease(since, who.holds, who.holds + 0.3))
    pose(face, 0.0, 1.0)
    // One eye first.
    val peek = ease(x, ASLEEP - 0.04, ASLEEP + 0.02) * (1 - ease(x, 0.97, 1.0))
    face[if (who.trick % 2 == 0) LID_L else LID_R] = k * (1 - peek)
    face[if (who.trick % 2 == 0) LID_R else LID_L] = k
    face.pull(YAW, 0.0, k)
    face.pull(ROLL, if (who.trick % 3 == 0) 0.2 else -0.16, k)
    face.pull(LOOK_X, sin(since * 4 + who.beat * 9) * 0.95, 1 - k)
    face.pull(BROW, 1.0, 1 - k)
    face.pull(SMILE, 0.45, k)
    face.pull(WIDTH, 0.2, k)
    // They snore, too.
    val snore = 0.5 + 0.5 * sin(since * 5 + who.beat * 9)
    face.pull(OPEN, 0.12 + 0.3 * snore, k)
    face[STRETCH] += 0.05 * snore * k
}

/** So many different silly faces. */
const val TRICKS = 5

private fun habit(face: Face, who: Manner, t: Double, since: Double, smile: Double) {
    val b = who.beat
    when (who.habit) {
        null, Habit.SLOW -> Unit
        // Again and again, smile or not.
        Habit.BLINK -> blink(face, (t + b * 5) % 1.25, 0.0, 0.05)
        Habit.SNEEZE -> sneeze(face, (t + b * 5) % 4.6)
        Habit.HOP -> {
            val x = (t + b) % 0.85
            // First of all, a good look at everybody: here I am.
            // The hat always shows a bit.
            val up = maxOf(if (x < 0.55) sin(x / 0.55 * PI) else 0.0, 0.16, 0.92 * (1 - ease(t, 2.0, 2.3)))
            face[HOP] = up
            face[STRETCH] += if (x < 0.55) 0.12 * (1 - 2 * abs(x / 0.55 - 0.5)) else -0.22 * bump(x, 0.55, 0.62, 0.66, 0.85)
            face[ARM_L] = 0.5 + 0.5 * up
            face[ARM_R] = 0.5 + 0.5 * up
        }
        Habit.GUM -> {
            val x = (t + b * 5) % 3.6
            face[BUBBLE] = if (x < 2.3) ease(x, 0.4, 2.3) else 0.0
            if (x in 0.4..2.3) {
                face.pull(WIDTH, 0.05, 0.95)
                face.pull(OPEN, 0.12, 0.95)
                face.pull(SMILE, 0.0, 0.95)
                face[TEETH] = 0.0
                face[PUFF] = 0.7 * bump(x, 0.4, 1.0, 2.0, 2.3)
                face[CROSS] = ease(x, 1.0, 2.2)
            } else if (x > 2.3) {
                // It pops.
                face[POP] = 1 - ease(x, 2.3, 2.9)
                blink(face, x, 2.3, 0.1)
            }
        }
        Habit.YAWN -> {
            val x = (t + b * 5) % 5.2
            val k = bump(x, 0.0, 0.9, 1.7, 2.3)
            face.pull(OPEN, 1.0, k)
            face.pull(WIDTH, 0.35, k)
            face.pull(SMILE, -0.2, k)
            face.pull(TEETH, 0.4, k)
            face.pull(LID_L, 1.0, ease(k, 0.2, 0.9))
            face.pull(LID_R, 1.0, ease(k, 0.3, 1.0))
            face.pull(PITCH, 0.7, k)
            face.pull(WORRY, 0.8, k)
            face[TONGUE] = 0.35 * k
            face[ARM_R] = k * 0.8
        }
        Habit.NOSE -> {
            // The finger leaves later than it should.
            val x = (t + b * 5) % 4.0
            val dig = maxOf(bump(x, 0.0, 0.5, 2.6, 3.0), 0.0) * (1 - ease(since, 0.5, 1.0))
            face[ARM_R] = dig
            face.pull(LOOK_X, 0.5, dig)
            face.pull(LOOK_Y, -0.7, dig)
            face.pull(SKEW, 0.8, dig)
            face.pull(OPEN, 0.2, dig)
        }
        Habit.DREAM -> {
            val x = (t + b * 5) % 3.4
            val k = bump(x, 0.0, 0.4, 1.7, 2.1)
            face.pull(YAW, 0.95, k)
            face.pull(PITCH, 0.5, k)
            face.pull(LOOK_X, 0.8, k)
            face.pull(LOOK_Y, -0.6, k)
            face.pull(OPEN, 0.3, k)
            face.pull(WIDTH, 0.25, k)
            face.pull(SMILE, 0.3, k)
            face.pull(TEETH, 0.0, k)
        }
        Habit.TALK -> {
            val on = 1 - smile
            face[OPEN] = maxOf(face[OPEN], on * (0.35 + 0.35 * sin(t * 13 + sin(t * 5) * 2)).coerceAtLeast(0.0))
            face[WIDTH] += on * 0.25 * sin(t * 8.3)
        }
        Habit.TONGUE -> {
            val x = (t + b * 5) % 2.8
            val k = bump(x, 0.0, 0.12, 0.7, 0.9)
            face[TONGUE] = k
            face.pull(OPEN, 0.5, k)
            face.pull(LID_L, 0.8, k)
            face.pull(SQUINT, 0.5, k)
            face.pull(CROSS, 1.0, k)
            face.pull(ROLL, 0.2, k)
        }
    }
}

/** Ah, ah, choo. */
private fun sneeze(face: Face, x: Double) {
    val up = bump(x, 0.0, 1.2, 1.35, 1.42)
    val gasp = up * (0.75 + 0.25 * sin(x * 11))
    face.pull(PITCH, 0.9, gasp)
    face.pull(OPEN, 0.75, gasp)
    face.pull(WIDTH, 0.3, up)
    face.pull(SMILE, -0.3, up)
    face.pull(TEETH, 0.6, up)
    face.pull(LID_L, 0.62, up)
    face.pull(LID_R, 0.45, up)
    face.pull(LOOK_Y, -0.9, up)
    face.pull(WORRY, 1.0, up)
    face.pull(BROW, 1.0, up)
    face[STRETCH] += 0.14 * up
    val choo = bump(x, 1.38, 1.45, 1.62, 2.0)
    face.pull(PITCH, -1.0, choo)
    face.pull(OPEN, 0.85, choo)
    face.pull(WIDTH, 1.0, choo)
    face.pull(SMILE, -0.6, choo)
    face.pull(TEETH, 1.0, choo)
    face.pull(LID_L, 1.0, choo)
    face.pull(LID_R, 1.0, choo)
    face.pull(SQUINT, 1.0, choo)
    face[WAVE] = maxOf(face[WAVE], choo)
    face[TONGUE] = maxOf(face[TONGUE], choo * 0.5)
    face[STRETCH] -= 0.2 * choo
    face[LEAN] += 0.1 * choo
}

/** What a guest can be heard doing, apart from "cheese". */
enum class Noise { AH, AAH, CHOO, POP, BOING, YAWN, BABBLE, BLEH, SNORE }

private val NOISES = mapOf(
    Habit.SNEEZE to Triple(4.6, 5.0, listOf(0.1 to Noise.AH, 0.65 to Noise.AAH, 1.38 to Noise.CHOO)),
    Habit.GUM to Triple(3.6, 5.0, listOf(2.3 to Noise.POP)),
    Habit.HOP to Triple(0.85, 1.0, listOf(0.0 to Noise.BOING)),
    Habit.YAWN to Triple(5.2, 5.0, listOf(0.15 to Noise.YAWN)),
    Habit.TONGUE to Triple(2.8, 5.0, listOf(0.0 to Noise.BLEH)),
    Habit.TALK to Triple(0.21, 5.0, listOf(0.0 to Noise.BABBLE)),
)

/** The noises that begin after [from] and until [to], in seconds since the group came in. The call came at [called]. */
fun noises(who: Manner, from: Double, to: Double, called: Double? = null): List<Noise> {
    if (who.call != Call.CHEESE) {
        val late = who.hears + who.beat * who.warms * if (who.call == Call.JUMP) 1.0 else SHY
        val a = from - (called ?: return emptyList()) - late
        val b = a + to - from
        if (b < 0 || b > who.holds + 0.6 || a >= 0 && floor(a / who.warms) == floor(b / who.warms)) return emptyList()
        return listOf(if (who.call == Call.JUMP) Noise.BOING else if (who.call == Call.NAP) Noise.SNORE else if (who.trick % 2 == 0) Noise.BLEH else Noise.AAH)
    }
    val (every, shift, all) = NOISES[who.habit] ?: return emptyList()
    return all.filter { (at, _) -> floor((to + who.beat * shift - at) / every) > floor((from + who.beat * shift - at) / every) }.map { it.second }
}
