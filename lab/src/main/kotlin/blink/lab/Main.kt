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

/** How many perfect pictures somebody gets before three went wrong, and how often each number is missed. */
fun play(seed: Int, hand: Hand, missed: IntArray, seen: IntArray): Int {
    val rng = Rng(seed * 31)
    var score = 0
    var lives = 3
    for (n in 0 until 60) {
        val group = cast(seed, n)
        val from = SECOND * 2 + rng.below(90)
        // Nobody sees everything: now and then, one face in a crowd goes wrong unnoticed.
        val blind = rng.unit() < 0.012 * group.guests.size
        val shot = if (blind) group.shoot(from, from + 50 + rng.below(80)) else group.shoot(hand, from, rng)
        seen[minOf(n, 19)]++
        if (group.flaws(shot).all { it == null }) score++ else {
            missed[minOf(n, 19)]++
            if (n > 0 && --lives == 0) return score
        }
    }
    return score
}

fun main(args: Array<String>) {
    if (args.firstOrNull() == "blind") return (0 until 12).forEach { n ->
        // Always the same time, without a look at anybody. Must not work.
        val all = (1..30).map { cast(it, n) }
        println("group ${n + 1}: " + (30..200 step 10).joinToString(" ") { long -> "$long:${all.sumOf { g -> (100..900 step 100).count { from -> g.flaws(g.shoot(from, from + long)).all { it == null } } } * 100 / (all.size * 9)}%" })
    }
    if (args.firstOrNull() == "odds") return (0 until 16).forEach { n ->
        val all = (1..20).map { cast(it, n) }.map { it.odds() }
        println("group ${n + 1}: a start in ${(all.map { it.chance }.average() * 100).roundToInt()}% of moments, open ${all.map { it.length }.average().roundToInt()} ticks, at least ${all.minOf { it.length }.roundToInt()}")
    }
    HANDS.parallelStream().map { hand ->
        val missed = IntArray(20)
        val seen = IntArray(20)
        val scores = (1..100).map { play(it, hand, missed, seen) }.sorted()
        "${hand.name}: ${scores.average().roundToInt()} pictures, half of them between ${scores[25]} and ${scores[75]}, best ${scores.last()}\n  missed " +
            missed.indices.joinToString(" ") { if (seen[it] < 5) "-" else "${missed[it] * 100 / seen[it]}%" }
    }.toList().forEach(::println)
}
