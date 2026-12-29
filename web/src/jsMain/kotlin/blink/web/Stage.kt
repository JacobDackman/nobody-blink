package blink.web

import blink.*
import kotlin.math.PI
import kotlin.math.max
import kotlin.math.min
import kotlin.math.sin

/** Where somebody stands. */
class Place(val guest: Int, val x: Double, val y: Double, val scale: Double, val lift: Double)

/** Puts a group in front of a camera of any shape, the tall ones at the back. */
fun arrange(group: Group, width: Double, height: Double): List<Place> {
    val wide = width > height
    val seen = group.guests.indices.filter { group.guests[it].behind == null }
    val perRow = if (wide) 6 else 3
    val rows = (seen.size + perRow - 1) / perRow
    val byHeight = seen.sortedBy { LOOKS[group.guests[it].look].height }
    val lines = List(rows) { r -> byHeight.subList(seen.size * r / rows, seen.size * (r + 1) / rows) }.map { line ->
        // The tallest in the middle.
        val left = ArrayDeque<Int>()
        for ((k, g) in line.reversed().withIndex()) if (k % 2 == 0) left.addLast(g) else left.addFirst(g)
        left.toList()
    }
    fun wide(g: Int) = LOOKS[group.guests[g].look].base * 2 + 26
    val span = lines.maxOf { it.sumOf(::wide) } + if (rows > 1) 60 else 0
    val step = 128.0
    val tall = (rows - 1) * step + 330
    val scale = min(min(width * 0.94 / span, height * 0.74 / tall), if (wide) 1.75 else 1.9)
    val floor = height * (if (wide) 0.83 else 0.76)
    val places = mutableListOf<Place>()
    for (r in lines.indices.reversed()) {
        val line = lines[r]
        val total = line.sumOf(::wide)
        var x = width / 2 - total * scale / 2 + if (rows > 1) (if (r % 2 == 0) -26 else 26) * scale else 0.0
        val y = floor - r * step * scale
        for (g in line) {
            val at = x + wide(g) * scale / 2
            for (h in group.guests.indices) if (group.guests[h].behind == g) {
                val front = LOOKS[group.guests[g].look]
                val back = LOOKS[group.guests[h].look]
                places += Place(h, at + 8 * scale, y - 14 * scale, scale, (front.height - back.height + back.head * 1.7) * 1.05)
            }
            places += Place(g, at, y, scale, LOOKS[group.guests[g].look].height * 0.42)
            x += wide(g) * scale
        }
    }
    return places
}

private val ROOMS = listOf("#ffd9a0" to "#ff9f6b", "#bfe8df" to "#5cc9b2", "#ffe39a" to "#f7bd3a", "#d9d3ff" to "#9d93f5", "#ffd0df" to "#ff8fb5", "#c4e4fb" to "#62b9f5")

/** A paper wall that rolls onto the floor, and lamps. */
fun Pen.room(n: Int, w: Double, h: Double) {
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
    fill("rgba(255,255,255,.4)") { ellipse(w / 2, h * 0.86, min(w * 0.44, m * 0.95), h * 0.11, 0.0, 0.0, 2 * PI) }
    for (side in listOf(-1, 1)) at(w / 2 + side * min(w * 0.5, m * 1.02), h * 0.05, m / 720) {
        line(INK, 7.0) { moveTo(0.0, 0.0); lineTo(side * 30.0, 700.0) }
        save()
        rotate(side * 0.35)
        inked("#3a3159", 5.0) { corners(-62.0, -30.0, 62.0, -30.0, 90.0, 70.0, -90.0, 70.0) }
        inked("#fffbe8", 5.0) { box(-94.0, 62.0, 188.0, 22.0, 8.0) }
        restore()
    }
}

fun Pen.group(group: Group, places: List<Place>, faces: List<Face>) {
    for (p in places) {
        val g = group.guests[p.guest]
        at(p.x, p.y, p.scale) { figure(LOOKS[g.look], faces[p.guest], g.who.habit, p.lift) }
    }
}

/** Where a face is on the screen: x, y and radius. */
fun spot(group: Group, p: Place, face: Face): Triple<Double, Double, Double> {
    val look = LOOKS[group.guests[p.guest].look]
    val up = (look.height - look.head * 1.05) * (1 + face[Dial.STRETCH]) + face[Dial.HOP] * p.lift
    return Triple(p.x + face[Dial.LEAN] * up * p.scale, p.y - up * p.scale, look.head * 1.22 * p.scale)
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
