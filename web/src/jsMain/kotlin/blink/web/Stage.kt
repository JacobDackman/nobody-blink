package blink.web

import blink.*
import kotlin.math.PI
import kotlin.math.max
import kotlin.math.min
import kotlin.math.sin

/** Where somebody stands. [key] counts from the left, for those who play with a keyboard. */
class Place(val guest: Int, val x: Double, val y: Double, val scale: Double, val lift: Double, val key: Int = 0)

/** How high above the head a hat goes, for the tallest hats. */
private const val HAT = 58.0

/** How far apart two rows may stand: any closer and hats hide faces, any wider and it isn't a group. */
private const val CLOSE = 122.0
private const val WIDE = 185.0

/** Where the feet of the front row are, and what stays free above the highest head. */
private class Frame(val floor: Double, val ceiling: Double)

/** With the camera's words above and the button below, or as a print. */
private fun frame(width: Double, height: Double, print: Boolean, title: Boolean = false) = when {
    print -> Frame(0.93, 0.05)
    title && width > height -> Frame(0.83, 0.23)
    title -> Frame(0.82, 0.33)
    width > height -> Frame(0.8, 0.115)
    else -> Frame(0.79, 0.135)
}

/** Puts a group in front of a camera of any shape, as large as it goes, the tall ones at the back. */
fun arrange(group: Group, width: Double, height: Double, print: Print? = null): List<Place> {
    val guests = group.guests
    val byHeight = guests.indices.filter { guests[it].behind == null }.sortedBy { guests[it].look.height }
    val hidden = guests.indices.filter { guests[it].behind != null }.associateBy { guests[it].behind }
    // The first two stand below the name of the game.
    val frame = frame(width, height, print != null, guests.size == 2)
    val room = height * (frame.floor - frame.ceiling)
    fun wide(g: Int) = guests[g].look.base * 2 + 26
    fun lift(g: Int): Double {
        val look = guests[g].look
        val front = guests[g].behind?.let { guests[it].look }
        return when {
            front != null -> (front.height - look.height + look.head * 1.7) * 1.05
            group.call == Call.JUMP -> 105.0
            else -> look.height * 0.42
        }
    }
    fun top(g: Int): Double = maxOf(
        guests[g].look.height * (if (group.call == Call.CHEESE) 1.0 else 1.1) + HAT +
            // A print needs no room for a jump that isn't in it.
            if (print != null) lift(g) * print.face(g)[Dial.HOP] else if (group.call == Call.JUMP || guests[g].behind != null) lift(g) else 0.0,
        hidden[g]?.let(::top) ?: 0.0,
    )

    class Plan(val lines: List<List<Int>>) {
        val span = lines.maxOf { it.sumOf(::wide) } + if (lines.size > 1) 60 else 0
        fun tall(step: Double) = lines.withIndex().maxOf { (r, line) -> r * step + line.maxOf(::top) }
        val scale = minOf(width * 0.95 / span, room / tall(CLOSE), (if (width > height) 1.9 * height / 720 else 1.9 * width / 390) * (if (group.giant) 1.75 else 1.0) * if (print == null) 1.0 else 1.4)
        val step = generateSequence(WIDE) { it - 4 }.first { it <= CLOSE || tall(it) * scale <= room }
    }

    val plan = (1..if (guests.size == 2) 1 else minOf(4, byHeight.size)).map { rows ->
        Plan(List(rows) { r -> byHeight.subList(byHeight.size * r / rows, byHeight.size * (r + 1) / rows) }.map { line ->
            // The tallest in the middle.
            val row = ArrayDeque<Int>()
            for ((k, g) in line.reversed().withIndex()) if (k % 2 == 0) row.addLast(g) else row.addFirst(g)
            row.toList()
        })
    }.maxBy { it.scale }
    val scale = plan.scale
    val places = mutableListOf<Place>()
    for (r in plan.lines.indices.reversed()) {
        val line = plan.lines[r]
        var x = width / 2 - line.sumOf(::wide) * scale / 2 + if (plan.lines.size > 1) (if (r % 2 == 0) -26 else 26) * scale else 0.0
        val y = height * frame.floor - r * plan.step * scale
        for (g in line) {
            val at = x + wide(g) * scale / 2
            hidden[g]?.let { places += Place(it, at + 8 * scale, y - 14 * scale, scale, lift(it)) }
            places += Place(g, at, y, scale, lift(g))
            x += wide(g) * scale
        }
    }
    // Whoever hides counts after the one in front.
    val order = places.sortedBy { it.x }.map { it.guest }
    return places.map { Place(it.guest, it.x, it.y, it.scale, it.lift, order.indexOf(it.guest) + 1) }
}

/** The color of the wall behind the paper. */
fun wall(n: Int) = ROOMS[n % ROOMS.size].second

private val ROOMS = listOf("#ffd9a0" to "#ff9f6b", "#bfe8df" to "#5cc9b2", "#ffe39a" to "#f7bd3a", "#d9d3ff" to "#9d93f5", "#ffd0df" to "#ff8fb5", "#c4e4fb" to "#62b9f5")

