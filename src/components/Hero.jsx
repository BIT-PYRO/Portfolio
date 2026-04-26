'use client'
import { useState, useEffect } from 'react'
import { personalInfo } from '@/data/portfolio'

const roles = personalInfo.roles

export default function Hero() {
  const [roleIndex,    setRoleIndex]    = useState(0)
  const [displayed,    setDisplayed]    = useState('')
  const [isDeleting,   setIsDeleting]   = useState(false)
  const [showCursor,   setShowCursor]   = useState(true)
  const [mounted,      setMounted]      = useState(false)

  useEffect(() => { setMounted(true) }, [])

  // Cursor blink
  useEffect(() => {
    const id = setInterval(() => setShowCursor((c) => !c), 530)
    return () => clearInterval(id)
  }, [])

  // Typewriter
  useEffect(() => {
    const current = roles[roleIndex]
    let timeout

    if (!isDeleting && displayed.length < current.length) {
      timeout = setTimeout(() => setDisplayed(current.slice(0, displayed.length + 1)), 80)
    } else if (!isDeleting && displayed.length === current.length) {
      timeout = setTimeout(() => setIsDeleting(true), 1800)
    } else if (isDeleting && displayed.length > 0) {
      timeout = setTimeout(() => setDisplayed(current.slice(0, displayed.length - 1)), 40)
    } else if (isDeleting && displayed.length === 0) {
      setIsDeleting(false)
      setRoleIndex((i) => (i + 1) % roles.length)
    }

    return () => clearTimeout(timeout)
  }, [displayed, isDeleting, roleIndex])

  return (
    <section
      id="hero"
      style={{
        minHeight:      '100vh',
        display:        'flex',
        alignItems:     'center',
        justifyContent: 'center',
        position:       'relative',
        overflow:       'hidden',
        paddingTop:     '68px',
        background:     'var(--bg-primary)',
      }}
    >
      {/* Animated grid background */}
      <div
        aria-hidden
        style={{
          position:           'absolute',
          inset:              0,
          backgroundImage:    `
            linear-gradient(rgba(59,130,246,0.04) 1px, transparent 1px),
            linear-gradient(90deg, rgba(59,130,246,0.04) 1px, transparent 1px)
          `,
          backgroundSize:     '60px 60px',
          maskImage:          'radial-gradient(ellipse 80% 60% at 50% 50%, black 30%, transparent 100%)',
          WebkitMaskImage:    'radial-gradient(ellipse 80% 60% at 50% 50%, black 30%, transparent 100%)',
          opacity:            mounted ? 1 : 0,
          transition:         'opacity 1s ease',
        }}
      />

      {/* Glow orbs */}
      <div aria-hidden style={{
        position:   'absolute', top: '20%', left: '10%',
        width:      '320px',   height:   '320px',
        background: 'radial-gradient(circle, rgba(37,99,235,0.12) 0%, transparent 70%)',
        borderRadius: '50%',
        animation:  'float 6s ease-in-out infinite',
      }}/>
      <div aria-hidden style={{
        position:   'absolute', bottom: '25%', right: '8%',
        width:      '240px',   height:  '240px',
        background: 'radial-gradient(circle, rgba(59,130,246,0.08) 0%, transparent 70%)',
        borderRadius: '50%',
        animation:  'float 8s ease-in-out infinite 2s',
      }}/>

      {/* Content */}
      <div
        style={{
          maxWidth:  '1200px',
          width:     '100%',
          padding:   '0 2rem',
          position:  'relative',
          zIndex:    1,
        }}
      >
        {/* Status badge */}
        <div
          style={{
            display:       'inline-flex',
            alignItems:    'center',
            gap:           '8px',
            fontFamily:    'var(--font-mono)',
            fontSize:      '0.72rem',
            letterSpacing: '0.12em',
            textTransform: 'uppercase',
            color:         'var(--blue-bright)',
            background:    'rgba(59,130,246,0.08)',
            border:        '1px solid rgba(59,130,246,0.2)',
            borderRadius:  '100px',
            padding:       '6px 16px',
            marginBottom:  '2rem',
            opacity:       mounted ? 1 : 0,
            transform:     mounted ? 'translateY(0)' : 'translateY(10px)',
            transition:    'all 0.6s ease 0.1s',
          }}
        >
          <span style={{
            width:        '6px', height: '6px',
            background:   '#22c55e',
            borderRadius: '50%',
            boxShadow:    '0 0 6px #22c55e',
          }}/>
          Open to Any Domain
        </div>

        {/* Main heading */}
        <h1
          style={{
            fontFamily:  'var(--font-display)',
            fontSize:    'clamp(3rem, 8vw, 6.5rem)',
            fontWeight:  800,
            lineHeight:  1.0,
            letterSpacing: '-0.03em',
            marginBottom: '1rem',
            opacity:      mounted ? 1 : 0,
            transform:    mounted ? 'translateY(0)' : 'translateY(20px)',
            transition:   'all 0.7s ease 0.2s',
          }}
        >
          <span style={{ color: 'var(--text-primary)', display: 'block' }}>Kartik</span>
          <span
            style={{
              display:              'block',
              background:           'linear-gradient(135deg, #60a5fa 0%, #3b82f6 40%, #1e40af 100%)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor:  'transparent',
              backgroundClip:       'text',
              textShadow:           'none',
            }}
          >
            Sharma
          </span>
        </h1>

        {/* Typewriter role */}
        <div
          style={{
            fontFamily:    'var(--font-mono)',
            fontSize:      'clamp(1rem, 2.5vw, 1.4rem)',
            color:         'var(--text-secondary)',
            marginBottom:  '1.5rem',
            minHeight:     '2em',
            opacity:       mounted ? 1 : 0,
            transition:    'opacity 0.7s ease 0.4s',
          }}
        >
          <span style={{ color: 'var(--blue-bright)' }}>{'>'} </span>
          {displayed}
          <span
            style={{
              display:     'inline-block',
              width:       '2px',
              height:      '1.2em',
              background:  'var(--blue-bright)',
              marginLeft:  '2px',
              verticalAlign: 'middle',
              opacity:     showCursor ? 1 : 0,
              transition:  'opacity 0.1s',
            }}
          />
        </div>

        {/* Tagline */}
        <p
          style={{
            fontSize:    'clamp(0.95rem, 2vw, 1.1rem)',
            color:       'var(--text-secondary)',
            maxWidth:    '520px',
            marginBottom: '2.5rem',
            lineHeight:  1.7,
            opacity:     mounted ? 1 : 0,
            transform:   mounted ? 'translateY(0)' : 'translateY(10px)',
            transition:  'all 0.7s ease 0.5s',
          }}
        >
          {personalInfo.tagline}
          <br />
          <span style={{ color: 'var(--text-muted)', fontSize: '0.9em' }}>
            📍 {personalInfo.location}
          </span>
        </p>

        {/* CTA Buttons */}
        <div
          style={{
            display:   'flex',
            gap:       '1rem',
            flexWrap:  'wrap',
            opacity:   mounted ? 1 : 0,
            transform: mounted ? 'translateY(0)' : 'translateY(10px)',
            transition: 'all 0.7s ease 0.6s',
          }}
        >
          <a
            href="#projects"
            style={{
              display:        'inline-block',
              fontFamily:     'var(--font-display)',
              fontSize:       '0.9rem',
              fontWeight:     600,
              color:          '#fff',
              textDecoration: 'none',
              padding:        '13px 28px',
              borderRadius:   '8px',
              background:     'linear-gradient(135deg, #2563eb, #1d4ed8)',
              border:         '1px solid rgba(59,130,246,0.4)',
              transition:     'all 0.2s',
              boxShadow:      '0 4px 20px rgba(37,99,235,0.3)',
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.transform = 'translateY(-2px)'
              e.currentTarget.style.boxShadow = '0 8px 28px rgba(37,99,235,0.45)'
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.transform = 'translateY(0)'
              e.currentTarget.style.boxShadow = '0 4px 20px rgba(37,99,235,0.3)'
            }}
          >
            View Projects →
          </a>
          <a
            href="#contact"
            style={{
              display:        'inline-block',
              fontFamily:     'var(--font-display)',
              fontSize:       '0.9rem',
              fontWeight:     500,
              color:          'var(--text-secondary)',
              textDecoration: 'none',
              padding:        '13px 28px',
              borderRadius:   '8px',
              background:     'rgba(255,255,255,0.03)',
              border:         '1px solid rgba(255,255,255,0.1)',
              transition:     'all 0.2s',
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.borderColor = 'rgba(59,130,246,0.4)'
              e.currentTarget.style.color = 'var(--text-primary)'
              e.currentTarget.style.background = 'rgba(59,130,246,0.05)'
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.borderColor = 'rgba(255,255,255,0.1)'
              e.currentTarget.style.color = 'var(--text-secondary)'
              e.currentTarget.style.background = 'rgba(255,255,255,0.03)'
            }}
          >
            Contact Me
          </a>
          <a
            href={personalInfo.resumeUrl}
            download
            style={{
              display:        'inline-block',
              fontFamily:     'var(--font-display)',
              fontSize:       '0.9rem',
              fontWeight:     500,
              color:          'var(--blue-bright)',
              textDecoration: 'none',
              padding:        '13px 28px',
              borderRadius:   '8px',
              background:     'rgba(59,130,246,0.06)',
              border:         '1px solid rgba(59,130,246,0.25)',
              transition:     'all 0.2s',
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.background = 'rgba(59,130,246,0.14)'
              e.currentTarget.style.borderColor = 'rgba(59,130,246,0.5)'
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.background = 'rgba(59,130,246,0.06)'
              e.currentTarget.style.borderColor = 'rgba(59,130,246,0.25)'
            }}
          >
            ↓ Resume
          </a>
        </div>

        {/* Social Links */}
        <div
          style={{
            display:    'flex',
            gap:        '1rem',
            marginTop:  '2.5rem',
            opacity:    mounted ? 1 : 0,
            transition: 'opacity 0.7s ease 0.8s',
          }}
        >
          {[
            { label: 'GitHub',   href: personalInfo.github },
            { label: 'LinkedIn', href: personalInfo.linkedin },
            { label: 'Email',    href: `mailto:${personalInfo.email}` },
          ].map((s) => (
            <a
              key={s.label}
              href={s.href}
              target="_blank"
              rel="noopener noreferrer"
              style={{
                fontFamily:     'var(--font-mono)',
                fontSize:       '0.72rem',
                letterSpacing:  '0.08em',
                color:          'var(--text-muted)',
                textDecoration: 'none',
                textTransform:  'uppercase',
                transition:     'color 0.2s',
              }}
              onMouseEnter={(e) => (e.target.style.color = 'var(--blue-bright)')}
              onMouseLeave={(e) => (e.target.style.color = 'var(--text-muted)')}
            >
              {s.label} ↗
            </a>
          ))}
        </div>
      </div>

      {/* Scroll indicator */}
      <div
        style={{
          position:    'absolute',
          bottom:      '2rem',
          left:        '50%',
          transform:   'translateX(-50%)',
          display:     'flex',
          flexDirection: 'column',
          alignItems:  'center',
          gap:         '6px',
          opacity:     0.4,
          animation:   'float 2s ease-in-out infinite',
        }}
      >
        <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.6rem', letterSpacing: '0.15em', color: 'var(--text-muted)', textTransform: 'uppercase' }}>
          Scroll
        </span>
        <svg width="16" height="24" viewBox="0 0 16 24" fill="none">
          <rect x="5" y="1" width="6" height="14" rx="3" stroke="#3b82f6" strokeWidth="1.2"/>
          <circle cx="8" cy="6" r="1.5" fill="#3b82f6">
            <animate attributeName="cy" from="5" to="11" dur="1.5s" repeatCount="indefinite"/>
            <animate attributeName="opacity" from="1" to="0" dur="1.5s" repeatCount="indefinite"/>
          </circle>
          <path d="M4 18l4 4 4-4" stroke="#3b82f6" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round"/>
        </svg>
      </div>
    </section>
  )
}
