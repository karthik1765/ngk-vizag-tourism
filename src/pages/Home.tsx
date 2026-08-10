import { useState, useEffect, useRef } from 'react'
import { Link } from 'react-router'
import { DESTINATIONS, EXPERIENCES, PACKAGES, TESTIMONIALS } from '../data'

const HERO_SLIDES = [
  { img: 'https://images.unsplash.com/photo-1710688393678-7ce3e6932b77?w=1600&h=900&fit=crop&auto=format', headline: 'Discover The\nBeauty of Vizag', sub: 'Where the Bay of Bengal meets the Eastern Ghats' },
  { img: 'https://images.unsplash.com/photo-1549608276-869958360997?w=1600&h=900&fit=crop&auto=format', headline: 'Golden Shores &\nMesmerising Sunsets', sub: 'Pristine beaches waiting to be explored' },
  { img: 'https://images.unsplash.com/photo-1786267081796-c60eb98a4607?w=1600&h=900&fit=crop&auto=format', headline: 'Tunnels, Clouds\n& Waterfalls by Rail', sub: "One of Asia's most spectacular train journeys" },
  { img: 'https://images.unsplash.com/photo-1754903272366-f92a6b23f18e?w=1600&h=900&fit=crop&auto=format', headline: 'Misty Waterfalls\nDeep in the Ghats', sub: "Katika Falls — nature's hidden masterpiece" },
]