/** A paper wall that rolls onto the floor, and lamps. */
fun Pen.room(n: Int, w: Double, h: Double, floor: Double = 0.93) {
    val (light, deep) = ROOMS[n % ROOMS.size]
    fill(deep) { rect(0.0, 0.0, w, h) }
    val m = min(w, h)
    fill(light) {
        val left = w / 2 - min(w * 0.46, m * 0.95)
        val right = w - left
        moveTo(left, 0.0)
        lineTo(right, 0.0)
        lineTo(right, h * 0.62)
        bezierCurveTo(right, h * 0.8, right + m * 0.1, h * 0.9, right + m * 0.22, h)
        lineTo(left - m * 0.22, h)
        bezierCurveTo(left - m * 0.1, h * 0.9, left, h * 0.8, left, h * 0.62)
        closePath()
    }
    fill("rgba(255,255,255,.4)") { ellipse(w / 2, h * floor, min(w * 0.44, m * 0.95), h * 0.11, 0.0, 0.0, 2 * PI) }
    for (side in listOf(-1, 1)) at(w / 2 + side * min(w * 0.5, m * 1.02), h * 0.05, m / 720) {
        line(INK, 7.0) { moveTo(0.0, 0.0); lineTo(side * 30.0, 700.0) }
        save()
        rotate(side * 0.35)
        inked("#3a3159", 5.0) { corners(-62.0, -30.0, 62.0, -30.0, 90.0, 70.0, -90.0, 70.0) }
        inked("#fffbe8", 5.0) { box(-94.0, 62.0, 188.0, 22.0, 8.0) }
        restore()
    }
}

/** The room of the camera, where the button needs its place. */
fun Pen.studio(n: Int, w: Double, h: Double) = room(n, w, h, frame(w, h, false).floor + 0.015)

/** Where the photobomber comes up: in front of everybody, and partly out of the picture. */
fun bombPlace(group: Group, shot: Shot, width: Double, height: Double, places: List<Place>): Place {
    val scale = places.first().scale * 1.15
    val look = look(group.bomber)
    val x = width / 2 + shot.side * minOf(width / 2 - look.base * scale * 0.8, height * 0.75)
    return Place(group.guests.size, x, height + look.height * scale * 1.1, scale, look.height * 0.75 + height * 0.2 / scale)
}

fun Pen.bomber(group: Group, shot: Shot, width: Double, height: Double, places: List<Place>, dark: Boolean = false) {
    if (shot.bomb == 0) return
    val p = bombPlace(group, shot, width, height, places)
    at(p.x, p.y, p.scale) { figure(look(group.bomber).copy(number = 0), bombFace(shot), Habit.HOP, p.lift, dark) }
}

/** What is on the shirt of somebody, wherever they stand. */
fun number(seed: Int) = 1 + seed % 99

private val HANDS_UP = setOf(Call.JUMP, Call.SILLY, Call.FREEZE)

/** In a [still] picture, whoever moves is there more than once, and nowhere clearly. */
fun Pen.group(group: Group, places: List<Place>, faces: List<Face>, dark: Boolean = false, still: Boolean = false, numbers: Boolean = true) {
    val shirts = mutableListOf<Int>()
    // Nobody shares a number.
    for (g in group.guests) shirts += generateSequence(number(g.seed)) { it % 99 + 1 }.first { it !in shirts }
    for (p in places) {
        val g = group.guests[p.guest]
        val look = g.look.copy(number = if (numbers) shirts[p.guest] else 0)
        if (still && faces[p.guest][Dial.MOVE] > 0.3) {
            for (k in listOf(-1.0, 1.0, -0.45, 0.45)) at(p.x + k * 26 * p.scale, p.y, p.scale) {
                globalAlpha = 0.42
                val face = Face(faces[p.guest].dials.copyOf()).also { it[Dial.LEAN] += 0.13 * k; it[Dial.ROLL] += 0.2 * k }
                figure(look, face, Habit.HOP, p.lift)
            }
            continue
        }
        at(p.x, p.y, p.scale) {
            figure(look, faces[p.guest], if (g.who.call in HANDS_UP || g.who.habit == Habit.RUN || g.who.habit == Habit.SPY) Habit.HOP else g.who.habit, p.lift, dark)
        }
    }
}

/** Where a face is on the screen: x, y and radius. */
fun spot(group: Group, p: Place, face: Face): Triple<Double, Double, Double> {
    val look = group.guests.getOrNull(p.guest)?.look ?: look(group.bomber)
    val tall = (look.height - look.head * 1.05) * (1 + face[Dial.STRETCH])
    return Triple(p.x + face[Dial.LEAN] * tall * p.scale, p.y - (tall + face[Dial.HOP] * p.lift) * p.scale, look.head * 1.22 * p.scale)
}

/** A ring somebody drew with a red pen, done up to [part]. */
fun Pen.ring(x: Double, y: Double, r: Double, part: Double, turn: Double, color: String) = line(color, max(5.0, r * 0.1)) {
    val n = (46 * part).toInt()
    for (i in 0..n) {
        val a = turn + i / 40.0 * 2 * PI
        val q = r * (1 + 0.05 * sin(a * 2 + turn * 3) + i * 0.0022)
        val px = x + kotlin.math.cos(a) * q * 1.04
        val py = y + sin(a) * q * 0.98
        if (i == 0) moveTo(px, py) else lineTo(px, py)
    }
}
