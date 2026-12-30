import Nav from './components/Nav'
import Hero from './components/Hero'
import Checker from './components/Checker'
import Work from './components/Work'
import Projects from './components/Projects'
import About from './components/About'
import Contact from './components/Contact'
import Footer from './components/Footer'

export default function App() {
  return (
    <>
      <Nav />
      <main id="main" tabIndex={-1}>
        <Hero />
        <Checker />
        <Work />
        <Projects />
        <About />
        <Contact />
      </main>
      <Footer />
    </>
  )
}
