package blink.web

import blink.*
import kotlinx.browser.document
import kotlinx.browser.window
import org.w3c.dom.CanvasTextAlign
import org.w3c.dom.HTMLCanvasElement
import org.w3c.dom.HTMLElement
import org.w3c.dom.LEFT
import org.w3c.dom.RIGHT
import kotlin.math.abs
import kotlin.math.hypot
import kotlin.math.max
import kotlin.math.min
import kotlin.math.sin

fun find(id: String) = document.getElementById(id) as HTMLElement

/** Where the page lives, for links from phones. */
const val HOME = "https://jacobdackman.github.io/nobody-blink/"

/** So long, in ticks, a photobomber who goes somewhere else can still be seen going. */
private const val SINK = 14

class Screen(private val game: Game, private val book: Book, private val sound: Sound) {
    private val view = find("view") as HTMLCanvasElement
    private val pen = view.pen()
    private var width = 0.0
    private var height = 0.0
    private var photo: Photo? = null
    private var places = emptyList<Place>()
    private var placed: Any? = null
    private val shown = mutableMapOf<String, String>()
    private var heard = 0
    private var arrival = 0.0
    val album = Album(game, sound, book, ::say)
    private var time = 0.0

    /** Without a keyboard, a friend has only the button. */
    private val touches = window.matchMedia("(hover:none)").matches

    /** Somebody has asked their device for less motion. */
    private val calm = window.matchMedia("(prefers-reduced-motion: reduce)").matches

    fun say(id: String, text: String) {
        if (shown.put(id, text) != text) find(id).textContent = text
    }

    private fun resize() {
        val dense = min(window.devicePixelRatio, 2.0)
        val w = window.innerWidth * dense
        val h = window.innerHeight * dense
        if (view.width == w.toInt() && view.height == h.toInt()) return
        view.width = w.toInt()
        view.height = h.toInt()
        placed = null
        photo = null
    }

    fun news(what: News) {
        when (what) {
            News.TOUCH -> touched()
            News.LAND -> sound.wings()
            News.BEEP -> if (!game.demo) sound.beep(game.scene.left / SECOND)
            News.CLICK -> {
                photo = null
                heard = 0
                if (!game.demo) sound.shutter()
            }
            News.BOMB -> {
                sound.giggle(look(game.group.bomber))
                if (game.scene.dodged) {
                    fled = lurked
                    left = last
                    // Over where they come up now, and not where they were.
                    words += Word("Catch me!", bombPlace(game.group, game.scene.shot, width, height, now).x, lurked.y - lurked.r * 1.5, time)
                }
            }
            News.NEXT -> {
                arrival = time
                val call = find("call")
                call.classList.remove("new")
                if (game.before?.call != game.group.call || game.before?.special != game.group.special) {
                    // Reading the width makes the browser start the animation again.
                    call.offsetWidth
                    call.classList.add("new")
                }
                sound.slide()
            }
            News.ALBUM -> album.open()
            News.HOME -> {
                taught.clear()
                sent = false
                best()
                // Whoever looked at a picture has left.
                if (document.body!!.getAttribute("data-page") == "large") document.body!!.removeAttribute("data-page")
            }
            News.AGAIN -> Unit
        }
    }

    private fun touched() {
        val who = (game.target as? Someone)?.let { game.group.guests[it.guest] }
        when (game.touch) {
            Touch.POKE -> {
                if (game.group.giant && who!!.who.habit == Habit.GUM) sound.noise(Noise.POP, who.look, 1.0)
                sound.noise(who!!.who.answer, who.look, 1.0)
            }
            Touch.NUDGE -> if (game.group.giant) sound.tickle(who!!.look, game.scene.part(0)) else sound.nudge(who!!.look)
            Touch.WARN, Touch.CROSS -> {
                if (game.touch == Touch.CROSS) sound.hey(who!!.look) else sound.nudge(who!!.look)
                val word = if (game.touch == Touch.CROSS) "hey!" else "I'm fine!"
                val g = (game.target as Someone).guest
                now.firstOrNull { it.guest == g }?.let { p -> spot(game.group, p, faces[g]).let { (x, y, r) -> words += Word(word, x + r * 0.9, y - r * 0.9, time) } }
            }
            Touch.SHOO -> if (game.group.messy) sound.focus(4) else sound.wings()
            Touch.WIPE -> sound.squeak()
            Touch.BONK -> {
                sent = true
                sound.bonk()
            }
            Touch.CLING -> sound.squeak()
            Touch.NOTHING -> Unit
        }
    }

    fun show(now: Double) {
        time = now
        resize()
        width = view.width.toDouble()
        height = view.height.toDouble()
        val key = Triple(game.group, width, height)
        if (placed != key) {
            places = arrange(game.group, width, height)
            placed = key
        }
        document.body!!.setAttribute("data-phase", if (game.demo) "title" else game.phase.name.lowercase())
        document.body!!.classList.toggle("demo", game.demo)
        document.body!!.classList.toggle("parade", game.parade)
        document.body!!.classList.toggle("first", game.number == 0)
        when (game.phase) {
            Phase.TITLE, Phase.POSE -> if (game.parade) parade() else live()
            Phase.REVEAL -> reveal(game.since / SECOND.toDouble())
            Phase.ALBUM -> album.show(now)
        }
        texts()
    }

    /** Everybody who came today, for those who might be next. */
    private var everybody: HTMLCanvasElement? = null

    private fun parade() {
        val all = everybody?.takeIf { it.width == view.width && it.height == view.height } ?: crowd(book.crowd(), book.event, width, height).also { everybody = it }
        pen.drawImage(all, 0.0, 0.0)
    }

    private var now = emptyList<Place>()

    /** Whose places those are. */
    private var drawn: Group? = null
    private var faces = emptyList<Face>()

