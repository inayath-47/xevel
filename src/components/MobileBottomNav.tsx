import React from 'react'
import { Link, useLocation } from 'react-router-dom'
import { Home, ShoppingBag, Wrench, User, ShoppingCart } from 'lucide-react'
import { useXevelStore } from '../store/useXevelStore'

export const MobileBottomNav: React.FC = () => {
  const location = useLocation()
  const cartCount = useXevelStore((s) =>
    s.cart.reduce((sum, item) => sum + item.quantity, 0)
  )
  const isLoggedIn = useXevelStore((s) => s.isLoggedIn)

  const tabs = [
    { label: 'Home', to: '/', icon: Home, match: (p: string) => p === '/' },
    {
      label: 'Shop',
      to: '/shop',
      icon: ShoppingBag,
      match: (p: string) => p.startsWith('/shop') || p.startsWith('/product'),
    },
    {
      label: 'Repair',
      to: '/repair',
      icon: Wrench,
      match: (p: string) => p.startsWith('/repair'),
    },
    {
      label: 'Account',
      to: isLoggedIn ? '/account' : '/login',
      icon: User,
      match: (p: string) => p.startsWith('/account') || p.startsWith('/login'),
    },
    {
      label: 'Cart',
      to: '/cart',
      icon: ShoppingCart,
      match: (p: string) => p.startsWith('/cart'),
      badge: cartCount,
    },
  ]

  return (
    <nav
      className="fixed bottom-0 left-0 right-0 z-40 border-t border-[#1E293B] bg-[#040812]/95 backdrop-blur-lg lg:hidden"
      aria-label="Mobile bottom navigation"
    >
      <div className="grid grid-cols-5 items-center px-2 py-1.5">
        {tabs.map((tab) => {
          const Icon = tab.icon
          const active = tab.match(location.pathname)
          return (
            <Link
              key={tab.label}
              to={tab.to}
              className={`relative flex flex-col items-center justify-center rounded-xl py-1.5 text-[11px] font-medium transition ${
                active
                  ? 'bg-[#0070F3] text-white shadow-[0_0_14px_rgba(0,112,243,0.45)]'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              <div className="relative">
                <Icon className="h-4 w-4" />
                {tab.badge !== undefined && tab.badge > 0 && (
                  <span
                    className={`absolute -right-2.5 -top-1.5 flex h-4 min-w-[16px] items-center justify-center rounded-full px-1 text-[9px] font-bold ${
                      active ? 'bg-white text-[#0070F3]' : 'bg-[#0070F3] text-white'
                    }`}
                  >
                    {tab.badge}
                  </span>
                )}
              </div>
              <span className="mt-0.5">{tab.label}</span>
            </Link>
          )
        })}
      </div>
    </nav>
  )
}
