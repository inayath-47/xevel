import React, { useState } from 'react'
import { Link } from 'react-router-dom'
import {
  MessageCircle,
  Phone,
  Mail,
  ArrowRight,
  Package,
  Wrench,
  ShieldCheck,
  RotateCcw,
  CreditCard,
  User,
  ChevronDown,
  Headphones,
  Truck,
  Clock,
  X,
  CheckCircle2,
} from 'lucide-react'
import { SUPPORT_FAQS, SUPPORT_TOPICS } from '../data/support'
import { useXevelStore } from '../store/useXevelStore'

const TOPIC_ICON_MAP: Record<string, React.ComponentType<{ className?: string }>> = {
  package: Package,
  wrench: Wrench,
  'shield-check': ShieldCheck,
  'rotate-ccw': RotateCcw,
  'credit-card': CreditCard,
  user: User,
}

export const SupportPage: React.FC = () => {
  const addToast = useXevelStore((s) => s.addToast)
  const [selectedTopicId, setSelectedTopicId] = useState<string>('orders')
  const [openFaq, setOpenFaq] = useState<number | null>(0)
  const [contactOpen, setContactOpen] = useState(false)
  const [ticketSent, setTicketSent] = useState(false)
  const [ticketSubject, setTicketSubject] = useState('')
  const [ticketMsg, setTicketMsg] = useState('')

  const activeTopic =
    SUPPORT_TOPICS.find((t) => t.id === selectedTopicId) ?? SUPPORT_TOPICS[0]

  const handleSubmitTicket = (e: React.FormEvent) => {
    e.preventDefault()
    setTicketSent(true)
    addToast('Support ticket submitted! Our Rajahmundry team will reply shortly.')
  }

  return (
    <div className="pb-16 space-y-10 sm:space-y-12">
      {/* Hero Banner */}
      <section className="relative overflow-hidden border-b border-[#1E293B] xevel-hero-glow">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 py-8 sm:py-12">
          <nav className="mb-4 flex items-center gap-2 text-xs text-slate-400">
            <Link to="/" className="hover:text-white">
              Home
            </Link>
            <span>&gt;</span>
            <span className="text-slate-200">Support</span>
          </nav>

          <div className="grid grid-cols-1 items-center gap-6 lg:grid-cols-12">
            <div className="lg:col-span-7 space-y-3">
              <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-slate-300">
                XEVEL SUPPORT CENTER
              </p>
              <h1
                className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white"
                style={{ fontFamily: 'var(--font-display)' }}
              >
                How Can We <span className="text-[#0070F3]">Help You?</span>
              </h1>
              <p className="max-w-lg text-xs sm:text-sm text-slate-300">
                Get quick answers, track your orders, book a repair or contact our
                support team.
              </p>
            </div>

            <div className="hidden sm:flex lg:col-span-5 justify-end">
              <div className="relative flex h-40 w-full max-w-sm items-center justify-center rounded-2xl border border-[#1E293B] bg-[#0B1221]/80 p-4 shadow-[0_0_50px_rgba(0,112,243,0.2)]">
                <Headphones className="h-20 w-20 text-[#0070F3] drop-shadow-[0_0_24px_rgba(0,112,243,0.65)]" />
              </div>
            </div>
          </div>

          {/* 3 Quick Contact Cards */}
          <div className="mt-8 grid grid-cols-1 gap-3.5 sm:grid-cols-3">
            <a
              href="https://wa.me/919123456789"
              target="_blank"
              rel="noreferrer"
              className="group flex items-center justify-between rounded-2xl border border-[#1E293B] bg-[#0B1221]/90 p-4 transition hover:border-emerald-500/60"
            >
              <div className="flex items-center gap-3.5">
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-emerald-500/15 text-emerald-400">
                  <MessageCircle className="h-5 w-5" />
                </div>
                <div>
                  <div className="text-sm font-bold text-white">
                    WhatsApp Support
                  </div>
                  <div className="text-xs text-slate-400">
                    Get instant help on WhatsApp
                  </div>
                </div>
              </div>
              <ArrowRight className="h-4 w-4 text-slate-400 group-hover:text-white transition" />
            </a>

            <a
              href="tel:+919123456789"
              className="group flex items-center justify-between rounded-2xl border border-[#1E293B] bg-[#0B1221]/90 p-4 transition hover:border-[#0070F3]"
            >
              <div className="flex items-center gap-3.5">
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#0070F3]/15 text-[#3898FF]">
                  <Phone className="h-5 w-5" />
                </div>
                <div>
                  <div className="text-sm font-bold text-white">Call Us</div>
                  <div className="text-xs text-slate-400">+91 91234 56789</div>
                </div>
              </div>
              <ArrowRight className="h-4 w-4 text-slate-400 group-hover:text-white transition" />
            </a>

            <a
              href="mailto:support@xevel.in"
              className="group flex items-center justify-between rounded-2xl border border-[#1E293B] bg-[#0B1221]/90 p-4 transition hover:border-[#0070F3]"
            >
              <div className="flex items-center gap-3.5">
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#0070F3]/15 text-[#3898FF]">
                  <Mail className="h-5 w-5" />
                </div>
                <div>
                  <div className="text-sm font-bold text-white">Email Support</div>
                  <div className="text-xs text-slate-400">support@xevel.in</div>
                </div>
              </div>
              <ArrowRight className="h-4 w-4 text-slate-400 group-hover:text-white transition" />
            </a>
          </div>
        </div>
      </section>

      <div className="mx-auto max-w-7xl px-4 sm:px-6 space-y-10">
        {/* Support Topics */}
        <section className="space-y-4">
          <h2
            className="text-xl font-bold text-white"
            style={{ fontFamily: 'var(--font-display)' }}
          >
            Support Topics
          </h2>
          <div className="grid grid-cols-2 gap-3.5 sm:grid-cols-3">
            {SUPPORT_TOPICS.map((topic) => {
              const Icon = TOPIC_ICON_MAP[topic.icon] ?? Package
              const active = topic.id === selectedTopicId
              return (
                <button
                  key={topic.id}
                  type="button"
                  onClick={() => setSelectedTopicId(topic.id)}
                  className={`group flex items-center justify-between gap-3 rounded-2xl border p-4 text-left transition cursor-pointer ${
                    active
                      ? 'border-[#0070F3] bg-[#0070F3]/15 shadow-[0_0_20px_rgba(0,112,243,0.2)]'
                      : 'border-[#1E293B] bg-[#0B1221] hover:border-[#0070F3]/60'
                  }`}
                >
                  <div className="flex items-center gap-3.5">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[#1E293B] bg-[#040812] text-[#3898FF]">
                      <Icon className="h-5 w-5" />
                    </div>
                    <div>
                      <div className="text-xs sm:text-sm font-bold text-white">
                        {topic.title}
                      </div>
                      <div className="hidden sm:block text-xs text-slate-400 mt-0.5">
                        {topic.description}
                      </div>
                    </div>
                  </div>
                  <ArrowRight className="hidden sm:block h-4 w-4 shrink-0 text-slate-400 group-hover:text-white" />
                </button>
              )
            })}
          </div>

          {/* Active Topic Detail Banner */}
          <div className="rounded-xl border border-[#0070F3]/30 bg-[#0B1221] px-5 py-4 text-xs sm:text-sm text-slate-200">
            <span className="font-bold text-[#3898FF]">{activeTopic.title}: </span>
            {activeTopic.details}
          </div>
        </section>

        {/* FAQs + Still Need Help? */}
        <section id="faqs" className="grid grid-cols-1 gap-6 lg:grid-cols-12 items-start">
          <div className="lg:col-span-7 space-y-3">
            <div className="flex items-center justify-between">
              <h2 className="text-lg sm:text-xl font-bold text-white">
                Frequently Asked Questions
              </h2>
              <button
                type="button"
                onClick={() => setOpenFaq(openFaq === null ? 0 : null)}
                className="text-xs font-medium text-[#3898FF] hover:text-white"
              >
                {openFaq === null ? 'Expand First' : 'Collapse'} &rarr;
              </button>
            </div>

            <div className="space-y-2.5">
              {SUPPORT_FAQS.map((faq, idx) => {
                const isOpen = openFaq === idx
                return (
                  <div
                    key={faq.question}
                    className="rounded-xl border border-[#1E293B] bg-[#0B1221] overflow-hidden"
                  >
                    <button
                      type="button"
                      onClick={() => setOpenFaq(isOpen ? null : idx)}
                      className="flex w-full items-center justify-between px-4 py-3.5 text-left text-xs sm:text-sm font-semibold text-white hover:bg-white/5 cursor-pointer"
                    >
                      <span>{faq.question}</span>
                      <ChevronDown
                        className={`h-4 w-4 shrink-0 text-slate-400 transition-transform ${
                          isOpen ? 'rotate-180 text-[#0070F3]' : ''
                        }`}
                      />
                    </button>
                    {isOpen && (
                      <div className="border-t border-[#1E293B] px-4 py-3 text-xs sm:text-sm leading-relaxed text-slate-300">
                        {faq.answer}
                      </div>
                    )}
                  </div>
                )
              })}
            </div>
          </div>

          {/* Still Need Help Card */}
          <div className="lg:col-span-5 rounded-2xl border border-[#0070F3]/40 xevel-card-glow p-6 space-y-4">
            <div className="flex items-start gap-3.5">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#0070F3]/15 text-[#3898FF]">
                <Headphones className="h-6 w-6" />
              </div>
              <div>
                <h3 className="text-lg font-bold text-white">Still Need Help?</h3>
                <p className="mt-1 text-xs sm:text-sm text-slate-300 leading-relaxed">
                  Our support team is here for you Monday – Saturday, 10:00 AM –
                  9:00 PM.
                </p>
              </div>
            </div>

            <button
              type="button"
              onClick={() => {
                setTicketSent(false)
                setContactOpen(true)
              }}
              className="flex w-full items-center justify-center gap-2 rounded-full bg-[#0070F3] py-3 text-sm font-semibold text-white transition hover:bg-[#005BB5] xevel-blue-glow-btn cursor-pointer"
            >
              <span>Contact Support</span>
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        </section>

        {/* Bottom 4-item Support Trust Strip */}
        <section className="grid grid-cols-2 gap-3 rounded-2xl border border-[#1E293B] bg-[#0B1221] p-4 sm:grid-cols-4 sm:p-5">
          {[
            { icon: Truck, title: 'Fast Support', sub: 'Quick response' },
            {
              icon: ShieldCheck,
              title: 'Reliable Service',
              sub: 'Trusted by customers',
            },
            {
              icon: Wrench,
              title: 'Expert Guidance',
              sub: 'For repairs & products',
            },
            {
              icon: Clock,
              title: 'Working Hours',
              sub: 'Mon – Sat, 10 AM – 9 PM',
            },
          ].map((item) => {
            const Icon = item.icon
            return (
              <div key={item.title} className="flex items-center gap-3">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[#1E293B] bg-[#040812] text-[#3898FF]">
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
        </section>
      </div>

      {/* Contact Support Modal */}
      {contactOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div
            className="fixed inset-0 bg-black/75 backdrop-blur-sm"
            onClick={() => setContactOpen(false)}
          />
          <div className="relative z-10 w-full max-w-md rounded-2xl border border-[#1E293B] bg-[#0B1221] p-6 shadow-2xl">
            <div className="flex items-center justify-between border-b border-[#1E293B] pb-3">
              <h3 className="text-lg font-bold text-white">
                Message XEVEL Support
              </h3>
              <button
                type="button"
                onClick={() => setContactOpen(false)}
                className="rounded-lg p-1 text-slate-400 hover:text-white"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {ticketSent ? (
              <div className="mt-5 text-center space-y-3">
                <CheckCircle2 className="mx-auto h-12 w-12 text-emerald-400" />
                <p className="text-sm font-semibold text-white">
                  Request Received!
                </p>
                <p className="text-xs text-slate-300">
                  Our Rajahmundry support desk will contact you shortly on your
                  registered phone/email.
                </p>
                <button
                  type="button"
                  onClick={() => setContactOpen(false)}
                  className="mt-2 w-full rounded-full bg-[#0070F3] py-2.5 text-xs font-semibold text-white"
                >
                  Close
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmitTicket} className="mt-4 space-y-3.5">
                <div>
                  <label className="mb-1 block text-xs font-medium text-slate-300">
                    Subject
                  </label>
                  <input
                    type="text"
                    required
                    value={ticketSubject}
                    onChange={(e) => setTicketSubject(e.target.value)}
                    placeholder="Order status, repair quote, warranty..."
                    className="w-full rounded-xl border border-[#1E293B] bg-[#040812] px-3.5 py-2.5 text-sm text-white focus:border-[#0070F3] focus:outline-none"
                  />
                </div>
                <div>
                  <label className="mb-1 block text-xs font-medium text-slate-300">
                    Message
                  </label>
                  <textarea
                    rows={3}
                    required
                    value={ticketMsg}
                    onChange={(e) => setTicketMsg(e.target.value)}
                    placeholder="How can our team assist you?"
                    className="w-full rounded-xl border border-[#1E293B] bg-[#040812] px-3.5 py-2.5 text-sm text-white focus:border-[#0070F3] focus:outline-none"
                  />
                </div>
                <button
                  type="submit"
                  className="w-full rounded-full bg-[#0070F3] py-3 text-sm font-semibold text-white hover:bg-[#005BB5] cursor-pointer"
                >
                  Send Message
                </button>
              </form>
            )}
          </div>
        </div>
      )}
    </div>
  )
}
