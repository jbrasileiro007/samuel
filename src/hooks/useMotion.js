
import { useLayoutEffect } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import Lenis from 'lenis'

gsap.registerPlugin(ScrollTrigger)

const FROM = {
  up: 'inset(100% 0 0 0)',
  down: 'inset(0 0 100% 0)',
  left: 'inset(0 100% 0 0)',
  right: 'inset(0 0 0 100%)',
  center: 'inset(50% 50% 50% 50%)'
}

export function useMotion(ref) {
  useLayoutEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

    const root = document.documentElement
    root.classList.add('motion')

    const lenis = new Lenis({ lerp: 0.09 })
    window.__lenis = lenis

    lenis.on('scroll', ScrollTrigger.update)

    const tick = (t) => lenis.raf(t * 1000)

    gsap.ticker.add(tick)
    gsap.ticker.lagSmoothing(0)

    const fine = window.matchMedia('(pointer: fine)').matches
    const k = window.innerWidth < 760 ? 0.5 : 1

    const ctx = gsap.context(() => {

      // Animação dos títulos divididos em letras
      gsap.utils.toArray('.split[data-scroll]').forEach((el) => {
        const chars = el.querySelectorAll('.char')

        const animation = gsap.fromTo(
          chars,
          { yPercent: 115 },
          {
            yPercent: 0,
            duration: 1.1,
            stagger: 0.025,
            ease: 'power4.out',
            paused: true
          }
        )

        ScrollTrigger.create({
          trigger: el,
          start: 'top 88%',

          onEnter: () => animation.play(),

          onEnterBack: () => animation.play(),

          onRefresh: (self) => {
            if (self.progress > 0 || self.scroll() >= self.start) {
              animation.progress(1).pause()
            }
          }
        })
      })

      // Máscaras das imagens
      gsap.utils.toArray('[data-mask]').forEach((el) => {
        const st = {
          trigger: el,
          start: 'top 86%'
        }

        gsap.fromTo(
          el,
          { clipPath: FROM[el.dataset.mask] || FROM.up },
          {
            clipPath: 'inset(0% 0% 0% 0%)',
            duration: 1.4,
            ease: 'expo.inOut',
            scrollTrigger: st
          }
        )

        gsap.fromTo(
          el.querySelector('.photo__inner'),
          { scale: 1.35 },
          {
            scale: 1,
            duration: 1.8,
            ease: 'power3.out',
            scrollTrigger: st
          }
        )
      })

      // Parallax das imagens
      gsap.utils.toArray('[data-parallax]').forEach((el) => {
        gsap.fromTo(
          el,
          { yPercent: -8 * k },
          {
            yPercent: 8 * k,
            ease: 'none',
            scrollTrigger: {
              trigger: el.parentElement,
              start: 'top bottom',
              end: 'bottom top',
              scrub: true
            }
          }
        )
      })

      // Elementos com velocidade própria
      gsap.utils.toArray('[data-speed]').forEach((el) => {
        gsap.to(el, {
          y: -parseFloat(el.dataset.speed) * 120 * k,
          ease: 'none',
          scrollTrigger: {
            trigger: el,
            start: 'top bottom',
            end: 'bottom top',
            scrub: true
          }
        })
      })

      // Faixa de texto
      gsap.to('.band__txt', {
        xPercent: -38,
        ease: 'none',
        scrollTrigger: {
          trigger: '.band',
          start: 'top bottom',
          end: 'bottom top',
          scrub: true
        }
      })

      // Linhas decorativas
      gsap.utils.toArray('[data-line]').forEach((el) => {
        gsap.from(el, {
          scaleX: 0,
          transformOrigin: 'left',
          duration: 1.4,
          ease: 'expo.out',
          scrollTrigger: {
            trigger: el,
            start: 'top 92%'
          }
        })
      })

      // Elementos com fade
      gsap.utils.toArray('[data-fade]').forEach((el) => {
        gsap.from(el, {
          opacity: 0,
          y: 24,
          duration: 1,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: el,
            start: 'top 90%'
          }
        })
      })

      // Mudança de fundo por seção
      gsap.utils.toArray('[data-bg]').forEach((el) => {
        ScrollTrigger.create({
          trigger: el,
          start: 'top 55%',
          end: 'bottom 55%',
          onToggle: (s) => {
            if (s.isActive) {
              gsap.to(document.body, {
                backgroundColor: el.dataset.bg,
                duration: 0.9
              })
            }
          }
        })
      })

      // Botões magnéticos
      if (fine) {
        gsap.utils.toArray('.magnetic').forEach((el) => {
          const xt = gsap.quickTo(el, 'x', {
            duration: 0.5,
            ease: 'power3'
          })

          const yt = gsap.quickTo(el, 'y', {
            duration: 0.5,
            ease: 'power3'
          })

          el.addEventListener('mousemove', (e) => {
            const r = el.getBoundingClientRect()

            xt((e.clientX - r.left - r.width / 2) * 0.25)
            yt((e.clientY - r.top - r.height / 2) * 0.35)
          })

          el.addEventListener('mouseleave', () => {
            xt(0)
            yt(0)
          })
        })
      }
    }, ref)

    // Atualização dos cálculos no carregamento e restauração
    let disposed = false

    const refresh = () => {
      if (!disposed) {
        ScrollTrigger.refresh()
      }
    }

    window.addEventListener('load', refresh)
    window.addEventListener('pageshow', refresh)

    document.fonts.ready.then(refresh)

    return () => {
      disposed = true

      window.removeEventListener('load', refresh)
      window.removeEventListener('pageshow', refresh)

      ctx.revert()

      gsap.ticker.remove(tick)

      lenis.destroy()
      window.__lenis = null

      root.classList.remove('motion')
    }
  }, [])
}
