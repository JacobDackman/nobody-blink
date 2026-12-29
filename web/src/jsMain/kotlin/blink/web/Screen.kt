package blink.web

import blink.*
import kotlinx.browser.document
import kotlinx.browser.window
import kotlin.math.PI
import kotlin.math.cos
import kotlin.math.max
import kotlin.math.min
import kotlin.math.sin
import org.w3c.dom.CENTER
import org.w3c.dom.CanvasTextAlign
import org.w3c.dom.HTMLCanvasElement
import org.w3c.dom.HTMLElement

private const val RED = "#ff3b4e"
private const val GREEN = "#19b36b"

private fun find(id: String) = document.getElementById(id) as HTMLElement

class Screen(private val game: Game) {
    private val view = find("view") as HTMLCanvasElement
    private val pen = view.pen()
    private var width = 0.0
    private var height = 0.0
    private var still: HTMLCanvasElement? = null
    private var places = emptyList<Place>()
    private var placed: Any? = null
    private val shown = mutableMapOf<String, String>()

    private fun say(id: String, text: String) {
        if (shown.put(id, text) != text) find(id).textContent = text
    }

    private fun resize() {
        val dense = min(window.devicePixelRatio, 2.0)
        val w = window.innerWidth * dense
        val h = window.innerHeight * dense
        if (view.width == w.toInt() && view.height == h.toInt()) return
        view.width = w.toInt()
        view.height = h.toInt()
        placed = null
    }

    fun show(now: Double) {
        resize()
        width = view.width.toDouble()
        height = view.height.toDouble()
        val key = listOf(game.group, width, height)
        if (placed != key) {
            places = arrange(game.group, width, height)
            placed = key
        }
        document.body!!.setAttribute("data-phase", game.phase.name.lowercase())
        when (game.phase) {
            Phase.TITLE -> live(null)
            Phase.POSE, Phase.HOLD -> live(if (game.phase == Phase.HOLD) game.from else null)
            Phase.REVEAL -> reveal(game.since / SECOND.toDouble())
            Phase.ALBUM -> Unit
        }
        texts()
    }

    private fun live(from: Int?) {
        still = null
        val faces = game.group.guests.map { it.face(game.tick, from) }
        pen.room(game.number, width, height)
        pen.group(game.group, places, faces)
    }

    private fun picture(print: Print): HTMLCanvasElement {
        val c = canvas(view.width, view.height)
        val p = c.pen()
        p.room(print.number, width, height)
        p.group(print.group, places, print.group.guests.map { it.face(print.shot.at, print.shot.from) })
        return c
    }

    private fun faceSpot(print: Print, guest: Int) = spot(print.group, places.first { it.guest == guest }, print.group.guests[guest].face(print.shot.at, print.shot.from))

    private fun reveal(t: Double) {
        val print = game.print
        val shot = still ?: picture(print).also { still = it }
        val m = min(width, height)
        val worst = print.worst
        // First all of it, then the face nobody will ever forget, then the print.
        val zoom = if (worst == null) 0.0 else ease(t, 0.42, 0.62) * (1 - ease(t, 1.75, 2.05))
        val card = if (worst == null) ease(t, 0.9, 1.2) else ease(t, 1.95, 2.3)
        pen.fill(INK) { rect(0.0, 0.0, width, height) }
        if (card > 0) pen.room(print.number, width, height)
        pen.save()
        val cardScale = 1 - 0.3 * card
        pen.translate(width / 2, height * (0.5 - 0.03 * card))
        pen.rotate(-0.035 * card)
        pen.scale(cardScale, cardScale)
        pen.translate(-width / 2, -height / 2)
        if (worst != null && zoom > 0) {
            val (x, y, r) = faceSpot(print, worst)
            val big = 1 + zoom * (m * 0.3 / r - 1).coerceAtLeast(0.4)
            pen.translate(width / 2, height * 0.46)
            pen.scale(big, big)
            pen.translate(-(x * zoom + width / 2 * (1 - zoom)), -(y * zoom + height * 0.46 * (1 - zoom)))
        }
        val rim = m * 0.035 * card
        if (card > 0) {
            pen.fill("rgba(33,26,56,.25)") { rect(-rim + 14, -rim + 18, width + rim * 2, height + rim * 4) }
            pen.fill("#ffffff") { rect(-rim, -rim, width + rim * 2, height + rim * 4) }
        }
        pen.drawImage(shot, 0.0, 0.0)
        for ((n, flaw) in print.flaws.withIndex()) {
            val (x, y, r) = faceSpot(print, n)
            if (flaw == null) {
                val k = ease(t, 0.25 + n * 0.07, 0.4 + n * 0.07) * if (worst == null) 1.0 else ease(t, 2.1, 2.3)
                if (k > 0) pen.star(x + r * 0.75, y - r * 0.85, r * 0.42 * k, now = t)
            } else {
                val at = if (n == worst) 0.62 else 2.05 + n * 0.06
                val part = ease(t, at, at + 0.28)
                if (part > 0) {
                    pen.ring(x, y, r, part, n * 1.7, RED)
                    if (part > 0.7) pen.word(flaw.word, x, y + r * 1.5, r * 0.62)
                }
            }
        }
        pen.restore()
        val flash = 1 - ease(t, 0.03, 0.3)
        if (flash > 0) pen.fill("rgba(255,255,255,$flash)") { rect(0.0, 0.0, width, height) }
    }

