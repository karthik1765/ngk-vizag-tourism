import { useState } from 'react'
import { Link } from 'react-router'
import { DESTINATIONS } from '../data'

function MapPin() { return <svg width="13" height="13" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z"/></svg> }
function ChevR() { return <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><polyline points="9 18 15 12 9 6"/></svg> }

const FILTERS = ['All', 'Beach', 'Hills', 'Heritage', 'Nature', 'Adventure']

export default function Destinations() {
  const [filter, setFilter] = useState('All')

  const filtered = filter === 'All' ? DESTINATIONS : DESTINATIONS.filter(d => d.tag === filter)

  return (
    <>
      {/* Page header */}
      <div style={{ background: '#062B49', padding: '60px 24px 56px', textAlign: 'center', position: 'relative', overflow: 'hidden' }}>
        <div style={{ position: 'absolute', inset: 0, backgroundImage: `url(https://images.unsplash.com/photo-1710688393678-7ce3e6932b77?w=1400&h=400&fit=crop&auto=format)`, backgroundSize: 'cover', backgroundPosition: 'center', opacity: 0.25 }} />
        <div style={{ position: 'relative', zIndex: 1 }}>
          <span style={{ display: 'inline-block', color: '#00A6A6', fontSize: 12, fontWeight: 700, letterSpacing: '0.14em', textTransform: 'uppercase', marginBottom: 12 }}>Explore</span>
          <h1 style={{ fontFamily: "'Playfair Display',serif", fontSize: 'clamp(2rem,4.5vw,3rem)', fontWeight: 800, color: 'white', marginBottom: 12 }}>All Destinations</h1>
          <p style={{ color: 'rgba(255,255,255,0.75)', fontSize: 16, maxWidth: 520, margin: '0 auto' }}>
            From pristine beaches and misty valleys to hidden waterfalls and legendary train journeys.
          </p>
        </div>
      </div>

      <section style={{ padding: '64px 24px 96px', background: '#F7FAFB', minHeight: '60vh' }}>
        <div style={{ maxWidth: 1200, margin: '0 auto' }}>
          {/* Filters */}
          <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap', justifyContent: 'center', marginBottom: 52 }}>
            {FILTERS.map(f => (
              <button key={f} onClick={() => setFilter(f)} style={{ background: filter === f ? '#0077B6' : 'white', color: filter === f ? 'white' : '#29465B', border: `1.5px solid ${filter === f ? '#0077B6' : '#D9E8ED'}`, borderRadius: 100, padding: '8px 22px', fontSize: 13.5, fontWeight: 600, cursor: 'pointer', fontFamily: "'Poppins',sans-serif", transition: 'all 0.2s' }}>
                {f}
              </button>
            ))}
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill,minmax(330px,1fr))', gap: 28 }}>
            {filtered.map(dest => (
              <Link key={dest.slug} to={`/destinations/${dest.slug}`} style={{ textDecoration: 'none', display: 'block', background: 'white', borderRadius: 18, overflow: 'hidden', boxShadow: '0 2px 16px rgba(6,43,73,0.07)', border: '1px solid #D9E8ED', transition: 'transform 0.3s, box-shadow 0.3s' }}
                onMouseEnter={e => { (e.currentTarget as HTMLElement).style.transform = 'translateY(-6px)'; (e.currentTarget as HTMLElement).style.boxShadow = '0 20px 48px rgba(6,43,73,0.14)' }}
                onMouseLeave={e => { (e.currentTarget as HTMLElement).style.transform = 'translateY(0)'; (e.currentTarget as HTMLElement).style.boxShadow = '0 2px 16px rgba(6,43,73,0.07)' }}
              >
                <div style={{ position: 'relative', height: 230, overflow: 'hidden', background: '#EAF7FA' }}>
                  <img src={dest.thumb} alt={dest.name} style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block', transition: 'transform 0.45s ease' }}
                    onMouseEnter={e => ((e.target as HTMLElement).style.transform = 'scale(1.06)')}
                    onMouseLeave={e => ((e.target as HTMLElement).style.transform = 'scale(1)')}
                  />
                  <span style={{ position: 'absolute', top: 14, left: 14, background: 'rgba(0,119,182,0.92)', color: 'white', fontSize: 11, fontWeight: 700, padding: '4px 12px', borderRadius: 100, backdropFilter: 'blur(6px)' }}>{dest.tag}</span>
                  {(dest.slug === 'katika-waterfalls' || dest.slug === 'araku-train-journey') && (
                    <span style={{ position: 'absolute', top: 14, right: 14, background: '#FF6B1A', color: 'white', fontSize: 10, fontWeight: 800, padding: '4px 10px', borderRadius: 100, letterSpacing: '0.1em' }}>NEW</span>
                  )}
                </div>
                <div style={{ padding: '20px 22px 24px' }}>
                  <h3 style={{ fontFamily: "'Playfair Display',serif", fontSize: 20, fontWeight: 700, color: '#062B49', marginBottom: 8 }}>{dest.name}</h3>
                  <p style={{ color: '#6B7C8C', fontSize: 14, lineHeight: 1.65, marginBottom: 16 }}>{dest.desc}</p>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderTop: '1px solid #D9E8ED', paddingTop: 14 }}>
                    <span style={{ display: 'flex', alignItems: 'center', gap: 5, color: '#FF6B1A', fontSize: 13, fontWeight: 500 }}><MapPin />{dest.location.split(',')[0]}</span>
                    <span style={{ display: 'flex', alignItems: 'center', gap: 5, color: '#0077B6', fontSize: 13.5, fontWeight: 700 }}>View Details <ChevR /></span>
                  </div>
                </div>
              </Link>
            ))}
          </div>

          {filtered.length === 0 && (
            <div style={{ textAlign: 'center', padding: '60px 0', color: '#6B7C8C' }}>
              <div style={{ fontSize: 48, marginBottom: 16 }}>🔍</div>
              <p style={{ fontSize: 16 }}>No destinations found for this filter.</p>
            </div>
          )}
        </div>
      </section>
    </>
  )
}
