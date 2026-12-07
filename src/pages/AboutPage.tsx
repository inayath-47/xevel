import React from 'react'
import { Link } from 'react-router-dom'
import {
  Calendar,
  Users,
  Wrench,
  ShoppingBag,
  ShieldCheck,
  Zap,
  Award,
  CheckCircle2,
  Package,
  CalendarCheck,
  Headphones,
  MapPin,
} from 'lucide-react'

export const AboutPage: React.FC = () => {
  return (
    <div className="pb-16 space-y-10 sm:space-y-12">
      {/* Storefront Hero Banner */}
      <section className="relative overflow-hidden border-b border-[#1E293B] xevel-hero-glow">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 py-8 sm:py-12">
          <nav className="mb-4 flex items-center gap-2 text-xs text-slate-400">
            <Link to="/" className="hover:text-white">
              Home
            </Link>
            <span>&gt;</span>
            <span className="text-slate-200">About XEVEL</span>
          </nav>

          <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
            <div className="lg:col-span-5 space-y-3">
              <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-slate-300">
                ABOUT XEVEL
              </p>
              <h1
                className="text-3xl sm:text-4xl lg:text-[42px] font-extrabold leading-tight text-white"
                style={{ fontFamily: 'var(--font-display)' }}
              >
                The Tech Repair &amp; Accessories Brand You Can{' '}
                <span className="text-[#0070F3]">Trust</span>
              </h1>
              <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                Premium mobile accessories, expert device repairs and reliable
                service — all under one brand, XEVEL.
              </p>
            </div>

            <div className="lg:col-span-7">
              <div className="overflow-hidden rounded-2xl border border-[#1E293B] bg-[#040812] shadow-[0_0_50px_rgba(0,112,243,0.18)]">
                <img
                  src="/images/storefront.jpg"
                  alt="XEVEL Storefront & Repair Lab in Rajahmundry"
                  className="h-56 sm:h-72 lg:h-80 w-full object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      <div className="mx-auto max-w-7xl px-4 sm:px-6 space-y-10 sm:space-y-12">
        {/* Our Story */}
        <section className="rounded-2xl border border-[#1E293B] bg-[#0B1221] p-5 sm:p-7">
          <div className="grid grid-cols-1 items-center gap-6 lg:grid-cols-12">
            <div className="lg:col-span-4 overflow-hidden rounded-xl border border-[#1E293B]">
              <img
                src="/images/repair-technician.jpg"
                alt="Microchip smartphone repair at XEVEL"
                className="h-52 w-full object-cover"
              />
            </div>

            <div className="lg:col-span-5 space-y-3">
              <h2
                className="text-xl sm:text-2xl font-bold text-white"
                style={{ fontFamily: 'var(--font-display)' }}
              >
                Our Story
              </h2>
              <p className="text-xs sm:text-sm leading-relaxed text-slate-300">
                XEVEL was founded in 2022 in Rajahmundry with a simple goal — to
                provide a trusted destination for mobile accessories and
                professional device repairs.
              </p>
              <p className="text-xs sm:text-sm leading-relaxed text-slate-300">
                What started as a local repair service has grown into a complete
                tech brand, combining quality products, expert repair solutions
                and a customer-first approach.
              </p>
            </div>

            {/* 3 Milestone Stat Cards */}
            <div className="lg:col-span-3 space-y-2.5">
              {[
                {
                  icon: Calendar,
                  title: 'Since 2022',
                  sub: 'Serving tech customers with trust',
                },
                {
                  icon: Users,
                  title: '10,000+',
                  sub: 'Happy Customers',
                },
                {
                  icon: Wrench,
                  title: '5,000+',
                  sub: 'Devices Repaired',
                },
              ].map((stat) => {
                const Icon = stat.icon
                return (
                  <div
                    key={stat.title}
                    className="flex items-center gap-3 rounded-xl border border-[#1E293B] bg-[#040812] p-3"
                  >
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-[#1E293B] bg-[#0B1221] text-[#3898FF]">
                      <Icon className="h-5 w-5" />
                    </div>
                    <div>
                      <div className="text-sm font-extrabold text-white">
                        {stat.title}
                      </div>
                      <div className="text-[11px] text-slate-400">{stat.sub}</div>
                    </div>
                  </div>
                )
              })}
            </div>
          </div>
        </section>

        {/* What We Do */}
        <section className="space-y-4">
          <div className="flex items-center gap-3">
            <h2
              className="text-xl font-bold text-white shrink-0"
              style={{ fontFamily: 'var(--font-display)' }}
            >
              What We Do
            </h2>
            <div className="h-px w-full bg-[#1E293B]" />
          </div>

          <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2 lg:grid-cols-4">
            {[
              {
                icon: ShoppingBag,
                title: 'Mobile Accessories',
                desc: 'Chargers, cables, audio, power banks and more.',
              },
              {
                icon: Wrench,
                title: 'Device Repair',
                desc: 'iPhone repairs, chip-level service and more.',
              },
              {
                icon: ShieldCheck,
                title: 'Genuine Parts',
                desc: 'Tested and reliable parts for long-lasting performance.',
              },
              {
                icon: Zap,
                title: 'Quality Service',
                desc: 'Transparent, professional and customer-focused support.',
              },
            ].map((card) => {
              const Icon = card.icon
              return (
                <div
                  key={card.title}
                  className="flex items-start gap-3.5 rounded-2xl border border-[#1E293B] bg-[#0B1221] p-4"
                >
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[#1E293B] bg-[#040812] text-[#3898FF]">
                    <Icon className="h-5 w-5" />
                  </div>
                  <div>
                    <h3 className="text-sm font-bold text-white">{card.title}</h3>
                    <p className="mt-1 text-xs text-slate-400 leading-relaxed">
                      {card.desc}
                    </p>
                  </div>
                </div>
              )
            })}
          </div>
        </section>

        {/* Why Choose XEVEL */}
        <section className="space-y-4">
          <div className="flex items-center gap-3">
            <h2
              className="text-xl font-bold text-white shrink-0"
              style={{ fontFamily: 'var(--font-display)' }}
            >
              Why Choose XEVEL
            </h2>
            <div className="h-px w-full bg-[#1E293B]" />
          </div>

          <div className="grid grid-cols-2 gap-3 rounded-2xl border border-[#1E293B] bg-[#0B1221] p-4 sm:grid-cols-3 lg:grid-cols-5 sm:p-5">
            {[
              { icon: Award, title: 'Expert Technicians' },
              { icon: CheckCircle2, title: 'Reliable Repair Service' },
              { icon: Package, title: 'Genuine & Tested Parts' },
              { icon: CalendarCheck, title: 'Up to 90 Days Repair Warranty' },
              { icon: Headphones, title: 'Dedicated Support' },
            ].map((item) => {
              const Icon = item.icon
              return (
                <div key={item.title} className="flex items-center gap-3">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[#1E293B] bg-[#040812] text-[#3898FF]">
                    <Icon className="h-5 w-5" />
                  </div>
                  <span className="text-xs font-semibold text-white leading-snug">
                    {item.title}
                  </span>
                </div>
              )
            })}
          </div>
        </section>

        {/* Store Location */}
        <section
          id="location"
          className="rounded-2xl border border-[#1E293B] xevel-card-glow p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
        >
          <div className="flex items-start gap-3.5">
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#0070F3]/15 text-[#3898FF]">
              <MapPin className="h-5 w-5" />
            </div>
            <div>
              <h3 className="text-base font-bold text-white">
                Visit XEVEL Rajahmundry Store &amp; Repair Lab
              </h3>
              <p className="mt-1 text-xs sm:text-sm text-slate-300">
                Danavaipeta Main Road, Rajahmundry, Andhra Pradesh 533103 •
                Monday – Saturday, 10:00 AM – 9:00 PM
              </p>
            </div>
          </div>
          <Link
            to="/repair"
            className="shrink-0 rounded-full bg-[#0070F3] px-5 py-2.5 text-xs font-semibold text-white hover:bg-[#005BB5]"
          >
            Book Walk-in Visit
          </Link>
        </section>
      </div>
    </div>
  )
}
