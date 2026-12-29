package blink.web

import blink.*
import blink.Dial.*
import org.w3c.dom.*
import kotlin.math.*

private const val LINE = 5.0
private const val WHITE = "#fffdf6"
private const val MOUTH = "#5a1531"
private const val PINK = "#ff7d92"

/** Somebody in the dark, just light enough to see where they are. */
private const val GLOOM = "#43376f"

/** Draws one guest with the feet at 0, 0. In the [dark] there are only eyes and teeth. */
fun Pen.figure(look: Look, face: Face, habit: Habit?, lift: Double = look.height * 0.42, dark: Boolean = false) {
    lineJoin = CanvasLineJoin.ROUND
    lineCap = CanvasLineCap.ROUND
    // The shadow stays on the ground.
    if (!dark) fill("rgba(33,26,56,.18)") { oval(0.0, 2.0, look.base * (1.15 - 0.25 * face[HOP]), 9.0) }
    save()
    translate(0.0, -face[HOP] * lift)
    transform(1.0, 0.0, -face[LEAN], 1.0, 0.0, 0.0)
    val s = face[STRETCH]
    scale(1 - s * 0.55, 1 + s)
    if (dark) {
        inked(GLOOM, LINE) { outline(look, face[PUFF]) }
        translate(0.0, -(look.height - look.head))
        rotate(face[ROLL])
        mouth(look, face)
        for (side in listOf(-1, 1)) eye(look, face, side, GLOOM)
        bubble(look, face)
        return restore()
    }
    feet(look, face)
    ears(look, face)
    body(look, face)
    shirt(look, face)
    arm(look, face, habit, -1)
    save()
    translate(0.0, -(look.height - look.head))
    rotate(face[ROLL])
    hat(look, face, back = true)
    features(look, face)
    hat(look, face, back = false)
    restore()
    arm(look, face, habit, 1)
    restore()
}

private fun Pen.feet(look: Look, face: Face) {
    val up = face[HOP]
    for (side in listOf(-1, 1)) inked(look.skin.shade, LINE) { oval(side * look.base * 0.45, -4.0 + up * 8, look.base * 0.36, 10.0) }
}

/** The outline: a wide foot that runs up into a head. */
private fun Pen.outline(look: Look, puff: Double) {
    val b = look.base
    val r = look.head
    val h = look.height
    val c = -(h - r)
    val round = when (look.shape) { Shape.BLOCK -> 0.86; Shape.PEAK -> 0.34; Shape.BALL -> 0.58; else -> 0.6 }
    val waist = when (look.shape) { Shape.BEAN -> 0.86; Shape.BALL -> 1.12; else -> 1.0 }
    val jowl = r * (1 + 0.16 * puff)
    moveTo(-b * 0.8, 0.0)
    bezierCurveTo(-b * 1.12, 0.0, -b * 1.1, -h * 0.12, -b * waist, -h * 0.26)
    bezierCurveTo(-b * waist * 0.96, -h * 0.4, -jowl * 1.04, c + r * 0.75, -jowl, c + r * 0.1)
    bezierCurveTo(-r, c - r * 0.62, -r * round, -h, 0.0, -h)
    bezierCurveTo(r * round, -h, r, c - r * 0.62, jowl, c + r * 0.1)
    bezierCurveTo(jowl * 1.04, c + r * 0.75, b * waist * 0.96, -h * 0.4, b * waist, -h * 0.26)
    bezierCurveTo(b * 1.1, -h * 0.12, b * 1.12, 0.0, b * 0.8, 0.0)
    closePath()
}

private fun Pen.body(look: Look, face: Face) = inked(look.skin.color, LINE) { outline(look, face[PUFF]) }

