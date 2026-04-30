import { useState } from 'react'
import { useAuth } from '../lib/auth'
import { useCart } from '../lib/cart'
import AuthModal from './AuthModal'
import CartDrawer from './CartDrawer'

export default function Navbar({ onSearch }) {
  const { user, signOut } = useAuth()
  const { cartItems } = useCart()
  const [showAuth, setShowAuth] = useState(false)
  const [showCart, setShowCart] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)

  return (
    <>
      <nav style={{
        background: 'linear-gradient(180deg,#111113 0%,rgba(17,17,19,0.97) 100%)',
        borderBottom: '1px solid rgba(201,169,110,0.2)',
        padding: '0 24px',
        position: 'sticky', top: 0, zIndex: 100,
      }}>
        <div style={{ maxWidth: 1200, margin: '0 auto', display: 'flex', alignItems: 'center', gap: 16, height: 64 }}>
          {/* Logo */}
          <div style={{ fontFamily: "'Cormorant Garamond',serif", fontSize: 22, fontWeight: 300, color: '#C9A96E', letterSpacing: '0.15em', textTransform: 'uppercase', whiteSpace: 'nowrap' }}>
            CHRONO<span style={{ color: '#D4D4DC', fontStyle: 'italic' }}>S</span>
          </div>

          {/* Search */}
          <div style={{ flex: 1, position: 'relative', maxWidth: 360, margin: '0 auto' }}>
            <span style={{ position: 'absolute', left: 10, top: '50%', transform: 'translateY(-50%)', color: '#5A5A62', fontSize: 14 }}>⌕</span>
            <input
              type="text"
              placeholder="Search brand, origin, tier..."
              onChange={e => onSearch(e.target.value)}
              style={{
                width: '100%', background: '#1A1A1E', border: '1px solid #3A3A40',
                borderRadius: 4, color: '#D4D4DC', padding: '8px 14px 8px 34px',
                fontSize: 12, letterSpacing: '0.05em',
              }}
            />
          </div>

          {/* Right actions */}
          <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
            {user ? (
              <>
                <span style={{ fontSize: 11, color: '#9A9AA5', letterSpacing: '0.05em' }}>
                  {user.email?.split('@')[0]}
                </span>
                <button onClick={signOut} style={ghostBtn}>Sign Out</button>
              </>
            ) : (
              <button onClick={() => setShowAuth(true)} style={ghostBtn}>Sign In</button>
            )}
            <button onClick={() => setShowCart(true)} style={cartBtn}>
              Cart
              <span style={{
                background: '#C9A96E', color: '#0A0A0B', borderRadius: '50%',
                width: 18, height: 18, display: 'flex', alignItems: 'center', justifyContent: 'center',
                fontSize: 10, fontWeight: 600, lineHeight: 1,
              }}>
                {cartItems.length}
              </span>
            </button>
          </div>
        </div>
      </nav>

      {showAuth && <AuthModal onClose={() => setShowAuth(false)} />}
      {showCart && <CartDrawer onClose={() => setShowCart(false)} />}
    </>
  )
}

const ghostBtn = {
  background: 'none', border: '1px solid rgba(201,169,110,0.35)', color: '#C9A96E',
  padding: '7px 14px', borderRadius: 4, fontSize: 11, letterSpacing: '0.1em',
  whiteSpace: 'nowrap', transition: 'all 0.2s',
}

const cartBtn = {
  background: 'none', border: '1px solid rgba(201,169,110,0.35)', color: '#C9A96E',
  padding: '7px 14px', borderRadius: 4, fontSize: 11, letterSpacing: '0.1em',
  display: 'flex', alignItems: 'center', gap: 8, whiteSpace: 'nowrap',
}
