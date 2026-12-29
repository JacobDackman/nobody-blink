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

    /** Everybody who was poked for so long that they look good, or nobody at all. */
    private fun print(seed: Int, n: Int, good: Boolean): Print {
        val scene = Scene(cast(seed, n), alone = false)
        while (true) {
            val shot = scene.step()
            if (shot != null) return Print(n, scene.group, shot)
            if (good && scene.tick >= ARRIVAL && scene.tick % 4 == 0) scene.group.guests.indices.firstOrNull { scene.group.flaw(it, scene.shot).let { f -> f != null && f != Flaw.CROSS } }?.let { scene.touch(if (it in scene.shot.birds) Pigeon(it) else Someone(it)) }
        }
    }

    @Test
    fun aFilmThatEndsWellHasItsLastPictureOnTheWall() {
        val prints = List(FILM) { print(5, it, good = it != 3) }
        assertTrue(prints.last().crown)
        val round = Round.decode(Round.of(5, emptyList(), prints, 1).encode())!!
        assertEquals(FILM - 1, round.cover!!.number)
        assertEquals(Round.KEPT, round.others.size)
        assertTrue(round.others.any { it.number == 3 }, "what went wrong is among the small ones")
        val perfect = Round.of(5, emptyList(), List(FILM) { print(5, it, good = true) }, 1)
        assertEquals(Round.KEPT, perfect.others.size)
        assertEquals(FILM - 1, perfect.cover!!.number)
        assertTrue(perfect.others.none { it.number == FILM - 1 }, "not twice")
    }

    @Test
    fun aFaceIsFunnierThanAPie() {
        val seed = (1..200).first { s -> (4..12).any { cast(s, it).messy } }
        val pies = (4..12).first { cast(seed, it).messy }
        val prints = listOf(print(seed, pies, good = false), print(seed, 1, good = false))
        assertEquals(Flaw.PIE, prints[0].flaws[0])
        assertEquals(1, Round.of(seed, emptyList(), prints, 1).cover!!.number)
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

    /** Links live on in people's phones. If this fails after the game has been given away, `VERSION` has to go up, so that old links open a game and not somebody else's pictures. */
    @Test
    fun anOldLinkStillShowsTheSamePictures() {
        val round = assertNotNull(Round.decode(OLD))
        assertEquals(OLD, round.encode())
        assertEquals("1 NAP null Silky Beetle 96/Sneaky Beetle 97/Fancy Truffle 31, 3 JUMP null Gentle Beetle 45/Clumsy Taco 33/Wobbly Biscuit 93, 4 CHEESE PARK Silky Lemon 18/Tiny Noodle 5/Grumpy Pretzel 65/Shy Sardine 7/Jolly Walnut 81, 6 CHEESE null Cheeky Crumpet 41/Witty Truffle 40/Speedy Bagel 58/Fancy Onion 86, 7 LIFT TROPHY Frosty Pudding 41/Wobbly Onion 98/Sunny Turnip 69/Rowdy Biscuit 38, 8 CHEESE SPY Fuzzy Cookie 45/Sleepy Crumpet 90/Clumsy Taco 31/Tiny Crumpet 18/Zesty Bagel 42", round.prints.joinToString { p -> "${p.number} ${p.group.call} ${p.group.special} " + p.group.guests.joinToString("/") { it.name } })
        assertEquals("5 [HIDDEN, GLUM, NOSE, TONGUE, AWAY, BLINK]", round.worst!!.let { p -> "${p.number} ${p.flaws}" })
    }

    private companion object {
        const val OLD = "XZ48F1:W27W1000YA4AG2V00I0EF67L102VNN:B530ONU:30-13O00E:1V7CX70200:40YKALFOPF0L7CS40WQ7OV99V01FO*A0NCF7MJJL1PU9/O0TQU:30*137MJG0058CNL83**J6:1JJKV::LH6186H71V8CFW"
    }
}
