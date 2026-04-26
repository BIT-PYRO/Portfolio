'use client'
import { useEffect, useRef } from 'react'
import { personalInfo, education } from '@/data/portfolio'

const stats = [
  { label: 'Projects Built',    value: '4+' },
  { label: 'Tech Stacks',       value: '5+' },
  { label: 'Years Coding',      value: '3+' },
  { label: 'City Lead Role',    value: '1' },
]

export default function About() {
  const ref = useRef(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => entries.forEach((e) => {
        if (e.isIntersecting) e.target.classList.add('visible')
      }),
      { threshold: 0.15 }
    )
    const els = ref.current?.querySelectorAll('.reveal')
    els?.forEach((el) => observer.observe(el))
    return () => observer.disconnect()
  }, [])

  return (
    <section
      id="about"
      ref={ref}
      style={{
        padding:    '6rem 2rem',
        background: 'var(--bg-secondary)',
        borderTop:  '1px solid var(--border-subtle)',
      }}
    >
      <div style={{ maxWidth: '1200px', margin: '0 auto' }}>

        {/* Section label */}
        <div className="reveal" style={{
          fontFamily:    'var(--font-mono)',
          fontSize:      '0.7rem',
          letterSpacing: '0.2em',
          textTransform: 'uppercase',
          color:         'var(--blue-bright)',
          marginBottom:  '0.75rem',
        }}>
          01 / About
        </div>

        <h2 className="reveal" style={{
          fontFamily:   'var(--font-display)',
          fontSize:     'clamp(2rem, 5vw, 3.2rem)',
          fontWeight:   700,
          lineHeight:   1.1,
          marginBottom: '3rem',
          color:        'var(--text-primary)',
        }}>
          About Me
        </h2>

        <div style={{
          display:             'grid',
          gridTemplateColumns: 'minmax(0, 1fr) minmax(0, 1fr)',
          gap:                 '3rem',
          alignItems:          'start',
        }}
        className="about-grid"
        >
          {/* Left: bio */}
          <div className="reveal">
            <p style={{ fontSize: '1.05rem', color: 'var(--text-secondary)', lineHeight: 1.8, marginBottom: '1.2rem' }}>
              I'm a multi-domain developer who genuinely enjoys working at any layer of the stack — whether that's a REST API, an Android app, or an FPGA running at the register-transfer level. I don't pick a lane; I build wherever the problem is.
            </p>
            <p style={{ fontSize: '1.05rem', color: 'var(--text-secondary)', lineHeight: 1.8, marginBottom: '1.2rem' }}>
              At <span style={{ color: 'var(--blue-bright)' }}>THE JANKI</span>, I shipped a production full-stack system for jewelry manufacturing — Django REST backend, Next.js frontend, Cloudinary media, smart SKU logic — entirely end-to-end. On the hardware side, I've taped out cryptographic modules and PRNG designs on Artix-7 FPGAs: RTL, synthesis, board bring-up, the works.
            </p>
            <p style={{ fontSize: '1.05rem', color: 'var(--text-secondary)', lineHeight: 1.8 }}>
              I'm hungry to keep building. Give me a hard problem in web, mobile, or embedded systems — I'll figure it out. As <span style={{ color: 'var(--blue-bright)' }}>City Lead at TEC Spartans</span>, I also help grow the tech community across Jaipur, because I believe good builders make each other better.
            </p>

            {/* Quick info */}
            <div style={{
              marginTop:  '2rem',
              display:    'grid',
              gridTemplateColumns: '1fr 1fr',
              gap:        '0.75rem',
            }}>
              {[
                { key: 'Email',    val: personalInfo.email },
                { key: 'Phone',    val: personalInfo.phone },
                { key: 'Location', val: personalInfo.location },
                { key: 'Status',   val: 'Open to work' },
              ].map((item) => (
                <div key={item.key} style={{
                  padding:      '12px 14px',
                  background:   'rgba(59,130,246,0.04)',
                  border:       '1px solid var(--border-card)',
                  borderRadius: '8px',
                }}>
                  <div style={{ fontFamily: 'var(--font-mono)', fontSize: '0.65rem', letterSpacing: '0.1em', textTransform: 'uppercase', color: 'var(--text-muted)', marginBottom: '4px' }}>{item.key}</div>
                  <div style={{ fontSize: '0.82rem', color: 'var(--text-secondary)', wordBreak: 'break-word' }}>{item.val}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Right: education + stats */}
          <div>
            {/* Stats */}
            <div className="reveal" style={{
              display:             'grid',
              gridTemplateColumns: 'repeat(2, 1fr)',
              gap:                 '12px',
              marginBottom:        '2rem',
            }}>
              {stats.map((s) => (
                <div key={s.label} style={{
                  padding:      '20px',
                  background:   'var(--bg-card)',
                  border:       '1px solid var(--border-card)',
                  borderRadius: '12px',
                  textAlign:    'center',
                  transition:   'border-color 0.3s',
                }}
                onMouseEnter={(e) => (e.currentTarget.style.borderColor = 'rgba(59,130,246,0.5)')}
                onMouseLeave={(e) => (e.currentTarget.style.borderColor = 'var(--border-card)')}
                >
                  <div style={{
                    fontFamily:  'var(--font-display)',
                    fontSize:    '2rem',
                    fontWeight:  800,
                    background:  'linear-gradient(135deg,#60a5fa,#3b82f6)',
                    WebkitBackgroundClip: 'text',
                    WebkitTextFillColor: 'transparent',
                    backgroundClip: 'text',
                  }}>{s.value}</div>
                  <div style={{ fontFamily: 'var(--font-mono)', fontSize: '0.65rem', letterSpacing: '0.1em', textTransform: 'uppercase', color: 'var(--text-muted)', marginTop: '4px' }}>{s.label}</div>
                </div>
              ))}
            </div>

            {/* Education */}
            <div className="reveal">
              <div style={{
                fontFamily:    'var(--font-mono)',
                fontSize:      '0.65rem',
                letterSpacing: '0.15em',
                textTransform: 'uppercase',
                color:         'var(--text-muted)',
                marginBottom:  '1rem',
              }}>
                Education
              </div>
              {education.map((ed, i) => (
                <div key={i} style={{
                  padding:      '18px 20px',
                  background:   'var(--bg-card)',
                  border:       '1px solid var(--border-card)',
                  borderRadius: '10px',
                  marginBottom: '10px',
                  borderLeft:   '3px solid var(--blue-mid)',
                  transition:   'border-color 0.3s, background 0.3s',
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.background = 'var(--bg-card-hover)'
                  e.currentTarget.style.borderLeftColor = 'var(--blue-bright)'
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.background = 'var(--bg-card)'
                  e.currentTarget.style.borderLeftColor = 'var(--blue-mid)'
                }}
                >
                  <div style={{ fontSize: '0.95rem', fontWeight: 600, color: 'var(--text-primary)', marginBottom: '3px' }}>{ed.school}</div>
                  <div style={{ fontFamily: 'var(--font-mono)', fontSize: '0.78rem', color: 'var(--blue-bright)', marginBottom: '4px' }}>{ed.degree}</div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: '4px' }}>
                    <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.7rem', color: 'var(--text-muted)' }}>{ed.period}</span>
                    <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.7rem', color: 'var(--blue-bright)', background: 'rgba(59,130,246,0.1)', padding: '2px 8px', borderRadius: '4px' }}>{ed.detail}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      <style>{`
        @media (max-width: 768px) {
          .about-grid { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </section>
  )
}
