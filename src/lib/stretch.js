import { glyph, layout } from './glyphs.js'

// Moves the letters of one word. All of them ride the same spring, so the word always fills its line
// while it changes. The loop runs only while something is moving.

// [stiffness, damping]
const QUICK = [150, 21] // follows the pointer, and opens the name
const SLOW = [40, 12.6] // letters changing places
const SOFT = [16, 8] // letters easing back once the pointer has left

export function stretch(svg, text, slow = false) {
  const paths = [...svg.querySelectorAll('path')]
  const still = window.matchMedia('(prefers-reduced-motion: reduce)')
  const now = [] // per letter: x, w and their speeds
  const stroke = { stem: 0, bar: 0, vs: 0, vb: 0 }
  let order = [...text].map((_, i) => i)
  let W = 0
  let H = 0
  let rest = null // the layout with no pointer near
  let goal = null
  let pointer = null
  let pace = QUICK
  let frame = 0
  let last = 0

  const draw = () => paths.forEach((p, i) => p.setAttribute('d', glyph(text[i], now[i].x, Math.max(now[i].w, 0), H, stroke.stem, stroke.bar)))

  const land = () => {
    text.split('').forEach((_, i) => (now[i] = { ...goal.at[i], vx: 0, vw: 0 }))
    Object.assign(stroke, { stem: goal.stem, bar: goal.bar, vs: 0, vb: 0 })
    draw()
  }

  const step = (t) => {
    // a frame's own time can be earlier than the event that asked for it, so the first step has a fixed length
    let dt = last ? Math.min(Math.max((t - last) / 1000, 0.001), 0.05) : 1 / 120
    last = t
    let moving = 0
    const spring = (o, key, speed, to, s) => {
      o[speed] += (pace[0] * (to - o[key]) - pace[1] * o[speed]) * s
      o[key] += o[speed] * s
      moving = Math.max(moving, Math.abs(to - o[key]), Math.abs(o[speed]) / 20)
    }
    while (dt > 0) {
      const s = Math.min(dt, 1 / 120)
      dt -= s
      moving = 0
      now.forEach((l, i) => {
        spring(l, 'x', 'vx', goal.at[i].x, s)
        spring(l, 'w', 'vw', goal.at[i].w, s)
      })
      spring(stroke, 'stem', 'vs', goal.stem, s)
      spring(stroke, 'bar', 'vb', goal.bar, s)
    }
    draw()
    if (moving > 0.1) frame = requestAnimationFrame(step)
    else {
      frame = 0
      land()
    }
  }

  const aim = (jump) => {
    if (!W || !H) return
    rest = layout(text, order, W, H)
    const pull = pointer === null ? null : (i) => {
      const { x, w } = rest.at[i]
      return 1 + 1.5 * Math.exp(-(((pointer - x - w / 2) / rest.each) ** 2))
    }
    goal = pull ? layout(text, order, W, H, pull) : rest
    // the strokes keep their weight; only the widths answer the pointer
    if (jump || still.matches || !now.length) {
      cancelAnimationFrame(frame)
      frame = 0
      land()
    } else if (!frame) {
      last = 0
      frame = requestAnimationFrame(step)
    }
  }

  const over = (e) => {
    if (still.matches) return
    pace = QUICK
    pointer = e.clientX - svg.getBoundingClientRect().left
    aim()
  }
  const out = () => {
    pointer = null
    pace = SOFT
    aim()
  }
  svg.addEventListener('pointerdown', over)
  svg.addEventListener('pointermove', over)
  svg.addEventListener('pointerleave', out)
  svg.addEventListener('pointercancel', out)

  const size = () => {
    const box = svg.getBoundingClientRect()
    if (box.width === W && box.height === H) return
    W = box.width
    H = box.height
    svg.setAttribute('viewBox', `0 0 ${W} ${H}`)
    aim(true)
  }
  const watch = new ResizeObserver(size)
  watch.observe(svg)

  return {
    show(next) {
      order = next
      pace = slow ? SLOW : QUICK
      if (W) aim()
      else size()
    },
    stop() {
      cancelAnimationFrame(frame)
      watch.disconnect()
      svg.removeEventListener('pointerdown', over)
      svg.removeEventListener('pointermove', over)
      svg.removeEventListener('pointerleave', out)
      svg.removeEventListener('pointercancel', out)
    },
  }
}
