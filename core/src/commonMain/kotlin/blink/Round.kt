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

    fun face(guest: Int) = if (guest == faces) bombFace(shot) else group.face(guest, shot.at, shot.from, shot.bomb)
}

/**
 * A finished round, small enough for a QR code. It has no picture in it, only when the shutter closed: every face in every
 * picture comes back from the numbers.
 */
class Round(
    val seed: Int,
    val visitors: List<Int>,
    /** The best picture of each group. */
    val kept: List<Shot>,
    /** The picture with the worst face of all, by group. None if every picture was perfect. */
    val blooper: Pair<Int, Shot>?,
    /** How many pictures it took. */
    val used: Int,
    /** The guest that the player became. */
    val me: Int,
) {
    private val groups by lazy { cast(seed, visitors) }
    val prints by lazy { kept.mapIndexed { n, shot -> Print(n, groups[n], shot) } }
    val worst by lazy { blooper?.let { (n, shot) -> Print(n, groups[n], shot) } }
    val good get() = prints.sumOf { it.good }
    val faces get() = prints.sumOf { it.faces }

    fun encode(): String {
        val out = BitWriter()
        out.put(VERSION, 4)
        out.put(seed, 20)
        out.put(me, 24)
        out.put(used, 5)
        out.put(visitors.size, 4)
        for (v in visitors) out.put(v, 24)
        for (shot in kept) put(out, shot)
        out.put(if (blooper == null) 0 else 1, 1)
        blooper?.let { (n, shot) ->
            out.put(n, 3)
            put(out, shot)
        }
        val bytes = out.toBytes()
        val text = Text41.encode(bytes + checksum(bytes))
        return if (text.last().isLetterOrDigit()) text else text + END
    }

    private fun put(out: BitWriter, shot: Shot) {
        out.put(shot.from, TICK_BITS)
        out.put(shot.at - shot.from, HOLD_BITS)
        out.put(shot.bomb, BOMB_BITS)
    }

    companion object {
        private const val VERSION = 1
        private const val END = 'Z'
        const val TICK_BITS = 14
        const val HOLD_BITS = 9
        private const val BOMB_BITS = 6
        const val GROUPS = 6

        /** The best picture of each group, the worst face, and how many pictures it took. */
        fun of(seed: Int, visitors: List<Int>, prints: List<Print>, me: Int): Round {
            val kept = prints.groupBy { it.number }.toList().sortedBy { it.first }.map { (_, all) -> all.maxWith(compareBy({ it.good }, { !it.shot.bombed })).shot }
            val worst = prints.filter { it.worst != null }.minByOrNull { it.flaws[it.worst!!]!!.ordinal }
            return Round(seed, visitors, kept, worst?.let { it.number to it.shot }, prints.size, me)
        }

        /** Reads a round back. Null if the text isn't one, or was damaged on the way. */
        fun decode(text: String): Round? = whole(text) ?: if (text.endsWith(END)) whole(text.dropLast(1)) else null

        private fun whole(text: String): Round? {
            val all = Text41.decode(text) ?: return null
            if (all.size < 5) return null
            val bytes = all.copyOf(all.size - 2)
            if (!(bytes + checksum(bytes)).contentEquals(all)) return null
            return try {
                read(BitReader(bytes))
            } catch (_: IllegalArgumentException) {
                null
            }
        }

        private fun read(bits: BitReader): Round {
            fun shot() = bits.take(TICK_BITS).let { Shot(it, it + bits.take(HOLD_BITS), bits.take(BOMB_BITS)) }
            require(bits.take(4) == VERSION)
            val seed = bits.take(20)
            val me = bits.take(24)
            val used = bits.take(5)
            val visitors = List(bits.take(4)) { bits.take(24) }
            val kept = List(GROUPS) { shot() }
            val blooper = if (bits.take(1) == 1) bits.take(3).also { require(it < GROUPS) } to shot() else null
            return Round(seed, visitors, kept, blooper, used, me)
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
