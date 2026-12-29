package blink.web

import blink.Shirt
import kotlinx.browser.document
import kotlinx.browser.window
import org.w3c.dom.HTMLButtonElement
import org.w3c.dom.HTMLCanvasElement
import org.w3c.dom.HTMLElement
import org.w3c.dom.HTMLInputElement
import org.w3c.dom.events.KeyboardEvent
import org.w3c.dom.events.MouseEvent

/** So long the small sun has to be held, in milliseconds. A visitor who only pokes it gets a hint and nothing else. */
private const val HOLD = 1000
private const val HINT = 1600

/** The panel behind the small sun on the title, and the picture of everybody who came today. */
fun staff(game: Game, book: Book, screen: Screen) {
    val body = document.body!!
    val event = find("staff-event") as HTMLInputElement
    val lock = find("staff-lock") as HTMLInputElement
    fun click(id: String, then: () -> Unit) = find(id).addEventListener("click", { then() })
    fun open(page: String?) = if (page == null) body.removeAttribute("data-page") else body.setAttribute("data-page", page)
    fun shirts() = (0 until find("staff-shirts").children.length).forEach { i -> find("staff-shirts").children.asDynamic()[i].classList.toggle("on", find("staff-shirts").children.asDynamic()[i].getAttribute("data-shirt") == book.team?.name.orEmpty()) }
    fun count() {
        screen.say("staff-count", "Today: ${book.today.size}. In all: ${book.size}. The rounds stay in this browser.")
        (find("staff-crowd") as HTMLButtonElement).disabled = book.today.isEmpty()
    }

    fun panel() {
        event.value = book.event
        lock.value = book.lock
        count()
        shirts()
        open("staff")
    }
    val key = find("ask-key") as HTMLInputElement
    fun knock() {
        key.value = ""
        if (book.lock.isEmpty()) panel() else open("ask")
    }
    var hold = 0
    find("gear").addEventListener("pointerdown", { hold = window.setTimeout(::knock, HOLD) })
    for (end in listOf("pointerup", "pointerleave", "pointercancel")) find("gear").addEventListener(end, { window.clearTimeout(hold) })
    find("gear").addEventListener("click", {
        // A keyboard can't hold it.
        if ((it as MouseEvent).detail == 0) knock()
        else if (!body.hasAttribute("data-page")) {
            find("hint").classList.add("on")
            window.setTimeout({ find("hint").classList.remove("on") }, HINT)
        }
    })
    find("ask-form").addEventListener("submit", {
        it.preventDefault()
        if (key.value.trim() == book.lock) panel() else key.value = ""
    })
    click("ask-back") { open(null) }
    event.addEventListener("input", { book.event = event.value })
    // A code has room for so much, and here it can be seen.
    event.addEventListener("change", { event.value = book.event })
    lock.addEventListener("input", { book.lock = lock.value })
    for (shirt in listOf<Shirt?>(null) + Shirt.entries) {
        val b = document.createElement("button") as HTMLElement
        b.setAttribute("aria-label", shirt?.name?.lowercase() ?: "any color")
        b.setAttribute("data-shirt", shirt?.name.orEmpty())
        if (shirt == null) b.textContent = "Any" else b.style.background = shirt.color
        b.addEventListener("click", { book.team = shirt; shirts() })
        find("staff-shirts").appendChild(b)
    }
    fun close() {
        open(null)
        game.home()
    }
    click("staff-close", ::close)
    click("staff-full", ::full)
    window.addEventListener("keydown", {
        if ((it as KeyboardEvent).code == "Escape") when (body.getAttribute("data-page")) {
            "ask" -> open(null)
            "staff", "crowd" -> close()
        }
    })
    click("staff-table") { save("nobody-blink-${Book.today()}.csv", book.table()) }
    click("staff-clear") {
        if (window.confirm("Delete all ${book.size} rounds on this machine?")) {
            book.clear()
            count()
        }
    }
    fun picture() = crowd(book.crowd(), book.event, 1920.0, 1080.0)
    click("staff-crowd") {
        val c = find("crowd-view") as HTMLCanvasElement
        c.width = 1920
        c.height = 1080
        c.pen().drawImage(picture(), 0.0, 0.0)
        open("crowd")
    }
    click("crowd-save") { keep(picture(), "everybody-${Book.today()}.png", "") }
    // To the title and not to the panel: it may have a password, and the staff may have left.
    click("crowd-close", ::close)
}

private fun save(name: String, text: String) {
    val a = document.createElement("a").asDynamic()
    a.href = "data:text/csv;charset=utf-8," + js("encodeURIComponent")(text)
    a.download = name
    a.click()
}
