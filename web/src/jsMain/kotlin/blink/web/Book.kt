package blink.web

import blink.*
import kotlin.js.Date
import kotlin.random.Random
import kotlinx.browser.window

/** Everything that was played on this machine. Kept in the browser, so a booth needs no network. */
class Book {
    class Entry(val day: String, val code: String) {
        // Only once somebody asks: a book may hold a thousand rounds.
        val round by lazy { Round.decode(code) }
    }

    private var entries = load()
    val size get() = entries.size

    init {
        // Another window of the same booth has saved a round.
        window.addEventListener("storage", { if (it.asDynamic().key == KEY) entries = load() })
    }

    /** The name of the event, on the pictures and on the title. */
    var event: String
        get() = Store[EVENT].orEmpty()
        set(value) {
            Store[EVENT] = value.trim().ifEmpty { null }
        }

    /** Opens the staff panel. Without one, anybody who finds the panel may use it. */
    var lock: String
        get() = Store[LOCK].orEmpty()
        set(value) {
            Store[LOCK] = value.trim().ifEmpty { null }
        }

    val today get() = entries.filter { it.day == today() }

    /** The guests that the last players became, the newest first. Until there are eight, the house sends its own. */
    fun visitors(): List<Int> = (entries.asReversed().take(40).mapNotNull { it.round?.me } + HOUSE).distinct().take(CROWD)

    /** Everybody who came today, in the order they came. */
    fun crowd() = today.mapNotNull { it.round?.me }.distinct()

    /** The best of today: more good faces first, then fewer pictures. */
    fun best() = today.mapNotNull { it.round }.sortedWith(compareBy({ -it.good }, { it.used }))

    fun add(round: Round) {
        entries += Entry(today(), round.encode())
        save()
    }

    /** The last player would rather be somebody else. */
    fun change(round: Round) {
        entries = entries.dropLast(1) + Entry(today(), round.encode())
        save()
    }

    fun clear() {
        entries = emptyList()
        save()
    }

    /** Every round as a table, for a prize draw or a recap. */
    fun table() = "day,guest,good faces,of,pictures,code\n" + entries.joinToString("") { e ->
        e.round?.let { "${e.day},${name(it.me)},${it.good},${it.faces},${it.used},${e.code}\n" }.orEmpty()
    }

    private fun save() {
        // The oldest go first if the browser runs out of room.
        while (!Store.put(KEY, entries.joinToString("\n") { "${it.day} ${it.code}" }) && entries.size > 100) entries = entries.drop(entries.size / 10)
    }

    private fun load() = Store[KEY].orEmpty().lines().mapNotNull { line -> line.split(" ").takeIf { it.size == 2 }?.let { Entry(it[0], it[1]) } }

    companion object {
        private const val KEY = "blink.book"
        private const val EVENT = "blink.event"
        private const val LOCK = "blink.lock"
        const val CROWD = 8
        private val HOUSE = List(CROWD) { Rng(2027 + it).below(SEEDS) }

        fun today() = Date().let { d -> "${d.getFullYear()}-${two(d.getMonth() + 1)}-${two(d.getDate())}" }
        private fun two(n: Int) = n.toString().padStart(2, '0')
        fun somebody() = Random.nextInt(SEEDS)
    }
}
