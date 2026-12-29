package blink

/** A picture of a group. */
class Print(val number: Int, val group: Group, val shot: Shot) {
    /** What is wrong with each guest, and at the end with the photobomber, if there is one. */
    val flaws = group.flaws(shot) + if (shot.bombed) listOf(Flaw.BOMB) else emptyList()
    val good = flaws.count { it == null }
    val faces get() = group.guests.size
    val perfect = good == flaws.size

    /** The guest whose face is the funniest thing in the picture. */
    val worst = flaws.indices.filter { flaws[it] != null }.minByOrNull { flaws[it]!!.ordinal }

    /** Whether the finger was there as soon as there was something to catch. Whoever waited for a second chance wasn't quick. */
    val quick by lazy { perfect && (shot.from..shot.at).first { group.fine(it, shot.from, 0) } >= shot.at - QUICK }
    val stars get() = if (quick) 2 else if (perfect) 1 else 0

    /** Only pictures that have nothing wrong with them are haunted. */
    val haunted get() = perfect && group.twist == Twist.GHOST

    fun face(guest: Int) = if (guest == faces) bombFace(shot) else group.face(guest, shot.at, shot.from, shot.bomb)
}

/** So many ticks are quick. */
const val QUICK = 26

/**
 * A finished round, small enough for a QR code. It has no picture in it, only when the shutter closed: every face in every
 * picture comes back from the numbers.
 */
class Round(
    val seed: Int,
    val visitors: List<Int>,
    /** One star for every perfect picture, two for a quick one. */
    val score: Int,
    /** The last perfect ones, by number. */
    val kept: List<Pair<Int, Shot>>,
    /** The picture with the worst face of all. None if there was no such thing. */
    val blooper: Pair<Int, Shot>?,
    /** The guest that the player became. */
    val me: Int,
) {
    private fun print(what: Pair<Int, Shot>) = what.let { (n, shot) -> Print(n, cast(seed, n, visitors), shot) }
    val prints by lazy { kept.map(::print) }
    val worst by lazy { blooper?.let(::print) }

    fun encode(): String {
        val out = BitWriter()
        out.put(VERSION, 4)
        out.put(seed, 20)
        out.put(me, 24)
        out.put(score, NUMBER_BITS + 1)
        out.put(visitors.size, 3)
        for (v in visitors) out.put(v, 24)
        out.put(kept.size, 3)
        for (one in kept) put(out, one)
        out.put(if (blooper == null) 0 else 1, 1)
        blooper?.let { put(out, it) }
        val bytes = out.toBytes()
        val text = Text41.encode(bytes + checksum(bytes))
        return if (text.last().isLetterOrDigit()) text else text + END
    }

    private fun put(out: BitWriter, what: Pair<Int, Shot>) = what.let { (n, shot) ->
        out.put(n, NUMBER_BITS)
        out.put(shot.from, TICK_BITS)
        out.put(shot.at - shot.from, HOLD_BITS)
        out.put(shot.bomb, BOMB_BITS)
    }

    companion object {
        private const val VERSION = 1
        private const val END = 'Z'
        const val NUMBER_BITS = 8
        const val TICK_BITS = 14
        const val HOLD_BITS = 9
        private const val BOMB_BITS = 6

        /** So many perfect pictures go on the last page. */
        const val KEPT = 6

        fun of(seed: Int, visitors: List<Int>, prints: List<Print>, me: Int): Round {
            val good = prints.filter { it.perfect }
            val worst = prints.filter { it.worst != null }.minByOrNull { it.flaws[it.worst!!]!!.ordinal }
            return Round(seed, visitors, prints.sumOf { it.stars }, good.takeLast(KEPT).map { it.number to it.shot }, worst?.let { it.number to it.shot }, me)
        }

        /** Reads a round back. Null if the text isn't one, or was damaged on the way. */
        fun decode(text: String): Round? = whole(text) ?: if (text.endsWith(END)) whole(text.dropLast(1)) else null

        private fun whole(text: String): Round? {
            val all = Text41.decode(text) ?: return null
            if (all.size < 8) return null
            val bytes = all.copyOf(all.size - 2)
            if (!(bytes + checksum(bytes)).contentEquals(all)) return null
            return try {
                read(BitReader(bytes))
            } catch (_: IllegalArgumentException) {
                null
            }
        }

        private fun read(bits: BitReader): Round {
            fun one() = bits.take(NUMBER_BITS) to bits.take(TICK_BITS).let { Shot(it, it + bits.take(HOLD_BITS), bits.take(BOMB_BITS)) }
            require(bits.take(4) == VERSION)
            val seed = bits.take(20)
            val me = bits.take(24)
            val score = bits.take(NUMBER_BITS + 1)
            val visitors = List(bits.take(3)) { bits.take(24) }
            val kept = List(bits.take(3)) { one() }
            return Round(seed, visitors, score, kept, if (bits.take(1) == 1) one() else null, me)
        }

        /** CRC-16, which never misses damage that stays within two bytes, and so never a single wrong character. */
        private fun checksum(bytes: ByteArray): ByteArray {
            var crc = 0xFFFF
            for (b in bytes) {
                crc = crc xor ((b.toInt() and 0xFF) shl 8)
                repeat(8) { crc = if (crc and 0x8000 != 0) (crc shl 1) xor 0x1021 else crc shl 1 }
                crc = crc and 0xFFFF
            }
            return byteArrayOf((crc shr 8).toByte(), crc.toByte())
        }
    }
}
