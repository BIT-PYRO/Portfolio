'use client'
import { useEffect, useRef } from 'react'
import { leadership } from '@/data/portfolio'

export default function Leadership() {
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
      id="leadership"
      ref={ref}
      style={{
        padding:    '6rem 2rem',
        background: 'var(--bg-secondary)',
        borderTop:  '1px solid var(--border-subtle)',
      }}
    >
      <div style={{ maxWidth: '1200px', margin: '0 auto' }}>

        <div className="reveal" style={{ fontFamily: 'var(--font-mono)', fontSize: '0.7rem', letterSpacing: '0.2em', textTransform: 'uppercase', color: 'var(--blue-bright)', marginBottom: '0.75rem' }}>
          05 / Leadership
        </div>
        <h2 className="reveal" style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(2rem,5vw,3.2rem)', fontWeight: 700, lineHeight: 1.1, marginBottom: '0.75rem', color: 'var(--text-primary)' }}>
          Beyond The Code
        </h2>
        <p className="reveal" style={{ fontSize: '1rem', color: 'var(--text-secondary)', marginBottom: '3rem', maxWidth: '480px' }}>
          Community involvement and leadership roles that shape my perspective as a developer.
        </p>

        <div style={{
          display:             'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
          gap:                 '1.25rem',
        }}>
          {leadership.map((item, i) => (
            <div
              key={i}
              className="reveal"
              style={{
                padding:      '2rem',
                background:   'var(--bg-card)',
                border:       '1px solid var(--border-card)',
                borderRadius: '14px',
                display:      'flex',
                gap:          '1.25rem',
                alignItems:   'flex-start',
                transition:   'border-color 0.3s, background 0.3s, transform 0.3s',
                animationDelay: `${i * 0.1}s`,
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
              {/* Icon */}
              <div style={{
                width:        '48px',
                height:       '48px',
                background:   'rgba(59,130,246,0.1)',
                border:       '1px solid rgba(59,130,246,0.2)',
                borderRadius: '10px',
                display:      'flex',
                alignItems:   'center',
                justifyContent: 'center',
                fontSize:     '1.3rem',
                flexShrink:   0,
              }}>
                {i === 0 ? '🏙️' : '🎓'}
              </div>

              {/* Text */}
              <div style={{ flex: 1 }}>
                <h3 style={{ fontFamily: 'var(--font-display)', fontSize: '1rem', fontWeight: 700, color: 'var(--text-primary)', marginBottom: '4px' }}>
                  {item.org}
                </h3>
                <div style={{ fontFamily: 'var(--font-mono)', fontSize: '0.78rem', color: 'var(--blue-bright)', marginBottom: '6px' }}>
                  {item.role}
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: '4px' }}>
                  <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.68rem', color: 'var(--text-muted)' }}>
                    {item.period}
                  </span>
                  <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.68rem', color: 'var(--text-muted)' }}>
                    📍 {item.location}
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
