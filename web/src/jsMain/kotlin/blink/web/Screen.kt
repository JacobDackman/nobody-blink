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
    private var time = 0.0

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
            News.BOMB -> sound.giggle(look(game.group.bomber))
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
            News.ALBUM -> album()
            News.HOME -> { taught.clear(); best() }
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
            Touch.BONK -> sound.bonk()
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
        document.body!!.classList.toggle("first", game.number == 0)
        when (game.phase) {
            Phase.TITLE, Phase.POSE -> live()
            Phase.REVEAL -> reveal(game.since / SECOND.toDouble())
            Phase.ALBUM -> { me(); document.body!!.classList.toggle("ready", game.since > Game.READY) }
        }
        texts()
    }

    private var now = emptyList<Place>()
    private var faces = emptyList<Face>()

    private fun live() {
        val scene = game.scene
        val shot = scene.shot
        faces = game.group.guests.indices.map { g ->
            game.group.face(g, shot).also {
                if (shot.pokes[g] != scene.tick - scene.felt[g]) ouch(it, (scene.tick - scene.felt[g]) / SECOND.toDouble())
                if (scene.part(g) in 0.01..0.99) stir(it, game.group.guests[g].who.habit, scene.part(g))
                if (g in held) dangle(it)
            }
        }
        now = places.at(game.group, shot, width).map(::moved)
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
        if (keys && !dark) for (p in now) pen.key(p, hidden(p))
        pen.restore()
        if (game.group.messy) for (p in now) scene.mess(p.guest).let { left -> if (left > 0) spot(game.group, p, faces[p.guest]).let { (x, y, r) -> pen.pie(x, y, r, left, p.guest) } }
        else for (w in scene.wings) pen.pigeon(w, game.group, scene.tick, now, faces)
        focus(scene, shot)
        if (game.phase == Phase.POSE && game.group.special == Special.REUNION) tag()
        pen.bomber(game.group, shot, width, height, now, dark)
        if (shot.bombed) {
            val (x, y, r) = spot(game.group, bombPlace(game.group, shot, width, height, now), bombFace(shot))
            lurked = Lurk(x, y, r, time)
            // Nobody has touched a key, so it has to be said who this is.
            if (game.tries == 0) label("stranger!", x.coerceIn(r * 1.5, width - r * 1.5), y - r * 1.55, r * 0.55, RED, -0.06)
        }
        if (keys && chosen in now.indices && picks) now.first { it.key == chosen + 1 }.let { p -> pen.arrow(p, spot(game.group, p, faces[p.guest])) }
        for (p in pows) pen.pow(p.x, p.y, min(width, height) / 720, time - p.at)
        pows.removeAll { time - it.at > 0.3 }
        pointing = false
        if (game.number == 0 || game.demo) finger()
        else if (game.group.giant && scene.part(0) < 0.25 && scene.tick > ARRIVAL + 20) {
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
        // Whoever hides would like to be asked out.
        if (game.phase == Phase.POSE && scene.tick > ARRIVAL) for (p in now) if (game.group.flaw(p.guest, shot) == Flaw.HIDDEN) spot(game.group, p, faces[p.guest]).let { (x, y, r) -> label("can't see!", x, y - r * 1.35, r * 0.42, INK, 0.05) }
        for (w in words) if (time - w.at < w.lasts) (time - w.at).let { t -> pen.words(w.text, w.x, w.y - 60 * t * min(width, height) / 720, 44 * ease(t, 0.0, 0.1) * min(width, height) / 720, RED, "#ffffff", -0.12) }
        words.removeAll { time - it.at > it.lasts }
    }

    /** A word above somebody, but never under the boxes and the words at the top of the page. */
    private fun label(text: String, x: Double, y: Double, size: Double, color: String, turn: Double) {
        val upright = height > width
        val u = if (upright) min(width * 0.02, height * 0.0115) else min(width * 0.01, height * 0.0178)
        val half = text.length * size * 0.3
        val beside = x - half < min(width, height) * 0.03 + 15 * u || x + half > width - min(width, height) * 0.03 - 17 * u
        val roof = if (upright) min(width, height) * 0.03 + 16 * u else if (beside) min(width, height) * 0.03 + 9.5 * u else 7.5 * u
        pen.words(text, x, max(y, roof + size * 0.9), size, color, "#ffffff", turn)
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
            if (game.group.flaw(g, shot) == null) {
                val tired = !game.group.content(g, shot)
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
                    if (asked && (taught.size < 4 || game.number * 10 + g in taught)) taught += game.number * 10 + g
                    if (asked && game.number * 10 + g in taught) label("again!", x, y - r * 1.2, r * 0.5, "#ff8a1f", -0.06)
                }
                pen.focus(x, y, r, 1 - ease(time - since, 0.0, 0.14), if (game.group.flock) 0.2 else game.group.rest(g, shot), tired, all, time)
            } else {
                found -= g
                val part = scene.part(g)
                val lacks = scene.lacks(g)
                // One eye is open, and that looks as if it was enough.
                if (part > 0 && lacks > 0 && game.phase == Phase.POSE) label("$lacks more!", x, y - r * if (game.group.giant) 1.5 else 1.2, r * if (game.group.giant) 0.4 else 0.5, "#ff8a1f", -0.06)
                if (game.group.giant && part < 1) pen.meter(x, y, min(r * 1.25, width * 0.45), part, game.group.guests[g].need)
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
        return if ((x - h.from) / (home.x - h.from) > 0.55) Someone(g) else null.also { sound.nudge(game.group.guests[g].look) }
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
        // Below the face, because that's what there is to see.
        val low = min(y + r * 0.75, p.y - 20 * p.scale)
        if (!ahead && t < 0.3) pen.pow(x, low, min(width, height) / 720, t)
        if (ahead || t < 0.4) pen.finger(x + r * (0.05 + off * 0.6), low + r * off * 0.6, r / 62)
    }

    /** Where the photobomber was seen last. */
    private class Lurk(val x: Double, val y: Double, val r: Double, val at: Double)

    private var lurked = Lurk(0.0, 0.0, 0.0, -9.0)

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
        if (now.size != faces.size || game.phase != Phase.TITLE && game.phase != Phase.POSE) return null
        val shot = game.scene.shot
        for (w in game.scene.wings) if (w.near > 0.4) w.spot(game.group, now, faces).let { (bx, by, r) -> if (near(x - bx, y - by, r * 1.35)) return Pigeon(w.guest) }
        // Nobody can hit what can't be seen yet.
        if (shot.bombed) {
            val (bx, by, r) = spot(game.group, bombPlace(game.group, shot, width, height, now), bombFace(shot))
            if (abs(x - bx) < r * 1.35 && y > by - r * 1.4) return Bomber
        } else if (lurked.let { time - it.at < 0.45 && abs(x - it.x) < it.r * 1.35 && y > it.y - it.r * 1.4 }) {
            // Whoever was there a moment ago was meant, and not somebody behind them.
            return Bomber
        }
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
        val p = now.firstOrNull { it.key == n } ?: return null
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
        pen.words(name(who), place.x + width * late * late, if (first) place.y + 24 * place.scale else y - r * 1.75, 27 * place.scale, GOLD, INK, -0.02)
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
        val flash = (1 - ease(t, 0.03, 0.3)) * if (calm) 0.35 else if (print.group.dark(print.shot.at)) 0.75 else 0.92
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
        find("bomb").classList.toggle("aside", game.scene.shot.let { it.bombed && it.side > 0.4 })
        find("bomb").classList.toggle("back", pointing && game.phase == Phase.POSE)
        document.body!!.classList.toggle("eager", game.eager)
        for (k in 0 until Game.LIVES) document.getElementById("heart$k")!!.classList.toggle("lost", k >= game.lives)
        say("roll", "${game.number + 1}/$FILM")
        find("hearts").classList.toggle("ouch", game.phase == Phase.REVEAL && !game.print.perfect && game.number > 0)
        // A star counts once it is on the picture.
        val counted = game.mine - if (game.phase == Phase.REVEAL && game.since < 45) game.print.stars + gift(game.row) else 0
        say("count", "★ $counted")
        val goal = if (game.rival != null) game.theirs else toBeat
        val beaten = counted > goal
        if (beaten && !passed && goal > 0 && !game.demo) { passed = true; sound.star(7) }
        say("goal", if (goal == 0) "" else if (beaten) (if (game.rival != null) "You're ahead!" else "New best!") else (if (game.rival != null) "Beat $goal" else "Best $goal"))
        find("goal").classList.toggle("won", beaten)
        say("friend", if (game.eager) "Wait for the next one!" else if (game.ruined > 0) "Ruined: ${game.ruined} = ★ ${game.ruined * Game.SPOILS}" else if (game.tries > 1) "Late is better!" else if (game.tries > 0) "Your key picks the spot" else "Friend? Ruin it!")
        // Nobody there to press it.
        find("bomb").classList.toggle("nobody", game.tries == 0 && game.number > 5)
        say("pips", "●".repeat(game.scene.bombs) + "○".repeat(BOMBS - game.scene.bombs))
        say("bomb-key", if (pads > 1) "Pad 2" else if (game.fingers) "Any key" else "B")
        val t = game.since / SECOND.toDouble()
        val open = game.phase == Phase.REVEAL && !game.demo && t > if (game.print.perfect) 0.75 else 1.9
        say("verdict", when {
            !open -> ""
            game.print.perfect -> "Perfect! +${game.print.stars - game.print.bonus}"
            game.number == 0 -> "Once more!"
            game.sabotaged -> "★ ${Game.SPOILS} for your friend!"
            game.print.good == game.print.faces -> "Photobombed!"
            else -> "Time's up! ${game.print.good} of ${game.print.faces}"
        })
        val gift = if (open) gift(game.row) else 0
        // Everything that makes the stars go up.
        val more = if (!open || t < 1.0 || !game.print.perfect) emptyList() else listOfNotNull("Fast! +${game.print.bonus}".takeIf { game.print.bonus > 0 }, "${game.row} in a row! +$gift".takeIf { gift > 0 }, "And a ghost!".takeIf { game.print.haunted })
        say("fast", more.takeLast(2).joinToString("\n"))
        say("go", if (game.demo) "Touch to play!" else if (game.rival != null) "Your friend's turn!" else if (pads > 0) "Poke somebody, or press A!" else "Poke somebody to start!")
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

    /** The end: every group's best picture, and somebody new for the next one. */
    private fun album() {
        sound.tune()
        val box = find("prints")
        box.innerHTML = ""
        val wide = width > height
        for ((n, print) in game.round.prints.withIndex()) {
            val small = if (wide) Photo(print, 480.0, 300.0) else Photo(print, 400.0, 360.0)
            val figure = document.createElement("figure") as HTMLElement
            figure.style.animationDelay = "${n * 0.12}s"
            figure.appendChild(small.image)
            for (g in print.flaws.indices) small.mark(small.image.pen(), g, 1.0)
            val note = document.createElement("figcaption")
            note.textContent = "★ ${print.stars}"
            figure.appendChild(note)
            figure.addEventListener("click", { if (game.since > Game.READY) enlarge(print) })
            box.appendChild(figure)
        }
        val score = game.round.score
        say("score", if (score == 1) "1 star" else "$score stars")
        val rank = book.best().indexOfLast { it.me == game.round.me && it.score == score } + 1
        val whole = game.prints.size == FILM
        say("rank", (if (whole) "The whole film! " else "") + if (book.today.size < 2) "" else if (rank == 1) "Best today!" else if (rank * 2 <= book.today.size) "Number $rank today" else "")
        val bombs = game.ruined
        val rival = game.rival
        // Two friends have both had the camera now.
        say("bombs", when {
            rival != null -> (if (game.mine > game.theirs) "You win, ${game.mine} to ${game.theirs}" else if (game.mine == game.theirs) "A draw" else "${name(rival.me)} wins, ${game.theirs} to ${game.mine}") + if (game.lead + bombs > 0) ", photobombs and all!" else "!"
            bombs > 0 -> "$bombs ruined: your friend starts with ★ ${bombs * Game.SPOILS}"
            else -> ""
        })
        say("again", if (swaps) "Swap places!" else if (book.home) "Again!" else "Next, please!")
        // The large one gets the room that the others leave, so the page has to be there to measure it.
        document.body!!.setAttribute("data-phase", "album")
        val dense = min(window.devicePixelRatio, 2.0)
        val top = find("hero")
        top.innerHTML = ""
        val space = top.getBoundingClientRect()
        val picture = hero(game.round, space.width * dense, space.height * dense)
        picture.addEventListener("click", { if (game.since > Game.READY) (game.round.worst ?: game.round.prints.lastOrNull())?.let(::enlarge) })
        top.appendChild(picture)
        val stars = document.createElement("figcaption")
        stars.textContent = (game.round.worst ?: game.round.prints.lastOrNull())?.stars?.takeIf { it > 0 }?.let { "★ $it" }.orEmpty()
        top.appendChild(stars)
        become()
    }

    /** A friend was there who hasn't had the camera yet. */
    val swaps get() = game.friend && game.rival == null

    /** A tap on a picture brings it closer, another one puts it back. */
    private fun enlarge(print: Print) {
        val dense = min(window.devicePixelRatio, 2.0)
        val large = Photo(print, window.innerWidth * 0.92 * dense, window.innerHeight * 0.88 * dense)
        for (g in print.flaws.indices) large.mark(large.image.pen(), g, 1.0)
        val box = find("large")
        box.innerHTML = ""
        box.appendChild(large.image)
        document.body!!.setAttribute("data-page", "large")
        sound.slide()
    }

    /** Shows who the player is now. */
    fun become() {
        val round = game.round
        say("name", name(round.me))
        sound.hello(look(round.me))
        met = time
        val code = QrCode.of(HOME + "#" + round.encode())!!
        val box = find("code") as HTMLCanvasElement
        val dot = 4
        box.width = (code.size + 8) * dot
        box.height = box.width
        val p = box.pen()
        p.fill("#ffffff") { rect(0.0, 0.0, box.width.toDouble(), box.height.toDouble()) }
        p.fill(INK) { for (y in 0 until code.size) for (x in 0 until code.size) if (code[x, y]) rect((x + 4.0) * dot, (y + 4.0) * dot, dot.toDouble(), dot.toDouble()) }
    }

    private var met = 0.0

    private fun me() {
        val c = find("me") as HTMLCanvasElement
        val p = c.pen()
        p.clearRect(0.0, 0.0, c.width.toDouble(), c.height.toDouble())
        val look = look(game.round.me).copy(number = number(game.round.me))
        val t = time - met
        val who = Manner(null, 0.0, 0.2, 2.2, Rng(game.round.me).unit())
        // Smiles, gets tired of it, and starts again.
        val face = act(who, 3 + t, (t - 0.6).takeIf { it >= 0 }?.mod(4.0))
        val drop = 1 - ease(t, 0.0, 0.25)
        face[Dial.HOP] = drop
        face[Dial.STRETCH] += -0.25 * max(0.0, 1 - abs(t - 0.32) * 7)
        p.at(c.width / 2.0, c.height - 14.0, min(300 / (look.height + 60), 300 / (look.base * 2.7))) { figure(look, face, null, 330.0) }
    }

    /** The page behind the code: somebody's pictures, on their own phone. */
    fun theirs(round: Round) {
        document.body!!.setAttribute("data-page", "theirs")
        say("theirs-name", "You're ${name(round.me)}!")
        // Letters in a picture need their font first.
        val fonts = document.asDynamic().fonts
        js("Promise").all(arrayOf(fonts.load("40px 'Lilita One'"), fonts.load("700 30px Figtree"))).then({ _: dynamic -> page(round) }, { _: dynamic -> page(round) })
    }

    private fun page(round: Round) {
        val picture = poster(round)
        find("poster").appendChild(picture)
        find("keep").addEventListener("click", { keep(picture, "nobody-blink-${name(round.me).lowercase().replace(' ', '-')}.png", "I had one job: nobody blinks. $HOME") })
        find("try").addEventListener("click", {
            window.history.replaceState(null, "", window.location.pathname + window.location.search)
            document.body!!.removeAttribute("data-page")
        })
    }

    fun mine() = poster(game.round)
}

/** Shares a picture where the device can, and saves it where it can't. */
fun keep(picture: HTMLCanvasElement, name: String, text: String) = picture.asDynamic().toBlob({ blob: dynamic ->
    val save = {
        val a = document.createElement("a").asDynamic()
        a.href = js("URL").createObjectURL(blob)
        a.download = name
        a.click()
        window.setTimeout({ js("URL").revokeObjectURL(a.href) }, 10_000)
    }
    val file = js("(function (b, n) { try { return new File([b], n, { type: 'image/png' }) } catch (e) { return null } })")(blob, name)
    val navigator = window.navigator.asDynamic()
    val touch = window.matchMedia("(pointer: coarse)").matches
    if (touch && file != null && navigator.canShare && navigator.canShare(js("({})").unsafeCast<Any>().also { it.asDynamic().files = arrayOf(file) }) == true) {
        val what = js("({})")
        what.files = arrayOf(file)
        what.text = text
        // Not shared because the visitor changed their mind: nothing to do.
        navigator.share(what).catch { e: dynamic -> if (e.name != "AbortError") save() }
    } else save()
}, "image/png")
