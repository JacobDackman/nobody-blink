package blink

/**
 * Bytes as text for a link: every two bytes make three of the 41 characters below. All of them are safe in the
 * last part of a link, and all are in the QR alphabet that packs two characters into eleven bits, so next to
 * nothing is lost.
 */
object Text41 {
    private const val SIGNS = "0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZ-:*$/"
    private const val BASE = SIGNS.length

    fun encode(bytes: ByteArray) = buildString {
        for (i in bytes.indices step 2) {
            val a = bytes[i].toInt() and 0xFF
            if (i + 1 < bytes.size) digits(a * 256 + (bytes[i + 1].toInt() and 0xFF), 3) else digits(a, 2)
        }
    }

    private fun StringBuilder.digits(value: Int, count: Int) {
        var v = value
        repeat(count) {
            append(SIGNS[v % BASE])
            v /= BASE
        }
    }

    fun decode(text: String): ByteArray? {
        if (text.length % 3 == 1) return null
        val out = mutableListOf<Byte>()
        for (part in text.chunked(3)) {
            val value = part.reversed().fold(0) { v, c -> v * BASE + SIGNS.indexOf(c).also { if (it < 0) return null } }
            if (part.length == 3) {
                if (value > 0xFFFF) return null
                out += (value shr 8).toByte()
            } else if (value > 0xFF) return null
            out += value.toByte()
        }
        return out.toByteArray()
    }
}
