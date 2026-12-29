package blink

import blink.Dial.*
import kotlin.math.PI
import kotlin.math.abs
import kotlin.math.sin

/** What else can happen while everybody tries to look good. */
enum class Twist {
    /** A pigeon likes to sit where the faces are. */
    BIRD,

    /** Somebody keeps running off. */
    RUNNER,

    /** The light goes out, and eyes and teeth are all there is to see. */
    DARK,

    /** Nobody has seen anything, but there it is in the picture. */
    GHOST,
}

/** Where the pigeon is: [near] is 1 on the face of [guest] and 0 where it came from, which is the left if [side] is -1. */
class Visit(val guest: Int, val near: Double, val side: Int)

private const val FLIGHT = 190
private const val RUN = 270
private const val LIGHT = 210

/** Closer than this the pigeon hides the face, and further away than this somebody isn't there yet. */
private const val HIDES = 0.5
private const val GONE = 0.12

/** Those who stand in nobody's way and hide behind nobody. */
private val Group.free get() = guests.indices.filter { g -> guests[g].behind == null && guests.none { it.behind == g } }

fun Group.bird(tick: Int): Visit? {
    if (twist != Twist.BIRD) return null
    val n = (tick + shift) / FLIGHT
    val x = (tick + shift) % FLIGHT / FLIGHT.toDouble()
    val rng = Rng(shift * 31 + n)
    val near = bump(x, 0.04, 0.2, 0.5, 0.66)
    return if (near <= 0) null else Visit(rng.pick(free), near, if (rng.unit() < 0.5) -1 else 1)
}

/** Who keeps running off, or null. */
val Group.runner get() = if (twist == Twist.RUNNER) free[shift % free.size] else null

/** How far away the runner is: 0 in their place, 1 at the edge of the picture. The group comes in without them. */
fun Group.away(tick: Int): Double {
    val t = maxOf(tick - SECOND, 0)
    val x = t % RUN / RUN.toDouble()
    return 1 - bump(x, 0.1, 0.24, 0.82, 0.96)
}

/** Whether the light is out. It flickers first. */
fun Group.dark(tick: Int): Boolean {
    if (twist != Twist.DARK) return false
    val x = (tick - SECOND).coerceAtLeast(0) % LIGHT
    return x in 38..41 || x in 48..50 || x in 56..LIGHT - 14
}

/** Whether something can be heard of the twist right now. */
fun Group.rustles(tick: Int) = when (twist) {
    Twist.BIRD -> (tick + shift) % FLIGHT in listOf(8, 62)
    Twist.RUNNER -> away(tick) in 0.01..0.99 && tick % 7 == 0
    Twist.DARK -> dark(tick) != dark(tick - 1)
    else -> false
}

/** Legs that hurry, and a face that knows. */
internal fun hurry(face: Face, tick: Int, away: Double) {
    if (away <= 0) return
    val k = ease(away, 0.0, 0.1)
    face[HOP] = maxOf(face[HOP], 0.16 * abs(sin(tick * 0.45)) * k)
    face.pull(ROLL, 0.16 * sin(tick * 0.45), k)
    face.pull(OPEN, 0.6, k)
    face.pull(WIDTH, 0.7, k)
    face.pull(SMILE, -0.4, k)
    face.pull(TEETH, 1.0, k)
    face.pull(WORRY, 1.0, k)
    face.pull(BROW, 1.0, k)
    face.pull(POP, 0.6, k)
    face.pull(TONGUE, 0.0, k)
    face.pull(BUBBLE, 0.0, k)
    face.pull(LID_L, 0.0, k)
    face.pull(LID_R, 0.0, k)
}

/** What is wrong with a face that nothing is wrong with, only with the world around it. */
internal fun Group.outside(guest: Int, tick: Int): Flaw? = when {
    twist == Twist.BIRD -> bird(tick)?.let { if (it.guest == guest && it.near > HIDES) Flaw.BIRD else null }
    guest == runner && away(tick) > GONE -> Flaw.LATE
    else -> null
}
