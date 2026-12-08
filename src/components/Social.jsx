
import { site } from '../config/site'
import Split from './Split'

const Ig = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none"
    stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
    <rect x="3" y="3" width="18" height="18" rx="5" />
    <circle cx="12" cy="12" r="4" />
    <circle cx="17.2" cy="6.8" r=".6" fill="currentColor" />
  </svg>
)

function Profile({ p, cls }) {
  return (
    <a
      className={`profile ${cls}`}
      href={p.url}
      target="_blank"
      rel="noopener noreferrer"
      data-cursor="Instagram"
    >
      <span className="profile__label">
        <Ig />
        <b>{p.label}</b>
        <small>{p.handle}</small>
      </span>
    </a>
  )
}

export default function Social() {
  return (
    <section className="social" id="instagram" data-bg="#080D15">
      <Split as="h2" text="Dois perfis, dois lugares" scroll />
      <div className="social__grid">
        <Profile p={site.instagram.personal} cls="profile--a" />
        <Profile p={site.instagram.shop} cls="profile--b" />
      </div>
    </section>
  )
}
