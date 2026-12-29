package blink.web

import blink.Group
import blink.Look
import blink.Noise
import kotlinx.browser.window
import kotlin.math.abs
import kotlin.math.pow
import kotlin.random.Random

private const val LOUDNESS = 0.8
private const val MUTED = "blink.muted"

/** The notes the choir may sing, from the tallest guest to the smallest. */
private val CHOIR = listOf(45, 52, 57, 61, 64, 69, 73, 76)

/** All sound is made here from plain waves and noise, nothing is recorded. Every guest has a voice that fits the body. */
class Sound {
    /** Null where a browser has no sound, or no more of it to give. */
    private val context: dynamic = js("(function () { try { return new (window.AudioContext || window.webkitAudioContext)() } catch (e) { return null } })()")
    private val out: dynamic = context?.createGain()
    private var hiss: dynamic = null

    var muted = Store[MUTED] != null
        set(value) {
            field = value
            Store[MUTED] = if (value) "1" else null
            if (context != null) out.gain.setTargetAtTime(if (value) 0 else LOUDNESS, context.currentTime, 0.02)
        }

    init {
        if (context != null) prepare()
    }

    private fun prepare() {
        val press = context.createDynamicsCompressor()
        out.gain.value = if (muted) 0 else LOUDNESS
        out.connect(press)
        press.connect(context.destination)
        val rate = context.sampleRate as Int
        hiss = context.createBuffer(1, rate, rate)
        val data = hiss.getChannelData(0)
        for (i in 0 until rate) data[i] = Random.nextDouble() * 2 - 1
        // Browsers keep quiet until the visitor does something.
        for (e in listOf("pointerdown", "keydown")) window.addEventListener(e, { context.resume() })
    }

    /** A game without a sound is still a game. Before the first click nothing may sound, and it shouldn't all come at once later. */
    private inline fun safely(play: () -> Unit) {
        if (context == null || context.state != "running") return
        try {
            play()
        } catch (_: Throwable) {
            // Then this one isn't heard.
        }
    }

    private inline fun made(node: dynamic, set: (dynamic) -> Unit): dynamic {
        set(node)
        return node
    }

    private val now get() = context.currentTime as Double

    private fun hertz(key: Double) = 440 * 2.0.pow((key - 69) / 12)

    /** The note of a guest: tall is deep, small is high. */
    private fun key(look: Look) = CHOIR.minBy { abs(it - (90 - look.height * 0.165)) }.toDouble()

    private fun gain(into: dynamic = out): dynamic = made(context.createGain()) { it.gain.value = 0; it.connect(into) }

    /** Loud between [at] and [at] + [long], with soft ends. */
    private fun swell(at: Double, long: Double, loud: Double, soft: Double = 0.01): dynamic = made(gain()) {
        it.gain.setValueAtTime(0, at)
        it.gain.linearRampToValueAtTime(loud, at + soft)
        it.gain.setValueAtTime(loud, maxOf(at + soft, at + long * 0.55))
        it.gain.linearRampToValueAtTime(0, at + long)
    }

    private fun filter(type: String, pitch: Double, q: Double, into: dynamic): dynamic = made(context.createBiquadFilter()) {
        it.type = type
        it.frequency.value = pitch
        it.Q.value = q
        it.connect(into)
    }

    private fun wave(type: String, pitch: Double, at: Double, long: Double, into: dynamic): dynamic = made(context.createOscillator()) {
        it.type = type
        it.frequency.setValueAtTime(pitch, at)
        it.connect(into)
        it.start(at)
        it.stop(at + long + 0.05)
    }

    private fun air(at: Double, long: Double, loud: Double, from: Double, to: Double, q: Double = 1.0, soft: Double = 0.005) {
        val source = context.createBufferSource()
        source.buffer = hiss
        source.loop = true
        val band = filter("bandpass", from, q, swell(at, long, loud, soft))
        band.frequency.setValueAtTime(from, at)
        band.frequency.exponentialRampToValueAtTime(to, at + long)
        source.connect(band)
        source.start(at, Random.nextDouble())
        source.stop(at + long + 0.05)
    }

    private class Vowel(val a: Double, val b: Double, val c: Double)

    private val ee = Vowel(300.0, 2300.0, 3000.0)
    private val ah = Vowel(760.0, 1250.0, 2550.0)
    private val oh = Vowel(480.0, 900.0, 2500.0)
    private val uh = Vowel(560.0, 1100.0, 2450.0)

