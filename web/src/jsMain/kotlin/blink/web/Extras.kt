package blink.web

import blink.*
import org.w3c.dom.CENTER
import kotlin.math.PI
import kotlin.math.abs
import kotlin.math.sin

/** The places at a moment: whoever keeps running off is on the way to the edge of the picture or back. */
fun List<Place>.at(group: Group, shot: Shot, width: Double): List<Place> = map { p ->
    val away = group.away(p.guest, shot)
    if (away <= 0) p else {
        // At the edge one eye can still be seen, so everybody knows who is missing.
        val right = p.x >= width / 2
        // Where everybody is shy, nobody hides behind the others.
        val before = if (group.shy) count { it.y == p.y && (it.x >= width / 2) == right && if (right) it.x > p.x else it.x < p.x } else 0
        val edge = (if (group.guests[p.guest].who.habit == Habit.SPY) -170.0 else 6 + before * 84.0).let { if (right) width - it * p.scale else it * p.scale }
        Place(p.guest, p.x + (edge - p.x) * away, p.y, p.scale, p.lift, p.key)
    }
}

/** Where the pigeon is: x, y and size. */
fun Wings.spot(group: Group, places: List<Place>, faces: List<Face>): Triple<Double, Double, Double> {
    val (x, y, r) = spot(group, places.first { it.guest == guest }, faces[guest])
    val far = 1 - near
    return Triple(x + side * far * 560 * r / 70, y - far * far * 620 * r / 70, r)
}

/** A pigeon, right in front of a face, and very pleased with itself. */
fun Pen.pigeon(flight: Wings, group: Group, tick: Int, places: List<Place>, faces: List<Face>) {
    val (x, y, r) = flight.spot(group, places, faces)
    val far = 1 - flight.near
    at(x, y - sin(tick * 0.5) * 9 * ease(far, 0.0, 0.2), r / 70 * 1.12) {
        if (flight.side > 0) scale(-1.0, 1.0)
        val fly = ease(far, 0.02, 0.15)
        val flap = sin(tick * 0.9)
        // The far wing
        if (fly > 0) at(0.0, -20.0) {
            rotate(-0.5 * fly - flap * 0.7 * fly)
            inked("#8b96b6", 5.0) { moveTo(-10.0, 0.0); quadraticCurveTo(-40.0, -120.0 * fly, 40.0, -110.0 * fly); quadraticCurveTo(60.0, -30.0, 20.0, 10.0); closePath() }
        }
        for (side in listOf(-1, 1)) line("#f4801f", 7.0) { moveTo(side * 16.0, 60.0); lineTo(side * 18.0, 84.0); lineTo(side * 18.0 + 14, 86.0) }
        inked("#7f8bb0", 5.0) { moveTo(-50.0, 20.0); lineTo(-112.0, 44.0); lineTo(-104.0, 66.0); lineTo(-40.0, 56.0); closePath() }
        inked("#aab4cf", 5.0) { oval(0.0, 12.0, 72.0, 60.0) }
        inked("#5cc9b2", 5.0) { oval(34.0, -30.0, 40.0, 38.0) }
        fill("#aab4cf") { oval(30.0, -48.0, 33.0, 22.0) }
        line(INK, 5.0) { oval(34.0, -30.0, 40.0, 38.0) }
        // It looks at the camera with one eye and at nothing with the other.
        for ((ex, look) in listOf(20.0 to -3.0, 52.0 to 4.0)) {
            inked("#fffdf6", 4.0) { oval(ex, -44.0, 14.0) }
            fill(INK) { oval(ex + look, -43.0, 5.0) }
        }
        inked("#ffb02e", 4.5) { corners(28.0, -28.0, 48.0, -28.0, 40.0, -6.0) }
        // The near wing
        at(-14.0, 0.0) {
            rotate(0.15 + fly * (0.9 + flap * 0.8))
            inked("#8b96b6", 5.0) { moveTo(-34.0, -8.0); quadraticCurveTo(0.0, -34.0, 34.0, 0.0); quadraticCurveTo(20.0, 44.0, -44.0, 40.0); closePath() }
            line(INK, 4.0) { moveTo(-24.0, 24.0); quadraticCurveTo(0.0, 26.0, 14.0, 10.0) }
        }
    }
}

