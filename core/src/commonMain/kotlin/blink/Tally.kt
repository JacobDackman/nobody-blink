package blink

/** So many pictures may go wrong. */
const val LIVES = 3

/** So many stars a friend gets for a ruined picture. */
const val SPOILS = 5

/** And so many if they had been sent away, but time was up because of them. */
const val TEASE = 2

/** What a round has cost the one at the camera, and what it has brought a friend who gets in the way. */
class Tally {
    /** Another two pictures may go wrong, and then one, and then none. */
    var lives = LIVES
        private set

    /** How many pictures a friend has ruined. */
    var ruined = 0
        private set

    /** In how many pictures the friend wasn't there any more at the end, but had cost so much time that it went wrong. */
    var teased = 0
        private set

    /** The friend is in the last picture. */
    var sabotaged = false
        private set

    /** What the friend gets for the last picture. */
    var prize = 0
        private set

    /** What the friend has earned in this round. */
    val spoils get() = ruined * SPOILS + teased * TEASE

    /**
     * One more picture, just out of [scene]. The first group is for trying things out. A friend in the picture is worth something to the
     * friend, but only faces that aren't right cost a heart.
     */
    fun count(print: Print, scene: Scene) {
        sabotaged = print.shot.bombed && scene.invited
        val late = print.number > 0 && !print.perfect && !sabotaged && scene.teased
        if (sabotaged) ruined++
        if (late) teased++
        prize = if (sabotaged) SPOILS else if (late) TEASE else 0
        if (print.number > 0 && print.flaws.any { it != null && !(it == Flaw.BOMB && sabotaged) }) lives--
    }
}