private fun Pen.shirt(look: Look, face: Face) {
    val h = look.height
    val r = look.head
    save()
    beginPath()
    outline(look, face[PUFF])
    clip()
    // Light from the left.
    fill("rgba(33,26,56,.10)") {
        moveTo(r * 0.55, -h)
        bezierCurveTo(r * 0.98, -h * 0.75, r * 0.6, -h * 0.4, look.base * 0.55, 0.0)
        lineTo(look.base * 2, 0.0)
        lineTo(look.base * 2, -h)
        closePath()
    }
    look.shirt?.color?.let { color ->
        val neck = -(h - r * 2.02)
        val turn = face[YAW] * r * 0.1
        fill(color) {
            moveTo(-look.base * 2, neck - 8)
            quadraticCurveTo(turn, neck + 22, look.base * 2, neck - 8)
            lineTo(look.base * 2, 10.0)
            lineTo(-look.base * 2, 10.0)
            closePath()
        }
        line(WHITE, 7.0) { moveTo(-look.base * 2, neck - 5); quadraticCurveTo(turn, neck + 25, look.base * 2, neck - 5) }
        line(INK, 4.0) { moveTo(-look.base * 2, neck - 10); quadraticCurveTo(turn, neck + 20, look.base * 2, neck - 10) }
        fill("rgba(33,26,56,.12)") { rect(look.base * 0.5, neck + 10, look.base * 2, h) }
        if (look.number > 0 && -neck > 44) {
            fillStyle = WHITE
            font = "${min(-neck * 0.55, 46.0)}px 'Lilita One'"
            textAlign = CanvasTextAlign.CENTER
            fillText(look.number.toString(), turn * 1.5, neck + min(-neck * 0.72, 66.0))
        }
    }
    restore()
    line(INK, LINE) { outline(look, face[PUFF]) }
}

/** A place on the head, which is a ball that turns. */
private class Spot(look: Look, face: Face, across: Double, up: Double) {
    private val a = across + face[YAW] * 0.72
    private val p = up + face[PITCH] * 0.42
    val x = look.head * sin(a) * cos(p)
    val y = -look.head * sin(p) * 0.96
    val wide = max(0.28, cos(a))
}

private fun Pen.features(look: Look, face: Face) {
    val r = look.head
    // Cheeks
    val warm = 0.25 + 0.5 * max(0.0, face[SMILE]) + 0.3 * face[PUFF]
    for (side in listOf(-1, 1)) {
        val at = Spot(look, face, side * 0.72, -0.22)
        fill("rgba(255,90,110,${warm * 0.42})") { ellipse(at.x, at.y, r * 0.2 * at.wide + 1, r * 0.14, 0.0, 0.0, 2 * PI) }
    }
    mouth(look, face)
    // The far eye first.
    val sides = if (face[YAW] > 0) listOf(1, -1) else listOf(-1, 1)
    for (side in sides) eye(look, face, side)
    tears(look, face)
    if (look.glasses) glasses(look, face)
    when (look.disguise) {
        Disguise.BAG -> return bag(look, face, sides)
        Disguise.GLASSES -> joke(look, face)
        Disguise.MOUSTACHE -> moustache(look, face)
        null -> Unit
    }
    if (look.disguise != Disguise.GLASSES) nose(look, face)
    if (look.disguise != Disguise.GLASSES) for (side in sides) brow(look, face, side)
    bubble(look, face)
}

