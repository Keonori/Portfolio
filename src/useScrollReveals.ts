import { useEffect, type RefObject } from 'react'

export function useScrollReveals(page: RefObject<HTMLDivElement | null>) {
  useEffect(() => {
    const root = page.current
    const grid = root?.querySelector('.project-grid')
    if (!root || !grid || typeof IntersectionObserver === 'undefined') return

    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)')
    const seenCards = new Set<string>()
    const active = new Set<HTMLElement>()
    let lastY = window.scrollY
    let lastScroll = performance.now()
    let fastUntil = 0

    const finish = (element: HTMLElement) => {
      element.removeAttribute('data-entering')
      active.delete(element)
    }
    const finishAll = () => active.forEach(finish)
    const scroll = () => {
      const now = performance.now()
      const distance = Math.abs(window.scrollY - lastY)
      const elapsed = Math.min(now - lastScroll, 50)
      lastY = window.scrollY
      lastScroll = now
      if (distance > Math.max(54, elapsed * 2.8)) {
        fastUntil = now + 140
        finishAll()
      }
    }

    const observer = new IntersectionObserver((entries) => {
      for (const { target, isIntersecting } of entries) {
        if (!isIntersecting || !(target instanceof HTMLElement)) continue
        observer.unobserve(target)
        const { projectId } = target.dataset
        if (projectId) {
          if (seenCards.has(projectId)) continue
          seenCards.add(projectId)
          const previous = target.previousElementSibling
          if (previous instanceof HTMLElement && previous.offsetTop === target.offsetTop) {
            target.dataset.revealDelay = 'row'
          }
        }
        if (reduced.matches || performance.now() < fastUntil || target.contains(document.activeElement)) continue
        active.add(target)
        target.setAttribute('data-entering', '')
      }
    })

    const observeCard = (card: Node) => {
      if (card instanceof HTMLElement && card.dataset.projectId && !seenCards.has(card.dataset.projectId)) {
        observer.observe(card)
      }
    }
    const filters = new MutationObserver((changes) => {
      for (const { addedNodes, removedNodes } of changes) {
        for (const node of removedNodes) {
          if (!(node instanceof HTMLElement)) continue
          observer.unobserve(node)
          finish(node)
        }
        addedNodes.forEach(observeCard)
      }
    })
    const end = (event: AnimationEvent) => {
      if (!['section-title-in', 'section-block-in', 'project-enter'].includes(event.animationName)) return
      if (event.target instanceof Element) {
        const element = event.target.closest<HTMLElement>('[data-entering]')
        if (element && active.has(element)) finish(element)
      }
    }
    const focus = (event: FocusEvent) => {
      if (!(event.target instanceof Element)) return
      const element = event.target.closest<HTMLElement>('[data-entering]')
      if (element && active.has(element)) finish(element)
    }

    root.querySelectorAll('[data-scroll-reveal]').forEach((element) => observer.observe(element))
    Array.from(grid.children).forEach(observeCard)
    filters.observe(grid, { childList: true })
    window.addEventListener('scroll', scroll, { passive: true })
    reduced.addEventListener('change', finishAll)
    root.addEventListener('animationend', end)
    root.addEventListener('focusin', focus)
    return () => {
      observer.disconnect()
      filters.disconnect()
      window.removeEventListener('scroll', scroll)
      reduced.removeEventListener('change', finishAll)
      root.removeEventListener('animationend', end)
      root.removeEventListener('focusin', focus)
      finishAll()
    }
  }, [page])
}
