// Plays the built page in a real browser, the way it is used at a booth. Needs Node and Playwright with its Chromium:
//   ./gradlew :web:booth
// or, for a page in another folder:
//   node web/check/booth.cjs <folder> [words in the name of a check]
// Playwright is found next to this project or among the global packages: npm install -g playwright && npx playwright install chromium
// Every page gets a clock that moves only when told, so a whole round takes a few seconds and a page that hangs is noticed.
const { execSync } = require('child_process')
const { chromium, devices } = (() => { try { return require('playwright') } catch { return require(execSync('npm root -g').toString().trim() + '/playwright') } })()
const { createServer } = require('http')
const { readFileSync, existsSync } = require('fs')
const { join, extname } = require('path')

const SITE = process.argv[2] ?? join(__dirname, '../build/site')
const TYPES = { '.html': 'text/html', '.mjs': 'text/javascript', '.js': 'text/javascript', '.css': 'text/css', '.svg': 'image/svg+xml' }

/** The page's clock, two gamepads, and somebody who plays. */
function control() {
  let now = 0, last = 0
  const frames = new Map()
  performance.now = () => now
  window.requestAnimationFrame = (f) => (frames.set(++last, f), last)
  window.pads = []
  navigator.getGamepads = () => pads.map((p) => ({ axes: [p.x ?? 0, 0], buttons: Array.from({ length: 17 }, (_, i) => ({ pressed: p.down?.includes(i) ?? false })) }))
  window.phase = () => document.body.dataset.phase
  window.step = (n) => {
    for (let i = 0; i < n; i++) {
      now += 1000 / 60 + 1e-6
      const due = [...frames.values()]
      frames.clear()
      for (const f of due) f(now)
    }
    return phase()
  }
  window.finger = (type, x, y, id = 1) => (document.elementFromPoint(x, y) ?? document.body).dispatchEvent(new PointerEvent(type, { clientX: x, clientY: y, pointerId: id, isPrimary: id === 1, bubbles: true }))
  window.tap = (x, y, id) => { finger('pointerdown', x, y, id); finger('pointerup', x, y, id) }
  const hit = new Map()
  /** Pokes one of those who need it, or fetches them, and gives everybody time to react. */
  window.help = () => {
    const { wrong, number } = game()
    const q = wrong.find((w) => w.flaw !== 'hey!' && (['NURSERY', 'PIES'].includes(game().special) || ['zzz', 'pigeon!', 'photobomb!'].includes(w.flaw) || !(now - hit.get(number + '/' + w.guest) < 900)))
    if (!q) return
    hit.set(number + '/' + q.guest, now)
    finger('pointerdown', q.x, q.y)
    if (q.to != null) { step(3); finger('pointermove', (q.x + q.to) / 2, q.y); step(3); finger('pointermove', q.to, q.y) }
    finger('pointerup', q.to ?? q.x, q.y)
  }
  /** Everything that was written into pictures, and in which letters. */
  window.written = []
  const write = CanvasRenderingContext2D.prototype.fillText
  CanvasRenderingContext2D.prototype.fillText = function (t, ...a) { if (written.length < 20000) { const m = this.getTransform(), k = innerWidth / this.canvas.width; written.push([String(t), this.font, (m.a * a[0] + m.c * a[1] + m.e) * k, (m.b * a[0] + m.d * a[1] + m.f) * k]) } return write.call(this, t, ...a) }
  window.lost = () => document.querySelectorAll('#hearts .lost').length
  window.key = (code, key = code) => window.dispatchEvent(new KeyboardEvent('keydown', { code, key, bubbles: true }))
}

const wait = (ms) => new Promise((r) => setTimeout(r, ms))
/** Fails if the page doesn't answer. */
const answer = (p, what, arg) => Promise.race([p.evaluate(what, arg), wait(60000).then(() => { throw new Error('the page hangs') })])
const text = (p, id) => answer(p, (id) => document.getElementById(id).textContent, id)
const same = (is, should, what) => { if (is !== should) throw new Error(`${what}: ${is} instead of ${should}`) }
const phase = (p) => answer(p, () => phase())
const seen = (p, id) => answer(p, (id) => document.getElementById(id).checkVisibility(), id)

/** Nobody does anything for so many ticks. Not all of them at once, or a busy machine looks like a page that hangs. */
async function pass(p, ticks) { for (let i = 0; i < ticks; i += 100) await answer(p, (n) => step(n), Math.min(100, ticks - i)) }

/** Plays well up to group [to], and gives back the phase it ended in. */
async function well(p, to) {
  for (let i = 0; i < 400; i++) {
    const s = await answer(p, (to) => {
      for (let i = 0; i < 12; i++) {
        if (game().number >= to && phase() === 'pose' || phase() === 'album') break
        if (phase() === 'title' || phase() === 'pose') help()
        step(13)
      }
      return phase() + ' ' + game().number
    }, to)
    const [now, number] = s.split(' ')
    if (now === 'album' || now === 'pose' && +number >= to) return now
  }
  throw new Error('stuck at ' + await answer(p, () => phase() + ' ' + game().number))
}

/** Somebody touches only the wall any more, or keys that nobody has, until the album. */
async function idle(p, keyboard = false) {
  for (let i = 0; i < 60; i++) if (await answer(p, (keyboard) => { for (let i = 0; i < 10 && phase() !== 'album'; i++) { step(10); if (phase() === 'pose') keyboard ? key('Digit9', '9') : tap(2, 2) }; return phase() }, keyboard) === 'album') return
  throw new Error('no album')
}

/** The album is there, with everything in it. */
async function album(p) {
  same(await phase(p), 'album', 'the end of a round')
  if (!/^\d+ stars?$/.test(await text(p, 'score'))) throw new Error('the score: ' + await text(p, 'score'))
  if (!(await text(p, 'name')).includes(' ')) throw new Error('no name: ' + await text(p, 'name'))
  same(await answer(p, () => {
    const c = document.querySelector('#hero canvas')
    // One color everywhere is no picture.
    const d = c.getContext('2d').getImageData(0, 0, c.width, c.height).data
    const colors = new Set()
    for (let i = 0; i < d.length; i += 4 * 997) colors.add(d[i] << 16 | d[i + 1] << 8 | d[i + 2])
    return colors.size > 5
  }), true, 'the large picture')
}

