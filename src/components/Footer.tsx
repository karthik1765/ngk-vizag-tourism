import { Link } from 'react-router'
import { CONTACT } from '../data'

const NAV = ['Home', 'Destinations', 'Experiences', 'Packages', 'Gallery', 'Plan My Trip']
const PLACES = ['Rushikonda Beach', 'Araku Valley', 'Borra Caves', 'Katika Waterfalls', 'Araku Train Journey']

function MapPin() {
  return <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z"/></svg>
}

export default function Footer() {
  const toPath = (label: string) => label === 'Home' ? '/' : `/${label.toLowerCase().replace(/\s+/g, '-')}`
  const toSlug = (name: string) => `/destinations/${name.toLowerCase().replace(/\s+/g, '-')}`

  return (
    <footer style={{ background: '#03243D', color: 'white', padding: '64px 24px 0' }}>
      <div style={{ maxWidth: 1200, margin: '0 auto' }}>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(200px,1fr))', gap: 48, paddingBottom: 48 }}>

          {/* Brand */}
          <div>
            <Link to="/" style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 16, textDecoration: 'none' }}>
              <img
                src="/ngk-logo.jpg"
                alt="NGK Infra Real Estate Logo"
                style={{ height: 52, width: 'auto', objectFit: 'contain', flexShrink: 0, borderRadius: 8, background: 'white', padding: 2 }}
              />
              <div>
                <div style={{ fontFamily: "'Playfair Display',serif", fontWeight: 700, fontSize: 17, color: 'white' }}>NGK Vizag Tourism</div>
                <div style={{ fontSize: 10, color: '#D9E8ED', letterSpacing: '0.12em', textTransform: 'uppercase' }}>Visakhapatnam</div>
              </div>
            </Link>
            <p style={{ color: '#D9E8ED', fontSize: 13.5, lineHeight: 1.7, marginBottom: 20 }}>
              Curating premium, unforgettable travel experiences across the most beautiful destinations in Visakhapatnam.
            </p>
            <div style={{ display: 'flex', gap: 10 }}>
              {['🌐', '📸', '🐦'].map((icon, i) => (
                <div key={i} style={{ width: 36, height: 36, borderRadius: 8, background: '#064B6E', display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer', fontSize: 15 }}>{icon}</div>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 style={{ fontFamily: "'Playfair Display',serif", fontSize: 17, fontWeight: 600, color: 'white', marginBottom: 20 }}>Quick Links</h4>
            {NAV.map(link => (
              <Link key={link} to={toPath(link)} style={{ display: 'block', color: '#D9E8ED', fontSize: 14, padding: '5px 0', textDecoration: 'none', transition: 'color 0.2s' }}
                onMouseEnter={e => ((e.target as HTMLElement).style.color = '#FF6B1A')}
                onMouseLeave={e => ((e.target as HTMLElement).style.color = '#D9E8ED')}
              >
                {link}
              </Link>
            ))}
          </div>

          {/* Destinations */}
          <div>
            <h4 style={{ fontFamily: "'Playfair Display',serif", fontSize: 17, fontWeight: 600, color: 'white', marginBottom: 20 }}>Top Destinations</h4>
            {PLACES.map(d => (
              <Link key={d} to={toSlug(d)} style={{ display: 'flex', alignItems: 'center', gap: 8, color: '#D9E8ED', fontSize: 14, padding: '5px 0', textDecoration: 'none', transition: 'color 0.2s' }}
                onMouseEnter={e => ((e.target as HTMLElement).style.color = '#FF6B1A')}
                onMouseLeave={e => ((e.target as HTMLElement).style.color = '#D9E8ED')}
              >
                <span style={{ color: '#FF6B1A', display: 'flex' }}><MapPin /></span>
                {d}
              </Link>
            ))}
          </div>

          {/* Contact */}
          <div>
            <h4 style={{ fontFamily: "'Playfair Display',serif", fontSize: 17, fontWeight: 600, color: 'white', marginBottom: 20 }}>Contact Us</h4>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
              <a href={`tel:${CONTACT.phoneRaw}`} style={{ display: 'flex', alignItems: 'center', gap: 10, color: '#D9E8ED', fontSize: 14, textDecoration: 'none' }}>
                <span style={{ color: '#00A6A6' }}>📞</span>
                {CONTACT.phone}
              </a>
              <a href={`mailto:${CONTACT.email}`} style={{ display: 'flex', alignItems: 'center', gap: 10, color: '#D9E8ED', fontSize: 14, textDecoration: 'none', wordBreak: 'break-all' }}>
                <span style={{ color: '#00A6A6' }}>📧</span>
                {CONTACT.email}
              </a>
              <div style={{ color: '#D9E8ED', fontSize: 14, lineHeight: 1.7 }}>
                <span style={{ color: '#00A6A6', marginRight: 8 }}>📍</span>
                {CONTACT.address.split('\n').map((line, i) => <span key={i}>{line}<br /></span>)}
              </div>
            </div>
          </div>
        </div>

        <div style={{ borderTop: '1px solid #064B6E', padding: '20px 0', display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: 12 }}>
          <span style={{ color: '#6B7C8C', fontSize: 13 }}>© 2026 NGK Vizag Tourism. All rights reserved.</span>
          <span style={{ color: '#6B7C8C', fontSize: 13 }}>Designed for unforgettable coastal travel.</span>
        </div>
      </div>
    </footer>
  )
}
