package blink.lab

import blink.*
import kotlin.math.roundToInt

/** Somebody at the camera, in ticks: how long from one poke to the next, and how old what they react to is. */
class Hand(val name: String, val every: Int, val late: Int, val miss: Double)

val HANDS = listOf(Hand("quick", 13, 12, 0.02), Hand("normal", 20, 18, 0.05), Hand("slow", 31, 26, 0.09))

/** Pokes whoever looks wrong, or is about to, and everybody who jumps at the very end. */
fun play(group: Group, hand: Hand, rng: Rng): Shot {
    val last = IntArray(group.guests.size) { -NEVER }
    val total = group.time + 24
    var next = 24 + hand.late
    var bird: Int? = null
    var visits = 0
    var lands = 60
    var bomb = 0
    val states = mutableListOf<Shot>()
    fun state(t: Int) = Shot(t, last.map { if (it < 0) NEVER else minOf(t - it, NEVER) }, bomb, bird)
    for (t in 1..total) {
        if (group.twist == Twist.BIRD && bird == null && t == lands) bird = group.perch(visits++)
        if (group.twist == Twist.STRANGER && t == total - group.entrance()) bomb = 1 else if (bomb > 0) bomb++
        states += state(t)
        if (t < next) continue
        val seen = states[maxOf(0, states.size - 1 - hand.late)]
        next = t + hand.every + rng.below(5) - 2
        if (rng.unit() < hand.miss) continue
        if (seen.bombed && bomb > 0) { bomb = 0; continue }
        if (seen.bird != null && bird != null) { bird = null; lands = t + group.rest(visits); continue }
        if (group.call == Call.JUMP && t < total - 6 - group.guests.size * hand.every) { next = t + 1; continue }
        // About to give up is as good as gone, and nobody is poked twice before it can be seen.
        val wrong = group.guests.indices.filter { g -> t - last[g] > hand.late + 8 && (group.flaw(g, seen) != null || group.call != Call.JUMP && group.face(g, seen)[Dial.WORRY] > 0.5) }
        if (wrong.isNotEmpty()) last[rng.pick(wrong)] = t
    }
    return group.shoot(state(total))
}

fun main() = HANDS.parallelStream().map { hand ->
    val missed = IntArray(30)
    val seen = IntArray(30)
    val pictures = mutableListOf<Int>()
    val stars = (1..300).map { seed ->
        val rng = Rng(seed * 31)
        var score = 0
        var lives = 3
        var n = 0
        while (lives > 0 && n < 60) {
            val group = cast(seed, n)
            val print = Print(n, group, play(group, hand, rng))
            score += print.stars
            seen[minOf(n, 29)]++
            if (!print.perfect) { missed[minOf(n, 29)]++; if (n > 0) lives-- }
            n++
        }
        pictures += n
        score
    }.sorted()
    "${hand.name}: ${pictures.average().roundToInt()} pictures (${pictures.min()} to ${pictures.max()}), ${stars.average().roundToInt()} stars, half of them between ${stars[75]} and ${stars[225]}, best ${stars.last()}\n  missed " +
        missed.indices.joinToString(" ") { if (seen[it] < 5) "-" else "${missed[it] * 100 / seen[it]}%" }
}.toList().forEach(::println)
