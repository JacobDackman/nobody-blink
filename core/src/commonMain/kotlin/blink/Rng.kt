package blink

/** The same numbers for the same seed on every machine. */
class Rng(seed: Int) {
    private var state = seed * 0x9E3779B1.toInt() xor 0x5F356495

    fun next(): Int {
        state = state xor (state shl 13)
        if (state == 0) state = 1
        state = state xor (state ushr 17)
        state = state xor (state shl 5)
        return state
    }

    /** From 0 up to, but not including, 1. */
    fun unit() = (next() ushr 1) / 2147483648.0

    fun below(n: Int) = (next() ushr 1) % n

    fun between(from: Double, to: Double) = from + (to - from) * unit()

    fun <T> pick(from: List<T>) = from[below(from.size)]

    init {
        repeat(4) { next() }
    }
}
