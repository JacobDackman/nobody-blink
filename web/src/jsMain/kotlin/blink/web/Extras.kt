package blink.web

import blink.*
import kotlin.math.PI
import kotlin.math.abs
import kotlin.math.sin

/** The places at a moment: whoever keeps running off is on the way to the edge of the picture or back. */
fun List<Place>.at(group: Group, tick: Int, width: Double): List<Place> {
    val runner = group.runner ?: return this
    val away = group.away(tick)
    if (away <= 0) return this
    return map { p ->
        if (p.guest != runner) p else {
            val right = p.x >= width / 2
            // At the edge one eye can still be seen, so everybody knows who is missing.
            val edge = if (right) width + 14 * p.scale else -14 * p.scale
            Place(p.guest, p.x + (edge - p.x) * away, p.y, p.scale, p.lift)
        }
    }
}

/** A pigeon, right in front of a face, and very pleased with itself. */
fun Pen.pigeon(group: Group, tick: Int, places: List<Place>, faces: List<Face>) {
    val visit = group.bird(tick) ?: return
    val place = places.first { it.guest == visit.guest }
    val (x, y, r) = spot(group, place, faces[visit.guest])
    val far = 1 - visit.near
    val size = r / 70
    val bob = sin(tick * 0.5) * 9 * ease(far, 0.0, 0.2)
    at(x + visit.side * far * 620 * size, y - (far * far * 520 + bob) * size, size * 1.12) {
        if (visit.side > 0) scale(-1.0, 1.0)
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

/** What is left of a room when the light is out. */
const val NIGHT = "#15102a"
