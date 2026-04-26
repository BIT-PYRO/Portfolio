 'use client'

import { personalInfo } from '@/data/portfolio'

export default function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer
      style={{
        padding:       '2rem',
        borderTop:     '1px solid var(--border-subtle)',
        background:    'var(--bg-secondary)',
      }}
    >
      <div
        style={{
          maxWidth:       '1200px',
          margin:         '0 auto',
          display:        'flex',
          justifyContent: 'space-between',
          alignItems:     'center',
          flexWrap:       'wrap',
          gap:            '1rem',
        }}
      >
        <div style={{ fontFamily: 'var(--font-mono)', fontSize: '0.72rem', color: 'var(--text-muted)' }}>
          © {year} <span style={{ color: 'var(--blue-bright)' }}>Kartik Sharma</span> — All rights reserved
        </div>
        <div
          style={{
            fontFamily:    'var(--font-mono)',
            fontSize:      '0.72rem',
            color:         'var(--text-muted)',
            display:       'flex',
            gap:           '1.5rem',
            alignItems:    'center',
          }}
        >
          <a href={personalInfo.github}   target="_blank" rel="noopener noreferrer" style={{ color: 'var(--text-muted)', textDecoration: 'none', transition: 'color 0.2s' }} onMouseEnter={(e) => (e.target.style.color = 'var(--blue-bright)')} onMouseLeave={(e) => (e.target.style.color = 'var(--text-muted)')}>GitHub</a>
          <a href={personalInfo.linkedin} target="_blank" rel="noopener noreferrer" style={{ color: 'var(--text-muted)', textDecoration: 'none', transition: 'color 0.2s' }} onMouseEnter={(e) => (e.target.style.color = 'var(--blue-bright)')} onMouseLeave={(e) => (e.target.style.color = 'var(--text-muted)')}>LinkedIn</a>
          <a href={`mailto:${personalInfo.email}`} style={{ color: 'var(--text-muted)', textDecoration: 'none', transition: 'color 0.2s' }} onMouseEnter={(e) => (e.target.style.color = 'var(--blue-bright)')} onMouseLeave={(e) => (e.target.style.color = 'var(--text-muted)')}>Email</a>
        </div>
        <div style={{ fontFamily: 'var(--font-mono)', fontSize: '0.68rem', color: 'var(--text-muted)' }}>
          Built with <span style={{ color: 'var(--blue-bright)' }}>Next.js</span> + <span style={{ color: 'var(--blue-bright)' }}>Tailwind</span> · Deployed on <span style={{ color: 'var(--blue-bright)' }}>Vercel</span>
        </div>
      </div>
    </footer>
  )
}
