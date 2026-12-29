package blink

/** What else can happen while the camera counts down. */
enum class Twist {
    /** A pigeon likes to sit where the faces are. */
    BIRD,

    /** Even without a friend at the other button, somebody comes up who has no business in the picture. */
    STRANGER,

    /** The light goes out, and eyes and teeth are all there is to see. */
    DARK,

    /** Nobody has seen anything, but there it is in the picture. */
    GHOST,
}

/** Whether the light is out. It flickers first, and only the flash brings it back. */
fun Group.dark(tick: Int): Boolean {
    if (twist != Twist.DARK) return false
    val x = tick - DUSK
    return x in 0..3 || x in 10..12 || x >= 18
}

private const val DUSK = 55

/** On whose face the pigeon sits down the [n]th time. */
fun Group.perch(n: Int): Int = Rng(shift * 31 + n).pick(guests.indices.filter { g -> guests[g].behind == null && guests[g].who.habit != Habit.RUN })

/** So long a pigeon stays away the [n]th time, in ticks. The last time it's a bit too early for comfort. */
fun Group.rest(n: Int) = Rng(shift * 57 + n).between(55.0, 95.0).toInt()

/** When the stranger comes up, in ticks before the picture. */
fun Group.entrance() = Rng(shift).between(45.0, 75.0).toInt()
