// Entry for the document pages (Privacy, Support): shared tokens + header/footer
// and the mobile nav. No map, Lenis or GSAP needed here.
import './styles/tokens.css'
import './styles/base.css'
import './styles/doc.css'

import { inject } from '@vercel/analytics'

inject()

const toggle = document.querySelector('.nav-toggle')
toggle?.addEventListener('click', () => {
  const open = document.body.classList.toggle('nav-open')
  toggle.setAttribute('aria-expanded', String(open))
})
