import { useRef, useEffect } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { skills } from '../data/projects'

gsap.registerPlugin(ScrollTrigger)

export default function Skills() {
  const sectionRef = useRef(null)

  useEffect(() => {
    const cards = sectionRef.current.querySelectorAll('[data-card]')
    cards.forEach((card, i) => {
      gsap.fromTo(
        card,
        { y: 50, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.8,
          ease: 'power3.out',
          delay: i * 0.1,
          scrollTrigger: {
            trigger: card,
            start: 'top 88%',
          },
        }
      )
    })
  }, [])

  return (
    <section id="skills" ref={sectionRef} className="px-8 md:px-16 lg:px-24 py-32">
      <div className="max-w-6xl mx-auto">
        <div className="mb-16">
          <span className="counter-label block mb-3">Toolkit</span>
          <h2 className="font-display text-5xl md:text-6xl font-light text-accent italic">
            Skills
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {skills.map((group) => (
            <div
              key={group.category}
              data-card
              className="border border-accent/40 p-8 hover:border-accent/80 transition-all duration-500 group rounded-lg"
              style={{
                boxShadow: '0 0 15px rgba(183, 148, 246, 0.15)',
              }}
            >
              <h3 className="counter-label text-accent mb-6 group-hover:text-accent transition-colors duration-300">
                {group.category}
              </h3>
              <ul className="space-y-3">
                {group.items.map((item) => (
                  <li
                    key={item}
                    className="font-body font-light text-cream/80 text-sm flex items-center gap-2"
                  >
                    <span className="w-1 h-1 bg-accent/70 rounded-full flex-shrink-0" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Marquee strip */}
        <div className="mt-20 border-y border-ink/8 py-5 overflow-hidden">
          <div className="flex gap-12 animate-[marquee_20s_linear_infinite] whitespace-nowrap">
            {[
              'Python', 'Machine Learning', 'Data Engineering', 'Deep Learning',
              'Streamlit', 'Databricks', 'scikit-learn', 'LLM Auditing',
              'Python', 'Machine Learning', 'Data Engineering', 'Deep Learning',
              'Streamlit', 'Databricks', 'scikit-learn', 'LLM Auditing',
            ].map((item, i) => (
              <span key={i} className="counter-label text-cream/60 flex-shrink-0">
                {item}
                <span className="ml-12 text-accent/80">✦</span>
              </span>
            ))}
          </div>
        </div>
      </div>

      <style>{`
        @keyframes marquee {
          0% { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }
      `}</style>
    </section>
  )
}
