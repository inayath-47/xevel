import React, { useState } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import {
  ArrowRight,
  Award,
  Settings,
  ShieldCheck,
  Truck,
  Smartphone,
  BatteryCharging,
  Plug,
  Layers,
  Camera,
  Cpu,
  ScanFace,
  Droplets,
  Volume2,
  CalendarCheck,
  Package,
  ClipboardList,
  SearchCheck,
  Wrench,
  PackageCheck,
  CheckCircle2,
  ChevronDown,
  MessageSquareMore,
  X,
} from 'lucide-react'
import {
  PHONE_MODELS,
  POPULAR_REPAIR_PRICES,
  REPAIR_FAQS,
  REPAIR_TYPES,
} from '../data/repairs'
import type { ServiceMode } from '../types'
import { useXevelStore } from '../store/useXevelStore'

const REPAIR_ICON_MAP: Record<string, React.ComponentType<{ className?: string }>> = {
  smartphone: Smartphone,
  battery: BatteryCharging,
  plug: Plug,
  layers: Layers,
  camera: Camera,
  cpu: Cpu,
  'scan-face': ScanFace,
  droplets: Droplets,
  'volume-2': Volume2,
}

export const RepairPage: React.FC = () => {
  const [searchParams] = useSearchParams()
  const initialMode: ServiceMode =
    searchParams.get('mode') === 'mail-in' ? 'mail-in' : 'walk-in'
  const initialServiceParam = searchParams.get('service') || ''
  const matchedService =
    REPAIR_TYPES.find((r) => r.name === initialServiceParam)?.name ??
    REPAIR_TYPES[0].name
  return (
    <RepairPageInner
      key={`${initialMode}-${matchedService}`}
      initialMode={initialMode}
      initialRepair={matchedService}
    />
  )
}

