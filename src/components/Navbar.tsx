import React, { useState, useRef, useEffect, useMemo } from 'react'
import { Link, useLocation, useNavigate, useSearchParams } from 'react-router-dom'
import {
  Search,
  Heart,
  User,
  ShoppingCart,
  ChevronDown,
  Menu,
  X,
  Wrench,
  ShoppingBag,
  HelpCircle,
  Info,
  Home,
  ArrowRight,
} from 'lucide-react'
import { XevelLogo } from './XevelLogo'
import { useXevelStore } from '../store/useXevelStore'
import { PRODUCTS, PRODUCT_CATEGORIES } from '../data/products'
import { REPAIR_TYPES } from '../data/repairs'

export const Navbar: React.FC = () => {
  const location = useLocation()
  const navigate = useNavigate()
  const [searchParams] = useSearchParams()

  const cart = useXevelStore((s) => s.cart)
  const wishlist = useXevelStore((s) => s.wishlist)
  const isLoggedIn = useXevelStore((s) => s.isLoggedIn)
  const searchQuery = useXevelStore((s) => s.searchQuery)
  const setSearchQuery = useXevelStore((s) => s.setSearchQuery)

  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [openDropdown, setOpenDropdown] = useState<string | null>(null)
  const [searchFocused, setSearchFocused] = useState(false)
  const [prevRouteKey, setPrevRouteKey] = useState(
    `${location.pathname}${location.search}`
  )

  const routeKey = `${location.pathname}${location.search}`
  if (routeKey !== prevRouteKey) {
    setPrevRouteKey(routeKey)
    setSearchFocused(false)
    setOpenDropdown(null)
  }

  const desktopSearchRef = useRef<HTMLDivElement | null>(null)
  const mobileSearchRef = useRef<HTMLDivElement | null>(null)

  const cartCount = cart.reduce((sum, i) => sum + i.quantity, 0)
  const wishlistCount = wishlist.length

  const isActive = (path: string) => {
    if (path === '/') return location.pathname === '/'
    return location.pathname.startsWith(path)
  }

  const isCollectionsActive =
    location.pathname === '/shop' && searchParams.get('sort') === 'best-selling'
  const isShopActive =
    (location.pathname.startsWith('/shop') && !isCollectionsActive) ||
    location.pathname.startsWith('/product')

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      const target = e.target as Node
      const insideDesktop = desktopSearchRef.current?.contains(target)
      const insideMobile = mobileSearchRef.current?.contains(target)
      if (!insideDesktop && !insideMobile) {
        setSearchFocused(false)
      }
    }
    document.addEventListener('mousedown', handleClickOutside)
    return () => document.removeEventListener('mousedown', handleClickOutside)
  }, [])

  const trimmedQuery = searchQuery.trim().toLowerCase()

  const matchingProducts = useMemo(() => {
    if (!trimmedQuery) return []
    return PRODUCTS.filter((p) => {
      const hay = `${p.name} ${p.subtitle} ${p.category} ${p.brand}`.toLowerCase()
      return hay.includes(trimmedQuery)
    }).slice(0, 5)
  }, [trimmedQuery])

  const matchingRepairs = useMemo(() => {
    if (!trimmedQuery) return []
    return REPAIR_TYPES.filter((r) => {
      const hay = `${r.name} ${r.shortLabel} ${r.description}`.toLowerCase()
      return hay.includes(trimmedQuery)
    }).slice(0, 3)
  }, [trimmedQuery])

  const showSuggestions = searchFocused && trimmedQuery.length > 0

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    const q = searchQuery.trim()
    setSearchFocused(false)
    navigate(q ? `/shop?q=${encodeURIComponent(q)}` : '/shop')
    setMobileMenuOpen(false)
  }

  const navPillClass = (active: boolean) =>
    `inline-flex items-center gap-1 rounded-full px-3.5 py-1.5 text-sm font-medium transition-all whitespace-nowrap ${
      active
        ? 'bg-[#0070F3] text-white shadow-[0_0_16px_rgba(0,112,243,0.45)]'
        : 'text-slate-300 hover:text-white hover:bg-white/5'
    }`

  const AutocompleteDropdown = (
    <div className="absolute left-0 right-0 top-full mt-2 z-50 overflow-hidden rounded-2xl border border-[#1E293B] bg-[#0B1221] shadow-[0_18px_45px_rgba(0,0,0,0.75)]">
      {matchingProducts.length === 0 && matchingRepairs.length === 0 ? (
        <div className="px-4 py-4 text-center text-xs text-slate-400">
          No matches for “{searchQuery.trim()}”. Press Enter to view shop.
        </div>
      ) : (
        <div className="max-h-80 overflow-y-auto divide-y divide-[#1E293B]">
          {matchingProducts.length > 0 && (
            <div className="p-2">
              <p className="px-2.5 py-1 text-[10px] font-semibold uppercase tracking-wider text-slate-400">
                Products
              </p>
              {matchingProducts.map((product) => (
                <Link
                  key={product.id}
                  to={`/product/${product.slug}`}
                  onClick={() => setSearchFocused(false)}
                  className="flex items-center justify-between gap-3 rounded-xl px-2.5 py-2 transition hover:bg-[#0070F3]/15"
                >
                  <div className="flex items-center gap-2.5 min-w-0">
                    <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-white p-1">
                      <img
                        src={product.image}
                        alt={product.name}
                        className="max-h-full w-auto object-contain"
                      />
                    </div>
                    <div className="min-w-0">
                      <div className="truncate text-xs font-semibold text-white">
                        {product.name}
                      </div>
                      <div className="truncate text-[11px] text-[#3898FF]">
                        {product.subtitle}
                      </div>
                    </div>
                  </div>
                  <span className="shrink-0 text-xs font-bold text-white">
                    ₹{product.price.toLocaleString('en-IN')}
                  </span>
                </Link>
              ))}
            </div>
          )}

          {matchingRepairs.length > 0 && (
            <div className="p-2">
              <p className="px-2.5 py-1 text-[10px] font-semibold uppercase tracking-wider text-slate-400">
                Repair Services
              </p>
              {matchingRepairs.map((repair) => (
                <Link
                  key={repair.id}
                  to={`/repair?service=${encodeURIComponent(repair.name)}`}
                  onClick={() => setSearchFocused(false)}
                  className="flex items-center justify-between gap-2 rounded-xl px-2.5 py-2 transition hover:bg-[#0070F3]/15"
                >
                  <div className="flex items-center gap-2.5 min-w-0">
                    <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-[#1E293B] bg-[#040812] text-[#3898FF]">
                      <Wrench className="h-4 w-4" />
                    </div>
                    <div className="min-w-0">
                      <div className="truncate text-xs font-semibold text-white">
                        {repair.name}
                      </div>
                      <div className="text-[11px] text-slate-400">
                        {repair.turnaround}
                      </div>
                    </div>
                  </div>
                  <span className="shrink-0 text-xs font-semibold text-[#3898FF]">
                    From ₹{repair.basePrice.toLocaleString('en-IN')}
                  </span>
                </Link>
              ))}
            </div>
          )}

          <button
            type="button"
            onClick={() => {
              const q = searchQuery.trim()
              setSearchFocused(false)
              navigate(`/shop?q=${encodeURIComponent(q)}`)
            }}
            className="flex w-full items-center justify-center gap-1.5 bg-[#040812]/80 px-3 py-2.5 text-xs font-semibold text-[#3898FF] hover:bg-[#0070F3] hover:text-white transition cursor-pointer"
          >
            <span>See all results for “{searchQuery.trim()}”</span>
            <ArrowRight className="h-3.5 w-3.5" />
          </button>
        </div>
      )}
    </div>
  )

  return (
    <header className="sticky top-0 z-40 border-b border-[#1E293B] bg-[#040812]/95 backdrop-blur-md">
      {/* Desktop Navbar */}
      <div className="mx-auto hidden lg:flex max-w-7xl items-center justify-between gap-4 px-6 py-3.5">
        <div className="flex items-center gap-6 xl:gap-7">
          <Link to="/" className="shrink-0 focus:outline-none">
            <XevelLogo size="md" />
          </Link>

          <nav className="flex items-center gap-1" aria-label="Main navigation">
            <Link to="/" className={navPillClass(location.pathname === '/')}>
              Home
            </Link>

            {/* Shop Dropdown */}
            <div
              className="relative"
              onMouseEnter={() => setOpenDropdown('shop')}
              onMouseLeave={() => setOpenDropdown(null)}
            >
              <Link to="/shop" className={navPillClass(isShopActive)}>
                <span>Shop</span>
                <ChevronDown className="h-3.5 w-3.5 opacity-80" />
              </Link>
              {openDropdown === 'shop' && (
                <div className="absolute left-0 top-full pt-2 w-60 z-50">
                  <div className="rounded-xl border border-[#1E293B] bg-[#0B1221] p-2 shadow-2xl">
                    <Link
                      to="/shop"
                      onClick={() => setOpenDropdown(null)}
                      className="block rounded-lg px-3 py-2 text-sm font-medium text-white hover:bg-[#0070F3]/15 hover:text-[#3898FF]"
                    >
                      All Products
                    </Link>
                    {PRODUCT_CATEGORIES.map((cat) => (
                      <Link
                        key={cat.name}
                        to={`/shop?category=${encodeURIComponent(cat.name)}`}
                        onClick={() => setOpenDropdown(null)}
                        className="flex items-center justify-between rounded-lg px-3 py-2 text-sm text-slate-300 hover:bg-[#0070F3]/15 hover:text-white"
                      >
                        <span>{cat.name}</span>
                        <span className="text-xs text-slate-500">{cat.count}</span>
                      </Link>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* Device Repair Dropdown */}
            <div
              className="relative"
              onMouseEnter={() => setOpenDropdown('repair')}
              onMouseLeave={() => setOpenDropdown(null)}
            >
              <Link to="/repair" className={navPillClass(isActive('/repair'))}>
                <span>Device Repair</span>
                <ChevronDown className="h-3.5 w-3.5 opacity-80" />
              </Link>
              {openDropdown === 'repair' && (
                <div className="absolute left-0 top-full pt-2 w-56 z-50">
                  <div className="rounded-xl border border-[#1E293B] bg-[#0B1221] p-2 shadow-2xl">
                    <Link
                      to="/repair"
                      onClick={() => setOpenDropdown(null)}
                      className="block rounded-lg px-3 py-2 text-sm text-slate-200 hover:bg-[#0070F3]/15 hover:text-white"
                    >
                      Book a Repair
                    </Link>
                    <Link
                      to="/repair#repair-prices"
                      onClick={() => setOpenDropdown(null)}
                      className="block rounded-lg px-3 py-2 text-sm text-slate-200 hover:bg-[#0070F3]/15 hover:text-white"
                    >
                      Repair Price List
                    </Link>
                    <Link
                      to="/repair?mode=mail-in"
                      onClick={() => setOpenDropdown(null)}
                      className="block rounded-lg px-3 py-2 text-sm text-slate-200 hover:bg-[#0070F3]/15 hover:text-white"
                    >
                      Mail-in Repair
                    </Link>
                    <Link
                      to="/repair?mode=walk-in"
                      onClick={() => setOpenDropdown(null)}
                      className="block rounded-lg px-3 py-2 text-sm text-slate-200 hover:bg-[#0070F3]/15 hover:text-white"
                    >
                      Walk-in Service (Rajahmundry)
                    </Link>
                  </div>
                </div>
              )}
            </div>

            {/* Collections Dropdown */}
            <div
              className="relative"
              onMouseEnter={() => setOpenDropdown('collections')}
              onMouseLeave={() => setOpenDropdown(null)}
            >
              <Link
                to="/shop?sort=best-selling"
                className={navPillClass(isCollectionsActive)}
              >
                <span>Collections</span>
                <ChevronDown className="h-3.5 w-3.5 opacity-80" />
              </Link>
              {openDropdown === 'collections' && (
                <div className="absolute left-0 top-full pt-2 w-56 z-50">
                  <div className="rounded-xl border border-[#1E293B] bg-[#0B1221] p-2 shadow-2xl">
                    <Link
                      to="/shop?category=Chargers%20%26%20Adapters"
                      onClick={() => setOpenDropdown(null)}
                      className="block rounded-lg px-3 py-2 text-sm text-slate-200 hover:bg-[#0070F3]/15 hover:text-white"
                    >
                      Fast Charging Setup
                    </Link>
                    <Link
                      to="/shop?category=Audio%20(Earphones)"
                      onClick={() => setOpenDropdown(null)}
                      className="block rounded-lg px-3 py-2 text-sm text-slate-200 hover:bg-[#0070F3]/15 hover:text-white"
                    >
                      Audio & Wireless
                    </Link>
                    <Link
                      to="/shop?category=Mobile%20Accessories"
                      onClick={() => setOpenDropdown(null)}
                      className="block rounded-lg px-3 py-2 text-sm text-slate-200 hover:bg-[#0070F3]/15 hover:text-white"
                    >
                      MagSafe & Protection
                    </Link>
                    <Link
                      to="/shop?category=Repair%20Parts"
                      onClick={() => setOpenDropdown(null)}
                      className="block rounded-lg px-3 py-2 text-sm text-slate-200 hover:bg-[#0070F3]/15 hover:text-white"
                    >
                      OEM Repair Parts
                    </Link>
                  </div>
                </div>
              )}
            </div>

            {/* Support Dropdown */}
            <div
              className="relative"
              onMouseEnter={() => setOpenDropdown('support')}
              onMouseLeave={() => setOpenDropdown(null)}
            >
              <Link
                to="/support"
                className={navPillClass(
                  isActive('/support') || isActive('/about')
                )}
              >
                <span>Support</span>
                <ChevronDown className="h-3.5 w-3.5 opacity-80" />
              </Link>
              {openDropdown === 'support' && (
                <div className="absolute left-0 top-full pt-2 w-48 z-50">
                  <div className="rounded-xl border border-[#1E293B] bg-[#0B1221] p-2 shadow-2xl">
                    <Link
                      to="/support"
                      onClick={() => setOpenDropdown(null)}
                      className="block rounded-lg px-3 py-2 text-sm text-slate-200 hover:bg-[#0070F3]/15 hover:text-white"
                    >
                      Support Center
                    </Link>
                    <Link
                      to="/about"
                      onClick={() => setOpenDropdown(null)}
                      className="block rounded-lg px-3 py-2 text-sm text-slate-200 hover:bg-[#0070F3]/15 hover:text-white"
                    >
                      About XEVEL
                    </Link>
                    <Link
                      to="/support#faqs"
                      onClick={() => setOpenDropdown(null)}
                      className="block rounded-lg px-3 py-2 text-sm text-slate-200 hover:bg-[#0070F3]/15 hover:text-white"
                    >
                      FAQs & Warranty
                    </Link>
                  </div>
                </div>
              )}
            </div>
          </nav>
        </div>

        {/* Right: Pill Search + Icons */}
        <div className="flex items-center gap-3">
          <div ref={desktopSearchRef} className="relative w-60 xl:w-72">
            <form onSubmit={handleSearchSubmit} className="relative">
              <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
              <input
                type="text"
                value={searchQuery}
                onFocus={() => setSearchFocused(true)}
                onKeyDown={(e) => {
                  if (e.key === 'Escape') setSearchFocused(false)
                }}
                onChange={(e) => {
                  setSearchQuery(e.target.value)
                  setSearchFocused(true)
                }}
                placeholder="Search for accessories, repairs..."
                className="w-full rounded-full border border-[#1E293B] bg-[#0B1221] py-2 pl-10 pr-8 text-xs text-white placeholder-slate-400 transition focus:border-[#0070F3] focus:outline-none focus:ring-1 focus:ring-[#0070F3]"
                aria-label="Search accessories and repairs"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery('')}
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-white"
                  aria-label="Clear search"
                >
                  <X className="h-3.5 w-3.5" />
                </button>
              )}
            </form>
            {showSuggestions && AutocompleteDropdown}
          </div>

          <Link
            to="/wishlist"
            className={`relative rounded-full p-2 transition hover:bg-white/5 ${
              isActive('/wishlist')
                ? 'text-[#0070F3] bg-[#0070F3]/10'
                : 'text-slate-300 hover:text-white'
            }`}
            aria-label="Wishlist"
          >
            <Heart className="h-5 w-5" />
            {wishlistCount > 0 && (
              <span className="absolute -right-0.5 -top-0.5 flex h-4 min-w-[16px] items-center justify-center rounded-full bg-[#0070F3] px-1 text-[10px] font-bold text-white">
                {wishlistCount}
              </span>
            )}
          </Link>

          <Link
            to={isLoggedIn ? '/account' : '/login'}
            className={`relative rounded-full p-2 transition hover:bg-white/5 ${
              isActive('/account') || isActive('/login')
                ? 'text-[#0070F3] bg-[#0070F3]/10'
                : 'text-slate-300 hover:text-white'
            }`}
            aria-label="Account"
          >
            <User className="h-5 w-5" />
          </Link>

          <Link
            to="/cart"
            className={`relative rounded-full p-2 transition hover:bg-white/5 ${
              isActive('/cart')
                ? 'text-[#0070F3] bg-[#0070F3]/10'
                : 'text-slate-300 hover:text-white'
            }`}
            aria-label="Shopping Cart"
          >
            <ShoppingCart className="h-5 w-5" />
            <span className="absolute -right-0.5 -top-0.5 flex h-4 min-w-[16px] items-center justify-center rounded-full bg-[#0070F3] px-1 text-[10px] font-bold text-white">
              {cartCount}
            </span>
          </Link>
        </div>
      </div>

      {/* Mobile Header */}
      <div className="lg:hidden px-4 pt-3 pb-3 space-y-2.5">
        <div className="flex items-center justify-between">
          <button
            type="button"
            onClick={() => setMobileMenuOpen(true)}
            className="rounded-lg p-1.5 text-slate-200 hover:bg-white/10"
            aria-label="Open menu"
          >
            <Menu className="h-6 w-6" />
          </button>

          <Link to="/" className="focus:outline-none">
            <XevelLogo size="sm" />
          </Link>

          <div className="flex items-center gap-2">
            <Link
              to="/wishlist"
              className={`relative rounded-full p-1.5 ${
                isActive('/wishlist') ? 'text-[#0070F3]' : 'text-slate-200'
              }`}
              aria-label="Wishlist"
            >
              <Heart className="h-5 w-5" />
              {wishlistCount > 0 && (
                <span className="absolute -right-0.5 -top-0.5 flex h-4 min-w-[16px] items-center justify-center rounded-full bg-[#0070F3] px-1 text-[10px] font-bold text-white">
                  {wishlistCount}
                </span>
              )}
            </Link>
            <Link
              to="/cart"
              className={`relative rounded-full p-1.5 ${
                isActive('/cart') ? 'text-[#0070F3]' : 'text-slate-200'
              }`}
              aria-label="Cart"
            >
              <ShoppingCart className="h-5 w-5" />
              <span className="absolute -right-0.5 -top-0.5 flex h-4 min-w-[16px] items-center justify-center rounded-full bg-[#0070F3] px-1 text-[10px] font-bold text-white">
                {cartCount}
              </span>
            </Link>
          </div>
        </div>

        <div ref={mobileSearchRef} className="relative">
          <form onSubmit={handleSearchSubmit} className="relative">
            <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
            <input
              type="text"
              value={searchQuery}
              onFocus={() => setSearchFocused(true)}
              onKeyDown={(e) => {
                if (e.key === 'Escape') setSearchFocused(false)
              }}
              onChange={(e) => {
                setSearchQuery(e.target.value)
                setSearchFocused(true)
              }}
              placeholder="Search for accessories, repairs..."
              className="w-full rounded-full border border-[#1E293B] bg-[#0B1221] py-2 pl-10 pr-8 text-xs text-white placeholder-slate-400 focus:border-[#0070F3] focus:outline-none"
              aria-label="Search accessories and repairs"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery('')}
                className="absolute right-2.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-white"
                aria-label="Clear search"
              >
                <X className="h-3.5 w-3.5" />
              </button>
            )}
          </form>
          {showSuggestions && AutocompleteDropdown}
        </div>
      </div>

      {/* Mobile Slide-out Drawer */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 z-50 lg:hidden">
          <div
            className="fixed inset-0 bg-black/75 backdrop-blur-sm"
            onClick={() => setMobileMenuOpen(false)}
          />
          <aside className="fixed left-0 top-0 bottom-0 w-72 border-r border-[#1E293B] bg-[#040812] p-5 flex flex-col justify-between overflow-y-auto">
            <div>
              <div className="flex items-center justify-between pb-5 border-b border-[#1E293B]">
                <XevelLogo size="sm" />
                <button
                  type="button"
                  onClick={() => setMobileMenuOpen(false)}
                  className="rounded-lg p-1.5 text-slate-400 hover:text-white"
                  aria-label="Close menu"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>

              <nav className="mt-5 space-y-1.5">
                {[
                  { label: 'Home', to: '/', icon: Home },
                  { label: 'Shop All Products', to: '/shop', icon: ShoppingBag },
                  { label: 'Device Repair Service', to: '/repair', icon: Wrench },
                  { label: 'My Wishlist', to: '/wishlist', icon: Heart },
                  { label: 'Support Center', to: '/support', icon: HelpCircle },
                  { label: 'About XEVEL', to: '/about', icon: Info },
                  {
                    label: isLoggedIn ? 'My Account' : 'Login / Register',
                    to: isLoggedIn ? '/account' : '/login',
                    icon: User,
                  },
                ].map((item) => {
                  const Icon = item.icon
                  return (
                    <Link
                      key={item.to}
                      to={item.to}
                      onClick={() => setMobileMenuOpen(false)}
                      className={`flex items-center gap-3 rounded-xl px-3.5 py-2.5 text-sm font-medium transition ${
                        isActive(item.to)
                          ? 'bg-[#0070F3] text-white'
                          : 'text-slate-300 hover:bg-[#0B1221] hover:text-white'
                      }`}
                    >
                      <Icon className="h-4 w-4" />
                      <span>{item.label}</span>
                    </Link>
                  )
                })}
              </nav>

              <div className="mt-6 pt-5 border-t border-[#1E293B]">
                <p className="px-2 text-xs font-semibold uppercase tracking-wider text-slate-400">
                  Categories
                </p>
                <div className="mt-2 space-y-1">
                  {PRODUCT_CATEGORIES.map((cat) => (
                    <Link
                      key={cat.name}
                      to={`/shop?category=${encodeURIComponent(cat.name)}`}
                      onClick={() => setMobileMenuOpen(false)}
                      className="flex items-center justify-between rounded-lg px-2 py-1.5 text-sm text-slate-300 hover:text-white"
                    >
                      <span>{cat.name}</span>
                      <span className="text-xs text-slate-500">{cat.count}</span>
                    </Link>
                  ))}
                </div>
              </div>
            </div>

            <div className="pt-4 border-t border-[#1E293B] text-xs text-slate-400">
              Rajahmundry Store & Repair Lab
              <div className="text-slate-200 font-medium mt-0.5">+91 91234 56789</div>
            </div>
          </aside>
        </div>
      )}
    </header>
  )
}
