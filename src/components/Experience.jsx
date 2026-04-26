'use client'
import { useEffect, useRef } from 'react'
import { experience } from '@/data/portfolio'

export default function Experience() {
  const ref = useRef(null)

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
      id="experience"
      ref={ref}
      style={{
        padding:    '6rem 2rem',
        background: 'var(--bg-secondary)',
        borderTop:  '1px solid var(--border-subtle)',
      }}
    >
      <div style={{ maxWidth: '1200px', margin: '0 auto' }}>

        <div className="reveal" style={{ fontFamily: 'var(--font-mono)', fontSize: '0.7rem', letterSpacing: '0.2em', textTransform: 'uppercase', color: 'var(--blue-bright)', marginBottom: '0.75rem' }}>
          03 / Experience
        </div>
        <h2 className="reveal" style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(2rem,5vw,3.2rem)', fontWeight: 700, lineHeight: 1.1, marginBottom: '3rem', color: 'var(--text-primary)' }}>
          Work Experience
        </h2>

        {/* Timeline */}
        <div style={{ position: 'relative', paddingLeft: '2rem' }}>
          {/* Vertical line */}
          <div style={{
            position:   'absolute',
            left:       '7px',
            top:        '8px',
            bottom:     '8px',
            width:      '1px',
            background: 'linear-gradient(to bottom, var(--blue-mid), transparent)',
          }}/>

          {experience.map((job, i) => (
            <div
              key={i}
              className="reveal"
              style={{
                position:      'relative',
                marginBottom:  i < experience.length - 1 ? '2.5rem' : 0,
                animationDelay: `${i * 0.15}s`,
              }}
            >
              {/* Timeline dot */}
              <div style={{
                position:     'absolute',
                left:         '-2rem',
                top:          '22px',
                width:        '14px',
                height:       '14px',
                background:   'var(--bg-primary)',
                border:       '2px solid var(--blue-mid)',
                borderRadius: '50%',
                zIndex:       1,
                boxShadow:    '0 0 12px rgba(59,130,246,0.4)',
              }}/>

              {/* Card */}
              <div
                style={{
                  padding:      '2rem',
                  background:   'var(--bg-card)',
                  border:       '1px solid var(--border-card)',
                  borderRadius: '14px',
                  transition:   'border-color 0.3s, background 0.3s',
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.borderColor = 'rgba(59,130,246,0.45)'
                  e.currentTarget.style.background = 'var(--bg-card-hover)'
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.borderColor = 'var(--border-card)'
                  e.currentTarget.style.background = 'var(--bg-card)'
                }}
              >
                {/* Header */}
                <div style={{
                  display:        'flex',
                  justifyContent: 'space-between',
                  alignItems:     'flex-start',
                  flexWrap:       'wrap',
                  gap:            '0.75rem',
                  marginBottom:   '0.5rem',
                }}>
                  <div>
                    <h3 style={{ fontFamily: 'var(--font-display)', fontSize: '1.2rem', fontWeight: 700, color: 'var(--text-primary)', marginBottom: '4px' }}>
                      {job.company}
                    </h3>
                    <div style={{ fontFamily: 'var(--font-mono)', fontSize: '0.82rem', color: 'var(--blue-bright)' }}>
                      {job.role}
                    </div>
                  </div>
                  <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-end', gap: '6px' }}>
                    <span style={{
                      fontFamily:   'var(--font-mono)',
                      fontSize:     '0.7rem',
                      color:        'var(--text-muted)',
                      background:   'rgba(255,255,255,0.04)',
                      border:       '1px solid var(--border-subtle)',
                      borderRadius: '6px',
                      padding:      '4px 10px',
                    }}>
                      {job.period}
                    </span>
                    <span style={{
                      fontFamily:   'var(--font-mono)',
                      fontSize:     '0.65rem',
                      color:        job.type === 'Full-time' ? '#22c55e' : 'var(--blue-bright)',
                      background:   job.type === 'Full-time' ? 'rgba(34,197,94,0.08)' : 'rgba(59,130,246,0.08)',
                      border:       `1px solid ${job.type === 'Full-time' ? 'rgba(34,197,94,0.2)' : 'rgba(59,130,246,0.2)'}`,
                      borderRadius: '100px',
                      padding:      '3px 10px',
                      letterSpacing: '0.05em',
                    }}>
                      {job.type}
                    </span>
                  </div>
                </div>

                <div style={{
                  fontFamily:    'var(--font-mono)',
                  fontSize:      '0.7rem',
                  color:         'var(--text-muted)',
                  marginBottom:  '1.25rem',
                  display:       'flex',
                  alignItems:    'center',
                  gap:           '5px',
                }}>
                  📍 {job.location}
                </div>

                {/* Bullet points */}
                <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '0.7rem' }}>
                  {job.points.map((point, j) => (
                    <li
                      key={j}
                      style={{
                        display:    'flex',
                        gap:        '12px',
                        fontSize:   '0.9rem',
                        color:      'var(--text-secondary)',
                        lineHeight: 1.65,
                      }}
                    >
                      <span style={{ color: 'var(--blue-bright)', marginTop: '5px', flexShrink: 0, fontSize: '0.5rem' }}>◆</span>
                      {point}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
