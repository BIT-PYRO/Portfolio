'use client'
import { useEffect, useRef } from 'react'
import { skills } from '@/data/portfolio'

const categoryIcons = {
  'Languages':           '{ }',
  'Frontend':            '◈',
  'Backend & Database':  '⬡',
  'Hardware':            '⬢',
  'Tools & Platforms':   '⚙',
}

export default function Skills() {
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
      id="skills"
      ref={ref}
      style={{
        padding:    '6rem 2rem',
        background: 'var(--bg-primary)',
        borderTop:  '1px solid var(--border-subtle)',
      }}
    >
      <div style={{ maxWidth: '1200px', margin: '0 auto' }}>

        <div className="reveal" style={{ fontFamily: 'var(--font-mono)', fontSize: '0.7rem', letterSpacing: '0.2em', textTransform: 'uppercase', color: 'var(--blue-bright)', marginBottom: '0.75rem' }}>
          02 / Skills
        </div>
        <h2 className="reveal" style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(2rem,5vw,3.2rem)', fontWeight: 700, lineHeight: 1.1, marginBottom: '0.75rem', color: 'var(--text-primary)' }}>
          Technical Arsenal
        </h2>
        <p className="reveal" style={{ fontSize: '1rem', color: 'var(--text-secondary)', marginBottom: '3rem', maxWidth: '520px' }}>
          A cross-domain toolkit spanning web, mobile, backend, and silicon.
        </p>

        <div style={{
          display:             'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
          gap:                 '1.25rem',
        }}>
          {skills.map((group, i) => (
            <div
              key={group.category}
              className="reveal"
              style={{
                padding:       '1.75rem',
                background:    'var(--bg-card)',
                border:        '1px solid var(--border-card)',
                borderRadius:  '14px',
                transition:    'border-color 0.3s, transform 0.3s, background 0.3s',
                animationDelay: `${i * 0.08}s`,
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.borderColor = 'rgba(59,130,246,0.5)'
                e.currentTarget.style.background = 'var(--bg-card-hover)'
                e.currentTarget.style.transform = 'translateY(-3px)'
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.borderColor = 'var(--border-card)'
                e.currentTarget.style.background = 'var(--bg-card)'
                e.currentTarget.style.transform = 'translateY(0)'
              }}
            >
              {/* Card header */}
              <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '1.25rem' }}>
                <div style={{
                  width:        '38px',
                  height:       '38px',
                  background:   'rgba(59,130,246,0.1)',
                  border:       '1px solid rgba(59,130,246,0.2)',
                  borderRadius: '8px',
                  display:      'flex',
                  alignItems:   'center',
                  justifyContent: 'center',
                  fontFamily:   'var(--font-mono)',
                  fontSize:     '1rem',
                  color:        'var(--blue-bright)',
                }}>
                  {categoryIcons[group.category] || '◆'}
                </div>
                <div>
                  <div style={{ fontWeight: 600, fontSize: '0.9rem', color: 'var(--text-primary)' }}>
                    {group.category}
                  </div>
                  <div style={{ fontFamily: 'var(--font-mono)', fontSize: '0.65rem', color: 'var(--text-muted)', letterSpacing: '0.08em' }}>
                    {group.items.length} skills
                  </div>
                </div>
              </div>

              {/* Skill pills */}
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '7px' }}>
                {group.items.map((skill) => (
                  <span
                    key={skill}
                    style={{
                      fontFamily:     'var(--font-mono)',
                      fontSize:       '0.72rem',
                      padding:        '5px 12px',
                      background:     'rgba(59,130,246,0.06)',
                      border:         '1px solid rgba(59,130,246,0.15)',
                      borderRadius:   '100px',
                      color:          'var(--text-secondary)',
                      transition:     'all 0.2s',
                      cursor:         'default',
                    }}
                    onMouseEnter={(e) => {
                      e.target.style.background = 'rgba(59,130,246,0.15)'
                      e.target.style.borderColor = 'rgba(59,130,246,0.45)'
                      e.target.style.color = 'var(--text-primary)'
                    }}
                    onMouseLeave={(e) => {
                      e.target.style.background = 'rgba(59,130,246,0.06)'
                      e.target.style.borderColor = 'rgba(59,130,246,0.15)'
                      e.target.style.color = 'var(--text-secondary)'
                    }}
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
