package blink.web

import blink.SECOND
import kotlinx.browser.document
import kotlinx.browser.window
import org.w3c.dom.HTMLElement
import org.w3c.dom.events.KeyboardEvent
import org.w3c.dom.pointerevents.PointerEvent
import kotlin.random.Random

fun main() {
    val game = Game()
    val screen = Screen(game)
    sheets()
    window.asDynamic().game = game
    game.on = { what -> if (what == "album") screen.album() }
    fun start() = game.start(Random.nextInt(1, 1 shl 20))
    fun down() = if (game.phase == Phase.TITLE || game.phase == Phase.ALBUM && game.since > 60) start() else game.press()
    window.addEventListener("keydown", {
        it as KeyboardEvent
        if (it.code in setOf("Space", "Enter") && !it.repeat) down()
        if (it.code in setOf("Space", "Enter")) it.preventDefault()
    })
    window.addEventListener("keyup", { if ((it as KeyboardEvent).code in setOf("Space", "Enter")) game.release() })
    window.addEventListener("pointerdown", { it.preventDefault(); down() })
    window.addEventListener("pointerup", { game.release() })
    window.addEventListener("pointercancel", { game.drop() })
    window.addEventListener("blur", { game.drop() })
    window.addEventListener("contextmenu", { it.preventDefault() })
    var last = window.performance.now()
    var owed = 0.0
    fun loop(now: Double) {
        window.requestAnimationFrame(::loop)
        owed = minOf(owed + (now - last) * SECOND / 1000, 5.0)
        last = now
        while (owed >= 1) {
            owed--
            game.tick()
        }
        screen.show(now / 1000)
    }
    window.requestAnimationFrame(::loop)
}
