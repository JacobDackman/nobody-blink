package blink.web

import blink.*
import kotlinx.browser.document
import kotlinx.browser.window
import org.w3c.dom.HTMLCanvasElement
import org.w3c.dom.HTMLElement
import kotlin.math.abs
import kotlin.math.max
import kotlin.math.min

/** The last page of a round, and the page that a phone finds behind its code. */
class Album(private val game: Game, private val sound: Sound, private val book: Book, private val say: (String, String) -> Unit) {
    private var time = 0.0

    /** The end: the best pictures, the worst face, and somebody new for the next round. */
    fun open() {
        sound.tune()
        val box = find("prints")
        box.innerHTML = ""
        val wide = window.innerWidth > window.innerHeight
        for ((n, print) in game.round.others.withIndex()) {
            val small = if (wide) Photo(print, 440.0, 400.0) else Photo(print, 400.0, 360.0)
            val figure = document.createElement("figure") as HTMLElement
            figure.style.animationDelay = "${n * 0.12}s"
            figure.appendChild(small.image)
            for (g in print.flaws.indices) small.mark(small.image.pen(), g, 1.0)
            val note = document.createElement("figcaption")
            note.textContent = "★ ${print.stars}"
            figure.appendChild(note)
            figure.addEventListener("click", { if (game.since > Game.READY) enlarge(print) })
            box.appendChild(figure)
        }
        val score = game.round.score
        val rival = game.rival
        val rank = book.best().indexOfLast { it.me == game.round.me && it.score == score } + 1
        val stars = if (score == 1) "1 star" else "$score stars"
        val far = if (game.prints.size == FILM) "The whole film!" else "Picture ${game.prints.size} of $FILM"
        // Two friends have both had the camera now, and all they want to know is who has won.
        say("score", if (rival == null) stars else if (game.mine > game.theirs) "You win!" else if (game.mine == game.theirs) "A draw!" else "Your friend wins!")
        val end = if (far.endsWith("!")) " " else ". "
        say("rank", if (rival != null) "${game.mine} to ${game.theirs}" else far + if (book.today.size < 2) "" else end + if (rank == 1) "Best today!" else "Best today: ${book.best().first().score}")
        say("bombs", if (rival != null) "With photobombs: $score + ${game.lead} to ${rival.score} + ${game.theirs - rival.score}" else if (game.ruined > 0) "Your friend starts with ★ ${game.ruined * Game.SPOILS}" else "")
        say("again", if (swaps) "Swap places!" else if (rival != null) "Rematch!" else if (book.home) "Again!" else "Next, please!")
        // The large one gets the room that the others leave, so the page has to be there to measure it.
        document.body!!.setAttribute("data-phase", "album")
        val dense = min(window.devicePixelRatio, 2.0)
        val top = find("hero")
        top.innerHTML = ""
        val space = top.getBoundingClientRect()
        val picture = hero(game.round, space.width * dense, space.height * dense)
        picture.addEventListener("click", { if (game.since > Game.READY) game.round.cover?.let(::enlarge) })
        top.appendChild(picture)
        val note = document.createElement("figcaption")
        note.textContent = game.round.cover?.stars?.takeIf { it > 0 }?.let { "★ $it" }.orEmpty()
        top.appendChild(note)
        become()
    }

    /** A friend was there who hasn't had the camera yet. */
    val swaps get() = game.friend && game.rival == null

    /** A tap on a picture brings it closer, another one puts it back. */
    private fun enlarge(print: Print) {
        val dense = min(window.devicePixelRatio, 2.0)
        // In the shape of the screen, and everybody stands where they stood for the camera.
        val large = Photo(print, window.innerWidth * 0.9 * dense, window.innerHeight * 0.9 * dense, framed = true)
        for (g in print.flaws.indices) large.mark(large.image.pen(), g, 1.0)
        val box = find("large")
        box.innerHTML = ""
        box.appendChild(large.image)
        document.body!!.setAttribute("data-page", "large")
        sound.slide()
    }

