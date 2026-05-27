import { cookieBanner } from '@/constants/legal'

const bannerSelector = '[data-js-cookie-banner]'
const acceptSelector = '[data-js-cookie-accept]'
const visibleClass = 'is-visible'

class CookieConsent {
  constructor() {
    this.bannerElement = document.querySelector(bannerSelector)
    this.acceptButtonElement = document.querySelector(acceptSelector)

    if (!this.bannerElement) {
      return
    }

    if (this.hasConsent()) {
      return
    }

    this.show()
    this.bindEvents()
  }

  hasConsent = () => {
    try {
      return localStorage.getItem(cookieBanner.storageKey) === 'accepted'
    } catch {
      return false
    }
  }

  saveConsent = () => {
    try {
      localStorage.setItem(cookieBanner.storageKey, 'accepted')
    } catch {
      // localStorage недоступен — просто скрываем плашку
    }
  }

  show = () => {
    this.bannerElement.removeAttribute('hidden')
    requestAnimationFrame(() => {
      this.bannerElement.classList.add(visibleClass)
    })
  }

  hide = () => {
    this.bannerElement.classList.remove(visibleClass)
    this.bannerElement.setAttribute('hidden', '')
  }

  onAcceptClick = () => {
    this.saveConsent()
    this.hide()
  }

  bindEvents() {
    this.acceptButtonElement?.addEventListener('click', this.onAcceptClick)
  }
}

export default CookieConsent
