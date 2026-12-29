package blink.web

import blink.*
import org.w3c.dom.*
import kotlin.math.*

const val RED = "#ff3b4e"
const val GOLD = "#ffd23f"

/** Where the camera looks: at all of it, or part of the way to one face. */
class Aim(val guest: Int, val part: Double, val size: Double = 0.3, val least: Double = 1.4)

/** A photograph of any size: as [seen] through the camera, or closer, to hang on a wall. If it is [framed], everybody stands where they stood for the camera. */
class Photo(val print: Print, val width: Double, val height: Double, private val seen: Boolean = false, framed: Boolean = false) {
    private val places = arrange(print.group, width, height, print.takeIf { !seen && !framed }).at(print.group, print.shot, width)
    private val faces = print.group.guests.indices.map(print::face)
    val image: HTMLCanvasElement = canvas(width.toInt(), height.toInt()).also {
        val pen = it.pen()
        if (seen) pen.studio(print.number, width, height, print.group.hall) else pen.room(print.number, width, height, hall = print.group.hall)
        if (print.group.call == Call.LIFT) pen.trophy(print.group, places, faces, print.shot.at / SECOND.toDouble())
        if (print.haunted && !seen) pen.ghost(print.group, places, faces, 1.0)
        pen.group(print.group, places, faces, still = true)
        for (g in print.shot.birds) if (print.group.messy) spot(g).let { (x, y, r) -> pen.pie(x, y, r, 1.0, g) } else pen.pigeon(Wings(g, 1.0, -1), print.group, 0, places, faces)
        pen.bomber(print.group, print.shot, width, height, places)
    }

    /** The same picture, with somebody in it whom nobody has seen. */
    fun haunt(pen: Pen, part: Double) {
        pen.studio(print.number, width, height)
        pen.ghost(print.group, places, faces, part)
        pen.group(print.group, places, faces)
    }

    fun spot(guest: Int) = spot(print.group, places.firstOrNull { it.guest == guest } ?: bombPlace(print.group, print.shot, width, height, places), print.face(guest))

    /** What can be seen of the picture from top to bottom. */
    private var high = 0.0
    private var low = height

    /** And from one side to the other. */
    private var left = 0.0
    private var right = width

    /** Only one face can be seen, so nothing else needs room. */
    private var close = false

    /** Moves the pen so that [aim] fills the picture. */
    fun aim(pen: Pen, aim: Aim, w: Double = width, h: Double = height) {
        val (x, y, r) = spot(aim.guest)
        val k = aim.part
        val big = 1 + k * (min(w, h) * aim.size / r - 1).coerceAtLeast(aim.least - 1)
        pen.translate(w / 2, h * 0.46)
        pen.scale(big, big)
        // Never beyond the rim, where there is nothing to see.
        val ax = within(x * k + width / 2 * (1 - k), w / 2 / big, width - w / 2 / big)
        val ay = within(y * k + height * 0.46 * (1 - k), h * 0.46 / big, height - h * 0.54 / big)
        pen.translate(-ax, -ay)
        high = ay - h * 0.46 / big
        low = ay + h * 0.54 / big
        left = ax - w / 2 / big
        right = ax + w / 2 / big
        close = k > 0.5
    }

    /** A picture of people with nobody in it. */
    val empty = print.flaws.all { it == Flaw.LATE }

    /** Red ink around a face, done up to [part]. */
    fun mark(pen: Pen, guest: Int, part: Double) {
        val flaw = print.flaws[guest] ?: return
        if (part <= 0) return
        if (empty) {
            val size = min(width, height) * 0.2
            if (guest > 0) return
            pen.ring(width / 2, height * 0.45, size, part, 0.0, RED)
            return if (part > 0.7) pen.words("nobody!", width / 2, height * 0.45 + size * 0.2, size * 0.5, RED, "#ffffff", -0.08) else Unit
        }
        val (at, y, r) = spot(guest)
        // Whoever never came in stands half outside.
        val x = if (flaw == Flaw.LATE) within(at, r * 0.55, width - r * 0.55) else at
        pen.ring(x, y, r, part, guest * 1.7, RED)
        if (part > 0.7) words(if (close) listOf(guest) else print.flaws.indices.toList())[guest]?.let { pen.words(flaw.word, it.x, it.y, it.size, RED, "#ffffff", -0.08) }
    }

    private class Word(val x: Double, val y: Double, val half: Double, val size: Double) {
        fun meets(o: Word) = abs(x - o.x) < half + o.half && abs(y - o.y) < (size + o.size) * 0.48
    }

