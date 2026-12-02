import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

// Live platforms built by HNK IoT Solutions (titles and descriptions from each site's own page).
const PROJECTS = [
  { name: 'AcademicGen', img: '/images/projects/academicgen.webp', url: 'https://academicgen.com/', tag: 'Education', desc: 'AI platform for academic documents: technical reports, IEEE papers, theses, slides and references.' },
  { name: 'HNK Stories', img: '/images/projects/stories.webp', url: 'https://stories.hnkiot.com/', tag: 'Media', desc: 'Short animated true stories, kindness stories, kids cartoons and quizzes. A new story every day.' },
  { name: 'HNK Mathematics Lab', img: '/images/projects/matheng.webp', url: 'https://matheng.hnkiot.com/', tag: 'Education', desc: 'Engineering Mathematics 3 and 5: study guides, graph plotting, worked solutions and practice.' },
  { name: 'HNK Physics Lab', img: '/images/projects/physics.webp', url: 'https://hnk-learning-lab.pages.dev/', tag: 'Education', desc: 'Physics 5 and Quantum and Optoelectronic Physics: illustrated study pages, quizzes and flashcards.' },
  { name: 'Cape Town Planner', img: '/images/projects/capetown.webp', url: 'https://capetownplanner.com/', tag: 'Travel', desc: 'Plan a Cape Town trip: attractions, places to stay, events, safety, transport and an AI travel assistant.' },
  { name: 'EnergyLens', img: '/images/projects/energylens.webp', url: 'https://energylens.pages.dev/', tag: 'IoT', desc: 'Electricity submetering for residences and rentals: live 3-phase metering, cloud analytics and AI insights.' },
  { name: 'Ion4 Smart Crossing', img: '/images/projects/ion4.webp', url: 'https://ion4.hnkiot.com/', tag: 'Smart City', desc: 'A safer rail and road crossing for the Adam Tas Corridor, Stellenbosch, with live crossing data.' },
  { name: 'Inspired Engineering Solutions', img: '/images/projects/inspired.webp', url: 'https://inspiredengineering.co.za/', tag: 'Client website', desc: 'English and French company website with online quote requests and file uploads for an engineering and procurement firm serving South Africa and the SADC region.' },
]

export default function Projects() {
  const sectionRef = useRef(null)

  useEffect(() => {
    const section = sectionRef.current
    if (!section) return
    const ctx = gsap.context(() => {
      gsap.from(section.querySelectorAll('[data-card]'), {
        y: 40,
        opacity: 0,
        duration: 0.9,
        stagger: 0.08,
        ease: 'power3.out',
        scrollTrigger: { trigger: section, start: 'top 75%', once: true },
      })
    }, section)
    return () => ctx.revert()
  }, [])

  return (
    <section
      id="projects"
      ref={sectionRef}
      style={{ backgroundColor: '#ffffff', padding: 'clamp(56px, 10vw, 120px) clamp(20px, 4vw, 60px)' }}
    >
      <div style={{ maxWidth: '1400px', margin: '0 auto' }}>
        <p style={{ fontSize: '11px', letterSpacing: '0.22em', color: '#666666', textTransform: 'uppercase', marginBottom: '16px' }}>
          Live projects
        </p>
        <h2
          style={{
            fontSize: 'clamp(26px, 4vw, 50px)',
            fontWeight: 400,
            letterSpacing: '-0.03em',
            lineHeight: 1.08,
            color: '#0b1220',
            marginBottom: 'clamp(28px, 4vw, 48px)',
            maxWidth: '820px',
          }}
        >
          Platforms we have built and run
        </h2>
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fill, minmax(min(100%, 300px), 1fr))',
            gap: '16px',
          }}
        >
          {PROJECTS.map((p) => (
            <a
              key={p.url}
              data-card
              href={p.url}
              target="_blank"
              rel="noopener noreferrer"
              style={{
                display: 'flex',
                flexDirection: 'column',
                gap: '10px',
                padding: '24px',
                overflow: 'hidden',
                border: '1px solid #0b1220',
                backgroundColor: '#ffffff',
                color: '#0b1220',
                textDecoration: 'none',
                transition: 'background-color 0.2s, color 0.2s',
              }}
              onMouseEnter={(e) => { e.currentTarget.style.backgroundColor = '#0b1220'; e.currentTarget.style.color = '#ffffff' }}
              onMouseLeave={(e) => { e.currentTarget.style.backgroundColor = '#ffffff'; e.currentTarget.style.color = '#0b1220' }}
            >
              {p.img && (
                <img
                  src={p.img}
                  alt={p.name}
                  loading="lazy"
                  decoding="async"
                  onError={(e) => { e.currentTarget.style.display = 'none' }}
                  style={{ alignSelf: 'stretch', width: 'auto', maxWidth: 'none', margin: '-24px -24px 6px', aspectRatio: '16 / 10', objectFit: 'cover', display: 'block', borderBottom: '1px solid #0b1220' }}
                />
              )}
              <span style={{ fontSize: '11px', letterSpacing: '0.18em', textTransform: 'uppercase', opacity: 0.6 }}>{p.tag}</span>
              <span style={{ fontSize: '20px', fontWeight: 500, letterSpacing: '-0.01em' }}>{p.name} ↗</span>
              <span style={{ fontSize: '14.5px', lineHeight: 1.6, opacity: 0.8 }}>{p.desc}</span>
              <span style={{ fontSize: '12px', opacity: 0.55, marginTop: 'auto' }}>{p.url.replace(/^https:\/\//, '').replace(/\/$/, '')}</span>
            </a>
          ))}
        </div>
      </div>
    </section>
  )
}
