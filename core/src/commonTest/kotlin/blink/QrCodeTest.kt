package blink

import kotlin.test.*

/** Reads the drawn code back the way a phone does, without looking at how it was written. */
class QrCodeTest {
    /** For level M and versions 1 to 20, from the standard: how many blocks there are, and how many words of data are in the short ones. */
    private val blocks = listOf(
        1 to 16, 1 to 28, 1 to 44, 2 to 32, 2 to 43, 4 to 27, 4 to 31, 4 to 38, 5 to 36, 5 to 43,
        5 to 50, 8 to 36, 9 to 37, 9 to 40, 10 to 41, 10 to 45, 11 to 46, 13 to 43, 14 to 44, 16 to 41,
    )

    private fun mask(k: Int, x: Int, y: Int) = when (k) {
        0 -> (x + y) % 2
        1 -> y % 2
        2 -> x % 3
        3 -> (x + y) % 3
        4 -> (y / 2 + x / 3) % 2
        5 -> x * y % 2 + x * y % 3
        6 -> (x * y % 2 + x * y % 3) % 2
        else -> ((x + y) % 2 + x * y % 3) % 2
    } == 0

    /** Everything that is no data: corners, lines, the small squares, and what the code says about itself. */
    private fun fixed(version: Int, x: Int, y: Int): Boolean {
        val n = version * 4 + 17
        if (x < 9 && y < 9 || x < 9 && y >= n - 8 || x >= n - 8 && y < 9 || x == 6 || y == 6) return true
        if (version >= 7 && (x < 6 && y >= n - 11 || y < 6 && x >= n - 11)) return true
        if (version == 1) return false
        val count = version / 7 + 2
        val step = (version * 8 + count * 3 + 5) / (count * 4 - 4) * 2
        val lines = listOf(6) + List(count - 1) { n - 7 - (count - 2 - it) * step }
        return lines.any { cx -> lines.any { cy -> x in cx - 2..cx + 2 && y in cy - 2..cy + 2 && !(cx == 6 && cy == 6 || cx == 6 && cy == n - 7 || cx == n - 7 && cy == 6) } }
    }

    private fun read(code: QrCode): String {
        val n = code.size
        // Next to the first corner: the level and the mask, behind a pattern of their own.
        val sign = (0..5).fold(0) { bits, x -> bits shl 1 or if (code[x, 8]) 1 else 0 } xor 0b101010
        assertEquals(0, sign shr 4, "level M")
        val mask = sign shr 1 and 7
        val bits = mutableListOf<Boolean>()
        var up = true
        for (right in generateSequence(n - 1) { if (it == 8) 5 else it - 2 }.takeWhile { it > 0 }) {
            for (i in 0 until n) for (x in listOf(right, right - 1)) {
                val y = if (up) n - 1 - i else i
                if (!fixed(code.version, x, y)) bits += code[x, y] != mask(mask, x, y)
            }
            up = !up
        }
        val words = bits.chunked(8).filter { it.size == 8 }.map { w -> w.fold(0) { a, b -> a shl 1 or if (b) 1 else 0 } }
        val (count, short) = blocks[code.version - 1]
        // Long blocks have one more word of data, and they come last.
        val spare = words.size % count
        val data = List(count) { b -> List(short) { words[it * count + b] } + if (b >= count - spare) listOf(words[short * count + b - (count - spare)]) else emptyList() }.flatten()
        val stream = data.flatMap { w -> (7 downTo 0).map { w shr it and 1 } }
        var at = 0
        fun take(k: Int) = (0 until k).fold(0) { a, _ -> a shl 1 or stream[at++] }
        val letters = "0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZ $%*+-./:"
        val text = StringBuilder()
        while (at + 4 <= stream.size) when (take(4)) {
            0 -> break
            4 -> text.append(ByteArray(take(if (code.version < 10) 8 else 16)) { take(8).toByte() }.decodeToString())
            2 -> {
                val size = take(if (code.version < 10) 9 else 11)
                repeat(size / 2) { take(11).let { text.append(letters[it / 45]).append(letters[it % 45]) } }
                if (size % 2 == 1) text.append(letters[take(6)])
            }
            else -> fail("an unknown kind of text")
        }
        return text.toString()
    }

    @Test
    fun aPhoneReadsWhatWasWritten() {
        for (seed in 1..8) {
            val group = List(7) { cast(seed, it) }.mapIndexed { n, g -> Print(n, g, Shot(90 + n, g.guests.map { 40 })) }
            val link = "https://jacobdackman.github.io/nobody-blink/#" + Round.of(seed, listOf(1, 2, 3), group.take(seed), 4711 + seed, "Finals".take(seed)).encode()
            assertEquals(link, read(assertNotNull(QrCode.of(link))))
        }
        assertEquals("HELLO 42", read(assertNotNull(QrCode.of("HELLO 42"))))
    }
}
