import { useRef, useEffect } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

export default function Contact() {
  const sectionRef = useRef(null)

  useEffect(() => {
    const els = sectionRef.current.querySelectorAll('[data-reveal]')
    els.forEach((el, i) => {
      gsap.fromTo(
        el,
        { y: 40, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.9,
          ease: 'power3.out',
          delay: i * 0.12,
          scrollTrigger: {
            trigger: el,
            start: 'top 88%',
          },
        }
      )
    })
  }, [])

  return (
    <section id="contact" ref={sectionRef} className="px-8 md:px-16 lg:px-24 py-40 text-cream">
      <div className="max-w-6xl mx-auto">
        <span className="counter-label block mb-4 text-accent" data-reveal>Get In Touch</span>

        <h2
          className="font-display text-[clamp(3rem,9vw,8rem)] font-light leading-[0.92] mb-12 text-cream"
          data-reveal
        >
          Let's build
          <br />
          <em className="italic text-accent">something great.</em>
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 mt-16 border-t border-accent/30 pt-12">
          <div data-reveal>
            <p className="font-body font-light text-cream/90 leading-relaxed mb-8 max-w-sm">
              I'm open to collaborations, research opportunities, and exciting ML engineering roles.
              Reach out — let's talk.
            </p>
            <a
              href="mailto:poorvi08mitra@gmail.com"
              className="font-display text-2xl font-light text-cream hover:text-accent transition-colors duration-300 border-b border-accent/50 pb-1"
            >
              poorvi08mitra@gmail.com
            </a>
          </div>

          <div className="flex flex-col gap-5" data-reveal>
            {[
              { label: 'GitHub', url: 'https://github.com/Poorvi-M', handle: '@Poorvi-M' },
              { label: 'LinkedIn', url: 'https://www.linkedin.com/in/poorvi-m-665118335/', handle: 'poorvi-m' },
            ].map(({ label, url, handle }) => (
              <a
                key={label}
                href={url}
                target="_blank"
                rel="noreferrer"
                className="flex items-center justify-between border border-accent/40 px-6 py-5 hover:border-accent/80 hover:bg-accent/5 transition-all duration-300 group rounded backdrop-blur-sm"
                style={{
                  boxShadow: '0 0 15px rgba(183, 148, 246, 0.1)',
                }}
                data-hover
              >
                <div>
                  <div className="counter-label text-accent/80 mb-1">{label}</div>
                  <div className="font-body text-cream text-sm">{handle}</div>
                </div>
                <span className="text-accent/70 group-hover:text-accent group-hover:translate-x-1 transition-all duration-300">
                  ↗
                </span>
              </a>
            ))}
          </div>
        </div>
      </div>

      {/* Footer */}
      <div className="max-w-6xl mx-auto mt-24 pt-8 border-t border-accent/30 flex items-center justify-between">
        <span className="font-display text-lg font-light text-cream/80">Poorvi M.</span>
        <span className="counter-label text-accent/60">© 2025 — All rights reserved</span>
      </div>
    </section>
  )
}