private fun Pen.eye(look: Look, face: Face, side: Int, skin: String = look.skin.shade) {
    val at = Spot(look, face, side * look.gap, 0.2)
    val e = look.eye * (1 + 0.22 * face[POP] + 0.05 * face[BROW])
    val lid = face[if (side < 0) LID_L else LID_R].coerceIn(0.0, 1.0)
    save()
    translate(at.x, at.y)
    scale(at.wide * 0.94, 1.0)
    inked(WHITE, LINE) { oval(0.0, 0.0, e, e * 1.06) }
    save()
    beginPath()
    oval(0.0, 0.0, e, e * 1.06)
    clip()
    val px = (face[LOOK_X] * 0.5 - side * face[CROSS] * 0.5).coerceIn(-0.62, 0.62) * e
    val py = -face[LOOK_Y] * e * 0.52
    val pupil = e * (0.46 - 0.16 * face[POP])
    fill(INK) { oval(px, py, pupil) }
    fill(WHITE) { oval(px - pupil * 0.35, py - pupil * 0.4, pupil * 0.3) }
    // The lids
    if (lid > 0.02) {
        val y = -e * 1.1 + e * 2.05 * lid
        val sag = e * (0.38 - 0.1 * lid)
        fill(skin) {
            moveTo(-e * 1.2, -e * 1.3)
            lineTo(e * 1.2, -e * 1.3)
            lineTo(e * 1.2, y - sag * 0.4)
            quadraticCurveTo(0.0, y + sag, -e * 1.2, y - sag * 0.4)
            closePath()
        }
        line(INK, LINE + 1) { moveTo(e * 1.2, y - sag * 0.4); quadraticCurveTo(0.0, y + sag, -e * 1.2, y - sag * 0.4) }
    }
    val low = max(face[SQUINT], 0.42 * max(0.0, face[SMILE] - 0.3) * (1 - lid))
    if (low > 0.05) {
        val y = e * 1.15 - e * 0.95 * low
        fill(skin) {
            moveTo(-e * 1.2, e * 1.3)
            lineTo(e * 1.2, e * 1.3)
            lineTo(e * 1.2, y + e * 0.2)
            quadraticCurveTo(0.0, y - e * 0.35, -e * 1.2, y + e * 0.2)
            closePath()
        }
        line(INK, if (face[SQUINT] > 0.3) LINE - 1 else 2.5) { moveTo(e * 1.2, y + e * 0.2); quadraticCurveTo(0.0, y - e * 0.35, -e * 1.2, y + e * 0.2) }
    }
    restore()
    line(INK, LINE) { oval(0.0, 0.0, e, e * 1.06) }
    if (lid > 0.85) for (k in -1..1) line(INK, LINE - 1) {
        val a = PI / 2 + k * 0.5
        moveTo(cos(a) * e * 0.98, sin(a) * e * 1.02)
        lineTo(cos(a) * e * 1.3, sin(a) * e * 1.34)
    }
    restore()
}

private fun Pen.brow(look: Look, face: Face, side: Int) {
    val at = Spot(look, face, side * look.gap, 0.2)
    val e = look.eye
    save()
    translate(at.x, at.y - e * (1.42 + 0.42 * face[BROW]))
    scale(at.wide, 1.0)
    rotate(side * (face[WORRY] * 0.5 - 0.06))
    line(INK, LINE * 1.7) { moveTo(-e * 0.5, 2.0); quadraticCurveTo(0.0, -e * 0.2, e * 0.5, 2.0) }
    restore()
}

private fun Pen.nose(look: Look, face: Face) {
    val r = look.head
    val at = Spot(look, face, 0.0, -0.1)
    // It sticks out, so it turns further than the face.
    save()
    translate(at.x * 1.22, at.y - face[PITCH] * r * 0.06)
    val flat = max(0.72, at.wide)
    when (look.nose) {
        Nose.BULB -> {
            inked(look.skin.shade, LINE) { oval(0.0, 0.0, r * 0.23 * flat, r * 0.19) }
            fill("rgba(255,255,255,.45)") { oval(-r * 0.08, -r * 0.07, r * 0.05) }
        }
        Nose.SNOUT -> {
            inked(look.skin.shade, LINE) { oval(0.0, 0.0, r * 0.3 * flat, r * 0.2) }
            for (side in listOf(-1, 1)) fill(INK) { oval(side * r * 0.1 * flat, 0.0, r * 0.045, r * 0.07) }
        }
        Nose.DROOP -> inked(look.skin.shade, LINE) {
            moveTo(-r * 0.09, -r * 0.2)
            bezierCurveTo(-r * 0.3, r * 0.2, -r * 0.2, r * 0.36, 0.0, r * 0.36)
            bezierCurveTo(r * 0.2, r * 0.36, r * 0.3, r * 0.2, r * 0.09, -r * 0.2)
            closePath()
        }
        Nose.DOT -> fill(INK) { oval(0.0, 0.0, r * 0.085, r * 0.065) }
        Nose.BEAK -> inked("#ffb02e", LINE) {
            moveTo(-r * 0.2 * flat, -r * 0.1)
            quadraticCurveTo(0.0, -r * 0.2, r * 0.2 * flat, -r * 0.1)
            quadraticCurveTo(r * 0.08, r * 0.2, 0.0, r * 0.24)
            quadraticCurveTo(-r * 0.08, r * 0.2, -r * 0.2 * flat, -r * 0.1)
        }
    }
    restore()
}

