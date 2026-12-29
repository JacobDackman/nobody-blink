package blink.web

import blink.*
import kotlinx.browser.document
import kotlinx.browser.window

/** The most ticks to catch up on after the page was away. */
private const val MOST_TICKS = 5.0

/** After so many frames in a row that went wrong, the page goes back to its title. */
private const val MOST_TROUBLE = 30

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
    if (window.location.search == "?check") window.asDynamic().game = { insight(game, screen) }
    val next = { if (screen.album.swaps) game.swap() else if (game.rival != null) game.rematch() else if (book.home) game.again() else game.home() }
    buttons(game, screen, sound, next)
    staff(game, book, screen)
    awake()
    Round.decode(window.location.hash.drop(1))?.let(screen.album::theirs)
    run(game, screen, sound, Input(game, screen, next))
}

/** What the checks in a browser may know. */
private fun insight(game: Game, screen: Screen): dynamic {
    val o = js("({})")
    o.left = game.scene.left
    o.number = game.number
    o.wrong = screen.wrong()
    o.faces = screen.heads()
    o.stars = game.score
    o.bomb = game.scene.bomb
    o.special = game.group.special?.name
    return o
}

private fun buttons(game: Game, screen: Screen, sound: Sound, next: () -> Unit) {
    val body = document.body!!
    fun click(id: String, then: () -> Unit) = find(id).addEventListener("click", { then() })
    // A finger that is still busy with the last picture means none of these.
    fun calm(id: String, then: () -> Unit) = click(id) { if (game.since > Game.READY) then() }
    calm("again", next)
    calm("another") { game.another(); screen.album.become() }
    calm("save") {
        keep(screen.album.mine(), "nobody-blink.png", "I had one job: nobody blinks. $HOME")
        screen.say("save", "Here you are!")
        window.setTimeout({ screen.say("save", "Save pictures") }, 2500)
    }
    click("large") { body.removeAttribute("data-page") }
    click("mute") { sound.muted = !sound.muted; body.classList.toggle("muted", sound.muted) }
    body.classList.toggle("muted", sound.muted)
}

/** Frame after frame, whatever happens. */
private fun run(game: Game, screen: Screen, sound: Sound, input: Input) {
    var last = window.performance.now()
    var owed = 0.0
    var trouble = 0
    fun loop(now: Double) {
        // First of all, so that nothing that goes wrong below can stop the page for good.
        window.requestAnimationFrame(::loop)
        owed = minOf(owed + (now - last) * SECOND / 1000, MOST_TICKS)
        last = now
        try {
            input.ask(now)
            while (owed >= 1) {
                owed--
                if (input.paused) continue
                game.tick()
                if (!game.demo && game.phase == Phase.POSE) listen(game, sound)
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

/** What the group can be heard doing in this tick. */
private fun listen(game: Game, sound: Sound) {
    val tick = game.scene.tick
    if (game.group.dark(tick) != game.group.dark(tick - 1)) sound.bulb()
    val t = tick / SECOND.toDouble()
    val shot = game.scene.shot
    // Only those who do as they please are heard.
    for ((i, g) in game.group.guests.withIndex()) if (game.group.flaw(i, shot) != null) {
        for (n in noises(g.who, t - 1.0 / SECOND, t)) sound.noise(n, g.look, 0.4)
    }
}
