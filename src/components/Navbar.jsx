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
      className={`fixed top-0 left-0 right-0 z-50 px-8 md:px-16 py-6 flex items-center justify-between transition-all duration-500 bg-gradient-to-r from-purple-950 to-purple-900 backdrop-blur-md border-b border-purple-500/60`}
      style={{
        background: 'linear-gradient(90deg, #1a0f35 0%, #2d1b4e 100%)',
        boxShadow: '0 0 30px rgba(183, 148, 246, 0.25), 0 0 60px rgba(168, 85, 247, 0.15)',
      }}
    >
      <a
        href="#"
        className="font-display text-xl font-light tracking-wider text-white hover:text-purple-300 transition-colors"
      >
        PM
      </a>

      <div className="hidden md:flex items-center gap-10">
        {navLinks.map(({ label, href }) => (
          <a
            key={label}
            href={href}
            className="text-sm uppercase tracking-wider text-purple-200 hover:text-purple-400 transition-colors duration-300 font-mono"
          >
            {label}
          </a>
        ))}
      </div>

      <a
        href="https://www.linkedin.com/in/poorvi-m-665118335/"
        target="_blank"
        rel="noreferrer"
        className="text-sm uppercase tracking-wider border border-purple-500/50 px-4 py-2 text-purple-200 hover:border-purple-400 hover:text-purple-400 transition-all duration-300 font-mono rounded"
      >
        LinkedIn ↗
      </a>
    </nav>
  )
}