const RepairPageInner: React.FC<{
  initialMode: ServiceMode
  initialRepair: string
}> = ({ initialMode, initialRepair }) => {
  const addRepairRequest = useXevelStore((s) => s.addRepairRequest)
  const user = useXevelStore((s) => s.user)

  const [selectedRepair, setSelectedRepair] = useState<string>(initialRepair)
  const [selectedModel, setSelectedModel] = useState<string>(PHONE_MODELS[0])
  const [serviceMode, setServiceMode] = useState<ServiceMode>(initialMode)
  const [openFaq, setOpenFaq] = useState<number | null>(0)

  // Modal state
  const [modalOpen, setModalOpen] = useState(false)
  const [customerName, setCustomerName] = useState(user.name)
  const [customerPhone, setCustomerPhone] = useState(user.phone)
  const [preferredDate, setPreferredDate] = useState('2026-12-08')
  const [notes, setNotes] = useState('')
  const [confirmedId, setConfirmedId] = useState<string | null>(null)

  const activeRepairObj =
    REPAIR_TYPES.find((r) => r.name === selectedRepair) ?? REPAIR_TYPES[0]

  const handlePopularBook = (model: string, repairType: string) => {
    setSelectedModel(model)
    setSelectedRepair(repairType)
    setConfirmedId(null)
    setModalOpen(true)
  }

  const handleConfirmBooking = (e: React.FormEvent) => {
    e.preventDefault()
    const created = addRepairRequest({
      repairType: selectedRepair,
      deviceModel: selectedModel,
      serviceMode,
      customerName: customerName.trim() || 'Guest Customer',
      phone: customerPhone.trim() || '+91 91234 56789',
      preferredDate,
      notes: notes.trim() || undefined,
      estimatedPrice: activeRepairObj.basePrice,
      image: '/images/products/display.jpg',
    })
    setConfirmedId(created.id)
  }

  return (
    <div className="pb-16 space-y-10 sm:space-y-12">
      {/* Hero Banner */}
      <section className="relative overflow-hidden border-b border-[#1E293B] xevel-hero-glow">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 py-10 sm:py-14">
          <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
            <div className="lg:col-span-6 space-y-4">
              <p className="text-[11px] sm:text-xs font-semibold uppercase tracking-[0.2em] text-slate-300">
                XEVEL DEVICE REPAIR
              </p>
              <h1
                className="text-3xl sm:text-5xl font-extrabold leading-tight text-white"
                style={{ fontFamily: 'var(--font-display)' }}
              >
                Professional <br />
                <span className="text-[#0070F3]">Device Repair Service</span>
              </h1>
              <p className="text-xs sm:text-base text-slate-300">
                Expert Repair • Genuine Parts • Assured Warranty
              </p>
              <div className="flex flex-wrap items-center gap-3 pt-2">
                <a
                  href="#booking-section"
                  className="inline-flex items-center gap-2 rounded-full bg-[#0070F3] px-6 py-3 text-xs sm:text-sm font-semibold text-white transition hover:bg-[#005BB5] xevel-blue-glow-btn"
                >
                  <span>Book a Repair</span>
                  <ArrowRight className="h-4 w-4" />
                </a>
                <a
                  href="#repair-prices"
                  className="inline-flex items-center gap-2 rounded-full border border-[#334155] bg-[#0B1221] px-6 py-3 text-xs sm:text-sm font-semibold text-white transition hover:border-[#0070F3]"
                >
                  <span>Check Repair Prices</span>
                </a>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="relative overflow-hidden rounded-2xl border border-[#1E293B] bg-[#040812] shadow-[0_0_50px_rgba(0,112,243,0.2)]">
                <img
                  src="/images/repair-technician.jpg"
                  alt="Professional smartphone repair at XEVEL"
                  className="h-56 sm:h-72 w-full object-cover"
                />
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#040812]/50 via-transparent to-transparent" />
              </div>
            </div>
          </div>
        </div>
      </section>

      <div className="mx-auto max-w-7xl px-4 sm:px-6 space-y-10 sm:space-y-12">
        {/* 4 Trust Badges */}
        <section className="grid grid-cols-2 gap-3 rounded-2xl border border-[#1E293B] bg-[#0B1221] p-4 sm:grid-cols-4 sm:p-5">
          {[
            {
              icon: Award,
              title: 'Expert Technicians',
              sub: 'Apple & Premium Devices',
            },
            {
              icon: Settings,
              title: 'Genuine & Tested Parts',
              sub: 'Quality Assured',
            },
            {
              icon: ShieldCheck,
              title: '90 Days Warranty',
              sub: 'On Eligible Repairs',
            },
            {
              icon: Truck,
              title: 'Mail-in & Walk-in',
              sub: 'Flexible Service Options',
            },
          ].map((badge) => {
            const Icon = badge.icon
            return (
              <div key={badge.title} className="flex items-center gap-3">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[#1E293B] bg-[#040812] text-[#3898FF]">
                  <Icon className="h-5 w-5" />
                </div>
                <div>
                  <div className="text-xs sm:text-sm font-semibold text-white">
                    {badge.title}
                  </div>
                  <div className="text-[11px] text-slate-400">{badge.sub}</div>
                </div>
              </div>
            )
          })}
        </section>

        {/* Interactive Booking Section */}
        <section
          id="booking-section"
          className="grid grid-cols-1 gap-6 lg:grid-cols-12 items-start"
        >
          {/* Left: Select Your Repair 3x3 Grid */}
          <div className="lg:col-span-7 space-y-4">
            <div className="flex items-center justify-between">
              <h2
                className="text-lg sm:text-xl font-bold text-white"
                style={{ fontFamily: 'var(--font-display)' }}
              >
                Select Your Repair
              </h2>
              <span className="text-xs text-[#3898FF]">
                Est. ₹{activeRepairObj.basePrice.toLocaleString('en-IN')} •{' '}
                {activeRepairObj.turnaround}
              </span>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
              {REPAIR_TYPES.map((repair) => {
                const Icon = REPAIR_ICON_MAP[repair.icon] ?? Smartphone
                const active = selectedRepair === repair.name
                return (
                  <button
                    key={repair.id}
                    type="button"
                    onClick={() => setSelectedRepair(repair.name)}
                    className={`flex flex-col items-center justify-center rounded-xl border px-3 py-4 text-center transition cursor-pointer ${
                      active
                        ? 'border-[#0070F3] bg-[#0070F3] text-white shadow-[0_0_24px_rgba(0,112,243,0.45)]'
                        : 'border-[#1E293B] bg-[#0B1221] text-slate-200 hover:border-[#0070F3]/60 hover:bg-[#0F172A]'
                    }`}
                  >
                    <Icon
                      className={`h-6 w-6 mb-2 ${
                        active ? 'text-white' : 'text-[#3898FF]'
                      }`}
                    />
                    <span className="text-xs font-semibold leading-tight">
                      {repair.name}
                    </span>
                  </button>
                )
              })}
            </div>

            <div className="rounded-xl border border-[#1E293B] bg-[#0B1221]/80 p-3.5 text-xs text-slate-300">
              <span className="font-semibold text-white">
                {activeRepairObj.name}:
              </span>{' '}
              {activeRepairObj.description}
            </div>
          </div>

          {/* Right: Book a Repair Request Card */}
          <div className="lg:col-span-5 rounded-2xl border border-[#1E293B] xevel-card-glow p-5 sm:p-6 space-y-4">
            <h2
              className="text-lg font-bold text-white"
              style={{ fontFamily: 'var(--font-display)' }}
            >
              Book a Repair Request
            </h2>

            {/* Walk-in vs Mail-in Toggle */}
            <div className="grid grid-cols-2 gap-2.5 sm:gap-3">
              <button
                type="button"
                onClick={() => setServiceMode('walk-in')}
                className={`flex items-center gap-2 rounded-xl border p-2.5 sm:p-3 text-left transition cursor-pointer ${
                  serviceMode === 'walk-in'
                    ? 'border-[#0070F3] bg-[#0070F3] text-white shadow-[0_0_18px_rgba(0,112,243,0.4)]'
                    : 'border-[#1E293B] bg-[#040812] text-slate-300 hover:border-[#0070F3]/50'
                }`}
              >
                <CalendarCheck className="h-4 w-4 sm:h-5 sm:w-5 shrink-0" />
                <div className="min-w-0">
                  <div className="text-[11px] sm:text-xs font-bold leading-tight">
                    Walk-in Service
                  </div>
                  <div
                    className={`text-[10px] leading-tight ${
                      serviceMode === 'walk-in' ? 'text-blue-100' : 'text-slate-400'
                    }`}
                  >
                    (With Appointment)
                  </div>
                </div>
              </button>

              <button
                type="button"
                onClick={() => setServiceMode('mail-in')}
                className={`flex items-center gap-2 rounded-xl border p-2.5 sm:p-3 text-left transition cursor-pointer ${
                  serviceMode === 'mail-in'
                    ? 'border-[#0070F3] bg-[#0070F3] text-white shadow-[0_0_18px_rgba(0,112,243,0.4)]'
                    : 'border-[#1E293B] bg-[#040812] text-slate-300 hover:border-[#0070F3]/50'
                }`}
              >
                <Package className="h-4 w-4 sm:h-5 sm:w-5 shrink-0" />
                <div className="min-w-0">
                  <div className="text-[11px] sm:text-xs font-bold leading-tight">
                    Mail-in Repair
                  </div>
                  <div
                    className={`text-[10px] leading-tight ${
                      serviceMode === 'mail-in' ? 'text-blue-100' : 'text-slate-400'
                    }`}
                  >
                    (Send by Courier)
                  </div>
                </div>
              </button>
            </div>

            {/* Dropdowns */}
            <div className="space-y-3">
              <div>
                <label className="mb-1.5 block text-xs font-medium text-slate-300">
                  Select Phone Model <span className="text-rose-400">*</span>
                </label>
                <select
                  value={selectedModel}
                  onChange={(e) => setSelectedModel(e.target.value)}
                  className="w-full rounded-xl border border-[#1E293B] bg-[#040812] px-3.5 py-2.5 text-sm text-white focus:border-[#0070F3] focus:outline-none"
                >
                  {PHONE_MODELS.map((m) => (
                    <option key={m} value={m} className="bg-[#0B1221]">
                      {m}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="mb-1.5 block text-xs font-medium text-slate-300">
                  Select Repair Type <span className="text-rose-400">*</span>
                </label>
                <select
                  value={selectedRepair}
                  onChange={(e) => setSelectedRepair(e.target.value)}
                  className="w-full rounded-xl border border-[#1E293B] bg-[#040812] px-3.5 py-2.5 text-sm text-white focus:border-[#0070F3] focus:outline-none"
                >
                  {REPAIR_TYPES.map((r) => (
                    <option key={r.id} value={r.name} className="bg-[#0B1221]">
                      {r.name}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <button
              type="button"
              onClick={() => {
                setConfirmedId(null)
                setModalOpen(true)
              }}
              className="flex w-full items-center justify-center gap-2 rounded-full bg-[#0070F3] py-3 text-sm font-semibold text-white transition hover:bg-[#005BB5] xevel-blue-glow-btn cursor-pointer"
            >
              <span>Continue to Booking</span>
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        </section>

        {/* Popular Repair Prices */}
        <section id="repair-prices" className="space-y-4">
          <div className="flex items-center justify-between">
            <h2
              className="text-xl font-bold text-white"
              style={{ fontFamily: 'var(--font-display)' }}
            >
              Popular Repair Prices
            </h2>
            <a
              href="#booking-section"
              className="text-xs font-medium text-[#3898FF] hover:text-white"
            >
              Request Custom Quote &rarr;
            </a>
          </div>

          <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5">
            {POPULAR_REPAIR_PRICES.map((item) => (
              <div
                key={item.id}
                className="flex flex-col justify-between rounded-xl bg-white p-4 text-[#0F172A] shadow-md transition hover:-translate-y-0.5 hover:shadow-xl"
              >
                <div className="flex h-28 items-center justify-center rounded-lg bg-white p-3">
                  <img
                    src={item.image}
                    alt={`${item.title} ${item.subtitle}`}
                    onError={(e) => {
                      e.currentTarget.src = '/images/products/display.jpg'
                    }}
                    className="max-h-24 w-auto object-contain"
                  />
                </div>
                <div className="mt-2">
                  <h3 className="text-sm font-bold text-[#0F172A]">{item.title}</h3>
                  <p className="text-xs font-semibold text-[#0070F3]">
                    {item.subtitle}
                  </p>
                  <div className="mt-2 text-lg font-extrabold text-[#0F172A]">
                    ₹{item.price.toLocaleString('en-IN')}
                  </div>
                  <p className="text-[11px] text-slate-500">{item.note}</p>
                </div>
                <button
                  type="button"
                  onClick={() => handlePopularBook(item.model, item.repairType)}
                  className="mt-3 flex w-full items-center justify-center gap-1.5 rounded-full bg-[#0070F3] py-2 text-xs font-semibold text-white transition hover:bg-[#005BB5] cursor-pointer"
                >
                  <span>Book Now</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </button>
              </div>
            ))}
          </div>
        </section>

        {/* Our Repair Process + Why Choose XEVEL */}
        <section className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          <div className="lg:col-span-8 rounded-2xl border border-[#1E293B] bg-[#0B1221] p-6 space-y-5">
            <h2
              className="text-lg font-bold text-white"
              style={{ fontFamily: 'var(--font-display)' }}
            >
              Our Repair Process
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {[
                {
                  icon: ClipboardList,
                  step: '1. Book Request',
                  sub: 'Choose device & issue',
                },
                {
                  icon: SearchCheck,
                  step: '2. Device Check',
                  sub: 'Diagnosis & quote',
                },
                {
                  icon: Wrench,
                  step: '3. Repair & Test',
                  sub: 'Quality repair & testing',
                },
                {
                  icon: PackageCheck,
                  step: '4. Return with Warranty',
                  sub: 'Get your device back',
                },
              ].map((s) => {
                const Icon = s.icon
                return (
                  <div
                    key={s.step}
                    className="rounded-xl border border-[#1E293B] bg-[#040812] p-4 space-y-2"
                  >
                    <Icon className="h-5 w-5 text-[#0070F3]" />
                    <div className="text-xs font-bold text-white">{s.step}</div>
                    <div className="text-[11px] text-slate-400">{s.sub}</div>
                  </div>
                )
              })}
            </div>
          </div>

          <div className="lg:col-span-4 rounded-2xl border border-[#1E293B] bg-[#0B1221] p-6 space-y-3">
            <h2
              className="text-lg font-bold text-white"
              style={{ fontFamily: 'var(--font-display)' }}
            >
              Why Choose XEVEL?
            </h2>
            <ul className="space-y-2.5 text-xs sm:text-sm text-slate-300">
              {[
                'Experienced & Certified Technicians',
                'Premium Quality Parts',
                'Transparent Pricing',
                'Fast Turnaround Time',
                'Local Walk-in & Mail-in Support',
              ].map((pt) => (
                <li key={pt} className="flex items-center gap-2.5">
                  <CheckCircle2 className="h-4 w-4 shrink-0 text-[#0070F3]" />
                  <span>{pt}</span>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* Frequently Asked Questions */}
        <section id="faq" className="rounded-2xl border border-[#1E293B] bg-[#0B1221] p-6">
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 items-start">
            <div className="lg:col-span-4 flex items-center gap-3">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-[#1E293B] bg-[#040812] text-[#0070F3]">
                <MessageSquareMore className="h-5 w-5" />
              </div>
              <div>
                <h2 className="text-lg font-bold text-white">
                  Frequently Asked Questions
                </h2>
                <p className="text-xs text-slate-400">
                  Clear answers before you book
                </p>
              </div>
            </div>

            <div className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-2 gap-3">
              {REPAIR_FAQS.map((faq, idx) => {
                const isOpen = openFaq === idx
                return (
                  <div
                    key={faq.question}
                    className="rounded-xl border border-[#1E293B] bg-[#040812] overflow-hidden"
                  >
                    <button
                      type="button"
                      onClick={() => setOpenFaq(isOpen ? null : idx)}
                      className="flex w-full items-center justify-between gap-2 px-4 py-3 text-left text-xs font-semibold text-white hover:bg-white/5 cursor-pointer"
                    >
                      <span>{faq.question}</span>
                      <ChevronDown
                        className={`h-4 w-4 shrink-0 text-slate-400 transition-transform ${
                          isOpen ? 'rotate-180 text-[#0070F3]' : ''
                        }`}
                      />
                    </button>
                    {isOpen && (
                      <div className="border-t border-[#1E293B] px-4 py-3 text-xs leading-relaxed text-slate-300">
                        {faq.answer}
                      </div>
                    )}
                  </div>
                )
              })}
            </div>
          </div>
        </section>
      </div>

      {/* Booking Confirmation Modal */}
      {modalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div
            className="fixed inset-0 bg-black/75 backdrop-blur-sm"
            onClick={() => setModalOpen(false)}
          />
          <div className="relative z-10 w-full max-w-md rounded-2xl border border-[#1E293B] bg-[#0B1221] p-6 shadow-2xl">
            <div className="flex items-center justify-between border-b border-[#1E293B] pb-3">
              <h3 className="text-lg font-bold text-white">
                {confirmedId ? 'Repair Request Confirmed!' : 'Complete Repair Booking'}
              </h3>
              <button
                type="button"
                onClick={() => setModalOpen(false)}
                className="rounded-lg p-1 text-slate-400 hover:text-white"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {confirmedId ? (
              <div className="mt-5 space-y-4 text-center">
                <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-emerald-500/15 text-emerald-400">
                  <CheckCircle2 className="h-8 w-8" />
                </div>
                <div>
                  <p className="text-sm font-semibold text-white">
                    Ticket #{confirmedId}
                  </p>
                  <p className="mt-1 text-xs text-slate-300">
                    {selectedModel} — {selectedRepair} (
                    {serviceMode === 'walk-in'
                      ? 'Walk-in at Rajahmundry'
                      : 'Mail-in Courier'}
                    )
                  </p>
                  <p className="mt-1 text-xs text-[#3898FF]">
                    Estimated Quote: ₹
                    {activeRepairObj.basePrice.toLocaleString('en-IN')}
                  </p>
                </div>
                <div className="flex gap-3 pt-2">
                  <Link
                    to="/account?tab=repairs"
                    onClick={() => setModalOpen(false)}
                    className="flex-1 rounded-full bg-[#0070F3] py-2.5 text-xs font-semibold text-white hover:bg-[#005BB5]"
                  >
                    Track in My Account
                  </Link>
                  <button
                    type="button"
                    onClick={() => setModalOpen(false)}
                    className="flex-1 rounded-full border border-[#334155] py-2.5 text-xs font-semibold text-white hover:border-[#0070F3]"
                  >
                    Done
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleConfirmBooking} className="mt-4 space-y-3.5">
                <div className="rounded-xl border border-[#1E293B] bg-[#040812] p-3 text-xs space-y-1">
                  <div className="flex justify-between">
                    <span className="text-slate-400">Device & Issue:</span>
                    <span className="font-semibold text-white">
                      {selectedModel} • {selectedRepair}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-400">Service Mode:</span>
                    <span className="font-semibold text-[#3898FF]">
                      {serviceMode === 'walk-in'
                        ? 'Walk-in (Rajahmundry)'
                        : 'Mail-in Courier'}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-400">Estimated Price:</span>
                    <span className="font-bold text-white">
                      ₹{activeRepairObj.basePrice.toLocaleString('en-IN')}
                    </span>
                  </div>
                </div>

                <div>
                  <label className="mb-1 block text-xs font-medium text-slate-300">
                    Full Name
                  </label>
                  <input
                    type="text"
                    required
                    value={customerName}
                    onChange={(e) => setCustomerName(e.target.value)}
                    className="w-full rounded-xl border border-[#1E293B] bg-[#040812] px-3.5 py-2 text-sm text-white focus:border-[#0070F3] focus:outline-none"
                  />
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="mb-1 block text-xs font-medium text-slate-300">
                      Phone Number
                    </label>
                    <input
                      type="tel"
                      required
                      value={customerPhone}
                      onChange={(e) => setCustomerPhone(e.target.value)}
                      className="w-full rounded-xl border border-[#1E293B] bg-[#040812] px-3.5 py-2 text-sm text-white focus:border-[#0070F3] focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="mb-1 block text-xs font-medium text-slate-300">
                      Preferred Date
                    </label>
                    <input
                      type="date"
                      required
                      value={preferredDate}
                      onChange={(e) => setPreferredDate(e.target.value)}
                      className="w-full rounded-xl border border-[#1E293B] bg-[#040812] px-3.5 py-2 text-sm text-white focus:border-[#0070F3] focus:outline-none"
                    />
                  </div>
                </div>

                <div>
                  <label className="mb-1 block text-xs font-medium text-slate-300">
                    Issue Notes (Optional)
                  </label>
                  <textarea
                    rows={2}
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    placeholder="E.g. Cracked glass, True Tone working, Face ID intact..."
                    className="w-full rounded-xl border border-[#1E293B] bg-[#040812] px-3.5 py-2 text-xs text-white placeholder-slate-500 focus:border-[#0070F3] focus:outline-none"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full rounded-full bg-[#0070F3] py-3 text-sm font-semibold text-white hover:bg-[#005BB5] xevel-blue-glow-btn cursor-pointer"
                >
                  Confirm Repair Booking
                </button>
              </form>
            )}
          </div>
        </div>
      )}
    </div>
  )
}