    private fun live() {
        val scene = game.scene
        val shot = scene.shot
        labels.clear()
        if (game.phase != Phase.TITLE) everybody = null
        faces = game.group.guests.indices.map { g ->
            game.group.face(g, shot).also {
                if (shot.pokes[g] != scene.tick - scene.felt[g]) ouch(it, (scene.tick - scene.felt[g]) / SECOND.toDouble())
                if (scene.part(g) in 0.01..0.99) stir(it, game.group.guests[g].who.habit, scene.part(g))
                if (g in held) dangle(it)
            }
        }
        now = places.at(game.group, shot, width).map(::moved)
        drawn = game.group
        val dark = game.phase == Phase.POSE && game.group.dark(scene.tick)
        if (dark) pen.fill(NIGHT) { rect(0.0, 0.0, width, height) } else pen.studio(game.number, width, height, game.group.hall)
        // A new group hurries in from the side.
        val late = 1 - ease(time - arrival, 0.0, 0.4)
        pen.save()
        if (game.number > 0 && late > 0) pen.translate(width * late * late, 0.0)
        // Where somebody is missing.
        if (game.phase == Phase.POSE) for (p in places) if (game.group.missing(p.guest, shot)) pen.gap(p, game.group.guests[p.guest].look.base * 0.9)
        if (game.group.call == Call.LIFT) pen.trophy(game.group, now, faces, time)
        pen.group(game.group, now, faces, dark, numbers = !keys)
        for (p in now) if (scene.group.guests[p.guest].who.habit == Habit.BLINK && scene.tick >= ARRIVAL && faces[p.guest][Dial.LID_L] > 0.8) spot(game.group, p, faces[p.guest]).let { (x, y, r) ->
            pen.zzz(x, y, r, if (game.group.giant) 3 else maxOf(1, game.group.guests[p.guest].need - (scene.part(p.guest) * game.group.guests[p.guest].need + 0.5).toInt()), time)
        }
        if (keys && !dark) now.maxOf { it.y }.let { front -> for (p in now) spot(game.group, p, faces[p.guest]).let { (x, y, r) -> pen.key(p, x, y, r, hidden(p), p.y < front - 40 * p.scale, picks && p.key == chosen + 1) } }
        pen.restore()
        if (game.group.messy) for (p in now) scene.mess(p.guest).let { left -> if (left > 0) spot(game.group, p, faces[p.guest]).let { (x, y, r) -> pen.pie(x, y, r, left, p.guest) } }
        else for (w in scene.wings) pen.pigeon(w, game.group, scene.tick, now, faces)
        focus(scene, shot)
        if (game.phase == Phase.POSE && game.group.special == Special.REUNION) tag()
        // Whoever goes somewhere else goes down first.
        val down = ((time - fled.at) * SECOND).toInt() + BOMB - SINK
        left?.takeIf { down in 0 until BOMB }?.let { pen.bomber(game.group, it.copy(at = it.at - it.bomb + down, bomb = down), width, height, now, dark) }
        pen.bomber(game.group, shot, width, height, now, dark)
        last = shot
        if (shot.bombed) intruder(scene, shot)
        // With two rows it would point at somebody's face, and the key itself has to do.
        if (keys && chosen in now.indices && picks && now.maxOf { it.y } - now.minOf { it.y } < 40 * now[0].scale) now.first { it.key == chosen + 1 }.let { p -> spot(game.group, p, faces[p.guest]).let { (x, y, r) -> pen.arrow(x, max(y - r * 1.5, roof(x, r) + 50 * p.scale), p.scale) } }
        for (p in pows) pen.pow(p.x, p.y, min(width, height) / 720, time - p.at)
        pows.removeAll { time - it.at > 0.3 }
        guide(scene, shot)
        if (game.phase == Phase.POSE) remarks(scene, shot)
        for (w in words) if (time - w.at < w.lasts) (time - w.at).let { t -> pen.words(w.text, within(w), max(w.y - 60 * t * min(width, height) / 720, roof(w.x, 50.0) + 40 * min(width, height) / 720), 44 * ease(t, 0.0, 0.1) * min(width, height) / 720, RED, "#ffffff", -0.12) }
        words.removeAll { time - it.at > it.lasts }
    }

    /** Whoever stands at the edge has their words in the picture all the same. */
    private fun within(w: Word) = (w.text.length * 13 * min(width, height) / 720).let { w.x.coerceIn(it, max(it, width - it)) }

    /** What there is to say about whoever is in the way. */
    private fun intruder(scene: Scene, shot: Shot) {
        val (x, y, r) = spot(game.group, bombPlace(game.group, shot, width, height, now), bombFace(shot))
        lurked = Lurk(x, y, r, time)
        // A friend who has been sent away before doesn't let go at once.
        if (scene.grip > 0 && scene.invited && !scene.dodged && scene.bombs < BOMBS - 1) label("${scene.grip} more!".takeIf { scene.grip < GRIP } ?: "$GRIP pokes!", x, y - r * 1.5, r * 0.5, "#ff8a1f", -0.06)
        // Nobody has touched a key, so it has to be said who this is.
        // On their own shirt, because the faces around are what everybody looks at.
        if (!scene.invited) label("stranger!", x.coerceIn(r * 1.4, width - r * 1.4), min(y + r * 1.6, floor(r * 0.5)), r * 0.5, RED, -0.06)
        if (!sent && game.phase == Phase.POSE && scene.bomb > SIGHT * 2 && !scene.falling) (if (time * 3 % 1 < 0.4) 0.0 else 0.16).let { off -> pen.finger(x + r * (0.35 + off), y + r * (0.55 + off), r / 78) }
    }

    /** Somebody has sent a photobomber away in this game, so nobody has to be told any more that this works. */
    private var sent = false

