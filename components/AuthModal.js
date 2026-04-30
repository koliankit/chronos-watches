import { useState } from 'react'
import { useAuth } from '../lib/auth'

export default function AuthModal({ onClose }) {
  const { signIn, signUp } = useAuth()
  const [mode, setMode] = useState('signin')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [name, setName] = useState('')
  const [error, setError] = useState('')
  const [loading, setLoading] = useState('')
  const [success, setSuccess] = useState('')

  const handle = async (e) => {
    e.preventDefault()
    setError(''); setSuccess(''); setLoading(true)
    if (mode === 'signin') {
      const { error } = await signIn(email, password)
      if (error) setError(error.message)
      else onClose()
    } else {
      const { error } = await signUp(email, password, name)
      if (error) setError(error.message)
      else setSuccess('Account created! Check your email to verify.')
    }
    setLoading(false)
  }

  return (
    <div onClick={e => e.target === e.currentTarget && onClose()} style={{
      position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.85)', zIndex: 300,
      display: 'flex', alignItems: 'center', justifyContent: 'center', padding: 20,
    }}>
      <div style={{
        background: '#1A1A1E', border: '1px solid rgba(201,169,110,0.25)',
        borderRadius: 10, width: '100%', maxWidth: 400, padding: 36, position: 'relative',
      }}>
        <button onClick={onClose} style={{ position: 'absolute', top: 14, right: 16, background: 'none', border: 'none', color: '#5A5A62', fontSize: 20 }}>✕</button>

        <div style={{ fontFamily: "'Cormorant Garamond',serif", fontSize: 26, fontWeight: 300, color: '#C9A96E', marginBottom: 4, letterSpacing: '0.05em' }}>
          {mode === 'signin' ? 'Welcome Back' : 'Join Chronos'}
        </div>
        <p style={{ fontSize: 11, color: '#5A5A62', letterSpacing: '0.08em', marginBottom: 28 }}>
          {mode === 'signin' ? 'Sign in to your collection' : 'Create your collector account'}
        </p>

        <form onSubmit={handle}>
          {mode === 'signup' && (
            <div style={{ marginBottom: 14 }}>
              <label style={lbl}>Full Name</label>
              <input style={inp} type="text" value={name} onChange={e => setName(e.target.value)} placeholder="Your name" required />
            </div>
          )}
          <div style={{ marginBottom: 14 }}>
            <label style={lbl}>Email</label>
            <input style={inp} type="email" value={email} onChange={e => setEmail(e.target.value)} placeholder="you@example.com" required />
          </div>
          <div style={{ marginBottom: 24 }}>
            <label style={lbl}>Password</label>
            <input style={inp} type="password" value={password} onChange={e => setPassword(e.target.value)} placeholder="••••••••" required />
          </div>

          {error && <p style={{ color: '#E24B4A', fontSize: 12, marginBottom: 14 }}>{error}</p>}
          {success && <p style={{ color: '#7AB89E', fontSize: 12, marginBottom: 14 }}>{success}</p>}

          <button type="submit" disabled={loading} style={{
            width: '100%', background: '#C9A96E', border: 'none', color: '#0A0A0B',
            padding: 14, borderRadius: 4, fontSize: 11, letterSpacing: '0.15em',
            textTransform: 'uppercase', fontWeight: 600, opacity: loading ? 0.7 : 1,
          }}>
            {loading ? 'Please wait...' : mode === 'signin' ? 'Sign In' : 'Create Account'}
          </button>
        </form>

        <p style={{ textAlign: 'center', marginTop: 20, fontSize: 11, color: '#5A5A62' }}>
          {mode === 'signin' ? "Don't have an account? " : 'Already a member? '}
          <button onClick={() => { setMode(mode === 'signin' ? 'signup' : 'signin'); setError(''); setSuccess('') }}
            style={{ background: 'none', border: 'none', color: '#C9A96E', fontSize: 11, cursor: 'pointer', letterSpacing: '0.05em' }}>
            {mode === 'signin' ? 'Create one' : 'Sign in'}
          </button>
        </p>
      </div>
    </div>
  )
}

const lbl = { display: 'block', fontSize: 9, letterSpacing: '0.15em', textTransform: 'uppercase', color: '#5A5A62', marginBottom: 6 }
const inp = {
  width: '100%', background: '#252529', border: '1px solid #3A3A40',
  borderRadius: 4, color: '#D4D4DC', padding: '10px 14px', fontSize: 13,
}
