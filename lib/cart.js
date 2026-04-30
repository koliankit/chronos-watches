import { createContext, useContext, useEffect, useState, useCallback } from 'react'
import { supabase } from './supabase'
import { useAuth } from './auth'

const CartContext = createContext({})

export function CartProvider({ children }) {
  const { user } = useAuth()
  const [cartItems, setCartItems] = useState([])
  const [wishlist, setWishlist] = useState(new Set())
  const [toast, setToast] = useState(null)

  // Load cart from Supabase when user logs in
  useEffect(() => {
    if (user) {
      loadCart()
      loadWishlist()
    } else {
      // Load from localStorage for guests
      const saved = localStorage.getItem('chronos_cart')
      if (saved) setCartItems(JSON.parse(saved))
      const savedWish = localStorage.getItem('chronos_wishlist')
      if (savedWish) setWishlist(new Set(JSON.parse(savedWish)))
    }
  }, [user])

  const loadCart = async () => {
    const { data } = await supabase.from('cart_items').select('*').eq('user_id', user.id)
    if (data) setCartItems(data)
  }

  const loadWishlist = async () => {
    const { data } = await supabase.from('wishlist').select('brand_id').eq('user_id', user.id)
    if (data) setWishlist(new Set(data.map(w => w.brand_id)))
  }

  const showToast = (msg) => {
    setToast(msg)
    setTimeout(() => setToast(null), 3000)
  }

  const addToCart = async (brand) => {
    if (user) {
      const { data, error } = await supabase.from('cart_items').insert({
        user_id: user.id,
        brand_id: brand.id,
        brand_name: brand.name,
        tier: brand.tier,
        price_num: brand.priceNum,
        price_display: brand.price,
      }).select().single()
      if (!error) setCartItems(prev => [...prev, data])
    } else {
      const item = { ...brand, cartId: Date.now() }
      const updated = [...cartItems, item]
      setCartItems(updated)
      localStorage.setItem('chronos_cart', JSON.stringify(updated))
    }
    showToast(`${brand.name} added to your collection`)
  }

  const removeFromCart = async (cartId, dbId) => {
    if (user && dbId) {
      await supabase.from('cart_items').delete().eq('id', dbId)
      setCartItems(prev => prev.filter(i => i.id !== dbId))
    } else {
      const updated = cartItems.filter(i => i.cartId !== cartId)
      setCartItems(updated)
      localStorage.setItem('chronos_cart', JSON.stringify(updated))
    }
  }

  const clearCart = async () => {
    if (user) {
      await supabase.from('cart_items').delete().eq('user_id', user.id)
    } else {
      localStorage.removeItem('chronos_cart')
    }
    setCartItems([])
  }

  const toggleWishlist = async (brand) => {
    const isWished = wishlist.has(brand.id)
    if (user) {
      if (isWished) {
        await supabase.from('wishlist').delete().eq('user_id', user.id).eq('brand_id', brand.id)
      } else {
        await supabase.from('wishlist').insert({ user_id: user.id, brand_id: brand.id, brand_name: brand.name, tier: brand.tier })
      }
    }
    setWishlist(prev => {
      const next = new Set(prev)
      if (isWished) next.delete(brand.id)
      else next.add(brand.id)
      if (!user) localStorage.setItem('chronos_wishlist', JSON.stringify([...next]))
      return next
    })
  }

  const cartTotal = cartItems.reduce((s, i) => s + (i.price_num || i.priceNum || 0), 0)

  return (
    <CartContext.Provider value={{ cartItems, wishlist, cartTotal, addToCart, removeFromCart, clearCart, toggleWishlist, toast }}>
      {children}
    </CartContext.Provider>
  )
}

export const useCart = () => useContext(CartContext)
