package blink

import kotlin.test.*

class CastTest {
    private val rounds = (1..12).map { seed -> List(FILM) { cast(seed, it) } }
    private val groups = rounds.flatten()

    /** Everybody was poked [ago] ticks ago. */
    private fun Group.poked(ago: Int, at: Int = time) = Shot(at, guests.map { ago })

    @Test
    fun nobodyLooksFineWithoutAPoke() {
        for (group in groups) for (at in 0..400 step 9) assertTrue(group.flaws(group.poked(NEVER, at)).all { it != null }, "${group.call} $at")
    }

    @Test
    fun aPokeHelpsEverybodyAndNotForEver() {
        for (group in groups) for ((i, guest) in group.guests.withIndex()) {
            val good = (0 until 420).filter { group.flaw(i, group.poked(it)) == null }
            assertEquals(good.size, good.last() - good.first() + 1, "one stretch without a gap: ${guest.who}")
            assertTrue(good.first() <= 45, "${guest.who} takes ${good.first()}")
            assertTrue(good.size >= 48, "${guest.who} lasts ${good.size}")
            assertTrue(guest.who.holds > 9 || good.last() < NEVER - 20, "${guest.who} ${good.last()}")
        }
    }

    @Test
    fun whoeverGivesUpShowsItBefore() {
        for (group in groups) if (group.call != Call.JUMP) for ((i, guest) in group.guests.withIndex()) {
            if (guest.who.holds > 9) continue
            val end = (guest.who.hears + guest.who.warms + guest.who.holds) * SECOND
            val shown = group.face(i, group.poked((end - 6).toInt()))
            assertTrue(shown[Dial.WORRY] > 0.7, "${guest.who}")
        }
    }

    @Test
    fun thoseWhoHideStandBehindSomebodyTaller() {
        for (group in groups) for (g in group.guests) g.behind?.let { assertTrue(group.guests[it].look.height > g.look.height + 60) }
    }

    @Test
    fun everythingNewComesEarly() {
        for (round in rounds) {
            assertEquals(Call.entries.size, round.map { it.call }.toSet().size)
            assertEquals(Special.entries.toSet() - Special.FINALE, round.take(14).mapNotNull { it.special }.toSet())
            assertTrue(round.take(6).any { it.special == Special.REUNION }, "the last player is found early")
            assertEquals(Special.FINALE, round.last().special)
            assertTrue(round.take(3).all { it.twist == null }, "first things first")
            assertEquals(3, round.take(10).mapNotNull { it.twist }.filter { it != Twist.GHOST }.toSet().size)
        }
        assertTrue(rounds.map { r -> r.take(6).map { it.call } }.toSet().size > 4, "the order changes from game to game")
        assertEquals(Special.entries.toSet() - Special.FINALE - Special.TROPHY, (1..60).map { cast(it, 4).special }.toSet(), "nobody knows what comes next")
        assertEquals(rounds.size, rounds.count { r -> r.count { it.special == Special.FINALE } == 1 })
    }

    @Test
    fun theSecondGiantHasAnotherTrouble() {
        for (seed in 1..40) {
            val giants = List(22) { cast(seed, it) }.filter { it.giant }.map { it.guests[0].who.habit }
            assertTrue(giants.zipWithNext().all { (a, b) -> a != b }, "$seed $giants")
        }
    }

    @Test
    fun wheneverAllAreAskedForTheSameSomeDoItAlready() {
        for (group in groups) if (group.call in setOf(Call.NAP, Call.SILLY, Call.SERIOUS, Call.FREEZE, Call.LIFT)) {
            assertTrue(group.guests.count { it.ready } in 1..group.guests.size - 2, "${group.guests}")
        }
    }

    @Test
    fun theTeamWearsItsColor() {
        for (n in 0 until FILM) cast(5, n, team = Shirt.SKY).let { group ->
            if (group.special != Special.REUNION) assertTrue(group.guests.all { it.who.habit == Habit.SPY || it.look.shirt == Shirt.SKY && it.look.skin.family != Shirt.SKY.family }, "$n")
        }
    }

    @Test
    fun hardlyAnyTwoHaveTheSameName() = assertTrue(List(300) { name(Rng(it).below(SEEDS)) }.toSet().size >= 298)

    @Test
    fun nobodyHidesInTheDark() {
        for (group in groups) if (group.twist == Twist.DARK) assertTrue(group.guests.all { it.behind == null })
    }

    @Test
    fun sameNumberSamePeople() = assertEquals(cast(9, 7), cast(9, 7))

    @Test
    fun aPokeInTheLastMomentStillCounts() {
        for (group in groups) for (i in group.guests.indices) if (!group.giant && group.guests[i].who.hears < 0.1 && group.guests[i].who.habit !in setOf(Habit.RUN, Habit.SPY)) {
            val shot = group.shoot(Shot(group.time, List(group.guests.size) { if (it == i) 6 else NEVER }))
            assertNull(group.flaw(i, shot), "${group.guests[i].who}")
        }
    }

    @Test
    fun aPigeonNeverSitsOnSomebodyWhoIsNotThere() {
        for (group in groups) for (l in group.landings) group.guests[l.guest].let { assertTrue(it.behind == null && it.who.habit != Habit.RUN) }
    }

    @Test
    fun thereIsAlwaysSomethingToDo() {
        for (group in groups) assertTrue(group.special in setOf(Special.PARK, Special.PIES, Special.SPY, Special.NURSERY) || group.guests.count { !it.ready } >= 2)
        assertTrue(groups.count { g -> g.guests.any { it.ready } } > groups.size / 3)
        for (round in rounds) assertFalse(round[0].guests.any { it.ready })
    }

    @Test
    fun aPhotobomberSpoilsAnything() {
        val group = groups[0]
        val good = Shot(group.time, listOf(40, 40))
        assertEquals(4, Print(0, group, good).stars)
        val bad = Print(0, group, good.copy(bomb = 40))
        assertFalse(bad.perfect)
        assertEquals(2, bad.stars)
        assertEquals(Flaw.BOMB, bad.flaws[bad.worst!!])
        assertEquals(1, Print(0, group, good.copy(birds = setOf(1))).stars)
    }

    @Test
    fun nothingSpecialComesTwiceInARow() {
        for (seed in 1..200) {
            val round = List(FILM) { cast(seed, it) }
            assertTrue(round.mapNotNull { it.special }.zipWithNext().all { (a, b) -> a != b }, "$seed")
            val usual = round.filter { it.special == null }.drop(1).map { g -> if (g.guests.any { it.behind != null }) null else g.call }
            assertTrue(usual.zipWithNext().all { (a, b) -> a != b }, "$seed $usual")
        }
    }
}
