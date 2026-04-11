import { useRef, useEffect } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import ProjectCard from './ProjectCard'
import { projects } from '../data/projects'

gsap.registerPlugin(ScrollTrigger)

export default function Work() {
  const headingRef = useRef(null)

  useEffect(() => {
    gsap.fromTo(
      headingRef.current,
      { x: -40, opacity: 0 },
      {
        x: 0,
        opacity: 1,
        duration: 0.9,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: headingRef.current,
          start: 'top 85%',
        },
      }
    )
  }, [])

  return (
    <section id="work" className="px-8 md:px-16 lg:px-24 py-32">
      <div className="max-w-6xl mx-auto">
        {/* Section header */}
        <div ref={headingRef} className="flex items-end justify-between mb-16 border-b border-accent/30 pb-8">
          <div>
            <span className="counter-label block mb-3">Selected Work</span>
            <h2 className="font-display text-5xl md:text-6xl font-light text-cream">
              Projects
            </h2>
          </div>
          <a
            href="https://github.com/Poorvi-M"
            target="_blank"
            rel="noreferrer"
            className="counter-label border border-accent/40 px-4 py-2 hover:border-accent/80 hover:text-accent transition-all duration-300 hidden md:block rounded"
            style={{
              boxShadow: '0 0 15px rgba(183, 148, 246, 0.1)',
            }}
          >
            All Repos ↗
          </a>
        </div>

        {/* Project list */}
        <div>
          {projects.map((project, index) => (
            <ProjectCard key={project.id} project={project} index={index} />
          ))}
        </div>

        {/* Last border */}
        <div className="border-t border-ink/10 mt-0" />
      </div>
    </section>
  )
}
