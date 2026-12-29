package blink.lab

import blink.*
import kotlin.math.roundToInt

/** Somebody at the camera, in ticks: how long from one poke to the next, and how old what they react to is. */
class Hand(val name: String, val every: Int, val late: Int, val miss: Double)

val HANDS = listOf(Hand("quick", 13, 14, 0.02), Hand("normal", 20, 20, 0.05), Hand("slow", 31, 27, 0.09), Hand("blind", 15, 0, 0.0))

/** Pokes one spot after the other and never looks. */
fun mash(group: Group): Shot {
    val scene = Scene(group)
    var g = 0
    while (true) {
        scene.step()?.let { return it }
        if (scene.tick < ARRIVAL || scene.tick % 15 != 0) continue
        // Whoever is shy has to be fetched.
        if (group.shy) continue
        if (g < group.guests.size) scene.touch(if (g in scene.shot.birds) Pigeon(g) else Someone(g)) else scene.touch(Bomber)
        g = (g + 1) % (group.guests.size + 1)
    }
}

/** Pokes whoever looks wrong. */
fun play(group: Group, hand: Hand, rng: Rng): Shot {
    val scene = Scene(group)
    val seen = ArrayDeque<Shot>()
    val hit = IntArray(group.guests.size) { -1000 }
    var next = 24 + hand.late
    while (true) {
        scene.step()?.let { return it }
        seen += scene.shot
        if (seen.size > hand.late) seen.removeFirst()
        if (scene.tick < next) continue
        next = scene.tick + hand.every + rng.below(5) - 2
        val then = seen.first()
        if (rng.unit() < hand.miss) {
            // Next to it, or on somebody who was fine.
            if (rng.unit() < 0.3) scene.touch(Someone(rng.below(group.guests.size)))
            continue
        }
        if (then.bombed && scene.bomb > 0) { scene.touch(Bomber); continue }
        val wrong = group.guests.indices.filter { g -> (group.guests[g].need > 1 && then.pokes[g] == NEVER || group.messy || scene.tick - hit[g] > hand.late + 14) && group.flaw(g, then).let { it != null && it != Flaw.CROSS } }
        if (wrong.isEmpty()) { next = scene.tick + 3; continue }
        val g = rng.pick(wrong)
        // Somebody who takes several pokes gets them quickly.
        if (group.guests[g].need > 1) next = scene.tick + hand.every * 2 / 3
        if (group.messy) next = scene.tick + hand.every * 2 / 3
        if (group.shy) next = scene.tick + hand.every * 3 / 2
        hit[g] = scene.tick
        scene.touch(if (g in then.birds) Pigeon(g) else Someone(g))
    }
}

/** What a group is about, for the table. */
private val Group.kind get() = special?.name?.lowercase() ?: guests.firstOrNull { it.behind != null }?.let { "hide" } ?: call.name.lowercase()

/** Of the pictures of one kind, how many there were and how many went wrong: early, in the middle and late in a round. */
private class Tally(val seen: IntArray = IntArray(3), val missed: IntArray = IntArray(3))

fun main() = HANDS.parallelStream().map { hand ->
    val missed = IntArray(FILM)
    val seen = IntArray(FILM)
    val kinds = sortedMapOf<String, Tally>()
    val pictures = mutableListOf<Int>()
    var ticks = 0L
    val stars = (1..300).map { seed ->
        val rng = Rng(seed * 31)
        val prints = mutableListOf<Print>()
        var lives = 3
        var n = 0
        while (lives > 0 && n < FILM) {
            val group = cast(seed, n)
            val print = Print(n, group, if (hand.late == 0) mash(group) else play(group, hand, rng))
            prints += print
            ticks += print.shot.at + if (print.perfect) 105 else 200
            seen[n]++
            val tally = kinds.getOrPut(group.kind) { Tally() }
            tally.seen[n / 8]++
            if (!print.perfect) { missed[n]++; tally.missed[n / 8]++; if (n > 0) lives-- }
            n++
        }
        pictures += n
        total(prints)
    }.sorted()
    "${hand.name}: ${pictures.average().roundToInt()} pictures (${pictures.min()} to ${pictures.max()}, the whole film ${pictures.count { it == FILM } / 3}%) in ${ticks / 300 / SECOND} seconds, ${stars.average().roundToInt()} stars, half of them between ${stars[75]} and ${stars[225]}, best ${stars.last()}\n  missed " +
        missed.indices.joinToString(" ") { if (seen[it] < 5) "-" else "${missed[it] * 100 / seen[it]}%" } +
        kinds.entries.joinToString("") { (kind, t) -> "\n    ${kind.padEnd(12)}" + t.seen.indices.joinToString(" ") { if (t.seen[it] < 5) "    -" else "${t.missed[it] * 100 / t.seen[it]}%".padStart(5) } }
}.toList().forEach(::println)
