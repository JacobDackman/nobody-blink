package blink.web

import blink.*
import kotlinx.browser.window
import kotlin.js.Date
import kotlin.random.Random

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
            Store[EVENT] = Round.short(value).ifEmpty { null }
        }

    /** The color of the team at this booth. Without one, everybody comes from somewhere else. */
    var team: Shirt?
        get() = Shirt.entries.firstOrNull { it.name == Store[TEAM] }
        set(value) {
            Store[TEAM] = value?.name
        }

    /** Opens the staff panel. Without one, anybody who finds the panel may use it. */
    var lock: String
        get() = Store[LOCK].orEmpty()
        set(value) {
            Store[LOCK] = value.trim().ifEmpty { null }
        }

    val today get() = entries.filter { it.day == today() }

    /** The guest that the last player became, some of those before, and until there are enough, people nobody has ever seen. */
    fun visitors(): List<Int> {
        val all = entries.asReversed().take(40).mapNotNull { it.round?.me }.distinct()
        return (all.take(1) + all.drop(1).shuffled()).toMutableSet().also { while (it.size < CROWD) it += somebody() }.take(CROWD)
    }

    /** Whether somebody has played and become this guest. */
    fun knows(guest: Int) = entries.asReversed().take(40).any { it.round?.me == guest }

    /** Everybody who came today, in the order they came. */
    fun crowd() = today.mapNotNull { it.round?.me }.distinct()

    /** On somebody's phone, and not at a booth. */
    val home get() = window.matchMedia("(pointer:coarse) and (max-width:700px),(pointer:coarse) and (max-height:480px)").matches

    /** At a booth somebody else comes next. A phone stays with its owner. */
    fun next(): Int = entries.lastOrNull()?.round?.me?.takeIf { home } ?: somebody()

    /** The best of today. Of two the same, the first. */
    fun best() = today.mapNotNull { it.round }.sortedByDescending { it.score }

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
    fun table() = "day,guest,stars,code\n" + entries.joinToString("") { e ->
        e.round?.let { "${e.day},${name(it.me)},${it.score},${e.code}\n" }.orEmpty()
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
        private const val TEAM = "blink.team"

        fun today() = Date().let { d -> "${d.getFullYear()}-${two(d.getMonth() + 1)}-${two(d.getDate())}" }
        private fun two(n: Int) = n.toString().padStart(2, '0')

        /** With a shirt, because the number on it belongs to the name. */
        fun somebody() = generateSequence { Random.nextInt(SEEDS) }.first { look(it).shirt != null }
    }
}
