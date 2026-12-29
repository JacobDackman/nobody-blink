package blink

/** Writes whole numbers bit by bit, highest bit first. */
class BitWriter {
    private val bits = mutableListOf<Boolean>()
    val size get() = bits.size

    fun put(value: Int, width: Int) {
        for (i in width - 1 downTo 0) bits += (value shr i) and 1 == 1
    }

    /** The bits as bytes, with zeros to fill the last. */
    fun toBytes() = ByteArray((bits.size + 7) / 8) { b ->
        (0..7).fold(0) { byte, i -> byte * 2 + if (bits.getOrElse(b * 8 + i) { false }) 1 else 0 }.toByte()
    }
}

class BitReader(private val bytes: ByteArray) {
    private var at = 0

    fun take(width: Int): Int {
        require(at + width <= bytes.size * 8) { "ran out of bits" }
        var value = 0
        repeat(width) {
            value = value * 2 + ((bytes[at / 8].toInt() shr (7 - at % 8)) and 1)
            at++
        }
        return value
    }
}
