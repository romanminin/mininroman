class OverlayMenu {
  selectors = {
    root: '[data-js-overlay-menu]',
    overlay: '[data-js-overlay-menu-dialog]',
    burgerButton: '[data-js-overlay-menu-burger-button]',
    menuLink: '[data-js-overlay-menu-link]',
  }

  stateClasses = {
    isActive: 'is-active',
    isMenuOpen: 'is-menu-open',
    isLock: 'is-lock',
  }

  labels = {
    open: 'Открыть меню',
    close: 'Закрыть меню',
  }

  constructor() {
    this.rootElement = document.querySelector(this.selectors.root)

    if (!this.rootElement) {
      return
    }

    this.overlayElement = this.rootElement.querySelector(this.selectors.overlay)
    this.burgerButtonElement = this.rootElement.querySelector(
      this.selectors.burgerButton
    )
    this.menuLinkElements = this.rootElement.querySelectorAll(
      this.selectors.menuLink
    )

    this.bindEvents()
  }

  get isOpen() {
    return this.rootElement.classList.contains(this.stateClasses.isMenuOpen)
  }

  setBurgerLabel = (isOpen) => {
    if (!this.burgerButtonElement) {
      return
    }

    const label = isOpen ? this.labels.close : this.labels.open

    this.burgerButtonElement.setAttribute('aria-label', label)
    this.burgerButtonElement.setAttribute('title', label)
    this.burgerButtonElement.setAttribute(
      'aria-expanded',
      isOpen ? 'true' : 'false'
    )
  }

  open = () => {
    if (!this.overlayElement || !this.burgerButtonElement) {
      return
    }

    this.burgerButtonElement.classList.add(this.stateClasses.isActive)
    this.rootElement.classList.add(this.stateClasses.isMenuOpen)
    this.overlayElement.setAttribute('aria-hidden', 'false')
    document.documentElement.classList.add(this.stateClasses.isLock)
    this.setBurgerLabel(true)
  }

  close = () => {
    if (!this.overlayElement) {
      return
    }

    this.burgerButtonElement?.classList.remove(this.stateClasses.isActive)
    this.rootElement.classList.remove(this.stateClasses.isMenuOpen)
    this.overlayElement.setAttribute('aria-hidden', 'true')
    document.documentElement.classList.remove(this.stateClasses.isLock)
    this.setBurgerLabel(false)
  }

  onBurgerButtonClick = () => {
    if (this.isOpen) {
      this.close()
    } else {
      this.open()
    }
  }

  onMenuLinkClick = () => {
    this.close()
  }

  onEscapeKey = (event) => {
    if (event.key === 'Escape' && this.isOpen) {
      this.close()
    }
  }

  bindEvents() {
    this.setBurgerLabel(false)

    this.burgerButtonElement?.addEventListener(
      'click',
      this.onBurgerButtonClick
    )

    document.addEventListener('keydown', this.onEscapeKey)

    this.menuLinkElements.forEach((link) => {
      link.addEventListener('click', this.onMenuLinkClick)
    })
  }
}

export default OverlayMenu