/** Cream in a face, and [left] says how much of it. */
fun Pen.pie(x: Double, y: Double, r: Double, left: Double, turn: Int) = at(x, y, r / 70 * (0.62 + 0.38 * left)) {
    val rng = Rng(turn * 71 + 5)
    val spikes = List(11) { rng.between(0.82, 1.22) }
    fun Pen.splat(size: Double) {
        for (k in 0..11) {
            val a = k * 2 * PI / 11
            val q = 84 * size * spikes[k % 11]
            val px = kotlin.math.cos(a) * q
            val py = sin(a) * q
            if (k == 0) moveTo(px, py) else {
                val b = a - PI / 11
                quadraticCurveTo(kotlin.math.cos(b) * 58 * size, sin(b) * 58 * size, px, py)
            }
        }
        closePath()
    }
    inked("#fff4d6", 6.0) { splat(1.0) }
    // It runs down.
    for (k in 0..2) inked("#fff4d6", 6.0) { val px = -38.0 + k * 38; moveTo(px - 11, 34.0); lineTo(px - 11, 74.0 + spikes[k] * 22); quadraticCurveTo(px, 92.0 + spikes[k] * 24, px + 11, 74.0 + spikes[k] * 22); lineTo(px + 11, 34.0) }
    fill("#fff4d6") { splat(0.88) }
    fill("#ffe0a3") { oval(-8.0, 8.0, 44.0, 30.0) }
    fill("#fff4d6") { oval(-2.0, 0.0, 38.0, 25.0) }
    // Where the finger has been.
    if (left < 0.9) for (side in listOf(-1, 1)) {
        inked("#fffdf6", 5.0) { oval(side * 23.0, -14.0, 17.0 * (1.1 - left * 0.5)) }
        fill(INK) { oval(side * 23.0, -13.0, 7.0) }
    }
    inked("#f2405d", 5.0) { oval(26.0, -52.0, 13.0) }
    line(INK, 4.0) { moveTo(29.0, -64.0); quadraticCurveTo(32.0, -82.0, 46.0, -86.0) }
}

/** Whoever stood behind them all the time. [part] is how much of it there is already. */
fun Pen.ghost(group: Group, places: List<Place>, faces: List<Face>, part: Double) {
    // Where there's the most room above a head.
    val behind = places.filter { group.guests[it.guest].behind == null }.maxBy { spot(group, it, faces[it.guest]).second - abs(it.x) * 1e-6 }
    val (x, y, r) = spot(group, behind, faces[behind.guest])
    at(x, y - r * (0.2 + 1.55 * part), r / 60) {
        globalAlpha = 0.86 * part
        inked("#f4f1ff", 5.0) {
            moveTo(-58.0, 150.0)
            bezierCurveTo(-64.0, 20.0, -70.0, -62.0, 0.0, -64.0)
            bezierCurveTo(70.0, -62.0, 64.0, 20.0, 58.0, 150.0)
            for (k in 0..3) quadraticCurveTo(58.0 - k * 29 - 8, 128.0, 58.0 - (k + 1) * 29, 150.0)
        }
        for (side in listOf(-1, 1)) {
            fill(INK) { ellipse(side * 21.0, -16.0, 11.0, 15.0, 0.0, 0.0, 2 * PI) }
            fill("#fffdf6") { oval(side * 21.0 - 3, -21.0, 4.0) }
            // Both hands up, to be sure.
            inked("#f4f1ff", 5.0) { ellipse(side * 66.0, -6.0, 15.0, 22.0, side * 0.5, 0.0, 2 * PI) }
        }
        inked("#5a1531", 4.0) { ellipse(0.0, 18.0, 17.0, 14.0, 0.0, 0.0, 2 * PI) }
        fill("#ff7d92") { oval(0.0, 26.0, 10.0, 5.0) }
    }
}

/**
 * What a camera draws around a face that it likes. [new] is 1 when it has just found it. The frame opens as [rest] runs out,
 * and gets thick and restless in the [last] moments. It is white when the camera likes them [all].
 */
fun Pen.focus(x: Double, y: Double, r: Double, new: Double, rest: Double, last: Boolean, all: Boolean, t: Double) {
    val hurry = last && !all
    val q = r * (0.93 + 0.6 * new + if (hurry) 0.05 * sin(t * 30) else 0.0)
    val arm = q * (0.26 + 0.74 * rest)
    for ((color, wide) in listOf(INK to r * 0.19, (if (all) "#ffffff" else if (hurry) "#ff8a1f" else "#3df08a") to r * if (all || hurry) 0.13 else 0.09)) line(color, wide) {
        for (sx in listOf(-1, 1)) for (sy in listOf(-1, 1)) {
            moveTo(x + sx * q, y + sy * (q - arm))
            lineTo(x + sx * q, y + sy * q)
            lineTo(x + sx * (q - arm), y + sy * q)
        }
    }
}

/** Somebody can't keep it up much longer. */
fun Pen.sweat(x: Double, y: Double, r: Double, t: Double) {
    for (k in 0..2) {
        val far = (t * 1.7 + k / 3.0).mod(1.0)
        val side = if (k % 2 == 0) 1 else -1
        at(x + side * r * (0.75 + 0.55 * far), y - r * (0.75 + 0.35 * sin(far * PI)), r / 70 * (1 - 0.5 * far)) {
            rotate(side * 0.7)
            inked("#7fd0ff", 4.0) { moveTo(0.0, -17.0); bezierCurveTo(12.0, 0.0, 11.0, 12.0, 0.0, 12.0); bezierCurveTo(-11.0, 12.0, -12.0, 0.0, 0.0, -17.0) }
        }
    }
}

/** A place that waits for somebody. */
fun Pen.gap(p: Place, wide: Double) = at(p.x, p.y, p.scale) {
    setLineDash(arrayOf(18.0, 13.0))
    line("rgba(33,26,56,.55)", 6.0) { ellipse(0.0, 2.0, wide, wide * 0.26, 0.0, 0.0, 2 * PI) }
    setLineDash(emptyArray())
}

