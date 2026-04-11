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
    <section id="contact" ref={sectionRef} className="px-8 md:px-16 lg:px-24 py-40 bg-ink text-cream">
      <div className="max-w-6xl mx-auto">
        <span className="counter-label block mb-4 text-cream/40" data-reveal>Get In Touch</span>

        <h2
          className="font-display text-[clamp(3rem,9vw,8rem)] font-light leading-[0.92] mb-12"
          data-reveal
        >
          Let's build
          <br />
          <em className="italic text-accent">something great.</em>
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 mt-16 border-t border-cream/10 pt-12">
          <div data-reveal>
            <p className="font-body font-light text-cream/60 leading-relaxed mb-8 max-w-sm">
              I'm open to collaborations, research opportunities, and exciting ML engineering roles.
              Reach out — let's talk.
            </p>
            <a
              href="mailto:poorvi@example.com"
              className="font-display text-2xl font-light text-cream hover:text-accent transition-colors duration-300 border-b border-cream/20 pb-1"
            >
              poorvi@example.com
            </a>
            <p className="counter-label mt-3 text-cream/30">
              Replace with your real email above
            </p>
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
                className="flex items-center justify-between border border-cream/10 px-6 py-5 hover:border-accent/50 hover:bg-cream/5 transition-all duration-300 group"
                data-hover
              >
                <div>
                  <div className="counter-label text-cream/40 mb-1">{label}</div>
                  <div className="font-body text-cream text-sm">{handle}</div>
                </div>
                <span className="text-cream/30 group-hover:text-accent group-hover:translate-x-1 transition-all duration-300">
                  ↗
                </span>
              </a>
            ))}
          </div>
        </div>
      </div>

      {/* Footer */}
      <div className="max-w-6xl mx-auto mt-24 pt-8 border-t border-cream/10 flex items-center justify-between">
        <span className="font-display text-lg font-light text-cream/40">Poorvi M.</span>
        <span className="counter-label text-cream/20">© 2025 — All rights reserved</span>
      </div>
    </section>
  )
}
