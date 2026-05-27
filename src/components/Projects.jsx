'use client'
import { useEffect, useRef, useState } from 'react'
import { projects } from '@/data/portfolio'

const categories = ['All', 'Web', 'Hardware', 'Android']

export default function Projects() {
  const ref = useRef(null)
  const [activeFilter, setActiveFilter] = useState('All')

  const filtered = activeFilter === 'All'
    ? projects
    : projects.filter((p) => p.category === activeFilter)

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => entries.forEach((e) => { if (e.isIntersecting) e.target.classList.add('visible') }),
      { threshold: 0.1 }
    )
    ref.current?.querySelectorAll('.reveal').forEach((el) => observer.observe(el))
    return () => observer.disconnect()
  }, [])

  return (
    <section
      id="projects"
      ref={ref}
      style={{
        padding:    '6rem 2rem',
        background: 'var(--bg-primary)',
        borderTop:  '1px solid var(--border-subtle)',
      }}
    >
      <div style={{ maxWidth: '1200px', margin: '0 auto' }}>

        <div className="reveal" style={{ fontFamily: 'var(--font-mono)', fontSize: '0.7rem', letterSpacing: '0.2em', textTransform: 'uppercase', color: 'var(--blue-bright)', marginBottom: '0.75rem' }}>
          04 / Projects
        </div>
        <h2 className="reveal" style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(2rem,5vw,3.2rem)', fontWeight: 700, lineHeight: 1.1, marginBottom: '0.75rem', color: 'var(--text-primary)' }}>
          Things I've Built
        </h2>
        <p className="reveal" style={{ fontSize: '1rem', color: 'var(--text-secondary)', marginBottom: '2rem', maxWidth: '520px' }}>
          Production work across hardware, mobile, and web — each one shipped, debugged, and delivered.
        </p>

        {/* Filter buttons */}
        <div className="reveal" style={{ display: 'flex', gap: '8px', marginBottom: '2.5rem', flexWrap: 'wrap' }}>
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveFilter(cat)}
              style={{
                fontFamily:    'var(--font-mono)',
                fontSize:      '0.72rem',
                letterSpacing: '0.08em',
                padding:       '7px 18px',
                borderRadius:  '100px',
                border:        activeFilter === cat ? '1px solid rgba(59,130,246,0.6)' : '1px solid rgba(255,255,255,0.08)',
                background:    activeFilter === cat ? 'rgba(59,130,246,0.14)' : 'transparent',
                color:         activeFilter === cat ? 'var(--blue-bright)' : 'var(--text-muted)',
                cursor:        'pointer',
                transition:    'all 0.2s',
              }}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Cards grid */}
        <div style={{
          display:             'grid',
          gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))',
          gap:                 '1.25rem',
        }}>
          {filtered.map((proj, i) => (
            <ProjectCard key={proj.title} proj={proj} delay={i * 0.07} />
          ))}
        </div>
      </div>
    </section>
  )
}

function ProjectCard({ proj, delay }) {
  return (
    <div
      style={{
        padding:       '1.75rem',
        background:    'var(--bg-card)',
        border:        '1px solid var(--border-card)',
        borderRadius:  '14px',
        display:       'flex',
        flexDirection: 'column',
        transition:    'border-color 0.3s, background 0.3s, transform 0.3s',
        animationDelay: `${delay}s`,
        position:      'relative',
        overflow:      'hidden',
      }}
      onMouseEnter={(e) => {
        e.currentTarget.style.borderColor = 'rgba(59,130,246,0.5)'
        e.currentTarget.style.background = 'var(--bg-card-hover)'
        e.currentTarget.style.transform = 'translateY(-4px)'
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.borderColor = 'var(--border-card)'
        e.currentTarget.style.background = 'var(--bg-card)'
        e.currentTarget.style.transform = 'translateY(0)'
      }}
    >
      {/* Subtle corner glow */}
      <div style={{
        position:   'absolute',
        top:        '-30px',
        right:      '-30px',
        width:      '100px',
        height:     '100px',
        background: 'radial-gradient(circle, rgba(59,130,246,0.06) 0%, transparent 70%)',
        borderRadius: '50%',
        pointerEvents: 'none',
      }}/>

      {/* Header row */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '0.75rem' }}>
        <span style={{
          fontFamily:   'var(--font-mono)',
          fontSize:     '0.65rem',
          letterSpacing: '0.1em',
          textTransform: 'uppercase',
          color:        proj.category === 'Hardware' ? '#f59e0b' : 'var(--blue-bright)',
          background:   proj.category === 'Hardware' ? 'rgba(245,158,11,0.08)' : 'rgba(59,130,246,0.08)',
          border:       `1px solid ${proj.category === 'Hardware' ? 'rgba(245,158,11,0.2)' : 'rgba(59,130,246,0.2)'}`,
          borderRadius: '6px',
          padding:      '3px 10px',
        }}>
          {proj.category}
        </span>
        {proj.featured && (
          <span style={{
            fontFamily:   'var(--font-mono)',
            fontSize:     '0.6rem',
            color:        '#22c55e',
            background:   'rgba(34,197,94,0.08)',
            border:       '1px solid rgba(34,197,94,0.2)',
            borderRadius: '6px',
            padding:      '3px 8px',
          }}>
            Featured
          </span>
        )}
      </div>

      {/* Title */}
      <h3 style={{
        fontFamily:   'var(--font-display)',
        fontSize:     '1.05rem',
        fontWeight:   700,
        color:        'var(--text-primary)',
        marginBottom: '0.6rem',
        lineHeight:   1.3,
      }}>
        {proj.title}
      </h3>

      {/* Period */}
      <div style={{
        fontFamily:   'var(--font-mono)',
        fontSize:     '0.68rem',
        color:        'var(--text-muted)',
        marginBottom: '0.9rem',
      }}>
        {proj.period}
      </div>

      {/* Description */}
      <p style={{
        fontSize:     '0.875rem',
        color:        'var(--text-secondary)',
        lineHeight:   1.7,
        marginBottom: '1.25rem',
        flex:         1,
      }}>
        {proj.desc}
      </p>

      {/* Tech tags */}
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px', marginBottom: proj.github ? '1.25rem' : 0 }}>
        {proj.tech.map((t) => (
          <span key={t} style={{
            fontFamily:   'var(--font-mono)',
            fontSize:     '0.67rem',
            padding:      '3px 9px',
            background:   'rgba(59,130,246,0.06)',
            border:       '1px solid rgba(59,130,246,0.12)',
            borderRadius: '6px',
            color:        'var(--text-secondary)',
          }}>
            {t}
          </span>
        ))}
      </div>

      {/* GitHub link */}
      {proj.github && (
        <a
          href={proj.github}
          target="_blank"
          rel="noopener noreferrer"
          style={{
            display:        'inline-flex',
            alignItems:     'center',
            gap:            '6px',
            fontFamily:     'var(--font-mono)',
            fontSize:       '0.75rem',
            color:          'var(--blue-bright)',
            textDecoration: 'none',
            transition:     'gap 0.2s',
          }}
          onMouseEnter={(e) => (e.currentTarget.style.gap = '10px')}
          onMouseLeave={(e) => (e.currentTarget.style.gap = '6px')}
        >
          View on GitHub →
        </a>
      )}
    </div>
  )
}
