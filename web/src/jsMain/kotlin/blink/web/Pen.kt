package blink.web

import org.w3c.dom.CanvasRenderingContext2D
import org.w3c.dom.HTMLCanvasElement
import kotlinx.browser.document
import kotlin.math.PI

typealias Pen = CanvasRenderingContext2D

const val INK = "#211a38"
const val PAPER = "#fff8ea"
const val DANGER = "#ff5247"
const val GLOW = "#ffd23f"


fun canvas(width: Int, height: Int) = (document.createElement("canvas") as HTMLCanvasElement).also {
    it.width = width
    it.height = height
}

fun HTMLCanvasElement.pen() = getContext("2d") as Pen

/** Draws in a frame of its own and puts everything back after. */
inline fun Pen.at(x: Double, y: Double, scale: Double = 1.0, draw: Pen.() -> Unit) {
    save()
    translate(x, y)
    if (scale != 1.0) scale(scale, scale)
    draw()
    restore()
}

inline fun Pen.fill(color: String, path: Pen.() -> Unit) {
    fillStyle = color
    beginPath()
    path()
    fill()
}

inline fun Pen.line(color: String, width: Double, path: Pen.() -> Unit) {
    strokeStyle = color
    lineWidth = width
    beginPath()
    path()
    stroke()
}

/** A shape in ink outline. */
inline fun Pen.inked(color: String, width: Double, path: Pen.() -> Unit) {
    beginPath()
    path()
    fillStyle = color
    fill()
    strokeStyle = INK
    lineWidth = width
    stroke()
}

fun Pen.oval(x: Double, y: Double, rx: Double, ry: Double = rx) {
    moveTo(x + rx, y)
    ellipse(x, y, rx, ry, 0.0, 0.0, 2 * PI)
}

fun Pen.box(x: Double, y: Double, w: Double, h: Double, r: Double = 0.0) {
    if (r == 0.0) rect(x, y, w, h) else {
        moveTo(x + r, y)
        arcTo(x + w, y, x + w, y + h, r)
        arcTo(x + w, y + h, x, y + h, r)
        arcTo(x, y + h, x, y, r)
        arcTo(x, y, x + w, y, r)
        closePath()
    }
}

fun Pen.corners(vararg at: Double) {
    for (i in at.indices step 2) if (i == 0) moveTo(at[0], at[1]) else lineTo(at[i], at[i + 1])
    closePath()
}

