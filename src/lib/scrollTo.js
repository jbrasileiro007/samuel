export function goTo(e, hash) {
  e.preventDefault()
  const el = document.querySelector(hash); if (!el) return
  if (window.__lenis) window.__lenis.scrollTo(el, { duration: 1.5 })
  else el.scrollIntoView({ behavior: 'smooth' })
}
