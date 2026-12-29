package blink.lab

import blink.*
import kotlin.math.roundToInt

/** Somebody at the camera, in ticks: how long from one poke to the next, and how old what they react to is. */
class Hand(val name: String, val every: Int, val late: Int, val miss: Double)

val HANDS = listOf(Hand("quick", 13, 14, 0.02), Hand("normal", 20, 20, 0.05), Hand("slow", 31, 27, 0.09), Hand("blind", 15, 0, 0.0))

/** Pokes one spot after the other and never looks. */
fun mash(scene: Scene): Shot {
    val group = scene.group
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

/** A friend at the other key, who comes up as soon as they see that no more than [left] are still wrong, and then maybe [dodge]s. */
class Friend(val name: String, val left: Int, val dodge: Boolean = false)

val FRIENDS = listOf(Friend("at once", 9), Friend("early", 2), Friend("late", 1), Friend("last moment", 0), Friend("early and dodges", 2, true), Friend("last moment and dodges", 0, true))

/** So long a friend waits until they go somewhere else. */
private const val FEINT = 24

/** Pokes whoever looks wrong, and [friend] is in the way. */
fun play(scene: Scene, hand: Hand, rng: Rng, friend: Friend? = null): Shot {
    val group = scene.group
    val seen = ArrayDeque<Shot>()
    val hit = IntArray(group.guests.size) { -1000 }
    var next = 24 + hand.late
    while (true) {
        scene.step()?.let { return it }
        seen += scene.shot
        if (seen.size > hand.late) seen.removeFirst()
        if (friend != null && scene.tick > ARRIVAL + hand.late && group.guests.indices.count { group.flaw(it, seen.first()) != null } <= friend.left) {
            // By then a finger is on its way.
            if (scene.bomb == 0 || friend.dodge && scene.bomb == FEINT) scene.bomb(rng.below(PLACES))
        }
        if (scene.tick < next) continue
        next = scene.tick + hand.every + rng.below(5) - 2
        val then = seen.first()
        if (rng.unit() < hand.miss) {
            // Next to it, or on somebody who was fine.
            if (rng.unit() < 0.3) scene.touch(Someone(rng.below(group.guests.size)))
            continue
        }
        // Where they were, and not where they are now.
        if (then.bombed && scene.bomb > 0) { if (then.place == scene.shot.place) scene.touch(Bomber); continue }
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
private class Kind(val seen: IntArray = IntArray(3), val missed: IntArray = IntArray(3))

fun main() {
    alone()
    together()
}

/** Everybody plays against each of the friends. */
private fun together() = HANDS.filter { it.late > 0 }.flatMap { hand -> FRIENDS.map { hand to it } }.parallelStream().map { (hand, kind) ->
    var pictures = 0
    val rounds = (1..200).map { seed ->
        val rng = Rng(seed * 31)
        val tally = Tally()
        var n = 0
        while (tally.lives > 0 && n < FILM) {
            val group = cast(seed, n)
            val scene = Scene(group, alone = false)
            // No friend can press anything in the first picture.
            tally.count(Print(n, group, play(scene, hand, rng, kind.takeIf { n > 0 })), scene)
            n++
        }
        pictures += n
        tally
    }
    "${hand.name} against a friend who comes ${kind.name}: ${(pictures / 200.0).roundToInt()} pictures, ${rounds.sumOf { it.ruined } / 200.0} ruined and ${rounds.sumOf { it.teased } / 200.0} delayed, ${(rounds.sumOf { it.spoils } / 200.0).roundToInt()} stars"
}.toList().forEach(::println)

private fun alone() = HANDS.parallelStream().map { hand ->
    val missed = IntArray(FILM)
    val seen = IntArray(FILM)
    val kinds = sortedMapOf<String, Kind>()
    val pictures = mutableListOf<Int>()
    var ticks = 0L
    val stars = (1..300).map { seed ->
        val rng = Rng(seed * 31)
        val prints = mutableListOf<Print>()
        val tally = Tally()
        var n = 0
        while (tally.lives > 0 && n < FILM) {
            val group = cast(seed, n)
            val scene = Scene(group)
            val print = Print(n, group, if (hand.late == 0) mash(scene) else play(scene, hand, rng))
            tally.count(print, scene)
            prints += print
            // As long as the page shows the picture, if nobody taps it away.
            ticks += print.shot.at + if (!print.perfect) 165 else if (n < 3) 130 else 75
            seen[n]++
            val kind = kinds.getOrPut(group.kind) { Kind() }
            kind.seen[n / 8]++
            if (!print.perfect) { missed[n]++; kind.missed[n / 8]++ }
            n++
        }
        pictures += n
        total(prints)
    }.sorted()
    "${hand.name}: ${pictures.average().roundToInt()} pictures (${pictures.min()} to ${pictures.max()}, the whole film ${pictures.count { it == FILM } / 3}%) in ${ticks / 300 / SECOND} seconds, ${stars.average().roundToInt()} stars, half of them between ${stars[75]} and ${stars[225]}, best ${stars.last()}\n  missed " +
        missed.indices.joinToString(" ") { if (seen[it] < 5) "-" else "${missed[it] * 100 / seen[it]}%" } +
        kinds.entries.joinToString("") { (kind, t) -> "\n    ${kind.padEnd(12)}" + t.seen.indices.joinToString(" ") { if (t.seen[it] < 5) "    -" else "${t.missed[it] * 100 / t.seen[it]}%".padStart(5) } }
}.toList().forEach(::println)
