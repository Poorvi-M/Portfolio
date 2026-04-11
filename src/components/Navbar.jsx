import { useEffect, useRef, useState } from 'react'
import { gsap } from 'gsap'

const navLinks = [
  { label: 'Work', href: '#work' },
  { label: 'About', href: '#about' },
  { label: 'Skills', href: '#skills' },
  { label: 'Contact', href: '#contact' },
]

export default function Navbar() {
  const navRef = useRef(null)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    gsap.fromTo(
      navRef.current,
      { y: -30, opacity: 0 },
      { y: 0, opacity: 1, duration: 1, ease: 'power3.out', delay: 1.8 }
    )

    const handleScroll = () => setScrolled(window.scrollY > 60)
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <nav
      ref={navRef}
      className={`fixed top-0 left-0 right-0 z-50 px-8 md:px-16 py-6 flex items-center justify-between transition-all duration-500 bg-surface/80 backdrop-blur-md border-b border-accent/40`}
      style={{
        boxShadow: '0 0 20px rgba(183, 148, 246, 0.15)',
      }}
    >
      <a
        href="#"
        className="font-display text-xl font-light tracking-wider text-cream hover:text-accent transition-colors"
      >
        PM
      </a>

      <div className="hidden md:flex items-center gap-10">
        {navLinks.map(({ label, href }) => (
          <a
            key={label}
            href={href}
            className="counter-label hover:text-accent transition-colors duration-300"
          >
            {label}
          </a>
        ))}
      </div>

      <a
        href="https://www.linkedin.com/in/poorvi-m-665118335/"
        target="_blank"
        rel="noreferrer"
        className="counter-label border border-ink/20 px-4 py-2 hover:border-accent hover:text-accent transition-all duration-300"
      >
        LinkedIn ↗
      </a>
    </nav>
  )
}
