
import { useEffect } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

export function useHeroIntro(ref) {
  useEffect(() => {
    const root = ref.current
    if (!root) return

    const reducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches

    if (reducedMotion) {
      root.classList.add('is-ready')
      return
    }

    const lenis = window.__lenis
    let ctx
    let tl
    let alive = true

    lenis?.stop()

    const LETTERS = '.hero__word > .hl .hl__c'
    const SLOT_LETTER = '.hero__slot .hl__c'

    const finish = () => {
      if (!alive) return

      gsap.set(root.querySelectorAll(LETTERS), {
        yPercent: 0,
        autoAlpha: 1,
        clearProps: 'transform,visibility,opacity'
      })

      gsap.set(root.querySelector(SLOT_LETTER), {
        yPercent: 125,
        autoAlpha: 0
      })

      gsap.set(root.querySelector('.hero__chair'), {
        yPercent: 0,
        autoAlpha: 1,
        clearProps: 'transform,visibility,opacity'
      })

      gsap.set(root.querySelectorAll('.hero__fade'), {
        opacity: 1,
        y: 0,
        clearProps: 'transform'
      })

      gsap.set(root.querySelector('.hero__portrait'), {
        clipPath: 'inset(0% 0 0 0)'
      })

      root.classList.add('is-ready')
      lenis?.start()
      ScrollTrigger.refresh()
    }

    const imgs = [...root.querySelectorAll('img')].map(img =>
      img.decode().catch(() => {})
    )

    const assets = Promise.all([
      document.fonts.load('100px Anton'),
      document.fonts.ready,
      ...imgs
    ])

    let safety

    Promise.race([
      assets,
      new Promise(resolve => setTimeout(resolve, 2000))
    ]).then(() => {
      if (!alive) return

      const s = window.innerWidth < 900 ? 0.8 : 1

      ctx = gsap.context(() => {
        tl = gsap.timeline({
          defaults: { ease: 'power4.out' },
          onComplete: finish
        })

        tl.fromTo(
          '.hero__light',
          { opacity: 0, scale: 1.25 },
          { opacity: 1, scale: 1, duration: 1.5 * s, ease: 'power2.out' },
          0
        )

        // Letras comuns
        tl.fromTo(
          LETTERS,
          { yPercent: 125, autoAlpha: 1 },
          {
            yPercent: 0,
            autoAlpha: 1,
            duration: 0.5 * s,
            stagger: 0.06 * s
          },
          0.05
        )

        // Letra dentro do espaço da cadeira
        tl.fromTo(
          SLOT_LETTER,
          { yPercent: 125, autoAlpha: 1 },
          {
            yPercent: 0,
            autoAlpha: 1,
            duration: 0.5 * s
          },
          0.05
        )

        // Faz o B desaparecer mais cedo
        tl.to(
          SLOT_LETTER,
          {
            yPercent: 125,
            autoAlpha: 0,
            duration: 0.2 * s,
            ease: 'power3.in'
          },
          0.65 * s
        )

        // Entrada da cadeira
        tl.fromTo(
          '.hero__chair',
          { yPercent: 108, autoAlpha: 1 },
          { yPercent: 0, autoAlpha: 1, duration: 0.7 * s },
          0.95 * s
        )

        // Entrada da foto
        tl.fromTo(
          '.hero__portrait',
          { clipPath: 'inset(100% 0 0 0)' },
          { clipPath: 'inset(0% 0 0 0)', duration: 0.9 * s, ease: 'expo.inOut' },
          1.05 * s
        )

        tl.fromTo(
          '.hero__portrait .photo__inner',
          { scale: 1.3 },
          { scale: 1, duration: 1.2 * s },
          '<'
        )

        // Informações do Samuel
        tl.fromTo(
          '.hero__fade',
          { opacity: 0, y: 14 },
          {
            opacity: 1,
            y: 0,
            duration: 0.6 * s,
            stagger: 0.08 * s
          },
          1.3 * s
        )
      }, root)

      safety = setTimeout(() => {
        if (tl && tl.progress() < 1) {
          tl.progress(1)
        }
        finish()
      }, 5000)
    })

    return () => {
      alive = false
      clearTimeout(safety)
      ctx?.revert()
      lenis?.start()
    }
  }, [])
}
