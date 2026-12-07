import React, { useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import { XevelLogo } from './XevelLogo'
import { useXevelStore } from '../store/useXevelStore'

export const Footer: React.FC = () => {
  const [email, setEmail] = useState('')
  const addToast = useXevelStore((s) => s.addToast)

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault()
    if (!email.trim()) return
    addToast('Subscribed to XEVEL product & repair updates!')
    setEmail('')
  }

  return (
    <footer className="border-t border-[#1E293B] bg-[#040812] pt-12 pb-24 lg:pb-10 text-slate-400">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-12">
          {/* Brand Column */}
          <div className="lg:col-span-3 space-y-4">
            <Link to="/" className="inline-block">
              <XevelLogo size="md" />
            </Link>
            <p className="text-xs leading-relaxed text-slate-400 max-w-xs">
              Premium mobile accessories and professional smartphone repair services
              in Rajahmundry.
            </p>
            <div className="flex items-center gap-3">
              <a
                href="#instagram"
                onClick={(e) => {
                  e.preventDefault()
                  addToast('Opening @xevel.in on Instagram', 'info')
                }}
                aria-label="Instagram"
                className="flex h-8 w-8 items-center justify-center rounded-full border border-[#1E293B] bg-[#0B1221] text-slate-300 transition hover:border-[#0070F3] hover:text-white"
              >
                <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
                  <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                  <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
                </svg>
              </a>
              <a
                href="#facebook"
                onClick={(e) => {
                  e.preventDefault()
                  addToast('Opening XEVEL Rajahmundry on Facebook', 'info')
                }}
                aria-label="Facebook"
                className="flex h-8 w-8 items-center justify-center rounded-full border border-[#1E293B] bg-[#0B1221] text-slate-300 transition hover:border-[#0070F3] hover:text-white"
              >
                <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
                </svg>
              </a>
              <a
                href="#youtube"
                onClick={(e) => {
                  e.preventDefault()
                  addToast('Opening XEVEL Tech Lab on YouTube', 'info')
                }}
                aria-label="YouTube"
                className="flex h-8 w-8 items-center justify-center rounded-full border border-[#1E293B] bg-[#0B1221] text-slate-300 transition hover:border-[#0070F3] hover:text-white"
              >
                <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M2.5 17a24.12 24.12 0 0 1 0-10 2 2 0 0 1 1.4-1.4 49.56 49.56 0 0 1 16.2 0A2 2 0 0 1 21.5 7a24.12 24.12 0 0 1 0 10 2 2 0 0 1-1.4 1.4 49.55 49.55 0 0 1-16.2 0A2 2 0 0 1 2.5 17" />
                  <path d="m10 15 5-3-5-3v6Z" />
                </svg>
              </a>
            </div>
          </div>

          {/* 4 Link Columns */}
          <div className="grid grid-cols-2 gap-6 sm:grid-cols-4 lg:col-span-6">
            <div>
              <h3 className="text-sm font-semibold text-white mb-3">Shop</h3>
              <ul className="space-y-2 text-xs">
                <li>
                  <Link to="/shop" className="hover:text-white transition">
                    All Products
                  </Link>
                </li>
                <li>
                  <Link
                    to="/shop?category=Chargers%20%26%20Adapters"
                    className="hover:text-white transition"
                  >
                    Chargers & Adapters
                  </Link>
                </li>
                <li>
                  <Link
                    to="/shop?category=Cables"
                    className="hover:text-white transition"
                  >
                    Cables
                  </Link>
                </li>
                <li>
                  <Link
                    to="/shop?category=Audio%20(Earphones)"
                    className="hover:text-white transition"
                  >
                    Audio
                  </Link>
                </li>
                <li>
                  <Link
                    to="/shop?category=Power%20Banks"
                    className="hover:text-white transition"
                  >
                    Power Banks
                  </Link>
                </li>
                <li>
                  <Link
                    to="/shop?category=Mobile%20Accessories"
                    className="hover:text-white transition"
                  >
                    Mobile Accessories
                  </Link>
                </li>
                <li>
                  <Link
                    to="/shop?category=Repair%20Parts"
                    className="hover:text-white transition"
                  >
                    Repair Parts
                  </Link>
                </li>
              </ul>
            </div>

            <div>
              <h3 className="text-sm font-semibold text-white mb-3">Device Repair</h3>
              <ul className="space-y-2 text-xs">
                <li>
                  <Link to="/repair" className="hover:text-white transition">
                    Book a Repair
                  </Link>
                </li>
                <li>
                  <Link
                    to="/repair#repair-prices"
                    className="hover:text-white transition"
                  >
                    Repair Price List
                  </Link>
                </li>
                <li>
                  <Link
                    to="/repair?mode=mail-in"
                    className="hover:text-white transition"
                  >
                    Mail-in Repair
                  </Link>
                </li>
                <li>
                  <Link
                    to="/repair?mode=walk-in"
                    className="hover:text-white transition"
                  >
                    Walk-in Service
                  </Link>
                </li>
                <li>
                  <Link to="/repair#faq" className="hover:text-white transition">
                    Repair Warranty
                  </Link>
                </li>
              </ul>
            </div>

            <div>
              <h3 className="text-sm font-semibold text-white mb-3">Support</h3>
              <ul className="space-y-2 text-xs">
                <li>
                  <Link to="/support" className="hover:text-white transition">
                    Contact Us
                  </Link>
                </li>
                <li>
                  <Link to="/support#faqs" className="hover:text-white transition">
                    FAQs
                  </Link>
                </li>
                <li>
                  <Link to="/support" className="hover:text-white transition">
                    Shipping & Delivery
                  </Link>
                </li>
                <li>
                  <Link to="/support" className="hover:text-white transition">
                    Returns & Refunds
                  </Link>
                </li>
                <li>
                  <Link to="/support" className="hover:text-white transition">
                    Warranty Policy
                  </Link>
                </li>
              </ul>
            </div>

            <div>
              <h3 className="text-sm font-semibold text-white mb-3">About XEVEL</h3>
              <ul className="space-y-2 text-xs">
                <li>
                  <Link to="/about" className="hover:text-white transition">
                    Our Story
                  </Link>
                </li>
                <li>
                  <Link to="/about#location" className="hover:text-white transition">
                    Store Location
                  </Link>
                </li>
                <li>
                  <Link to="/support" className="hover:text-white transition">
                    Terms & Conditions
                  </Link>
                </li>
                <li>
                  <Link to="/support" className="hover:text-white transition">
                    Privacy Policy
                  </Link>
                </li>
              </ul>
            </div>
          </div>

          {/* Newsletter & Payments */}
          <div className="lg:col-span-3 space-y-4">
            <h3 className="text-sm font-semibold text-white">Get Updates</h3>
            <p className="text-xs text-slate-400">
              Subscribe for product launches, offers and repair updates.
            </p>
            <form onSubmit={handleSubscribe} className="flex items-center">
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter your email"
                className="w-full rounded-l-lg border border-r-0 border-[#1E293B] bg-[#0B1221] px-3.5 py-2.5 text-xs text-white placeholder-slate-500 focus:border-[#0070F3] focus:outline-none"
              />
              <button
                type="submit"
                className="flex h-[38px] shrink-0 items-center justify-center rounded-r-lg bg-[#0070F3] px-3.5 text-white transition hover:bg-[#005BB5]"
                aria-label="Subscribe"
              >
                <ArrowRight className="h-4 w-4" />
              </button>
            </form>

            {/* Payment Badges */}
            <div className="flex flex-wrap items-center gap-1.5 pt-2">
              {[
                { label: 'UPI', bg: 'bg-white text-[#0F172A]' },
                { label: 'VISA', bg: 'bg-white text-[#1A1F71]' },
                { label: 'Mastercard', bg: 'bg-white text-[#EB001B]' },
                { label: 'RuPay', bg: 'bg-white text-[#097939]' },
              ].map((badge) => (
                <span
                  key={badge.label}
                  className={`inline-flex items-center rounded px-2 py-0.5 text-[10px] font-extrabold tracking-tight shadow-sm ${badge.bg}`}
                >
                  {badge.label}
                </span>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-10 flex flex-col sm:flex-row items-center justify-between gap-3 border-t border-[#1E293B] pt-6 text-xs text-slate-500">
          <p>© 2026 XEVEL. All rights reserved.</p>
          <p>Danavaipeta, Rajahmundry, Andhra Pradesh • Open Mon–Sat 10 AM – 9 PM</p>
        </div>
      </div>
    </footer>
  )
}
