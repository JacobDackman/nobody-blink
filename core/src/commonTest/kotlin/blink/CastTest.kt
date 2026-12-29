package blink

import kotlin.test.*

class CastTest {
    private val rounds = (1..12).map { seed -> List(16) { cast(seed, it) } }

    @Test
    fun everyGroupHasAChance() {
        for (round in rounds) for (group in round) {
            assertTrue(group.odds().chance >= 0.3, group.call.name)
            assertTrue(group.odds().length >= 9, group.call.name)
        }
    }

    @Test
    fun nobodyLooksFineWithoutACheese() {
        // Waiting for a lucky moment must not be the best plan.
        for (round in rounds) for (group in round) for (tick in 60..1200 step 7)
            assertTrue(!group.fine(tick, null), group.call.name)
    }

    @Test
    fun thoseWhoHopAreHiddenBehindSomebodyTaller() {
        for (round in rounds) for (group in round) for (g in group.guests) g.behind?.let {
            assertTrue(group.guests[it].look.height > g.look.height + 60)
        }
    }

    @Test
    fun everythingNewComesEarly() {
        for (round in rounds) assertTrue(round.take(8).map { it.call }.toSet().size == Call.entries.size)
        assertTrue(rounds.map { r -> r.take(6).map { it.call } }.toSet().size > 4, "the order changes from game to game")
    }

    @Test
    fun sameNumberSamePeople() = assertEquals(cast(9, 7), cast(9, 7))

    @Test
    fun theCameraIsKindButNeverUnfair() {
        for (round in rounds) for (group in round) for (at in 300..500 step 23) {
            fun good(shot: Shot) = group.flaws(shot).count { it == null }
            val shot = group.shoot(240, at)
            assertTrue(shot.at in at - group.kind..at)
            assertTrue(good(shot) >= good(Shot(240, at)))
        }
    }

    @Test
    fun smilesCrack() {
        for (round in rounds) for (group in round) {
            val late = group.flaws(Shot(200, 200 + 7 * SECOND))
            assertTrue(late.all { it != null }, group.call.name)
        }
    }

    @Test
    fun everyRoundHasEveryTwist() {
        for (round in rounds) {
            assertTrue(round.take(3).all { it.twist == null }, "first things first")
            assertEquals(3, round.take(8).mapNotNull { it.twist }.filter { it != Twist.GHOST }.toSet().size)
        }
    }

    @Test
    fun aTwistCanSpoilAPictureAndLeavesTimeForOne() {
        for (round in rounds) for (group in round) {
            val spoiled = (60..1200).count { tick -> group.guests.indices.any { group.outside(it, tick) != null } } / 1141.0
            when (group.twist) {
                Twist.BIRD, Twist.RUNNER -> assertTrue(spoiled in 0.2..0.6, "${group.twist} $spoiled")
                else -> assertEquals(0.0, spoiled)
            }
        }
    }

    @Test
    fun whoeverIsQuickGetsTwoStars() {
        val group = rounds[0][0]
        val first = (200..500).first { group.fine(it, 200) }
        assertEquals(2, Print(0, group, Shot(200, first + 10)).stars)
        val late = (first + QUICK + 1..500).first { group.fine(it, 200) }
        assertEquals(1, Print(0, group, Shot(200, late)).stars)
        assertEquals(0, Print(0, group, Shot(200, 201)).stars)
    }
}
