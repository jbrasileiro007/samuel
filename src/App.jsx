import { useRef } from 'react'
import { useMotion } from './hooks/useMotion'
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
  const root = useRef(null)
  useMotion(root)
  return (
    <div ref={root}>
      <Cursor /><Nav />
      <main><Hero /><Portfolio /><About /><Contact /><Booking /><Social /></main>
      <Footer />
    </div>
  )
}
