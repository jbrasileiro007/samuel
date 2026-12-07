import { useLayoutEffect } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import Lenis from 'lenis'
gsap.registerPlugin(ScrollTrigger)

const FROM = { up: 'inset(100% 0 0 0)', down: 'inset(0 0 100% 0)', left: 'inset(0 100% 0 0)', right: 'inset(0 0 0 100%)', center: 'inset(50% 50% 50% 50%)' }

export function useMotion(ref) {
  useLayoutEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const root = document.documentElement
    root.classList.add('motion')
    const lenis = new Lenis({ lerp: 0.09 }); window.__lenis = lenis
    lenis.on('scroll', ScrollTrigger.update)
    const tick = (t) => lenis.raf(t * 1000)
    gsap.ticker.add(tick); gsap.ticker.lagSmoothing(0)
    const fine = window.matchMedia('(pointer: fine)').matches
    const k = window.innerWidth < 760 ? 0.5 : 1

    const ctx = gsap.context(() => {
      gsap.timeline({ defaults: { ease: 'power4.out' } })
        .fromTo('.hero__cut', { scaleY: 0 }, { scaleY: 1, duration: 1.1, ease: 'power3.inOut' })
        .fromTo('.hero__photo', { clipPath: FROM.down }, { clipPath: 'inset(0% 0% 0% 0%)', duration: 1.5, ease: 'expo.inOut' }, '-=0.5')
        .fromTo('.hero__photo .photo__inner', { scale: 1.4 }, { scale: 1, duration: 2 }, '<')
        .from('.hero__name .char', { yPercent: 120, rotate: 7, duration: 1.2, stagger: 0.07 }, '-=1.1')
        .from('.hero__fade', { opacity: 0, y: 18, duration: 0.9, stagger: 0.1 }, '-=0.7')

      gsap.to('.hero__name .char', {
        x: (i) => (i - 2.5) * 70 * k, y: (i) => (i % 2 ? -1 : 1) * 40 * k, ease: 'none',
        scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: true },
      })
      gsap.to('.hero__frame', { yPercent: -10 * k, ease: 'none', scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: true } })

      gsap.utils.toArray('.split[data-scroll]').forEach((el) =>
        gsap.from(el.querySelectorAll('.char'), { yPercent: 115, duration: 1.1, stagger: 0.025, ease: 'power4.out', scrollTrigger: { trigger: el, start: 'top 88%' } }))

      gsap.utils.toArray('[data-mask]').forEach((el) => {
        const st = { trigger: el, start: 'top 86%' }
        gsap.fromTo(el, { clipPath: FROM[el.dataset.mask] || FROM.up }, { clipPath: 'inset(0% 0% 0% 0%)', duration: 1.4, ease: 'expo.inOut', scrollTrigger: st })
        gsap.fromTo(el.querySelector('.photo__inner'), { scale: 1.35 }, { scale: 1, duration: 1.8, ease: 'power3.out', scrollTrigger: st })
      })
      gsap.utils.toArray('[data-parallax]').forEach((el) =>
        gsap.fromTo(el, { yPercent: -8 * k }, { yPercent: 8 * k, ease: 'none', scrollTrigger: { trigger: el.parentElement, start: 'top bottom', end: 'bottom top', scrub: true } }))
      gsap.utils.toArray('[data-speed]').forEach((el) =>
        gsap.to(el, { y: -parseFloat(el.dataset.speed) * 120 * k, ease: 'none', scrollTrigger: { trigger: el, start: 'top bottom', end: 'bottom top', scrub: true } }))
      gsap.to('.band__txt', { xPercent: -38, ease: 'none', scrollTrigger: { trigger: '.band', start: 'top bottom', end: 'bottom top', scrub: true } })
      gsap.utils.toArray('[data-line]').forEach((el) =>
        gsap.from(el, { scaleX: 0, transformOrigin: 'left', duration: 1.4, ease: 'expo.out', scrollTrigger: { trigger: el, start: 'top 92%' } }))
      gsap.utils.toArray('[data-fade]').forEach((el) =>
        gsap.from(el, { opacity: 0, y: 24, duration: 1, ease: 'power3.out', scrollTrigger: { trigger: el, start: 'top 90%' } }))
      gsap.utils.toArray('[data-bg]').forEach((el) =>
        ScrollTrigger.create({ trigger: el, start: 'top 55%', end: 'bottom 55%',
          onToggle: (s) => s.isActive && gsap.to(document.body, { backgroundColor: el.dataset.bg, duration: 0.9 }) }))
      if (fine) gsap.utils.toArray('.magnetic').forEach((el) => {
        const xt = gsap.quickTo(el, 'x', { duration: 0.5, ease: 'power3' }), yt = gsap.quickTo(el, 'y', { duration: 0.5, ease: 'power3' })
        el.addEventListener('mousemove', (e) => { const r = el.getBoundingClientRect(); xt((e.clientX - r.left - r.width / 2) * 0.25); yt((e.clientY - r.top - r.height / 2) * 0.35) })
        el.addEventListener('mouseleave', () => { xt(0); yt(0) })
      })
    }, ref)

    const refresh = () => ScrollTrigger.refresh()
    window.addEventListener('load', refresh)
    return () => {
      window.removeEventListener('load', refresh); ctx.revert(); gsap.ticker.remove(tick)
      lenis.destroy(); window.__lenis = null; root.classList.remove('motion')
    }
  }, [])
}
