import { useEffect } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

// Abertura do Hero (sequência dos prints): letras sobem de máscaras da esquerda para a direita,
// o 2º B desce e a cadeira sobe no lugar. Foto do Samuel e apoio entram em seguida (adições coerentes).
// Roda uma vez por montagem. Com prefers-reduced-motion, o Hero já nasce no estado final.
export function useHeroIntro(ref) {
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const root = ref.current
    const lenis = window.__lenis
    let alive = true, ctx, tl
    lenis?.stop() // rolagem travada só durante a abertura
    const finish = () => { root.classList.add('is-ready'); lenis?.start(); ScrollTrigger.refresh() }
    const imgs = [...root.querySelectorAll('img')].map((i) => i.decode().catch(() => {}))
    const assets = Promise.all([document.fonts.load('100px Anton'), document.fonts.ready, ...imgs].map((p) => Promise.resolve(p).catch(() => {})))
    Promise.race([assets, new Promise((r) => setTimeout(r, 2000))]).then(() => {
      if (!alive) return
      const s = window.innerWidth < 900 ? 0.8 : 1
      ctx = gsap.context(() => {
        tl = gsap.timeline({ defaults: { ease: 'power4.out' }, onComplete: finish })
        tl.fromTo('.hero__light', { opacity: 0, scale: 1.25 }, { opacity: 1, scale: 1, duration: 1.5 * s, ease: 'power2.out' }, 0)
          .fromTo('.hero .hl__c', { yPercent: 105 }, { yPercent: 0, duration: 0.5 * s, stagger: 0.06 * s }, 0.05)
          .to('.hero__slot .hl__c', { yPercent: 110, duration: 0.35 * s, ease: 'power3.in' }, 0.85 * s)
          .fromTo('.hero__chair', { yPercent: 108 }, { yPercent: 0, duration: 0.7 * s }, 0.95 * s)
          .fromTo('.hero__portrait', { clipPath: 'inset(100% 0 0 0)' }, { clipPath: 'inset(0% 0 0 0)', duration: 0.9 * s, ease: 'expo.inOut' }, 1.05 * s)
          .fromTo('.hero__portrait .photo__inner', { scale: 1.3 }, { scale: 1, duration: 1.2 * s }, '<')
          .fromTo('.hero__fade', { opacity: 0, y: 14 }, { opacity: 1, y: 0, duration: 0.6 * s, stagger: 0.08 * s }, 1.3 * s)
      }, root)
    })
    const safety = setTimeout(() => { tl?.progress(1); finish() }, 5000) // nunca deixa o Hero preso
    return () => { alive = false; clearTimeout(safety); ctx?.revert(); lenis?.start() }
  }, [])
}