    private fun Pen.word(text: String, x: Double, y: Double, size: Double) {
        save()
        translate(x, y)
        rotate(-0.08)
        font = "${size}px 'Lilita One'"
        textAlign = CanvasTextAlign.CENTER
        lineWidth = size * 0.28
        strokeStyle = "#ffffff"
        strokeText(text, 0.0, 0.0)
        fillStyle = RED
        fillText(text, 0.0, 0.0)
        restore()
    }

    private fun Pen.star(x: Double, y: Double, r: Double, now: Double) = at(x, y) {
        rotate(sin(now * 3) * 0.12)
        beginPath()
        for (i in 0 until 10) {
            val q = if (i % 2 == 0) r else r * 0.48
            val a = -PI / 2 + i * PI / 5
            if (i == 0) moveTo(cos(a) * q, sin(a) * q) else lineTo(cos(a) * q, sin(a) * q)
        }
        closePath()
        fillStyle = "#ffd23f"
        fill()
        strokeStyle = INK
        lineWidth = max(3.0, r * 0.13)
        stroke()
    }

    private fun texts() {
        val hold = game.phase == Phase.HOLD
        say("shutter-text", when {
            hold && game.ripe && !game.learned -> "Let go!"
            hold -> ""
            else -> "Hold"
        })
        find("shutter").classList.toggle("down", hold)
        find("shutter").classList.toggle("ripe", hold && game.ripe && !game.learned)
        say("cheese", if (hold) "Ch" + "e".repeat(2 + game.since / 7) else "")
        say("film", "●".repeat((game.group.tries - game.tries).coerceAtLeast(0)))
        say("count", if (game.phase == Phase.ALBUM) "" else "${game.number + 1}/${game.groups.size}")
        val t = game.since / SECOND.toDouble()
        val open = game.phase == Phase.REVEAL && t > if (game.print.perfect) 0.9 else 2.2
        say("verdict", when {
            !open -> ""
            game.print.perfect -> "Perfect!"
            else -> "${game.print.good} of ${game.print.flaws.size}"
        })
    }

    /** The end: every group's best picture, and the face of the day. */
    fun album() {
        val box = find("prints")
        box.innerHTML = ""
        val all = game.album()
        for (print in all) {
            places = arrange(print.group, width, height)
            val shot = picture(print)
            val small = canvas(420, (420 * height / width).toInt().coerceAtMost(420))
            val h = 420 * height / width
            small.pen().drawImage(shot, 0.0, -(h - small.height) * 0.72, 420.0, h)
            val figure = document.createElement("figure")
            figure.appendChild(small)
            val note = document.createElement("figcaption")
            note.textContent = if (print.perfect) "Perfect!" else "${print.good} of ${print.flaws.size}"
            figure.appendChild(note)
            box.appendChild(figure)
        }
        placed = null
        find("score").textContent = "${all.sumOf { it.good }} of ${all.sumOf { it.flaws.size }}"
    }
}
