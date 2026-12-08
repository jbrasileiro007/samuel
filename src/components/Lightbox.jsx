
import { useEffect, useRef } from 'react'
import gsap from 'gsap'

export default function Lightbox({ works = [], index = 0, onClose, onNav }) {
  const box = useRef(null)

  const w = Array.isArray(works) ? works[index] : null

  useEffect(() => {
    if (!w || !box.current) return

    window.__lenis?.stop()

    const onKey = (e) => {
      if (e.key === 'Escape') onClose?.()
      if (e.key === 'ArrowRight') onNav?.(1)
      if (e.key === 'ArrowLeft') onNav?.(-1)
    }

    window.addEventListener('keydown', onKey)
    box.current.querySelector('.lb__close')?.focus()

    return () => {
      window.removeEventListener('keydown', onKey)
      window.__lenis?.start()
    }
  }, [w, onClose, onNav])

  useEffect(() => {
    if (!w || !box.current) return

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

    const content = box.current.querySelector('.lb__img')

    if (!content) return

    gsap.fromTo(
      content,
      { opacity: 0, scale: 0.96 },
      {
        opacity: 1,
        scale: 1,
        duration: 0.5,
        ease: 'power2.out'
      }
    )
  }, [index, w])

  if (!w) return null

  return (
    <div
      className="lb"
      role="dialog"
      aria-modal="true"
      aria-label="Trabalho ampliado"
      ref={box}
    >
      <button
        type="button"
        className="lb__close"
        onClick={onClose}
        aria-label="Fechar imagem"
      >
        Fechar ✕
      </button>

      <div className="lb__img">
        {w.src ? (
          <img
            src={w.src}
            alt={w.caption || 'Trabalho de Samuel'}
          />
        ) : (
          <p>Imagem não configurada: {w.slot}</p>
        )}
      </div>

      <div className="lb__bar">
        <span>{w.caption}</span>

        <span>
          <button type="button" onClick={() => onNav(-1)}>
            Anterior
          </button>

          <button type="button" onClick={() => onNav(1)}>
            Próxima
          </button>
        </span>
      </div>
    </div>
  )
}