/** It was glued on in a hurry. */
/** A paper bag with two holes and a smile in felt pen. */
private fun Pen.bag(look: Look, face: Face, sides: List<Int>) {
    val r = look.head
    val turn = Spot(look, face, 0.0, 0.0).x * 0.8
    inked("#d8a86e", LINE) {
        moveTo(-r * 1.12, -r * 1.3)
        lineTo(r * 1.12, -r * 1.3)
        lineTo(r * 1.24, r * 0.92)
        // Cut with blunt scissors.
        for (i in 1..8) lineTo(r * (1.24 - i * 0.31), r * if (i % 2 == 0) 0.92 else 1.06)
        closePath()
    }
    fill("rgba(33,26,56,.12)") { corners(r * 0.62, -r * 1.3, r * 1.12, -r * 1.3, r * 1.24, r * 0.92, r * 0.72, r * 0.98) }
    line("rgba(33,26,56,.3)", 3.0) { moveTo(-r * 0.7, -r * 1.28); lineTo(-r * 0.62, -r * 0.9); moveTo(r * 0.6, -r * 1.28); lineTo(r * 0.66, r * 0.95) }
    for (side in sides) {
        val at = Spot(look, face, side * look.gap, 0.2)
        inked("#3a2418", LINE) { oval(at.x, at.y, look.eye * 1.16 * at.wide, look.eye * 1.2) }
        eye(look, face, side)
    }
    lineCap = CanvasLineCap.ROUND
    line("#e5344a", r * 0.09) {
        moveTo(turn - r * 0.5, r * 0.34)
        quadraticCurveTo(turn, r * 0.86, turn + r * 0.5, r * 0.3)
        moveTo(turn - r * 0.56, r * 0.42)
        lineTo(turn - r * 0.42, r * 0.28)
        moveTo(turn + r * 0.43, r * 0.24)
        lineTo(turn + r * 0.58, r * 0.38)
    }
}

/** Glasses from a joke shop, with everything on them. */
private fun Pen.joke(look: Look, face: Face) {
    val r = look.head
    val left = Spot(look, face, -look.gap, 0.2)
    val right = Spot(look, face, look.gap, 0.2)
    val e = look.eye * 1.3
    line(INK, LINE * 2) { moveTo(left.x, left.y - e * 0.2); lineTo(right.x, right.y - e * 0.2) }
    for (at in listOf(left, right)) {
        line(INK, LINE * 1.5) { oval(at.x, at.y, e * at.wide, e) }
        // Eyebrows like doormats.
        inked("#3a2418", 3.0) { box(at.x - e * at.wide * 0.95, at.y - e * 1.7, e * at.wide * 1.9, e * 0.42, e * 0.2) }
    }
    moustache(look, face)
    val at = Spot(look, face, 0.0, -0.08)
    inked("#ffb59a", LINE) { ellipse(at.x * 1.2, at.y, r * 0.2, r * 0.3, 0.0, 0.0, 2 * PI) }
}

private fun Pen.moustache(look: Look, face: Face) {
    val r = look.head
    val at = Spot(look, face, 0.0, -0.34)
    save()
    translate(at.x * 1.15, at.y)
    rotate(0.09)
    scale(at.wide, 1.0)
    inked("#3a2418", LINE) {
        moveTo(0.0, -r * 0.1)
        for (side in listOf(1, -1)) {
            if (side < 0) moveTo(0.0, -r * 0.1)
            bezierCurveTo(side * r * 0.3, -r * 0.24, side * r * 0.52, r * 0.02, side * r * 0.74, -r * 0.2)
            bezierCurveTo(side * r * 0.72, r * 0.2, side * r * 0.3, r * 0.26, 0.0, r * 0.08)
        }
        closePath()
    }
    restore()
}

/** Large eyes push the mouth down. */
private fun chin(look: Look) = -(0.36 + 0.55 * look.eye / look.head)

