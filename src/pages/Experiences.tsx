import { Link } from 'react-router'
import { EXPERIENCES } from '../data'

export default function Experiences() {
  return (
    <>
      <div style={{ background: '#0077B6', padding: '60px 24px 56px', textAlign: 'center', position: 'relative', overflow: 'hidden' }}>
        <div style={{ position: 'absolute', inset: 0, backgroundImage: `url(https://images.unsplash.com/photo-1642963044078-c79b72603a12?w=1400&h=400&fit=crop&auto=format)`, backgroundSize: 'cover', backgroundPosition: 'center', opacity: 0.22 }} />
        <div style={{ position: 'relative', zIndex: 1 }}>
          <span style={{ display: 'inline-block', color: '#EAF7FA', fontSize: 12, fontWeight: 700, letterSpacing: '0.14em', textTransform: 'uppercase', marginBottom: 12 }}>What We Offer</span>
          <h1 style={{ fontFamily: "'Playfair Display',serif", fontSize: 'clamp(2rem,4.5vw,3rem)', fontWeight: 800, color: 'white', marginBottom: 12 }}>Curated Experiences</h1>
          <p style={{ color: 'rgba(255,255,255,0.8)', fontSize: 16, maxWidth: 520, margin: '0 auto' }}>
            Immersive activities that connect you with Vizag's nature, culture, and coastal spirit.
          </p>
        </div>
      </div>

      <section style={{ padding: '72px 24px 96px', background: '#F7FAFB' }}>
        <div style={{ maxWidth: 1200, margin: '0 auto' }}>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill,minmax(340px,1fr))', gap: 30 }}>
            {EXPERIENCES.map(exp => (
              <div key={exp.title} style={{ background: 'white', borderRadius: 18, overflow: 'hidden', boxShadow: '0 2px 20px rgba(6,43,73,0.08)', border: '1px solid #D9E8ED', transition: 'transform 0.3s, box-shadow 0.3s' }}
                onMouseEnter={e => { (e.currentTarget as HTMLElement).style.transform = 'translateY(-6px)'; (e.currentTarget as HTMLElement).style.boxShadow = '0 20px 48px rgba(6,43,73,0.13)' }}
                onMouseLeave={e => { (e.currentTarget as HTMLElement).style.transform = 'translateY(0)'; (e.currentTarget as HTMLElement).style.boxShadow = '0 2px 20px rgba(6,43,73,0.08)' }}
              >
                <div style={{ height: 240, overflow: 'hidden', background: '#EAF7FA', position: 'relative' }}>
                  <img src={exp.img} alt={exp.title} style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block', transition: 'transform 0.45s' }}
                    onMouseEnter={e => ((e.target as HTMLElement).style.transform = 'scale(1.06)')}
                    onMouseLeave={e => ((e.target as HTMLElement).style.transform = 'scale(1)')}
                  />
                  <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to top, rgba(6,43,73,0.6) 0%, transparent 55%)' }} />
                  <span style={{ position: 'absolute', bottom: 16, left: 16, fontSize: 30 }}>{exp.icon}</span>
                </div>
                <div style={{ padding: '22px 24px 26px' }}>
                  <h3 style={{ fontFamily: "'Playfair Display',serif", fontSize: 22, fontWeight: 700, color: '#062B49', marginBottom: 10 }}>{exp.title}</h3>
                  <p style={{ color: '#6B7C8C', fontSize: 14.5, lineHeight: 1.7, marginBottom: 20 }}>{exp.desc}</p>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderTop: '1px solid #D9E8ED', paddingTop: 16 }}>
                    <div>
                      <div style={{ color: '#0077B6', fontWeight: 800, fontSize: 18 }}>{exp.price}</div>
                      <div style={{ color: '#6B7C8C', fontSize: 13 }}>⏱ {exp.duration}</div>
                    </div>
                    <Link to="/plan-my-trip" style={{ background: '#FF6B1A', color: 'white', borderRadius: 10, padding: '10px 20px', fontSize: 14, fontWeight: 700, textDecoration: 'none', transition: 'background 0.2s' }}
                      onMouseEnter={e => ((e.target as HTMLElement).style.background = '#E85D04')}
                      onMouseLeave={e => ((e.target as HTMLElement).style.background = '#FF6B1A')}
                    >
                      Book Now
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}
