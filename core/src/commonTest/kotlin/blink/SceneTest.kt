package blink

import kotlin.test.*

class SceneTest {
    /** Steps until there is a picture, with something to do before each step. */
    private fun Scene.play(most: Int = 2000, act: Scene.() -> Unit): Shot {
        repeat(most) { act(); step()?.let { return it } }
        fail("no picture")
    }

    private fun Scene.wrong() = shot.let { s -> group.guests.indices.filter { group.flaw(it, s) != null } }

    /** Somebody who sees everything at once and has as many fingers as needed. */
    private fun Scene.help() {
        val now = shot
        if (now.bombed) touch(Bomber)
        for (g in wrong()) if (tick - felt[g] > 40 || felt[g] < 0 || group.guests[g].need > 1) touch(if (g in now.birds) Pigeon(g) else Someone(g))
    }

    @Test
    fun everyPictureCanBePerfectAndTheCameraNoticesAtOnce() {
        for (seed in 1..10) for (n in 0..20) {
            val group = cast(seed, n)
            val scene = Scene(group)
            val shot = scene.play { help() }
            assertTrue(group.fine(shot), "$seed $n ${group.call} ${group.twist}")
            assertTrue(scene.left > 0)
        }
    }

    @Test
    fun withoutAFingerTimeRunsOut() {
        for (n in 0..20) {
            val scene = Scene(cast(3, n))
            val shot = scene.play {}
            assertFalse(scene.group.fine(shot))
            assertTrue(shot.at in scene.group.time + ARRIVAL..scene.group.time + ARRIVAL + KIND)
        }
    }

    @Test
    fun onTheTitleTheCameraWaitsForAFinger() {
        val scene = Scene(cast(3, 0), patient = true)
        repeat(5000) { assertNull(scene.step()) }
        scene.touch(Someone(0))
        repeat(scene.group.time - 1) { assertNull(scene.step()) }
        assertNotNull(scene.step())
    }

    @Test
    fun whoeverIsPokedForNothingIsCrossForAWhile() {
        val scene = Scene(cast(3, 0))
        repeat(60) { scene.step() }
        assertEquals(Touch.POKE, scene.touch(Someone(0)))
        repeat(12) { scene.step() }
        assertEquals(Touch.NUDGE, scene.touch(Someone(0)), "a finger that hits twice means no harm")
        repeat(20) { scene.step() }
        assertEquals(Touch.CROSS, scene.touch(Someone(0)))
        repeat(10) { scene.step() }
        assertEquals(Flaw.CROSS, scene.group.flaw(0, scene.shot))
        assertEquals(Touch.NUDGE, scene.touch(Someone(0)))
        repeat(40) { scene.step() }
        assertEquals(Touch.POKE, scene.touch(Someone(0)), "one more poke makes up for it")
        repeat(12) { scene.step() }
        assertNull(scene.group.flaw(0, scene.shot))
    }

    /** Pokes one after the other, four times a second, without ever looking. */
    private fun mash(group: Group): Boolean {
        val scene = Scene(group)
        var next = ARRIVAL
        var g = 0
        while (true) {
            scene.step()?.let { return group.fine(it) }
            if (scene.tick < next) continue
            next += SECOND / 4
            if (scene.bomb > 0 && g == 0) scene.touch(Bomber)
            scene.touch(if (g in scene.shot.birds) Pigeon(g) else Someone(g))
            g = (g + 1) % group.guests.size
        }
    }

    @Test
    fun pokingEverybodyIsNoPlan() {
        // Not counting the baby and the flock, where everything has to be quick.
        val groups = (1..40).flatMap { seed -> (1..9).map { cast(seed, it) } }.filter { g -> !g.giant && !g.flock && !g.messy && g.call != Call.JUMP }
        val fine = groups.count(::mash)
        assertTrue(fine < groups.size * 0.2, "$fine of ${groups.size}")
    }

    @Test
    fun whoeverIsOnTheirWayIsNotSentBack() {
        for (seed in 1..40) for (n in 1..9) {
            val scene = Scene(cast(seed, n))
            for (g in scene.group.guests.indices) if (scene.group.guests[g].who.hears + scene.group.guests[g].who.warms > 0.3 && scene.group.call == Call.CHEESE) {
                repeat(ARRIVAL) { scene.step() }
                if (scene.group.flaw(g, scene.shot) == null) continue
                // Impatient fingers.
                repeat(12) { scene.touch(Someone(g)); repeat(6) { scene.step() } }
                // Whatever may have landed on the face by then.
                assertNull(flaw(scene.group.guests[g], scene.group.face(g, scene.shot)), "$seed $n ${scene.group.guests[g].who}")
                break
            }
        }
    }

