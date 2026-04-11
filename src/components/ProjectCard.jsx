import { useRef, useEffect } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

export default function ProjectCard({ project, index }) {
  const cardRef = useRef(null)

  useEffect(() => {
    gsap.fromTo(
      cardRef.current,
      { y: 60, opacity: 0 },
      {
        y: 0,
        opacity: 1,
        duration: 0.9,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: cardRef.current,
          start: 'top 85%',
        },
      }
    )
  }, [])

  return (
    <div
      ref={cardRef}
      className="group border-t border-accent/30 py-10 grid grid-cols-12 gap-6 hover:bg-accent/5 transition-all duration-500 px-2 -mx-2 rounded"
      style={{
        boxShadow: '0 0 20px rgba(183, 148, 246, 0.1)',
      }}
    >
      {/* Index */}
      <div className="col-span-1 hidden md:flex items-start pt-1">
        <span className="counter-label">{project.id}</span>
      </div>

      {/* Main content */}
      <div className="col-span-12 md:col-span-7">
        <div className="flex items-center gap-4 mb-3">
          <span className="counter-label text-accent">{project.category}</span>
          <span className="counter-label">{project.year}</span>
        </div>
        <h3 className="font-display text-4xl md:text-5xl font-light text-cream group-hover:text-accent transition-colors duration-300 mb-2">
          {project.title}
        </h3>
        <p className="font-display italic text-xl text-cream/70 mb-4">{project.tagline}</p>
        <p className="font-body text-cream/60 font-light leading-relaxed text-sm max-w-xl">
          {project.description}
        </p>
      </div>

      {/* Tags + Link */}
      <div className="col-span-12 md:col-span-4 flex flex-col justify-between items-start md:items-end gap-6">
        <div className="flex flex-wrap gap-2 md:justify-end">
          {project.tags.map((tag) => (
            <span
              key={tag}
              className="counter-label border border-accent/30 px-3 py-1 text-cream/70 rounded"
              style={{
                boxShadow: '0 0 8px rgba(183, 148, 246, 0.1)',
              }}
            >
              {tag}
            </span>
          ))}
        </div>

        <a
          href={project.link}
          target="_blank"
          rel="noreferrer"
          className="inline-flex items-center gap-2 font-body text-sm font-medium border-b border-cream/30 pb-1 hover:border-accent hover:text-accent transition-all duration-300"
          data-hover
        >
          View on GitHub
          <span className="transform group-hover:translate-x-1 transition-transform duration-300">↗</span>
        </a>
      </div>
    </div>
  )
}
