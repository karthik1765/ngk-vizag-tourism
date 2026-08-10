import { useState } from 'react'
import { GALLERY_IMGS } from '../data'

const EXTRA = [
  { img: 'https://images.unsplash.com/photo-1779425917442-6b38e0bb7719?w=500&h=360&fit=crop&auto=format', alt: 'Boats at sunset Vizag' },
  { img: 'https://images.unsplash.com/photo-1594313059730-8d0a02f44847?w=500&h=360&fit=crop&auto=format', alt: 'Palm trees on beach' },
  { img: 'https://images.unsplash.com/photo-1709183702684-c730905fe028?w=500&h=360&fit=crop&auto=format', alt: 'Vizag mountain road' },
  { img: 'https://images.unsplash.com/photo-1746025692617-a8a92000f5cc?w=500&h=360&fit=crop&auto=format', alt: 'Coastal flowers and ocean' },
]

const ALL = [...GALLERY_IMGS, ...EXTRA]

export default function Gallery() {
  const [lightbox, setLightbox] = useState<string | null>(null)

  return (
    <>
      <div style={{ background: '#062B49', padding: '60px 24px 56px', textAlign: 'center', position: 'relative', overflow: 'hidden' }}>
        <div style={{ position: 'absolute', inset: 0, backgroundImage: `url(https://images.unsplash.com/photo-1624365700883-cc574778eff5?w=1400&h=400&fit=crop&auto=format)`, backgroundSize: 'cover', backgroundPosition: 'center', opacity: 0.28 }} />
        <div style={{ position: 'relative', zIndex: 1 }}>
          <span style={{ display: 'inline-block', color: '#00A6A6', fontSize: 12, fontWeight: 700, letterSpacing: '0.14em', textTransform: 'uppercase', marginBottom: 12 }}>Visual Journey</span>
          <h1 style={{ fontFamily: "'Playfair Display',serif", fontSize: 'clamp(2rem,4.5vw,3rem)', fontWeight: 800, color: 'white', marginBottom: 12 }}>Vizag Through the Lens</h1>
          <p style={{ color: 'rgba(255,255,255,0.75)', fontSize: 16, maxWidth: 480, margin: '0 auto' }}>A visual journey through beaches, hills, waterfalls, and the legendary train route.</p>
        </div>
      </div>

      <section style={{ padding: '64px 24px 96px', background: '#062B49', minHeight: '60vh' }}>
        <div style={{ maxWidth: 1200, margin: '0 auto' }}>
          <div style={{ columns: '3 280px', gap: 14 }}>
            {ALL.map((item, i) => (
              <div key={i} onClick={() => setLightbox(item.img)} style={{ breakInside: 'avoid', marginBottom: 14, borderRadius: 12, overflow: 'hidden', cursor: 'pointer', background: '#064B6E', display: 'block', transition: 'transform 0.3s' }}
                onMouseEnter={e => ((e.currentTarget as HTMLElement).style.transform = 'scale(1.02)')}
                onMouseLeave={e => ((e.currentTarget as HTMLElement).style.transform = 'scale(1)')}
              >
                <img src={item.img} alt={item.alt} style={{ width: '100%', display: 'block', transition: 'transform 0.4s' }} loading="lazy" />
              </div>
            ))}
          </div>
        </div>
      </section>

      {lightbox && (
        <div onClick={() => setLightbox(null)} style={{ position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.94)', zIndex: 9999, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: 24 }}>
          <img src={lightbox.replace(/w=\d+&h=\d+/, 'w=1200&h=800')} alt="Gallery fullscreen" style={{ maxWidth: '90vw', maxHeight: '88vh', objectFit: 'contain', borderRadius: 8 }} />
          <button onClick={() => setLightbox(null)} style={{ position: 'absolute', top: 24, right: 24, background: 'rgba(255,255,255,0.14)', border: '1px solid rgba(255,255,255,0.3)', borderRadius: '50%', width: 44, height: 44, color: 'white', cursor: 'pointer', fontSize: 18, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>✕</button>
        </div>
      )}
    </>
  )
}
