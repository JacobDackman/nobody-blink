package blink.web

import blink.*
import kotlinx.browser.document
import kotlinx.browser.window
import org.w3c.dom.Element
import org.w3c.dom.HTMLButtonElement
import org.w3c.dom.events.KeyboardEvent
import org.w3c.dom.pointerevents.PointerEvent

/** The most ticks to catch up on after the page was away. */
private const val MOST_TICKS = 5.0

/** After so many frames in a row that went wrong, the page goes back to its title. */
private const val MOST_TROUBLE = 30
private val KEYS = setOf("Space", "Enter")

/** The other button, for a friend. */
private const val BOMB_KEY = "KeyB"

fun main() {
    val book = Book()
    val sound = Sound()
    val game = Game(book)
    val screen = Screen(game, book, sound)
    game.on = screen::news
    screen.news(News.HOME)
    sheets()
    // For the browser checks: would it be a perfect picture now?
    window.asDynamic().ripe = { game.ripe }
    fun click(id: String, then: () -> Unit) = find(id).addEventListener("click", { then() })
    click("again") { game.home() }
    click("another") { game.another(); screen.become() }
    click("large") { document.body!!.removeAttribute("data-page") }
    click("mute") { sound.muted = !sound.muted; document.body!!.classList.toggle("muted", sound.muted) }
    document.body!!.classList.toggle("muted", sound.muted)
    click("save") { keep(screen.mine(), "nobody-blink.png", "I had one job: nobody blinks. $HOME") }
    staff(game, book, screen)
    Round.decode(window.location.hash.drop(1))?.let { screen.theirs(it, "") }
    fun open() = document.body!!.hasAttribute("data-page")

    // One button is the whole game: any key, a finger anywhere, or a gamepad.
    fun onButton(target: Any?) = (target as? Element)?.closest("button") != null
    window.addEventListener("keydown", {
        it as KeyboardEvent
        if (it.code == BOMB_KEY && !it.repeat && !open()) game.bomb()
        if (it.code !in KEYS || open() || onButton(it.target)) return@addEventListener
        it.preventDefault()
        if (!it.repeat) if (game.phase == Phase.ALBUM) { if (game.since > Game.SKIP) game.home() } else game.press()
    })
    window.addEventListener("keyup", { if ((it as KeyboardEvent).code in KEYS) game.release() })
    window.addEventListener("pointerdown", { if ((it as PointerEvent).isPrimary && !open() && !onButton(it.target)) game.press() })
    // With another finger, while the first one holds.
    find("bomb").addEventListener("pointerdown", { game.bomb() })
    // A button that was clicked would swallow the space bar from then on.
    find("bomb").addEventListener("mousedown", { it.preventDefault() })
    window.addEventListener("pointerup", { if ((it as PointerEvent).isPrimary) game.release() })
    window.addEventListener("pointercancel", { game.drop() })
    window.addEventListener("blur", { game.drop() })
    window.addEventListener("contextmenu", { it.preventDefault() })
    (document.activeElement as? HTMLButtonElement)?.blur()

    var pad = false
    var other = false
    var last = window.performance.now()
    var owed = 0.0
    var trouble = 0
    fun loop(now: Double) {
        // First of all, so that nothing that goes wrong below can stop the page for good.
        window.requestAnimationFrame(::loop)
        owed = minOf(owed + (now - last) * SECOND / 1000, MOST_TICKS)
        last = now
        try {
            val down = pressed(0) && !open()
            if (down && !pad) if (game.phase == Phase.ALBUM) { if (game.since > Game.SKIP) game.home() } else game.press()
            if (!down && pad) game.release()
            pad = down
            // The second gamepad belongs to the friend.
            val bomb = pressed(1)
            if (bomb && !other && !open()) game.bomb()
            other = bomb
            while (owed >= 1) {
                owed--
                game.tick()
                if (!game.demo && (game.phase == Phase.POSE || game.phase == Phase.HOLD)) {
                    if (game.group.rustles(game.tick)) sound.rustle(game.group.twist!!)
                    val t = game.tick / SECOND.toDouble()
                    for (g in game.group.guests) for (n in noises(g.who, t - 1.0 / SECOND, t, if (game.phase == Phase.HOLD) game.from / SECOND.toDouble() else null))
                        // With "cheese" on their lips only those who can't help it are heard.
                        if (game.phase == Phase.POSE || n != Noise.BABBLE) sound.noise(n, g.look, if (game.phase == Phase.POSE) 0.5 else 0.8)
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

/** Whether a face button is down on the [n]th gamepad. */
private fun pressed(n: Int): Boolean {
    val pads = window.navigator.asDynamic().getGamepads
    if (pads == undefined) return false
    return js("(function (n) { var p = Array.from(navigator.getGamepads()).filter(Boolean)[n]; return !!p && p.buttons.slice(0, 4).some(function (b) { return b.pressed }) })")(n) as Boolean
}