    /** Where the words for these [guests] go. The funniest has the first choice, and the others keep out of the way. */
    private fun words(guests: List<Int>): Map<Int, Word> {
        val all = mutableMapOf<Int, Word>()
        // The first one always has room.
        for (g in guests.filter { print.flaws[it] != null }.sortedBy { print.flaws[it]!!.ordinal }) {
            val flaw = print.flaws[g]!!
            val (x, y, r) = spot(g)
            // One word is enough for all who stand there together.
            if (flaw == Flaw.LATE && all.keys.any { print.flaws[it] == flaw && abs(spot(it).first - x) < r * 2.5 }) continue
            val size = min(r * minOf(0.62, 4.6 / flaw.word.length), (right - left) * 0.9 / (flaw.word.length * 0.56))
            val half = flaw.word.length * size * 0.28
            // Through the camera there are words above and below.
            val top = high + (low - high) * if (seen) 0.27 else 0.2
            val bottom = low - max(size * 0.4, if (seen) (low - high) * 0.23 else 0.0)
            // Above whoever stands behind somebody, whose own word goes below. Under the photobomber there is no room.
            val behind = flaw == Flaw.BOMB || print.group.guests.getOrNull(g)?.behind != null
            val line = if (behind) max(y - r * 1.12, top) else min(y + r * 1.5, bottom)
            val words = listOf(0.0, 1.0, -1.0, 2.0, -2.0).map { Word(within(x, left + half, right - half), line + it * size, half, size) }
            // The photobomber makes a face that nothing may cover.
            val star = print.faces.takeIf { it != g && print.shot.bombed }?.let { b -> spot(b).let { (bx, by, br) -> Word(bx, by + br * 0.35, br * 0.8, br * 1.5) } }
            words.firstOrNull { w -> w.y in top..bottom + size * 0.1 && all.values.none(w::meets) && star?.let(w::meets) != true }?.let { all[g] = it }
        }
        return all
    }
}

val Print.wall get() = wall(number, group.hall)

/** Between [from] and [to]. Rounding may put them the wrong way round when nothing is left between them. */
private fun within(x: Double, from: Double, to: Double) = max(from, min(to, x))

/** Fat letters with a rim. */
fun Pen.words(text: String, x: Double, y: Double, size: Double, color: String, rim: String, turn: Double = 0.0, align: CanvasTextAlign = CanvasTextAlign.CENTER) {
    save()
    translate(x, y)
    rotate(turn)
    font = "${size}px 'Lilita One'"
    textAlign = align
    lineJoin = CanvasLineJoin.ROUND
    lineWidth = size * 0.28
    strokeStyle = rim
    strokeText(text, 0.0, 0.0)
    fillStyle = color
    fillText(text, 0.0, 0.0)
    restore()
}

fun Pen.star(x: Double, y: Double, r: Double, turn: Double = 0.0) = at(x, y) {
    rotate(turn)
    beginPath()
    for (i in 0 until 10) {
        val q = if (i % 2 == 0) r else r * 0.48
        val a = -PI / 2 + i * PI / 5
        if (i == 0) moveTo(cos(a) * q, sin(a) * q) else lineTo(cos(a) * q, sin(a) * q)
    }
    closePath()
    fillStyle = GOLD
    fill()
    strokeStyle = INK
    lineWidth = max(2.0, r * 0.13)
    stroke()
}

/** A print with a white rim, lying a little askew. */
private fun Pen.card(photo: Photo, x: Double, y: Double, turn: Double, aim: Aim? = null) = at(x, y) {
    rotate(turn)
    val rim = photo.width * 0.03
    fill("rgba(33,26,56,.22)") { rect(-photo.width / 2 - rim + 5, -photo.height / 2 - rim + 9, photo.width + rim * 2, photo.height + rim * 2) }
    fill("#ffffff") { rect(-photo.width / 2 - rim, -photo.height / 2 - rim, photo.width + rim * 2, photo.height + rim * 2) }
    translate(-photo.width / 2, -photo.height / 2)
    beginPath()
    rect(0.0, 0.0, photo.width, photo.height)
    clip()
    aim?.let {
        fill(photo.print.wall) { rect(0.0, 0.0, photo.width, photo.height) }
        photo.aim(this, it)
    }
    drawImage(photo.image, 0.0, 0.0)
    if (aim != null) photo.mark(this, aim.guest, 1.0)
}

