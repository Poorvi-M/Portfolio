import { useRef, useEffect } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

export default function About() {
  const sectionRef = useRef(null)
  const textRef = useRef(null)
  const imageRef = useRef(null)

  useEffect(() => {
    const elements = sectionRef.current.querySelectorAll('[data-reveal]')
    elements.forEach((el, i) => {
      gsap.fromTo(
        el,
        { y: 40, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.9,
          ease: 'power3.out',
          delay: i * 0.1,
          scrollTrigger: {
            trigger: el,
            start: 'top 88%',
          },
        }
      )
    })
  }, [])

  return (
    <section id="about" ref={sectionRef} className="px-8 md:px-16 lg:px-24 py-32 bg-surface/40">
      <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-16 items-center">

        {/* Left: Text */}
        <div>
          <span className="counter-label block mb-4" data-reveal>About Me</span>
          <h2
            className="font-display text-5xl md:text-6xl font-light text-ink mb-8 leading-tight"
            data-reveal
          >
            Turning data into
            <em className="italic text-accent"> decisions.</em>
          </h2>

          <div className="space-y-5 text-muted font-body font-light leading-relaxed" data-reveal>
            <p>
              I'm Poorvi, an ML engineer and data scientist with a deep passion for building
              systems that go beyond prediction — they govern, explain, and improve themselves.
            </p>
            <p>
              My work spans healthcare AI, financial governance, and applied machine learning.
              I enjoy the full stack of a data project: from messy raw data and feature engineering
              all the way to deployed, production-ready applications.
            </p>
            <p>
              Currently exploring the intersection of LLMs, regulatory compliance, and data
              pipelines — building tools that are trustworthy by design.
            </p>
          </div>

          <div className="mt-10 flex gap-6" data-reveal>
            <a
              href="https://github.com/Poorvi-M"
              target="_blank"
              rel="noreferrer"
              className="font-body text-sm font-medium border-b border-ink/30 pb-1 hover:border-accent hover:text-accent transition-all duration-300"
            >
              GitHub ↗
            </a>
            <a
              href="https://www.linkedin.com/in/poorvi-m-665118335/"
              target="_blank"
              rel="noreferrer"
              className="font-body text-sm font-medium border-b border-ink/30 pb-1 hover:border-accent hover:text-accent transition-all duration-300"
            >
              LinkedIn ↗
            </a>
          </div>
        </div>

        {/* Right: Decorative element */}
        <div className="relative hidden md:block" data-reveal>
          <div className="aspect-[4/5] border border-ink/10 relative overflow-hidden">
            {/* Geometric art fill */}
            <div className="absolute inset-0 bg-surface" />
            <div className="absolute bottom-0 left-0 right-0 h-1/2 bg-ink/[0.03]" />
            <div className="absolute top-1/3 left-1/3 w-32 h-32 border border-accent/30 rotate-45" />
            <div className="absolute top-1/3 left-1/3 w-32 h-32 border border-accent/15 rotate-12 translate-x-4 translate-y-4" />
            <div className="absolute bottom-8 left-8 right-8">
              <div className="counter-label mb-2 text-accent">Focus Areas</div>
              {['Machine Learning', 'Financial AI', 'Healthcare AI', 'Data Engineering'].map((area) => (
                <div key={area} className="border-t border-ink/10 py-3 font-display text-xl font-light text-ink">
                  {area}
                </div>
              ))}
            </div>
          </div>
          {/* Offset border */}
          <div className="absolute -bottom-4 -right-4 w-full h-full border border-accent/20 -z-10" />
        </div>

      </div>
    </section>
  )
}
