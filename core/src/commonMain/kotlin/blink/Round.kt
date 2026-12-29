package blink

/** A picture of a group. */
class Print(val number: Int, val group: Group, val shot: Shot) {
    /** What is wrong with each guest, and at the end with the photobomber, if there is one. */
    val flaws = group.flaws(shot) + if (shot.bombed) listOf(Flaw.BOMB) else emptyList()
    val good = flaws.count { it == null }
    val faces get() = group.guests.size
    val perfect = good == flaws.size

    /** One for every good face, and all of them twice if there are no others. */
    val stars get() = if (!perfect) good else bonus + if (group.giant) 10 else good * 2

    /** A star for every second that was left, except in the first picture, which starts when the player does. */
    val bonus get() = if (!perfect || number == 0) 0 else ((ARRIVAL + group.time - shot.at) / SECOND).coerceAtLeast(0)

    /** Only pictures that have nothing wrong with them are haunted. */
    val haunted get() = perfect && group.twist == Twist.GHOST

    /** The guest whose face is the funniest thing in the picture. */
    val worst = flaws.indices.filter { flaws[it] != null }.minByOrNull { flaws[it]!!.rank }

    /** The last one of a film, and nobody blinked. */
    val crown get() = perfect && number == FILM - 1

    fun face(guest: Int) = if (guest == faces) bombFace(shot) else group.face(guest, shot)
}

/** So many perfect pictures one after the other are worth extra stars. */
const val STREAK = 3

/** The extra stars for the [row]th perfect picture in a row. */
fun gift(row: Int) = if (row > 0 && row % STREAK == 0) minOf(5 * row / STREAK, 20) else 0

/** All stars of a round. */
fun total(prints: List<Print>): Int {
    var row = 0
    return prints.sumOf { row = if (it.perfect) row + 1 else 0; it.stars + gift(row) }
}

/**
 * A finished round, small enough for a QR code. It has no picture in it, only when the shutter closed: every face in every
 * picture comes back from the numbers.
 */
class Round(
    val seed: Int,
    val visitors: List<Int>,
    /** All stars, with those for fast pictures and for several in a row. */
    val score: Int,
    /** The best of the perfect ones, by number. */
    val kept: List<Pair<Int, Shot>>,
    /** The picture with the worst face of all. None if there was no such thing. */
    val blooper: Pair<Int, Shot>?,
    /** The guest that the player became. */
    val me: Int,
    /** What the event is called, and what color its team wears. */
    val event: String = "",
    val team: Shirt? = null,
) {
    private fun print(what: Pair<Int, Shot>) = what.let { (n, shot) -> Print(n, cast(seed, n, visitors, team), shot) }
    val prints by lazy { kept.map(::print) }
    val worst by lazy { blooper?.let(::print) }

    /** The large one: the last picture of a whole film if it went well, and otherwise the funniest that went wrong. */
    val cover get() = prints.lastOrNull { it.crown } ?: worst ?: prints.lastOrNull()

    /** The small ones. */
    val others get() = (prints + listOfNotNull(worst)).filter { it !== cover }.sortedBy { it.number }

    fun encode(): String {
        val out = BitWriter()
        out.put(VERSION, 4)
        out.put(seed, 20)
        out.put(me, 24)
        out.put(score, SCORE_BITS)
        out.put(visitors.size, 3)
        for (v in visitors) out.put(v, 24)
        out.put(kept.size, 3)
        for (one in kept) put(out, one)
        out.put(if (blooper == null) 0 else 1, 1)
        blooper?.let { put(out, it) }
        out.put(if (team == null) 0 else team.ordinal + 1, 3)
        val name = event.encodeToByteArray()
        out.put(name.size, NAME_BITS)
        for (b in name) out.put(b.toInt() and 0xFF, 8)
        val bytes = out.toBytes()
        val text = Text41.encode(bytes + checksum(bytes))
        return if (text.last().isLetterOrDigit()) text else text + END
    }

    private fun put(out: BitWriter, what: Pair<Int, Shot>) = what.let { (n, shot) ->
        out.put(n, NUMBER_BITS)
        out.put(shot.at, TICK_BITS)
        out.put(shot.pokes.size, 3)
        for ((g, p) in shot.pokes.withIndex()) {
            out.put(p, POKE_BITS)
            out.put(if (g in shot.cross) 1 else 0, 1)
            out.put(if (g in shot.birds) 1 else 0, 1)
        }
        out.put(shot.bomb, BOMB_BITS)
        out.put(shot.place, 3)
    }

    companion object {
        private const val VERSION = 2
        private const val NAME_BITS = 5

        /** As much of the name of an event as fits into a code. */
        fun short(name: String) = generateSequence(name.trim()) { it.dropLast(1) }.first { it.encodeToByteArray().size < 1 shl NAME_BITS }
        private const val END = 'Z'
        const val NUMBER_BITS = 8
        private const val SCORE_BITS = 11
        const val TICK_BITS = 14
        private const val POKE_BITS = 9
        private const val BOMB_BITS = 7

        /** So many small pictures go on the last page. */
        const val KEPT = 6

        /** The ones worth looking at: a ghost, something special, and then those with the most stars. */
        private val BEST = compareBy<Print>({ !it.haunted }, { it.group.special == null }, { -it.stars })

        fun of(seed: Int, visitors: List<Int>, prints: List<Print>, me: Int, event: String = "", team: Shirt? = null): Round {
            val good = prints.filter { it.perfect }
            val worst = prints.filter { it.worst != null }.minByOrNull { it.flaws[it.worst!!]!!.rank }
            // With a last picture that is worth the wall, the worst one is among the small ones.
            val last = good.filter { it.crown }
            val best = (good - last.toSet()).sortedWith(BEST).take(if (last.isEmpty() || worst == null) KEPT else KEPT - 1) + last
            return Round(seed, visitors, total(prints), best.sortedBy { it.number }.map { it.number to it.shot }, worst?.let { it.number to it.shot }, me, short(event), team)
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
            fun one(): Pair<Int, Shot> {
                val n = bits.take(NUMBER_BITS)
                val at = bits.take(TICK_BITS)
                val cross = mutableSetOf<Int>()
                val birds = mutableSetOf<Int>()
                val pokes = List(bits.take(3)) { g ->
                    bits.take(POKE_BITS).also {
                        if (bits.take(1) == 1) cross += g
                        if (bits.take(1) == 1) birds += g
                    }
                }
                return n to Shot(at, pokes, cross, bits.take(BOMB_BITS), birds, bits.take(3).also { require(it < PLACES) })
            }
            require(bits.take(4) == VERSION)
            val seed = bits.take(20)
            val me = bits.take(24)
            val score = bits.take(SCORE_BITS)
            val visitors = List(bits.take(3)) { bits.take(24) }
            val kept = List(bits.take(3)) { one() }
            val blooper = if (bits.take(1) == 1) one() else null
            val team = bits.take(3).let { if (it == 0) null else Shirt.entries[it - 1] }
            val event = ByteArray(bits.take(NAME_BITS)) { bits.take(8).toByte() }.decodeToString()
            return Round(seed, visitors, score, kept, blooper, me, event, team)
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
