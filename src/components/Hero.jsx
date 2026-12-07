import { site } from '../config/site'
import Photo from './Photo'
import Split from './Split'
import { goTo } from '../lib/scrollTo'
export default function Hero() {
  return (
    <section className="hero" id="top" data-bg="#080D15">
      <div className="hero__frame">
        <i className="hero__cut" />
        <Photo {...site.images.hero} alt="Samuel, barbeiro da Clubs Barbearia" className="hero__photo" mask={null} parallax priority />
      </div>
      <p className="hero__role hero__fade">BARBER</p>
      <Split as="h1" text={site.name.toUpperCase()} className="hero__name" />
      <div className="hero__meta">
        <div>
          <p className="hero__slogan hero__fade">{site.slogan}</p>
          <div className="hero__cta hero__fade">
            <a className="btn magnetic" href="#portfolio" onClick={(e) => goTo(e, '#portfolio')}>Explorar portfólio</a>
            <a className="btn btn--solid magnetic" href={site.booking.url} target="_blank" rel="noopener noreferrer">{site.booking.label}</a>
          </div>
        </div>
        <p className="hero__where hero__fade">{site.shop}<br />{site.city}</p>
      </div>
    </section>
  )
}
