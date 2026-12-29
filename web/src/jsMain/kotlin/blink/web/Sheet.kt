package blink.web

import blink.*
import kotlinx.browser.document
import kotlinx.browser.window

/** Pictures of faces, for looking at the drawings. */
fun sheets() {
    window.asDynamic().sheet = { seed: Int ->
        val c = canvas(1600, 1000)
        document.body!!.innerHTML = ""
        document.body!!.appendChild(c)
        val pen = c.pen()
        pen.fill("#ffe9c9") { rect(0.0, 0.0, 1600.0, 1000.0) }
        val rng = Rng(seed)
        for (i in 0 until 24) {
            val look = look(seed * 100 + i)
            val habit = Habit.entries[(i * 3 + i / 8) % Habit.entries.size]
            val who = Manner(habit, 0.3, 0.4, 1.2, rng.unit())
            var t = 0.0
            // Any moment will do, as long as something is going on.
            for (n in 0 until 200) { t = rng.between(3.0, 30.0); val f = act(who, t, null); if (f[Dial.LID_L] > 0.3 || f[Dial.OPEN] > 0.4 || f[Dial.BUBBLE] > 0.3 || f[Dial.ARM_R] > 0.6) break }
            pen.at(100.0 + (i % 8) * 200.0, 320.0 + (i / 8) * 325.0) { figure(look, act(who, t, null), habit) }
        }
    }
    window.asDynamic().row = { cheese: Double? ->
        val c = canvas(1600, 700)
        document.body!!.innerHTML = ""
        document.body!!.appendChild(c)
        val pen = c.pen()
        pen.fill("#ffe9c9") { rect(0.0, 0.0, 1600.0, 700.0) }
        for (i in 0 until 16) {
            val who = Manner(null, 0.2, 0.4, 1.2, (i * 0.37) % 1)
            val said = if (i < 8) 1.3 else 2.0 + i * 0.12
            pen.at(100.0 + (i % 8) * 200.0, 330.0 + (i / 8) * 330.0) { figure(look(900 + i), act(who, 5.0 + i, if (cheese == null) null else said), null) }
        }
    }
}