/** The picture of the round: the worst face of all, close enough to count the teeth. Everybody, if every picture was perfect. */
fun hero(round: Round, width: Double, height: Double): HTMLCanvasElement {
    val c = canvas(width.toInt(), height.toInt())
    val pen = c.pen()
    val print = round.worst ?: round.prints.lastOrNull() ?: return c
    val worst = print.worst.takeIf { round.worst != null }
    // Whoever isn't there yet is no sight from close up.
    val near = worst != null && print.flaws[worst] != Flaw.LATE
    // A part of what the camera saw, in the shape of the screen.
    val shape = kotlinx.browser.window.let { it.innerWidth.toDouble() / it.innerHeight }
    val photo = if (near) Photo(print, max(width, height * shape), max(height, width / shape), framed = true) else Photo(print, width, height)
    pen.fill(print.wall) { rect(0.0, 0.0, width, height) }
    if (near) photo.aim(pen, Aim(worst, 1.0, 0.25, 1.0), width, height)
    pen.drawImage(photo.image, 0.0, 0.0)
    if (worst != null) photo.mark(pen, worst, 1.0)
    return c
}

/** What a player takes home: the worst face of all, large, the six best pictures, and themselves. */
fun poster(round: Round): HTMLCanvasElement {
    val w = 1080.0
    val h = 1350.0
    val c = canvas(w.toInt(), h.toInt())
    val pen = c.pen()
    pen.fill("#ffe9c9") { rect(0.0, 0.0, w, h) }
    val worst = round.worst
    // Drawn larger than shown, so that it stays sharp up close.
    val main = worst ?: round.prints.lastOrNull()
    if (main != null) pen.at(w / 2, 492.0) {
        val photo = Photo(main, 940.0, 640.0)
        card(photo, 0.0, 0.0, -0.02, main.worst?.takeIf { worst != null }?.let { Aim(it, 1.0, 0.27) })
    }
    pen.words("Nobody Blink!", w / 2, 122.0, 104.0, "#ffffff", INK, -0.025)
    for ((n, print) in round.prints.withIndex()) {
        val x = w / 2 + (n % 3 - 1) * 326.0
        val y = 958.0 + n / 3 * 196
        pen.card(Photo(print, 296.0, 166.0), x, y, if (n % 2 == 0) -0.02 else 0.022)
        pen.star(x + 140, y - 76, 24.0, 0.2)
    }
    // Whoever took them stands in the corner, and is the reason to keep the picture.
    val me = look(round.me).copy(number = number(round.me))
    pen.at(138.0, 1336.0, min(236 / (me.height + 40), 200 / (me.base * 2.4))) { figure(me, act(Manner(null, 0.0, 0.1, 9.0, 0.3), 3.0, 1.0), null) }
    pen.words("★ ${round.score}", w - 64, 1262.0, 62.0, GOLD, INK, align = CanvasTextAlign.RIGHT)
    val by = "Taken by ${name(round.me)}" + if (round.event.isEmpty()) "" else ", ${round.event}"
    pen.fillStyle = INK
    pen.font = "700 30px Figtree"
    pen.textAlign = CanvasTextAlign.RIGHT
    pen.fillText(by, w - 70, 1308.0)
    return c
}

/** Everybody who came today, in one picture. */
fun crowd(people: List<Int>, event: String, width: Double, height: Double): HTMLCanvasElement {
    val c = canvas(width.toInt(), height.toInt())
    val pen = c.pen()
    pen.room(5, width, height)
    if (people.isEmpty()) return c
    val title = event.ifEmpty { "Everybody today" }
    val letters = min(height * 0.085, width * 0.88 / (title.length * 0.54))
    fun size(rows: Int) = min(width * 0.94 / (ceil(people.size.toDouble() / rows) * 142 + 70), (height * 0.85 - letters * 1.7) / (rows * 104.0 + 230))
    // As many rows as make everybody as large as possible.
    val rows = (1..people.size).maxBy(::size)
    val scale = size(rows)
    // The tall ones at the back, and the newest in front.
    val lines = List(rows) { r -> people.sortedBy { look(it).height }.let { it.subList(it.size * r / rows, it.size * (r + 1) / rows) } }
    for (r in rows - 1 downTo 0) {
        val line = lines[r]
        for ((i, seed) in line.withIndex()) {
            val face = act(Manner(null, 0.2, 0.3, 1.4, Rng(seed).unit()), 5.0, if (Rng(seed + 5).unit() < 0.16) 2.7 else 1.2)
            val x = width / 2 + (i - (line.size - 1) / 2.0 + if (r % 2 == 1) 0.25 else -0.25) * 142 * scale
            pen.at(x, height * 0.88 - r * 104 * scale, scale) { figure(look(seed), face, null) }
        }
    }
    pen.words(title, width / 2, height * 0.03 + letters, letters, "#ffffff", INK, -0.015)
    return c
}
