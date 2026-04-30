import { useState } from 'react'
import { useCart } from '../lib/cart'
import { useAuth } from '../lib/auth'
import { supabase } from '../lib/supabase'
import { tierInfo } from '../lib/brands'
import WatchSVG from './WatchSVG'

export default function CartDrawer({ onClose }) {
  const { cartItems, removeFromCart, clearCart, cartTotal } = useCart()
  const { user } = useAuth()
  const [submitting, setSubmitting] = useState(false)
  const [submitted, setSubmitted] = useState(false)

  const submitEnquiry = async () => {
    if (!cartItems.length) return
    setSubmitting(true)
    const payload = {
      user_id: user?.id || null,
      user_email: user?.email || 'guest@chronos.com',
      user_name: user?.user_metadata?.full_name || 'Guest',
      items: cartItems.map(i => ({ brand_id: i.brand_id || i.id, brand_name: i.brand_name || i.name, tier: i.tier, price: i.price_display || i.price })),
      total_amount: cartTotal,
    }
    if (user) {
      await supabase.from('enquiries').insert(payload)
    }
    await clearCart()
    setSubmitted(true)
    setSubmitting(false)
    setTimeout(onClose, 3000)
  }

  return (
    <>
      <div onClick={onClose} style={{ position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.7)', zIndex: 200, backdropFilter: 'blur(2px)' }} />
      <div style={{
        position: 'fixed', right: 0, top: 0, bottom: 0, width: 360,
        background: '#111113', borderLeft: '1px solid rgba(201,169,110,0.2)',
        zIndex: 201, display: 'flex', flexDirection: 'column',
        animation: 'slideRight 0.3s ease',
      }}>
        {/* Header */}
        <div style={{ padding: 20, borderBottom: '1px solid rgba(255,255,255,0.06)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <span style={{ fontFamily: "'Cormorant Garamond',serif", fontSize: 20, fontWeight: 300, color: '#C9A96E', letterSpacing: '0.1em' }}>
            Your Collection
          </span>
          <button onClick={onClose} style={{ background: 'none', border: 'none', color: '#5A5A62', fontSize: 20, cursor: 'pointer' }}>✕</button>
        </div>

        {/* Items */}
        <div style={{ flex: 1, overflowY: 'auto', padding: 16 }}>
          {submitted ? (
            <div style={{ textAlign: 'center', padding: '60px 20px' }}>
              <div style={{ fontSize: 40, marginBottom: 16 }}>✓</div>
              <p style={{ fontFamily: "'Cormorant Garamond',serif", fontSize: 20, color: '#C9A96E', marginBottom: 8 }}>Enquiry Submitted</p>
              <p style={{ fontSize: 11, color: '#5A5A62', lineHeight: 1.7 }}>Our curator will be in touch within 24 hours to discuss your selection.</p>
            </div>
          ) : cartItems.length === 0 ? (
            <div style={{ textAlign: 'center', padding: '60px 20px', color: '#5A5A62', fontSize: 12, letterSpacing: '0.05em' }}>
              Your collection is empty.<br />Discover a timepiece above.
            </div>
          ) : cartItems.map((item, idx) => {
            const b = tierInfo[item.tier]
            const name = item.brand_name || item.name
            const price = item.price_display || item.price
            return (
              <div key={idx} style={{ display: 'flex', gap: 12, padding: '12px 0', borderBottom: '1px solid rgba(255,255,255,0.05)' }}>
                <div style={{ width: 48, height: 48, background: '#1A1A1E', borderRadius: 4, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                  <WatchSVG icon={item.icon || name.slice(0,3)} color={b?.color || '#C9A96E'} size={40} />
                </div>
                <div style={{ flex: 1 }}>
                  <div style={{ fontFamily: "'Cormorant Garamond',serif", fontSize: 15, color: '#F0F0F5' }}>{name}</div>
                  <div style={{ fontSize: 9, letterSpacing: '0.1em', color: '#5A5A62', textTransform: 'uppercase', margin: '2px 0' }}>{b?.label}</div>
                  <div style={{ fontSize: 13, color: '#C9A96E' }}>{price}</div>
                </div>
                <button onClick={() => removeFromCart(item.cartId, item.id)} style={{ background: 'none', border: 'none', color: '#5A5A62', fontSize: 16, cursor: 'pointer', alignSelf: 'flex-start', padding: '2px 6px' }}>✕</button>
              </div>
            )
          })}
        </div>

        {/* Footer */}
        {!submitted && (
          <div style={{ padding: 16, borderTop: '1px solid rgba(255,255,255,0.06)' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16 }}>
              <span style={{ fontSize: 10, letterSpacing: '0.15em', textTransform: 'uppercase', color: '#9A9AA5' }}>Total Investment</span>
              <span style={{ fontFamily: "'Cormorant Garamond',serif", fontSize: 22, color: '#C9A96E' }}>
                ₹{cartTotal.toLocaleString('en-IN')}
              </span>
            </div>
            <button
              onClick={submitEnquiry}
              disabled={submitting || cartItems.length === 0}
              style={{
                width: '100%', background: '#C9A96E', border: 'none', color: '#0A0A0B',
                padding: 14, fontFamily: "'Montserrat',sans-serif", fontSize: 11,
                letterSpacing: '0.15em', textTransform: 'uppercase', fontWeight: 600,
                borderRadius: 3, opacity: submitting ? 0.7 : 1,
              }}
            >
              {submitting ? 'Submitting...' : 'Enquire Now'}
            </button>
            {!user && <p style={{ fontSize: 10, color: '#5A5A62', textAlign: 'center', marginTop: 10, letterSpacing: '0.05em' }}>Sign in to save your collection</p>}
          </div>
        )}
      </div>
    </>
  )
}