private fun Pen.mouth(look: Look, face: Face) {
    val r = look.head
    val at = Spot(look, face, 0.0, chin(look))
    val w = r * (0.12 + 0.56 * face[WIDTH].coerceIn(0.0, 1.1)) * at.wide
    val open = r * 0.72 * face[OPEN].coerceIn(0.0, 1.1)
    val smile = face[SMILE]
    val up = smile * r * 0.26 * (0.4 + face[WIDTH])
    val tilt = face[SKEW] * r * 0.12
    val wave = face[WAVE] * r * 0.05
    save()
    translate(at.x * 1.05, at.y)
    fun Pen.upper() {
        moveTo(-w, -up + tilt)
        if (wave > 0.5) for (i in 1..12) { val x = -1 + i / 6.0; lineTo(x * w, (-up * x * x + up * 0.25 * (1 - x * x)) - tilt * x + sin(i * 2.1) * wave) }
        else quadraticCurveTo(0.0, up * 0.55, w, -up - tilt)
    }
    if (open < r * 0.05 && face[TEETH] < 0.5) line(INK, LINE + 0.5) { upper() } else {
        val deep = max(open, r * 0.1)
        fun Pen.lips() {
            upper()
            bezierCurveTo(w * 0.86, max(0.0, up) * 0.6 + deep * 1.25, -w * 0.86, max(0.0, up) * 0.6 + deep * 1.25, -w, -up + tilt)
            closePath()
        }
        fill(MOUTH) { lips() }
        save()
        beginPath()
        lips()
        clip()
        fill(PINK) { oval(0.0, up * 0.5 + deep * 1.05, w * 0.6, deep * 0.42) }
        if (face[TEETH] > 0.05) {
            val t = min(deep * 0.62, r * 0.17) * face[TEETH]
            fill(WHITE) {
                moveTo(-w, -up + tilt - 9)
                lineTo(w, -up - tilt - 9)
                lineTo(w, -up - tilt + t * 0.8)
                quadraticCurveTo(0.0, up * 0.55 + t * 1.2, -w, -up + tilt + t * 0.8)
                closePath()
            }
            line(INK, 2.5) { moveTo(w, -up - tilt + t * 0.8); quadraticCurveTo(0.0, up * 0.55 + t * 1.2, -w, -up + tilt + t * 0.8) }
            if (look.teeth == Teeth.MANY) for (x in listOf(-0.42, -0.14, 0.14, 0.42)) line(INK, 2.5) { moveTo(x * w * 2 * 0.8, -up - 12); lineTo(x * w * 2 * 0.8, up * 0.55 + t) }
            if (look.teeth == Teeth.FANGS) for (side in listOf(-1, 1)) inked(WHITE, 3.0) { corners(side * w * 0.62 - r * 0.07, -up * 0.2 + t * 0.4, side * w * 0.62 + r * 0.07, -up * 0.2 + t * 0.4, side * w * 0.62, t + r * 0.16) }
            // One is missing.
            if (look.teeth == Teeth.GAP) fill(MOUTH) { rect(w * 0.08, -up - 12, w * 0.24, up * 2 + t * 2 + 14) }
        }
        restore()
        line(INK, LINE) { lips() }
    }
    if (look.teeth == Teeth.BUCK) for (side in listOf(0, 1)) inked(WHITE, 3.5) { box(-r * 0.115 + side * r * 0.115, up * 0.2 - 1, r * 0.115, r * 0.17, 3.0) }
    val out = face[TONGUE]
    if (out > 0.4) {
        val l = r * 0.6 * out
        val y = up * 0.4 + open * 0.55
        inked(PINK, LINE - 0.5) {
            moveTo(-w * 0.42, y)
            bezierCurveTo(-w * 0.55, y + l * 1.2, w * 0.7, y + l * 1.2, w * 0.42, y)
            closePath()
        }
        line("rgba(90,21,49,.55)", 3.0) { moveTo(0.0, y + 2); quadraticCurveTo(w * 0.04, y + l * 0.4, w * 0.05, y + l * 0.6) }
    }
    restore()
}