    /** The three hollows of a mouth that says a vowel. Gives back where the voice goes in. */
    private fun mouth(vowel: Vowel, size: Double, into: dynamic): dynamic {
        val throat = context.createGain()
        for ((f, q, g) in listOf(Triple(vowel.a, 6.0, 1.0), Triple(vowel.b, 11.0, 0.7), Triple(vowel.c, 12.0, 0.4))) {
            val level = context.createGain()
            level.gain.value = g
            level.connect(into)
            throat.connect(filter("bandpass", f * size, q, level))
        }
        return throat
    }

    private fun size(look: Look) = 1.28 - look.height * 0.0014

    private fun say(look: Look, vowel: Vowel, at: Double, long: Double, loud: Double, from: Double, to: Double) {
        val o = wave("sawtooth", hertz(key(look) + from), at, long, mouth(vowel, size(look), swell(at, long, loud, 0.03)))
        o.frequency.exponentialRampToValueAtTime(hertz(key(look) + to), at + long)
    }

    fun shutter() = safely {
        val t = now
        air(t, 0.03, 0.9, 2600.0, 1800.0, 1.2, 0.001)
        air(t + 0.07, 0.05, 0.7, 1500.0, 900.0, 1.2, 0.001)
        air(t + 0.02, 0.35, 0.12, 5000.0, 8000.0, 0.7, 0.02)
    }

    /** What somebody is up to while the photographer waits. */
    fun noise(kind: Noise, look: Look, loud: Double) = safely {
        val t = now
        when (kind) {
            Noise.AH -> say(look, ah, t, 0.32, 0.5 * loud, 0.0, 3.0)
            Noise.AAH -> say(look, ah, t, 0.62, 0.7 * loud, 2.0, 9.0)
            Noise.WAH -> {
                say(look, ah, t, 1.1, 0.9 * loud, 10.0, 6.0)
                say(look, ah, t, 1.1, 0.5 * loud, 10.4, 5.5)
            }
            Noise.CHOO -> {
                air(t, 0.34, 1.0 * loud, 2400.0, 900.0, 0.6)
                say(look, oh, t + 0.03, 0.26, 0.8 * loud, 5.0, -5.0)
            }
            Noise.POP -> {
                air(t, 0.05, 1.0 * loud, 1800.0, 700.0, 0.8, 0.001)
                wave("sine", 620.0, t, 0.08, swell(t, 0.08, 0.6 * loud, 0.001)).frequency.exponentialRampToValueAtTime(140, t + 0.07)
            }
            Noise.BOING -> wave("triangle", hertz(key(look) - 5), t, 0.2, swell(t, 0.2, 0.16 * loud)).frequency.exponentialRampToValueAtTime(hertz(key(look) + 6), t + 0.18)
            Noise.YAWN -> say(look, oh, t, 1.7, 0.34 * loud, 5.0, -6.0)
            Noise.BABBLE -> say(look, listOf(ah, oh, uh, ee)[Random.nextInt(4)], t, 0.13, 0.26 * loud, Random.nextDouble(-2.0, 4.0), Random.nextDouble(-3.0, 2.0))
            Noise.SNORE -> {
                air(t, 0.5, 0.35 * loud, 320.0, 520.0, 3.0, 0.15)
                air(t + 0.7, 0.4, 0.12 * loud, 1900.0, 1300.0, 5.0, 0.1)
            }
            // Everybody has a note of their own, so a whole group is a chord.
            Noise.CHEESE -> {
                air(t, 0.07, 0.4 * loud, 3200.0, 5200.0, 0.8)
                say(look, ee, t + 0.04, 0.42, 0.9 * loud, -2.0, 0.0)
            }
            Noise.HA -> { air(t, 0.05, 0.12 * loud, 1800.0, 1400.0, 1.0); say(look, ah, t + 0.02, 0.11, 0.3 * loud, 5.0, 2.0) }
            Noise.HM -> say(look, uh, t, 0.3, 0.3 * loud, -7.0, -9.0)
            Noise.BLEH -> say(look, uh, t, 0.45, 0.3 * loud, 1.0, -4.0)
        }
    }

    /** The pigeon comes or goes, and has something to say about it. */
    fun wings() = safely {
        val t = now
        for (i in 0..4) air(t + i * 0.075, 0.05, 0.35, 900.0, 500.0, 0.8)
        for (i in 0..1) wave("sine", 420.0, t + 0.1 + i * 0.26, 0.22, swell(t + 0.1 + i * 0.26, 0.22, 0.2, 0.05)).frequency.linearRampToValueAtTime(350, t + 0.32 + i * 0.26)
    }

    /** A bulb gives up. */
    fun bulb() = safely {
        val t = now
        air(t, 0.02, 0.6, 3200.0, 2200.0, 1.5, 0.001)
        wave("square", 118.0, t, 0.12, swell(t, 0.12, 0.06))
    }

