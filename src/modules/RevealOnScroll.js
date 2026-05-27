const revealSelector = '[data-js-reveal]'
const groupSelector = '[data-js-reveal-group]'
const visibleClass = 'is-revealed'
const instantValue = 'instant'

class RevealOnScroll {
  constructor() {
    this.elements = [...document.querySelectorAll(revealSelector)]
    this.prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches

    if (this.elements.length === 0) {
      return
    }

    this.applyStaggerDelays()
    this.markPageReady()

    if (this.prefersReducedMotion) {
      this.revealAll()
      return
    }

    const instantElements = this.elements.filter(
      (element) => element.dataset.jsReveal === instantValue
    )
    const scrollElements = this.elements.filter(
      (element) => element.dataset.jsReveal !== instantValue
    )

    this.revealInstant(instantElements)

    if (scrollElements.length === 0) {
      return
    }

    this.observer = new IntersectionObserver(this.onIntersect, {
      rootMargin: '0px 0px -8% 0px',
      threshold: 0.12,
    })

    scrollElements.forEach((element) => {
      this.observer.observe(element)
    })
  }

  applyStaggerDelays = () => {
    const groups = document.querySelectorAll(groupSelector)

    groups.forEach((group) => {
      const items = group.querySelectorAll(revealSelector)

      items.forEach((item, index) => {
        if (!item.dataset.jsRevealDelay) {
          item.style.setProperty('--reveal-delay', `${index * 0.08}s`)
        }
      })
    })

    this.elements.forEach((element) => {
      const delay = element.dataset.jsRevealDelay

      if (delay !== undefined && delay !== '') {
        const seconds = Number(delay) * 0.08

        element.style.setProperty('--reveal-delay', `${seconds}s`)
      }
    })
  }

  markPageReady = () => {
    requestAnimationFrame(() => {
      document.documentElement.classList.add('is-ready')
    })
  }

  revealAll = () => {
    this.elements.forEach((element) => {
      element.classList.add(visibleClass)
    })
  }

  revealInstant = (elements) => {
    elements.forEach((element, index) => {
      const delay = element.dataset.jsRevealDelay
      const timeout = delay !== undefined ? Number(delay) * 80 : index * 60

      window.setTimeout(() => {
        element.classList.add(visibleClass)
      }, timeout)
    })
  }

  revealElement = (element) => {
    element.classList.add(visibleClass)
    this.observer?.unobserve(element)
  }

  onIntersect = (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        this.revealElement(entry.target)
      }
    })
  }
}

export default RevealOnScroll
