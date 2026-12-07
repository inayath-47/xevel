import React, { useState, useEffect, useRef } from 'react'
import { useNavigate } from 'react-router-dom'
import {
  Package,
  Wrench,
  Heart,
  UserCheck,
  Smartphone,
  Mail,
  ArrowRight,
  ShieldCheck,
  ChevronLeft,
} from 'lucide-react'
import { XevelLogo } from '../components/XevelLogo'
import { useXevelStore } from '../store/useXevelStore'
import { isSupabaseConfigured, supabase } from '../lib/supabase'

export const LoginPage: React.FC = () => {
  const navigate = useNavigate()
  const loginUser = useXevelStore((s) => s.loginUser)
  const hydrateFromSupabase = useXevelStore((s) => s.hydrateFromSupabase)
  const addToast = useXevelStore((s) => s.addToast)

  const [authTab, setAuthTab] = useState<'mobile' | 'email'>('mobile')
  const [isRegisterMode, setIsRegisterMode] = useState(false)
  const [mobile, setMobile] = useState('91234 56789')
  const [email, setEmail] = useState('')
  const [fullName, setFullName] = useState('Jani Mohammed')
  const [step, setStep] = useState<'input' | 'otp'>('input')
  const [otp, setOtp] = useState<string[]>(['4', '8', '2', '7', '1', '6'])
  const [timer, setTimer] = useState(26)
  const [submitting, setSubmitting] = useState(false)

  const otpRefs = useRef<(HTMLInputElement | null)[]>([])

  useEffect(() => {
    if (step !== 'otp' || timer <= 0) return
    const interval = setInterval(() => {
      setTimer((t) => Math.max(0, t - 1))
    }, 1000)
    return () => clearInterval(interval)
  }, [step, timer])

  const handleSendOtp = async (e: React.FormEvent) => {
    e.preventDefault()

    if (isSupabaseConfigured && supabase) {
      setSubmitting(true)
      try {
        if (authTab === 'email') {
          const { error } = await supabase.auth.signInWithOtp({
            email: email.trim(),
            options: {
              data: isRegisterMode ? { full_name: fullName.trim() } : undefined,
            },
          })
          if (error) throw error
          setOtp(['', '', '', '', '', ''])
          setTimer(30)
          setStep('otp')
          addToast(`6-digit OTP sent to ${email.trim()}`)
        } else {
          const formattedPhone = `+91${mobile.replace(/\D/g, '')}`
          const { error } = await supabase.auth.signInWithOtp({
            phone: formattedPhone,
          })
          if (error) throw error
          setOtp(['', '', '', '', '', ''])
          setTimer(30)
          setStep('otp')
          addToast(`6-digit OTP sent to ${formattedPhone}`)
        }
      } catch (err) {
        const msg =
          err instanceof Error ? err.message : 'Unable to send OTP via Supabase'
        addToast(msg, 'info')
      } finally {
        setSubmitting(false)
      }
      return
    }

    // Graceful local fallback when Supabase env vars are not set
    setTimer(30)
    setStep('otp')
    addToast(
      `6-digit OTP sent to ${
        authTab === 'mobile' ? `+91 ${mobile}` : email || 'jani@xevel.in'
      }`
    )
  }

  const handleOtpChange = (index: number, value: string) => {
    const clean = value.replace(/\D/g, '').slice(-1)
    const next = [...otp]
    next[index] = clean
    setOtp(next)
    if (clean && index < 5) {
      otpRefs.current[index + 1]?.focus()
    }
  }

  const handleOtpKeyDown = (
    index: number,
    e: React.KeyboardEvent<HTMLInputElement>
  ) => {
    if (e.key === 'Backspace' && !otp[index] && index > 0) {
      otpRefs.current[index - 1]?.focus()
    }
  }

  const handleVerifyOtp = async (e: React.FormEvent) => {
    e.preventDefault()
    const token = otp.join('')
    if (token.length < 6) {
      addToast('Please enter the 6-digit OTP', 'info')
      return
    }

    if (isSupabaseConfigured && supabase) {
      setSubmitting(true)
      try {
        const result =
          authTab === 'email'
            ? await supabase.auth.verifyOtp({
                email: email.trim(),
                token,
                type: 'email',
              })
            : await supabase.auth.verifyOtp({
                phone: `+91${mobile.replace(/\D/g, '')}`,
                token,
                type: 'sms',
              })

        if (result.error) throw result.error
        if (result.data.user) {
          await hydrateFromSupabase(result.data.user.id, {
            name: fullName.trim() || result.data.user.email || 'XEVEL Customer',
            email: result.data.user.email ?? email.trim(),
            phone:
              result.data.user.phone ??
              (authTab === 'mobile' ? `+91 ${mobile}` : '+91 91234 56789'),
          })
        }
        addToast('Signed in to your XEVEL account!')
        navigate('/account')
      } catch (err) {
        const msg = err instanceof Error ? err.message : 'Invalid OTP code'
        addToast(msg, 'info')
      } finally {
        setSubmitting(false)
      }
      return
    }

    // Graceful local fallback
    loginUser({
      name: fullName.trim() || 'Jani Mohammed',
      phone: authTab === 'mobile' ? `+91 ${mobile}` : '+91 91234 56789',
      email: authTab === 'email' && email ? email : 'jani@xevel.in',
    })
    addToast('Signed in to your XEVEL account!')
    navigate('/account')
  }

  const handleGoogleLogin = async () => {
    if (isSupabaseConfigured && supabase) {
      const { error } = await supabase.auth.signInWithOAuth({
        provider: 'google',
        options: {
          redirectTo: `${window.location.origin}/account`,
        },
      })
      if (error) {
        addToast(error.message, 'info')
      }
      return
    }

    loginUser({
      name: 'Jani Mohammed',
      email: 'jani@xevel.in',
      phone: '+91 91234 56789',
    })
    addToast('Signed in with Google!')
    navigate('/account')
  }

  return (
    <div className="min-h-[82vh] xevel-hero-glow py-10 sm:py-14 px-4 sm:px-6">
      <div className="mx-auto max-w-6xl grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
        {/* Left Feature Pitch */}
        <div className="lg:col-span-6 space-y-6">
          <div className="space-y-2.5">
            <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-slate-300">
              WELCOME TO XEVEL
            </p>
            <h1
              className="text-3xl sm:text-5xl font-extrabold leading-tight text-white"
              style={{ fontFamily: 'var(--font-display)' }}
            >
              Sign in to <br />
              Your <span className="text-[#0070F3]">Account</span>
            </h1>
            <p className="text-sm text-slate-300 max-w-md">
              Access your orders, wishlist, repair requests and more.
            </p>
          </div>

          <div className="space-y-4">
            {[
              {
                icon: Package,
                title: 'Track Your Orders',
                sub: 'View and manage your purchases',
              },
              {
                icon: Wrench,
                title: 'Manage Device Repairs',
                sub: 'Book, update and view repair requests',
              },
              {
                icon: Heart,
                title: 'Your Wishlist',
                sub: 'Save products for later',
              },
              {
                icon: UserCheck,
                title: 'A Better XEVEL Experience',
                sub: 'Faster checkout and personalized service',
              },
            ].map((item) => {
              const Icon = item.icon
              return (
                <div key={item.title} className="flex items-start gap-3.5">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[#1E293B] bg-[#0B1221] text-[#3898FF]">
                    <Icon className="h-5 w-5" />
                  </div>
                  <div>
                    <div className="text-sm font-bold text-white">{item.title}</div>
                    <div className="text-xs text-slate-400">{item.sub}</div>
                  </div>
                </div>
              )
            })}
          </div>

          <div className="hidden lg:block overflow-hidden rounded-2xl border border-[#1E293B] bg-[#040812] max-w-md">
            <img
              src="/images/hero-showcase.jpg"
              alt="XEVEL devices"
              className="h-36 w-full object-cover"
            />
          </div>
        </div>

        {/* Right Auth Card */}
        <div className="lg:col-span-6 flex justify-center">
          <div className="w-full max-w-md rounded-2xl border border-[#1E293B] xevel-card-glow p-6 sm:p-8 shadow-[0_0_50px_rgba(0,112,243,0.16)]">
            {step === 'input' ? (
              <div className="space-y-5">
                <div className="text-center space-y-2">
                  <XevelLogo size="md" />
                  <h2 className="text-xl font-bold text-white pt-1">
                    {isRegisterMode ? 'Create Account' : 'Login / Register'}
                  </h2>
                  <p className="text-xs text-slate-400">
                    Enter your mobile number or email to continue.
                  </p>
                </div>

                {/* Mobile / Email Tabs */}
                <div className="grid grid-cols-2 rounded-xl border border-[#1E293B] bg-[#040812] p-1">
                  <button
                    type="button"
                    onClick={() => setAuthTab('mobile')}
                    className={`flex items-center justify-center gap-2 rounded-lg py-2.5 text-xs font-semibold transition cursor-pointer ${
                      authTab === 'mobile'
                        ? 'bg-[#0070F3] text-white'
                        : 'text-slate-400 hover:text-white'
                    }`}
                  >
                    <Smartphone className="h-4 w-4" />
                    <span>Mobile Number</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setAuthTab('email')}
                    className={`flex items-center justify-center gap-2 rounded-lg py-2.5 text-xs font-semibold transition cursor-pointer ${
                      authTab === 'email'
                        ? 'bg-[#0070F3] text-white'
                        : 'text-slate-400 hover:text-white'
                    }`}
                  >
                    <Mail className="h-4 w-4" />
                    <span>Email</span>
                  </button>
                </div>

                <form onSubmit={handleSendOtp} className="space-y-4">
                  {isRegisterMode && (
                    <div>
                      <input
                        type="text"
                        required
                        value={fullName}
                        onChange={(e) => setFullName(e.target.value)}
                        placeholder="Enter your full name"
                        className="w-full rounded-xl border border-[#1E293B] bg-[#040812] px-4 py-3 text-sm text-white placeholder-slate-500 focus:border-[#0070F3] focus:outline-none"
                      />
                    </div>
                  )}

                  {authTab === 'mobile' ? (
                    <div className="flex items-center rounded-xl border border-[#1E293B] bg-[#040812] focus-within:border-[#0070F3]">
                      <span className="border-r border-[#1E293B] px-3.5 py-3 text-sm font-semibold text-slate-300">
                        +91
                      </span>
                      <input
                        type="tel"
                        required
                        value={mobile}
                        onChange={(e) => setMobile(e.target.value)}
                        placeholder="Enter mobile number"
                        className="w-full bg-transparent px-3.5 py-3 text-sm text-white placeholder-slate-500 focus:outline-none"
                      />
                    </div>
                  ) : (
                    <input
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="Enter your email address"
                      className="w-full rounded-xl border border-[#1E293B] bg-[#040812] px-4 py-3 text-sm text-white placeholder-slate-500 focus:border-[#0070F3] focus:outline-none"
                    />
                  )}

                  <button
                    type="submit"
                    disabled={submitting}
                    className="flex w-full items-center justify-center gap-2 rounded-full bg-[#0070F3] py-3 text-sm font-semibold text-white transition hover:bg-[#005BB5] xevel-blue-glow-btn disabled:opacity-60 cursor-pointer"
                  >
                    <span>{submitting ? 'Sending...' : 'Send OTP'}</span>
                    <ArrowRight className="h-4 w-4" />
                  </button>
                </form>

                <div className="relative flex items-center py-1">
                  <div className="flex-grow border-t border-[#1E293B]" />
                  <span className="mx-3 text-xs text-slate-500">or</span>
                  <div className="flex-grow border-t border-[#1E293B]" />
                </div>

                <button
                  type="button"
                  onClick={handleGoogleLogin}
                  className="flex w-full items-center justify-center gap-2.5 rounded-full border border-[#334155] bg-[#040812] py-3 text-sm font-semibold text-white transition hover:border-[#0070F3] cursor-pointer"
                >
                  <svg className="h-4 w-4" viewBox="0 0 24 24" aria-hidden="true">
                    <path
                      fill="#EA4335"
                      d="M12 5c1.6 0 3 .6 4.1 1.6l3.1-3.1C17.3 1.7 14.8 1 12 1 7.4 1 3.5 3.6 1.6 7.4l3.7 2.8C6.2 7.2 8.9 5 12 5z"
                    />
                    <path
                      fill="#4285F4"
                      d="M23.5 12.3c0-.8-.1-1.6-.2-2.3H12v4.5h6.5c-.3 1.5-1.1 2.8-2.4 3.6l3.7 2.9c2.2-2 3.7-5 3.7-8.7z"
                    />
                    <path
                      fill="#FBBC05"
                      d="M5.3 14.8c-.2-.8-.4-1.6-.4-2.5s.2-1.7.4-2.5L1.6 7C.6 8.9 0 11.1 0 13.5s.6 4.6 1.6 6.5l3.7-2.8z"
                    />
                    <path
                      fill="#34A853"
                      d="M12 24c3.2 0 6-1.1 8-3l-3.7-2.9c-1.1.7-2.5 1.2-4.3 1.2-3.1 0-5.8-2.1-6.7-5l-3.7 2.8C3.5 21.4 7.4 24 12 24z"
                    />
                  </svg>
                  <span>Continue with Google</span>
                </button>

                <p className="text-center text-xs text-slate-400">
                  {isRegisterMode ? 'Already have an account? ' : 'New to XEVEL? '}
                  <button
                    type="button"
                    onClick={() => setIsRegisterMode(!isRegisterMode)}
                    className="font-semibold text-[#3898FF] hover:underline cursor-pointer"
                  >
                    {isRegisterMode ? 'Sign In' : 'Create an Account'}
                  </button>
                </p>
              </div>
            ) : (
              /* 6-Digit OTP Verification Screen */
              <form onSubmit={handleVerifyOtp} className="space-y-6 text-center">
                <div className="flex items-center justify-between">
                  <button
                    type="button"
                    onClick={() => setStep('input')}
                    className="inline-flex items-center gap-1 text-xs text-slate-400 hover:text-white"
                  >
                    <ChevronLeft className="h-4 w-4" />
                    <span>Back</span>
                  </button>
                  <XevelLogo size="sm" />
                  <span className="w-10" />
                </div>

                <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl border border-[#0070F3]/40 bg-[#0070F3]/15 text-[#0070F3] shadow-[0_0_25px_rgba(0,112,243,0.35)]">
                  <ShieldCheck className="h-8 w-8" />
                </div>

                <div>
                  <h2 className="text-xl font-bold text-white">Verify OTP</h2>
                  <p className="mt-1 text-xs text-slate-400">
                    Enter the 6-digit OTP sent to{' '}
                    <span className="block font-semibold text-white mt-0.5">
                      {authTab === 'mobile'
                        ? `+91 ${mobile}`
                        : email || 'jani@xevel.in'}
                    </span>
                  </p>
                </div>

                <div className="flex items-center justify-center gap-2 sm:gap-2.5">
                  {otp.map((digit, idx) => (
                    <input
                      key={idx}
                      ref={(el) => {
                        otpRefs.current[idx] = el
                      }}
                      type="text"
                      inputMode="numeric"
                      maxLength={1}
                      value={digit}
                      onChange={(e) => handleOtpChange(idx, e.target.value)}
                      onKeyDown={(e) => handleOtpKeyDown(idx, e)}
                      className="h-12 w-10 sm:w-11 rounded-xl border border-[#1E293B] bg-[#040812] text-center text-lg font-bold text-white focus:border-[#0070F3] focus:outline-none focus:ring-1 focus:ring-[#0070F3]"
                      aria-label={`OTP digit ${idx + 1}`}
                    />
                  ))}
                </div>

                <div className="text-xs text-slate-400">
                  {timer > 0 ? (
                    <span>
                      Resend OTP in{' '}
                      <span className="font-semibold text-[#3898FF]">
                        00:{timer.toString().padStart(2, '0')}
                      </span>
                    </span>
                  ) : (
                    <button
                      type="button"
                      onClick={() => {
                        setTimer(30)
                        addToast('OTP resent!')
                      }}
                      className="font-semibold text-[#3898FF] hover:underline"
                    >
                      Resend OTP
                    </button>
                  )}
                </div>

                <button
                  type="submit"
                  disabled={submitting}
                  className="flex w-full items-center justify-center gap-2 rounded-full bg-[#0070F3] py-3 text-sm font-semibold text-white transition hover:bg-[#005BB5] xevel-blue-glow-btn disabled:opacity-60 cursor-pointer"
                >
                  <span>{submitting ? 'Verifying...' : 'Verify & Login'}</span>
                  <ArrowRight className="h-4 w-4" />
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
