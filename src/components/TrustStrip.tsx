import React from 'react'
import { Truck, ShieldCheck, RotateCcw, Lock, CheckCircle2 } from 'lucide-react'

interface TrustStripProps {
  variant?: 'home' | 'commerce'
}

export const TrustStrip: React.FC<TrustStripProps> = ({ variant = 'home' }) => {
  const items =
    variant === 'home'
      ? [
          { icon: Truck, title: 'Free Shipping', sub: 'On orders above ₹999' },
          { icon: CheckCircle2, title: 'Trusted Repairs', sub: 'By expert technicians' },
          { icon: ShieldCheck, title: '90 Days Warranty', sub: 'On eligible repairs' },
          { icon: RotateCcw, title: 'Easy Returns', sub: 'Hassle-free process' },
          { icon: Lock, title: 'Secure Payments', sub: 'UPI, Cards & Netbanking' },
        ]
      : [
          { icon: Truck, title: 'Free Shipping', sub: 'On orders above ₹999' },
          { icon: ShieldCheck, title: '90 Days Warranty', sub: 'On eligible products' },
          { icon: RotateCcw, title: 'Easy Returns', sub: 'Hassle-free process' },
          { icon: Lock, title: 'Secure Payments', sub: 'UPI, Cards & Netbanking' },
        ]

  return (
    <div
      className={`grid grid-cols-2 gap-3 rounded-2xl border border-[#1E293B] bg-[#0B1221]/90 p-4 sm:p-5 ${
        variant === 'home' ? 'lg:grid-cols-5' : 'lg:grid-cols-4'
      }`}
    >
      {items.map((item) => {
        const Icon = item.icon
        return (
          <div key={item.title} className="flex items-center gap-3">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[#1E293B] bg-[#040812] text-[#0070F3]">
              <Icon className="h-5 w-5" />
            </div>
            <div>
              <div className="text-xs sm:text-sm font-semibold text-white">
                {item.title}
              </div>
              <div className="text-[11px] text-slate-400">{item.sub}</div>
            </div>
          </div>
        )
      })}
    </div>
  )
}