    /** Shows who the player is now. */
    fun become() {
        val round = game.round
        say("name", name(round.me))
        sound.hello(look(round.me))
        met = time
        val code = QrCode.of(HOME + "#" + round.encode())!!
        val box = find("code") as HTMLCanvasElement
        val dot = 4
        box.width = (code.size + 8) * dot
        box.height = box.width
        val p = box.pen()
        p.fill("#ffffff") { rect(0.0, 0.0, box.width.toDouble(), box.height.toDouble()) }
        p.fill(INK) { for (y in 0 until code.size) for (x in 0 until code.size) if (code[x, y]) rect((x + 4.0) * dot, (y + 4.0) * dot, dot.toDouble(), dot.toDouble()) }
    }

    private var met = 0.0

    /** Whoever the player is now moves. */
    fun show(now: Double) {
        time = now
        document.body!!.classList.toggle("ready", game.since > Game.READY)
        val c = find("me") as HTMLCanvasElement
        val p = c.pen()
        p.clearRect(0.0, 0.0, c.width.toDouble(), c.height.toDouble())
        val look = look(game.round.me).copy(number = number(game.round.me))
        val t = time - met
        val who = Manner(null, 0.0, 0.2, 2.2, Rng(game.round.me).unit())
        // Smiles, gets tired of it, and starts again.
        val face = act(who, 3 + t, (t - 0.6).takeIf { it >= 0 }?.mod(4.0))
        val drop = 1 - ease(t, 0.0, 0.25)
        face[Dial.HOP] = drop
        face[Dial.STRETCH] += -0.25 * max(0.0, 1 - abs(t - 0.32) * 7)
        p.at(c.width / 2.0, c.height - 14.0, min(300 / (look.height + 60), 300 / (look.base * 2.7))) { figure(look, face, null, 330.0) }
    }

    /** The page behind the code: somebody's pictures, on their own phone. */
    fun theirs(round: Round) {
        document.body!!.setAttribute("data-page", "theirs")
        say("theirs-name", "You're ${name(round.me)}!")
        // Letters in a picture need their font first.
        val fonts = document.asDynamic().fonts
        js("Promise").all(arrayOf(fonts.load("40px 'Lilita One'"), fonts.load("700 30px Figtree"))).then({ _: dynamic -> page(round) }, { _: dynamic -> page(round) }).catch { e: dynamic ->
            // Whatever is wrong with the link, there is a game behind it.
            console.error(e)
            document.body!!.removeAttribute("data-page")
        }
    }

    private fun page(round: Round) {
        val picture = poster(round)
        find("poster").appendChild(picture)
        find("keep").addEventListener("click", { keep(picture, "nobody-blink-${name(round.me).lowercase().replace(' ', '-')}.png", "I had one job: nobody blinks. $HOME") })
        find("try").addEventListener("click", {
            window.history.replaceState(null, "", window.location.pathname + window.location.search)
            document.body!!.removeAttribute("data-page")
        })
    }

    fun mine() = poster(game.round)
}

/** Shares a picture where the device can, and saves it where it can't. */
fun keep(picture: HTMLCanvasElement, name: String, text: String) = picture.asDynamic().toBlob({ blob: dynamic ->
    val save = {
        val a = document.createElement("a").asDynamic()
        a.href = js("URL").createObjectURL(blob)
        a.download = name
        a.click()
        window.setTimeout({ js("URL").revokeObjectURL(a.href) }, 10_000)
    }
    val file = js("(function (b, n) { try { return new File([b], n, { type: 'image/png' }) } catch (e) { return null } })")(blob, name)
    val navigator = window.navigator.asDynamic()
    val touch = window.matchMedia("(pointer: coarse)").matches
    if (touch && file != null && navigator.canShare && navigator.canShare(js("({})").unsafeCast<Any>().also { it.asDynamic().files = arrayOf(file) }) == true) {
        val what = js("({})")
        what.files = arrayOf(file)
        what.text = text
        // Not shared because the visitor changed their mind: nothing to do.
        navigator.share(what).catch { e: dynamic -> if (e.name != "AbortError") save() }
    } else save()
}, "image/png")