    /** A hand that shows what to do, as long as nobody has done it. */
    private fun guide(scene: Scene, shot: Shot) {
        pointing = false
        // One hand is enough, and it is busy with whoever is in the way.
        if (!sent && shot.bombed && game.number > 0) return
        if (game.number == 0 || game.demo) finger()
        else if (game.group.giant && scene.part(0) == 0.0 && scene.tick > ARRIVAL + 20) {
            // Many pokes, and quickly.
            val (x, y, r) = spot(game.group, now[0], faces[0])
            val down = abs(sin(time * 13))
            pen.finger(x + r * (0.35 + 0.16 * down), y + r * (0.55 + 0.16 * down), r / 78)
        }
        else if (game.group.call == Call.JUMP && game.phase == Phase.POSE && scene.tick > ARRIVAL + 15 && found.isEmpty() && scene.felt.all { scene.tick - it > 40 }) {
            // Along the whole row, and they go up one after the other.
            val row = now.sortedBy { it.x }
            val k = ease((time * 0.8).mod(1.0), 0.05, 0.75)
            val (_, y, r) = spot(game.group, row[0], faces[row[0].guest])
            pen.finger(row.first().x - r + (row.last().x - row.first().x + 2 * r) * k, y + r * 0.8, r / 78)
        }
        else if (game.phase == Phase.POSE && scene.tick > ARRIVAL + 15 && held.isEmpty() && places.any { game.group.missing(it.guest, shot) }) {
            val away = places.filter { game.group.missing(it.guest, shot) }
            for (home in away) pen.way(now.first { it.guest == home.guest }, home)
            // From the edge to where there is room, again and again, until somebody has done it.
            val home = away.first()
            val p = now.first { it.guest == home.guest }
            val (_, y, r) = spot(game.group, p, faces[p.guest])
            val k = ease((time * 0.9).mod(1.0), 0.1, 0.75)
            pointing = !game.fetched
            if (pointing) pen.finger(p.x + (home.x - p.x) * k, y + r * 0.4, r / 78)
        }
        else if (game.group.messy && game.phase == Phase.POSE && scene.tick > ARRIVAL + 15 && places.all { scene.mess(it.guest) > 0.8 }) {
            // Left and right, and left again.
            val (x, y, r) = spot(game.group, now[0], faces[now[0].guest])
            pen.finger(x + r * 0.6 * sin(time * 9), y + r * 0.2, r / 78)
        }
    }

    /** What some of them have to say for themselves. */
    private fun remarks(scene: Scene, shot: Shot) {
        // Some have to think about it first, and until then it looks as if nothing had happened.
        for (p in now) game.group.guests[p.guest].who.let { who ->
            val t = shot.pokes[p.guest] / SECOND.toDouble()
            if (who.hears > 0.3 && t < who.hears && p.guest !in shot.cross) spot(game.group, p, faces[p.guest]).let { (x, y, r) -> label("hmm" + ".".repeat(1 + (t * 6).toInt() % 3), x, y - r * 1.25, r * 0.5, INK, -0.04) }
        }
        // Whoever hides would like to be asked out.
        if (scene.tick > ARRIVAL) for (p in now) if (game.group.flaw(p.guest, shot) == Flaw.HIDDEN) spot(game.group, p, faces[p.guest]).let { (x, y, r) -> label("can't see!", x, y - r * 1.35, r * 0.42, INK, 0.05) }
    }

    /** Down to where the boxes and the words at the top of the page reach, for something at [x] that is [half] as wide on each side. */
    private fun roof(x: Double, half: Double): Double {
        val upright = height > width
        val u = if (upright) min(width * 0.02, height * 0.0115) else min(width * 0.01, height * 0.0178)
        val rim = min(width, height) * 0.03
        if (game.phase == Phase.TITLE) return height * if (upright) 0.36 else 0.235
        return if (upright) rim + 16 * u else if (x - half < rim + 15 * u || x + half > width - rim - 17 * u) rim + 9.5 * u else 7.5 * u
    }

    /** So low a word of this [size] can be and still be read. On an upright screen the clock is as wide as the page. */
    private fun floor(size: Double) = height - if (height > width) height * 0.034 + 4.9 * min(width * 0.02, height * 0.0115) + size * 0.7 else size * 0.6

    private class Label(val x: Double, val y: Double, val half: Double, val size: Double) {
        fun meets(o: Label) = abs(x - o.x) < half + o.half && abs(y - o.y) < (size + o.size) * 0.5
    }

    /** The words that are above somebody at the moment. */
    private val labels = mutableListOf<Label>()

    /** A word about somebody, never under the top of the page and never on another one. If there is no room, the others were first. */
    private fun label(text: String, x: Double, y: Double, size: Double, color: String, turn: Double) {
        val half = text.length * size * 0.27
        val at = x.coerceIn(min(half, width / 2), max(width - half, width / 2))
        val top = max(y, roof(at, half) + size * 0.9)
        val free = listOf(0.0, -1.1, 1.1).map { Label(at, top + it * size, half, size) }.firstOrNull { l -> l.y >= roof(at, half) + size * 0.8 && labels.none(l::meets) } ?: return
        labels += free
        pen.words(text, free.x, free.y, size, color, "#ffffff", turn)
    }

    /** When the camera found each face, and when it lost the last one. */
    private val found = mutableMapOf<Int, Double>()
    private var watched: Scene? = null

    /** Who has already been seen to give up in this game. */
    private val taught = mutableSetOf<Int>()

