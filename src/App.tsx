import React, { useEffect } from 'react'
import { BrowserRouter, Route, Routes, useLocation } from 'react-router-dom'
import { supabase } from './lib/supabase'
import { useXevelStore } from './store/useXevelStore'
import { Layout } from './components/Layout'
import { HomePage } from './pages/HomePage'
import { ShopPage } from './pages/ShopPage'
import { ProductDetailPage } from './pages/ProductDetailPage'
import { RepairPage } from './pages/RepairPage'
import { SupportPage } from './pages/SupportPage'
import { CartPage } from './pages/CartPage'
import { WishlistPage } from './pages/WishlistPage'
import { LoginPage } from './pages/LoginPage'
import { AccountPage } from './pages/AccountPage'
import { AboutPage } from './pages/AboutPage'

const ScrollToTop: React.FC = () => {
  const { pathname, hash } = useLocation()

  useEffect(() => {
    if (hash) {
      const el = document.querySelector(hash)
      if (el) {
        el.scrollIntoView({ behavior: 'smooth' })
        return
      }
    }
    window.scrollTo(0, 0)
  }, [pathname, hash])

  return null
}

const SupabaseAuthSync: React.FC = () => {
  const hydrateFromSupabase = useXevelStore((s) => s.hydrateFromSupabase)

  useEffect(() => {
    if (!supabase) return

    void supabase.auth.getSession().then(({ data }) => {
      const u = data.session?.user
      if (u) {
        void hydrateFromSupabase(u.id, {
          name:
            (u.user_metadata?.full_name as string | undefined) ??
            u.email?.split('@')[0] ??
            'XEVEL Customer',
          email: u.email ?? undefined,
          phone: u.phone ?? undefined,
        })
      }
    })

    const { data: listener } = supabase.auth.onAuthStateChange(
      (_event, session) => {
        const u = session?.user
        if (u) {
          void hydrateFromSupabase(u.id, {
            name:
              (u.user_metadata?.full_name as string | undefined) ??
              u.email?.split('@')[0] ??
              'XEVEL Customer',
            email: u.email ?? undefined,
            phone: u.phone ?? undefined,
          })
        }
      }
    )

    return () => {
      listener.subscription.unsubscribe()
    }
  }, [hydrateFromSupabase])

  return null
}

export function App() {
  return (
    <BrowserRouter>
      <ScrollToTop />
      <SupabaseAuthSync />
      <Layout>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/shop" element={<ShopPage />} />
          <Route path="/product/:slug" element={<ProductDetailPage />} />
          <Route path="/repair" element={<RepairPage />} />
          <Route path="/support" element={<SupportPage />} />
          <Route path="/cart" element={<CartPage />} />
          <Route path="/wishlist" element={<WishlistPage />} />
          <Route path="/login" element={<LoginPage />} />
          <Route path="/account" element={<AccountPage />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="*" element={<HomePage />} />
        </Routes>
      </Layout>
    </BrowserRouter>
  )
}

export default App
