import { useState } from 'react'
import { projects } from '../data/config'

// Grad-CAM is a coarse grid of how much each patch of the picture mattered. Here the smile and the eyes matter.
const COLS = 12
const ROWS = 9
const spots = [[6, 6.1, 1, 2.6, 1.1], [4.1, 3.3, 0.75, 1, 1], [7.9, 3.3, 0.75, 1, 1]]
const heat = Array.from({ length: COLS * ROWS }, (_, i) => {
  const x = (i % COLS) + 0.5
  const y = Math.floor(i / COLS) + 0.5
  const v = Math.max(0.1, ...spots.map(([sx, sy, a, rx, ry]) => a * Math.exp(-(((x - sx) / rx) ** 2) - ((y - sy) / ry) ** 2)))
  return { x, y, v }
})

function Meme() {
  const [seen, setSeen] = useState(false)
  return (
    <div className={`art art--meme${seen ? ' is-seen' : ''}`}>
      <svg viewBox="0 0 12 9" role="img" aria-label={seen ? 'The same face as a grid of squares, largest over the smile and the eyes' : 'A drawing of a laughing face with the Malayalam word for laughter'}>
        <g className="meme__face">
          <circle cx="6" cy="4.5" r="3.9" />
          <path className="cut" d="M3.2 3.7a.95.95 0 0 1 1.9 0h-.55a.4.4 0 0 0-.8 0zM6.9 3.7a.95.95 0 0 1 1.9 0h-.55a.4.4 0 0 0-.8 0zM3.5 5.1h5a2.5 2.5 0 0 1-5 0z" />
        </g>
        <g className="meme__heat">
          {heat.map(({ x, y, v }, i) => <rect key={i} x={x - 0.46} y={y - 0.46} width=".92" height=".92" style={{ '--v': v.toFixed(2), '--d': `${Math.round(Math.hypot(x - 6, y - 6) * 35)}ms` }} />)}
        </g>
      </svg>
      <p className="meme__word" lang="ml">ചിരി</p>
      <button className={`btn${seen ? ' is-on' : ''}`} type="button" onClick={() => setSeen(!seen)}>{seen ? 'Show the picture' : 'Show what the model looks at'}</button>
    </div>
  )
}

function Photo() {
  const [liked, setLiked] = useState(false)
  return (
    <div className="art art--photo">
      <div className="phone">
        <svg viewBox="0 0 10 10" role="img" aria-label="A drawing of a backwater with the sun and a coconut palm">
          <rect className="p-sky" width="10" height="10" />
          <circle className="p-sun" cx="3.4" cy="5.6" r="1.9" />
          <rect className="p-water" y="6.2" width="10" height="3.8" />
          <path className="p-shine" d="M1.9 6.9h3v.35h-3zM2.4 7.7h2v.35h-2zM2.9 8.5h1v.35h-1z" />
          <path className="p-water" d="M7.5 10C7.6 7.4 7.3 5 6.6 3l.4-.1C7.8 5 8.2 7.400 8.200 10z" />
          <path className="p-water" d="M6.8 3C5.900 1.800 4.600 1.700 3.700 2.700 4.900 2.400 5.900 2.600 6.800 3zM6.800 3C6.300 1.600 5.400.8 4.400.9 5.500 1.300 6.300 2 6.800 3zM6.800 3C7 1.600 7.800.700 8.900.700 7.900 1.300 7.200 2.100 6.800 3zM6.800 3C7.800 1.900 9.100 1.900 10 2.900 8.800 2.500 7.800 2.600 6.800 3zM6.800 3C6 3.300 5.200 4 5 5.100 5.500 4.100 6.100 3.500 6.800 3zM6.800 3C7.800 3.300 8.600 4 8.900 5.200 8.300 4.200 7.600 3.500 6.800 3z" />
        </svg>
        <button className="like" type="button" aria-pressed={liked} onClick={() => setLiked(!liked)}>
          <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 20.500 4 12.700A5 5 0 0 1 11 5.600l1 1 1-1a5 5 0 0 1 7 7.100z" /></svg>
          Like
        </button>
      </div>
    </div>
  )
}

const drawings = { meme: Meme, insta: Photo }

export default function Projects() {
  return (
    <section className="projects" id="projects" aria-labelledby="projects-h">
      <h2 id="projects-h">Two more projects</h2>
      <div className="projects__grid">
        {projects.filter((p) => drawings[p.art]).map((p) => {
          const Drawing = drawings[p.art]
          return (
            <article key={p.title} className={`project project--${p.art}`}>
              <Drawing />
              <h3>{p.title}</h3>
              <p>{p.line}</p>
              {(p.github || p.demo) && (
                <p className="project__links">
                  {p.github && <a href={p.github} target="_blank" rel="noopener">Code for {p.title}</a>}
                  {p.demo && <a href={p.demo} target="_blank" rel="noopener">Open {p.title}</a>}
                </p>
              )}
            </article>
          )
        })}
      </div>
      <p className="projects__note">The pictures are drawings, not output from the projects.</p>
    </section>
  )
}
