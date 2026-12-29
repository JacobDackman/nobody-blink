package blink.web

import kotlinx.browser.window

/** The browser's own storage, or plain memory where a page may not use it. */
object Store {
    private val memory = HashMap<String, String>()

    operator fun get(key: String): String? = memory[key] ?: try {
        window.localStorage.getItem(key)
    } catch (_: Throwable) {
        null
    }

    /** Keeps a value, or forgets it if null. False if it won't outlive the page. */
    operator fun set(key: String, value: String?) {
        put(key, value)
    }

    fun put(key: String, value: String?): Boolean = try {
        memory.remove(key)
        if (value == null) window.localStorage.removeItem(key) else window.localStorage.setItem(key, value)
        true
    } catch (_: Throwable) {
        if (value != null) memory[key] = value
        false
    }
}
