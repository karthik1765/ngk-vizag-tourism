import { useState, useEffect } from 'react'
import { Link, useLocation } from 'react-router'
import ngkLogo from '../assets/ngk-logo.jpg'

function IconPhone() {
  return (
    <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.69 12 19.79 19.79 0 0 1 1.61 3.5 2 2 0 0 1 3.59 1.3h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L7.91 9A16 16 0 0 0 15 16.09l1.06-1.06a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
    </svg>
  )
}

const NAV_LINKS = [
  { label: 'Home', to: '/' },
  { label: 'Destinations', to: '/destinations' },
  { label: 'Experiences', to: '/experiences' },
  { label: 'Packages', to: '/packages' },
  { label: 'Gallery', to: '/gallery' },
]

export default function Navbar() {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const location = useLocation()

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => { setOpen(false) }, [location.pathname])

  const isActive = (to: string) => to === '/' ? location.pathname === '/' : location.pathname.startsWith(to)

  return (
    <nav style={{
      position: 'fixed', top: 0, left: 0, right: 0, zIndex: 100,
      background: scrolled ? 'rgba(255,255,255,0.98)' : 'rgba(255,255,255,0.96)',
      backdropFilter: 'blur(14px)',
      borderBottom: `1px solid ${scrolled ? '#D9E8ED' : 'rgba(217,232,237,0.6)'}`,
      boxShadow: scrolled ? '0 2px 24px rgba(6,43,73,0.10)' : 'none',
      transition: 'all 0.3s ease',
    }}>
      <div style={{ maxWidth: 1200, margin: '0 auto', padding: '0 24px', display: 'flex', alignItems: 'center', justifyContent: 'space-between', height: 68 }}>

        {/* Logo */}
        <Link to="/" style={{ display: 'flex', alignItems: 'center', gap: 10, textDecoration: 'none' }}>
          <img
            src={ngkLogo}
            alt="NGK Infra Real Estate Logo"
            style={{ height: 48, width: 'auto', objectFit: 'contain', flexShrink: 0, borderRadius: 6 }}
          />
          <div>
            <div style={{ fontFamily: "'Playfair Display',serif", fontWeight: 700, fontSize: 17, color: '#062B49', lineHeight: 1.1 }}>NGK Vizag</div>
            <div style={{ fontSize: 9, color: '#6B7C8C', letterSpacing: '0.12em', textTransform: 'uppercase', fontWeight: 600 }}>Tourism</div>
          </div>
        </Link>

        {/* Desktop Nav */}
        <div style={{ display: 'flex', alignItems: 'center', gap: 4 }} className="nav-desktop">
          {NAV_LINKS.map(link => (
            <Link
              key={link.to}
              to={link.to}
              style={{
                textDecoration: 'none',
                padding: '8px 13px',
                fontSize: 13.5,
                fontWeight: isActive(link.to) ? 600 : 500,
                color: isActive(link.to) ? '#0077B6' : '#062B49',
                borderBottom: isActive(link.to) ? '2px solid #FF6B1A' : '2px solid transparent',
                transition: 'all 0.2s',
              }}
            >
              {link.label}
            </Link>
          ))}
        </div>

        {/* Right CTAs */}
        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }} className="nav-desktop">
          <a href="tel:+919398691219" style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', width: 38, height: 38, borderRadius: '50%', background: '#EAF7FA', color: '#0077B6', textDecoration: 'none' }} title="+91 93986 91219">
            <IconPhone />
          </a>
          <Link to="/plan-my-trip" style={{ background: '#FF6B1A', color: 'white', borderRadius: 8, padding: '9px 18px', fontSize: 13.5, fontWeight: 700, textDecoration: 'none', transition: 'background 0.2s', display: 'block' }}
            onMouseEnter={e => ((e.target as HTMLElement).style.background = '#E85D04')}
            onMouseLeave={e => ((e.target as HTMLElement).style.background = '#FF6B1A')}
          >
            Plan My Trip
          </Link>
        </div>

        {/* Mobile hamburger */}
        <button onClick={() => setOpen(v => !v)} style={{ background: 'none', border: 'none', cursor: 'pointer', color: '#062B49', padding: 4 }} className="nav-mobile">
          {open ? (
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>
          ) : (
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="3" y1="6" x2="21" y2="6"/><line x1="3" y1="12" x2="21" y2="12"/><line x1="3" y1="18" x2="21" y2="18"/></svg>
          )}
        </button>
      </div>

      {/* Mobile menu */}
      {open && (
        <div style={{ background: 'white', borderTop: '1px solid #D9E8ED', padding: '12px 24px 20px' }}>
          {NAV_LINKS.map(link => (
            <Link key={link.to} to={link.to} style={{ display: 'block', padding: '12px 0', fontSize: 15, fontWeight: 500, color: isActive(link.to) ? '#0077B6' : '#062B49', borderBottom: '1px solid #EAF7FA', textDecoration: 'none' }}>
              {link.label}
            </Link>
          ))}
          <div style={{ display: 'flex', gap: 10, marginTop: 16 }}>
            <a href="tel:+919398691219" style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8, background: '#EAF7FA', color: '#0077B6', borderRadius: 8, padding: '10px', fontSize: 13, fontWeight: 600, textDecoration: 'none' }}>
              <IconPhone /> Call Us
            </a>
            <Link to="/plan-my-trip" style={{ flex: 1, background: '#FF6B1A', color: 'white', borderRadius: 8, padding: '10px', fontSize: 13, fontWeight: 600, textDecoration: 'none', textAlign: 'center' }}>
              Plan My Trip
            </Link>
          </div>
        </div>
      )}

      <style>{`
        @media (max-width: 768px) { .nav-desktop { display: none !important; } .nav-mobile { display: flex !important; } }
        @media (min-width: 769px) { .nav-mobile { display: none !important; } }
      `}</style>
    </nav>
  )
}