function ChevR() { return <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><polyline points="9 18 15 12 9 6"/></svg> }
function ChevL() { return <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><polyline points="15 18 9 12 15 6"/></svg> }
function Check() { return <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12"/></svg> }
function MapPin() { return <svg width="13" height="13" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z"/></svg> }
function Star() { return <svg width="13" height="13" viewBox="0 0 24 24" fill="currentColor"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg> }

export default function Home() {
  const [slide, setSlide] = useState(0)
  const timer = useRef<ReturnType<typeof setInterval> | null>(null)

  const next = () => setSlide(s => (s + 1) % HERO_SLIDES.length)
  const prev = () => setSlide(s => (s - 1 + HERO_SLIDES.length) % HERO_SLIDES.length)

  useEffect(() => {
    timer.current = setInterval(next, 5500)
    return () => { if (timer.current) clearInterval(timer.current) }
  }, [])

  const featured = DESTINATIONS.slice(0, 6)
  const featuredExp = EXPERIENCES.slice(0, 4)
  const featuredPkg = PACKAGES.slice(0, 3)

  return (
    <>
      {/* ── Hero ── */}
      <section style={{ position: 'relative', height: 'calc(100vh - 68px)', minHeight: 540, overflow: 'hidden', background: '#062B49' }}>
        {HERO_SLIDES.map((sl, i) => (
          <div key={i} style={{ position: 'absolute', inset: 0, backgroundImage: `url(${sl.img})`, backgroundSize: 'cover', backgroundPosition: 'center', opacity: i === slide ? 1 : 0, transition: 'opacity 1.2s ease' }} />
        ))}
        <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(135deg,rgba(6,43,73,0.82) 0%,rgba(0,119,182,0.4) 65%,rgba(0,166,166,0.15) 100%)' }} />

        <div style={{ position: 'relative', zIndex: 2, height: '100%', display: 'flex', flexDirection: 'column', justifyContent: 'center', padding: '0 clamp(24px,5vw,80px)', maxWidth: 1200, margin: '0 auto' }}>
          <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap', marginBottom: 24 }}>
            {['Beaches', 'Hills', 'Waterfalls', 'Train Journey', 'Adventure', 'Heritage'].map(tag => (
              <span key={tag} style={{ padding: '5px 14px', borderRadius: 100, fontSize: 11.5, fontWeight: 600, color: 'white', letterSpacing: '0.07em', backdropFilter: 'blur(8px)', background: 'rgba(255,255,255,0.15)', border: '1px solid rgba(255,255,255,0.3)' }}>{tag}</span>
            ))}
          </div>
          <h1 style={{ fontFamily: "'Playfair Display',serif", fontSize: 'clamp(2.2rem,5.5vw,3.8rem)', fontWeight: 800, color: 'white', lineHeight: 1.15, marginBottom: 16, whiteSpace: 'pre-line' }}>
            {HERO_SLIDES[slide].headline}
          </h1>
          <p style={{ fontSize: 17, color: 'rgba(255,255,255,0.82)', marginBottom: 36, maxWidth: 480, fontWeight: 300 }}>
            {HERO_SLIDES[slide].sub}
          </p>
          <div style={{ display: 'flex', gap: 14, flexWrap: 'wrap' }}>
            <Link to="/destinations" style={{ background: '#FF6B1A', color: 'white', borderRadius: 10, padding: '13px 28px', fontSize: 15, fontWeight: 700, textDecoration: 'none', transition: 'background 0.2s' }}
              onMouseEnter={e => ((e.target as HTMLElement).style.background = '#E85D04')}
              onMouseLeave={e => ((e.target as HTMLElement).style.background = '#FF6B1A')}
            >
              Explore Destinations
            </Link>
            <Link to="/plan-my-trip" style={{ background: 'rgba(255,255,255,0.14)', backdropFilter: 'blur(8px)', color: 'white', border: '1.5px solid rgba(255,255,255,0.5)', borderRadius: 10, padding: '13px 28px', fontSize: 15, fontWeight: 600, textDecoration: 'none' }}>
              Plan My Trip
            </Link>
          </div>
        </div>

        {/* Slide controls */}
        <div style={{ position: 'absolute', bottom: 100, right: 40, zIndex: 3, display: 'flex', gap: 10 }}>
          <button onClick={prev} style={{ width: 40, height: 40, borderRadius: '50%', background: 'rgba(255,255,255,0.18)', border: '1px solid rgba(255,255,255,0.4)', color: 'white', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center' }}><ChevL /></button>
          <button onClick={next} style={{ width: 40, height: 40, borderRadius: '50%', background: 'rgba(255,255,255,0.18)', border: '1px solid rgba(255,255,255,0.4)', color: 'white', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center' }}><ChevR /></button>
        </div>

        <div style={{ position: 'absolute', bottom: 116, left: '50%', transform: 'translateX(-50%)', zIndex: 3, display: 'flex', gap: 8 }}>
          {HERO_SLIDES.map((_, i) => (
            <button key={i} onClick={() => setSlide(i)} style={{ width: i === slide ? 24 : 8, height: 8, borderRadius: 4, background: i === slide ? '#FF6B1A' : 'rgba(255,255,255,0.45)', border: 'none', cursor: 'pointer', transition: 'all 0.3s', padding: 0 }} />
          ))}
        </div>

        {/* Stats bar */}
        <div style={{ position: 'absolute', bottom: 0, left: 0, right: 0, zIndex: 3, background: 'rgba(255,255,255,0.1)', backdropFilter: 'blur(16px)', borderTop: '1px solid rgba(255,255,255,0.18)' }}>
          <div style={{ maxWidth: 1200, margin: '0 auto', padding: '14px 40px', display: 'flex', gap: 40, flexWrap: 'wrap', justifyContent: 'center' }}>
            {[{e:'🏖️',v:'12+',l:'Beaches'},{e:'⛰️',v:'8+',l:'Hill Stations'},{e:'💧',v:'5+',l:'Waterfalls'},{e:'🚂',v:'58',l:'Train Tunnels'},{e:'😊',v:'10k+',l:'Happy Travelers'}].map(s => (
              <div key={s.l} style={{ display: 'flex', alignItems: 'center', gap: 10, color: 'white' }}>
                <span style={{ fontSize: 22 }}>{s.e}</span>
                <div>
                  <div style={{ fontSize: 16, fontWeight: 700 }}>{s.v}</div>
                  <div style={{ fontSize: 11, opacity: 0.8 }}>{s.l}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Featured Destinations ── */}
      <section style={{ padding: '88px 24px', background: '#F7FAFB' }}>
        <div style={{ maxWidth: 1200, margin: '0 auto' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', flexWrap: 'wrap', gap: 16, marginBottom: 48 }}>
            <div>
              <span style={{ display: 'block', color: '#00A6A6', fontSize: 12, fontWeight: 700, letterSpacing: '0.14em', textTransform: 'uppercase', marginBottom: 10 }}>Iconic Destinations</span>
              <h2 style={{ fontFamily: "'Playfair Display',serif", fontSize: 'clamp(1.8rem,3.5vw,2.6rem)', fontWeight: 700, color: '#062B49' }}>Handpicked Locations</h2>
            </div>
            <Link to="/destinations" style={{ display: 'flex', alignItems: 'center', gap: 6, color: '#0077B6', fontSize: 14, fontWeight: 600, textDecoration: 'none' }}>
              View All Places <ChevR />
            </Link>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill,minmax(320px,1fr))', gap: 26 }}>
            {featured.map(dest => (
              <Link key={dest.slug} to={`/destinations/${dest.slug}`} style={{ textDecoration: 'none', display: 'block', background: 'white', borderRadius: 16, overflow: 'hidden', boxShadow: '0 2px 16px rgba(6,43,73,0.07)', border: '1px solid #D9E8ED', transition: 'transform 0.3s ease, box-shadow 0.3s ease' }}
                onMouseEnter={e => { (e.currentTarget as HTMLElement).style.transform = 'translateY(-6px)'; (e.currentTarget as HTMLElement).style.boxShadow = '0 20px 48px rgba(6,43,73,0.14)' }}
                onMouseLeave={e => { (e.currentTarget as HTMLElement).style.transform = 'translateY(0)'; (e.currentTarget as HTMLElement).style.boxShadow = '0 2px 16px rgba(6,43,73,0.07)' }}
              >
                <div style={{ position: 'relative', height: 210, overflow: 'hidden', background: '#EAF7FA' }}>
                  <img src={dest.thumb} alt={dest.name} style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }} />
                  <span style={{ position: 'absolute', top: 14, left: 14, background: 'rgba(0,119,182,0.9)', color: 'white', fontSize: 11, fontWeight: 700, padding: '4px 12px', borderRadius: 100, backdropFilter: 'blur(6px)' }}>{dest.tag}</span>
                </div>
                <div style={{ padding: '18px 20px 22px' }}>
                  <h3 style={{ fontFamily: "'Playfair Display',serif", fontSize: 19, fontWeight: 700, color: '#062B49', marginBottom: 7 }}>{dest.name}</h3>
                  <p style={{ color: '#6B7C8C', fontSize: 13.5, lineHeight: 1.6, marginBottom: 14 }}>{dest.desc}</p>
                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                    <span style={{ display: 'flex', alignItems: 'center', gap: 4, color: '#FF6B1A', fontSize: 13, fontWeight: 500 }}><MapPin />{dest.location.split(',')[0]}</span>
                    <span style={{ display: 'flex', alignItems: 'center', gap: 4, color: '#0077B6', fontSize: 13, fontWeight: 600 }}>Explore <ChevR /></span>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ── New Highlights Banner ── */}
      <section style={{ padding: '0 24px 88px', background: '#F7FAFB' }}>
        <div style={{ maxWidth: 1200, margin: '0 auto' }}>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 24 }}>
            {[
              { slug: 'katika-waterfalls', label: 'NEW', title: 'Katika Waterfalls', sub: 'Cascading mist through dense Eastern Ghats jungle', img: 'https://images.unsplash.com/photo-1754903272366-f92a6b23f18e?w=700&h=400&fit=crop&auto=format', color: '#00A6A6' },
              { slug: 'araku-train-journey', label: 'EPIC', title: 'Araku Train Journey', sub: '58 tunnels · 84 bridges · clouds & waterfalls', img: 'https://images.unsplash.com/photo-1786267081796-c60eb98a4607?w=700&h=400&fit=crop&auto=format', color: '#FF6B1A' },
            ].map(item => (
              <Link key={item.slug} to={`/destinations/${item.slug}`} style={{ position: 'relative', borderRadius: 20, overflow: 'hidden', display: 'block', textDecoration: 'none', height: 260, background: '#062B49' }}
                onMouseEnter={e => ((e.currentTarget as HTMLElement).style.transform = 'scale(1.01)')}
                onMouseLeave={e => ((e.currentTarget as HTMLElement).style.transform = 'scale(1)')}
              >
                <img src={item.img} alt={item.title} style={{ width: '100%', height: '100%', objectFit: 'cover', opacity: 0.65 }} />
                <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to top, rgba(6,43,73,0.9) 0%, rgba(6,43,73,0.2) 60%)' }} />
                <div style={{ position: 'absolute', top: 18, left: 18 }}>
                  <span style={{ background: item.color, color: 'white', fontSize: 10, fontWeight: 800, padding: '4px 10px', borderRadius: 100, letterSpacing: '0.12em' }}>{item.label}</span>
                </div>
                <div style={{ position: 'absolute', bottom: 24, left: 24, right: 24 }}>
                  <h3 style={{ fontFamily: "'Playfair Display',serif", fontSize: 22, fontWeight: 700, color: 'white', marginBottom: 6 }}>{item.title}</h3>
                  <p style={{ color: 'rgba(255,255,255,0.8)', fontSize: 13 }}>{item.sub}</p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ── Experiences ── */}
      <section style={{ padding: '88px 24px', background: 'white' }}>
        <div style={{ maxWidth: 1200, margin: '0 auto' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', flexWrap: 'wrap', gap: 16, marginBottom: 48 }}>
            <div>
              <span style={{ display: 'block', color: '#00A6A6', fontSize: 12, fontWeight: 700, letterSpacing: '0.14em', textTransform: 'uppercase', marginBottom: 10 }}>Curated Experiences</span>
              <h2 style={{ fontFamily: "'Playfair Display',serif", fontSize: 'clamp(1.8rem,3.5vw,2.6rem)', fontWeight: 700, color: '#062B49' }}>Beyond Sightseeing</h2>
            </div>
            <Link to="/experiences" style={{ display: 'flex', alignItems: 'center', gap: 6, color: '#0077B6', fontSize: 14, fontWeight: 600, textDecoration: 'none' }}>View All <ChevR /></Link>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill,minmax(260px,1fr))', gap: 26 }}>
            {featuredExp.map(exp => (
              <Link key={exp.title} to="/experiences" style={{ textDecoration: 'none', display: 'block', background: 'white', borderRadius: 16, overflow: 'hidden', boxShadow: '0 2px 20px rgba(6,43,73,0.08)', border: '1px solid #D9E8ED', transition: 'transform 0.3s, box-shadow 0.3s' }}
                onMouseEnter={e => { (e.currentTarget as HTMLElement).style.transform = 'translateY(-6px)'; (e.currentTarget as HTMLElement).style.boxShadow = '0 20px 48px rgba(6,43,73,0.13)' }}
                onMouseLeave={e => { (e.currentTarget as HTMLElement).style.transform = 'translateY(0)'; (e.currentTarget as HTMLElement).style.boxShadow = '0 2px 20px rgba(6,43,73,0.08)' }}
              >
                <div style={{ height: 190, overflow: 'hidden', background: '#EAF7FA', position: 'relative' }}>
                  <img src={exp.img} alt={exp.title} style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }} />
                  <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to top, rgba(6,43,73,0.55) 0%, transparent 50%)' }} />
                  <span style={{ position: 'absolute', bottom: 14, left: 14, fontSize: 24 }}>{exp.icon}</span>
                </div>
                <div style={{ padding: '16px 18px 20px' }}>
                  <h3 style={{ fontFamily: "'Playfair Display',serif", fontSize: 18, fontWeight: 700, color: '#062B49', marginBottom: 7 }}>{exp.title}</h3>
                  <p style={{ color: '#6B7C8C', fontSize: 13, lineHeight: 1.6, marginBottom: 14 }}>{exp.desc}</p>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <div>
                      <div style={{ color: '#0077B6', fontWeight: 700, fontSize: 15 }}>{exp.price}</div>
                      <div style={{ color: '#6B7C8C', fontSize: 12 }}>{exp.duration}</div>
                    </div>
                    <span style={{ background: '#FF6B1A', color: 'white', borderRadius: 8, padding: '7px 14px', fontSize: 12.5, fontWeight: 600 }}>Book</span>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ── Packages preview ── */}
      <section style={{ padding: '88px 24px', background: '#EAF7FA' }}>
        <div style={{ maxWidth: 1200, margin: '0 auto' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', flexWrap: 'wrap', gap: 16, marginBottom: 48 }}>
            <div>
              <span style={{ display: 'block', color: '#00A6A6', fontSize: 12, fontWeight: 700, letterSpacing: '0.14em', textTransform: 'uppercase', marginBottom: 10 }}>Luxury Packages</span>
              <h2 style={{ fontFamily: "'Playfair Display',serif", fontSize: 'clamp(1.8rem,3.5vw,2.6rem)', fontWeight: 700, color: '#062B49' }}>Crafted for Every Traveller</h2>
            </div>
            <Link to="/packages" style={{ display: 'flex', alignItems: 'center', gap: 6, color: '#0077B6', fontSize: 14, fontWeight: 600, textDecoration: 'none' }}>All Packages <ChevR /></Link>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill,minmax(300px,1fr))', gap: 26 }}>
            {featuredPkg.map(pkg => (
              <div key={pkg.title} style={{ background: 'white', borderRadius: 16, padding: '26px 24px', boxShadow: pkg.popular ? '0 8px 40px rgba(255,107,26,0.16)' : '0 2px 16px rgba(6,43,73,0.07)', border: pkg.popular ? '2px solid #FF6B1A' : '1px solid #D9E8ED', position: 'relative' }}>
                {pkg.popular && <span style={{ position: 'absolute', top: -1, right: 20, background: '#FF6B1A', color: 'white', fontSize: 10, fontWeight: 700, padding: '4px 10px', borderRadius: '0 0 6px 6px', letterSpacing: '0.08em' }}>POPULAR</span>}
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 14 }}>
                  <div>
                    <span style={{ display: 'inline-block', background: pkg.color + '18', color: pkg.color, fontSize: 11, fontWeight: 700, padding: '3px 10px', borderRadius: 100, marginBottom: 6 }}>{pkg.badge}</span>
                    <h3 style={{ fontFamily: "'Playfair Display',serif", fontSize: 20, fontWeight: 700, color: '#062B49' }}>{pkg.title}</h3>
                  </div>
                  <div style={{ textAlign: 'right' }}>
                    <div style={{ fontSize: pkg.price === 'Custom' ? 16 : 20, fontWeight: 700, color: pkg.color }}>{pkg.price}</div>
                    <div style={{ fontSize: 11, color: '#6B7C8C' }}>{pkg.unit}</div>
                  </div>
                </div>
                <div style={{ display: 'flex', gap: 8, marginBottom: 16 }}>
                  <span style={{ fontSize: 12, color: '#29465B', background: '#F7FAFB', border: '1px solid #D9E8ED', borderRadius: 6, padding: '3px 9px' }}>⏱ {pkg.duration}</span>
                  <span style={{ fontSize: 12, color: '#29465B', background: '#F7FAFB', border: '1px solid #D9E8ED', borderRadius: 6, padding: '3px 9px' }}>👥 {pkg.type}</span>
                </div>
                <div style={{ borderTop: '1px solid #D9E8ED', paddingTop: 14, marginBottom: 18 }}>
                  {pkg.highlights.map(h => (
                    <div key={h} style={{ display: 'flex', alignItems: 'center', gap: 9, marginBottom: 7 }}>
                      <span style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', width: 18, height: 18, borderRadius: '50%', background: '#00A6A6', color: 'white', flexShrink: 0 }}><Check /></span>
                      <span style={{ fontSize: 13.5, color: '#29465B' }}>{h}</span>
                    </div>
                  ))}
                </div>
                <Link to="/packages" style={{ display: 'block', textAlign: 'center', background: pkg.popular ? '#FF6B1A' : 'transparent', color: pkg.popular ? 'white' : pkg.color, border: `2px solid ${pkg.popular ? '#FF6B1A' : pkg.color}`, borderRadius: 10, padding: '11px', fontSize: 14, fontWeight: 600, textDecoration: 'none' }}>
                  {pkg.price === 'Custom' ? 'Get Custom Quote' : 'Book This Package'}
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Testimonials ── */}
      <section style={{ padding: '88px 24px', background: 'white' }}>
        <div style={{ maxWidth: 1100, margin: '0 auto' }}>
          <div style={{ textAlign: 'center', marginBottom: 52 }}>
            <span style={{ display: 'block', color: '#00A6A6', fontSize: 12, fontWeight: 700, letterSpacing: '0.14em', textTransform: 'uppercase', marginBottom: 12 }}>Guest Stories</span>
            <h2 style={{ fontFamily: "'Playfair Display',serif", fontSize: 'clamp(1.8rem,3.5vw,2.6rem)', fontWeight: 700, color: '#062B49' }}>What Our Guests Say</h2>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill,minmax(250px,1fr))', gap: 22 }}>
            {TESTIMONIALS.map((t, i) => (
              <div key={t.name} style={{ background: i % 2 === 0 ? '#062B49' : 'white', border: `1.5px solid ${i % 2 === 0 ? '#062B49' : '#D9E8ED'}`, borderRadius: 16, padding: '26px 22px 22px' }}>
                <div style={{ display: 'flex', gap: 2, marginBottom: 14 }}>
                  {Array.from({ length: t.rating }).map((_, j) => <span key={j} style={{ color: '#FF6B1A' }}><Star /></span>)}
                </div>
                <p style={{ fontSize: 14, lineHeight: 1.75, color: i % 2 === 0 ? 'rgba(255,255,255,0.85)' : '#29465B', marginBottom: 18, fontStyle: 'italic' }}>"{t.quote}"</p>
                <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                  <div style={{ width: 38, height: 38, borderRadius: '50%', background: i % 2 === 0 ? '#FF6B1A' : '#EAF7FA', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 12, fontWeight: 700, color: i % 2 === 0 ? 'white' : '#0077B6' }}>{t.avatar}</div>
                  <div>
                    <div style={{ fontSize: 13.5, fontWeight: 700, color: i % 2 === 0 ? 'white' : '#062B49' }}>{t.name}</div>
                    <div style={{ fontSize: 12, color: i % 2 === 0 ? 'rgba(255,255,255,0.55)' : '#6B7C8C' }}>{t.role}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── CTA Banner ── */}
      <section style={{ position: 'relative', padding: '80px 24px', background: '#062B49', overflow: 'hidden' }}>
        <div style={{ position: 'absolute', inset: 0, backgroundImage: `url(https://images.unsplash.com/photo-1549608276-869958360997?w=1600&h=600&fit=crop&auto=format)`, backgroundSize: 'cover', backgroundPosition: 'center', opacity: 0.28 }} />
        <div style={{ position: 'relative', zIndex: 1, maxWidth: 680, margin: '0 auto', textAlign: 'center' }}>
          <span style={{ display: 'inline-block', color: '#00A6A6', fontSize: 12, fontWeight: 700, letterSpacing: '0.14em', textTransform: 'uppercase', marginBottom: 16 }}>Start Your Journey</span>
          <h2 style={{ fontFamily: "'Playfair Display',serif", fontSize: 'clamp(1.8rem,4vw,2.8rem)', fontWeight: 700, color: 'white', marginBottom: 14, lineHeight: 1.25 }}>Experience Vizag Like Never Before</h2>
          <p style={{ color: 'rgba(255,255,255,0.72)', fontSize: 15, marginBottom: 32, maxWidth: 460, margin: '0 auto 32px' }}>Let our travel experts craft an unforgettable coastal escape — tailored precisely to you.</p>
          <div style={{ display: 'flex', gap: 14, justifyContent: 'center', flexWrap: 'wrap' }}>
            <Link to="/plan-my-trip" style={{ background: '#FF6B1A', color: 'white', borderRadius: 10, padding: '14px 32px', fontSize: 15, fontWeight: 700, textDecoration: 'none' }}>Book a Consultation</Link>
            <a href="tel:+919398691219" style={{ display: 'flex', alignItems: 'center', gap: 8, color: 'white', border: '1.5px solid rgba(255,255,255,0.5)', borderRadius: 10, padding: '14px 24px', fontSize: 15, fontWeight: 600, textDecoration: 'none', background: 'rgba(255,255,255,0.1)' }}>
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.69 12 19.79 19.79 0 0 1 1.61 3.5 2 2 0 0 1 3.59 1.3h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L7.91 9A16 16 0 0 0 15 16.09l1.06-1.06a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/></svg>
              Call Now
            </a>
          </div>
        </div>
      </section>
    </>
  )
}
