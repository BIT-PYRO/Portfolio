'use client'
import { useEffect, useRef, useState } from 'react'
import { personalInfo } from '@/data/portfolio'

const socials = [
  {
    label:    'GitHub',
    handle:   '@BIT-PYRO',
    href:     personalInfo.github,
    icon:     (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
        <path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z"/>
      </svg>
    ),
  },
  {
    label:    'LinkedIn',
    handle:   'kartik-sharma',
    href:     personalInfo.linkedin,
    icon:     (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
        <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
      </svg>
    ),
  },
  {
    label:    'Email',
    handle:   personalInfo.email,
    href:     `mailto:${personalInfo.email}`,
    icon:     (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <rect x="2" y="4" width="20" height="16" rx="2"/>
        <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/>
      </svg>
    ),
  },
]

export default function Contact() {
  const ref       = useRef(null)
  const [sent,    setSent]    = useState(false)
  const [loading, setLoading] = useState(false)
  const [form,    setForm]    = useState({ name: '', email: '', message: '' })

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => entries.forEach((e) => { if (e.isIntersecting) e.target.classList.add('visible') }),
      { threshold: 0.1 }
    )
    ref.current?.querySelectorAll('.reveal').forEach((el) => observer.observe(el))
    return () => observer.disconnect()
  }, [])

  const handleChange = (e) =>
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }))

  const handleSubmit = (e) => {
    e.preventDefault()
    setLoading(true)
    // Simulate sending — replace with your email API (EmailJS, Resend, etc.)
    setTimeout(() => {
      setLoading(false)
      setSent(true)
      setForm({ name: '', email: '', message: '' })
    }, 1200)
  }

  const inputStyle = {
    width:         '100%',
    background:    'rgba(59,130,246,0.04)',
    border:        '1px solid rgba(59,130,246,0.15)',
    borderRadius:  '8px',
    padding:       '12px 16px',
    fontSize:      '0.9rem',
    color:         'var(--text-primary)',
    fontFamily:    'var(--font-display)',
    outline:       'none',
    transition:    'border-color 0.2s',
  }

  return (
    <section
      id="contact"
      ref={ref}
      style={{
        padding:    '6rem 2rem',
        background: 'var(--bg-primary)',
        borderTop:  '1px solid var(--border-subtle)',
      }}
    >
      <div style={{ maxWidth: '1200px', margin: '0 auto' }}>

        <div className="reveal" style={{ fontFamily: 'var(--font-mono)', fontSize: '0.7rem', letterSpacing: '0.2em', textTransform: 'uppercase', color: 'var(--blue-bright)', marginBottom: '0.75rem' }}>
          06 / Contact
        </div>
        <h2 className="reveal" style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(2rem,5vw,3.2rem)', fontWeight: 700, lineHeight: 1.1, marginBottom: '0.75rem', color: 'var(--text-primary)' }}>
          Let's Connect
        </h2>
        <p className="reveal" style={{ fontSize: '1rem', color: 'var(--text-secondary)', marginBottom: '3rem', maxWidth: '500px' }}>
          I'm actively looking for opportunities. Whether it's a full-time role, internship, or a cool project — reach out.
        </p>

        <div style={{
          display:             'grid',
          gridTemplateColumns: '1fr 1.2fr',
          gap:                 '3rem',
          alignItems:          'start',
        }}
        className="contact-grid"
        >
          {/* Left: social links */}
          <div className="reveal">
            <div style={{
              fontFamily:    'var(--font-mono)',
              fontSize:      '0.65rem',
              letterSpacing: '0.15em',
              textTransform: 'uppercase',
              color:         'var(--text-muted)',
              marginBottom:  '1.25rem',
            }}>
              Find me on
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
              {socials.map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{
                    display:        'flex',
                    alignItems:     'center',
                    gap:            '14px',
                    padding:        '16px 18px',
                    background:     'var(--bg-card)',
                    border:         '1px solid var(--border-card)',
                    borderRadius:   '10px',
                    textDecoration: 'none',
                    transition:     'all 0.25s',
                    color:          'var(--text-secondary)',
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.borderColor = 'rgba(59,130,246,0.5)'
                    e.currentTarget.style.background = 'var(--bg-card-hover)'
                    e.currentTarget.style.transform = 'translateX(4px)'
                    e.currentTarget.style.color = 'var(--text-primary)'
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.borderColor = 'var(--border-card)'
                    e.currentTarget.style.background = 'var(--bg-card)'
                    e.currentTarget.style.transform = 'translateX(0)'
                    e.currentTarget.style.color = 'var(--text-secondary)'
                  }}
                >
                  <span style={{ color: 'var(--blue-bright)' }}>{s.icon}</span>
                  <div>
                    <div style={{ fontSize: '0.88rem', fontWeight: 600, color: 'inherit' }}>{s.label}</div>
                    <div style={{ fontFamily: 'var(--font-mono)', fontSize: '0.72rem', color: 'var(--text-muted)', marginTop: '2px' }}>{s.handle}</div>
                  </div>
                  <span style={{ marginLeft: 'auto', color: 'var(--text-muted)', fontSize: '0.8rem' }}>↗</span>
                </a>
              ))}
            </div>

            {/* Direct email CTA */}
            <div style={{
              marginTop:    '1.5rem',
              padding:      '1.25rem',
              background:   'rgba(59,130,246,0.05)',
              border:       '1px solid rgba(59,130,246,0.15)',
              borderRadius: '10px',
            }}>
              <div style={{ fontFamily: 'var(--font-mono)', fontSize: '0.68rem', color: 'var(--text-muted)', marginBottom: '6px', letterSpacing: '0.1em', textTransform: 'uppercase' }}>
                Direct email
              </div>
              <a
                href={`mailto:${personalInfo.email}`}
                style={{
                  fontSize:       '0.85rem',
                  color:          'var(--blue-bright)',
                  textDecoration: 'none',
                  wordBreak:      'break-all',
                }}
              >
                {personalInfo.email}
              </a>
            </div>
          </div>

          {/* Right: contact form */}
          <div className="reveal">
            <form
              onSubmit={handleSubmit}
              style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}
            >
              <div>
                <label style={{ fontFamily: 'var(--font-mono)', fontSize: '0.68rem', letterSpacing: '0.1em', textTransform: 'uppercase', color: 'var(--text-muted)', display: 'block', marginBottom: '6px' }}>
                  Your Name
                </label>
                <input
                  type="text"
                  name="name"
                  value={form.name}
                  onChange={handleChange}
                  placeholder="John Doe"
                  required
                  style={inputStyle}
                  onFocus={(e) => (e.target.style.borderColor = 'rgba(59,130,246,0.5)')}
                  onBlur={(e) => (e.target.style.borderColor = 'rgba(59,130,246,0.15)')}
                />
              </div>
              <div>
                <label style={{ fontFamily: 'var(--font-mono)', fontSize: '0.68rem', letterSpacing: '0.1em', textTransform: 'uppercase', color: 'var(--text-muted)', display: 'block', marginBottom: '6px' }}>
                  Email Address
                </label>
                <input
                  type="email"
                  name="email"
                  value={form.email}
                  onChange={handleChange}
                  placeholder="john@company.com"
                  required
                  style={inputStyle}
                  onFocus={(e) => (e.target.style.borderColor = 'rgba(59,130,246,0.5)')}
                  onBlur={(e) => (e.target.style.borderColor = 'rgba(59,130,246,0.15)')}
                />
              </div>
              <div>
                <label style={{ fontFamily: 'var(--font-mono)', fontSize: '0.68rem', letterSpacing: '0.1em', textTransform: 'uppercase', color: 'var(--text-muted)', display: 'block', marginBottom: '6px' }}>
                  Message
                </label>
                <textarea
                  name="message"
                  value={form.message}
                  onChange={handleChange}
                  placeholder="I'd like to discuss a role / project..."
                  required
                  rows={5}
                  style={{ ...inputStyle, resize: 'vertical', minHeight: '120px' }}
                  onFocus={(e) => (e.target.style.borderColor = 'rgba(59,130,246,0.5)')}
                  onBlur={(e) => (e.target.style.borderColor = 'rgba(59,130,246,0.15)')}
                />
              </div>

              {sent ? (
                <div style={{
                  padding:      '14px',
                  background:   'rgba(34,197,94,0.08)',
                  border:       '1px solid rgba(34,197,94,0.25)',
                  borderRadius: '8px',
                  fontFamily:   'var(--font-mono)',
                  fontSize:     '0.82rem',
                  color:        '#22c55e',
                  textAlign:    'center',
                }}>
                  ✓ Message sent! I'll get back to you soon.
                </div>
              ) : (
                <button
                  type="submit"
                  disabled={loading}
                  style={{
                    padding:       '14px 28px',
                    background:    loading ? 'rgba(59,130,246,0.3)' : 'linear-gradient(135deg, #2563eb, #1d4ed8)',
                    border:        '1px solid rgba(59,130,246,0.4)',
                    borderRadius:  '8px',
                    color:         '#fff',
                    fontFamily:    'var(--font-display)',
                    fontSize:      '0.9rem',
                    fontWeight:    600,
                    cursor:        loading ? 'not-allowed' : 'pointer',
                    transition:    'all 0.2s',
                    boxShadow:     '0 4px 20px rgba(37,99,235,0.3)',
                  }}
                  onMouseEnter={(e) => { if (!loading) e.currentTarget.style.boxShadow = '0 8px 28px rgba(37,99,235,0.45)' }}
                  onMouseLeave={(e) => { if (!loading) e.currentTarget.style.boxShadow = '0 4px 20px rgba(37,99,235,0.3)' }}
                >
                  {loading ? 'Sending...' : 'Send Message →'}
                </button>
              )}
            </form>
          </div>
        </div>
      </div>

      <style>{`
        @media (max-width: 768px) {
          .contact-grid { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </section>
  )
}
