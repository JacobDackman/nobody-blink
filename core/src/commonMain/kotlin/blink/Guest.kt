package blink

import blink.Dial.*
import kotlin.math.PI
import kotlin.math.abs
import kotlin.math.floor
import kotlin.math.sin

const val SECOND = 60

/** What somebody can't help doing. */
enum class Habit { BLINK, SLOW, SNEEZE, HOP, GUM, YAWN, NOSE, DREAM, TALK, TONGUE, RUN, CRY, SPY }

/** What the photographer wants to see. */
enum class Call { CHEESE, JUMP, SILLY, NAP, SERIOUS, FREEZE, LIFT }

/** Who somebody is. Times are in seconds. */
data class Manner(
    val habit: Habit?,
    /** How long until a poke gets through. */
    val hears: Double,
    /** How long the pose takes to arrive. */
    val warms: Double,
    /** How long it lasts before they've had enough. */
    val holds: Double,
    /** Shifts everything this guest does, so that no two move together. */
    val beat: Double,
    val call: Call = Call.CHEESE,
    /** Which silly face is their favorite. */
    val trick: Int = 0,
)

/** How long somebody can be seen giving up before they do. */
const val STRAIN = 1.0

/** How long it takes to fall back into a bad habit. */
private const val FALL = 0.3

/**
 * What a guest does at a moment. [t] is the time since the group came in, [poked] the time since the photographer poked
 * them, or null. A poke is good for a while, then they fall back into what they can't help doing.
 */
fun act(who: Manner, t: Double, poked: Double?, cross: Boolean = false): Face {
    val face = Face()
    idle(face, who, t)
    if (cross && poked != null) return face.also { glare(it, who, poked) }
    val since = if (poked == null) -1.0 else poked - who.hears
    val end = who.warms + who.holds
    val k = ease(since, 0.0, who.warms) * (1 - ease(since, end, end + FALL))
    if (who.call == Call.CHEESE || who.habit == Habit.RUN) habit(face, who, t, 1 - k)
    // Some of them smile as nicely as ever, which nobody has asked for this time.
    if (who.call in setOf(Call.SILLY, Call.NAP) && who.trick % 2 == 0) pose(face, 1 - k, -1.0)
    when (who.call) {
        Call.CHEESE -> pose(face, k, since)
        Call.JUMP -> jump(face, who, since)
        Call.SILLY -> silly(face, who, since, k)
        Call.NAP -> nap(face, who, since, k)
        Call.SERIOUS -> serious(face, who, t, k)
        Call.FREEZE -> freeze(face, who, t, since, k)
        Call.LIFT -> lift(face, who, t, since, k)
    }
    if (who.habit == Habit.HOP) {
        face[HOP] = PEEP + (1 - PEEP) * k
        face[ARM_L] = 0.5 + 0.5 * k
        face[ARM_R] = 0.5 + 0.5 * k
    }
    if (who.habit == Habit.RUN || who.habit == Habit.SPY) hurry(face, t, away(who, poked))
    if (who.call != Call.JUMP) strain(face, who, since, k)
    if (poked != null) ouch(face, poked)
    return face
}

/** Whoever hides looks out from behind, with nothing but the eyes. */
private const val PEEP = 0.72

/** How long somebody is cross who was poked for nothing. */
const val SULK = 1.5

/** There was nothing wrong with them. */
private fun glare(face: Face, who: Manner, t: Double) {
    val k = bump(t, 0.0, 0.08, SULK - 0.25, SULK)
    for ((dial, to) in listOf(YAW to 0.0, PITCH to 0.0, LOOK_X to 0.0, LOOK_Y to 0.0, WORRY to -1.0, BROW to -1.0, SMILE to -1.0, WIDTH to 0.55, OPEN to 0.0, TEETH to 0.0, PUFF to 1.0, LID_L to 0.3, LID_R to 0.3))
        face.pull(dial, to, k)
    face[ROLL] += sin(t * 47) * 0.03 * k
    if (who.habit == Habit.HOP) face[HOP] = PEEP
    ouch(face, t)
}

