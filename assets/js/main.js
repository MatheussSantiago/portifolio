const menuToggle = document.querySelector('.menu-toggle')
const navMenu = document.querySelector('.nav-menu')
const navLinks = document.querySelectorAll('.nav-menu a')
const currentYear = document.querySelector('#current-year')

if (currentYear) {
  currentYear.textContent = new Date().getFullYear()
}

function closeMenu() {
  document.body.classList.remove('menu-open')
  navMenu.classList.remove('is-open')
  menuToggle.classList.remove('is-open')
  menuToggle.setAttribute('aria-expanded', 'false')
  menuToggle.setAttribute('aria-label', 'Abrir menu')
}

if (menuToggle && navMenu) {
  menuToggle.addEventListener('click', () => {
    const isOpen = navMenu.classList.toggle('is-open')

    document.body.classList.toggle('menu-open', isOpen)
    menuToggle.classList.toggle('is-open', isOpen)
    menuToggle.setAttribute('aria-expanded', String(isOpen))
    menuToggle.setAttribute('aria-label', isOpen ? 'Fechar menu' : 'Abrir menu')
  })

  navLinks.forEach((link) => {
    link.addEventListener('click', closeMenu)
  })

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && navMenu.classList.contains('is-open')) {
      closeMenu()
    }
  })
}

const revealElements = document.querySelectorAll('.reveal')

if ('IntersectionObserver' in window) {
  const revealObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible')
          revealObserver.unobserve(entry.target)
        }
      })
    },
    { threshold: 0.14 },
  )

  revealElements.forEach((element) => revealObserver.observe(element))
} else {
  revealElements.forEach((element) => element.classList.add('is-visible'))
}

const pageSections = document.querySelectorAll('main section[id]')

if ('IntersectionObserver' in window && pageSections.length) {
  const activeLinkObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return

        const activeId = entry.target.getAttribute('id')

        navLinks.forEach((link) => {
          link.classList.toggle('is-active', link.getAttribute('href') === `#${activeId}`)
        })
      })
    },
    {
      rootMargin: '-45% 0px -45% 0px',
      threshold: 0,
    },
  )

  pageSections.forEach((section) => activeLinkObserver.observe(section))
}
