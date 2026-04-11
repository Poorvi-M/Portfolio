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
    <section id="about" ref={sectionRef} className="px-8 md:px-16 lg:px-24 py-32">
      <div className="max-w-6xl mx-auto">

        {/* Left: Text */}
        <div>
          <span className="counter-label block mb-4" data-reveal>About Me</span>
          <h2
            className="font-display text-5xl md:text-6xl font-light text-cream mb-8 leading-tight"
            data-reveal
          >
            Turning data into
            <em className="italic text-accent"> decisions.</em>
          </h2>

          <div className="space-y-5 text-cream/70 font-body font-light leading-relaxed" data-reveal>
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
              className="font-body text-sm font-medium border-b border-cream/30 pb-1 hover:border-accent hover:text-accent transition-all duration-300"
            >
              GitHub ↗
            </a>
            <a
              href="https://www.linkedin.com/in/poorvi-m-665118335/"
              target="_blank"
              rel="noreferrer"
              className="font-body text-sm font-medium border-b border-cream/30 pb-1 hover:border-accent hover:text-accent transition-all duration-300"
            >
              LinkedIn ↗
            </a>
          </div>
        </div>

      </div>
    </section>
  )
}