/** How far off somebody is who keeps running away: 0 in their place, 1 at the edge of the picture. A spy who was found is gone for good. */
fun away(who: Manner, poked: Double?): Double {
    if (who.habit == Habit.SPY) return if (poked == null) 0.0 else ease(poked, 0.1, 0.6)
    if (who.habit != Habit.RUN) return 0.0
    val since = if (poked == null) return 1.0 else poked - who.hears
    val end = who.warms + who.holds
    return 1 - ease(since, 0.0, who.warms) * (1 - ease(since, end, end + 0.5))
}

/** Legs that hurry, and a face that knows. */
private fun hurry(face: Face, t: Double, away: Double) {
    if (away <= 0) return
    val k = ease(away, 0.0, 0.1)
    // Out there they stand and wonder if anybody has noticed.
    val step = if (away < 1) t * 27 else t * 4
    face[HOP] = maxOf(face[HOP], 0.16 * abs(sin(step)) * k)
    face.pull(ROLL, 0.16 * sin(step), k)
    for ((dial, to) in listOf(OPEN to 0.6, WIDTH to 0.7, SMILE to -0.4, TEETH to 1.0, WORRY to 1.0, BROW to 1.0, POP to 0.6, TONGUE to 0.0, LID_L to 0.0, LID_R to 0.0))
        face.pull(dial, to, k)
}

/** It can't be held much longer, and it shows. */
private fun strain(face: Face, who: Manner, since: Double, k: Double) {
    val end = who.warms + who.holds
    val w = ease(since, end - STRAIN, end) * k
    if (w <= 0) return
    face[ROLL] += sin(since * 61) * 0.05 * w
    face[LEAN] += sin(since * 53) * 0.03 * w
    face[WAVE] = maxOf(face[WAVE], w)
    face.pull(WORRY, 1.0, w)
    face.pull(BROW, 0.9, w)
    face.pull(SQUINT, 0.55, w * if (who.call == Call.CHEESE) 1.0 else 0.0)
    face[PUFF] = maxOf(face[PUFF], 0.8 * w)
}

