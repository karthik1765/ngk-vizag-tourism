import { Link } from 'react-router'

export default function NotFound() {
  return (
    <div style={{ minHeight: '60vh', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', padding: '80px 24px', textAlign: 'center', background: '#F7FAFB' }}>
      <div style={{ fontSize: 72, marginBottom: 20 }}>🌊</div>
      <h1 style={{ fontFamily: "'Playfair Display',serif", fontSize: 48, color: '#062B49', marginBottom: 12 }}>404</h1>
      <h2 style={{ fontFamily: "'Playfair Display',serif", fontSize: 24, color: '#062B49', marginBottom: 16 }}>Page Not Found</h2>
      <p style={{ color: '#6B7C8C', fontSize: 16, marginBottom: 32, maxWidth: 400 }}>The page you're looking for seems to have drifted out to sea. Let us guide you back.</p>
      <Link to="/" style={{ background: '#FF6B1A', color: 'white', borderRadius: 10, padding: '13px 28px', fontSize: 15, fontWeight: 700, textDecoration: 'none' }}>Back to Home</Link>
    </div>
  )
}