    /** The camera shows which faces it likes. Once it likes them all, it clicks. */
    private fun focus(scene: Scene, shot: Shot) {
        if (watched !== scene) {
            watched = scene
            found.clear()
            held.clear()
            moves.clear()
        }
        if (scene.tick < ARRIVAL || game.phase == Phase.TITLE) return
        val all = game.group.fine(shot)
        // Frames would tell who the spy is.
        if (game.group.special == Special.SPY && !all) return
        for (p in now) {
            val g = p.guest
            val (x, y, r) = spot(game.group, p, faces[g])
            // A frame would say that there is nothing to do here, but somebody can't be seen behind them.
            if (scene.behind(g) != null) {
                found -= g
                continue
            }
            if (game.group.flaw(g, shot) == null) {
                val tired = !scene.sure && !game.group.content(g, shot)
                // Whoever was fine from the start has to be recognized. Only the first few groups are easier.
                if (!all && !tired && scene.felt[g] < 0 && !game.group.flock && !game.group.messy && (game.number > 2 || scene.felt.all { it < 0 })) {
                    found -= g
                    continue
                }
                val since = found.getOrPut(g) { time.also { if (game.phase == Phase.POSE && !game.demo) sound.focus(found.size) } }
                if (tired && !all) {
                    pen.sweat(x, y, r, time)
                    // Whoever has seen it a few times knows.
                    val asked = game.phase == Phase.POSE && scene.felt[g] >= 0 && words.none { abs(it.x - x) < r * 1.6 }
                    if (asked && (taught.size < 8 || game.number * 10 + g in taught)) taught += game.number * 10 + g
                    if (asked && game.number * 10 + g in taught) label("again!", x, y - r * 1.2, r * 0.5, "#ff8a1f", -0.06)
                }
                pen.focus(x, y, r, 1 - ease(time - since, 0.0, 0.14), if (game.group.flock) 0.2 else game.group.rest(g, shot), tired, all, time)
            } else {
                found -= g
                val part = scene.part(g)
                val lacks = scene.lacks(g)
                // One eye is open, and that looks as if it was enough.
                if (game.group.giant && part < 1) pen.meter(x, y, min(r * 1.25, width * 0.45), part, game.group.guests[g].need)
                // Above their head, or where there is room next to somebody that large.
                val (wx, wy) = if (!game.group.giant) x to y - r * 1.2 else if (width > height) x - r * 2.2 to y else x to y + r * 1.4
                if (part > 0 && lacks > 0 && game.phase == Phase.POSE) label("$lacks more!", wx, wy, r * if (game.group.giant) 0.46 else 0.5, "#ff8a1f", -0.06)
            }
        }
    }

    /** Whoever hangs on a finger: which guest, how far from them it took hold, and where it is. */
    private class Held(val dx: Double, val dy: Double, val from: Double, var x: Double, var y: Double)

    private val held = mutableMapOf<Int, Held>()
    private val fingers = mutableMapOf<Int, Int>()

    /** Whoever was let go comes from there and not from where they would have been. */
    private class Move(val x: Double, val y: Double, val at: Double)

    private val moves = mutableMapOf<Int, Move>()

    private fun moved(p: Place): Place {
        held[p.guest]?.let { return Place(p.guest, it.x + it.dx, min(it.y + it.dy, p.y), p.scale, p.lift, p.key) }
        val from = moves[p.guest] ?: return p
        val k = ease(time - from.at, 0.0, 0.25)
        return Place(p.guest, from.x + (p.x - from.x) * k, from.y + (p.y - from.y) * k, p.scale, p.lift, p.key)
    }

    private fun dangle(face: Face) {
        for ((dial, to) in listOf(Dial.ARM_L to 1.0, Dial.ARM_R to 1.0, Dial.POP to 0.8, Dial.OPEN to 0.8, Dial.WIDTH to 0.6, Dial.SMILE to 0.3, Dial.BROW to 1.0, Dial.WORRY to 0.3)) face[dial] = to
        face[Dial.STRETCH] = 0.2 + 0.05 * sin(time * 17)
        face[Dial.LEAN] = 0.09 * sin(time * 11)
    }

    /** Takes hold of somebody who is shy. False if there is nobody to be held there. */
    fun grab(finger: Int, on: Target?, px: Double, py: Double): Boolean {
        rubs[finger] = Rub(px * width / window.innerWidth, py * height / window.innerHeight).also { if (on != null) it.swept += on }
        val g = (on as? Someone)?.guest ?: return false
        if (game.phase != Phase.POSE || g in held || !game.group.missing(g, game.scene.shot)) return false
        val p = now.first { it.guest == g }
        val x = px * width / window.innerWidth
        val y = py * height / window.innerHeight
        held[g] = Held(p.x - x, p.y - y, p.x, x, y)
        fingers[finger] = g
        sound.squeak()
        return true
    }

    /** A finger moves, and takes along whom it holds. If it rubs a pie, that's what comes back. */
    fun drag(finger: Int, px: Double, py: Double): List<Target> {
        val x = px * width / window.innerWidth
        val y = py * height / window.innerHeight
        held[fingers[finger] ?: -1]?.let {
            it.x = x
            it.y = y
            return emptyList()
        }
        val rub = rubs[finger] ?: return emptyList()
        val swept = if (game.phase == Phase.POSE) sweep(rub, x, y) else emptyList()
        // It is the way that counts, back and forth.
        rub.way += hypot(x - rub.x, y - rub.y)
        rub.x = x
        rub.y = y
        if (!game.group.messy || game.phase != Phase.POSE) return swept
        val p = now.firstOrNull { p -> game.scene.mess(p.guest) > 0 && spot(game.group, p, faces[p.guest]).let { (gx, gy, r) -> near(x - gx, y - gy, r * 1.3) } } ?: return emptyList()
        if (rub.way < spot(game.group, p, faces[p.guest]).third * 0.8) return emptyList()
        rub.way = 0.0
        return listOf(Pigeon(p.guest))
    }

    /** One stroke along a row makes everybody jump, and one through a flock chases it away. */
    private fun sweep(rub: Rub, x: Double, y: Double): List<Target> {
        if (drawn !== game.group) return emptyList()
        val steps = 1 + (hypot(x - rub.x, y - rub.y) / (min(width, height) * 0.03)).toInt().coerceAtMost(40)
        return (1..steps).flatMap { i ->
            val sx = rub.x + (x - rub.x) * i / steps
            val sy = rub.y + (y - rub.y) * i / steps
            when {
                game.group.flock -> game.scene.wings.filter { w -> w.near > 0.4 && w.spot(game.group, now, faces).let { (bx, by, r) -> abs(sx - bx) < r && abs(sy - by) < r * 2.4 } }.map { Pigeon(it.guest) }
                game.group.call == Call.JUMP -> now.filter { p -> val look = game.group.guests[p.guest].look; abs(sx - p.x) < look.base * p.scale && sy in p.y - look.height * 1.3 * p.scale..p.y + 40 * p.scale }.map { Someone(it.guest) }
                else -> emptyList()
            }
        }.filter { rub.swept.add(it) }
    }

    /** Where a finger that is down has been last, and how far it has come since it wiped something. */
    private class Rub(var x: Double, var y: Double, var way: Double = 0.0) {
        val swept = mutableSetOf<Target>()
    }

