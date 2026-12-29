package blink

/** What else can happen while time runs out. */
enum class Twist {
    /** Pigeons like to sit where the faces are. */
    BIRD,

    /** Even without a friend at the other button, somebody comes up who has no business in the picture. */
    STRANGER,

    /** The light goes out, and eyes and teeth are all there is to see. */
    DARK,

    /** Nobody has seen anything, but there it is in the picture. */
    GHOST,
}

/** Whether the light is out. It flickers once, no more, because not everybody can bear that, and only the flash brings it back. */
fun Group.dark(tick: Int): Boolean {
    if (twist != Twist.DARK) return false
    val x = tick - DUSK
    return x in 0..5 || x >= 20
}

private const val DUSK = 55

/** A pigeon that sits down on the face of [guest] at a tick. */
data class Landing(val guest: Int, val at: Int)

/** Everything that wants to land. A whole flock is there already. */
val Group.landings: List<Landing> get() {
    val rng = Rng(shift * 31)
    if (flock || messy) return guests.indices.map { Landing(it, -FLIGHT) }
    // In the air nobody can be helped.
    if (twist != Twist.BIRD || call == Call.JUMP) return emptyList()
    val places = guests.indices.filter { g -> guests[g].behind == null && guests[g].who.habit != Habit.RUN }.toMutableList()
    // Later there are two.
    return List(if (guests.size > 4) 2 else 1) { n ->
        val guest = rng.pick(places)
        places -= guest
        Landing(guest, 55 + n * 70 + rng.below(30))
    }
}

/** When the stranger comes up, in ticks. Not when everybody is in the air: there would be no time to send them away. */
val Group.entrances get() = if (twist != Twist.STRANGER || call == Call.JUMP) emptyList() else listOf(45 + shift % 30, 170 + shift % 50)
