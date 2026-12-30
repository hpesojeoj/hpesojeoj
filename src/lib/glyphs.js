// The site's own lettering: J O S E P H, drawn from straight bars and quarter circles.
// Every letter is worked out from a width, so it can stretch while its strokes stay the same weight.

const n = (v) => Math.round(v * 100) / 100

/** A box with its own radius per corner [tl, tr, br, bl], each [rx, ry]. `hole` draws it the other way round, to cut. */
function box(x0, y0, x1, y1, radii = [], hole = false) {
  const [tl, tr, br, bl] = [0, 1, 2, 3].map((i) => radii[i] ?? [0, 0])
  if (!hole) {
    return `M${n(x0 + tl[0])} ${n(y0)}H${n(x1 - tr[0])}A${n(tr[0])} ${n(tr[1])} 0 0 1 ${n(x1)} ${n(y0 + tr[1])}V${n(y1 - br[1])}A${n(br[0])} ${n(br[1])} 0 0 1 ${n(x1 - br[0])} ${n(y1)}H${n(x0 + bl[0])}A${n(bl[0])} ${n(bl[1])} 0 0 1 ${n(x0)} ${n(y1 - bl[1])}V${n(y0 + tl[1])}A${n(tl[0])} ${n(tl[1])} 0 0 1 ${n(x0 + tl[0])} ${n(y0)}Z`
  }
  return `M${n(x0 + tl[0])} ${n(y0)}A${n(tl[0])} ${n(tl[1])} 0 0 0 ${n(x0)} ${n(y0 + tl[1])}V${n(y1 - bl[1])}A${n(bl[0])} ${n(bl[1])} 0 0 0 ${n(x0 + bl[0])} ${n(y1)}H${n(x1 - br[0])}A${n(br[0])} ${n(br[1])} 0 0 0 ${n(x1)} ${n(y1 - br[1])}V${n(y0 + tr[1])}A${n(tr[0])} ${n(tr[1])} 0 0 0 ${n(x1 - tr[0])} ${n(y0)}Z`
}

/**
 * Path data for one letter.
 * @param x left edge, w width, h height, stem upright stroke, bar level stroke
 */
export function glyph(letter, x, w, h, stem, bar) {
  if (w < 0.5) return ''
  const v = Math.min(stem, w * 0.36)
  const b = bar
  const r = Math.min(w / 2, (h + b) / 4) // outer corner
  const R = [r, r]
  const I = [Math.min(Math.max(r - v, r * 0.3), w / 2 - v), Math.max(r - b, r * 0.3)] // inner corner, never sharp
  const O = [0, 0]
  const e = x + w

  switch (letter) {
    case 'J': {
      const lip = h * 0.6
      return box(x, lip, e, h, [O, O, R, R]) + box(x + v, lip, e - v, h - b, [O, O, I, I], true) + box(e - v, 0, e, lip + 1)
    }
    case 'O':
      return box(x, 0, e, h, [R, R, R, R]) + box(x + v, b, e - v, h - b, [I, I, I, I], true)
    case 'E': {
      const mid = (h - b) / 2
      return box(x, 0, x + v, h) + box(x, 0, e, b) + box(x, mid, x + w * 0.92, mid + b) + box(x, h - b, e, h)
    }
    case 'P': {
      const bowl = h * 0.62
      return box(x, 0, x + v, h) + box(x, 0, e, bowl, [O, R, R, O]) + box(x + v, b, e - v, bowl - b, [O, I, I, O], true)
    }
    case 'H': {
      const mid = (h - b) / 2
      return box(x, 0, x + v, h) + box(e - v, 0, e, h) + box(x, mid, e, mid + b)
    }
    case 'S': {
      const [ix, iy] = I
      const up = h / 2 - b / 2
      const low = h / 2 + b / 2
      const end = Math.max(h * 0.3, r)
      const cw = (px, py) => `A${n(r)} ${n(r)} 0 0 1 ${n(px)} ${n(py)}`
      const ccw = (px, py) => `A${n(ix)} ${n(iy)} 0 0 0 ${n(px)} ${n(py)}`
      return (
        `M${n(x)} ${n(r)}${cw(x + r, 0)}H${n(e - r)}${cw(e, r)}V${n(end)}H${n(e - v)}V${n(b + iy)}${ccw(e - v - ix, b)}` +
        `H${n(x + v + ix)}${ccw(x + v, b + iy)}V${n(up - iy)}${ccw(x + v + ix, up)}H${n(e - r)}${cw(e, up + r)}` +
        `V${n(h - r)}${cw(e - r, h)}H${n(x + r)}${cw(x, h - r)}V${n(h - end)}H${n(x + v)}V${n(h - b - iy)}${ccw(x + v + ix, h - b)}` +
        `H${n(e - v - ix)}${ccw(e - v, h - b - iy)}V${n(low + iy)}${ccw(e - v - ix, low)}H${n(x + r)}${cw(x, low - r)}Z`
      )
    }
    default:
      return ''
  }
}

// how wide each letter wants to be next to the others
const natural = { J: 0.85, O: 1.05, S: 0.95, E: 0.88, P: 0.95, H: 1.05 }

/**
 * Where every letter goes on a line of the given width.
 * @param order letter positions in the order they are shown; ones not in it keep a place of zero width
 * @param pull optional extra width per letter, from the pointer
 */
export function layout(text, order, W, H, pull) {
  const gap = Math.max(3, Math.min(W * 0.012, H * 0.07))
  const room = W - gap * (order.length - 1)
  const want = order.map((i) => natural[text[i]] * (pull ? pull(i) : 1))
  const unit = room / want.reduce((a, c) => a + c, 0)
  const at = {}
  let x = 0
  order.forEach((i, k) => {
    const w = want[k] * unit
    at[i] = { x, w }
    x += w + gap
  })
  // a letter that is not shown waits, with no width, after the letter it follows in the word
  for (let i = 0; i < text.length; i++) {
    if (at[i]) continue
    let before = i - 1
    while (before >= 0 && !order.includes(before)) before--
    at[i] = { x: before >= 0 ? at[before].x + at[before].w : 0, w: 0 }
  }
  const each = room / order.length
  const stem = Math.min(H * 0.3, each * 0.36)
  return { at, stem, bar: Math.min(H * 0.2, stem * 0.85), each }
}