const checks = {
  async 'one round after the other, with a mouse'(open) {
    const p = await open()
    const names = new Set()
    for (let i = 0; i < 3; i++) {
      same(await phase(p), 'title', 'before round ' + (i + 1))
      await well(p, 2 + i)
      await idle(p)
      await album(p)
      names.add(await text(p, 'name'))
      await answer(p, () => step(90))
      await p.locator('#again').click({ noWaitAfter: true })
      await answer(p, () => step(5))
    }
    if (names.size < 2) throw new Error('everybody is ' + [...names])
    same(await text(p, 'best-what'), 'Best today', 'the card on the title')
    if (!/^★ \d+$/.test(await text(p, 'best-score')) || !names.has(await text(p, 'best-name'))) throw new Error('the best is ' + await text(p, 'best'))
  },

  async 'the album shows any picture, the baby and the flock, too'(open) {
    await Promise.all([1, 4, 5, 7, 8].map(async (n) => {
      const p = await open()
      await well(p, n)
      await idle(p)
      await album(p)
      await p.close()
    }))
  },

  async 'somebody good fills the film, with every kind of group'(open) {
    const p = await open()
    const kinds = new Set()
    for (let n = 1; n <= 24; n++) { if (await well(p, n) === 'album') break; kinds.add(await answer(p, () => game().special)) }
    await album(p)
    same(await answer(p, () => document.querySelectorAll('#prints figure').length), 6, 'pictures in the album')
    // A film that ended well has its last picture on the wall, and not the worst.
    const last = await answer(p, () => { const s = getComputedStyle(document.querySelector('#hero canvas')); const c = document.querySelector('#hero canvas'); const [r, g, b] = c.getContext('2d').getImageData(4, 4, 1, 1).data; return [s.display !== 'none', r + g + b < 330] })
    same(last.join(), 'true,true', 'the stage of the last picture')
    const { stars, number } = await answer(p, () => ({ stars: game().stars, number: game().number }))
    if (number < 23 || stars < 250) throw new Error(`${stars} stars and ${number + 1} pictures`)
    for (const k of ['FINALE', 'TROPHY', 'REUNION', 'SPY', 'PARK', 'PIES', 'NURSERY', 'WALLFLOWERS']) if (!kinds.has(k)) throw new Error('no ' + k)
  },

  async 'poking without looking gets nowhere'(open) {
    // Some games have more groups that forgive it, so the middle one of five counts. In 20 games it was 4 to 11 groups, where an ordinary hand gets 23.
    const all = await Promise.all([1, 2, 3, 4, 5].map(async () => {
      const p = await open()
      await well(p, 1)
      for (let i = 0; i < 400 && await phase(p) !== 'album'; i++) await answer(p, (i) => { for (let k = 0; k < 8; k++) { tap(innerWidth * (0.2 + 0.1 * ((i * 8 + k) % 7)), innerHeight * 0.5); step(15) } }, i)
      const end = await answer(p, () => [game().number, game().stars])
      await p.close()
      return end
    }))
    const [far, stars] = [0, 1].map((k) => all.map((one) => one[k]).sort((a, b) => a - b))
    if (far[2] > 11 || far[4] > 15 || stars[2] > 90) throw new Error(`${far} groups and ${stars} stars without looking`)
  },

  async 'a round with nothing but a keyboard'(open) {
    const p = await open()
    await answer(p, () => { key('Digit1', '1'); step(30); key('Digit2', '2'); step(5) })
    same(await phase(p), 'pose', 'after two keys')
    for (let i = 0; i < 40 && await answer(p, () => game().number) < 1; i++) await answer(p, () => { if (game().wrong.length) { key('ArrowRight'); step(10); key('Space', ' ') }; step(20) })
    same(await answer(p, () => game().number >= 1), true, 'the second group')
    same(await text(p, 'bomb-key'), 'B', 'the key of the friend')
    await idle(p, true)
    await answer(p, () => { step(100); key('Space', ' '); step(5) })
    same(await phase(p), 'title', 'after the album')
  },

  async 'a round with nothing but a gamepad, and a friend with another'(open) {
    const p = await open()
    const press = (n) => answer(p, (n) => { pads[n].down = [0]; step(2); pads[n].down = []; step(8) }, n)
    await answer(p, () => { pads = [{}, {}] })
    await press(0)
    same(await phase(p), 'pose', 'after a press')
    for (let i = 0; i < 80 && await answer(p, () => game().number) < 1; i++) {
      await answer(p, () => { pads[0].x = 1; step(2); pads[0].x = 0; step(6) })
      if (await answer(p, () => phase() === 'reveal' || game().wrong.length > 0)) await press(0)
    }
    await answer(p, () => step(40))
    await press(1)
    same(await answer(p, () => game().bomb > 0), true, 'the friend is in the picture')
    await idle(p)
    await answer(p, () => step(100))
    await press(0)
    same(await phase(p), 'title', 'after the album')
  },

  async 'the keyboard belongs to the friend while somebody plays with a mouse'(open) {
    const p = await open()
    await well(p, 1)
    await answer(p, () => step(40))
    same(await text(p, 'bomb-key'), 'Any key', 'the key')
    await answer(p, () => { key('KeyK', 'k'); step(20) })
    same(await answer(p, () => game().bomb > 0), true, 'the friend is in the picture')
    // On the right, where the key is.
    same(await answer(p, () => { const q = game().wrong[0]; return q.flaw + (q.x > innerWidth / 2) }), 'photobomb!true', 'the place')
    await answer(p, () => { const q = game().wrong[0]; tap(q.x, q.y); step(15) })
    same(await answer(p, () => game().bomb), 0, 'after a tap')
    // Another key before the finger comes, and they are somewhere else. Whoever pokes where they were has missed, and nobody gets angry.
    const [here, there, angry] = await answer(p, () => {
      step(20); key('KeyA', 'a'); step(20)
      const a = game().wrong[0]; key('KeyP', 'p'); step(4); tap(a.x, a.y); step(24)
      const b = game().wrong[0]; const angry = game().wrong.some((w) => w.flaw === 'hey!'); tap(b.x, b.y); step(15)
      return [a.x < innerWidth / 2 && a.flaw, b.x > innerWidth / 2 && b.flaw, angry]
    })
    same(here + there + angry, 'photobomb!photobomb!false', 'from one side to the other')
    same(await answer(p, () => game().bomb), 0, 'after they were caught')
    // Shortcuts of the browser are nobody's business.
    await answer(p, () => { step(30); window.dispatchEvent(new KeyboardEvent('keydown', { code: 'KeyR', key: 'r', ctrlKey: true })); step(3) })
    same(await answer(p, () => game().bomb), 0, 'after a shortcut')
  },

  async 'a friend in the picture gets the point, and only faces that are wrong cost a heart'(open) {
    const p = await open()
    await well(p, 2)
    same(await answer(p, () => lost()), 0, 'hearts lost before')
    // Everybody is ready, and then the friend comes up and stays.
    const ready = () => answer(p, () => {
      step(35)
      for (let i = 0; i < 90 && phase() === 'pose' && game().wrong.length; i++) { help(); for (let k = 0; k < 6 && game().wrong.length; k++) step(1) }
      return phase() + game().wrong.length
    })
    same(await ready(), 'pose0', 'everybody is ready')
    same(await answer(p, () => { key('KeyK', 'k'); for (let i = 0; i < 90 && phase() === 'pose'; i++) step(1); return phase() }), 'reveal', 'the camera waits no longer')
    await answer(p, () => step(130))
    same(await text(p, 'verdict'), '★ 5 for your friend!', 'the verdict')
    same(await text(p, 'friend'), 'Player 2: ★ 5', 'on the button')
    same(await answer(p, () => lost()), 0, 'hearts lost')
    // One key at the start of a picture helps nobody: whoever does nothing loses a heart, and a friend who has gone gets nothing.
    const nothing = (when) => answer(p, (when) => { for (let i = 0; i < 300 && phase() !== 'pose'; i++) step(1); step(35); tap(2, 2); for (let i = 0; i < 1200 && phase() === 'pose'; i++) { if (when === 'early' ? i === 5 : game().left < 20 && !game().bomb) key('KeyK', 'k'); step(1) } step(130) }, when)
    await nothing('early')
    same(await answer(p, () => lost()) + await text(p, 'friend'), '1Player 2: ★ 5', 'after a friend who came too early')
    // Sent away in time, but time was up because of it. That's worth something, too, but less.
    await answer(p, () => {
      for (let i = 0; i < 300 && phase() !== 'pose'; i++) step(1)
      step(35)
      tap(2, 2)
      let tries = 0
      for (let i = 0; i < 1500 && phase() === 'pose'; i++) { if (game().left === 20 && !tries++) { key('KeyK', 'k'); step(15); const b = game().wrong.find((w) => w.flaw === 'photobomb!'); tap(b.x, b.y) } step(1) }
      step(130)
    })
    same(await answer(p, () => lost()) + await text(p, 'friend') + await text(p, 'fast'), '2Player 2: ★ 7★ 2 for your friend!', 'after a friend who was sent away late')
    // Whoever is in the picture gets something, but the faces were wrong anyway.
    await nothing('late')
    same(await answer(p, () => lost()) + await text(p, 'friend'), '3Player 2: ★ 12', 'after a friend who came late')
    same(await text(p, 'fast'), '★ 5 for your friend!', 'the smaller verdict')
  },

  async 'whatever a friend hits, the album stays, and then the two swap places'(open) {
    const p = await open()
    // Somebody alone has tried a key, and that's nobody to swap places with.
    await well(p, 1)
    await answer(p, () => { step(30); key('Space', ' '); step(20); const q = game().wrong[0]; tap(q.x, q.y) })
    await idle(p)
    same(await text(p, 'again'), 'Next, please!', 'the button after one key')
    if (/friend/.test(await text(p, 'bombs'))) throw new Error('an imaginary friend: ' + await text(p, 'bombs'))
    await answer(p, () => step(100))
    await p.locator('#again').click({ noWaitAfter: true })
    await answer(p, () => step(5))
    await well(p, 2)
    // Twice, because somebody alone tries a key once, too.
    await answer(p, () => { step(30); key('KeyK', 'k'); step(20); const q = game().wrong[0]; tap(q.x, q.y); step(40); key('KeyG', 'g'); step(5) })
    await idle(p)
    const score = parseInt(await text(p, 'score'))
    // What the friend has ruined is what the friend starts with.
    const lead = await answer(p, () => +(document.getElementById('bombs').textContent.match(/★ (\d+)/)?.[1] ?? 0))
    await answer(p, () => { for (let i = 0; i < 40; i++) { key(['Space', 'Enter', 'KeyK', 'KeyB'][i % 4], [' ', 'Enter', 'k', 'b'][i % 4]); step(5) } })
    same(await phase(p), 'album', 'after a lot of keys')
    same(await text(p, 'again'), 'Swap places!', 'the button')
    await p.locator('#again').click({ noWaitAfter: true })
    await answer(p, () => step(5))
    same(await text(p, 'go'), "Your friend's turn!", 'on the title')
    same(await text(p, 'best-what') + await text(p, 'best-score'), 'To beat★ ' + score, 'on the card')
    // They change seats and laugh about the last page, and nothing gets lost.
    await pass(p, 1800)
    same(await text(p, 'go'), "Your friend's turn!", 'half a minute later')
    // There is always somebody on the title who needs a poke, or nobody knows what to do.
    const rest = await answer(p, () => { let most = 0, now = 0; for (let i = 0; i < 150; i++) { step(10); now = game().wrong.length ? 0 : now + 10; most = Math.max(most, now) }; return most })
    if (rest > 180) throw new Error(`nobody needs anything for ${rest} ticks`)
    same(await text(p, 'go'), "Your friend's turn!", 'almost a minute later')
    await well(p, 1)
    await answer(p, () => step(5))
    if (score > 20 + lead) same(await text(p, 'goal'), 'Beat ' + score, 'in the game')
    if (parseInt((await text(p, 'count')).slice(2)) < lead) throw new Error('the friend starts with less than ' + lead)
    await well(p, 8)
    await answer(p, () => step(5))
    if (!/^\d+ ahead!$/.test(await text(p, 'goal'))) throw new Error('later: ' + await text(p, 'goal'))
    await idle(p)
    same(await text(p, 'score'), 'You win!', 'the verdict')
    const [mine, theirs] = (await text(p, 'rank')).split(' to ').map(Number)
    if (!(mine > theirs) || !/^Photobombs: ★ \d+ to ★ \d+$/.test(await text(p, 'bombs'))) throw new Error('the numbers: ' + await text(p, 'rank') + ', ' + await text(p, 'bombs'))
    same(await text(p, 'again'), 'Rematch!', 'the button')
    await answer(p, () => step(100))
    await p.locator('#again').click({ noWaitAfter: true })
    await answer(p, () => step(5))
    same(await text(p, 'go'), 'Rematch! Swap places!', 'after both have played')
    // Whoever goes away in the middle of the match leaves a title for everybody.
    await well(p, 2)
    await answer(p, () => { step(30); key('KeyK', 'k'); step(20); const q = game().wrong[0]; tap(q.x, q.y); step(40); key('KeyG', 'g'); step(5) })
    await idle(p)
    await answer(p, () => step(100))
    await p.locator('#again').click({ noWaitAfter: true })
    await pass(p, 4000)
    if (await text(p, 'go') === "Your friend's turn!") throw new Error('the match is still open')
  },

  async 'whoever pokes once and goes away leaves a title, not a frozen game'(open) {
    for (const n of [0, 1, 3]) {
      const p = await open()
      if (n) await well(p, n)
      else await answer(p, () => { tap(2, 2); const f = game().faces[0]; tap(f.x, f.y); step(5) })
      same(await phase(p), 'pose', 'after a poke')
      await pass(p, 1250)
      same(await answer(p, () => phase() + game().number), 'title0', '20 seconds after somebody left picture ' + (n + 1))
      await p.close()
    }
  },

  async 'the name of the event is on the title, on every picture and in the link, in its own letters'(open) {
    const p = await open('', undefined, true, () => localStorage.setItem('blink.event', 'Test Finals'))
    same(await text(p, 'event'), 'Test Finals', 'on the title')
    await well(p, 2)
    await answer(p, () => { for (let i = 0; i < 900 && phase() !== 'reveal'; i++) step(1); step(60) })
    const rim = (q) => answer(q, () => [...new Set(written.filter(([t]) => t.includes('Test Finals')).map(([, f]) => f))].join())
    if (!(await rim(p)).includes('Figtree')) throw new Error('on the picture: ' + await rim(p))
    same(await answer(p, () => document.fonts.check('800 30px Figtree')), true, 'the font is there')
    await idle(p)
    const code = await answer(p, () => localStorage.getItem('blink.book').split('\n').pop().split(' ')[1])
    const q = await open('#' + code, devices['iPhone 13'], false)
    await q.waitForSelector('#poster canvas')
    if (!(await rim(q))) throw new Error('the phone does not know the event')
  },

  async 'on a phone two fingers work at once, and nobody else gets a button'(open) {
    const p = await open('', devices['iPhone 13'])
    await answer(p, () => { const [a, b] = game().faces; finger('pointerdown', a.x, a.y, 1); finger('pointerdown', b.x, b.y, 2); step(4); finger('pointerup', a.x, a.y, 1); finger('pointerup', b.x, b.y, 2) })
    same(await answer(p, () => { for (let i = 0; i < 60 && phase() !== 'reveal'; i++) step(1); return phase() }), 'reveal', 'after one touch with two fingers')
    await well(p, 1)
    await answer(p, () => step(40))
    same(await seen(p, 'bomb'), false, 'the button for a friend')
    await p.touchscreen.tap(195, 300)
    same(await phase(p), 'pose', 'after a real tap')
  },

  async 'whoever is shy has to be fetched'(open) {
    for (const device of [undefined, devices['iPhone 13']]) {
      const p = await open('', device)
      // They come somewhere in the first dozen groups.
      for (let n = 4; await answer(p, () => game().special) !== 'WALLFLOWERS'; n++) await well(p, n)
      const missing = () => answer(p, () => game().wrong.filter((w) => w.flaw === 'wait!').length)
      await answer(p, () => step(40))
      const all = await missing()
      if (all < 3) throw new Error('only ' + all + ' are shy')
      await answer(p, () => { const q = game().wrong[0]; tap(q.x, q.y); step(30) })
      same(await missing(), all, 'after a tap')
      await answer(p, () => { const q = game().wrong[0]; finger('pointerdown', q.x, q.y); step(3); finger('pointermove', q.x + (q.to - q.x) * 0.2, q.y); step(3); finger('pointerup', q.x + (q.to - q.x) * 0.2, q.y); step(30) })
      same(await missing(), all, 'let go too early')
      await answer(p, () => { const q = game().wrong[0]; finger('pointerdown', q.x, q.y); step(3); finger('pointermove', q.to, q.y); step(3); finger('pointerup', q.to, q.y); step(30) })
      same(await missing(), all - 1, 'after they were fetched')
      await p.close()
    }
  },

  async 'one stroke makes a whole row jump, and sends a whole flock away'(open) {
    for (const device of [undefined, devices['iPhone 13']]) {
      // Along one row and back along the next, in as few steps as a fast hand leaves.
      const stroke = (p) => answer(p, () => {
        const rows = []
        for (const q of game().faces.sort((a, b) => a.y - b.y)) rows.at(-1) && q.y - rows.at(-1)[0].y < q.r * 2 ? rows.at(-1).push(q) : rows.push([q])
        const way = rows.flatMap((row, n) => row.sort((a, b) => (a.x - b.x) * (n % 2 ? -1 : 1)))
        finger('pointerdown', way[0].x, way[0].y)
        for (const q of way) { finger('pointermove', q.x, q.y); step(3) }
        finger('pointerup', way.at(-1).x, way.at(-1).y)
        for (let i = 0; i < 60 && phase() === 'pose'; i++) step(1)
        return phase()
      })
      for (const what of ['jump', 'PARK']) {
        for (let game = 0; ; game++) {
          if (game > 8) throw new Error('no ' + what)
          const p = await open('', device)
          let there = false
          for (let n = 2; n < 14 && !there; n++) if (await well(p, n) === 'album') break
          else there = await answer(p, (what) => what === 'jump' ? document.getElementById('call').textContent.startsWith('Jump') : game().special === what, what)
          if (there) {
            await answer(p, (n) => step(n), what === 'jump' ? 30 : 130)
            same(await stroke(p), 'reveal', 'after a stroke, ' + what)
            await p.close()
            break
          }
          await p.close()
        }
      }
    }
  },

  async 'a finger goes on at once where the friend has just been, with whoever needs it'(open) {
    // Large ones who take many pokes, with a friend who comes up in front of them and goes somewhere else.
    const p = await open()
    let seen = 0
    for (let i = 0; i < 8 && seen < 3; i++) {
      const left = await answer(p, () => {
        for (let n = 0; n < 2500 && !(phase() === 'pose' && game().special === 'NURSERY' && game().number > 0); n++) {
          if (phase() === 'pose' || phase() === 'title') help()
          if (phase() === 'album') { step(100); document.getElementById('again').click() }
          step(6)
        }
        if (phase() !== 'pose') return null
        step(40)
        key('KeyG', 'g')
        step(25)
        // The friend goes to the side, and five quick pokes find the large one where the friend was a moment ago.
        key('KeyQ', 'q')
        for (let k = 0; k < 5; k++) { step(5); const f = game().faces[0]; tap(f.x, f.y) }
        step(20)
        const left = game().wrong.map((w) => w.flaw).filter((f) => f !== 'photobomb!').join()
        for (let n = 0; n < 200 && phase() === 'pose'; n++) step(6)
        return left
      })
      if (left === null) continue
      seen++
      same(left, '', 'what is still wrong with somebody large')
    }
    if (seen === 0) throw new Error('nobody large came')
  },

  async 'a friend who dodges can be caught, on an upright screen, too'(open) {
    // There the next place is so close that it lies where the friend has just been.
    for (const [width, height] of [[820, 1180], [1080, 1920], [390, 844]]) {
      const p = await open('', { viewport: { width, height } })
      let caught = 0
      for (let i = 0; i < 30 && caught < 6; i++) {
        const end = await answer(p, (i) => {
          if (phase() === 'album') { step(100); document.getElementById('again').click(); step(5) }
          for (let n = 0; n < 2000 && !(phase() === 'pose' && game().number > 0); n++) { if (phase() === 'pose' || phase() === 'title') help(); step(6) }
          for (let n = 0; n < 600 && phase() === 'pose' && game().wrong.length; n++) { help(); step(3) }
          const [from, to] = ['QE', 'ET', 'TU', 'UT', 'TE', 'EQ'][i % 6]
          key('Key' + from, from.toLowerCase())
          step(26)
          if (phase() !== 'pose' || game().wrong.some((w) => w.flaw !== 'photobomb!')) return 'not ready'
          key('Key' + to, to.toLowerCase())
          step(20)
          const b = game().wrong.find((w) => w.flaw === 'photobomb!')
          if (phase() !== 'pose' || !b) return 'not ready'
          tap(b.x, b.y)
          step(13)
          return game().bomb === 0 ? 'caught' : 'missed from ' + from + ' to ' + to
        }, i)
        if (end === 'not ready') continue
        same(end, 'caught', `a finger on the face, ${width}x${height}`)
        caught++
      }
      if (caught < 6) throw new Error(`${width}x${height}: only ${caught} tries`)
    }
  },

  async 'a pie is rubbed off, and a spy is found'(open) {
    for (const device of [undefined, devices['iPhone 13']]) {
      const p = await open('', device)
      const until = async (special) => { for (let n = 4; await answer(p, () => game().special) !== special; n++) { if (await phase(p) === 'album') throw new Error('no ' + special); await well(p, n) } }
      await until('PIES')
      const yuck = () => answer(p, () => game().wrong.filter((w) => w.flaw === 'yuck!').length)
      await answer(p, () => step(40))
      const all = await yuck()
      // One finger, down once, left and right.
      await answer(p, () => { const q = game().wrong[0]; finger('pointerdown', q.x, q.y); for (let i = 1; i < 40; i++) { finger('pointermove', q.x + 30 * Math.sin(i / 2), q.y); step(1) } finger('pointerup', q.x, q.y); step(3) })
      const left = await yuck()
      if (left >= all) throw new Error(`${left} of ${all} pies are left`)
      // A photobomber beside a pie. Whoever pokes them in the face means them.
      if (!device) for (const [code, pokes] of [['KeyK', 1], ['KeyP', 2], ['KeyQ', 2]]) {
        same(await answer(p, ([code, pokes]) => { key(code, code[3].toLowerCase()); step(20); const was = game().bomb; for (let i = 0; i < pokes; i++) { const b = game().wrong.find((w) => w.flaw === 'photobomb!'); if (b) tap(b.x, b.y); step(3) } step(20); const left = game().bomb; step(60); return (was > 0) + ' ' + left }, [code, pokes]), 'true 0', 'a photobomber beside a pie, ' + code)
      }
      await p.close()
      const o = await open('', device)
      for (let n = 4; await answer(o, () => game().special) !== 'SPY'; n++) await well(o, n)
      await answer(o, () => step(40))
      same(await answer(o, () => game().wrong.map((w) => w.flaw).join()), 'a spy!', 'who is wrong')
      await answer(o, () => { const q = game().wrong[0]; tap(q.x, q.y); step(20); tap(q.x, q.y) })
      same(await answer(o, () => { for (let i = 0; i < 80 && phase() !== 'reveal'; i++) step(1); return phase() }), 'reveal', 'after the spy was found')
      await o.close()
    }
  },

  async 'an empty booth shows what to do, and goes back to its title'(open) {
    const p = await open()
    await pass(p, 700)
    same(await answer(p, () => document.body.classList.contains('demo')), true, 'the camera plays by itself')
    // Whoever comes along gets the title first.
    await answer(p, () => { tap(innerWidth / 2, innerHeight / 2); step(5) })
    same(await answer(p, () => document.body.classList.contains('demo') + phase()), 'falsetitle', 'after a tap')
    // Somebody begins and walks away.
    await well(p, 1)
    await idle(p)
    // The last page stays for a minute.
    await pass(p, 500)
    same(await phase(p), 'album', 'a few seconds after the end')
    await pass(p, 2600)
    // Somebody is still there and looks at a picture, so the minute starts again.
    await p.locator('#prints figure').first().click({ noWaitAfter: true })
    await pass(p, 2600)
    same(await phase(p) + await seen(p, 'large'), 'albumtrue', 'less than a minute after the last touch')
    await pass(p, 1300)
    same(await phase(p) + await seen(p, 'large'), 'titlefalse', 'a minute after the last touch, and the picture is gone, too')
    await pass(p, 3000)
    same(await phase(p), 'title', 'and a while later')
  },

  async 'nobody is far away or covered, on any screen'(open) {
    const screens = [[1280, 720], [1920, 1080], [1024, 768, true], [1080, 1920, true], [768, 1024, true], [844, 390, true], [667, 375, true], [390, 664, true], [360, 780, true]]
    const one = async ([width, height, touch]) => {
      const p = await open('', { viewport: { width, height }, hasTouch: touch, isMobile: touch }, true, () => localStorage.setItem('blink.event', 'The Greatest Grand Finals 27'))
      // The headline comes in large, and then it has to fit, too, however long it is.
      const wide = await p.evaluate(() => {
        const e = document.getElementById('call'), was = e.textContent
        const large = parseFloat(getComputedStyle(e).getPropertyValue('--large'))
        const all = ['Wipe them clean!', 'Everybody blink!', 'The last picture!', 'Jump together!', 'Find the spy!'].map((words) => { e.textContent = words; e.style.setProperty('display', 'block', 'important'); const r = document.createRange(); r.selectNodeContents(e); return [words, r.getBoundingClientRect().width * large / innerWidth] })
        e.textContent = was
        e.style.removeProperty('display')
        return all.filter(([, w]) => !(w > 0.2 && w < 0.97))
      })
      if (wide.length) throw new Error(`too wide at ${width}x${height}: ${wide.join(', ')}`)
      // After that, what counts is where it stays.
      await p.addStyleTag({ content: '*{animation:none!important}' })
      const look = async (where) => {
        const found = await answer(p, () => {
          const { faces, number } = game()
          const shown = (id) => { const e = document.getElementById(id); return e.checkVisibility() && e.textContent + e.id !== e.id ? [id, e] : null }
          for (const f of faces) if (!f.away) {
            if (f.x - f.r * 0.8 < 0 || f.x + f.r * 0.8 > innerWidth || f.y - f.r * 0.8 < 0 || f.y + f.r * 0.8 > innerHeight) return 'a face leaves the screen in group ' + number
            for (const id of ['call', 'bomb', 'count', 'goal', 'hearts', 'roll', 'clock']) {
              const e = document.getElementById(id)
              if (!e.checkVisibility()) continue
              // Words are only as wide as their letters.
              const range = document.createRange()
              range.selectNodeContents(e)
              const r = id === 'bomb' || id === 'clock' ? e.getBoundingClientRect() : range.getBoundingClientRect()
              const dx = Math.max(r.left - f.x, 0, f.x - r.right), dy = Math.max(r.top - f.y, 0, f.y - r.bottom)
              if (r.width > 0 && !f.hidden && Math.hypot(dx, dy) < f.r * 0.62) return `${id} covers a face in group ${number}`
            }
          }
          // A line is a bit higher than its letters.
          const boxes = ['call', 'count', 'goal', 'hearts', 'roll', 'clock', 'bomb'].map((id) => { const e = document.getElementById(id); if (!e.checkVisibility()) return null; const range = document.createRange(); range.selectNodeContents(e); return [id, id === 'bomb' || id === 'clock' ? e.getBoundingClientRect() : range.getBoundingClientRect()] }).filter((b) => b && b[1].width > 0)
          for (const [i, a] of boxes) for (const [j, b] of boxes) if (i < j && a.left < b.right && b.left < a.right && a.top < b.bottom - 8 && b.top < a.bottom - 8) return i + ' lies on ' + j
        })
        if (found) throw new Error(`${where} at ${width}x${height}: ${found}`)
      }
      const title = async (where) => {
        const off = await answer(p, () => {
          const box = (id) => { const e = id === 'h1' ? document.querySelector('h1') : document.getElementById(id); if (!e.checkVisibility() || !e.getBoundingClientRect().height) return null; if (['gear', 'mute'].includes(id) || id === 'best' && innerWidth > innerHeight) return [id, e.getBoundingClientRect()]; const range = document.createRange(); range.selectNodeContents(id === 'best' ? document.querySelector('#best span') : e); const r = range.getBoundingClientRect(); /* The headline is askew, so its box is higher than its letters. */ return [id, id === 'h1' ? new DOMRect(r.x, r.y + r.height * 0.1, r.width, r.height * 0.8) : r] }
          const boxes = ['event', 'h1', 'best', 'go', 'gear', 'mute'].map(box).filter(Boolean)
          for (const [id, r] of boxes) if (r.left < -4 || r.right > innerWidth + 4 || r.top < -4 || r.bottom > innerHeight + 4) return id + ' leaves the screen'
          for (const [i, a] of boxes) for (const [j, b] of boxes) if (i < j && a.left < b.right - 4 && b.left < a.right - 4 && a.top < b.bottom - 8 && b.top < a.bottom - 8) return i + ' lies on ' + j
          for (const f of game().faces) for (const [id, r] of boxes) if (Math.hypot(Math.max(r.left - f.x, 0, f.x - r.right), Math.max(r.top - f.y, 0, f.y - r.bottom)) < f.r * 0.62) return id + ' covers a face'
        })
        if (off) throw new Error(`${where} at ${width}x${height}: ${off}`)
      }
      await look('title')
      await title('title')
      for (let n = 1; n <= 10; n++) {
        if (await well(p, n) === 'album') break
        await answer(p, () => step(30))
        await look('group ' + n)
        const under = await answer(p, () => { const c = document.getElementById('clock').getBoundingClientRect(); return c.width > 0 && written.some(([t, , x, y]) => t === 'stranger!' && y > c.top && x > c.left && x < c.right) })
        if (under) throw new Error(`the stranger's name is behind the clock at ${width}x${height}`)
      }
      await idle(p)
      await p.waitForTimeout(900)
      const off = await answer(p, () => {
        const parts = ['score', 'rank', 'bombs', 'hero', 'prints', 'name', 'another', 'again', 'take', 'save', 'me'].map((id) => [id, document.getElementById(id)]).filter(([, e]) => e.checkVisibility() && e.getBoundingClientRect().width > 0).map(([id, e]) => [id, e.getBoundingClientRect()])
        for (const [id, r] of parts) if (r.left < -8 || r.right > innerWidth + 8 || r.top < -8 || r.bottom > innerHeight + 8 || r.height < 8) return id + ' is not on the screen'
        for (const [i, a] of parts) for (const [j, b] of parts) if (i < j && a.left < b.right - 6 && b.left < a.right - 6 && a.top < b.bottom - 6 && b.top < a.bottom - 6) return i + ' lies on ' + j
      })
      if (off) throw new Error(`album at ${width}x${height}: ${off}`)
      // The longest that can stand there, each in one line and in nobody's way.
      const long = await answer(p, () => {
        const ids = ['score', 'rank', 'bombs'], all = [['Your friend wins!', '388 to 401', 'Photobombs: ★ 25 to ★ 30'], ['401 stars', 'Picture 19 of 24', 'Your friend starts with ★ 25'], ['401 stars', 'The whole film!', 'Best today: 401']]
        const was = ids.map((id) => document.getElementById(id).textContent)
        const button = document.getElementById('again').getBoundingClientRect()
        let bad = ''
        for (const words of all) {
          ids.forEach((id, i) => { document.getElementById(id).textContent = words[i] })
          for (const id of ids) { const range = document.createRange(); range.selectNodeContents(document.getElementById(id)); const r = range.getBoundingClientRect(); if (range.getClientRects().length > 1 || r.right > innerWidth || r.right > button.left && r.left < button.right && r.bottom > button.top + 4 && r.top < button.bottom - 4) bad ||= document.getElementById(id).textContent }
        }
        ids.forEach((id, i) => { document.getElementById(id).textContent = was[i] })
        return bad
      })
      if (long) throw new Error(`no room at ${width}x${height} for "${long}"`)
      // With the best of today, and with somebody to beat.
      await answer(p, () => { step(100); document.getElementById('again').click(); step(5) })
      // A phone goes straight on.
      if (await phase(p) === 'title') await title('title with the best')
      await p.close()
    }
    // Nine pages at once are a lot for a small machine.
    await Promise.all([1, 2, 3, 4].map(async () => { while (screens.length) await one(screens.shift()) }))
  },

  async 'somebody else, a closer look and the code to take home'(open) {
    const p = await open()
    await well(p, 3)
    await idle(p)
    await answer(p, () => step(100))
    const first = await text(p, 'name')
    await p.locator('#another').click({ noWaitAfter: true })
    if (await text(p, 'name') === first) throw new Error('still ' + first)
    await p.locator('#prints figure').first().click({ noWaitAfter: true })
    same(await seen(p, 'large'), true, 'a picture up close')
    await p.locator('#large').click({ noWaitAfter: true })
    same(await seen(p, 'large'), false, 'after another click')
    same(await phase(p), 'album', 'and still')
    // What a phone finds behind the code.
    const name = await text(p, 'name')
    const code = await answer(p, () => localStorage.getItem('blink.book').split('\n').pop().split(' ')[1])
    const q = await open('#' + code, devices['iPhone 13'], false)
    same(await text(q, 'theirs-name'), `You're ${name}!`, 'on the phone')
    await q.waitForSelector('#poster canvas')
    const [file] = await Promise.all([q.waitForEvent('download'), q.locator('#keep').click({ noWaitAfter: true })])
    if (!file.suggestedFilename().endsWith('.png')) throw new Error('saved ' + file.suggestedFilename())
    await q.locator('#try').click({ noWaitAfter: true })
    await answer(q, () => step(5))
    same(await answer(q, () => phase() + document.body.hasAttribute('data-page') + location.hash), 'titlefalse', 'then a game of their own')
  },

  async 'a damaged link is just a game'(open) {
    for (const link of ['#NONSENSE', '#%', '#' + '0'.repeat(200)]) {
      const p = await open(link)
      same(await answer(p, () => phase() + document.body.hasAttribute('data-page')), 'titlefalse', link)
      await p.close()
    }
  },

  async 'the staff names the event, locks the panel and takes the table along'(open) {
    const p = await open('?check', { viewport: { width: 1280, height: 720 }, acceptDownloads: true })
    await well(p, 1)
    await idle(p)
    await answer(p, () => { step(90); document.getElementById('again').click(); step(5) })
    const hold = async () => { await p.locator('#gear').hover(); await p.mouse.down(); await wait(1200); await p.mouse.up() }
    // Visitors poke everything.
    await p.locator('#gear').click({ noWaitAfter: true })
    same(await seen(p, 'staff'), false, 'the panel after a tap')
    await hold()
    await p.fill('#staff-event', 'Test Finals')
    await p.locator('[data-shirt=GREEN]').click({ noWaitAfter: true })
    await p.fill('#staff-lock', '1234')
    const [file] = await Promise.all([p.waitForEvent('download'), p.locator('#staff-table').click({ noWaitAfter: true })])
    const lines = readFileSync(await file.path(), 'utf8').trim().split('\n')
    same(lines.length, 2, 'lines in the table')
    same(lines[0], 'day,guest,stars,code', 'the head of the table')
    await p.locator('#staff-close').click({ noWaitAfter: true })
    await answer(p, () => step(5))
    same(await text(p, 'event'), 'Test Finals', 'on the title')
    same(await answer(p, () => localStorage.getItem('blink.team')), 'GREEN', 'the shirts')
    p.on('dialog', (d) => d.accept())
    for (const [word, open] of [['wrong', false], ['1234', true]]) {
      await hold()
      same(await seen(p, 'staff'), false, 'before the password')
      await p.fill('#ask-key', word)
      await p.keyboard.press('Enter')
      same(await seen(p, 'staff'), open, 'with ' + word)
      if (!open) await p.keyboard.press('Escape')
      same(await seen(p, 'ask'), false, 'the question after ' + word)
    }
    await p.locator('#staff-crowd').click({ noWaitAfter: true })
    same(await seen(p, 'crowd'), true, 'everybody who came')
    // Somebody has left it on the screen. It has a password in front of it, and that must not be the way around it.
    await pass(p, 4000)
    same(await seen(p, 'crowd'), false, 'everybody after a minute')
    await hold()
    await p.fill('#ask-key', '1234')
    await p.keyboard.press('Enter')
    await p.locator('#staff-crowd').click({ noWaitAfter: true })
    await p.locator('#crowd-close').click({ noWaitAfter: true })
    same(await seen(p, 'crowd') || await seen(p, 'staff'), false, 'the panel after everybody was closed')
    await hold()
    await p.fill('#ask-key', '1234')
    await p.keyboard.press('Enter')
    await p.locator('#staff-clear').click({ noWaitAfter: true })
    await wait(100)
    if (!(await text(p, 'staff-count')).startsWith('Today: 0. In all: 0.')) throw new Error(await text(p, 'staff-count'))
    same(await p.locator('#staff-crowd').isDisabled(), true, 'a picture of nobody')
    // Somebody has called the staff away.
    await pass(p, 4000)
    same(await seen(p, 'staff'), false, 'the panel after a minute')
  },

  async 'a finger on the shirt of the stranger sends them away, wherever they stand'(open) {
    for (let game = 0, seen = 0; seen < 2; game++) {
      if (game > 9) throw new Error('no stranger on the right')
      const p = await open()
      for (let n = 3; n < 13 && await well(p, n) !== 'album'; n++) {
        const at = await answer(p, () => {
          for (let i = 0; i < 260 && phase() === 'pose' && game().bomb < 24; i++) step(1)
          const q = game().wrong.find((w) => w.flaw === 'photobomb!')
          return phase() === 'pose' && q && q.x > innerWidth * 0.7 ? [q.x, innerHeight - 50] : null
        })
        if (!at) continue
        await p.mouse.click(...at)
        await answer(p, () => step(16))
        same(await answer(p, () => game().bomb), 0, 'after a click on the shirt')
        same(await text(p, 'friend'), 'Player 2: ruin it!', 'and no friend has come up')
        seen++
        break
      }
      await p.close()
    }
  },

  async 'a key in every picture saves nobody who never looks'(open) {
    const all = await Promise.all([1, 2, 3].map(async () => {
      const p = await open()
      await well(p, 1)
      for (let i = 0; i < 400 && await phase(p) !== 'album'; i++) await answer(p, (i) => { for (let k = 0; k < 8; k++) { if (k % 4 === 0) key('KeyG', 'g'); tap(innerWidth * (0.2 + 0.1 * ((i * 8 + k) % 7)), innerHeight * 0.5); step(15) } }, i)
      const far = await answer(p, () => game().number)
      await p.close()
      return far
    }))
    if (all.sort((a, b) => a - b)[1] > 15) throw new Error(all + ' groups with one hand on the keyboard')
  },

  async 'once many have come, the title shows them all'(open) {
    const p = await open()
    await well(p, 1)
    await idle(p)
    // The same round, taken by a lot of people.
    await answer(p, () => { step(100); const all = []; for (let i = 0; i < 25; i++) { document.getElementById('another').click(); all.push(localStorage.getItem('blink.book').split('\n').pop()) } localStorage.setItem('blink.book', all.join('\n')); window.dispatchEvent(new StorageEvent('storage', { key: 'blink.book' })); document.getElementById('again').click(); step(5) })
    const there = () => answer(p, () => document.body.classList.contains('parade'))
    for (let i = 0; i < 40 && !await there(); i++) await answer(p, () => { for (let i = 0; i < 60 && !document.body.classList.contains('parade'); i++) step(10) })
    same(await there(), true, 'everybody')
    await answer(p, () => { tap(600, 300); step(5) })
    same(await there() + await phase(p), 'falsetitle', 'after a tap')
  },

  async 'a browser that keeps nothing and has no sound still plays'(open) {
    const p = await open('?check', undefined, true, () => {
      Object.defineProperty(window, 'localStorage', { get() { throw new Error('not allowed') } })
      delete Navigator.prototype.getGamepads
      window.AudioContext = undefined
      window.webkitAudioContext = undefined
    })
    await well(p, 2)
    await idle(p)
    await album(p)
  },

  async 'the booth goes on when the network is gone'(open) {
    const p = await open('?check', { serviceWorkers: 'allow' })
    await p.evaluate(() => navigator.serviceWorker.ready)
    await p.waitForFunction(() => navigator.serviceWorker.controller)
    await p.context().setOffline(true)
    await p.reload()
    await p.evaluate(() => document.fonts.ready)
    await answer(p, () => step(5))
    same(await well(p, 1), 'pose', 'without a network')
  },
}