/** Two waterfalls, and drops that fly. */
private fun Pen.tears(look: Look, face: Face) {
    val k = face[TEARS]
    if (k < 0.05) return
    val r = look.head
    for (side in listOf(-1, 1)) {
        val at = Spot(look, face, side * look.gap, 0.2)
        inked("#7fd0ff", LINE - 1) {
            val x = at.x + side * r * 0.12
            val w = r * 0.13 * k
            moveTo(x - w, at.y + look.eye * 0.5)
            bezierCurveTo(x - w, at.y + r * 0.5, x - w + side * r * 0.2, at.y + r * 0.8, x - w * 1.6 + side * r * 0.22, at.y + r * 1.15 * k)
            quadraticCurveTo(x + side * r * 0.22, at.y + r * 1.35 * k, x + w * 1.6 + side * r * 0.22, at.y + r * 1.15 * k)
            bezierCurveTo(x + w + side * r * 0.2, at.y + r * 0.8, x + w, at.y + r * 0.5, x + w, at.y + look.eye * 0.5)
            closePath()
        }
        // The harder the crying, the further they fly.
        for (n in 0..1) inked("#7fd0ff", LINE - 2) { oval(side * r * (1.05 + 0.28 * n + 0.25 * face[OPEN]), at.y - r * (0.1 + 0.35 * n), r * 0.08 * k, r * 0.11 * k) }
    }
}

private fun Pen.bubble(look: Look, face: Face) {
    val k = face[BUBBLE]
    if (k < 0.04) return
    val r = look.head
    val at = Spot(look, face, 0.0, chin(look))
    val b = r * 0.95 * k
    val y = at.y - b * 0.45
    inked("rgba(255,120,176,.93)", LINE) { oval(at.x * 1.1, y, b) }
    fill("rgba(255,255,255,.75)") { ellipse(at.x * 1.1 - b * 0.4, y - b * 0.42, b * 0.2, b * 0.12, -0.7, 0.0, 2 * PI) }
}

private fun Pen.glasses(look: Look, face: Face) {
    for (side in listOf(-1, 1)) {
        val at = Spot(look, face, side * look.gap, 0.2)
        val e = look.eye * 1.24
        save()
        translate(at.x, at.y)
        scale(at.wide * 0.94, 1.0)
        fill("rgba(255,255,255,.16)") { oval(0.0, 0.0, e) }
        line(look.trim, LINE + 2) { oval(0.0, 0.0, e) }
        restore()
    }
}

private fun Pen.ears(look: Look, face: Face) {
    if (look.top != Top.EARS) return
    val r = look.head
    save()
    translate(0.0, -(look.height - r))
    rotate(face[ROLL])
    for (side in listOf(-1, 1)) {
        val x = side * r * 0.72 + face[YAW] * r * 0.14
        inked(look.skin.color, LINE) { oval(x, -r * 0.78, r * 0.36) }
        fill(PINK) { oval(x, -r * 0.78, r * 0.2) }
    }
    restore()
}

