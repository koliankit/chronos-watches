import { useCart } from '../lib/cart'
import { tierInfo } from '../lib/brands'
import WatchSVG from './WatchSVG'

export default function BrandModal({ brand, onClose }) {
  const { addToCart, toggleWishlist, wishlist } = useCart()
  const ti = tierInfo[brand.tier]
  const isWished = wishlist.has(brand.id)

  return (
    <div
      onClick={e => e.target === e.currentTarget && onClose()}
      style={{ position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.85)', zIndex: 300, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: 20 }}
    >
      <div style={{ background: '#1A1A1E', border: '1px solid rgba(201,169,110,0.25)', borderRadius: 10, maxWidth: 520, width: '100%', maxHeight: '90vh', overflowY: 'auto', position: 'relative' }}>
        <button onClick={onClose} style={{ position: 'absolute', top: 12, right: 14, background: 'none', border: 'none', color: '#5A5A62', fontSize: 22, cursor: 'pointer', zIndex: 1 }}>✕</button>

        {/* Header image */}
        <div style={{ background: '#252529', height: 220, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          <WatchSVG icon={brand.icon} color={ti.color} size={120} />
        </div>

        <div style={{ padding: 28 }}>
          <div style={{ fontFamily: "'Cormorant Garamond',serif", fontSize: 32, fontWeight: 300, color: '#F0F0F5', marginBottom: 6 }}>{brand.name}</div>
          <span style={{
            display: 'inline-block', fontSize: 9, letterSpacing: '0.2em', textTransform: 'uppercase',
            padding: '4px 12px', borderRadius: 2, marginBottom: 18,
            background: ti.bg, border: `1px solid ${ti.border}`, color: ti.color,
          }}>{ti.label}</span>

          <p style={{ fontSize: 12, lineHeight: 1.8, color: '#9A9AA5', marginBottom: 20 }}>{brand.desc}</p>

          <div style={{ fontFamily: "'Cormorant Garamond',serif", fontSize: 28, color: '#C9A96E', marginBottom: 22 }}>{brand.price}</div>

          {/* Feature grid */}
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10, marginBottom: 26 }}>
            {Object.entries(brand.features).map(([k, v]) => (
              <div key={k} style={{ background: '#252529', padding: '10px 14px', borderRadius: 5 }}>
                <div style={{ fontSize: 9, letterSpacing: '0.12em', textTransform: 'uppercase', color: '#5A5A62', marginBottom: 4 }}>{k}</div>
                <div style={{ fontSize: 12, color: '#D4D4DC' }}>{v}</div>
              </div>
            ))}
            <div style={{ background: '#252529', padding: '10px 14px', borderRadius: 5 }}>
              <div style={{ fontSize: 9, letterSpacing: '0.12em', textTransform: 'uppercase', color: '#5A5A62', marginBottom: 4 }}>Founded</div>
              <div style={{ fontSize: 12, color: '#D4D4DC' }}>{brand.founded}</div>
            </div>
            <div style={{ background: '#252529', padding: '10px 14px', borderRadius: 5 }}>
              <div style={{ fontSize: 9, letterSpacing: '0.12em', textTransform: 'uppercase', color: '#5A5A62', marginBottom: 4 }}>Origin</div>
              <div style={{ fontSize: 12, color: '#D4D4DC' }}>{brand.origin}</div>
            </div>
          </div>

          {/* Actions */}
          <div style={{ display: 'flex', gap: 12 }}>
            <button
              onClick={() => { addToCart(brand); onClose() }}
              style={{
                flex: 1, background: '#C9A96E', border: 'none', color: '#0A0A0B',
                padding: 14, fontFamily: "'Montserrat',sans-serif", fontSize: 10,
                letterSpacing: '0.15em', textTransform: 'uppercase', fontWeight: 600, borderRadius: 4,
              }}
            >
              Add to Collection
            </button>
            <button
              onClick={() => toggleWishlist(brand)}
              style={{
                background: 'none', border: `1px solid ${isWished ? 'rgba(212,168,168,0.5)' : 'rgba(212,168,168,0.25)'}`,
                color: '#D4A8A8', padding: '14px 18px', borderRadius: 4, fontSize: 20, cursor: 'pointer',
              }}
            >
              {isWished ? '♥' : '♡'}
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}
