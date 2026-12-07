import React, { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import {
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  PlugZap,
  Cable,
  Headphones,
  BatteryCharging,
  Smartphone,
  Cpu,
} from 'lucide-react'
import { PRODUCTS, PRODUCT_CATEGORIES } from '../data/products'
import { ProductCard } from '../components/ProductCard'
import { TrustStrip } from '../components/TrustStrip'

const HERO_SLIDES = [
  {
    overline: 'CHARGERS • CABLES • POWER BANKS',
    titlePrefix: 'Power Your Devices with ',
    titleAccent: 'XEVEL',
    subtitle: 'Reliable, Fast & Safe Charging Solutions for Your Everyday Devices.',
    primaryCta: { label: 'Shop Now', to: '/shop' },
    secondaryCta: { label: 'Explore Collection', to: '/shop?sort=best-selling' },
    image: '/images/hero-showcase.jpg',
  },
  {
    overline: 'RAJAHMUNDRY REPAIR LAB • 90 DAYS WARRANTY',
    titlePrefix: 'Expert Smartphone ',
    titleAccent: 'Repairs',
    subtitle:
      'Screen, Battery, Charging Port & Chip-Level Motherboard Service by Certified Technicians.',
    primaryCta: { label: 'Book a Repair', to: '/repair' },
    secondaryCta: { label: 'Repair Prices', to: '/repair#repair-prices' },
    image: '/images/repair-technician.jpg',
  },
  {
    overline: 'AUDIO • MAGSAFE • PROTECTION',
    titlePrefix: 'Upgrade Every ',
    titleAccent: 'Carry',
    subtitle:
      'True Wireless Stereo Earbuds, Shockproof MagSafe Cases & Magnetic Stands.',
    primaryCta: { label: 'Shop Accessories', to: '/shop?category=Mobile%20Accessories' },
    secondaryCta: { label: 'View All Products', to: '/shop' },
    image: '/images/hero-showcase.jpg',
  },
]

const CATEGORY_ICONS = [
  PlugZap,
  Cable,
  Headphones,
  BatteryCharging,
  Smartphone,
  Cpu,
]

export const HomePage: React.FC = () => {
  const [slideIdx, setSlideIdx] = useState(0)

  useEffect(() => {
    const timer = setInterval(() => {
      setSlideIdx((prev) => (prev + 1) % HERO_SLIDES.length)
    }, 6500)
    return () => clearInterval(timer)
  }, [])

  const slide = HERO_SLIDES[slideIdx]
  const featuredProducts = PRODUCTS.filter((p) => p.featured).slice(0, 6)

  return (
    <div className="pb-14 space-y-10 sm:space-y-12">
      {/* Hero Banner */}
      <section className="relative overflow-hidden border-b border-[#1E293B] xevel-hero-glow">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 py-10 sm:py-14 lg:py-16">
          <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
            {/* Left Copy */}
            <div className="lg:col-span-6 space-y-5 z-10">
              <p className="text-[11px] sm:text-xs font-semibold uppercase tracking-[0.22em] text-slate-300">
                {slide.overline}
              </p>
              <h1
                className="text-3xl sm:text-5xl lg:text-[52px] font-extrabold tracking-tight text-white leading-[1.08]"
                style={{ fontFamily: 'var(--font-display)' }}
              >
                {slide.titlePrefix}
                <span className="text-[#0070F3]">{slide.titleAccent}</span>
              </h1>
              <p className="max-w-lg text-sm sm:text-base text-slate-300 leading-relaxed">
                {slide.subtitle}
              </p>

              <div className="flex flex-wrap items-center gap-3 pt-1">
                <Link
                  to={slide.primaryCta.to}
                  className="inline-flex items-center gap-2 rounded-full bg-[#0070F3] px-6 py-3 text-sm font-semibold text-white transition hover:bg-[#005BB5] xevel-blue-glow-btn"
                >
                  <span>{slide.primaryCta.label}</span>
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <Link
                  to={slide.secondaryCta.to}
                  className="inline-flex items-center gap-2 rounded-full border border-[#334155] bg-[#0B1221]/80 px-6 py-3 text-sm font-semibold text-white transition hover:border-[#0070F3] hover:bg-[#0B1221]"
                >
                  <span>{slide.secondaryCta.label}</span>
                </Link>
              </div>
            </div>

            {/* Right Visual */}
            <div className="lg:col-span-6 relative">
              <div className="relative mx-auto overflow-hidden rounded-2xl border border-[#1E293B]/80 bg-[#040812] shadow-[0_0_60px_rgba(0,112,243,0.22)]">
                <img
                  src={slide.image}
                  alt={slide.titleAccent}
                  className="h-60 sm:h-80 lg:h-[360px] w-full object-cover object-center transition duration-500"
                />
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#040812]/60 via-transparent to-transparent" />
              </div>
            </div>
          </div>

          {/* Carousel Controls */}
          <div className="mt-6 flex items-center justify-center gap-4">
            <button
              type="button"
              onClick={() =>
                setSlideIdx(
                  (prev) => (prev - 1 + HERO_SLIDES.length) % HERO_SLIDES.length
                )
              }
              className="flex h-8 w-8 items-center justify-center rounded-full border border-[#1E293B] bg-[#0B1221] text-slate-300 hover:border-[#0070F3] hover:text-white transition"
              aria-label="Previous slide"
            >
              <ChevronLeft className="h-4 w-4" />
            </button>
            <div className="flex items-center gap-2">
              {HERO_SLIDES.map((_, idx) => (
                <button
                  key={idx}
                  type="button"
                  onClick={() => setSlideIdx(idx)}
                  aria-label={`Go to slide ${idx + 1}`}
                  className={`h-2 rounded-full transition-all ${
                    idx === slideIdx
                      ? 'w-6 bg-[#0070F3]'
                      : 'w-2 bg-slate-600 hover:bg-slate-400'
                  }`}
                />
              ))}
            </div>
            <button
              type="button"
              onClick={() => setSlideIdx((prev) => (prev + 1) % HERO_SLIDES.length)}
              className="flex h-8 w-8 items-center justify-center rounded-full border border-[#1E293B] bg-[#0B1221] text-slate-300 hover:border-[#0070F3] hover:text-white transition"
              aria-label="Next slide"
            >
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      </section>

      <div className="mx-auto max-w-7xl px-4 sm:px-6 space-y-10 sm:space-y-12">
        {/* Category Icon Strip */}
        <section aria-label="Product Categories">
          <div className="grid grid-cols-3 gap-2.5 sm:grid-cols-6 sm:gap-4">
            {PRODUCT_CATEGORIES.map((cat, idx) => {
              const Icon = CATEGORY_ICONS[idx % CATEGORY_ICONS.length]
              return (
                <Link
                  key={cat.name}
                  to={`/shop?category=${encodeURIComponent(cat.name)}`}
                  className="group flex flex-col items-center justify-center rounded-xl border border-[#1E293B] bg-[#0B1221] px-3 py-4 text-center transition hover:border-[#0070F3] hover:bg-[#0F172A] hover:shadow-[0_0_24px_rgba(0,112,243,0.18)]"
                >
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-[#1E293B] bg-[#040812] text-[#3898FF] transition group-hover:border-[#0070F3]/60 group-hover:text-white group-hover:bg-[#0070F3]/20">
                    <Icon className="h-5 w-5" />
                  </div>
                  <span className="mt-2.5 text-[11px] sm:text-xs font-medium text-slate-200 group-hover:text-white leading-tight">
                    {cat.name}
                  </span>
                </Link>
              )
            })}
          </div>
        </section>

        {/* 3-Column Promo Bento Grid */}
        <section aria-label="Featured Collections">
          <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
            {/* Card 1 */}
            <div className="group relative overflow-hidden rounded-2xl border border-[#1E293B] bg-gradient-to-br from-[#0E172A] via-[#0B1221] to-[#040812] p-5 min-h-[170px] flex flex-col justify-between transition hover:border-[#0070F3]/70">
              <img
                src="/images/products/earbuds.jpg"
                alt="Mobile Accessories"
                className="pointer-events-none absolute -right-4 -bottom-4 h-36 w-36 rounded-full object-cover opacity-20 mix-blend-lighten transition group-hover:scale-110"
              />
              <div className="relative z-10">
                <h2 className="text-lg font-bold text-white">Mobile Accessories</h2>
                <p className="mt-1 text-xs text-slate-300">Protect • Style • Enhance</p>
              </div>
              <div className="relative z-10 pt-4">
                <Link
                  to="/shop?category=Mobile%20Accessories"
                  className="inline-flex items-center gap-1.5 rounded-full bg-[#0070F3] px-4 py-2 text-xs font-semibold text-white transition hover:bg-[#005BB5]"
                >
                  <span>Shop Accessories</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </div>
            </div>

            {/* Card 2 */}
            <div className="group relative overflow-hidden rounded-2xl border border-[#1E293B] bg-gradient-to-br from-[#091A3A] via-[#0B1221] to-[#040812] p-5 min-h-[170px] flex flex-col justify-between transition hover:border-[#0070F3]/70">
              <img
                src="/images/hero-showcase.jpg"
                alt="Fast Charging Setup"
                className="pointer-events-none absolute right-0 top-0 h-full w-1/2 object-cover opacity-35 transition group-hover:scale-105"
              />
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#0B1221] via-[#0B1221]/85 to-transparent" />
              <div className="relative z-10">
                <h2 className="text-lg font-bold text-white">Fast Charging Setup</h2>
                <p className="mt-1 text-xs text-slate-300">Charge Faster, Stay Ready</p>
              </div>
              <div className="relative z-10 pt-4">
                <Link
                  to="/shop?category=Chargers%20%26%20Adapters"
                  className="inline-flex items-center gap-1.5 rounded-full bg-[#0070F3] px-4 py-2 text-xs font-semibold text-white transition hover:bg-[#005BB5]"
                >
                  <span>Shop Chargers</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </div>
            </div>

            {/* Card 3 */}
            <div className="group relative overflow-hidden rounded-2xl border border-[#1E293B] bg-gradient-to-br from-[#0E172A] via-[#0B1221] to-[#040812] p-5 min-h-[170px] flex flex-col justify-between transition hover:border-[#0070F3]/70">
              <img
                src="/images/repair-technician.jpg"
                alt="Device Repair Service"
                className="pointer-events-none absolute right-0 top-0 h-full w-1/2 object-cover opacity-35 transition group-hover:scale-105"
              />
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#0B1221] via-[#0B1221]/85 to-transparent" />
              <div className="relative z-10">
                <h2 className="text-lg font-bold text-white">Device Repair Service</h2>
                <p className="mt-1 text-xs text-slate-300">
                  Screen • Battery • Board • More
                </p>
              </div>
              <div className="relative z-10 pt-4">
                <Link
                  to="/repair"
                  className="inline-flex items-center gap-1.5 rounded-full bg-[#0070F3] px-4 py-2 text-xs font-semibold text-white transition hover:bg-[#005BB5]"
                >
                  <span>Book a Repair</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* Featured Products Grid */}
        <section aria-label="Featured Products">
          <div className="mb-5 flex items-center justify-between">
            <h2
              className="text-xl sm:text-2xl font-bold text-white"
              style={{ fontFamily: 'var(--font-display)' }}
            >
              Featured Products
            </h2>
            <Link
              to="/shop"
              className="inline-flex items-center gap-1 text-xs sm:text-sm font-medium text-slate-300 hover:text-[#3898FF] transition"
            >
              <span>View All Products</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>

          <div className="grid grid-cols-2 gap-3.5 sm:grid-cols-3 lg:grid-cols-6">
            {featuredProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </section>

        {/* Trust Badges Strip */}
        <TrustStrip variant="home" />

        {/* Need a Device Repair? CTA Banner */}
        <section className="relative overflow-hidden rounded-2xl border border-[#1E293B] bg-[#0B1221]">
          <div className="grid grid-cols-1 items-center lg:grid-cols-12">
            <div className="relative h-44 sm:h-52 lg:col-span-4 lg:h-full">
              <img
                src="/images/repair-technician.jpg"
                alt="XEVEL Technician Repair"
                className="h-full w-full object-cover"
              />
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t lg:bg-gradient-to-r from-transparent via-[#0B1221]/50 to-[#0B1221]" />
            </div>

            <div className="lg:col-span-8 flex flex-col md:flex-row md:items-center justify-between gap-5 p-6 sm:p-8">
              <div>
                <h2
                  className="text-xl sm:text-2xl font-bold text-white"
                  style={{ fontFamily: 'var(--font-display)' }}
                >
                  Need a Device Repair?
                </h2>
                <p className="mt-1 text-xs sm:text-sm text-slate-300">
                  Display, Battery, Charging Port, Camera, Motherboard & More.
                </p>
              </div>
              <div className="flex flex-wrap items-center gap-3 shrink-0">
                <Link
                  to="/repair"
                  className="inline-flex items-center gap-2 rounded-full bg-[#0070F3] px-5 py-2.5 text-xs sm:text-sm font-semibold text-white transition hover:bg-[#005BB5] xevel-blue-glow-btn"
                >
                  <span>Book a Repair</span>
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <Link
                  to="/repair#repair-prices"
                  className="inline-flex items-center gap-2 rounded-full border border-[#334155] bg-[#040812] px-5 py-2.5 text-xs sm:text-sm font-semibold text-white transition hover:border-[#0070F3]"
                >
                  <span>View Repair Prices</span>
                </Link>
              </div>
            </div>
          </div>
        </section>
      </div>
    </div>
  )
}
