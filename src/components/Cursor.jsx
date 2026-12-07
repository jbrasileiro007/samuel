import { useEffect, useRef } from 'react'
import gsap from 'gsap'
export default function Cursor() {
  const el = useRef(null), label = useRef(null)
  useEffect(() => {
    if (!window.matchMedia('(pointer: fine)').matches || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const node = el.current
    const x = gsap.quickTo(node, 'x', { duration: 0.35, ease: 'power3' }), y = gsap.quickTo(node, 'y', { duration: 0.35, ease: 'power3' })
    const move = (e) => { node.classList.add('on'); x(e.clientX); y(e.clientY) }
    const over = (e) => { const t = e.target.closest?.('[data-cursor]'); node.dataset.state = t ? 'label' : ''; label.current.textContent = t ? t.dataset.cursor : '' }
    window.addEventListener('mousemove', move); document.addEventListener('mouseover', over)
    return () => { window.removeEventListener('mousemove', move); document.removeEventListener('mouseover', over) }
  }, [])
  return <div className="cursor" ref={el} data-state="" aria-hidden="true"><span ref={label} /></div>
}
