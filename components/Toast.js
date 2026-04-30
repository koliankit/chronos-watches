import { useCart } from '../lib/cart'

export default function Toast() {
  const { toast } = useCart()
  if (!toast) return null
  return (
    <div style={{
      position: 'fixed', bottom: 24, left: '50%', transform: 'translateX(-50%)',
      background: '#1A1A1E', border: '1px solid rgba(201,169,110,0.4)', color: '#C9A96E',
      padding: '10px 22px', borderRadius: 4, fontSize: 11, letterSpacing: '0.08em',
      zIndex: 500, whiteSpace: 'nowrap', animation: 'toastIn 0.3s ease',
      boxShadow: '0 8px 32px rgba(0,0,0,0.5)',
    }}>
      {toast}
    </div>
  )
}