/** Nobody sees a finger coming. */
fun ouch(face: Face, poked: Double) {
    face[STRETCH] += -0.26 * bump(poked, 0.0, 0.04, 0.05, 0.14) + 0.16 * bump(poked, 0.08, 0.17, 0.18, 0.32)
    face.pull(POP, 1.0, bump(poked, 0.0, 0.03, 0.12, 0.3))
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

/** Up, and down again: a jump doesn't wait for anybody. */
private fun jump(face: Face, who: Manner, since: Double) {
    if (since < 0) return
    val x = since / (who.warms + who.holds)
    val up = if (x < 1) sin(x * PI) else 0.0
    pose(face, bump(x, 0.0, 0.2, 0.9, 1.3), 1.0)
    face[HOP] = maxOf(face[HOP], up)
    face[STRETCH] += (if (x < 1) 0.16 * (1 - 2 * abs(x - 0.5)) - 0.08 * x else 0.0) - 0.24 * bump(x, 0.98, 1.04, 1.1, 1.3)
    face[ARM_L] = up
    face[ARM_R] = up
    face.pull(OPEN, 0.75, up)
    face.pull(BROW, 1.0, up)
    face[POP] = 0.5 * up
    face[ROLL] += 0.12 * sin(who.beat * 9) * up
}

private fun silly(face: Face, who: Manner, since: Double, k: Double) {
    if (k <= 0) return
    for (dial in listOf(YAW, PITCH, LOOK_X, LOOK_Y, LID_L, LID_R, SKEW)) face.pull(dial, 0.0, k)
    val wag = sin(since * 11 + who.beat * 9)
    fun set(vararg to: Pair<Dial, Double>) = to.forEach { (dial, value) -> face.pull(dial, value, k) }
    when (who.trick % TRICKS) {
        0 -> set(TONGUE to 1.0, OPEN to 0.6, WIDTH to 0.8, SMILE to 0.6, CROSS to 1.0, ROLL to 0.34 + wag * 0.08, POP to 0.5)
        1 -> set(WIDTH to 1.0, SMILE to 1.0, OPEN to 0.5, TEETH to 1.0, TONGUE to 0.5, POP to 1.0, CROSS to 1.0, BROW to 1.0, STRETCH to 0.3 + wag * 0.08)
        2 -> set(SMILE to 0.2, WIDTH to 0.12, OPEN to 0.35, TONGUE to 0.55, PUFF to 1.0, CROSS to 1.0, POP to 0.6, BROW to 1.0, ROLL to -0.22 + wag * 0.06, STRETCH to -0.14)
        3 -> set(OPEN to 1.0, WIDTH to 1.0, SMILE to 0.7, TONGUE to 0.7, POP to 1.0, BROW to 1.0, STRETCH to 0.12 + wag * 0.03, ARM_L to 1.0, ARM_R to 1.0)
        else -> set(SKEW to -1.0, OPEN to 0.3, WIDTH to 0.7, TONGUE to 0.8, LID_R to 1.0, LOOK_X to 0.6, LOOK_Y to -0.6, LEAN to 0.14 + wag * 0.05, BROW to 0.6)
    }
}

private fun nap(face: Face, who: Manner, since: Double, k: Double) {
    // Nobody has their eyes shut before they were asked to.
    face[LID_L] = k
    face[LID_R] = k
    if (k <= 0) return
    face.pull(YAW, 0.0, k)
    face.pull(ROLL, if (who.trick % 3 == 0) 0.2 else -0.16, k)
    face.pull(SMILE, 0.45, k)
    face.pull(WIDTH, 0.2, k)
    // They snore, too.
    val snore = 0.5 + 0.5 * sin(since * 5 + who.beat * 9)
    face.pull(OPEN, 0.12 + 0.3 * snore, k)
    face[STRETCH] += 0.05 * snore * k
}

/** Everybody finds it very funny, until they are told that it isn't. */
private fun serious(face: Face, who: Manner, t: Double, k: Double) {
    val laugh = 0.6 + 0.4 * sin(t * 15 + who.beat * 9)
    for ((dial, to) in listOf(SMILE to 1.0, WIDTH to 0.9, OPEN to 0.4 + 0.4 * laugh, TEETH to 1.0, SQUINT to 0.7, BROW to 0.7, PITCH to 0.25)) face.pull(dial, to, 1 - k)
    face[STRETCH] += 0.07 * laugh * (1 - k)
    face[ROLL] += 0.1 * sin(t * 7.5 + who.beat * 9) * (1 - k)
    for ((dial, to) in listOf(YAW to 0.0, PITCH to 0.0, LOOK_X to 0.0, LOOK_Y to 0.0, LID_L to 0.12, LID_R to 0.12, ROLL to 0.0, LEAN to 0.0, SKEW to 0.0, SMILE to -0.35, WIDTH to 0.3, OPEN to 0.0, TEETH to 0.0, BROW to -0.4, STRETCH to 0.06))
        face.pull(dial, to, k)
}

/** Everybody dances, and becomes a statue in the middle of it. */
private fun freeze(face: Face, who: Manner, t: Double, since: Double, k: Double) {
    // The music stops for whoever is poked.
    val beat = (if (k > 0 && since >= 0) t - since else t) * 8.5 + who.beat * 6
    val go = 1 - k
    face[MOVE] = go
    face[LEAN] = 0.24 * sin(beat) * go + k * (if (who.trick % 2 == 0) 0.17 else -0.17)
    face[HOP] = 0.24 * abs(sin(beat)) * go
    face[ROLL] = -0.3 * sin(beat) * go + k * (if (who.trick % 2 == 0) -0.2 else 0.2)
    face[ARM_L] = (0.5 + 0.5 * sin(beat)) * go + k * (if (who.trick % 3 == 0) 0.0 else 1.0)
    face[ARM_R] = (0.5 - 0.5 * sin(beat)) * go + k * (if (who.trick % 3 == 1) 0.0 else 1.0)
    for ((dial, to) in listOf(SMILE to 1.0, WIDTH to 0.9, OPEN to 0.6, TEETH to 1.0, LID_L to 0.0, LID_R to 0.0)) face.pull(dial, to, 0.8 * go)
    for ((dial, to) in listOf(YAW to 0.0, PITCH to 0.0, LOOK_X to 0.0, LOOK_Y to 0.0, LID_L to 0.0, LID_R to 0.0, POP to 0.7, BROW to 0.9, SMILE to 0.2, WIDTH to 0.25, OPEN to 0.22, TEETH to 0.0)) face.pull(dial, to, k)
}

/** Both arms up, as long as they can. Whoever doesn't lift lets the others do it. */
private fun lift(face: Face, who: Manner, t: Double, since: Double, k: Double) {
    for ((dial, to) in listOf(SMILE to -0.2, WIDTH to 0.4, WORRY to 0.5, LID_L to 0.35, LID_R to 0.35)) face.pull(dial, to, 1 - k)
    pose(face, k, since)
    face.pull(OPEN, 0.8, k)
    face.pull(BROW, 1.0, k)
    face[ARM_L] = k
    face[ARM_R] = k
    face[STRETCH] += (0.05 + 0.02 * sin(t * 9 + who.beat * 9)) * k
}

/** So many different silly faces. */
const val TRICKS = 5

/** What somebody can't help doing, as far as [on] lets them. */
private fun habit(face: Face, who: Manner, t: Double, on: Double) {
    if (on <= 0) return
    val b = who.beat
    when (who.habit) {
        null, Habit.SLOW, Habit.HOP, Habit.RUN -> Unit
        // Looks left, looks right, and smiles as if nothing was the matter.
        Habit.SPY -> {
            val shifty = ease(sin(t * 2.6 + b * 9), -0.35, 0.35) * 2 - 1
            for ((dial, to) in listOf(YAW to shifty * 0.16, PITCH to 0.0, LOOK_X to shifty, LOOK_Y to 0.0, SMILE to 0.7, WIDTH to 0.75, OPEN to 0.18, TEETH to 1.0, SKEW to 0.0, LID_L to 0.2, LID_R to 0.2)) face.pull(dial, to, on)
            face[BROW] = 0.5 * abs(sin(t * 5)) * on
        }
        Habit.CRY -> {
            val sob = 0.75 + 0.25 * sin(t * 9)
            for ((dial, to) in listOf(YAW to 0.0, LOOK_X to 0.0, LID_L to 1.0, LID_R to 1.0, SQUINT to 1.0, WORRY to 1.0, BROW to 0.6, SMILE to -0.7, WIDTH to 1.0, TONGUE to 0.0, TEARS to 1.0)) face.pull(dial, to, on)
            face.pull(OPEN, sob, on)
            face[WAVE] = maxOf(face[WAVE], on)
            face[STRETCH] += 0.05 * sin(t * 9) * on
            face[ROLL] = 0.09 * sin(t * 4.5) * on
        }
        // Fast asleep. One poke isn't enough.
        Habit.BLINK -> {
            for ((dial, to) in listOf(LID_L to 1.0, LID_R to 1.0, PITCH to -0.6, YAW to 0.0, SMILE to 0.1, WIDTH to 0.2)) face.pull(dial, to, on)
            face.pull(OPEN, 0.2 + 0.2 * sin(t * 2.6 + b * 9), on)
            face[ROLL] = 0.2 * on
            face[STRETCH] += 0.04 * sin(t * 2.6 + b * 9) * on
        }
        Habit.SNEEZE -> sneeze(face, (t + b * 5) % 3.2, on)
        Habit.GUM -> {
            val x = (t + b * 5) % 3.0
            val blow = ease(x, 0.2, 2.3) * (if (x < 2.4) 1 else 0) * on
            face[BUBBLE] = 0.3 * on + 0.7 * blow
            if (x < 2.4) {
                face.pull(WIDTH, 0.05, on)
                face.pull(OPEN, 0.12, on)
                face.pull(SMILE, 0.0, on)
                face[PUFF] = 0.7 * bump(x, 0.2, 1.0, 2.0, 2.4) * on
                face[CROSS] = ease(x, 1.0, 2.2) * on
            } else face[POP] = (1 - ease(x, 2.4, 2.9)) * on
        }
        Habit.YAWN -> {
            val x = (t + b * 5) % 3.0
            val k = (0.25 + 0.75 * bump(x, 0.0, 0.7, 1.9, 2.4)) * on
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
            val dig = on * (0.93 + 0.07 * sin(t * 9))
            face[ARM_R] = dig
            face.pull(YAW, 0.0, dig)
            face.pull(LOOK_X, 0.5, dig)
            face.pull(LOOK_Y, -0.7, dig)
            face.pull(SKEW, 0.8 + 0.2 * sin(t * 9), dig)
            face.pull(OPEN, 0.2, dig)
        }
        Habit.DREAM -> {
            val side = if (b < 0.5) -1 else 1
            face.pull(YAW, 0.95 * side, on)
            face.pull(PITCH, 0.5, on)
            face.pull(LOOK_X, 0.8 * side, on)
            face.pull(LOOK_Y, 0.6, on)
            face.pull(OPEN, 0.3, on)
            face.pull(WIDTH, 0.25, on)
            face.pull(SMILE, 0.3, on)
        }
        Habit.TALK -> {
            val side = if (b < 0.5) -1 else 1
            face.pull(YAW, 0.8 * side, on)
            face.pull(LOOK_X, 0.6 * side, on)
            face[OPEN] = maxOf(face[OPEN], on * (0.35 + 0.35 * sin(t * 13 + sin(t * 5) * 2)).coerceAtLeast(0.0))
            face[WIDTH] += on * 0.25 * sin(t * 8.3)
        }
        Habit.TONGUE -> {
            val k = (0.75 + 0.25 * sin(t * 5 + b * 9)) * on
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
private fun sneeze(face: Face, x: Double, on: Double) {
    val up = bump(x, 0.0, 1.2, 1.35, 1.42) * on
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
    val choo = bump(x, 1.38, 1.45, 1.62, 2.0) * on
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

/** What a guest can be heard doing. */
enum class Noise { WAH, AH, AAH, CHOO, POP, BOING, YAWN, BABBLE, BLEH, SNORE, CHEESE, HA, HM }

private val NOISES = mapOf(
    Habit.SNEEZE to Triple(3.2, 5.0, listOf(0.1 to Noise.AH, 0.65 to Noise.AAH, 1.38 to Noise.CHOO)),
    Habit.GUM to Triple(3.0, 5.0, listOf(2.4 to Noise.POP)),
    Habit.YAWN to Triple(3.0, 5.0, listOf(0.1 to Noise.YAWN)),
    Habit.CRY to Triple(1.4, 0.0, listOf(0.0 to Noise.WAH)),
    Habit.TALK to Triple(0.21, 5.0, listOf(0.0 to Noise.BABBLE)),
)

private val LAUGH = Triple(1.3, 5.0, listOf(0.0 to Noise.HA, 0.17 to Noise.HA, 0.34 to Noise.HA))

/** The noises that begin after [from] and until [to], in seconds since the group came in, from somebody who does as they please. */
fun noises(who: Manner, from: Double, to: Double): List<Noise> {
    val (every, shift, all) = (if (who.call == Call.SERIOUS) LAUGH else if (who.call == Call.CHEESE) NOISES[who.habit] else null) ?: return emptyList()
    return all.filter { (at, _) -> floor((to + who.beat * shift - at) / every) > floor((from + who.beat * shift - at) / every) }.map { it.second }
}

/** What somebody says when they get poked. */
val Manner.answer get() = when (call) {
    Call.CHEESE -> if (habit == Habit.SPY) Noise.AAH else Noise.CHEESE
    Call.JUMP -> Noise.BOING
    Call.SILLY -> if (trick % 2 == 0) Noise.BLEH else Noise.AAH
    Call.NAP -> Noise.SNORE
    Call.SERIOUS -> Noise.HM
    Call.FREEZE -> Noise.BOING
    Call.LIFT -> Noise.AAH
}
