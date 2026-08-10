import { useState } from 'react'
import { CONTACT } from '../data'

export default function PlanMyTrip() {
  const [step, setStep] = useState(1)
  const [form, setForm] = useState({ destination: '', dates: '', travelers: '2', budget: 'medium', interests: [] as string[], name: '', phone: '', email: '', message: '' })
  const [submitted, setSubmitted] = useState(false)
  const [error, setError] = useState('')

  const update = (k: string, v: string) => { setForm(f => ({ ...f, [k]: v })); setError('') }
  const toggleInterest = (i: string) => setForm(f => ({ ...f, interests: f.interests.includes(i) ? f.interests.filter(x => x !== i) : [...f.interests, i] }))

  const handleNext = () => {
    if (step === 1 && !form.destination) { setError('Please select a destination to continue.'); return }
    setError('')
    setStep(s => s + 1)
  }

  const handleSubmit = () => {
    if (!form.name.trim()) { setError('Please enter your full name.'); return }
    if (!form.phone.trim()) { setError('Please enter your phone number.'); return }
    setError('')
    setSubmitted(true)
  }

  const DESTS = ['RK Beach', 'Rushikonda Beach', 'Araku Valley', 'Borra Caves', 'Katika Waterfalls', 'Train Journey', 'Full Vizag Tour', 'Custom']
  const INTERESTS = ['🏖️ Beach & Water Sports', '⛰️ Hill Trekking', '💧 Waterfall Visits', '🚂 Scenic Train Ride', '🤿 Scuba Diving', '☕ Coffee Plantation', '🏛️ Heritage & Culture', '👨‍👩‍👧 Family Activities']
  const BUDGETS = [
    { key: 'budget', label: 'Budget Friendly', range: '₹1,499 – ₹4,999/person', icon: '🏖️' },
    { key: 'medium', label: 'Comfortable', range: '₹4,999 – ₹12,499/person', icon: '🌊' },
    { key: 'premium', label: 'Premium', range: '₹12,499 – ₹25,000/person', icon: '✨' },
    { key: 'luxury', label: 'Luxury', range: '₹25,000+/person', icon: '👑' },
  ]

  return (
    <>
      <div style={{ background: '#FF6B1A', padding: '60px 24px 56px', textAlign: 'center', position: 'relative', overflow: 'hidden' }}>
        <div style={{ position: 'absolute', inset: 0, backgroundImage: `url(https://images.unsplash.com/photo-1786267081796-c60eb98a4607?w=1400&h=400&fit=crop&auto=format)`, backgroundSize: 'cover', backgroundPosition: 'center', opacity: 0.2 }} />
        <div style={{ position: 'relative', zIndex: 1 }}>
          <span style={{ display: 'inline-block', color: 'rgba(255,255,255,0.9)', fontSize: 12, fontWeight: 700, letterSpacing: '0.14em', textTransform: 'uppercase', marginBottom: 12 }}>Personalised Itinerary</span>
          <h1 style={{ fontFamily: "'Playfair Display',serif", fontSize: 'clamp(2rem,4.5vw,3rem)', fontWeight: 800, color: 'white', marginBottom: 12 }}>Plan My Trip</h1>
          <p style={{ color: 'rgba(255,255,255,0.85)', fontSize: 16, maxWidth: 500, margin: '0 auto' }}>
            Tell us about your dream Vizag experience. Our travel experts will craft your perfect itinerary within 2 hours.
          </p>
        </div>
      </div>

      <section style={{ padding: '72px 24px 96px', background: '#FFF4E6' }}>
        <div style={{ maxWidth: 860, margin: '0 auto' }}>

          {/* Steps */}
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: 48 }}>
            {['Destination', 'Preferences', 'Your Details'].map((label, i) => (
              <div key={label} style={{ display: 'flex', alignItems: 'center' }}>
                <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 6 }}>
                  <div style={{ width: 38, height: 38, borderRadius: '50%', background: step > i + 1 ? '#00A6A6' : step === i + 1 ? '#0077B6' : 'white', border: `2px solid ${step >= i + 1 ? (step > i + 1 ? '#00A6A6' : '#0077B6') : '#D9E8ED'}`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 13, fontWeight: 700, color: step >= i + 1 ? 'white' : '#6B7C8C', cursor: 'pointer', transition: 'all 0.3s' }} onClick={() => step > i + 1 && setStep(i + 1)}>
                    {step > i + 1 ? '✓' : i + 1}
                  </div>
                  <span style={{ fontSize: 11, fontWeight: 600, color: step === i + 1 ? '#0077B6' : '#6B7C8C', whiteSpace: 'nowrap' }}>{label}</span>
                </div>
                {i < 2 && <div style={{ width: 80, height: 2, background: step > i + 1 ? '#00A6A6' : '#D9E8ED', transition: 'background 0.3s', marginBottom: 20 }} />}
              </div>
            ))}
          </div>

          <div style={{ background: 'white', borderRadius: 20, padding: '40px', boxShadow: '0 4px 40px rgba(6,43,73,0.10)', border: '1px solid #D9E8ED' }}>
            {submitted ? (
              <div style={{ textAlign: 'center', padding: '48px 0' }}>
                <div style={{ fontSize: 64, marginBottom: 20 }}>🎉</div>
                <h3 style={{ fontFamily: "'Playfair Display',serif", fontSize: 28, color: '#062B49', marginBottom: 12 }}>Your Trip Request is Received!</h3>
                <p style={{ color: '#6B7C8C', fontSize: 15, marginBottom: 8 }}>Our travel expert will call you within <strong>2 hours</strong> with a personalised itinerary.</p>
                <p style={{ color: '#6B7C8C', fontSize: 14, marginBottom: 32 }}>You can also reach us directly at <a href={`tel:${CONTACT.phoneRaw}`} style={{ color: '#0077B6', fontWeight: 600 }}>{CONTACT.phone}</a></p>
                <button onClick={() => { setSubmitted(false); setStep(1); setForm({ destination: '', dates: '', travelers: '2', budget: 'medium', interests: [], name: '', phone: '', email: '', message: '' }) }} style={{ background: '#FF6B1A', color: 'white', border: 'none', borderRadius: 10, padding: '12px 28px', fontSize: 14, fontWeight: 700, cursor: 'pointer', fontFamily: "'Poppins',sans-serif" }}>
                  Plan Another Trip
                </button>
              </div>
            ) : (
              <>
                {/* Step 1 */}
                {step === 1 && (
                  <div>
                    <h3 style={{ fontFamily: "'Playfair Display',serif", fontSize: 22, color: '#062B49', marginBottom: 8 }}>Where do you want to explore?</h3>
                    <p style={{ color: '#6B7C8C', fontSize: 14, marginBottom: 24 }}>Select a destination or choose "Full Vizag Tour" for a complete experience.</p>
                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill,minmax(160px,1fr))', gap: 12, marginBottom: 28 }}>
                      {DESTS.map(d => (
                        <button key={d} onClick={() => update('destination', d)} style={{ padding: '13px 10px', borderRadius: 10, border: `2px solid ${form.destination === d ? '#0077B6' : '#D9E8ED'}`, background: form.destination === d ? '#EAF7FA' : 'white', color: form.destination === d ? '#0077B6' : '#29465B', fontSize: 13, fontWeight: 600, cursor: 'pointer', transition: 'all 0.2s', fontFamily: "'Poppins',sans-serif", textAlign: 'center' }}>
                          {d}
                        </button>
                      ))}
                    </div>
                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16 }}>
                      <div>
                        <label style={{ fontSize: 13, color: '#6B7C8C', fontWeight: 600, display: 'block', marginBottom: 6 }}>Travel Dates</label>
                        <input type="date" value={form.dates} onChange={e => update('dates', e.target.value)} style={{ width: '100%', padding: '10px 14px', borderRadius: 8, border: '1.5px solid #D9E8ED', fontSize: 14, color: '#29465B', fontFamily: "'Poppins',sans-serif", outline: 'none', boxSizing: 'border-box' }} />
                      </div>
                      <div>
                        <label style={{ fontSize: 13, color: '#6B7C8C', fontWeight: 600, display: 'block', marginBottom: 6 }}>Number of Travellers</label>
                        <select value={form.travelers} onChange={e => update('travelers', e.target.value)} style={{ width: '100%', padding: '10px 14px', borderRadius: 8, border: '1.5px solid #D9E8ED', fontSize: 14, color: '#29465B', fontFamily: "'Poppins',sans-serif", outline: 'none', background: 'white', boxSizing: 'border-box' }}>
                          {['1', '2', '3-5', '6-10', '10-20', '20+'].map(n => <option key={n} value={n}>{n} {n === '1' ? 'person' : 'people'}</option>)}
                        </select>
                      </div>
                    </div>
                  </div>
                )}

                {/* Step 2 */}
                {step === 2 && (
                  <div>
                    <h3 style={{ fontFamily: "'Playfair Display',serif", fontSize: 22, color: '#062B49', marginBottom: 8 }}>Your preferences</h3>
                    <p style={{ color: '#6B7C8C', fontSize: 14, marginBottom: 20 }}>Select interests and budget range to help us personalise your itinerary.</p>

                    <div style={{ marginBottom: 28 }}>
                      <div style={{ fontSize: 13, color: '#6B7C8C', fontWeight: 700, letterSpacing: '0.08em', textTransform: 'uppercase', marginBottom: 14 }}>I'm interested in</div>
                      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill,minmax(200px,1fr))', gap: 10 }}>
                        {INTERESTS.map(i => {
                          const active = form.interests.includes(i)
                          return (
                            <button key={i} onClick={() => toggleInterest(i)} style={{ padding: '10px 14px', borderRadius: 10, border: `2px solid ${active ? '#00A6A6' : '#D9E8ED'}`, background: active ? '#EAF7FA' : 'white', color: active ? '#00A6A6' : '#29465B', fontSize: 13, fontWeight: 500, cursor: 'pointer', textAlign: 'left', fontFamily: "'Poppins',sans-serif", transition: 'all 0.2s' }}>
                              {i}
                            </button>
                          )
                        })}
                      </div>
                    </div>

                    <div style={{ fontSize: 13, color: '#6B7C8C', fontWeight: 700, letterSpacing: '0.08em', textTransform: 'uppercase', marginBottom: 14 }}>Budget range</div>
                    <div style={{ display: 'grid', gap: 12 }}>
                      {BUDGETS.map(b => (
                        <div key={b.key} onClick={() => update('budget', b.key)} style={{ padding: '14px 18px', borderRadius: 10, border: `2px solid ${form.budget === b.key ? '#0077B6' : '#D9E8ED'}`, background: form.budget === b.key ? '#EAF7FA' : 'white', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: 16, transition: 'all 0.2s' }}>
                          <span style={{ fontSize: 22 }}>{b.icon}</span>
                          <div>
                            <div style={{ fontSize: 15, fontWeight: 700, color: '#062B49' }}>{b.label}</div>
                            <div style={{ fontSize: 13, color: '#6B7C8C' }}>{b.range}</div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* Step 3 */}
                {step === 3 && (
                  <div>
                    <h3 style={{ fontFamily: "'Playfair Display',serif", fontSize: 22, color: '#062B49', marginBottom: 8 }}>Almost there — your details</h3>
                    <p style={{ color: '#6B7C8C', fontSize: 14, marginBottom: 24 }}>We'll use these to reach you with your personalised itinerary.</p>
                    <div style={{ display: 'grid', gap: 16 }}>
                      {[
                        { k: 'name', label: 'Full Name', type: 'text', ph: 'Your full name' },
                        { k: 'phone', label: 'WhatsApp / Phone Number', type: 'tel', ph: '+91 XXXXX XXXXX' },
                        { k: 'email', label: 'Email Address', type: 'email', ph: 'you@example.com' },
                      ].map(f => (
                        <div key={f.k}>
                          <label style={{ fontSize: 13, color: '#6B7C8C', fontWeight: 600, display: 'block', marginBottom: 6 }}>{f.label}</label>
                          <input type={f.type} placeholder={f.ph} value={form[f.k as 'name' | 'phone' | 'email']} onChange={e => update(f.k, e.target.value)} style={{ width: '100%', padding: '11px 14px', borderRadius: 8, border: '1.5px solid #D9E8ED', fontSize: 14, color: '#29465B', fontFamily: "'Poppins',sans-serif", outline: 'none', boxSizing: 'border-box' }} />
                        </div>
                      ))}
                      <div>
                        <label style={{ fontSize: 13, color: '#6B7C8C', fontWeight: 600, display: 'block', marginBottom: 6 }}>Any special requests or notes?</label>
                        <textarea placeholder="Honeymoon trip, accessibility needs, dietary preferences..." value={form.message} onChange={e => update('message', e.target.value)} rows={3} style={{ width: '100%', padding: '11px 14px', borderRadius: 8, border: '1.5px solid #D9E8ED', fontSize: 14, color: '#29465B', fontFamily: "'Poppins',sans-serif", outline: 'none', resize: 'vertical', boxSizing: 'border-box' }} />
                      </div>
                    </div>
                  </div>
                )}

                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: 32, flexWrap: 'wrap', gap: 12 }}>
                  {step > 1 ? (
                    <button onClick={() => { setStep(s => s - 1); setError('') }} style={{ background: 'white', color: '#29465B', border: '1.5px solid #D9E8ED', borderRadius: 10, padding: '12px 24px', fontSize: 14, fontWeight: 600, cursor: 'pointer', fontFamily: "'Poppins',sans-serif" }}>← Back</button>
                  ) : <div />}
                  <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-end', gap: 8 }}>
                    {error && <span style={{ color: '#E85D04', fontSize: 13, fontWeight: 600 }}>⚠ {error}</span>}
                    {step < 3 ? (
                      <button onClick={handleNext} style={{ background: '#0077B6', color: 'white', border: 'none', borderRadius: 10, padding: '12px 28px', fontSize: 14, fontWeight: 700, cursor: 'pointer', fontFamily: "'Poppins',sans-serif" }}>Continue →</button>
                    ) : (
                      <button onClick={handleSubmit} style={{ background: '#FF6B1A', color: 'white', border: 'none', borderRadius: 10, padding: '12px 32px', fontSize: 14, fontWeight: 700, cursor: 'pointer', fontFamily: "'Poppins',sans-serif" }}>Get My Itinerary 🎯</button>
                    )}
                  </div>
                </div>
              </>
            )}
          </div>

          {/* Direct contact */}
          <div style={{ marginTop: 40, display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 20 }}>
            <a href={`tel:${CONTACT.phoneRaw}`} style={{ display: 'flex', alignItems: 'center', gap: 14, background: 'white', border: '1px solid #D9E8ED', borderRadius: 14, padding: '20px 22px', textDecoration: 'none', boxShadow: '0 2px 12px rgba(6,43,73,0.06)' }}>
              <span style={{ fontSize: 28 }}>📞</span>
              <div>
                <div style={{ fontSize: 12, color: '#6B7C8C', fontWeight: 600, marginBottom: 2 }}>Call us directly</div>
                <div style={{ fontSize: 16, color: '#062B49', fontWeight: 700 }}>{CONTACT.phone}</div>
              </div>
            </a>
            <a href={`https://wa.me/${CONTACT.whatsapp}`} target="_blank" rel="noopener noreferrer" style={{ display: 'flex', alignItems: 'center', gap: 14, background: '#25D366', borderRadius: 14, padding: '20px 22px', textDecoration: 'none' }}>
              <span style={{ fontSize: 28 }}>💬</span>
              <div>
                <div style={{ fontSize: 12, color: 'rgba(255,255,255,0.85)', fontWeight: 600, marginBottom: 2 }}>WhatsApp us</div>
                <div style={{ fontSize: 16, color: 'white', fontWeight: 700 }}>Chat Now</div>
              </div>
            </a>
          </div>
        </div>
      </section>
    </>
  )
}
