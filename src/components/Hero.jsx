
import { useRef } from 'react'
import { site } from '../config/site'
import Photo from './Photo'
import { useHeroIntro } from '../hooks/useHeroIntro'
import { goTo } from '../lib/scrollTo'

// BARBER em Anton: a 4ª letra é reservada para a cadeira.
// A 3ª letra (R) recebe o destaque.
export default function Hero() {
  const ref = useRef(null)
  useHeroIntro(ref)

  const { word, chairAt, highlight, tagline, chair } = site.hero

  const heroPhoto = {
    ...site.images.hero,
    src: `${import.meta.env.BASE_URL}images/hero/68ffc6230a75e.png`
  }

  return (
    <section className="hero" id="top" data-bg="#0B1422" ref={ref}>
      <div className="hero__bg" aria-hidden="true">
        <i className="hero__light" />
      </div>

      <h1 className="sr-only">
        {site.fullName}, {site.role.toLowerCase()} da {site.shop}, {site.city}
      </h1>

      <div className="hero__word" aria-hidden="true">
        {[...word].map((ch, i) =>
          i === chairAt ? (
            <span className="hero__slot" key={i}>
              <span className="hl__c">{ch}</span>

              <span className="hero__chair">
                {chair.src ? (
                  <img src={chair.src} alt="" decoding="async" />
                ) : (
                  <span className="placeholder">
                    <span className="placeholder__tag">
                      CADEIRA PENDENTE
                    </span>
                    <span className="placeholder__slot">
                      public/images/{chair.slot}
                    </span>
                  </span>
                )}
              </span>
            </span>
          ) : (
            <span
              className={`hl${i === highlight ? ' hl--hi' : ''}`}
              key={i}
            >
              <span className="hl__c">{ch}</span>
            </span>
          )
        )}
      </div>

      <div className="hero__info">
        <p className="hero__name hero__fade">
          {site.name.toUpperCase()}
        </p>

        {tagline && (
          <p className="hero__tagline hero__fade">
            {tagline}
          </p>
        )}

        <p className="hero__where hero__fade">
          {site.shop}
          <br />
          {site.city}
        </p>

        <div className="hero__cta hero__fade">
          <a
            className="btn btn--solid magnetic"
            href={site.booking.url}
            target="_blank"
            rel="noopener noreferrer"
          >
            {site.booking.label}
          </a>

          <a
            className="btn magnetic"
            href="#portfolio"
            onClick={(e) => goTo(e, '#portfolio')}
          >
            Explorar portfólio
          </a>
        </div>
      </div>

      <div className="hero__portrait">
        <Photo
          {...heroPhoto}
          alt="Samuel, barbeiro da Clubs Barbearia"
          mask={null}
          parallax={false}
          priority
        />
      </div>
    </section>
  )
}