private fun Pen.hat(look: Look, face: Face, back: Boolean) {
    val r = look.head
    val turn = face[YAW] * r * 0.2
    // Top of the head, after nodding.
    val y = -r * 0.98 + abs(face[PITCH]) * r * 0.03
    save()
    translate(turn * 0.4, y)
    if (back) {
        if (look.top == Top.HORNS) for (side in listOf(-1, 1)) inked("#fff0cf", LINE) {
            val x = side * r * 0.5 + turn
            moveTo(x - side * r * 0.24, r * 0.3)
            quadraticCurveTo(x - side * r * 0.1, -r * 0.25, x + side * r * 0.3, -r * 0.46)
            quadraticCurveTo(x + side * r * 0.42, -r * 0.05, x + side * r * 0.24, r * 0.3)
            closePath()
        }
    } else when (look.top) {
        Top.CAP -> {
            inked(look.trim, LINE) {
                moveTo(-r * 0.78, r * 0.3)
                bezierCurveTo(-r * 0.75, -r * 0.5, r * 0.75, -r * 0.5, r * 0.78, r * 0.3)
                quadraticCurveTo(0.0, r * 0.08, -r * 0.78, r * 0.3)
                closePath()
            }
            inked(look.trim, LINE) {
                val x = turn * 2.4
                moveTo(x - r * 0.6, r * 0.2)
                quadraticCurveTo(x, -r * 0.06, x + r * 0.6, r * 0.2)
                quadraticCurveTo(x + r * 0.5, r * 0.42, x, r * 0.36 - face[PITCH] * r * 0.1)
                quadraticCurveTo(x - r * 0.5, r * 0.42, x - r * 0.6, r * 0.2)
                closePath()
            }
        }
        Top.BEANIE -> {
            inked(look.trim, LINE) {
                moveTo(-r * 0.8, r * 0.3)
                bezierCurveTo(-r * 0.8, -r * 0.62, r * 0.8, -r * 0.62, r * 0.8, r * 0.3)
                closePath()
            }
            inked(WHITE, LINE) { box(-r * 0.86, r * 0.1, r * 1.72, r * 0.26, r * 0.12) }
            inked(WHITE, LINE) { oval(turn, -r * 0.46, r * 0.19) }
        }
        Top.HEADSET -> {
            line(INK, LINE * 3.4) { moveTo(-r * 0.98, r * 0.85); bezierCurveTo(-r * 1.0, -r * 0.45, r * 1.0, -r * 0.45, r * 0.98, r * 0.85) }
            line(look.trim, LINE * 1.6) { moveTo(-r * 0.98, r * 0.85); bezierCurveTo(-r * 1.0, -r * 0.45, r * 1.0, -r * 0.45, r * 0.98, r * 0.85) }
            for (side in listOf(-1, 1)) inked(look.trim, LINE) { box(side * r * 1.0 - r * 0.15 - turn * 0.3, r * 0.62, r * 0.3, r * 0.6, r * 0.13) }
        }
        Top.TUFT -> for (k in -1..1) line(INK, LINE * 1.3) {
            moveTo(turn + k * r * 0.08, r * 0.06)
            quadraticCurveTo(turn + k * r * 0.12, -r * 0.2, turn + k * r * 0.3 - face[LEAN] * r, -r * 0.32)
        }
        Top.MOP -> inked(look.trim, LINE) {
            moveTo(-r * 0.92, r * 0.5)
            quadraticCurveTo(-r * 1.1, -r * 0.4, -r * 0.3, -r * 0.24)
            quadraticCurveTo(r * 0.1, -r * 0.5, r * 0.5, -r * 0.2)
            quadraticCurveTo(r * 1.1, -r * 0.2, r * 0.92, r * 0.5)
            quadraticCurveTo(r * 0.72, r * 0.18, r * 0.5 + turn, r * 0.34)
            quadraticCurveTo(r * 0.3 + turn, r * 0.08, turn, r * 0.36)
            quadraticCurveTo(-r * 0.3 + turn, r * 0.08, -r * 0.5 + turn, r * 0.34)
            quadraticCurveTo(-r * 0.75, r * 0.16, -r * 0.92, r * 0.5)
            closePath()
        }
        Top.ANTENNA -> for (side in listOf(-1, 1)) {
            line(INK, LINE) { moveTo(side * r * 0.25 + turn, r * 0.08); quadraticCurveTo(side * r * 0.3 + turn, -r * 0.3, side * r * 0.5 + turn - face[LEAN] * r * 2, -r * 0.5) }
            inked(look.trim, LINE) { oval(side * r * 0.5 + turn - face[LEAN] * r * 2, -r * 0.54, r * 0.13) }
        }
        Top.BOW -> {
            for (side in listOf(-1, 1)) inked(look.trim, LINE) {
                moveTo(turn + r * 0.35, r * 0.06)
                lineTo(turn + r * 0.35 + side * r * 0.36, -r * 0.18)
                quadraticCurveTo(turn + r * 0.35 + side * r * 0.46, r * 0.06, turn + r * 0.35 + side * r * 0.36, r * 0.28)
                closePath()
            }
            inked(look.trim, LINE) { oval(turn + r * 0.35, r * 0.06, r * 0.11) }
        }
        Top.SPIKES -> inked(look.trim, LINE) {
            moveTo(-r * 0.7, r * 0.3)
            for (k in 0..4) {
                val x = -r * 0.7 + k * r * 0.35
                lineTo(x + r * 0.06 + turn * 0.6, -r * (0.34 - 0.07 * abs(k - 2)))
                lineTo(x + r * 0.35, r * (if (k == 4) 0.3 else 0.1))
            }
            quadraticCurveTo(0.0, -r * 0.02, -r * 0.7, r * 0.3)
            closePath()
        }
        Top.BUN -> {
            inked(look.trim, LINE) { oval(turn, -r * 0.2, r * 0.3) }
            inked(look.trim, LINE) {
                moveTo(-r * 0.84, r * 0.42)
                bezierCurveTo(-r * 0.8, -r * 0.3, r * 0.8, -r * 0.3, r * 0.84, r * 0.42)
                quadraticCurveTo(r * 0.4 + turn, r * 0.02, turn, r * 0.16)
                quadraticCurveTo(-r * 0.4 + turn, r * 0.02, -r * 0.84, r * 0.42)
                closePath()
            }
        }
        Top.PARTY -> {
            inked(look.trim, LINE) { moveTo(turn - r * 0.4, r * 0.16); lineTo(turn + r * 0.1, -r * 0.8); lineTo(turn + r * 0.46, r * 0.12); quadraticCurveTo(turn, r * 0.3, turn - r * 0.4, r * 0.16) }
            for ((x, y) in listOf(-0.08 to -0.02, 0.2 to -0.2, 0.06 to -0.45)) fill(WHITE) { oval(turn + x * r, y * r, r * 0.06) }
            inked(WHITE, LINE - 1) { oval(turn + r * 0.1, -r * 0.82, r * 0.12) }
        }
        Top.FLOWER -> {
            line(INK, LINE + 5) { moveTo(turn, r * 0.08); quadraticCurveTo(turn - r * 0.08, -r * 0.2, turn - face[LEAN] * r * 2, -r * 0.42) }
            line("#5fb233", LINE) { moveTo(turn, r * 0.08); quadraticCurveTo(turn - r * 0.08, -r * 0.2, turn - face[LEAN] * r * 2, -r * 0.42) }
            for (k in 0 until 5) inked(look.trim, LINE - 1) { val a = k * 2 * PI / 5 - PI / 2; oval(turn - face[LEAN] * r * 2 + cos(a) * r * 0.17, -r * 0.5 + sin(a) * r * 0.17, r * 0.12) }
            inked("#ffd23f", LINE - 1) { oval(turn - face[LEAN] * r * 2, -r * 0.5, r * 0.1) }
        }
        else -> Unit
    }
    restore()
}

