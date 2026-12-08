
import { useEffect } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

export function useHeroIntro(ref) {
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

    const root = ref.current
    if (!root) return

    const lenis = window.__lenis
    let alive = true
    let ctx
    let tl

    lenis?.stop()

    const finish = () => {
      lenis?.start()
      ScrollTrigger.refresh()
    }

    const assets = Promise.all([
      document.fonts.load('100px Anton'),
      document.fonts.ready
    ])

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
          { opacity: 1, scale: 1, duration: 1.5 * s }
        )

        tl.fromTo(
          '.hl__c',
          { yPercent: 105 },
          {
            yPercent: 0,
            duration: 0.6 * s,
            stagger: 0.08 * s,
            clearProps: 'transform'
          },
          0.05
        )

        tl.fromTo(
          '.hero__chair',
          { yPercent: 108 },
          { yPercent: 0, duration: 0.7 * s },
          0.95 * s
        )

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
    })

    const safety = setTimeout(() => {
      tl?.progress(1)
      finish()
    }, 5000)

    return () => {
      alive = false
      clearTimeout(safety)
      tl?.kill()
      ctx?.revert()
      lenis?.start()
    }
  }, [])
}

