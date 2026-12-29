package blink.web

import blink.*
import kotlinx.browser.document
import kotlinx.browser.window
import org.w3c.dom.Element
import org.w3c.dom.HTMLButtonElement
import org.w3c.dom.events.KeyboardEvent
import org.w3c.dom.pointerevents.PointerEvent
import kotlin.random.Random

/** A panel for the staff closes by itself after so many milliseconds. */
private const val MOST_WAIT = 60_000
private val PANELS = setOf("staff", "ask", "crowd")
private val KEYS = setOf("Space", "Enter")
private val ARROWS = mapOf("ArrowLeft" to -1, "ArrowRight" to 1)

/** Where a key is on the keyboard is where the friend comes up in the picture. */
private val PLACE = listOf("1234567890", "QWERTYUIOP", "ASDFGHJKL", "ZXCVBNM")
    .flatMap { row -> row.mapIndexed { i, c -> (if (c.isDigit()) "Digit$c" else "Key$c") to i / 2 } }.toMap() +
    mapOf(
        "ArrowLeft" to 0, "ArrowDown" to 2, "ArrowUp" to 2, "ArrowRight" to 4, "Space" to 2,
        "Comma" to 3, "Period" to 4, "Semicolon" to 4, "Slash" to 4,
    )

/** The other button, for a friend. */
private const val BOMB_KEY = "KeyB"

/** Everything that somebody can do: fingers, a mouse, a keyboard and two gamepads. [next] starts the next game from the last page. */
class Input(private val game: Game, private val screen: Screen, private val next: () -> Unit) {
    /** When somebody last touched anything. */
    private var busy = 0.0
    private val pads = Pads()
    private var pad = false
    private var other = false
    private var lean = 0

    private val page get() = document.body!!.getAttribute("data-page")
    private val open get() = page != null

    /** A page covers everything, and nothing goes on behind it. */
    val paused get() = open && page != "large"

    init {
        // Whatever anybody does, somebody is there.
        for (what in listOf("pointerdown", "keydown")) window.addEventListener(what, { game.stir(); busy = window.performance.now() }, true)
        // Fingers and mice poke directly. Everybody has a key, too, and arrows and gamepads go from one to the next.
        window.addEventListener("keydown", { key(it as KeyboardEvent) })
        window.addEventListener("pointerdown", { down(it as PointerEvent) })
        window.addEventListener("pointermove", { it as PointerEvent; screen.drag(it.pointerId, it.clientX.toDouble(), it.clientY.toDouble()).forEach(game::poke) })
        for (end in listOf("pointerup", "pointercancel")) window.addEventListener(end, { it as PointerEvent; screen.drop(it.pointerId)?.let(game::poke) })
        // Not on the right, because there they would cover the button, and it is needed again.
        find("bomb").addEventListener("pointerdown", { game.bomb(Random.nextInt(PLACES - 2)) })
        // A button that was clicked would swallow the space bar from then on.
        find("bomb").addEventListener("mousedown", { it.preventDefault() })
        window.addEventListener("contextmenu", { it.preventDefault() })
        (document.activeElement as? HTMLButtonElement)?.blur()
    }

    private fun uncover() = document.body!!.removeAttribute("data-page")

    private fun onButton(target: Any?) = (target as? Element)?.closest("button") != null

    private fun key(event: KeyboardEvent) {
        val code = event.code
        if (code == "Escape" && page == "large") uncover()
        if (event.repeat || open) return
        if (code == BOMB_KEY) return game.bomb(if (game.fingers) PLACE.getValue(BOMB_KEY) else Random.nextInt(PLACES))
        // Whoever began with a finger goes on with it, and every key is the friend's.
        if (game.phase == Phase.POSE && !game.demo && game.fingers) return friend(event)
        // Between two pictures, too, the keyboard is the friend's.
        if (game.phase == Phase.REVEAL && !game.demo && game.fingers) return game.bomb()
        if (game.phase == Phase.TITLE || game.demo) game.fingers = false
        val number = event.key.toIntOrNull()
        val arrow = ARROWS[code]
        when {
            number != null -> { screen.keys = true; game.poke(screen.key(number)) }
            arrow != null -> screen.choose(arrow)
            code in KEYS && !onButton(event.target) -> {
                event.preventDefault()
                // Whoever played with a finger will press the button. The friend's keys have done their work.
                if (game.phase != Phase.ALBUM) game.poke(screen.chosen()) else if (!game.fingers && game.since > Game.READY) next()
            }
        }
    }

    private fun friend(event: KeyboardEvent) {
        // Combined with others, keys mean something else.
        if (event.ctrlKey || event.metaKey || event.altKey) return
        val place = PLACE[event.code]
        if (event.key.length != 1 && event.code !in KEYS && place == null) return
        event.preventDefault()
        if (place == null) game.bomb() else game.bomb(place)
    }

    private fun down(event: PointerEvent) {
        if (open || onButton(event.target)) return
        // Whoever has a finger on the screen plays, and the keyboard is the friend's.
        if (game.phase != Phase.ALBUM) { game.fingers = true; screen.keys = false }
        val (x, y) = event.clientX.toDouble() to event.clientY.toDouble()
        val on = screen.hit(x, y)
        if (!screen.grab(event.pointerId, on, x, y)) game.poke(on)
    }

    /** Gamepads don't tell when a button goes down, so they are asked before every frame, at [now] milliseconds. */
    fun ask(now: Double) {
        screen.pads = pads.count
        val down = pads.pressed(0) && !open
        if (down && !pad) {
            if (game.phase == Phase.TITLE || game.demo) game.fingers = false
            if (game.phase != Phase.ALBUM) game.poke(screen.chosen()) else if (game.since > Game.READY) next()
        }
        pad = down
        val way = pads.leaning(0)
        if (way != 0 && way != lean && !open) screen.choose(way)
        lean = way
        // The second gamepad belongs to the friend.
        val bomb = pads.pressed(1)
        if (bomb && !other && !open) pads.leaning(1).let { if (it == 0) game.bomb() else game.bomb(2 + 2 * it) }
        other = bomb
        // The staff has left.
        if (page in PANELS && now - busy > MOST_WAIT) uncover()
    }
}