/** An arm is a noodle with a mitten. */
private fun Pen.arm(look: Look, face: Face, habit: Habit?, side: Int) {
    val r = look.head
    val h = look.height
    val k = face[if (side < 0) ARM_L else ARM_R]
    val sx = side * look.base * 0.86
    val sy = -min(h * 0.42, h - r * 1.9)
    val restX = side * (look.base * 1.12)
    val restY = -h * 0.12
    val mid = -(h - r)
    val nose = Spot(look, face, 0.0, -0.1)
    val (tx, ty) = when (habit) {
        Habit.HOP -> side * r * 1.5 to -h * 1.02
        Habit.YAWN -> nose.x + r * 0.5 to mid + r * 0.66
        Habit.NOSE -> nose.x * 1.22 + r * 0.13 to mid + nose.y + r * 0.2
        else -> restX to restY
    }
    val x = restX + (tx - restX) * k
    val y = restY + (ty - restY) * k
    val bend = side * r * (0.5 + 0.35 * k)
    fun Pen.noodle() { moveTo(sx, sy); quadraticCurveTo((sx + x) / 2 + bend, (sy + y) / 2 + r * 0.15, x, y) }
    line(INK, r * 0.24 + LINE * 2) { noodle() }
    line(look.shirt?.color ?: look.skin.color, r * 0.24) { noodle() }
    inked(look.skin.color, LINE) { oval(x, y, r * 0.2) }
    if (habit == Habit.NOSE && k > 0.3) {
        // One finger is not where it should be.
        line(INK, r * 0.13 + LINE * 2) { moveTo(x, y); lineTo(x - r * 0.1, y - r * 0.24) }
        line(look.skin.color, r * 0.13) { moveTo(x, y); lineTo(x - r * 0.1, y - r * 0.24) }
    }
}
