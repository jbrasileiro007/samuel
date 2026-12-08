
import { site } from '../config/site'
import Split from './Split'

const Ig = () => (
  <svg
    width="18"
    height="18"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.5"
    aria-hidden="true"
  >
    <rect x="3" y="3" width="18" height="18" rx="5" />
    <circle cx="12" cy="12" r="4" />
    <circle cx="17.2" cy="6.8" r=".6" fill="currentColor" />
  </svg>
)

function Profile({ p, img, cls }) {
  return (
    <div className={`profile ${cls}`}>
      <a
        className="profile__image"
        href={img.src}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={`Ampliar imagem: ${p.label}`}
        data-cursor="Ampliar"
      >
        <img src={img.src} alt={p.label} />
      </a>

      <a
        className="profile__label"
        href={p.url}
        target="_blank"
        rel="noopener noreferrer"
        data-cursor="Instagram"
      >
        <Ig />
        <b>{p.label}</b>
        <small>{p.handle}</small>
      </a>
    </div>
  )
}

export default function Social() {
  return (
    <section className="social" id="instagram" data-bg="#080D15">
      <Split as="h2" text="Dois perfis, dois lugares" scroll />

      <div className="social__grid">
        <Profile
          p={site.instagram.personal}
          img={site.images.socialPersonal}
          cls="profile--a"
        />

        <Profile
          p={site.instagram.shop}
          img={site.images.shopLogo}
          cls="profile--b"
        />
      </div>
    </section>
  )
}
