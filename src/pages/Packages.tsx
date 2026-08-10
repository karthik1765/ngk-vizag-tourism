import { Link } from 'react-router'
import { PACKAGES } from '../data'

function Check() { return <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12"/></svg> }

export default function Packages() {
  return (
    <>
      <div style={{ background: '#00A6A6', padding: '60px 24px 56px', textAlign: 'center', position: 'relative', overflow: 'hidden' }}>
        <div style={{ position: 'absolute', inset: 0, backgroundImage: `url(https://images.unsplash.com/photo-1549608276-869958360997?w=1400&h=400&fit=crop&auto=format)`, backgroundSize: 'cover', backgroundPosition: 'center', opacity: 0.2 }} />
        <div style={{ position: 'relative', zIndex: 1 }}>
          <span style={{ display: 'inline-block', color: 'rgba(255,255,255,0.85)', fontSize: 12, fontWeight: 700, letterSpacing: '0.14em', textTransform: 'uppercase', marginBottom: 12 }}>Carefully Crafted</span>
          <h1 style={{ fontFamily: "'Playfair Display',serif", fontSize: 'clamp(2rem,4.5vw,3rem)', fontWeight: 800, color: 'white', marginBottom: 12 }}>Luxury Packages</h1>
          <p style={{ color: 'rgba(255,255,255,0.82)', fontSize: 16, maxWidth: 500, margin: '0 auto' }}>
            Thoughtfully designed itineraries for every kind of traveller — solo, family, couple, or corporate.
          </p>
        </div>
      </div>

      <section style={{ padding: '72px 24px 96px', background: '#EAF7FA' }}>
        <div style={{ maxWidth: 1200, margin: '0 auto' }}>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill,minmax(340px,1fr))', gap: 28 }}>
            {PACKAGES.map(pkg => (
              <div key={pkg.title} style={{ background: 'white', borderRadius: 18, padding: '30px 28px', boxShadow: pkg.popular ? '0 8px 40px rgba(255,107,26,0.18)' : '0 2px 16px rgba(6,43,73,0.07)', border: pkg.popular ? '2px solid #FF6B1A' : '1px solid #D9E8ED', position: 'relative', transition: 'transform 0.3s, box-shadow 0.3s' }}
                onMouseEnter={e => { (e.currentTarget as HTMLElement).style.transform = 'translateY(-5px)'; (e.currentTarget as HTMLElement).style.boxShadow = pkg.popular ? '0 16px 52px rgba(255,107,26,0.22)' : '0 16px 40px rgba(6,43,73,0.12)' }}
                onMouseLeave={e => { (e.currentTarget as HTMLElement).style.transform = 'translateY(0)'; (e.currentTarget as HTMLElement).style.boxShadow = pkg.popular ? '0 8px 40px rgba(255,107,26,0.18)' : '0 2px 16px rgba(6,43,73,0.07)' }}
              >
                {pkg.popular && <span style={{ position: 'absolute', top: -1, right: 22, background: '#FF6B1A', color: 'white', fontSize: 10, fontWeight: 800, padding: '5px 12px', borderRadius: '0 0 8px 8px', letterSpacing: '0.1em' }}>MOST POPULAR</span>}

                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 18 }}>
                  <div>
                    <span style={{ display: 'inline-block', background: pkg.color + '1A', color: pkg.color, fontSize: 11, fontWeight: 700, padding: '4px 12px', borderRadius: 100, marginBottom: 8, letterSpacing: '0.08em' }}>{pkg.badge}</span>
                    <h3 style={{ fontFamily: "'Playfair Display',serif", fontSize: 22, fontWeight: 700, color: '#062B49' }}>{pkg.title}</h3>
                  </div>
                  <div style={{ textAlign: 'right', flexShrink: 0 }}>
                    <div style={{ fontSize: pkg.price === 'Custom' ? 18 : 24, fontWeight: 800, color: pkg.color }}>{pkg.price}</div>
                    <div style={{ fontSize: 12, color: '#6B7C8C' }}>{pkg.unit}</div>
                  </div>
                </div>

                <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap', marginBottom: 20 }}>
                  <span style={{ fontSize: 12.5, color: '#29465B', background: '#F7FAFB', border: '1px solid #D9E8ED', borderRadius: 8, padding: '5px 12px', fontWeight: 500 }}>⏱ {pkg.duration}</span>
                  <span style={{ fontSize: 12.5, color: '#29465B', background: '#F7FAFB', border: '1px solid #D9E8ED', borderRadius: 8, padding: '5px 12px', fontWeight: 500 }}>👥 {pkg.type}</span>
                </div>

                <div style={{ borderTop: '1px solid #D9E8ED', paddingTop: 18, marginBottom: 22 }}>
                  <div style={{ fontSize: 12, color: '#6B7C8C', fontWeight: 700, letterSpacing: '0.08em', textTransform: 'uppercase', marginBottom: 12 }}>What's Included</div>
                  {pkg.highlights.map(h => (
                    <div key={h} style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 10 }}>
                      <span style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', width: 20, height: 20, borderRadius: '50%', background: '#00A6A6', color: 'white', flexShrink: 0 }}><Check /></span>
                      <span style={{ fontSize: 14.5, color: '#29465B' }}>{h}</span>
                    </div>
                  ))}
                </div>

                <Link to="/plan-my-trip" style={{ display: 'block', textAlign: 'center', background: pkg.popular ? '#FF6B1A' : 'transparent', color: pkg.popular ? 'white' : pkg.color, border: `2px solid ${pkg.popular ? '#FF6B1A' : pkg.color}`, borderRadius: 10, padding: '13px', fontSize: 14.5, fontWeight: 700, textDecoration: 'none', transition: 'all 0.2s' }}
                  onMouseEnter={e => { const el = e.currentTarget as HTMLElement; el.style.background = pkg.color; el.style.color = 'white'; el.style.borderColor = pkg.color }}
                  onMouseLeave={e => { const el = e.currentTarget as HTMLElement; el.style.background = pkg.popular ? '#FF6B1A' : 'transparent'; el.style.color = pkg.popular ? 'white' : pkg.color; el.style.borderColor = pkg.popular ? '#FF6B1A' : pkg.color }}
                >
                  {pkg.price === 'Custom' ? 'Request Custom Quote' : 'Book This Package'}
                </Link>
              </div>
            ))}
          </div>

          {/* Custom tour note */}
          <div style={{ marginTop: 60, background: '#062B49', borderRadius: 20, padding: '40px 48px', display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: 24 }}>
            <div>
              <h3 style={{ fontFamily: "'Playfair Display',serif", fontSize: 22, color: 'white', marginBottom: 8 }}>Need a Fully Custom Itinerary?</h3>
              <p style={{ color: 'rgba(255,255,255,0.72)', fontSize: 14.5, maxWidth: 440 }}>Tell us your preferences, budget, and travel dates. Our experts will design a personalised Vizag experience just for you.</p>
            </div>
            <Link to="/plan-my-trip" style={{ background: '#FF6B1A', color: 'white', borderRadius: 10, padding: '14px 32px', fontSize: 15, fontWeight: 700, textDecoration: 'none', flexShrink: 0, whiteSpace: 'nowrap' }}>Build My Custom Trip</Link>
          </div>
        </div>
      </section>
    </>
  )
}
