
import { useState } from 'react'
import { site } from '../config/site'
import Photo from './Photo'
import Split from './Split'
import Lightbox from './Lightbox'

const masks = {
  a: 'right',
  b: 'up',
  c: 'center',
  d: 'left',
  e: 'up',
  f: 'right',
  g: 'center'
}

const speeds = {
  a: 0,
  b: 0.35,
  c: 0.2,
  d: 0.1,
  e: 0.25,
  f: 0.45,
  g: 0
}

export default function Portfolio() {
  const [i, setI] = useState(null)

  const works = Array.isArray(site.works) ? site.works : []
  const n = works.length

  const closeLightbox = () => setI(null)

  const navigateLightbox = (direction) => {
    setI((current) => {
      if (current === null || n === 0) return null
      return (current + direction + n) % n
    })
  }

  return (
    <section
      className="portfolio"
      id="portfolio"
      data-bg="#0B1422"
    >
      <div className="band" aria-hidden="true">
        <p className="band__txt">
          {site.slogan} {site.slogan} {site.slogan}
        </p>
      </div>

      <header className="portfolio__head">
        <Split as="h2" text="Trabalhos" scroll />
        <p data-fade>
          Fotografias reais de Samuel entram aqui. Clique em uma moldura para ampliar.
        </p>
      </header>

      <div className="gallery">
        {works.map((w, k) => (
          <figure
            key={w.id}
            className={`work work--${w.id}`}
            data-speed={speeds[w.id] || undefined}
          >
            <button
              className="work__btn"
              onClick={() => setI(k)}
              data-cursor="Ampliar"
              aria-label={`Ampliar trabalho ${k + 1}`}
            >
              <Photo
                slot={w.slot}
                src={w.src}
                ratio={w.ratio}
                mask={masks[w.id]}
                alt={w.caption}
              />
            </button>

            <figcaption>{w.caption}</figcaption>
          </figure>
        ))}
      </div>

      {i !== null && works[i] && (
        <Lightbox
          works={works}
          index={i}
          onClose={closeLightbox}
          onNav={navigateLightbox}
        />
      )}
    </section>
  )
}
