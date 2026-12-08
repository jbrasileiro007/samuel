
import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import Photo from './Photo'

export default function Lightbox({ works, index, onClose, onNav }) {
  const box = useRef(null)
  const w = works[index]

  useEffect(() => {
    window.__lenis?.stop()

    const onKey = (e) => {
      if (e.key === 'Escape') onClose()
      if (e.key === 'ArrowRight') onNav(1)
      if (e.key === 'ArrowLeft') onNav(-1)
    }

    window.addEventListener('keydown', onKey)

    box.current?.querySelector('.lb__close')?.focus()

    return () => {
      window.removeEventListener('keydown', onKey)
      window.__lenis?.start()
    }
  }, [onClose, onNav])

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

    const img = box.current?.querySelector('.lb__img')
    if (!img) return

    gsap.fromTo(
      img,
      { clipPath: 'inset(50% 0 50% 0)' },
      {
        clipPath: 'inset(0% 0 0% 0)',
        duration: 0.9,
        ease: 'expo.out'
      }
    )
  }, [index])

  return (
    <div
      className="lb"
      role="dialog"
      aria-modal="true"
      aria-label="Trabalho ampliado"
      ref={box}
    >
      <button className="lb__close" onClick={onClose}>
        Fechar
      </button>

      <div className="lb__img">
        <Photo
          slot={w.slot}
          src={w.src}
          ratio={w.ratio}
          mask={null}
          parallax={false}
          alt={w.caption}
        />
      </div>

      <div className="lb__bar">
        <span>{w.caption}</span>
        <span>
          <button onClick={() => onNav(-1)}>Anterior</button>
          <button onClick={() => onNav(1)}>Próxima</button>
        </span>
      </div>
    </div>
  )
}