    private val rubs = mutableMapOf<Int, Rub>()

    /** Lets go. Whoever is most of the way stays, the others run back. */
    fun drop(finger: Int): Target? {
        rubs -= finger
        val g = fingers.remove(finger) ?: return null
        val h = held.remove(g) ?: return null
        val home = places.first { it.guest == g }
        val x = h.x + h.dx
        moves[g] = Move(x, min(h.y + h.dy, home.y), time)
        if (abs(x - h.from) > abs(home.x - h.from) * 0.55) game.fetched = true
        // Whoever only plays hide and seek comes back for a tap, too.
        if (!game.group.shy) return Someone(g)
        // Any place that waits for somebody will do.
        val there = abs(x - h.from) > 60 * home.scale && places.any { min(abs(x - it.x), abs(h.x - it.x)) < 60 * it.scale && game.group.missing(it.guest, game.scene.shot) }
        return if (there || (x - h.from) / (home.x - h.from) > 0.55) Someone(g) else null.also { sound.nudge(game.group.guests[g].look) }
    }

    /** Not enough yet, but it shows. */
    private fun stir(face: Face, habit: Habit?, part: Double) = when (habit) {
        Habit.CRY -> if (face[Dial.TEARS] > 0.5) soothe(face, part) else Unit
        // One eye first.
        Habit.BLINK -> if (face[Dial.LID_L] > 0.8) face[Dial.LID_R] = 1 - 0.85 * part else Unit
        // Larger and larger, until it bursts.
        Habit.GUM -> if (face[Dial.BUBBLE] > 0.2 && game.group.giant) { face[Dial.BUBBLE] = 0.4 + 1.1 * part; face[Dial.CROSS] = part; face[Dial.POP] = part } else Unit
        else -> Unit
    }

    /** A baby that somebody tickles cries less and less. */
    private fun soothe(face: Face, part: Double) {
        face.pull(Dial.TEARS, 0.0, part)
        face.pull(Dial.SMILE, 0.9, part)
        face.pull(Dial.WORRY, 0.0, part)
        for (lid in listOf(Dial.LID_L, Dial.LID_R)) face.pull(lid, 0.2, ease(part, 0.4, 0.9))
        face.pull(Dial.SQUINT, 0.3, part)
    }

    private fun hidden(p: Place) = game.group.guests[p.guest].behind != null

    /** On the title a finger shows how it's done. */
    private fun finger() {
        val ahead = game.aimed >= 0
        val p = now.firstOrNull { it.guest == if (ahead) game.aimed else game.shown } ?: return
        val t = (game.scene.tick - if (ahead) game.aimedAt else game.shownAt) / SECOND.toDouble()
        if (t < 0) return
        val (x, y, r) = spot(game.group, p, faces[p.guest])
        // It comes closer and waits, then it pokes, and once it is gone everybody can see what it did.
        val off = if (ahead) 2.2 * (1 - ease(t, 0.0, 0.5)) + 0.1 + 0.1 * sin(t * 7) else 2.6 * ease(t, 0.08, 0.4)
        // Below the face, because that's what there is to see, and on the title higher, where only the tip meets the words that say how to start.
        val title = game.phase == Phase.TITLE
        val low = min(y + r * if (title) 0.5 else 0.75, p.y - 20 * p.scale)
        if (!ahead && t < 0.3) pen.pow(x, low, min(width, height) / 720, t)
        if (ahead || t < 0.4) pen.finger(x + r * (0.05 + off * 0.6), low + r * off * 0.6, r / if (title) 88 else 62)
    }

    /** Where the photobomber was seen last. */
    private class Lurk(val x: Double, val y: Double, val r: Double, val at: Double)

    private var lurked = Lurk(0.0, 0.0, 0.0, -9.0)

    /** And where they were before they went somewhere else. */
    private var fled = lurked
    private var left: Shot? = null

    /** What there was to see a moment ago. */
    private var last: Shot? = null

    /** A hand shows something, and nothing may cover it. */
    private var pointing = false

    private class Pow(val x: Double, val y: Double, val at: Double)

    private val pows = mutableListOf<Pow>()
    private class Word(val text: String, val x: Double, val y: Double, val at: Double) {
        val lasts = 0.4 + 0.1 * text.length
    }

    private val words = mutableListOf<Word>()

    /** Somebody plays with a keyboard, so everybody shows their key. */
    var keys = false
    private var picks = false
    private var chosen = 0

    /** What is under a finger, in pixels of the page. Close is close enough. */
    fun hit(px: Double, py: Double): Target? {
        val x = px * width / window.innerWidth
        val y = py * height / window.innerHeight
        pows += Pow(x, y, time)
        picks = false
        // A group that nobody has seen yet can't be meant.
        if (drawn !== game.group || game.phase != Phase.TITLE && game.phase != Phase.POSE) return null
        val shot = game.scene.shot
        val bomber = if (shot.bombed && game.scene.bomb >= SIGHT) spot(game.group, bombPlace(game.group, shot, width, height, now), bombFace(shot)) else null
        for (w in game.scene.wings) if (w.near > 0.4) w.spot(game.group, now, faces).let { (bx, by, r) ->
            // Beside a pie or a pigeon, the photobomber is meant if their face is closer.
            val closer = bomber != null && near(x - bomber.first, y - bomber.second, hypot(x - bx, y - by))
            if (near(x - bx, y - by, r * 1.35) && !closer) {
                // One that is leaving already doesn't stand between a finger and whoever needs it.
                if (!game.scene.around(w.guest)) meant(x, y)?.let { return it }
                return Pigeon(w.guest)
            }
        }
        // On an upright screen the new place is close to the old one, and a finger on the photobomber's face has caught them.
        if (bomber != null && !game.scene.falling) bomber.let { (bx, by, r) ->
            if (abs(x - bx) < r * 1.35 && y > by - r * 1.4 && hypot(x - bx, y - by) < hypot(x - fled.x, y - fled.y)) return Bomber
        }
        // Nobody can hit what can't be seen yet, so a finger that was quicker than that meant somebody else.
        // They were quicker, and whoever stands behind and looks good wasn't meant.
        if (time - fled.at < 0.5 && abs(x - fled.x) < fled.r * 1.35 && y > fled.y - fled.r * 1.4) return meant(x, y)
        if (shot.bombed && bomber == null) someone(x, y)?.let { return it }
        if (shot.bombed) {
            val (bx, by, r) = bomber ?: spot(game.group, bombPlace(game.group, shot, width, height, now), bombFace(shot))
            if (abs(x - bx) < r * 1.35 && y > by - r * 1.4) return if (game.scene.falling) meant(x, y) ?: Bomber else Bomber
        } else if (lurked.let { time - it.at < 0.45 && abs(x - it.x) < it.r * 1.35 && y > it.y - it.r * 1.4 }) {
            // Whoever was there a moment ago was meant, and not somebody behind them, unless they need it.
            return meant(x, y) ?: Bomber
        }
        return someone(x, y)
    }

