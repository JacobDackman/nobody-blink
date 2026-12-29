package blink

import kotlin.test.*

class TallyTest {
    private val group = cast(3, 4)

    /** A scene with a friend, and the picture that comes out of it. */
    private fun Tally.take(number: Int = 4, act: Scene.() -> Unit = {}): Print {
        val scene = Scene(group, alone = false)
        while (true) {
            scene.act()
            scene.step()?.let { shot -> return Print(number, group, shot).also { count(it, scene) } }
        }
    }

    private fun Scene.wrong() = group.guests.indices.firstOrNull { group.flaw(it, shot) != null && tick - felt[it] > 40 }

    private fun Scene.right() { wrong()?.let { touch(if (it in shot.birds) Pigeon(it) else Someone(it)) } }

    @Test
    fun whoeverDoesNothingRunsOutOfHearts() {
        val tally = Tally()
        for (left in LIVES - 1 downTo 0) {
            tally.take()
            assertEquals(left, tally.lives)
        }
        assertEquals(0, tally.spoils)
    }

    @Test
    fun theFirstPictureIsForTryingThingsOut() {
        val tally = Tally()
        assertFalse(tally.take(0).perfect)
        assertEquals(LIVES, tally.lives)
    }

    @Test
    fun aFriendInAPictureThatWasRightTakesStarsAndNoHeart() {
        val tally = Tally()
        assertFalse(tally.take { right(); if (sure) bomb() }.perfect)
        assertTrue(tally.sabotaged)
        assertEquals(SPOILS, tally.prize)
        assertEquals(LIVES, tally.lives)
        // The prize is only for the last picture.
        assertTrue(tally.take { right() }.perfect)
        assertEquals(0, tally.prize)
        assertEquals(SPOILS, tally.spoils)
        assertEquals(1, tally.ruined)
    }

    @Test
    fun aFriendWhoWasSentAwayButCostTooMuchTimeGetsLess() {
        val tally = Tally()
        assertFalse(tally.take { if (left < 20) bomb(); if (bomb > SIGHT) touch(Bomber) }.shot.bombed)
        assertEquals(TEASE, tally.prize)
        assertEquals(1, tally.teased)
        assertEquals(LIVES - 1, tally.lives)
    }

    @Test
    fun facesThatAreWrongCostAHeartWhoeverIsInFrontOfThem() {
        val tally = Tally()
        assertTrue(tally.take { if (left < 20) bomb() }.shot.bombed)
        assertEquals(SPOILS, tally.spoils)
        assertEquals(LIVES - 1, tally.lives)
    }

    @Test
    fun aStrangerIsNobodysFriend() {
        val tally = Tally()
        val scene = Scene(group)
        // Nobody has pressed a key, so whoever is in this picture came by themselves.
        val shot = Shot(200, group.guests.map { 100 }, bomb = 40)
        assertTrue(shot.bombed)
        tally.count(Print(4, group, shot), scene)
        assertFalse(tally.sabotaged)
        assertEquals(LIVES - 1, tally.lives)
        assertEquals(0, tally.spoils)
    }
}
