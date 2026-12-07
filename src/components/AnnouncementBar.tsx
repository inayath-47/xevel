import React, { useState } from 'react'
import { ChevronLeft, ChevronRight, Truck, Wrench, ShieldCheck, CheckCircle2, Lock } from 'lucide-react'

const ANNOUNCEMENTS = [
  { icon: Truck, text: 'Free Shipping on Orders Above ₹999' },
  { icon: Wrench, text: 'Trusted Mobile Repair Service' },
  { icon: ShieldCheck, text: '90 Days Warranty on Repairs' },
  { icon: CheckCircle2, text: 'Genuine & Tested Parts' },
  { icon: Lock, text: 'Secure & Easy Payments' },
]

export const AnnouncementBar: React.FC = () => {
  const [mobileIdx, setMobileIdx] = useState(0)
  const CurrentIcon = ANNOUNCEMENTS[mobileIdx].icon

  return (
    <div className="relative z-50 border-b border-[#1E293B]/80 bg-gradient-to-r from-[#041838] via-[#005BB5] to-[#041838] text-white">
      {/* Desktop Ticker */}
      <div className="hidden md:flex items-center overflow-hidden py-1.5 text-xs font-medium">
        <div className="animate-ticker items-center gap-8 whitespace-nowrap">
          {[...ANNOUNCEMENTS, ...ANNOUNCEMENTS, ...ANNOUNCEMENTS].map((item, idx) => {
            const Icon = item.icon
            return (
              <span key={idx} className="inline-flex items-center gap-2 px-3">
                <Icon className="h-3.5 w-3.5 text-[#7CC4FF]" />
                <span>{item.text}</span>
                <span className="ml-6 text-white/30">|</span>
              </span>
            )
          })}
        </div>
      </div>

      {/* Mobile Compact Switcher */}
      <div className="flex md:hidden items-center justify-between px-3 py-1.5 text-[11px] font-medium">
        <button
          type="button"
          onClick={() =>
            setMobileIdx((prev) => (prev - 1 + ANNOUNCEMENTS.length) % ANNOUNCEMENTS.length)
          }
          className="p-0.5 text-white/75 hover:text-white"
          aria-label="Previous announcement"
        >
          <ChevronLeft className="h-3.5 w-3.5" />
        </button>
        <div className="flex items-center gap-1.5 truncate">
          <CurrentIcon className="h-3.5 w-3.5 shrink-0 text-[#FACC15]" />
          <span className="truncate">{ANNOUNCEMENTS[mobileIdx].text}</span>
        </div>
        <button
          type="button"
          onClick={() => setMobileIdx((prev) => (prev + 1) % ANNOUNCEMENTS.length)}
          className="p-0.5 text-white/75 hover:text-white"
          aria-label="Next announcement"
        >
          <ChevronRight className="h-3.5 w-3.5" />
        </button>
      </div>
    </div>
  )
}
