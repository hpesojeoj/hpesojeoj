import { useEffect, useState } from 'react'
import { profile } from '../data/config'
import Wordmark from './Wordmark'

const JOE = [0, 1, 2]
const JO_E = [0, 1, 3] // J, O and E of JOSEPH
const JOSEPH = [0, 1, 2, 3, 4, 5]

// JOE is spelled inside JOSEPH: the second line starts as JOE and the missing letters open up.
export default function Hero() {
  const [open, setOpen] = useState(() => window.matchMedia('(prefers-reduced-motion: reduce)').matches)

  useEffect(() => {
    const id = setTimeout(() => setOpen(true), 650)
    return () => clearTimeout(id)
  }, [])

  return (
    <section className="hero" id="top" aria-labelledby="hero-h">
      <h1 className="sr-only" id="hero-h">Joe Joseph, full stack developer</h1>
      <div className="hero__name">
        <Wordmark text="JOE" order={JOE} />
        <Wordmark text="JOSEPH" order={open ? JOSEPH : JO_E} />
      </div>
      <div className="hero__foot">
        <p className="hero__role">Full stack developer in Kerala</p>
        <p className="hero__pitch">
          I build web and mobile apps end to end, and the Python models behind them. I study Computer Science and was an IT
          intern at Medanta Hospital. {profile.availability}.
        </p>
        <div className="hero__do">
          <a className="btn btn--fill" href="#contact">Send a message</a>
          <a className="btn" href={profile.resume} download={profile.resumeFileName}>Download my résumé</a>
        </div>
      </div>
    </section>
  )
}
