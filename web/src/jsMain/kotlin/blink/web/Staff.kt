package blink.web

import blink.Shirt
import kotlinx.browser.document
import kotlinx.browser.window
import org.w3c.dom.HTMLCanvasElement
import org.w3c.dom.HTMLElement
import org.w3c.dom.HTMLInputElement

/** The panel behind the small sun on the title, and the picture of everybody who came today. */
fun staff(game: Game, book: Book, screen: Screen) {
    val body = document.body!!
    val event = find("staff-event") as HTMLInputElement
    val lock = find("staff-lock") as HTMLInputElement
    fun click(id: String, then: () -> Unit) = find(id).addEventListener("click", { then() })
    fun open(page: String?) = if (page == null) body.removeAttribute("data-page") else body.setAttribute("data-page", page)
    fun shirts() = (0 until find("staff-shirts").children.length).forEach { i -> find("staff-shirts").children.asDynamic()[i].classList.toggle("on", find("staff-shirts").children.asDynamic()[i].getAttribute("data-shirt") == book.team?.name.orEmpty()) }
    fun count() = screen.say("staff-count", "Today: ${book.today.size}. In all: ${book.size}. The rounds stay in this browser.")

    fun panel() {
        event.value = book.event
        lock.value = book.lock
        count()
        shirts()
        open("staff")
    }
    val key = find("ask-key") as HTMLInputElement
    click("gear") {
        key.value = ""
        if (book.lock.isEmpty()) panel() else open("ask")
    }
    click("ask-open") { if (key.value == book.lock) panel() else open(null) }
    event.addEventListener("input", { book.event = event.value })
    lock.addEventListener("input", { book.lock = lock.value })
    for (shirt in listOf<Shirt?>(null) + Shirt.entries) {
        val b = document.createElement("button") as HTMLElement
        b.setAttribute("aria-label", shirt?.name?.lowercase() ?: "any color")
        b.setAttribute("data-shirt", shirt?.name.orEmpty())
        if (shirt == null) b.textContent = "Any" else b.style.background = shirt.color
        b.addEventListener("click", { book.team = shirt; shirts() })
        find("staff-shirts").appendChild(b)
    }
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