async function main() {
  const server = createServer((q, r) => {
    const file = join(SITE, new URL(q.url, 'http://x').pathname.replace(/\/$/, '/index.html'))
    if (!existsSync(file)) return r.writeHead(404).end()
    r.writeHead(200, { 'content-type': TYPES[extname(file)] ?? 'application/octet-stream' }).end(readFileSync(file))
  }).listen(0)
  const browser = await chromium.launch()
  const results = []
  const one = async ([name, check]) => {
    const contexts = [], errors = []
    const open = async (link = '', device = { viewport: { width: 1280, height: 720 } }, told = true, more) => {
      const c = await browser.newContext({ serviceWorkers: 'block', ...device })
      contexts.push(c)
      if (more) await c.addInitScript(more)
      await c.addInitScript(control)
      const p = await c.newPage()
      p.on('pageerror', (e) => errors.push(e.message))
      // The page survives its own errors, and only writes them down.
      p.on('console', (m) => { if (m.type() === 'error' && !m.text().startsWith('Failed to load resource')) errors.push(m.text()) })
      await p.goto(`http://localhost:${server.address().port}/${told && !link.startsWith('?') ? '?check' + link : link}`)
      await p.waitForFunction(() => document.fonts.status === 'loaded')
      await answer(p, () => step(5))
      return p
    }
    try {
      await check(open)
      if (errors.length) throw new Error('on the page: ' + errors[0])
      console.log('ok     ' + name)
      results.push(true)
    } catch (e) {
      console.log(`FAILED ${name}\n       ${e.message}` + (errors.length ? '\n       on the page: ' + errors[0] : ''))
      results.push(false)
    }
    await Promise.race([Promise.all(contexts.map((c) => c.close())), wait(1000)])
  }
  // A few at a time, or a slow machine looks like a page that hangs.
  const todo = Object.entries(checks).filter(([name]) => name.includes(process.argv[3] ?? ''))
  await Promise.all([1, 2, 3, 4].map(async () => { while (todo.length) await one(todo.shift()) }))
  // A page that hangs would keep the browser from closing.
  await Promise.race([browser.close(), wait(3000)])
  process.exit(results.every(Boolean) ? 0 : 1)
}

main()
