package blink

import kotlin.math.abs
import kotlin.math.min

/**
 * A QR code (ISO/IEC 18004), so that a round can leave the booth on a phone, and the booth itself needs no network.
 * Text is cut into stretches of plain bytes and stretches of the denser capital-letter alphabet.
 */
class QrCode private constructor(val version: Int, private val level: Level, data: ByteArray) {
    /** How much damage a code can take. [LOW] about 7%, [MEDIUM] about 15%. */
    enum class Level(internal val sign: Int) { LOW(1), MEDIUM(0) }

    val size = version * 4 + 17
    private val dark = Array(size) { BooleanArray(size) }
    private val fixed = Array(size) { BooleanArray(size) }

    operator fun get(x: Int, y: Int) = dark[y][x]

    init {
        drawFixed()
        drawData(withCorrection(data))
        // The standard's own rule: use whichever of the eight masks looks least like a pattern.
        val best = (0..7).minBy {
            mask(it)
            drawFormat(it)
            penalty().also { _ -> mask(it) }
        }
        mask(best)
        drawFormat(best)
    }

    private fun set(x: Int, y: Int, on: Boolean) {
        dark[y][x] = on
        fixed[y][x] = true
    }

    private fun drawFixed() {
        for (i in 0 until size) {
            set(6, i, i % 2 == 0)
            set(i, 6, i % 2 == 0)
        }
        for ((cx, cy) in listOf(3 to 3, size - 4 to 3, 3 to size - 4)) {
            for (dy in -4..4) for (dx in -4..4) {
                val far = maxOf(abs(dx), abs(dy))
                if (cx + dx in 0 until size && cy + dy in 0 until size) set(cx + dx, cy + dy, far != 2 && far != 4)
            }
        }
        val centers = alignment()
        for ((i, cx) in centers.withIndex()) for ((j, cy) in centers.withIndex()) {
            val last = centers.lastIndex
            if ((i == 0 && j == 0) || (i == 0 && j == last) || (i == last && j == 0)) continue
            for (dy in -2..2) for (dx in -2..2) set(cx + dx, cy + dy, maxOf(abs(dx), abs(dy)) != 1)
        }
        drawFormat(0)
        if (version >= 7) {
            var rest = version
            repeat(12) { rest = (rest shl 1) xor ((rest ushr 11) * 0x1F25) }
            val bits = (version shl 12) or rest
            for (i in 0 until 18) {
                val on = (bits ushr i) and 1 != 0
                set(size - 11 + i % 3, i / 3, on)
                set(i / 3, size - 11 + i % 3, on)
            }
        }
    }

    private fun alignment(): List<Int> {
        if (version == 1) return emptyList()
        val count = version / 7 + 2
        val step = if (version == 32) 26 else (version * 4 + count * 2 + 1) / (count * 2 - 2) * 2
        return listOf(6) + List(count - 1) { size - 7 - it * step }.reversed()
    }

    private fun drawFormat(mask: Int) {
        val data = (level.sign shl 3) or mask
        var rest = data
        repeat(10) { rest = (rest shl 1) xor ((rest ushr 9) * 0x537) }
        val bits = ((data shl 10) or rest) xor 0x5412
        fun bit(i: Int) = (bits ushr i) and 1 != 0
        for (i in 0..5) set(8, i, bit(i))
        set(8, 7, bit(6))
        set(8, 8, bit(7))
        set(7, 8, bit(8))
        for (i in 9..14) set(14 - i, 8, bit(i))
        for (i in 0..7) set(size - 1 - i, 8, bit(i))
        for (i in 8..14) set(8, size - 15 + i, bit(i))
        set(8, size - 8, true)
    }

    private fun drawData(bytes: ByteArray) {
        var i = 0
        var right = size - 1
        while (right >= 1) {
            if (right == 6) right = 5
            for (step in 0 until size) for (j in 0..1) {
                val x = right - j
                val y = if ((right + 1) and 2 == 0) size - 1 - step else step
                if (fixed[y][x] || i >= bytes.size * 8) continue
                dark[y][x] = (bytes[i / 8].toInt() ushr (7 - i % 8)) and 1 != 0
                i++
            }
            right -= 2
        }
    }

