import { useState } from 'react'
import { site } from '../config/site'
import { goTo } from '../lib/scrollTo'
const links = [['Portfólio', '#portfolio'], ['Sobre', '#sobre'], ['Contato', '#contato'], ['Instagram', '#instagram']]
export default function Nav() {
  const [open, setOpen] = useState(false)
  const go = (e, h) => { setOpen(false); goTo(e, h) }
  return (
    <header className="nav">
      <a href="#top" className="nav__mark" onClick={(e) => go(e, '#top')}>{site.name}</a>
      <nav className={`nav__links ${open ? 'is-open' : ''}`} aria-label="Principal">
        {links.map(([t, h]) => <a key={h} href={h} onClick={(e) => go(e, h)}>{t}</a>)}
        <a className="nav__cta" href={site.booking.url} target="_blank" rel="noopener noreferrer">Agendar</a>
      </nav>
      <button className="nav__toggle" aria-expanded={open} onClick={() => setOpen(!open)}>{open ? 'Fechar' : 'Menu'}</button>
    </header>
  )
}