    /** That wasn't enough, or not needed. */
    fun nudge(look: Look) = safely { say(look, uh, now, 0.09, 0.6, 3.0, 5.0) }

    /** The camera likes one face more, and says so a bit higher each time. */
    fun focus(n: Int) = safely { pluck(listOf(76, 79, 83, 86, 88, 91, 95)[n.coerceIn(0, 6)], now, 0.16) }

    /** From sobbing to giggling. */
    fun tickle(look: Look, part: Double) = safely {
        say(look, if (part < 0.4) uh else ee, now, 0.1, 0.8, 4.0 + 8 * part, 8.0 + 8 * part)
        pluck((72 + 14 * part).toInt(), now, 0.16)
    }

    /** What was that for? */
    fun hey(look: Look) = safely {
        say(look, uh, now, 0.1, 0.9, 4.0, 5.0)
        say(look, ee, now + 0.09, 0.3, 1.0, 5.0, -4.0)
    }

    /** Right on the head. */
    fun bonk() = safely {
        val t = now
        wave("sine", 520.0, t, 0.16, swell(t, 0.16, 0.7, 0.002)).frequency.exponentialRampToValueAtTime(150, t + 0.14)
        air(t, 0.03, 0.7, 1200.0, 600.0, 1.0, 0.001)
    }

    /** So many seconds left. */
    fun beep(left: Int) = safely { if (left < 4) pluck(if (left == 1) 84 else 77, now, 0.3) else pluck(65, now, 0.12) }

    /** Nobody can have seen that coming. */
    fun boo() = safely {
        val t = now
        val o = wave("sine", 420.0, t, 1.0, swell(t, 1.0, 0.24, 0.2))
        o.frequency.linearRampToValueAtTime(640, t + 0.4)
        o.frequency.linearRampToValueAtTime(330, t + 1.0)
        wave("sine", 6.0, t, 1.0, made(context.createGain()) { it.gain.value = 22; it.connect(o.frequency) })
    }

    private fun pluck(key: Int, at: Double, loud: Double = 0.3) {
        wave("triangle", hertz(key.toDouble()), at, 0.4, swell(at, 0.4, loud, 0.003))
        wave("sine", hertz(key + 12.0), at, 0.2, swell(at, 0.2, loud * 0.4, 0.002))
    }

    /** The camera moves in on somebody. */
    fun oops() = safely {
        val t = now
        for ((i, k) in listOf(58, 57, 56, 55).withIndex()) {
            val long = if (i == 3) 0.55 else 0.16
            val o = wave("sawtooth", hertz(k - 12.0), t + i * 0.17, long, filter("lowpass", 900.0, 3.0, swell(t + i * 0.17, long, 0.34, 0.02)))
            if (i == 3) o.frequency.linearRampToValueAtTime(hertz(k - 13.5), t + i * 0.17 + long)
        }
    }

    fun squeak() = safely {
        val t = now
        for (i in 0..2) wave("sine", 1500.0 + i * 130, t + i * 0.09, 0.08, swell(t + i * 0.09, 0.08, 0.07, 0.01)).frequency.linearRampToValueAtTime(1900.0 + i * 130, t + i * 0.09 + 0.08)
    }

    fun star(n: Int) = safely { pluck(listOf(72, 74, 76, 79, 81, 84, 86, 88)[n % 8], now, 0.2) }

    /** Everybody is happy. */
    fun hooray(group: Group) = safely {
        val t = now
        for ((i, k) in listOf(60, 64, 67, 72).withIndex()) pluck(k, t + i * 0.08, 0.34)
        for (k in listOf(64, 67, 72, 76)) pluck(k, t + 0.36, 0.26)
        for (g in group.guests) say(g.look, ah, t + 0.36 + g.who.beat * 0.12, 0.6, 1.2 / (group.guests.size + 3), 4.0, -1.0)
    }

    /** Somebody can't believe their own courage. */
    fun giggle(look: Look) = safely { for (i in 0..3) say(look, ee, now + i * 0.1, 0.08, 0.6, 9.0 - i, 6.0 - i) }

    fun slide() = safely { air(now, 0.28, 0.25, 700.0, 2600.0, 0.8, 0.08) }

    /** A new guest says hello. */
    fun hello(look: Look) = safely {
        say(look, uh, now, 0.16, 0.5, 0.0, 1.0)
        say(look, oh, now + 0.17, 0.42, 0.6, 5.0, 1.0)
    }

    /** The album. */
    fun tune() = safely {
        val t = now
        for ((i, k) in listOf(60, 67, 64, 67, 65, 69, 67, 71, 72, 0, 67, 0, 72).withIndex()) if (k > 0) pluck(k, t + i * 0.15, 0.24)
    }
}
