
import Cursor from './components/Cursor'
import Nav from './components/Nav'
import Hero from './components/Hero'
import Portfolio from './components/Portfolio'
import About from './components/About'
import Contact from './components/Contact'
import Booking from './components/Booking'
import Social from './components/Social'
import Footer from './components/Footer'

export default function App() {
  return (
    <div>
      <Cursor />
      <Nav />
      <main>
        <Hero />
        <Portfolio />
        <About />
        <Contact />
        <Booking />
        <Social />
      </main>
      <Footer />
    </div>
  )
}
