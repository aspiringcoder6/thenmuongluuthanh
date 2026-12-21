import { useLayoutEffect } from 'react'

const revealTargets = [
  '.home-summary',
  '.home-actions',
  '.home-instrument',
  '.page-heading-inner > :is(.display-title, .page-description, .audio-slot, .section-links)',
  '.section :is(.section-title, h3, h4, p)',
  '.section :is(.card, .carousel, .topic-tile, .partner-strip, .contact-actions, .ritual-types, .audio-slot)',
  '.section :is(.media-links, .article-link-row, .talkshow-feature-image, .press-filters)',
  '.section .timeline > li',
  '.journey-inner',
  '.article-reading > :is(p, h2, h3, figure, .article-table-scroll)',
  '.article-reading > .article-list > li',
  '.article-related > h2',
  '.article-related-card',
].join(', ')

export function useScrollReveal(mainRef, pathname) {
  useLayoutEffect(() => {
    const main = mainRef.current
    if (!main || !('IntersectionObserver' in window)) return

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)')
    const tracked = new Set()
    const observer = new IntersectionObserver((entries) => {
      for (const { target, isIntersecting } of entries) {
        if (isIntersecting && target.dataset.scrollReveal === 'pending') reveal(target, true)
      }
    }, { rootMargin: '0px 0px -24px 0px' })

    function reveal(element, animate = false) {
      observer.unobserve(element)
      element.dataset.scrollReveal = animate ? 'revealed' : 'seen'
    }

    function registerContent() {
      for (const element of tracked) {
        if (main.contains(element)) continue
        observer.unobserve(element)
        tracked.delete(element)
        delete element.dataset.scrollReveal
      }

      if (reducedMotion.matches) return

      for (const element of main.querySelectorAll(revealTargets)) {
        // Cards reveal together; their headings and text should not animate twice.
        if (tracked.has(element) || element.closest('dialog') || element.parentElement.closest(revealTargets)) continue

        const rect = element.getBoundingClientRect()
        if (!rect.width || !rect.height) continue

        tracked.add(element)
        if (rect.top < window.innerHeight || element.contains(document.activeElement)) {
          reveal(element)
        } else {
          element.dataset.scrollReveal = 'pending'
          observer.observe(element)
        }
      }
    }

    function revealFocused(event) {
      const element = event.target.closest('[data-scroll-reveal]')
      if (element && tracked.has(element)) reveal(element)
    }

    function updateMotionPreference() {
      if (reducedMotion.matches) {
        for (const element of tracked) reveal(element)
      } else {
        registerContent()
      }
    }

    registerContent()
    // Article bodies and interactive panels can be inserted after the route renders.
    const mutations = new MutationObserver(registerContent)
    mutations.observe(main, { childList: true, subtree: true })
    main.addEventListener('focusin', revealFocused)
    reducedMotion.addEventListener('change', updateMotionPreference)

    return () => {
      observer.disconnect()
      mutations.disconnect()
      main.removeEventListener('focusin', revealFocused)
      reducedMotion.removeEventListener('change', updateMotionPreference)
      for (const element of tracked) delete element.dataset.scrollReveal
    }
  }, [mainRef, pathname])
}
