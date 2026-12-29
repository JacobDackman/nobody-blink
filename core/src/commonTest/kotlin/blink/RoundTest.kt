package blink

import kotlin.test.*

class RoundTest {
    private fun played(seed: Int): Round {
        val visitors = List(CROWD) { Rng(seed + it).below(SEEDS) }
        val prints = List(11) { n ->
            val group = cast(seed, n, visitors)
            Print(n, group, Shot(100 + 300 * n, group.guests.map { if (n % 5 == 3) NEVER else 40 }, if (n == 1) setOf(1) else emptySet(), if (n % 5 == 3) n * 4 else 0, if (n == 8) setOf(1, 3) else emptySet()))
        }
        return Round.of(seed, visitors, prints, 4711, "Größe Finals 2027 in the big hall", Shirt.entries.getOrNull(seed - 1))
    }

    private val rounds by lazy { (1..6).map(::played) }

    @Test
    fun comesBackFromItsCode() {
        for (round in rounds) {
            val back = assertNotNull(Round.decode(round.encode()))
            assertEquals(round.kept, back.kept)
            assertEquals(round.score, back.score)
            assertEquals(round.blooper, back.blooper)
            assertTrue(round.kept.size in 3..Round.KEPT)
            assertTrue(back.prints.all { it.perfect })
            assertEquals(round.worst?.flaws, back.worst?.flaws)
            assertEquals(4711, back.me)
            assertTrue("Größe Finals 2027 in the big hall".startsWith(back.event) && back.event.length > 25)
            assertEquals(round.team, back.team)
            assertTrue(round.encode().length < 280, "${round.encode().length}")
        }
    }

    @Test
    fun threeInARowAreWorthMore() {
        val good = Print(0, cast(1, 0), Shot(60, listOf(40, 40)))
        val bad = Print(0, cast(1, 0), Shot(60, listOf(40, NEVER)))
        assertEquals(5 * good.stars + 5 + bad.stars, total(listOf(good, good, bad, good, good, good)))
        assertEquals(6 * good.stars + 15, total(List(6) { good }))
    }

    @Test
    fun aDamagedCodeIsNoRound() {
        val code = rounds[4].encode()
        for (i in code.indices) assertNull(Round.decode(code.replaceRange(i, i + 1, if (code[i] == 'A') "B" else "A")))
        assertNull(Round.decode(""))
        assertNull(Round.decode("hello"))
    }

    @Test
    fun visitorsStandInOneGroup() {
        val visitors = List(CROWD) { Rng(77 + it).below(SEEDS) }
        val reunion = (4..8).map { cast(3, it, visitors) }.first { it.special == Special.REUNION }
        assertTrue(reunion.guests.count { it.seed in visitors } >= CROWD - 2)
        for (g in reunion.guests) if (g.seed in visitors) assertEquals(look(g.seed), g.look)
        // Whoever played last can be seen by everybody.
        for (seed in 1..60) assertNotNull((4..5).map { n -> cast(seed, n, List(CROWD) { Rng(seed * 9 + it).below(SEEDS) }) }.first { it.special == Special.REUNION }.guests.firstOrNull { it.seed == Rng(seed * 9).below(SEEDS) && it.behind == null }, "$seed")
    }
}
