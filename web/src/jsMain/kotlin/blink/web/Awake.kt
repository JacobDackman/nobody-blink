package blink.web

import kotlinx.browser.document
import kotlinx.browser.window

/** A screen at a booth mustn't go dark between two visitors. Browsers want a touch first, and forget it when the page was away. */
fun awake() {
    var held: dynamic = null
    fun hold() {
        val lock = window.navigator.asDynamic().wakeLock
        if (lock == undefined || document.asDynamic().hidden == true || held != null && held.released == false) return
        lock.request("screen").then({ it: dynamic -> held = it }).catch { _: dynamic -> }
    }
    for (what in listOf("pointerdown", "keydown")) window.addEventListener(what, { hold() })
    document.addEventListener("visibilitychange", { if (held != null) hold() })
}

/** The whole screen for the game, or the way back. */
fun full() {
    val page = document.asDynamic()
    if (page.fullscreenElement != null) page.exitFullscreen()
    else if (page.documentElement.requestFullscreen != undefined) page.documentElement.requestFullscreen().catch { _: dynamic -> }
}
