import '../styles/globals.css'
import { AuthProvider } from '../lib/auth'
import { CartProvider } from '../lib/cart'

/**
 * _app.js — Next.js App Entry Point
 *
 * This file wraps every page with:
 *  1. Global CSS (fonts, resets, animations)
 *  2. AuthProvider  — Supabase authentication context
 *  3. CartProvider  — Shopping cart + wishlist context
 *
 * Any component nested inside pages/ can call:
 *   useAuth()  from lib/auth.js
 *   useCart()  from lib/cart.js
 */
export default function App({ Component, pageProps }) {
  return (
    <AuthProvider>
      <CartProvider>
        <Component {...pageProps} />
      </CartProvider>
    </AuthProvider>
  )
}
