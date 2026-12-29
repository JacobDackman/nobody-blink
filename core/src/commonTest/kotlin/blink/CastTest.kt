package blink

import kotlin.test.*

class CastTest {
    private val rounds = (1..25).map { cast(it) }

    @Test
    fun everyGroupHasAChance() {
        for (round in rounds) for (group in round) {
            assertTrue(group.odds().chance >= 0.34, group.name)
            assertTrue(group.odds().length >= 9, group.name)
        }
    }

    @Test
    fun nobodyLooksFineWithoutACheese() {
        // Waiting for a lucky moment must not be the best plan.
        for (round in rounds) for (group in round) for (tick in 60..1200 step 7)
            assertTrue(group.guests.any { flaw(it, it.face(tick, null)) != null }, group.name)
    }

    @Test
    fun thoseWhoHopAreHiddenBehindSomebodyTaller() {
        for (round in rounds) for (group in round) for (g in group.guests) g.behind?.let {
            assertTrue(group.guests[it].look.height > g.look.height + 60)
        }
    }

    @Test
    fun sameNumberSamePeople() = assertEquals(cast(9), cast(9))

    @Test
    fun theCameraIsKindButNeverUnfair() {
        for (round in rounds) for (group in round) for (at in 300..500 step 23) {
            fun good(shot: Shot) = group.flaws(shot).count { it == null }
            val shot = group.shoot(240, at)
            assertTrue(shot.at in at - KIND..at)
            assertTrue(good(shot) >= good(Shot(240, at)))
        }
    }

    @Test
    fun smilesCrack() {
        for (round in rounds) for (group in round) {
            val late = group.flaws(Shot(200, 200 + 7 * SECOND))
            assertTrue(late.all { it != null }, group.name)
        }
    }
}
