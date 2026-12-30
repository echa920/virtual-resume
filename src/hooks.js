import { useEffect, useState } from 'react'

// Which of the given section ids is currently being read, for the nav's
// active marker. A section counts once its top passes a line 35% down the
// viewport, which matches where the eye actually is after a jump.
export function useActiveSection(ids) {
  const [active, setActive] = useState(null)
  const key = ids.join(',')

  useEffect(() => {
    const els = key
      .split(',')
      .map((id) => document.getElementById(id))
      .filter(Boolean)
    if (!els.length || typeof IntersectionObserver === 'undefined') return undefined

    const visible = new Map()
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) visible.set(entry.target.id, entry.isIntersecting)
        const current = els.find((el) => visible.get(el.id))
        setActive(current ? current.id : null)
      },
      { rootMargin: '-35% 0px -60% 0px' },
    )
    els.forEach((el) => observer.observe(el))
    return () => observer.disconnect()
  }, [key])

  return active
}

// True once the page has scrolled further than `px`, for the back-to-top button.
export function useScrolledPast(px) {
  const [past, setPast] = useState(false)

  useEffect(() => {
    const onScroll = () => setPast(window.scrollY > px)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [px])

  return past
}
