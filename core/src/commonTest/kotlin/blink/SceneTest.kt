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
            assertTrue(shot.at in scene.group.time + ARRIVAL..scene.group.time + ARRIVAL + CHANCE + KIND)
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
        for (late in 15..<TRAP) {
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

    @Test
    fun onceEverybodyLooksGoodNothingButAFriendCanSpoilIt() {
        for (seed in 1..12) for (n in 1..20) {
            val scene = Scene(cast(seed, n))
            var sure = false
            // Slow hands, so that some are about to give up when the last one is ready.
            val shot = scene.play { if (tick % 9 == 0 && !sure) help(); sure = sure || this.sure }
            if (sure) assertTrue(scene.group.fine(shot), "$seed $n ${scene.group.call} ${scene.group.twist}")
        }
    }

    @Test
    fun whoeverComesUpLateLeavesTimeToSendThemAway() {
        for (left in 1..80) {
            val scene = Scene(cast(3, 1), alone = false)
            while (scene.left > left) assertNull(scene.step())
            assertTrue(scene.bomb())
            repeat(CHANCE - 1) { assertNull(scene.step(), "$left") }
        }
    }

    @Test
    fun aFriendWhoComesTooSoonDoesNotMakeAnybodyGiveUp() {
        val scene = Scene(cast(3, 1), alone = false)
        while (!scene.sure) { scene.help(); assertNull(scene.step()) }
        assertTrue(scene.bomb())
        assertTrue(scene.invited)
        repeat(TRAP - 5) { assertNull(scene.step()) }
        assertEquals(Touch.BONK, scene.touch(Bomber))
        assertTrue(scene.group.fine((1..HEED).firstNotNullOf { scene.step() }))
    }

    // The coverage of the IDE had these lines in red.

    @Test
    fun aPigeonThatIsSentAwayHalfwayTurnsAroundWhereItIs() {
        val group = (1..60).flatMap { seed -> (3..12).map { cast(seed, it) } }.first { it.twist == Twist.BIRD && it.landings.isNotEmpty() }
        val landing = group.landings[0]
        for (after in FLIGHT / 2 + 1..FLIGHT + 6) {
            val scene = Scene(group)
            while (scene.tick < landing.at + after) assertNull(scene.step())
            var last = scene.wings.first { it.guest == landing.guest }
            assertEquals(Touch.SHOO, scene.touch(Pigeon(landing.guest)))
            repeat(FLIGHT) {
                val next = scene.wings.firstOrNull { it.guest == landing.guest } ?: return@repeat
                assertTrue(last.near - next.near in -0.001..0.09, "no jump after $after: ${last.near} to ${next.near}")
                if (after < FLIGHT) assertEquals(last.side, next.side, "back to where it came from")
                last = next
                scene.step()
            }
            assertTrue(scene.wings.none { it.guest == landing.guest }, "gone after $after")
        }
    }

    @Test
    fun aPokeForTheOneInFrontHelpsTheOneBehind() {
        val scene = Scene((1..40).flatMap { seed -> (3..9).map { cast(seed, it) } }.first { g -> g.guests.any { it.behind != null && !it.ready } && g.twist == null })
        val back = scene.group.guests.indexOfFirst { it.behind != null }
        val front = scene.group.guests[back].behind!!
        repeat(ARRIVAL) { scene.step() }
        assertEquals(Flaw.HIDDEN, scene.group.flaw(back, scene.shot))
        assertEquals(Touch.POKE, scene.touch(Someone(front)))
        repeat(20) { scene.step() }
        assertNull(scene.group.flaw(back, scene.shot))
        assertNull(scene.group.flaw(front, scene.shot), "one poke for both")
    }

    @Test
    fun whoeverNeedsMorePokesSaysHowMany() {
        val baby = Scene((1..20).flatMap { seed -> (4..12).map { cast(seed, it) } }.first { it.giant })
        repeat(ARRIVAL) { baby.step() }
        for (left in 5 downTo 1) {
            assertEquals(left, baby.lacks(0))
            assertEquals(1 - left / 5.0, baby.part(0), 1e-9)
            assertEquals(if (left > 1) Touch.NUDGE else Touch.POKE, baby.touch(Someone(0)))
        }
        val pies = Scene((4..15).map { cast(3, it) }.first { it.messy })
        repeat(ARRIVAL) { pies.step() }
        for (n in 0 until WIPES) {
            assertEquals(1 - n / WIPES.toDouble(), pies.mess(0), 1e-9)
            pies.touch(Pigeon(0))
        }
        assertEquals(0.0, pies.mess(0))
    }

    @Test
    fun whatTheHandOnTheTitleShowsDoesNotStartTheClock() {
        val scene = Scene(cast(3, 0), patient = true)
        repeat(30) { scene.step() }
        scene.show(0)
        repeat(12) { scene.step() }
        assertNull(scene.group.flaw(0, scene.shot))
        assertEquals(scene.group.time, scene.left)
        repeat(3000) { assertNull(scene.step()) }
    }

    @Test
    fun theCameraWaitsForAFriendFromTheirFirstKeyOn() {
        fun clicks(friend: Boolean): Int {
            val scene = Scene(cast(3, 1), alone = true)
            repeat(ARRIVAL) { scene.step() }
            if (friend) {
                assertTrue(scene.bomb())
                repeat(SIGHT) { scene.step() }
                assertEquals(Touch.BONK, scene.touch(Bomber))
            }
            while (!scene.sure) { scene.help(); assertNull(scene.step()) }
            return (1..HEED).first { scene.step() != null }
        }
        assertTrue(clicks(friend = false) < SURE + 1)
        assertTrue(clicks(friend = true) >= HEED - 1)
    }

    @Test
    fun aFriendCanGoSomewhereElseBeforeAFingerComes() {
        val scene = Scene(cast(3, 1), alone = false)
        repeat(ARRIVAL) { scene.step() }
        assertTrue(scene.bomb(1))
        // Not before anybody could have seen them.
        assertFalse(scene.bomb(3))
        repeat(SIGHT) { scene.step() }
        assertTrue(scene.bomb(3))
        assertEquals(3, scene.shot.place)
        assertEquals(1, scene.bombs)
        repeat(SIGHT) { scene.step() }
        // The same key again is as good as any other, and it's the last time.
        assertTrue(scene.bomb(3))
        assertEquals(1, scene.shot.place)
        repeat(SIGHT) { scene.step() }
        assertFalse(scene.nerve)
        assertFalse(scene.bomb(0))
        // There was no time to hold on to anything.
        assertEquals(Touch.BONK, scene.touch(Bomber))
    }

    @Test
    fun whoeverGoesSomewhereElseInTheLastMomentCanStillBeCaught() {
        for (wait in SIGHT until TRAP - 1) {
            val scene = Scene(cast(3, 1), alone = false)
            while (!scene.sure) { scene.help(); assertNull(scene.step()) }
            assertTrue(scene.bomb(0))
            repeat(wait) { assertNull(scene.step()) }
            assertTrue(scene.bomb(4))
            val shot = scene.play { }
            assertTrue(shot.bombed)
            assertTrue(shot.bomb >= CATCH, "after $wait: ${shot.bomb}")
        }
    }

    @Test
    fun aFriendIsOnlyToBlameForAShortTime() {
        val scene = Scene(cast(3, 1), alone = false)
        repeat(ARRIVAL) { scene.step() }
        assertFalse(scene.teased)
        assertTrue(scene.bomb())
        repeat(SIGHT) { scene.step() }
        assertTrue(scene.teased)
        scene.touch(Bomber)
        val ticks = generateSequence { scene.step() == null && scene.teased }.takeWhile { it }.count()
        assertTrue(ticks in TEASED - 5..TEASED + 20 || scene.left <= 0, "$ticks")
    }

    @Test
    fun aPigeonThatComesLateLeavesTimeForItself() {
        var late = 0
        for (seed in 1..300) for (n in 3 until FILM) {
            val scene = Scene(cast(seed, n), alone = false)
            for (l in scene.group.landings) {
                while (scene.tick < l.at + FLIGHT) if (scene.step() != null) break
                if (scene.tick != l.at + FLIGHT) break
                assertTrue(scene.left >= CHANCE, "$seed, $n: ${scene.left}")
                late++
            }
        }
        assertTrue(late > 1000, "$late")
    }

    @Test
    fun aFriendWhoComesBackHoldsOnTighter() {
        val scene = Scene(cast(3, 4), alone = false)
        repeat(ARRIVAL) { scene.step() }
        for (pokes in listOf(1, GRIP, GRIP)) {
            while (!scene.bomb(2)) assertNull(scene.step())
            repeat(20) { scene.step() }
            for (left in pokes downTo 1) {
                assertEquals(left, scene.grip)
                assertEquals(if (left > 1) Touch.CLING else Touch.BONK, scene.touch(Bomber))
            }
            assertEquals(Touch.NOTHING, scene.touch(Bomber), "on the way down")
            repeat(12) { scene.step() }
            assertEquals(0, scene.bomb)
        }
    }

    @Test
    fun whoeverIsFineAndLeftAloneStaysFine() {
        for (seed in 1..60) for (n in 1 until FILM) {
            val scene = Scene(cast(seed, n), alone = false)
            val fine = scene.group.guests.indices.filter { scene.group.guests[it].ready }
            repeat(ARRIVAL) { scene.step() }
            while (scene.left > 1) {
                if (scene.step() != null) break
                for (g in fine) if (g !in scene.shot.birds) assertNull(scene.group.flaw(g, scene.shot), "$seed, $n, guest $g at ${scene.tick}")
            }
        }
    }

    // Found by a player, and then in the debugger: poked 5 ticks before the end, and the camera clicked with the spy 0.18 of the way out.

    @Test
    fun aSpyWhoIsFoundInTimeCountsAsFound() {
        val group = (1..60).flatMap { seed -> (4..12).map { cast(seed, it) } }.first { it.special == Special.SPY }
        val spy = group.guests.indexOfFirst { it.who.habit == Habit.SPY }
        val scene = Scene(group, alone = false)
        while (scene.left > 5) assertNull(scene.step())
        assertEquals(Touch.POKE, scene.touch(Someone(spy)))
        val shot = generateSequence { scene.step() ?: Unit }.first { it is Shot } as Shot
        assertTrue(group.pretty(shot), "still on the way out: ${group.away(spy, shot)}")
    }
}
