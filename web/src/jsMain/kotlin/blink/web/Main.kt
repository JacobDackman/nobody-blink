package blink.web

import blink.*
import kotlinx.browser.document
import kotlinx.browser.window
import org.w3c.dom.Element
import org.w3c.dom.HTMLButtonElement
import org.w3c.dom.events.KeyboardEvent
import org.w3c.dom.pointerevents.PointerEvent
import kotlin.random.Random

/** The most ticks to catch up on after the page was away. */
private const val MOST_TICKS = 5.0

/** After so many frames in a row that went wrong, the page goes back to its title. */
private const val MOST_TROUBLE = 30

/** A panel for the staff closes by itself after so many milliseconds. */
private const val MOST_WAIT = 60_000
private val PANELS = setOf("staff", "ask")
private val KEYS = setOf("Space", "Enter")
private val ARROWS = mapOf("ArrowLeft" to -1, "ArrowRight" to 1)

/** Where a key is on the keyboard is where the friend comes up in the picture. */
private val PLACE = listOf("1234567890", "QWERTYUIOP", "ASDFGHJKL", "ZXCVBNM").flatMap { row -> row.mapIndexed { i, c -> (if (c.isDigit()) "Digit$c" else "Key$c") to i / 2 } }.toMap() +
    mapOf("ArrowLeft" to 0, "ArrowDown" to 2, "ArrowUp" to 2, "ArrowRight" to 4, "Space" to 2, "Comma" to 3, "Period" to 4, "Semicolon" to 4, "Slash" to 4)

/** The other button, for a friend. */
private const val BOMB_KEY = "KeyB"