    @Test
    fun aFriendCanStopThePictureUntilTheyGetBonked() {
        val scene = Scene(cast(3, 0))
        scene.touch(Someone(0)); scene.touch(Someone(1))
        assertTrue(scene.bomb())
        assertEquals(-1.0, scene.shot.side)
        assertFalse(scene.bomb())
        repeat(30) { assertNull(scene.step()) }
        assertTrue(scene.shot.bombed)
        assertEquals(Touch.BONK, scene.touch(Bomber))
        repeat(30) { if (scene.step() != null) return }
        fail("nobody is in the way any more")
    }

    @Test
    fun whoeverIsNotBonkedInTimeIsInThePicture() {
        val scene = Scene(cast(3, 0))
        scene.touch(Someone(0)); scene.touch(Someone(1))
        scene.bomb()
        val shot = (1..BOMB).firstNotNullOf { scene.step() }
        assertTrue(shot.bombed)
        assertEquals(1, Print(0, scene.group, shot).flaws.count { it != null })
    }

    @Test
    fun aFriendChoosesTheSideAndHasAFewTries() {
        val scene = Scene(cast(3, 1))
        for (place in listOf(4, 0, 2)) {
            assertTrue(scene.bomb(place))
            repeat(BOMB) { assertNull(scene.step()); if (scene.bomb > 0) assertEquals(place, scene.shot.place) }
            repeat(NERVE + 2) { scene.step() }
        }
        assertFalse(scene.bomb(1))
    }

    @Test
    fun aSpyHasToGoAndEverybodyElseStays() {
        for (seed in 1..20) {
            val group = (4..15).map { cast(seed, it) }.first { it.special == Special.SPY }
            val scene = Scene(group)
            repeat(40) { assertNull(scene.step()) }
            val spy = scene.wrong().single()
            assertEquals(Habit.SPY, group.guests[spy].who.habit)
            assertEquals(Touch.CROSS, scene.touch(Someone((spy + 1) % group.guests.size)))
            repeat(30) { scene.step() }
            scene.touch(Someone((spy + 1) % group.guests.size))
            assertEquals(Touch.POKE, scene.touch(Someone(spy)))
            repeat(20) { scene.step() }
            assertEquals(Touch.NUDGE, scene.touch(Someone(spy)), "nobody turns back")
            assertTrue(group.fine((1..40).firstNotNullOf { scene.step() }))
        }
    }

    @Test
    fun aPieTakesMoreThanOneWipe() {
        val scene = Scene((4..15).map { cast(3, it) }.first { it.messy })
        repeat(40) { scene.step() }
        repeat(WIPES - 1) { assertEquals(Touch.WIPE, scene.touch(Pigeon(0))) }
        assertEquals(Flaw.PIE, scene.group.flaw(0, scene.shot))
        assertEquals(Touch.SHOO, scene.touch(Pigeon(0)))
        assertNull(scene.group.flaw(0, scene.shot))
    }

    @Test
    fun whoeverIsSentAwayInTimeIsNotInThePicture() {
        for (late in 15..TRAP - 1) {
            val scene = Scene(cast(3, 0))
            scene.touch(Someone(0)); scene.touch(Someone(1))
            scene.bomb()
            repeat(late) { assertNull(scene.step()) }
            assertEquals(Touch.BONK, scene.touch(Bomber))
            assertFalse((1..60).firstNotNullOf { scene.step() }.bombed, "after $late")
        }
    }

    @Test
    fun pigeonsStayAwayOnceTheyAreGone() {
        val scene = Scene((4..15).map { cast(3, it) }.first { it.flock })
        repeat(120) { scene.step() }
        assertEquals(5, scene.shot.birds.size)
        for (g in 0..4) assertEquals(Touch.SHOO, scene.touch(Pigeon(g)))
        assertEquals(Touch.NOTHING, scene.touch(Pigeon(0)))
        val shot = (1..20).firstNotNullOf { scene.step() }
        assertTrue(scene.group.fine(shot))
    }

    @Test
    fun theFirstPokeForNothingIsOnlyAWarning() {
        val scene = Scene(cast(3, 0), gentle = true)
        repeat(60) { scene.step() }
        scene.touch(Someone(0))
        repeat(35) { scene.step() }
        assertEquals(Touch.WARN, scene.touch(Someone(0)))
        assertNull(scene.group.flaw(0, scene.shot))
        repeat(35) { scene.step() }
        assertEquals(Touch.CROSS, scene.touch(Someone(0)))
    }

    @Test
    fun whoeverHitsAPigeonTwiceMeansNoHarm() {
        val scene = Scene((4..15).map { cast(3, it) }.first { it.flock })
        repeat(120) { scene.step() }
        scene.touch(Pigeon(0))
        repeat(8) { scene.step() }
        assertEquals(Touch.NUDGE, scene.touch(Someone(0)))
        repeat(40) { scene.step() }
        assertEquals(Touch.CROSS, scene.touch(Someone(0)))
    }
}
