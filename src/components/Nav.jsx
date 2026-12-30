import { profile } from '../data/config'

export default function Nav() {
  return (
    <header className="nav">
      <a className="skip" href="#main">Skip to content</a>
      <a className="nav__name" href="#top">{profile.name}</a>
      <nav aria-label="Main">
        <a href="#work">Work</a>
        <a href="#projects">Projects</a>
        <a className="nav__extra" href="#about">About</a>
        <a href="#contact">Contact</a>
      </nav>
    </header>
  )
}
