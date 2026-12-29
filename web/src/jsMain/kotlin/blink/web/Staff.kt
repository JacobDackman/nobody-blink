package blink.web

import kotlinx.browser.document
import kotlinx.browser.window
import org.w3c.dom.HTMLCanvasElement
import org.w3c.dom.HTMLInputElement

/** The panel behind the small sun on the title, and the picture of everybody who came today. */
fun staff(game: Game, book: Book, screen: Screen) {
    val body = document.body!!
    val event = find("staff-event") as HTMLInputElement
    val lock = find("staff-lock") as HTMLInputElement
    fun click(id: String, then: () -> Unit) = find(id).addEventListener("click", { then() })
    fun open(page: String?) = if (page == null) body.removeAttribute("data-page") else body.setAttribute("data-page", page)
    fun count() = screen.say("staff-count", "Today: ${book.today.size}. In all: ${book.size}. The rounds stay in this browser.")

    click("gear") {
        val key = book.lock
        if (key.isEmpty() || window.prompt("Password") == key) {
            event.value = book.event
            lock.value = key
            count()
            open("staff")
        }
    }
    event.addEventListener("input", { book.event = event.value })
    lock.addEventListener("input", { book.lock = lock.value })
    click("staff-close") {
        open(null)
        game.home()
    }
    click("staff-table") { save("nobody-blink-${Book.today()}.csv", book.table()) }
    click("staff-clear") {
        if (window.confirm("Delete all ${book.size} rounds on this machine?")) {
            book.clear()
            count()
        }
    }
    fun picture() = crowd(book.crowd().ifEmpty { book.visitors() }, book.event, 1920.0, 1080.0)
    click("staff-crowd") {
        val c = find("crowd-view") as HTMLCanvasElement
        c.width = 1920
        c.height = 1080
        c.pen().drawImage(picture(), 0.0, 0.0)
        open("crowd")
    }
    click("crowd-save") { keep(picture(), "everybody-${Book.today()}.png", "") }
    click("crowd-close") { open("staff") }
}

private fun save(name: String, text: String) {
    val a = document.createElement("a").asDynamic()
    a.href = "data:text/csv;charset=utf-8," + js("encodeURIComponent")(text)
    a.download = name
    a.click()
}
