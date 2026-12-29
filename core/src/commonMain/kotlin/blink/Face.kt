package blink

/** What a body can do. Every value is a dial that moves without steps, so a picture can catch anything in between. */
enum class Dial(val rest: Double) {
    /** Where the head points, -1 to 1. */
    YAW(0.0), PITCH(0.0), ROLL(0.0),

    /** Eyelids: 0 is open, 1 is shut. */
    LID_L(0.0), LID_R(0.0), SQUINT(0.0),

    /** Where the eyes look inside the head. */
    LOOK_X(0.0), LOOK_Y(0.0), CROSS(0.0),

    /** Eyes that pop. */
    POP(0.0),
    BROW(0.0), WORRY(0.0),

    /** The mouth. */
    OPEN(0.0), WIDTH(0.45), SMILE(0.15), SKEW(0.0), TONGUE(0.0), TEETH(0.0), WAVE(0.0),
    PUFF(0.0),

    /** The body. */
    STRETCH(0.0), LEAN(0.0), HOP(0.0),

    /** Arms: how far each hand is on its way to where it wants to be. */
    ARM_L(0.0), ARM_R(0.0),

    /** The size of a chewing gum bubble. */
    BUBBLE(0.0),

    /** Tears, and a lot of them. */
    TEARS(0.0),

    /** How much of a silly face this is. */
    SILLY(0.0),

    /** How fast somebody moves: too fast for a camera at 1. */
    MOVE(0.0),
}

/** All dials of one guest at one moment. */
class Face(val dials: DoubleArray = DoubleArray(Dial.entries.size) { Dial.entries[it].rest }) {
    operator fun get(dial: Dial) = dials[dial.ordinal]

    operator fun set(dial: Dial, value: Double) {
        dials[dial.ordinal] = value
    }

    /** Moves a dial part of the way to a value. */
    fun pull(dial: Dial, to: Double, part: Double) {
        dials[dial.ordinal] += (to - dials[dial.ordinal]) * part.coerceIn(0.0, 1.0)
    }
}

/** From 0 to 1 while [t] goes from [from] to [to], slow at both ends. */
fun ease(t: Double, from: Double, to: Double): Double {
    if (from == to) return if (t < from) 0.0 else 1.0
    val x = ((t - from) / (to - from)).coerceIn(0.0, 1.0)
    return x * x * (3 - 2 * x)
}

/** Up between [a] and [b], down between [c] and [d]. */
fun bump(t: Double, a: Double, b: Double, c: Double, d: Double) = ease(t, a, b) * (1 - ease(t, c, d))