/** The way from somebody at the edge to a place that waits. */
fun Pen.way(from: Place, to: Place) {
    val s = from.scale
    val d = if (to.x > from.x) 1 else -1
    val (x, y) = from.x + d * 70 * s to from.y - 30 * s
    val (tx, ty) = to.x - d * 14 * s to to.y - 34 * s
    // Where the way is short, there is only room for the point of the arrow.
    val long = (tx - x) * d
    for ((color, wide) in listOf(INK to 17.0, "#ffffff" to 8.0)) {
        if (long > 70 * s) line(color, wide * s) { moveTo(x, y); quadraticCurveTo((x + tx) / 2, y - 60 * s, tx, ty) }
        line(color, wide * s) { moveTo(tx - d * 26 * s, ty - 27 * s); lineTo(tx, ty); lineTo(tx - d * 34 * s, ty + 8 * s) }
    }
}

/** Sleeps, and [n] more pokes are needed. */
fun Pen.zzz(x: Double, y: Double, r: Double, n: Int, t: Double) {
    for (k in 0 until n) words("z", x + r * (0.6 + k * 0.3), y - r * (0.75 + k * 0.36) + sin(t * 3 + k) * r * 0.07, r * (0.5 + k * 0.14), "#ffffff", INK, 0.12)
}

/** How far somebody is who takes [need] pokes. */
fun Pen.meter(x: Double, y: Double, r: Double, part: Double, need: Int) {
    for ((color, wide, to) in listOf(Triple(INK, r * 0.2, 1.0), Triple("#6d648c", r * 0.11, 1.0), Triple("#3df08a", r * 0.11, part)))
        line(color, wide) { arc(x, y, r, -PI / 2, -PI / 2 + 2 * PI * to) }
    for (k in 0 until need) (-PI / 2 + 2 * PI * k / need).let { a -> line(INK, r * 0.05) { moveTo(x + kotlin.math.cos(a) * r * 0.93, y + sin(a) * r * 0.93); lineTo(x + kotlin.math.cos(a) * r * 1.07, y + sin(a) * r * 1.07) } }
}

/** What is left of a room when the light is out. */
const val NIGHT = "#15102a"

/** Something was hit. */
fun Pen.pow(x: Double, y: Double, size: Double, t: Double) {
    if (t !in 0.0..0.3) return
    val k = ease(t, 0.0, 0.2)
    for (i in 0 until 8) {
        val a = i * PI / 4 + 0.3
        val from = (26 + 46 * k) * size
        val to = from + 30 * (1 - ease(t, 0.12, 0.3)) * size
        for ((color, wide) in listOf(INK to 13.0, "#fffdf6" to 6.0)) line(color, wide * size) { moveTo(x + kotlin.math.cos(a) * from, y + sin(a) * from); lineTo(x + kotlin.math.cos(a) * to, y + sin(a) * to) }
    }
}

/** A hand that points up and to the left, with the tip at 0, 0. */
fun Pen.finger(x: Double, y: Double, size: Double) = at(x, y, size) {
    rotate(-0.35)
    inked("#fffdf6", 6.0) {
        moveTo(-13.0, 12.0)
        bezierCurveTo(-13.0, -6.0, 13.0, -6.0, 13.0, 12.0)
        lineTo(13.0, 58.0)
        bezierCurveTo(34.0, 48.0, 62.0, 56.0, 66.0, 74.0)
        lineTo(62.0, 124.0)
        bezierCurveTo(58.0, 146.0, 4.0, 148.0, -8.0, 128.0)
        lineTo(-40.0, 88.0)
        bezierCurveTo(-46.0, 70.0, -26.0, 64.0, -13.0, 80.0)
        closePath()
    }
    for (k in 0..1) line(INK, 5.0) { moveTo(30.0 + k * 17, 62.0 + k * 3); lineTo(30.0 + k * 17, 82.0) }
    inked("#ff3b4e", 6.0) { corners(-10.0, 134.0, 64.0, 134.0, 66.0, 168.0, -12.0, 168.0) }
}

/** The key for somebody: at their feet, or on the head of those [behind], whose feet nobody sees. The [chosen] one is who the next press will hit. */
fun Pen.key(p: Place, x: Double, y: Double, r: Double, hidden: Boolean, behind: Boolean, chosen: Boolean) = at((if (behind) x else p.x) + if (hidden) 52 * p.scale else 0.0, if (behind) y - r * 1.05 else p.y + 4 * p.scale, p.scale * if (chosen) 1.5 else 1.0) {
    inked(if (chosen) GOLD else "#fffdf6", 5.0) { box(-19.0, -19.0, 38.0, 38.0, 9.0) }
    fillStyle = INK
    font = "30px 'Lilita One'"
    textAlign = org.w3c.dom.CanvasTextAlign.CENTER
    fillText("${p.key}", 0.0, 10.0)
}

/** Points at the one whom the next press will hit. */
fun Pen.arrow(x: Double, y: Double, size: Double) = at(x, y, size) {
    inked("#ffd23f", 6.0) { corners(-26.0, -40.0, 26.0, -40.0, 0.0, 0.0) }
}
