package blink.lab

import blink.*
import kotlin.math.roundToInt

/** Somebody at the camera: how late the finger is, how much that varies, and how long they keep hoping. All in ticks. */
class Hand(val name: String, val late: Int, val shake: Int, val patience: Int)

val HANDS = listOf(Hand("quick", 13, 4, 200), Hand("normal", 19, 6, 170), Hand("slow", 27, 9, 150))

/** Starts at a random moment, waits until every face looks fine and lets go, a bit late. */
fun Group.shoot(hand: Hand, from: Int, rng: Rng): Shot {
    var at = from
    while (at < from + hand.patience && guests.any { flaw(it, it.face(at, from)) != null }) at++
    return shoot(from, at + hand.late + rng.below(hand.shake * 2 + 1) - hand.shake)
}

fun main(args: Array<String>) {
    if (args.firstOrNull() == "blind") return (0 until 6).forEach { n ->
        // Always the same time, without a look at anybody. Must not work.
        val all = (1..40).map { cast(it)[n] }
        val rates = (30..200 step 10).associateWith { long -> all.sumOf { g -> (100..900 step 100).count { from -> g.flaws(g.shoot(from, from + long)).all { it == null } } } * 100 / (all.size * 9) }
        println("group ${n + 1}: " + rates.entries.joinToString(" ") { "${it.key}:${it.value}%" })
    }
    if (args.isNotEmpty()) return (0 until 6).forEach { n ->
        val all = sample(n, 150).map { it.odds() }
        println("group ${n + 1}: fair ${all.count { it.chance >= 0.34 && it.length >= 16 } * 100 / 150}%, start ${(all.map { it.chance }.average() * 100).roundToInt()}%, open ${all.map { it.length }.average().roundToInt()} ticks")
    }
    val rounds = 60
    for (hand in HANDS) {
        val sum = Array(6) { DoubleArray(4) }
        val totals = mutableListOf<Double>()
        for (seed in 1..rounds) {
            val rng = Rng(seed * 31)
            var good = 0
            var all = 0
            for ((n, group) in cast(seed).withIndex()) {
                var best = 0
                var tick = SECOND
                var used = 0
                while (used < group.tries && best < group.guests.size) {
                    tick += 60 + rng.below(60)
                    val shot = group.shoot(hand, tick, rng)
                    used++
                    best = maxOf(best, group.flaws(shot).count { it == null })
                    if (used == 1 && best == group.guests.size) sum[n][0]++
                    tick = shot.at + 220
                }
                if (best == group.guests.size) sum[n][1]++
                sum[n][2] += best / group.guests.size.toDouble()
                sum[n][3] += used.toDouble()
                good += best
                all += group.guests.size
            }
            totals += good * 100.0 / all
        }
        println("${hand.name}: ${totals.average().roundToInt()}% of faces, from ${totals.min().roundToInt()} to ${totals.max().roundToInt()}")
        for (n in 0 until 6) println("  group ${n + 1}: perfect at once ${(sum[n][0] * 100 / rounds).roundToInt()}%, in the end ${(sum[n][1] * 100 / rounds).roundToInt()}%, faces ${(sum[n][2] * 100 / rounds).roundToInt()}%, pictures ${(sum[n][3] / rounds * 10).roundToInt() / 10.0}")
    }
    val groups = (1..30).map { cast(it) }
    for (n in 0 until 6) println("group ${n + 1}: a start in ${(groups.map { it[n].odds().chance }.average() * 100).roundToInt()}% of moments, open ${(groups.map { it[n].odds().length }.average() / 60 * 100).roundToInt() / 100.0} s")
}
