import { useCart } from '../lib/cart'
import { tierInfo } from '../lib/brands'
import WatchSVG from './WatchSVG'

export default function BrandCard({ brand, onClick }) {
  const { addToCart, toggleWishlist, wishlist } = useCart()
  const ti = tierInfo[brand.tier]
  const isWished = wishlist.has(brand.id)

  return (
    <div
      onClick={() => onClick(brand)}
      style={{
        background: '#1A1A1E', border: '1px solid #3A3A40', borderRadius: 6,
        overflow: 'hidden', cursor: 'pointer', display: 'flex', flexDirection: 'column',
        transition: 'all 0.25s',
      }}
      onMouseEnter={e => { e.currentTarget.style.borderColor = 'rgba(201,169,110,0.5)'; e.currentTarget.style.transform = 'translateY(-3px)' }}
      onMouseLeave={e => { e.currentTarget.style.borderColor = '#3A3A40'; e.currentTarget.style.transform = 'translateY(0)' }}
    >
      {/* Image area */}
      <div style={{ background: '#252529', height: 160, display: 'flex', alignItems: 'center', justifyContent: 'center', position: 'relative' }}>
        <WatchSVG icon={brand.icon} color={ti.color} size={80} />
        <span style={{
          position: 'absolute', top: 8, right: 8, fontSize: 8, letterSpacing: '0.15em',
          textTransform: 'uppercase', padding: '3px 8px', borderRadius: 2,
          background: ti.bg, border: `1px solid ${ti.border}`, color: ti.color,
        }}>
          {ti.label}
        </span>
      </div>

      {/* Body */}
      <div style={{ padding: 14, flex: 1, display: 'flex', flexDirection: 'column' }}>
        <div style={{ fontFamily: "'Cormorant Garamond',serif", fontSize: 17, fontWeight: 600, color: '#F0F0F5', marginBottom: 3, lineHeight: 1.2 }}>
          {brand.name}
        </div>
        <div style={{ fontSize: 9, letterSpacing: '0.15em', color: '#5A5A62', textTransform: 'uppercase', marginBottom: 10 }}>
          {brand.origin}
        </div>
        <div style={{ fontFamily: "'Cormorant Garamond',serif", fontSize: 15, color: '#C9A96E', marginBottom: 12 }}>
          {brand.price}
          <span style={{ fontSize: 9, color: '#5A5A62', marginLeft: 4, fontFamily: 'Montserrat' }}>starting</span>
        </div>

        {/* Actions */}
        <div style={{ display: 'flex', gap: 8, marginTop: 'auto' }} onClick={e => e.stopPropagation()}>
          <button
            onClick={() => addToCart(brand)}
            style={{
              flex: 1, background: 'none', border: '1px solid rgba(201,169,110,0.4)', color: '#C9A96E',
              padding: 7, borderRadius: 3, fontSize: 9, letterSpacing: '0.1em', textTransform: 'uppercase',
              transition: 'all 0.2s',
            }}
            onMouseEnter={e => { e.currentTarget.style.background = '#C9A96E'; e.currentTarget.style.color = '#0A0A0B' }}
            onMouseLeave={e => { e.currentTarget.style.background = 'none'; e.currentTarget.style.color = '#C9A96E' }}
          >
            Add to Cart
          </button>
          <button
            onClick={() => toggleWishlist(brand)}
            style={{
              background: 'none', border: `1px solid ${isWished ? 'rgba(212,168,168,0.5)' : '#3A3A40'}`,
              color: isWished ? '#D4A8A8' : '#5A5A62', padding: '7px 10px', borderRadius: 3, fontSize: 14,
              transition: 'all 0.2s',
            }}
          >
            {isWished ? '♥' : '♡'}
          </button>
        </div>
      </div>
    </div>
  )
}
