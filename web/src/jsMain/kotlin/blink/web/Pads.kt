package blink.web

import kotlinx.browser.window

/** The gamepads that are there right now. An old browser has none. */
class Pads {
    private val all: List<dynamic>
        get() {
            val navigator = window.navigator.asDynamic()
            if (navigator.getGamepads == undefined) return emptyList()
            return (navigator.getGamepads() as Array<dynamic>).filterNotNull()
        }

    val count get() = all.size

    /** Whether a face button is down on the [n]th gamepad. */
    fun pressed(n: Int): Boolean {
        val pad = all.getOrNull(n) ?: return false
        return (0 until 4).any { on(pad, it) }
    }

    /** Where the stick or the cross of the [n]th gamepad points: -1, 0 or 1. */
    fun leaning(n: Int): Int {
        val pad = all.getOrNull(n) ?: return 0
        val stick = pad.axes[0] as? Double ?: 0.0
        return if (stick < -0.5 || on(pad, LEFT)) -1 else if (stick > 0.5 || on(pad, RIGHT)) 1 else 0
    }

    private fun on(pad: dynamic, button: Int): Boolean = pad.buttons[button]?.pressed == true

    private companion object {
        const val LEFT = 14
        const val RIGHT = 15
    }
}
