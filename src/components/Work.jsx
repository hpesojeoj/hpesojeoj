import { useEffect, useRef, useState } from 'react'
import { experience } from '../data/config'

// The job you are reading stretches to full width; the others wait, condensed.
export default function Work() {
  const list = useRef(null)
  const [on, setOn] = useState(0)

  useEffect(() => {
    const rows = [...list.current.children]
    const watch = new IntersectionObserver(
      (seen) => seen.forEach((s) => s.isIntersecting && setOn(rows.indexOf(s.target))),
      { rootMargin: '-45% 0px -54% 0px' },
    )
    rows.forEach((r) => watch.observe(r))
    return () => watch.disconnect()
  }, [])

  return (
    <section className="work" id="work" aria-labelledby="work-h">
      <h2 id="work-h">Where I have worked</h2>
      <ol ref={list}>
        {experience.map((e, i) => (
          <li key={e.role} className={i === on ? 'is-on' : undefined}>
            <h3>{e.short}</h3>
            <div className="work__facts">
              <p><b>{e.role}</b><br />{e.org}</p>
              <p>{e.period}</p>
              <p className="work__line">{e.line}</p>
            </div>
          </li>
        ))}
      </ol>
    </section>
  )
}
