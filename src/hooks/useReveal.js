import { useEffect } from 'react'

export function useReveal() {
  useEffect(() => {
    const els = document.querySelectorAll('.reveal')

    // Graceful fallback: never leave content hidden if IntersectionObserver
    // is unavailable (older browsers / embedded webviews).
    if (typeof IntersectionObserver === 'undefined') {
      els.forEach((el) => el.classList.add('visible'))
      return
    }

    const groups = document.querySelectorAll('[data-reveal-group]')

    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible')
            obs.unobserve(entry.target)
          }
        })
      },
      { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
    )

    // Reveal grouped content (e.g. a whole card grid) as one unit so cards
    // below the fold are never left hidden at opacity: 0.
    const groupObs = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return
          const group = entry.target
          group.classList.add('visible')
          group.querySelectorAll('.reveal').forEach((el) => {
            el.classList.add('visible')
            obs.unobserve(el)
          })
          groupObs.unobserve(group)
        })
      },
      { threshold: 0.06, rootMargin: '0px 0px -40px 0px' }
    )

    els.forEach((el) => {
      if (!el.closest('[data-reveal-group]')) obs.observe(el)
    })
    groups.forEach((group) => groupObs.observe(group))

    return () => {
      obs.disconnect()
      groupObs.disconnect()
    }
  }, [])
}

export function useActiveSection() {
  useEffect(() => {
    const sections = document.querySelectorAll('section[id]')
    const links = document.querySelectorAll('.nav-link[data-section]')
    const onScroll = () => {
      let current = ''
      sections.forEach((section) => {
        const top = section.offsetTop - 140
        if (window.scrollY >= top) current = section.getAttribute('id')
      })
      links.forEach((link) => {
        link.classList.toggle('active', link.dataset.section === current)
      })
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    onScroll()
    return () => window.removeEventListener('scroll', onScroll)
  }, [])
}
