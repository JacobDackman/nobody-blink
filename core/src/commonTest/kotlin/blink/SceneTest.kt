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
        repeat(80) { scene.step() }
        assertEquals(Touch.POKE, scene.touch(Someone(0)))
        repeat(12) { scene.step() }
        assertNull(scene.group.flaw(0, scene.shot))
    }

    @Test
    fun pokingEverybodyIsNoPlan() {
        // Whoever pokes from left to right without looking makes somebody cross in most groups that have ready people.
        val groups = (1..30).flatMap { seed -> (2..9).map { cast(seed, it) } }.filter { g -> g.guests.any { it.ready } && !g.flock }
        val spoiled = groups.count { group ->
            val scene = Scene(group)
            repeat(40) { scene.step() }
            group.guests.indices.any { g -> repeat(6) { scene.step() }; scene.touch(Someone(g)) == Touch.CROSS }
        }
        assertTrue(spoiled > groups.size * 0.8, "$spoiled of ${groups.size}")
    }

    @Test
    fun aFriendCanStopThePictureUntilTheyGetBonked() {
        val scene = Scene(cast(3, 0))
        scene.touch(Someone(0)); scene.touch(Someone(1))
        assertTrue(scene.bomb())
        assertFalse(scene.bomb())
        repeat(30) { assertNull(scene.step()) }
        assertTrue(scene.shot.bombed)
        assertEquals(Touch.BONK, scene.touch(Bomber))
        repeat(30) { if (scene.step() != null) return }
        fail("nobody is in the way any more")
    }

    @Test
    fun pigeonsStayAwayOnceTheyAreGone() {
        val scene = Scene(cast(3, PARK))
        repeat(120) { scene.step() }
        assertEquals(5, scene.shot.birds.size)
        for (g in 0..4) assertEquals(Touch.SHOO, scene.touch(Pigeon(g)))
        assertEquals(Touch.NOTHING, scene.touch(Pigeon(0)))
        val shot = (1..20).firstNotNullOf { scene.step() }
        assertTrue(scene.group.fine(shot))
    }
}
