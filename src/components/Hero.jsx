import { useEffect, useRef } from 'react'
import { gsap } from 'gsap'

export default function Hero() {
  const containerRef = useRef(null)
  const line1Ref = useRef(null)
  const line2Ref = useRef(null)
  const subtitleRef = useRef(null)
  const scrollRef = useRef(null)
  const decorRef = useRef(null)

  useEffect(() => {
    const tl = gsap.timeline({ delay: 0.3 })

    tl.fromTo(
      line1Ref.current,
      { y: 80, opacity: 0 },
      { y: 0, opacity: 1, duration: 1.2, ease: 'power4.out' }
    )
      .fromTo(
        line2Ref.current,
        { y: 80, opacity: 0 },
        { y: 0, opacity: 1, duration: 1.2, ease: 'power4.out' },
        '-=0.9'
      )
      .fromTo(
        subtitleRef.current,
        { y: 20, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.9, ease: 'power3.out' },
        '-=0.6'
      )
      .fromTo(
        scrollRef.current,
        { opacity: 0 },
        { opacity: 1, duration: 0.8 },
        '-=0.3'
      )
      .fromTo(
        decorRef.current,
        { scaleX: 0 },
        { scaleX: 1, duration: 1.4, ease: 'power4.inOut', transformOrigin: 'left' },
        0.2
      )

    // Floating scroll indicator
    gsap.to(scrollRef.current, {
      y: 8,
      repeat: -1,
      yoyo: true,
      duration: 1.5,
      ease: 'sine.inOut',
      delay: 2.5,
    })
  }, [])

  return (
    <section
      ref={containerRef}
      className="relative min-h-screen flex flex-col justify-center px-8 md:px-16 lg:px-24 pt-24 pb-16 overflow-hidden"
      id="home"
    >
      {/* Decorative top-right element */}
      <div className="absolute top-32 right-16 hidden lg:flex flex-col items-end gap-2 opacity-40">
        <span className="counter-label">ML Engineer</span>
        <span className="counter-label">Data Scientist</span>
        <span className="counter-label">Mysore, India</span>
      </div>

      {/* Thin horizontal rule */}
      <div
        ref={decorRef}
        className="absolute top-1/2 left-0 right-0 h-px bg-ink/8 -translate-y-32 hidden lg:block"
      />

      {/* Main heading */}
      <div className="relative z-10 max-w-6xl">
        <div className="overflow-hidden mb-1">
          <h1
            ref={line1Ref}
            className="font-display font-light text-[clamp(3.5rem,10vw,9rem)] leading-[0.92] text-ink"
          >
            Poorvi M.
          </h1>
        </div>
        <div className="overflow-hidden">
          <h2
            ref={line2Ref}
            className="font-display font-light italic text-[clamp(2rem,6vw,5.5rem)] leading-tight text-accent"
          >
            Building Intelligence
          </h2>
        </div>

        <div ref={subtitleRef} className="mt-10 flex flex-col md:flex-row md:items-end gap-6 md:gap-16">
          <p className="text-cream font-body font-light text-lg max-w-md leading-relaxed">
            ML engineer and data scientist crafting production-grade AI systems —
            from healthcare models to financial governance pipelines.
          </p>

          <div className="flex gap-6">
            <a
              href="#work"
              className="font-body text-sm font-medium border-b border-cream pb-1 hover:border-accent hover:text-accent transition-all duration-300"
            >
              View Work
            </a>
            <a
              href="https://github.com/Poorvi-M"
              target="_blank"
              rel="noreferrer"
              className="font-body text-sm font-medium text-cream border-b border-cream/40 pb-1 hover:border-accent hover:text-accent transition-all duration-300"
            >
              GitHub ↗
            </a>
          </div>
        </div>
      </div>

      {/* Bottom stats row */}
      <div className="absolute bottom-12 left-8 md:left-16 right-8 md:right-16 flex items-end justify-between">
        <div className="flex gap-12">
          {[
            { num: '5+', label: 'Projects' },
            { num: '3+', label: 'Domains' },
            { num: '2024', label: 'Active' },
          ].map(({ num, label }) => (
            <div key={label}>
              <div className="font-display text-2xl font-light text-ink">{num}</div>
              <div className="counter-label mt-1">{label}</div>
            </div>
          ))}
        </div>

        <div ref={scrollRef} className="flex flex-col items-center gap-2 opacity-50">
          <div className="counter-label">Scroll</div>
          <div className="w-px h-8 bg-ink/30" />
        </div>
      </div>
    </section>
  )
}
