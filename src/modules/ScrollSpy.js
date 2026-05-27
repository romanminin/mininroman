const sectionSelector = '[data-js-scrollspy-section]'
const linkSelector = '[data-js-scrollspy-link]'
const activeClass = 'is-active'

class ScrollSpy {
  constructor() {
    this.sections = [...document.querySelectorAll(sectionSelector)]
    this.links = [...document.querySelectorAll(linkSelector)]

    if (this.sections.length === 0 || this.links.length === 0) {
      return
    }

    this.linkByHash = new Map(
      this.links.map((link) => [this.getHash(link.getAttribute('href')), link])
    )

    this.observer = new IntersectionObserver(this.onIntersect, {
      rootMargin: '-40% 0px -50% 0px',
      threshold: 0,
    })

    this.sections.forEach((section) => {
      this.observer.observe(section)
    })

    this.setActiveFromHash()
    window.addEventListener('hashchange', this.setActiveFromHash)
  }

  getHash = (href) => {
    if (!href) {
      return ''
    }

    const hashIndex = href.indexOf('#')

    return hashIndex === -1 ? '' : href.slice(hashIndex)
  }

  setActiveLink = (hash) => {
    this.links.forEach((link) => {
      link.classList.remove(activeClass)
    })

    const link = this.linkByHash.get(hash)

    if (link) {
      link.classList.add(activeClass)
    }
  }

  setActiveFromHash = () => {
    const hash = window.location.hash || '#hero'
    this.setActiveLink(hash)
  }

  onIntersect = (entries) => {
    const visible = entries
      .filter((entry) => entry.isIntersecting)
      .sort((a, b) => b.intersectionRatio - a.intersectionRatio)

    if (visible.length === 0) {
      return
    }

    const id = visible[0].target.id
    const hash = id ? `#${id}` : '#hero'

    this.setActiveLink(hash)
  }
}

export default ScrollSpy