fun main() {
    val pages = window.navigator.asDynamic().serviceWorker
    // A page from a disk or an old browser does without.
    if (pages != undefined) pages.register("worker.js").catch { _: dynamic -> }
    // Letters in a picture need their font before anybody has seen them.
    document.asDynamic().fonts?.load("800 30px Figtree")
    val book = Book()
    val sound = Sound()
    val game = Game(book)
    val screen = Screen(game, book, sound)
    game.on = screen::news
    screen.news(News.HOME)
    if (window.location.search == "?check") window.asDynamic().game = {
        val o = js("({})")
        o.left = game.scene.left
        o.number = game.number
        o.wrong = screen.wrong()
        o.faces = screen.heads()
        o.stars = game.score
        o.bomb = game.scene.bomb
        o.special = game.group.special?.name
        o
    }
    fun click(id: String, then: () -> Unit) = find(id).addEventListener("click", { then() })
    // A finger that is still busy with the last picture means none of these.
    fun next() = if (screen.album.swaps) game.swap() else game.home()
    click("again") { if (game.since > Game.READY) next() }
    click("another") { if (game.since > Game.READY) { game.another(); screen.album.become() } }
    click("large") { document.body!!.removeAttribute("data-page") }
    click("mute") { sound.muted = !sound.muted; document.body!!.classList.toggle("muted", sound.muted) }
    document.body!!.classList.toggle("muted", sound.muted)
    click("save") {
        if (game.since > Game.READY) {
            keep(screen.album.mine(), "nobody-blink.png", "I had one job: nobody blinks. $HOME")
            screen.say("save", "Here you are!")
            window.setTimeout({ screen.say("save", "Save pictures") }, 2500)
        }
    }
    staff(game, book, screen)
    Round.decode(window.location.hash.drop(1))?.let(screen.album::theirs)
    fun page() = document.body!!.getAttribute("data-page")
    fun open() = page() != null

    // Whatever anybody does, somebody is there.
    var busy = 0.0
    for (what in listOf("pointerdown", "keydown")) window.addEventListener(what, { game.stir(); busy = window.performance.now() }, true)

    // Fingers and mice poke directly. Everybody has a key, too, and arrows and gamepads go from one to the next.
    fun onButton(target: Any?) = (target as? Element)?.closest("button") != null
    window.addEventListener("keydown", {
        it as KeyboardEvent
        if (it.code == "Escape" && page() == "large") document.body!!.removeAttribute("data-page")
        if (it.repeat || open()) return@addEventListener
        if (it.code == BOMB_KEY) return@addEventListener game.bomb(if (game.fingers) PLACE.getValue(BOMB_KEY) else Random.nextInt(PLACES))
        // Whoever began with a finger goes on with it, and every key is the friend's. Combined with others, keys mean something else.
        if (game.phase == Phase.POSE && !game.demo && game.fingers) {
            if ((it.key.length == 1 || it.code in KEYS || it.code in PLACE) && !it.ctrlKey && !it.metaKey && !it.altKey) { it.preventDefault(); PLACE[it.code].let { p -> if (p == null) game.bomb() else game.bomb(p) } }
            return@addEventListener
        }
        // Between two pictures, too, the keyboard is the friend's.
        if (game.phase == Phase.REVEAL && !game.demo && game.fingers) return@addEventListener
        if (game.phase == Phase.TITLE || game.demo) game.fingers = false
        val number = it.key.toIntOrNull()
        val arrow = ARROWS[it.code]
        when {
            number != null -> { screen.keys = true; game.poke(screen.key(number)) }
            arrow != null -> screen.choose(arrow)
            it.code in KEYS && !onButton(it.target) -> {
                it.preventDefault()
                // Whoever played with a finger will press the button. The friend's keys have done their work.
                if (game.phase == Phase.ALBUM) { if (!game.fingers && game.since > Game.READY) next() } else game.poke(screen.chosen())
            }
        }
    })
    window.addEventListener("pointerdown", {
        it as PointerEvent
        if (!open() && !onButton(it.target)) {
            // Whoever has a finger on the screen plays, and the keyboard is the friend's.
            if (game.phase != Phase.ALBUM) { game.fingers = true; screen.keys = false }
            val on = screen.hit(it.clientX.toDouble(), it.clientY.toDouble())
            if (!screen.grab(it.pointerId, on, it.clientX.toDouble(), it.clientY.toDouble())) game.poke(on)
        }
    })
    window.addEventListener("pointermove", { it as PointerEvent; screen.drag(it.pointerId, it.clientX.toDouble(), it.clientY.toDouble()).forEach(game::poke) })
    for (end in listOf("pointerup", "pointercancel")) window.addEventListener(end, { it as PointerEvent; screen.drop(it.pointerId)?.let(game::poke) })
    find("bomb").addEventListener("pointerdown", { game.bomb() })
    // A button that was clicked would swallow the space bar from then on.
    find("bomb").addEventListener("mousedown", { it.preventDefault() })
    window.addEventListener("contextmenu", { it.preventDefault() })
    (document.activeElement as? HTMLButtonElement)?.blur()

    var pad = false
    var other = false
    var lean = 0
    var last = window.performance.now()
    var owed = 0.0
    var trouble = 0
    fun loop(now: Double) {
        // First of all, so that nothing that goes wrong below can stop the page for good.
        window.requestAnimationFrame(::loop)
        owed = minOf(owed + (now - last) * SECOND / 1000, MOST_TICKS)
        last = now
        try {
            screen.pads = pads()
            val down = pressed(0) && !open()
            if (down && !pad && (game.phase == Phase.TITLE || game.demo)) game.fingers = false
            if (down && !pad) if (game.phase == Phase.ALBUM) { if (game.since > Game.READY) next() } else game.poke(screen.chosen())
            pad = down
            val way = leaning(0)
            if (way != 0 && way != lean && !open()) screen.choose(way)
            lean = way
            // The second gamepad belongs to the friend.
            val bomb = pressed(1)
            if (bomb && !other && !open()) leaning(1).let { if (it == 0) game.bomb() else game.bomb(2 + 2 * it) }
            other = bomb
            // The staff has left.
            if (page() in PANELS && now - busy > MOST_WAIT) document.body!!.removeAttribute("data-page")
            while (owed >= 1) {
                owed--
                // Behind a page that covers everything, nothing goes on.
                if (open() && page() != "large") continue
                game.tick()
                if (!game.demo && game.phase == Phase.POSE) {
                    val tick = game.scene.tick
                    if (game.group.dark(tick) != game.group.dark(tick - 1)) sound.bulb()
                    val t = tick / SECOND.toDouble()
                    val shot = game.scene.shot
                    // Only those who do as they please are heard.
                    for ((i, g) in game.group.guests.withIndex()) if (game.group.flaw(i, shot) != null) for (n in noises(g.who, t - 1.0 / SECOND, t)) sound.noise(n, g.look, 0.4)
                }
            }
            screen.show(now / 1000)
            trouble = 0
        } catch (e: Throwable) {
            if (trouble == 0) console.error(e)
            if (++trouble % MOST_TROUBLE == 0) game.home()
        }
    }
    window.requestAnimationFrame(::loop)
}

/** So many gamepads are there. */
private fun pads(): Int {
    if (window.navigator.asDynamic().getGamepads == undefined) return 0
    return js("Array.from(navigator.getGamepads()).filter(Boolean).length") as Int
}

/** Whether a face button is down on the [n]th gamepad. */
private fun pressed(n: Int): Boolean {
    val pads = window.navigator.asDynamic().getGamepads
    if (pads == undefined) return false
    return js("(function (n) { var p = Array.from(navigator.getGamepads()).filter(Boolean)[n]; return !!p && p.buttons.slice(0, 4).some(function (b) { return b.pressed }) })")(n) as Boolean
}

/** Where the stick or the cross of the [n]th gamepad points: -1, 0 or 1. */
private fun leaning(n: Int): Int {
    if (window.navigator.asDynamic().getGamepads == undefined) return 0
    return js("(function (n) { var p = Array.from(navigator.getGamepads()).filter(Boolean)[n]; if (!p) return 0; var b = p.buttons, x = p.axes[0] || 0; return x < -.5 || b[14] && b[14].pressed ? -1 : x > .5 || b[15] && b[15].pressed ? 1 : 0 })")(n) as Int
}
