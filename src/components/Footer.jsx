import { useState } from 'react'
import { links, profile } from '../data/config'
import Wordmark from './Wordmark'

const NAME = 'JOEJOSEPH'
const forwards = [...NAME].map((_, i) => i)
const backwards = [...forwards].reverse()

// hpesojeoj, the handle on GitHub and LinkedIn, is the name read backwards: the letters change places to show it.
export default function Footer() {
  const [flipped, setFlipped] = useState(false)
  const [peek, setPeek] = useState(false)
  const show = { onPointerEnter: (e) => e.pointerType === 'mouse' && setPeek(true), onPointerLeave: () => setPeek(false), onFocus: () => setPeek(true), onBlur: () => setPeek(false) }

  return (
    <footer className="footer">
      <div className="footer__top">
        <ul className="footer__big">
          {links.github && <li><a href={links.github} rel="me noopener" target="_blank" {...show}>GitHub</a></li>}
          {links.linkedin && <li><a href={links.linkedin} rel="me noopener" target="_blank" {...show}>LinkedIn</a></li>}
          <li><a href={profile.resume} download={profile.resumeFileName}>Résumé</a></li>
        </ul>
        <div className="footer__trick">
          <p>My handle is my name backwards: hpesojeoj.</p>
          <button className={`btn${flipped ? ' is-on' : ''}`} type="button" onClick={() => setFlipped(!flipped)}>{flipped ? 'Read it forwards' : 'Read it backwards'}</button>
        </div>
      </div>
      <Wordmark slow className="footer__name" text={NAME} order={flipped || peek ? backwards : forwards} />
      <div className="footer__legal">
        <p>&copy; 2026 {profile.name}, {profile.location}</p>
        <a href="#top">Back to the top</a>
      </div>
    </footer>
  )
}
