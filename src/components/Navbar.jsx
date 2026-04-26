'use client'
import { useState, useEffect } from 'react'
import { personalInfo } from '@/data/portfolio'

const navLinks = [
  { label: 'About',      href: '#about'      },
  { label: 'Skills',     href: '#skills'     },
  { label: 'Experience', href: '#experience' },
  { label: 'Projects',   href: '#projects'   },
  { label: 'Leadership', href: '#leadership' },
  { label: 'Contact',    href: '#contact'    },
]

export default function Navbar() {
  const [scrolled,   setScrolled]   = useState(false)
  const [menuOpen,   setMenuOpen]   = useState(false)
  const [activeLink, setActiveLink] = useState('')

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  // Close menu on resize
  useEffect(() => {
    const onResize = () => { if (window.innerWidth > 768) setMenuOpen(false) }
    window.addEventListener('resize', onResize)
    return () => window.removeEventListener('resize', onResize)
  }, [])

  const handleNavClick = (href) => {
    setActiveLink(href)
    setMenuOpen(false)
  }

  return (
    <>
      <nav
        style={{
          position:         'fixed',
          top:              0,
          left:             0,
          right:            0,
          zIndex:           1000,
          transition:       'all 0.4s ease',
          background:       scrolled
            ? 'rgba(3, 7, 18, 0.92)'
            : 'transparent',
          backdropFilter:   scrolled ? 'blur(20px)' : 'none',
          borderBottom:     scrolled
            ? '1px solid rgba(59,130,246,0.15)'
            : '1px solid transparent',
          padding:          '0 2rem',
        }}
      >
        <div
          style={{
            maxWidth:       '1200px',
            margin:         '0 auto',
            display:        'flex',
            alignItems:     'center',
            justifyContent: 'space-between',
            height:         '68px',
          }}
        >
          {/* Logo */}
          <a
            href="#hero"
            style={{
              fontFamily:     'var(--font-mono)',
              fontSize:       '1.1rem',
              fontWeight:     500,
              color:          'var(--blue-bright)',
              textDecoration: 'none',
              letterSpacing:  '0.05em',
              display:        'flex',
              alignItems:     'center',
              gap:            '8px',
            }}
          >
            <span
              style={{
                width:        '32px',
                height:       '32px',
                background:   'rgba(59,130,246,0.12)',
                border:       '1px solid rgba(59,130,246,0.3)',
                borderRadius: '6px',
                display:      'flex',
                alignItems:   'center',
                justifyContent: 'center',
                fontSize:     '0.8rem',
                fontWeight:   700,
              }}
            >
              KS
            </span>
            kartik.dev
          </a>

          {/* Desktop Links */}
          <ul
            style={{
              display:    'flex',
              gap:        '0.25rem',
              listStyle:  'none',
              alignItems: 'center',
            }}
            className="desktop-nav"
          >
            {navLinks.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  onClick={() => handleNavClick(link.href)}
                  style={{
                    fontFamily:     'var(--font-mono)',
                    fontSize:       '0.72rem',
                    letterSpacing:  '0.1em',
                    textTransform:  'uppercase',
                    color:          activeLink === link.href
                      ? 'var(--blue-bright)'
                      : 'var(--text-secondary)',
                    textDecoration: 'none',
                    padding:        '6px 12px',
                    borderRadius:   '6px',
                    transition:     'all 0.2s',
                    background:     activeLink === link.href
                      ? 'rgba(59,130,246,0.08)'
                      : 'transparent',
                  }}
                  onMouseEnter={(e) => {
                    if (activeLink !== link.href) {
                      e.target.style.color = '#e0eeff'
                      e.target.style.background = 'rgba(255,255,255,0.04)'
                    }
                  }}
                  onMouseLeave={(e) => {
                    if (activeLink !== link.href) {
                      e.target.style.color = 'var(--text-secondary)'
                      e.target.style.background = 'transparent'
                    }
                  }}
                >
                  {link.label}
                </a>
              </li>
            ))}
            <li>
              <a
                href={personalInfo.resumeUrl}
                download
                style={{
                  fontFamily:     'var(--font-mono)',
                  fontSize:       '0.72rem',
                  letterSpacing:  '0.1em',
                  textTransform:  'uppercase',
                  color:          'var(--blue-bright)',
                  textDecoration: 'none',
                  padding:        '7px 16px',
                  borderRadius:   '6px',
                  border:         '1px solid rgba(59,130,246,0.4)',
                  background:     'rgba(59,130,246,0.08)',
                  marginLeft:     '8px',
                  transition:     'all 0.2s',
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.background = 'rgba(59,130,246,0.18)'
                  e.currentTarget.style.borderColor = 'rgba(59,130,246,0.7)'
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.background = 'rgba(59,130,246,0.08)'
                  e.currentTarget.style.borderColor = 'rgba(59,130,246,0.4)'
                }}
              >
                Resume ↓
              </a>
            </li>
          </ul>

          {/* Hamburger */}
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            style={{
              display:    'none',
              background: 'none',
              border:     '1px solid rgba(59,130,246,0.3)',
              borderRadius: '6px',
              padding:    '8px',
              cursor:     'pointer',
              color:      'var(--blue-bright)',
            }}
            className="hamburger"
            aria-label="Toggle menu"
          >
            <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
              {menuOpen ? (
                <>
                  <line x1="4" y1="4" x2="16" y2="16" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
                  <line x1="16" y1="4" x2="4" y2="16" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
                </>
              ) : (
                <>
                  <line x1="3" y1="6"  x2="17" y2="6"  stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
                  <line x1="3" y1="10" x2="17" y2="10" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
                  <line x1="3" y1="14" x2="17" y2="14" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
                </>
              )}
            </svg>
          </button>
        </div>
      </nav>

      {/* Mobile Menu */}
      {menuOpen && (
        <div
          style={{
            position:      'fixed',
            top:           '68px',
            left:          0,
            right:         0,
            zIndex:        999,
            background:    'rgba(3,7,18,0.97)',
            backdropFilter: 'blur(20px)',
            borderBottom:  '1px solid rgba(59,130,246,0.15)',
            padding:       '1rem 2rem 1.5rem',
          }}
        >
          <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '0.25rem' }}>
            {navLinks.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  onClick={() => handleNavClick(link.href)}
                  style={{
                    display:        'block',
                    fontFamily:     'var(--font-mono)',
                    fontSize:       '0.85rem',
                    letterSpacing:  '0.08em',
                    color:          'var(--text-secondary)',
                    textDecoration: 'none',
                    padding:        '10px 12px',
                    borderRadius:   '6px',
                    transition:     'all 0.2s',
                  }}
                >
                  <span style={{ color: 'var(--blue-bright)', marginRight: '8px' }}>›</span>
                  {link.label}
                </a>
              </li>
            ))}
            <li style={{ marginTop: '0.5rem' }}>
              <a
                href={personalInfo.resumeUrl}
                download
                style={{
                  display:        'block',
                  fontFamily:     'var(--font-mono)',
                  fontSize:       '0.85rem',
                  color:          'var(--blue-bright)',
                  textDecoration: 'none',
                  padding:        '10px 12px',
                  borderRadius:   '6px',
                  border:         '1px solid rgba(59,130,246,0.3)',
                  textAlign:      'center',
                  background:     'rgba(59,130,246,0.08)',
                }}
              >
                Download Resume ↓
              </a>
            </li>
          </ul>
        </div>
      )}

      <style>{`
        @media (max-width: 768px) {
          .desktop-nav { display: none !important; }
          .hamburger   { display: flex !important; }
        }
      `}</style>
    </>
  )
}
