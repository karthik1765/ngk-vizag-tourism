import { useParams, Link } from 'react-router'
import { DESTINATIONS } from '../data'

function MapPin() { return <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z"/></svg> }
function Check() { return <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12"/></svg> }
function ChevL() { return <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><polyline points="15 18 9 12 15 6"/></svg> }

export default function DestinationDetail() {
  const { slug } = useParams()
  const dest = DESTINATIONS.find(d => d.slug === slug)

  if (!dest) {
    return (
      <div style={{ textAlign: 'center', padding: '120px 24px', minHeight: '60vh' }}>
        <div style={{ fontSize: 56, marginBottom: 20 }}>🗺️</div>
        <h2 style={{ fontFamily: "'Playfair Display',serif", fontSize: 28, color: '#062B49', marginBottom: 12 }}>Destination Not Found</h2>
        <Link to="/destinations" style={{ color: '#0077B6', fontWeight: 600, textDecoration: 'none' }}>← Back to Destinations</Link>
      </div>
    )
  }

  const others = DESTINATIONS.filter(d => d.slug !== dest.slug).slice(0, 3)

  return (
    <>
      {/* Hero */}
      <div style={{ position: 'relative', height: 480, background: '#062B49', overflow: 'hidden' }}>
        <img src={dest.img} alt={dest.name} style={{ width: '100%', height: '100%', objectFit: 'cover', opacity: 0.72 }} />
        <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to top, rgba(6,43,73,0.9) 0%, rgba(6,43,73,0.3) 60%, transparent 100%)' }} />
        <div style={{ position: 'absolute', bottom: 0, left: 0, right: 0, padding: '0 clamp(24px,5vw,80px) 48px', maxWidth: 1200, margin: '0 auto' }}>
          <Link to="/destinations" style={{ display: 'inline-flex', alignItems: 'center', gap: 6, color: 'rgba(255,255,255,0.8)', fontSize: 13, fontWeight: 500, textDecoration: 'none', marginBottom: 16, background: 'rgba(255,255,255,0.12)', borderRadius: 100, padding: '6px 14px', backdropFilter: 'blur(6px)' }}>
            <ChevL /> All Destinations
          </Link>
          <span style={{ display: 'inline-block', background: '#0077B6', color: 'white', fontSize: 12, fontWeight: 700, padding: '5px 14px', borderRadius: 100, marginBottom: 14, marginLeft: 8 }}>{dest.tag}</span>
          <h1 style={{ fontFamily: "'Playfair Display',serif", fontSize: 'clamp(2rem,5vw,3.2rem)', fontWeight: 800, color: 'white', marginBottom: 10 }}>{dest.name}</h1>
          <p style={{ color: 'rgba(255,255,255,0.82)', fontSize: 17, fontStyle: 'italic' }}>{dest.tagline}</p>
        </div>
      </div>

      {/* Quick info bar */}
      <div style={{ background: '#062B49', padding: '0 24px' }}>
        <div style={{ maxWidth: 1200, margin: '0 auto' }}>
          <div style={{ display: 'flex', gap: 32, flexWrap: 'wrap', padding: '18px 0', borderTop: '1px solid rgba(255,255,255,0.1)' }}>
            {[
              { icon: <MapPin />, label: 'Location', val: dest.location },
              { icon: '📅', label: 'Best Time', val: dest.bestTime },
              { icon: '🎟️', label: 'Entry Fee', val: dest.entryFee },
            ].map(item => (
              <div key={item.label} style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                <span style={{ color: '#FF6B1A', display: 'flex', alignItems: 'center', fontSize: 18 }}>{item.icon}</span>
                <div>
                  <div style={{ fontSize: 11, color: 'rgba(255,255,255,0.5)', fontWeight: 600, letterSpacing: '0.08em', textTransform: 'uppercase' }}>{item.label}</div>
                  <div style={{ fontSize: 14, color: 'white', fontWeight: 500 }}>{item.val}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Main content */}
      <div style={{ padding: '72px 24px 96px', background: '#F7FAFB' }}>
        <div className="dest-grid" style={{ maxWidth: 1200, margin: '0 auto', display: 'grid', gridTemplateColumns: '1fr 340px', gap: 48, alignItems: 'start' }}>

          {/* Left: content */}
          <div>
            <h2 style={{ fontFamily: "'Playfair Display',serif", fontSize: 26, fontWeight: 700, color: '#062B49', marginBottom: 16 }}>About {dest.name}</h2>
            <p style={{ color: '#29465B', fontSize: 16, lineHeight: 1.85, marginBottom: 36 }}>{dest.longDesc}</p>

            {/* Gallery */}
            {dest.gallery.length > 0 && (
              <>
                <h3 style={{ fontFamily: "'Playfair Display',serif", fontSize: 20, fontWeight: 700, color: '#062B49', marginBottom: 18 }}>Photo Gallery</h3>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill,minmax(200px,1fr))', gap: 12, marginBottom: 48 }}>
                  {dest.gallery.map((img, i) => (
                    <div key={i} style={{ borderRadius: 12, overflow: 'hidden', height: 160, background: '#EAF7FA' }}>
                      <img src={img} alt={`${dest.name} ${i + 1}`} style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block', transition: 'transform 0.4s' }}
                        onMouseEnter={e => ((e.target as HTMLElement).style.transform = 'scale(1.07)')}
                        onMouseLeave={e => ((e.target as HTMLElement).style.transform = 'scale(1)')}
                      />
                    </div>
                  ))}
                </div>
              </>
            )}

            {/* Other destinations */}
            <h3 style={{ fontFamily: "'Playfair Display',serif", fontSize: 20, fontWeight: 700, color: '#062B49', marginBottom: 18 }}>You May Also Like</h3>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill,minmax(200px,1fr))', gap: 14 }}>
              {others.map(d => (
                <Link key={d.slug} to={`/destinations/${d.slug}`} style={{ textDecoration: 'none', borderRadius: 12, overflow: 'hidden', background: 'white', border: '1px solid #D9E8ED', display: 'block', transition: 'transform 0.25s' }}
                  onMouseEnter={e => ((e.currentTarget as HTMLElement).style.transform = 'translateY(-4px)')}
                  onMouseLeave={e => ((e.currentTarget as HTMLElement).style.transform = 'translateY(0)')}
                >
                  <div style={{ height: 120, overflow: 'hidden', background: '#EAF7FA' }}>
                    <img src={d.thumb} alt={d.name} style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }} />
                  </div>
                  <div style={{ padding: '12px 14px' }}>
                    <div style={{ fontSize: 14, fontWeight: 700, color: '#062B49', marginBottom: 2 }}>{d.name}</div>
                    <div style={{ fontSize: 12, color: '#6B7C8C' }}>{d.tag}</div>
                  </div>
                </Link>
              ))}
            </div>
          </div>

          {/* Right: sidebar */}
          <div style={{ position: 'sticky', top: 88 }}>
            {/* Highlights */}
            <div style={{ background: 'white', borderRadius: 16, padding: '24px', border: '1px solid #D9E8ED', boxShadow: '0 4px 24px rgba(6,43,73,0.08)', marginBottom: 20 }}>
              <h3 style={{ fontFamily: "'Playfair Display',serif", fontSize: 19, fontWeight: 700, color: '#062B49', marginBottom: 18 }}>Highlights</h3>
              {dest.highlights.map(h => (
                <div key={h} style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 12 }}>
                  <span style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', width: 22, height: 22, borderRadius: '50%', background: '#00A6A6', color: 'white', flexShrink: 0 }}><Check /></span>
                  <span style={{ fontSize: 14, color: '#29465B' }}>{h}</span>
                </div>
              ))}
            </div>

            {/* Book CTA */}
            <div style={{ background: '#062B49', borderRadius: 16, padding: '24px', textAlign: 'center' }}>
              <p style={{ color: 'rgba(255,255,255,0.8)', fontSize: 14, marginBottom: 18, lineHeight: 1.6 }}>
                Ready to visit {dest.name}? Let us plan the perfect itinerary for you.
              </p>
              <Link to="/plan-my-trip" style={{ display: 'block', background: '#FF6B1A', color: 'white', borderRadius: 10, padding: '13px', fontSize: 14, fontWeight: 700, textDecoration: 'none', marginBottom: 10 }}>
                Plan My Visit
              </Link>
              <a href="tel:+919398691219" style={{ display: 'block', color: 'rgba(255,255,255,0.75)', fontSize: 13, textDecoration: 'none' }}>
                Or call +91 93986 91219
              </a>
            </div>
          </div>
        </div>
      </div>

      <style>{`
        @media (max-width: 900px) {
          .dest-grid { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </>
  )
}
