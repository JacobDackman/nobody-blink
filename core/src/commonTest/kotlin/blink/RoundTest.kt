package blink

import kotlin.test.*

class RoundTest {
    private fun played(seed: Int): Round {
        val visitors = List(8) { Rng(seed + it).below(SEEDS) }
        val prints = cast(seed, visitors).flatMapIndexed { n, g -> List(1 + n % 3) { Print(n, g, Shot(100 + 300 * it, 190 + 310 * it, it * 9)) } }
        return Round.of(seed, visitors, prints, 4711)
    }

    @Test
    fun comesBackFromItsCode() {
        for (seed in 1..20) {
            val round = played(seed)
            val back = assertNotNull(Round.decode(round.encode()))
            assertEquals(round.kept, back.kept)
            assertEquals(round.good, back.good)
            assertEquals(round.blooper, back.blooper)
            assertEquals(round.prints.map { p -> p.flaws }, back.prints.map { p -> p.flaws })
            assertEquals(4711, back.me)
        }
    }

    @Test
    fun aDamagedCodeIsNoRound() {
        val code = played(5).encode()
        for (i in code.indices) assertNull(Round.decode(code.replaceRange(i, i + 1, if (code[i] == 'A') "B" else "A")))
        assertNull(Round.decode(""))
        assertNull(Round.decode("hello"))
    }

    @Test
    fun visitorsStandInTheLastGroup() {
        val visitors = List(8) { Rng(77 + it).below(SEEDS) }
        val last = cast(3, visitors).last()
        assertTrue(last.guests.count { it.seed in visitors } >= 6)
        for (g in last.guests) if (g.seed in visitors) assertEquals(look(g.seed), g.look)
    }
}