    private fun mask(mask: Int) {
        for (y in 0 until size) for (x in 0 until size) {
            val flip = when (mask) {
                0 -> (x + y) % 2
                1 -> y % 2
                2 -> x % 3
                3 -> (x + y) % 3
                4 -> (x / 3 + y / 2) % 2
                5 -> x * y % 2 + x * y % 3
                6 -> (x * y % 2 + x * y % 3) % 2
                else -> ((x + y) % 2 + x * y % 3) % 2
            } == 0
            if (flip && !fixed[y][x]) dark[y][x] = !dark[y][x]
        }
    }

    private fun penalty(): Int {
        var sum = 0
        for (turn in 0..1) for (a in 0 until size) {
            fun cell(b: Int) = if (turn == 0) dark[a][b] else dark[b][a]
            var run = 0
            for (b in 0 until size) {
                run = if (b > 0 && cell(b) == cell(b - 1)) run + 1 else 1
                if (run == 5) sum += 3 else if (run > 5) sum++
            }
            // Anything that could pass for a corner square.
            for (b in 0..size - 7) {
                if (!FINDER.indices.all { cell(b + it) == FINDER[it] }) continue
                fun light(from: Int) = (from until from + 4).all { it !in 0 until size || !cell(it) }
                if (light(b - 4) || light(b + 7)) sum += 40
            }
        }
        for (y in 0 until size - 1) for (x in 0 until size - 1) {
            if (dark[y][x] == dark[y][x + 1] && dark[y][x] == dark[y + 1][x] && dark[y][x] == dark[y + 1][x + 1]) sum += 3
        }
        val share = dark.sumOf { row -> row.count { it } } * 20 - size * size * 10
        return sum + abs(share) / (size * size) * 10
    }

    /** Cuts the data into blocks, gives each its check bytes and deals them all out in turn. */
    private fun withCorrection(data: ByteArray): ByteArray {
        val blocks = BLOCKS.getValue(level)[version]
        val check = CHECKS.getValue(level)[version]
        val total = room(version) / 8
        val short = total / blocks - check
        val long = total % blocks
        val divisor = divisor(check)
        var at = 0
        val parts = List(blocks) { b ->
            val length = short + if (b >= blocks - long) 1 else 0
            data.copyOfRange(at, at + length).also { at += length }
        }
        val checks = parts.map { remainder(it, divisor) }
        val out = mutableListOf<Byte>()
        for (i in 0..short) for (p in parts) if (i < p.size) out += p[i]
        for (i in 0 until check) for (c in checks) out += c[i]
        return out.toByteArray()
    }