    /** Whoever has something wrong with them right under the finger, even if the shoulder of a neighbor is there, too. */
    private fun meant(x: Double, y: Double): Target? = now.filter { p -> game.group.flaw(p.guest, game.scene.shot).let { it != null && it != Flaw.HIDDEN } }
        .map { p -> p.guest to spot(game.group, p, faces[p.guest]).let { (gx, gy, r) -> hypot(x - gx, y - gy) / r } }
        .minByOrNull { it.second }?.takeIf { it.second < 0.9 }?.let { Someone(it.first) }

    /** Whoever is there, or as good as there. */
    private fun someone(x: Double, y: Double): Target? {
        val shot = game.scene.shot
        if (!game.group.shy) meant(x, y)?.let { return it }
        // Those in front first.
        for (p in now.reversed()) {
            val look = game.group.guests[p.guest].look
            val top = p.y - (look.height * 1.06 + faces[p.guest][Dial.HOP] * p.lift) * p.scale
            val high = if (hidden(p)) 30 else 6
            if (abs(x - p.x) < look.base * 1.12 * p.scale && y in top - high * p.scale..p.y + 14 * p.scale) return Someone(p.guest)
        }
        // Or where somebody should be.
        places.firstOrNull { p -> !game.group.shy && game.group.missing(p.guest, shot) && abs(x - p.x) < 70 * p.scale && y in p.y - 200 * p.scale..p.y + 30 * p.scale }?.let { return Someone(it.guest) }
        return now.minByOrNull { val (gx, gy, _) = spot(game.group, it, faces[it.guest]); (gx - x) * (gx - x) + (gy - y) * (gy - y) }
            ?.takeIf { val (gx, gy, r) = spot(game.group, it, faces[it.guest]); near(x - gx, y - gy, r * 1.9) }?.let { Someone(it.guest) }
    }

    /** For the browser checks: where a finger would have to go now, in pixels of the page. */
    fun wrong(): Array<dynamic> {
        val shot = game.scene.shot
        return now.filter { game.group.flaw(it.guest, shot) != null }.map { p ->
            val (x, y, r) = spot(game.group, p, faces[p.guest])
            // Of somebody who hides, only the eyes can be seen.
            val up = if (hidden(p)) r * 0.5 else 0.0
            val o = js("({})")
            o.x = x.coerceIn(4.0, width - 4) * window.innerWidth / width
            o.y = (y - up) * window.innerHeight / height
            o.guest = p.guest
            o.flaw = game.group.flaw(p.guest, shot)!!.word
            o.to = if (game.group.shy) places.first { it.guest == p.guest }.x * window.innerWidth / width else null
            o
        }.let { all ->
            if (!shot.bombed) return@let all
            val (x, y, _) = spot(game.group, bombPlace(game.group, shot, width, height, now), bombFace(shot))
            val o = js("({})")
            o.x = x * window.innerWidth / width
            o.y = y * window.innerHeight / height
            o.guest = -1
            o.flaw = Flaw.BOMB.word
            listOf(o) + all
        }.toTypedArray()
    }

    /** For the browser checks, too: where every face is, and how large, in pixels of the page. */
    fun heads(): Array<dynamic> = now.map { p ->
        val (x, y, r) = spot(game.group, p, faces[p.guest])
        val o = js("({})")
        o.x = x * window.innerWidth / width
        o.y = y * window.innerHeight / height
        o.r = r / 1.22 * window.innerWidth / width
        o.away = game.group.away(p.guest, game.scene.shot) > 0
        o.hidden = hidden(p)
        o
    }.toTypedArray()

    private fun near(x: Double, y: Double, r: Double) = x * x + y * y < r * r

    /** The guest with this key, and whatever is in front of them. */
    fun key(n: Int): Target? {
        val p = now.firstOrNull { it.key == n && drawn === game.group } ?: return null
        val (x, y, r) = spot(game.group, p, faces[p.guest])
        pows += Pow(x, y + r * 0.2, time)
        return if (p.guest in game.scene.shot.birds) Pigeon(p.guest) else Someone(p.guest)
    }

    /** An arrow over somebody, for a gamepad or the arrow keys. Behind the last guest comes the photobomber. */
    fun choose(by: Int) {
        keys = true
        picks = true
        chosen = (chosen + by).mod(now.size)
    }

    fun chosen(): Target? {
        keys = true
        if (!picks) choose(0)
        return if (game.scene.bomb > 0) Bomber else key(chosen + 1)
    }

    /** Whoever played last finds themselves here. */
    private fun tag() {
        // Until somebody has played, these are people nobody knows.
        val who = game.visitors.firstOrNull { book.knows(it) } ?: return
        val place = now.firstOrNull { game.group.guests[it.guest].seed == who && !hidden(it) } ?: return
        val late = 1 - ease(time - arrival, 0.0, 0.45)
        val (_, y, r) = spot(game.group, place, faces[place.guest])
        // At the feet in the first row, and above the head behind it, so that nobody else seems to be meant.
        val first = now.none { it.y > place.y + 1 }
        val size = min(27 * place.scale, r * if (first) 0.5 else 0.4)
        val half = name(who).length * size * 0.27
        // The friend's button is in the lower right corner.
        val floor = if (width > height && place.x + half > width * 0.7) height - 10.8 * min(width * 0.01, height * 0.0178) else height
        pen.words(name(who), place.x.coerceIn(half, width - half) + width * late * late, if (first) min(place.y + 24 * place.scale, floor) else y - r * 1.75, size, GOLD, INK, -0.02)
    }

