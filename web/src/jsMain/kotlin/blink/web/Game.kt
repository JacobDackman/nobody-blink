package blink.web

import blink.*

enum class Phase { TITLE, POSE, HOLD, REVEAL, ALBUM }

/** One picture and what is wrong with it. */
class Print(val number: Int, val group: Group, val shot: Shot, val flaws: List<Flaw?>) {
    val good = flaws.count { it == null }
    val perfect = good == flaws.size

    /** The guest whose face is the funniest thing in the picture. */
    val worst = flaws.indices.filter { flaws[it] != null }.minByOrNull { flaws[it]!!.ordinal }
}

/** A round: six groups, up to three pictures of each. */
class Game {
    var phase = Phase.TITLE
        private set
    var groups = cast(1)
        private set
    var number = 0
        private set

    /** Time since the group came in, and since the phase began, in ticks. */
    var tick = 0
        private set
    var since = 0
        private set
    var from = 0
        private set
    val prints = mutableListOf<Print>()
    val group get() = groups[number]
    val tries get() = prints.count { it.number == number }
    val print get() = prints.last()

    /** Has the player ever let go at the right moment? */
    val learned get() = prints.any { it.perfect } || number > 1

    /** Would it be a perfect picture now? */
    var ripe = false
        private set
    var on: (String) -> Unit = {}

    fun start(seed: Int) {
        groups = cast(seed)
        prints.clear()
        number = 0
        tick = SECOND
        to(Phase.POSE)
        on("start")
    }

    fun home() = to(Phase.TITLE)

    private fun to(next: Phase) {
        phase = next
        since = 0
    }

    fun press() {
        when (phase) {
            Phase.POSE -> if (since > 12) {
                from = tick
                to(Phase.HOLD)
                on("hold")
            }
            Phase.REVEAL -> if (since > 70) proceed()
            else -> Unit
        }
    }

    fun release() {
        if (phase != Phase.HOLD) return
        val shot = Shot(from, tick)
        prints += Print(number, group, shot, group.flaws(shot))
        ripe = false
        to(Phase.REVEAL)
        on("click")
    }

    /** The shutter doesn't close: a finger slid off the screen, or the window went away. */
    fun drop() {
        if (phase == Phase.HOLD) to(Phase.POSE)
        ripe = false
    }

    private fun proceed() {
        if (!print.perfect && tries < group.tries) return to(Phase.POSE)
        if (number == groups.lastIndex) return to(Phase.ALBUM).also { on("album") }
        number++
        tick = SECOND
        to(Phase.POSE)
        on("next")
    }

    fun tick() {
        since++
        when (phase) {
            Phase.POSE, Phase.HOLD -> {
                tick++
                ripe = phase == Phase.HOLD && group.flaws(Shot(from, tick)).all { it == null }
                // Nobody waits for ever.
                if (phase == Phase.HOLD && since > 8 * SECOND) release()
            }
            Phase.REVEAL -> {
                tick++
                if (since > if (print.perfect) 170 else 235) proceed()
            }
            else -> Unit
        }
    }

    /** The best picture of every group so far. */
    fun album() = prints.groupBy { it.number }.map { (_, all) -> all.maxBy { it.good } }
}
