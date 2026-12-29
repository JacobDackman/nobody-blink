package blink

import kotlin.test.*

class RoundTest {
    private fun played(seed: Int): Round {
        val visitors = List(CROWD) { Rng(seed + it).below(SEEDS) }
        val prints = List(11) { n ->
            val group = cast(seed, n, visitors)
            Print(n, group, Shot(100 + 300 * n, group.guests.map { if (n % 5 == 3) NEVER else 40 }, if (n == 1) setOf(1) else emptySet(), if (n % 5 == 3) n * 4 else 0, if (n == 8) setOf(1, 3) else emptySet()))
        }
        return Round.of(seed, visitors, prints, 4711)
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
            assertTrue(round.encode().length < 230)
        }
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
    }
}