    /** Sounds that belong to a moment of the reveal, each only once. */
    private inline fun once(n: Int, due: Boolean, play: () -> Unit) {
        if (!due || heard and (1 shl n) != 0) return
        heard = heard or (1 shl n)
        if (!game.demo) play()
    }

    private fun reveal(t: Double) {
        val print = game.print
        val shot = photo ?: Photo(print, width, height, seen = true).also { photo = it }
        val m = min(width, height)
        val worst = print.worst
        // First all of it, then the face nobody will ever forget, then the print.
        val zoom = if (worst == null || shot.empty) 0.0 else ease(t, 0.42, 0.6) * (1 - ease(t, 1.5, 1.75))
        val card = if (worst == null) ease(t, 0.95, 1.25) else ease(t, 1.65, 1.95)
        once(0, worst != null && t > 0.42) { sound.oops() }
        once(1, worst != null && t > 0.66) { sound.squeak() }
        once(2, worst == null && t > 0.75) { sound.hooray(print.group) }
        once(3, card > 0.05) { sound.slide() }
        pen.fill(print.wall) { rect(0.0, 0.0, width, height) }
        if (card > 0) pen.room(print.number, width, height, hall = print.group.hall)
        pen.save()
        pen.translate(width / 2, height * (0.5 - 0.03 * card))
        pen.rotate(-0.035 * card)
        pen.scale(1 - 0.16 * card, 1 - 0.16 * card)
        pen.translate(-width / 2, -height / 2)
        if (worst != null && zoom > 0) {
            // The picture shakes when the camera lands on it.
            val jolt = (1 - ease(t, 0.58, 0.85)) * ease(t, 0.5, 0.6) * m * if (calm) 0.0 else 0.012
            pen.translate(sin(t * 90) * jolt, sin(t * 71) * jolt)
            shot.aim(pen, Aim(worst, zoom))
        }
        if (card > 0) {
            val rim = m * 0.035 * card
            pen.fill("rgba(33,26,56,.25)") { rect(-rim + 14, -rim + 18, width + rim * 2, height + rim * 4) }
            pen.fill("#ffffff") { rect(-rim, -rim, width + rim * 2, height + rim * 4) }
            // Somebody has written on it.
            pen.fillStyle = INK
            pen.font = "800 ${m * 0.05 * card}px Figtree"
            pen.textAlign = CanvasTextAlign.LEFT
            pen.fillText(book.event, m * 0.01, height + rim * 1.95)
            pen.textAlign = CanvasTextAlign.RIGHT
            pen.fillText("${print.number + 1}/$FILM", width - m * 0.01, height + rim * 1.95)
        }
        if (print.haunted) {
            shot.haunt(pen, ease(t, 0.5, 0.9))
            once(4, t > 0.5) { sound.boo() }
        } else pen.drawImage(shot.image, 0.0, 0.0)
        var stars = 0
        // Words lie on top of the stars.
        for ((n, flaw) in print.flaws.withIndex().sortedBy { it.value != null }) {
            if (flaw == null) {
                val at = if (worst == null) 0.18 + stars * 0.07 else 1.75 + stars * 0.07
                val k = ease(t, at, at + 0.14)
                val star = stars++
                once(8 + star, t > at) { sound.star(star) }
                val (x, y, r) = shot.spot(n)
                if (k > 0) pen.star(x + r * 0.75, y - r * 0.85, r * 0.42 * k * (1 + 0.4 * (1 - ease(t, at + 0.1, at + 0.25))), sin(t * 3 + n) * 0.12)
            } else {
                val at = if (n == worst || shot.empty) 0.62 else 1.75 + n * 0.06
                shot.mark(pen, n, ease(t, at, at + 0.26))
            }
        }
        pen.restore()
        if (worst == null && !calm) confetti(t - 0.75)
        // Twice as much for the last one.
        if (print.crown && !calm) confetti(t - 1.6)
        // The friend's key did nothing, and they should know why.
        val late = game.missed / SECOND.toDouble()
        if (late >= 0 && t - late < 0.9) pen.words("Too late!", width * 0.82, height * 0.88 - 60 * (t - late) * m / 720, m * 0.075 * ease(t - late, 0.0, 0.1), "#8f86f2", "#ffffff", -0.08)
        val flash = (1 - ease(t, 0.03, 0.3)) * if (calm) 0.35 else if (print.group.dark(print.shot.at)) 0.7 else 0.8
        if (flash > 0) pen.fill("rgba(255,255,255,$flash)") { rect(0.0, 0.0, width, height) }
    }

    private fun confetti(t: Double) {
        if (t < 0) return
        val rng = Rng(game.print.shot.at)
        val m = min(width, height)
        for (i in 0 until 60) {
            val side = if (i % 2 == 0) -1 else 1
            val vx = -side * rng.between(0.15, 1.1) * m
            val vy = -rng.between(0.7, 1.7) * m
            val color = rng.pick(listOf(RED, GOLD, "#2f6df0", "#17a673", "#ff8fc0"))
            val turn = rng.between(-9.0, 9.0)
            val x = width / 2 + side * width * 0.56 + vx * t * (1.6 - t * 0.35)
            val y = height * 1.04 + vy * t + m * 1.25 * t * t
            if (y < height + 30) pen.at(x, y) {
                rotate(turn * t)
                fill(color) { rect(-m * 0.011, -m * 0.006, m * 0.022, m * 0.012) }
            }
        }
    }