    companion object {
        private const val DENSE = "0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZ $%*+-./:"
        private val FINDER = booleanArrayOf(true, false, true, true, true, false, true)
        private val CHECKS = mapOf(
            Level.LOW to intArrayOf(0, 7, 10, 15, 20, 26, 18, 20, 24, 30, 18, 20, 24, 26, 30, 22, 24, 28, 30, 28, 28, 28, 28, 30, 30, 26, 28, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30),
            Level.MEDIUM to intArrayOf(0, 10, 16, 26, 18, 24, 16, 18, 22, 22, 26, 30, 22, 22, 24, 24, 28, 28, 26, 26, 26, 26, 28, 28, 28, 28, 28, 28, 28, 28, 28, 28, 28, 28, 28, 28, 28, 28, 28, 28, 28),
        )
        private val BLOCKS = mapOf(
            Level.LOW to intArrayOf(0, 1, 1, 1, 1, 1, 2, 2, 2, 2, 4, 4, 4, 4, 4, 6, 6, 6, 6, 7, 8, 8, 9, 9, 10, 12, 12, 12, 13, 14, 15, 16, 17, 18, 19, 19, 20, 21, 22, 24, 25),
            Level.MEDIUM to intArrayOf(0, 1, 1, 1, 2, 2, 4, 4, 4, 5, 5, 5, 8, 9, 9, 10, 10, 11, 13, 14, 16, 17, 17, 18, 20, 21, 23, 25, 26, 28, 29, 31, 33, 35, 37, 38, 40, 43, 45, 47, 49),
        )

        /** How many bits of data and checks fit in a version. */
        private fun room(version: Int): Int {
            var bits = (16 * version + 128) * version + 64
            if (version >= 2) {
                val count = version / 7 + 2
                bits -= (25 * count - 10) * count - 55
                if (version >= 7) bits -= 36
            }
            return bits
        }

        private fun capacity(version: Int, level: Level) =
            (room(version) / 8 - CHECKS.getValue(level)[version] * BLOCKS.getValue(level)[version]) * 8

        /** The smallest code that holds [text]. Null if none does. */
        fun of(text: String, level: Level = Level.MEDIUM): QrCode? {
            for (version in 1..40) {
                val bits = pack(text, version)
                val most = capacity(version, level)
                if (bits.size > most) continue
                bits.put(0, min(4, most - bits.size))
                bits.put(0, (8 - bits.size % 8) % 8)
                var pad = 0xEC
                while (bits.size < most) {
                    bits.put(pad, 8)
                    pad = pad xor 0xEC xor 0x11
                }
                return QrCode(version, level, bits.toBytes())
            }
            return null
        }

        private fun pack(text: String, version: Int) = BitWriter().apply {
            var at = 0
            while (at < text.length) {
                val dense = denseFrom(text, at)
                if (dense >= WORTH_IT) {
                    put(2, 4)
                    put(dense, if (version < 10) 9 else if (version < 27) 11 else 13)
                    for (pair in text.substring(at, at + dense).chunked(2)) {
                        if (pair.length == 2) put(DENSE.indexOf(pair[0]) * 45 + DENSE.indexOf(pair[1]), 11) else put(DENSE.indexOf(pair[0]), 6)
                    }
                    at += dense
                } else {
                    var end = at
                    while (end < text.length && denseFrom(text, end) < WORTH_IT) end++
                    val bytes = text.substring(at, end).encodeToByteArray()
                    put(4, 4)
                    put(bytes.size, if (version < 10) 8 else 16)
                    for (b in bytes) put(b.toInt() and 0xFF, 8)
                    at = end
                }
            }
        }

        /** Shorter stretches of the dense alphabet cost more to announce than they save. */
        private const val WORTH_IT = 16

        private fun denseFrom(text: String, from: Int): Int {
            var end = from
            while (end < text.length && text[end] in DENSE) end++
            return end - from
        }

        private fun times(x: Int, y: Int): Int {
            var z = 0
            for (i in 7 downTo 0) {
                z = (z shl 1) xor ((z ushr 7) * 0x11D)
                z = z xor ((y ushr i) and 1) * x
            }
            return z
        }

        private fun divisor(degree: Int): IntArray {
            val result = IntArray(degree)
            result[degree - 1] = 1
            var root = 1
            repeat(degree) {
                for (j in result.indices) {
                    result[j] = times(result[j], root)
                    if (j + 1 < result.size) result[j] = result[j] xor result[j + 1]
                }
                root = times(root, 2)
            }
            return result
        }

        private fun remainder(data: ByteArray, divisor: IntArray): ByteArray {
            val rest = IntArray(divisor.size)
            for (b in data) {
                val factor = (b.toInt() and 0xFF) xor rest[0]
                rest.copyInto(rest, 0, 1)
                rest[rest.lastIndex] = 0
                for (i in rest.indices) rest[i] = rest[i] xor times(divisor[i], factor)
            }
            return ByteArray(rest.size) { rest[it].toByte() }
        }
    }
}