    private fun texts() {
        val call = game.group.call
        say("call", when (game.group.special) {
            Special.NURSERY -> when (game.group.guests[0].who.habit) { Habit.BLINK -> "Wake up!"; Habit.GUM -> "Pop it!"; else -> "Cheer up!" }
            Special.WALLFLOWERS -> "Closer!"
            Special.PARK -> "Shoo!"
            Special.SPY -> "Find the spy!"
            Special.PIES -> "Wipe them clean!"
            Special.FINALE -> "The last picture!"
            else -> when (call) { Call.CHEESE -> "Say cheese!"; Call.JUMP -> "Jump together!"; Call.SILLY -> "Silly faces!"; Call.NAP -> "Everybody blink!"; Call.SERIOUS -> "Don't laugh!"; Call.FREEZE -> "Freeze!"; Call.LIFT -> "Lift the trophy!" }
        })
        // The seconds, and how much of the whole time is left.
        val waits = game.phase == Phase.TITLE
        val left = if (game.phase == Phase.POSE) game.scene.left else 0
        find("clock").style.setProperty("--left", if (waits) "100%" else "${100.0 * left.coerceIn(0, game.group.time) / game.group.time}%")
        find("clock").classList.toggle("soon", game.phase == Phase.POSE && left < game.group.time * 0.3)
        find("bomb").classList.toggle("tired", !game.scene.nerve)
        // Somebody comes up right there.
        find("bomb").classList.toggle("aside", game.scene.bomb > 0 && game.scene.shot.side > 0.4)
        find("bomb").classList.toggle("back", pointing && game.phase == Phase.POSE)
        document.body!!.classList.toggle("eager", game.eager)
        for (k in 0 until LIVES) document.getElementById("heart$k")!!.classList.toggle("lost", k >= game.lives)
        say("roll", "${game.number + 1}/$FILM")
        find("hearts").classList.toggle("ouch", game.phase == Phase.REVEAL && !game.print.perfect && game.number > 0)
        // A star counts once it is on the picture.
        val counted = game.mine - if (game.phase == Phase.REVEAL && game.since < 45) game.print.stars + gift(game.row) else 0
        say("count", "★ $counted")
        val goal = if (game.rival != null) game.theirs else toBeat
        val beaten = counted > goal
        if (beaten && !passed && goal > 0 && !game.demo) { passed = true; sound.star(7) }
        say("goal", if (goal == 0) "" else if (beaten) (if (game.rival != null) "${counted - goal} ahead!" else "New best!") else (if (game.rival != null) "Beat $goal" else "Best $goal"))
        find("goal").classList.toggle("won", beaten)
        say("friend", when {
            game.eager -> "Wait for the next one!"
            game.phase == Phase.POSE && game.since - game.refused < 45 -> if (game.scene.bombs == 0) "No more this time!" else "Not yet!"
            game.phase == Phase.POSE && game.scene.bomb > 0 && game.scene.nerve -> "Again: dodge!"
            game.spoils > 0 -> "Player 2: ★ ${game.spoils}"
            game.tries > 1 || game.tries > 0 && touches -> "Two left? Press!"
            game.tries > 0 -> if (game.fingers && pads < 2) "Keys pick the spot" else "Two left? Press!"
            else -> "Player 2: ruin it!"
        })
        // Nobody there to press it.
        find("bomb").classList.toggle("nobody", game.tries == 0 && game.number > 5)
        say("pips", "●".repeat(game.scene.bombs) + "○".repeat(BOMBS - game.scene.bombs))
        say("bomb-key", if (pads > 1) "Pad 2" else if (game.fingers) "Any key" else "B")
        val t = game.since / SECOND.toDouble()
        val open = game.phase == Phase.REVEAL && !game.demo && t > if (game.print.perfect) 0.75 else 1.9
        say("verdict", when {
            !open -> ""
            game.print.crown -> "What a film!"
            game.print.perfect -> "Perfect! +${game.print.stars - game.print.bonus}"
            game.number == 0 -> "Once more!"
            game.print.good == game.print.faces -> if (game.sabotaged) "★ ${game.prize} for your friend!" else "Photobombed!"
            else -> "Time's up! ${game.print.good} of ${game.print.faces}"
        })
        val gift = if (open) gift(game.row) else 0
        // Everything that makes the stars go up.
        val more = if (!open || t < 1.0 || !game.print.perfect) emptyList() else listOfNotNull("Fast! +${game.print.bonus}".takeIf { game.print.bonus > 0 }, "${game.row} in a row! +$gift".takeIf { gift > 0 }, "And a ghost!".takeIf { game.print.haunted })
        val theirs = open && t > 2.1 && game.prize > 0 && game.number > 0 && game.print.good < game.print.faces
        say("fast", if (theirs) "★ ${game.prize} for your friend!" else more.takeLast(2).joinToString("\n"))
        say("go", if (game.demo || game.parade) "Touch to play!" else if (game.rival != null) "Your friend's turn!" else if (game.rematch.isNotEmpty()) game.rematch else if (pads > 0) "Poke somebody, or press A!" else "Poke somebody to start!")
    }

    /** The most stars of today when this game began. */
    private var toBeat = 0
    private var passed = false

    /** So many gamepads are there. */
    var pads = 0

    /** Whoever is to be beaten stands on the title, in person. */
    private fun best() {
        val top = game.rival ?: book.best().firstOrNull()
        toBeat = top?.score ?: 0
        passed = false
        say("event", book.event)
        find("best").classList.toggle("none", top == null)
        if (top == null) return
        say("best-what", if (game.rival == null) "Best today" else "To beat")
        say("best-score", "★ ${if (game.rival == null) top.score else game.theirs}")
        say("best-name", name(top.me))
        val c = find("best-me") as HTMLCanvasElement
        val p = c.pen()
        p.clearRect(0.0, 0.0, c.width.toDouble(), c.height.toDouble())
        val look = look(top.me).copy(number = number(top.me))
        p.at(c.width / 2.0, c.height - 8.0, min(200 / (look.height + 70), 200 / (look.base * 2.5))) { figure(look, act(Manner(null, 0.0, 0.1, 9.0, 0.3), 3.0, 1.0), null) }
    }
}
