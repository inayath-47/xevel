import React, { useState, useEffect } from 'react'
import { Link, useNavigate, useSearchParams } from 'react-router-dom'
import {
  Home,
  Package,
  Wrench,
  MapPin,
  Heart,
  User,
  LogOut,
  Edit3,
  ChevronRight,
  ShoppingBag,
  Plus,
  Trash2,
  CheckCircle2,
} from 'lucide-react'
import { useXevelStore } from '../store/useXevelStore'

type AccountTab = 'overview' | 'orders' | 'repairs' | 'addresses' | 'details'

export const AccountPage: React.FC = () => {
  const navigate = useNavigate()
  const [searchParams, setSearchParams] = useSearchParams()
  const tabParam = searchParams.get('tab') as AccountTab | null

  const isLoggedIn = useXevelStore((s) => s.isLoggedIn)
  const user = useXevelStore((s) => s.user)
  const orders = useXevelStore((s) => s.orders)
  const repairRequests = useXevelStore((s) => s.repairRequests)
  const wishlist = useXevelStore((s) => s.wishlist)
  const addresses = useXevelStore((s) => s.addresses)
  const logoutUser = useXevelStore((s) => s.logoutUser)
  const updateProfile = useXevelStore((s) => s.updateProfile)
  const addAddress = useXevelStore((s) => s.addAddress)
  const removeAddress = useXevelStore((s) => s.removeAddress)
  const setDefaultAddress = useXevelStore((s) => s.setDefaultAddress)
  const addToast = useXevelStore((s) => s.addToast)

  const activeTab: AccountTab =
    tabParam &&
    ['overview', 'orders', 'repairs', 'addresses', 'details'].includes(tabParam)
      ? tabParam
      : 'overview'

  // Profile form state
  const [editName, setEditName] = useState(user.name)
  const [editEmail, setEditEmail] = useState(user.email)
  const [editPhone, setEditPhone] = useState(user.phone)

  // New address state
  const [showAddrForm, setShowAddrForm] = useState(false)
  const [addrLabel, setAddrLabel] = useState('Home')
  const [addrStreet, setAddrStreet] = useState('')
  const [addrCity, setAddrCity] = useState('Rajahmundry')
  const [addrState, setAddrState] = useState('Andhra Pradesh')
  const [addrPin, setAddrPin] = useState('')

  useEffect(() => {
    if (!isLoggedIn) {
      navigate('/login')
    }
  }, [isLoggedIn, navigate])

  const switchTab = (tab: AccountTab) => {
    if (tab === 'overview') {
      searchParams.delete('tab')
    } else {
      searchParams.set('tab', tab)
    }
    setSearchParams(searchParams)
  }

  const handleSaveProfile = (e: React.FormEvent) => {
    e.preventDefault()
    updateProfile({
      name: editName.trim() || user.name,
      email: editEmail.trim() || user.email,
      phone: editPhone.trim() || user.phone,
    })
    addToast('Account details updated!')
  }

  const handleAddAddress = (e: React.FormEvent) => {
    e.preventDefault()
    addAddress({
      label: addrLabel,
      fullName: user.name,
      phone: user.phone,
      street: addrStreet,
      city: addrCity,
      state: addrState,
      pincode: addrPin,
      isDefault: false,
    })
    setAddrStreet('')
    setAddrPin('')
    setShowAddrForm(false)
    addToast('New address saved!')
  }

  const handleLogout = () => {
    logoutUser()
    addToast('Logged out successfully', 'info')
    navigate('/login')
  }

  const statusBadge = (status: string) => {
    if (status === 'Delivered' || status === 'Confirmed' || status === 'Completed') {
      return 'bg-emerald-500/20 text-emerald-400 border-emerald-500/30'
    }
    return 'bg-[#0070F3]/20 text-[#3898FF] border-[#0070F3]/40'
  }

  const sidebarItems: {
    id: AccountTab | 'wishlist' | 'logout'
    label: string
    icon: React.ComponentType<{ className?: string }>
  }[] = [
    { id: 'overview', label: 'Account Overview', icon: Home },
    { id: 'orders', label: 'My Orders', icon: Package },
    { id: 'repairs', label: 'Repair Requests', icon: Wrench },
    { id: 'addresses', label: 'My Addresses', icon: MapPin },
    { id: 'wishlist', label: 'Wishlist', icon: Heart },
    { id: 'details', label: 'Account Details', icon: User },
    { id: 'logout', label: 'Logout', icon: LogOut },
  ]

  return (
    <div className="pb-16 space-y-8">
      {/* Header Banner */}
      <section className="relative overflow-hidden border-b border-[#1E293B] xevel-hero-glow">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 py-7 sm:py-9">
          <nav className="mb-3 flex items-center gap-2 text-xs text-slate-400">
            <Link to="/" className="hover:text-white">
              Home
            </Link>
            <span>&gt;</span>
            <span className="text-slate-200">My Account</span>
          </nav>

          <div className="grid grid-cols-1 items-center gap-6 md:grid-cols-12">
            <div className="md:col-span-7">
              <h1
                className="text-3xl sm:text-4xl font-extrabold text-white"
                style={{ fontFamily: 'var(--font-display)' }}
              >
                My Account
              </h1>
              <p className="mt-1 text-xs sm:text-sm text-slate-300">
                Manage your orders, repairs, addresses and more
              </p>
            </div>
            <div className="hidden md:block md:col-span-5">
              <div className="overflow-hidden rounded-2xl border border-[#1E293B] bg-[#040812]">
                <img
                  src="/images/hero-showcase.jpg"
                  alt="XEVEL Accessories"
                  className="h-28 w-full object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 items-start">
          {/* Left Sidebar (Desktop) */}
          <aside className="lg:col-span-3 rounded-2xl border border-[#1E293B] bg-[#0B1221] p-3 space-y-1">
            {sidebarItems.map((item) => {
              const Icon = item.icon
              const active = activeTab === item.id
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => {
                    if (item.id === 'wishlist') {
                      navigate('/wishlist')
                    } else if (item.id === 'logout') {
                      handleLogout()
                    } else {
                      switchTab(item.id)
                    }
                  }}
                  className={`flex w-full items-center justify-between rounded-xl px-3.5 py-2.5 text-sm font-medium transition cursor-pointer ${
                    active
                      ? 'bg-[#0070F3] text-white shadow-[0_0_16px_rgba(0,112,243,0.4)]'
                      : item.id === 'logout'
                        ? 'text-slate-300 hover:bg-rose-500/10 hover:text-rose-400'
                        : 'text-slate-300 hover:bg-white/5 hover:text-white'
                  }`}
                >
                  <span className="flex items-center gap-3">
                    <Icon className="h-4 w-4" />
                    <span>{item.label}</span>
                  </span>
                  <ChevronRight className="h-4 w-4 opacity-50 lg:hidden" />
                </button>
              )
            })}
          </aside>

          {/* Main Dashboard Area */}
          <div className="lg:col-span-9 space-y-6">
            {/* User Header Banner */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 rounded-2xl border border-[#1E293B] xevel-card-glow p-5">
              <div className="flex items-center gap-4">
                <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full border-2 border-[#0070F3] bg-[#040812] text-[#3898FF]">
                  <User className="h-7 w-7" />
                </div>
                <div>
                  <h2 className="text-lg font-bold text-white">
                    Hello, {user.name}
                  </h2>
                  <p className="text-xs text-slate-400">{user.email}</p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => switchTab('details')}
                className="inline-flex items-center gap-2 self-start sm:self-auto rounded-full border border-[#334155] bg-[#040812] px-4 py-2 text-xs font-semibold text-white hover:border-[#0070F3] transition cursor-pointer"
              >
                <Edit3 className="h-3.5 w-3.5" />
                <span>Edit Profile</span>
              </button>
            </div>

            {/* 4 Stat Cards */}
            <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
              {[
                {
                  icon: Package,
                  count: orders.length,
                  label: 'Orders',
                  onClick: () => switchTab('orders'),
                },
                {
                  icon: Wrench,
                  count: repairRequests.length,
                  label:
                    repairRequests.length === 1
                      ? 'Repair Request'
                      : 'Repair Requests',
                  onClick: () => switchTab('repairs'),
                },
                {
                  icon: Heart,
                  count: wishlist.length,
                  label: 'Wishlist Items',
                  onClick: () => navigate('/wishlist'),
                },
                {
                  icon: MapPin,
                  count: addresses.length,
                  label: 'Saved Addresses',
                  onClick: () => switchTab('addresses'),
                },
              ].map((stat, idx) => {
                const Icon = stat.icon
                return (
                  <button
                    key={stat.label}
                    type="button"
                    onClick={stat.onClick}
                    className={`flex flex-col items-center justify-center rounded-2xl border p-4 text-center transition cursor-pointer ${
                      idx === 0
                        ? 'border-[#0070F3]/60 xevel-card-glow'
                        : 'border-[#1E293B] bg-[#0B1221] hover:border-[#0070F3]/60'
                    }`}
                  >
                    <Icon className="h-6 w-6 text-[#3898FF] mb-2" />
                    <div className="text-2xl font-extrabold text-white">
                      {stat.count}
                    </div>
                    <div className="text-xs text-slate-400">{stat.label}</div>
                  </button>
                )
              })}
            </div>

            {/* Tab Views */}
            {activeTab === 'overview' && (
              <>
                <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
                  {/* Recent Orders */}
                  <div className="rounded-2xl border border-[#1E293B] bg-[#0B1221] p-5 space-y-4">
                    <div className="flex items-center justify-between">
                      <h3 className="text-base font-bold text-white">
                        Recent Orders
                      </h3>
                      <button
                        type="button"
                        onClick={() => switchTab('orders')}
                        className="text-xs font-medium text-[#3898FF] hover:text-white"
                      >
                        View All Orders &rarr;
                      </button>
                    </div>
                    <div className="divide-y divide-[#1E293B]">
                      {orders.slice(0, 3).map((order) => (
                        <div
                          key={order.id}
                          className="flex items-center justify-between gap-3 py-3 first:pt-0 last:pb-0"
                        >
                          <div className="flex items-center gap-3">
                            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-white p-1">
                              <img
                                src={order.image}
                                alt={order.id}
                                className="max-h-full w-auto object-contain"
                              />
                            </div>
                            <div>
                              <div className="text-xs font-bold text-white">
                                Order #{order.id}
                              </div>
                              <div className="text-[11px] text-slate-400">
                                {order.itemCount}{' '}
                                {order.itemCount === 1 ? 'Item' : 'Items'} • ₹
                                {order.total.toLocaleString('en-IN')}
                              </div>
                            </div>
                          </div>
                          <div className="text-right">
                            <span
                              className={`inline-block rounded-full border px-2.5 py-0.5 text-[10px] font-semibold ${statusBadge(
                                order.status
                              )}`}
                            >
                              {order.status}
                            </span>
                            <div className="mt-1 text-[10px] text-slate-400">
                              {order.date}
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Recent Repair Requests */}
                  <div className="rounded-2xl border border-[#1E293B] bg-[#0B1221] p-5 space-y-4">
                    <div className="flex items-center justify-between">
                      <h3 className="text-base font-bold text-white">
                        Recent Repair Requests
                      </h3>
                      <button
                        type="button"
                        onClick={() => switchTab('repairs')}
                        className="text-xs font-medium text-[#3898FF] hover:text-white"
                      >
                        View All Requests &rarr;
                      </button>
                    </div>
                    <div className="space-y-3">
                      {repairRequests.slice(0, 3).map((req) => (
                        <div
                          key={req.id}
                          className="flex items-center justify-between gap-3 rounded-xl border border-[#1E293B] bg-[#040812] p-3"
                        >
                          <div className="flex items-center gap-3">
                            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-white p-1">
                              <img
                                src={req.image}
                                alt={req.deviceModel}
                                className="max-h-full w-auto object-contain"
                              />
                            </div>
                            <div>
                              <div className="text-xs font-bold text-white">
                                Request #{req.id}
                              </div>
                              <div className="text-[11px] text-slate-400">
                                {req.deviceModel} - {req.repairType}
                              </div>
                              <span
                                className={`mt-1 inline-block rounded-full border px-2 py-0.5 text-[10px] font-semibold ${statusBadge(
                                  req.status
                                )}`}
                              >
                                {req.status}
                              </span>
                            </div>
                          </div>
                          <div className="text-[11px] text-slate-400 shrink-0">
                            {req.createdAt}
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Quick Actions */}
                <div className="space-y-3">
                  <h3 className="text-base font-bold text-white">Quick Actions</h3>
                  <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
                    {[
                      {
                        icon: ShoppingBag,
                        title: 'Continue Shopping',
                        sub: 'Explore latest products',
                        onClick: () => navigate('/shop'),
                      },
                      {
                        icon: Wrench,
                        title: 'Book a Repair',
                        sub: 'Schedule device repair',
                        onClick: () => navigate('/repair'),
                      },
                      {
                        icon: Heart,
                        title: 'View Wishlist',
                        sub: 'Your saved items',
                        onClick: () => navigate('/wishlist'),
                      },
                      {
                        icon: MapPin,
                        title: 'Manage Addresses',
                        sub: 'Add or edit addresses',
                        onClick: () => switchTab('addresses'),
                      },
                    ].map((act) => {
                      const Icon = act.icon
                      return (
                        <button
                          key={act.title}
                          type="button"
                          onClick={act.onClick}
                          className="flex items-center justify-between gap-2 rounded-2xl border border-[#1E293B] bg-[#0B1221] p-4 text-left hover:border-[#0070F3] transition cursor-pointer"
                        >
                          <div className="flex items-center gap-3">
                            <Icon className="h-5 w-5 shrink-0 text-[#3898FF]" />
                            <div>
                              <div className="text-xs font-bold text-white">
                                {act.title}
                              </div>
                              <div className="text-[10px] text-slate-400">
                                {act.sub}
                              </div>
                            </div>
                          </div>
                          <ChevronRight className="h-4 w-4 shrink-0 text-slate-500" />
                        </button>
                      )
                    })}
                  </div>
                </div>
              </>
            )}

            {activeTab === 'orders' && (
              <div className="rounded-2xl border border-[#1E293B] bg-[#0B1221] p-5 space-y-4">
                <h3 className="text-lg font-bold text-white">All Orders</h3>
                <div className="space-y-3">
                  {orders.map((order) => (
                    <div
                      key={order.id}
                      className="rounded-xl border border-[#1E293B] bg-[#040812] p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
                    >
                      <div className="flex items-center gap-3.5">
                        <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-xl bg-white p-1.5">
                          <img
                            src={order.image}
                            alt={order.id}
                            className="max-h-full w-auto object-contain"
                          />
                        </div>
                        <div>
                          <div className="text-sm font-bold text-white">
                            Order #{order.id}
                          </div>
                          <div className="text-xs text-slate-400">
                            Placed on {order.date} • {order.itemCount} items
                          </div>
                          <div className="mt-1 text-xs text-slate-300">
                            {order.items.map((i) => `${i.name} (x${i.quantity})`).join(', ')}
                          </div>
                        </div>
                      </div>
                      <div className="flex sm:flex-col items-center sm:items-end justify-between gap-2">
                        <span className="text-base font-extrabold text-white">
                          ₹{order.total.toLocaleString('en-IN')}
                        </span>
                        <span
                          className={`rounded-full border px-3 py-0.5 text-[11px] font-semibold ${statusBadge(
                            order.status
                          )}`}
                        >
                          {order.status}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {activeTab === 'repairs' && (
              <div className="rounded-2xl border border-[#1E293B] bg-[#0B1221] p-5 space-y-4">
                <div className="flex items-center justify-between">
                  <h3 className="text-lg font-bold text-white">
                    My Repair Requests
                  </h3>
                  <Link
                    to="/repair"
                    className="rounded-full bg-[#0070F3] px-4 py-1.5 text-xs font-semibold text-white hover:bg-[#005BB5]"
                  >
                    + New Repair
                  </Link>
                </div>
                <div className="space-y-3">
                  {repairRequests.map((req) => (
                    <div
                      key={req.id}
                      className="rounded-xl border border-[#1E293B] bg-[#040812] p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
                    >
                      <div className="flex items-center gap-3.5">
                        <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-xl bg-white p-1.5">
                          <img
                            src={req.image}
                            alt={req.deviceModel}
                            className="max-h-full w-auto object-contain"
                          />
                        </div>
                        <div>
                          <div className="text-sm font-bold text-white">
                            Request #{req.id} — {req.deviceModel}
                          </div>
                          <div className="text-xs text-[#3898FF]">
                            {req.repairType} •{' '}
                            {req.serviceMode === 'walk-in'
                              ? 'Walk-in (Rajahmundry)'
                              : 'Mail-in Courier'}
                          </div>
                          <div className="text-[11px] text-slate-400 mt-0.5">
                            Scheduled: {req.preferredDate} • Est. ₹
                            {req.estimatedPrice.toLocaleString('en-IN')}
                          </div>
                        </div>
                      </div>
                      <span
                        className={`self-start sm:self-center rounded-full border px-3 py-1 text-xs font-semibold ${statusBadge(
                          req.status
                        )}`}
                      >
                        {req.status}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {activeTab === 'addresses' && (
              <div className="rounded-2xl border border-[#1E293B] bg-[#0B1221] p-5 space-y-4">
                <div className="flex items-center justify-between">
                  <h3 className="text-lg font-bold text-white">
                    Saved Addresses
                  </h3>
                  <button
                    type="button"
                    onClick={() => setShowAddrForm(!showAddrForm)}
                    className="inline-flex items-center gap-1.5 rounded-full bg-[#0070F3] px-4 py-1.5 text-xs font-semibold text-white hover:bg-[#005BB5] cursor-pointer"
                  >
                    <Plus className="h-3.5 w-3.5" />
                    <span>Add Address</span>
                  </button>
                </div>

                {showAddrForm && (
                  <form
                    onSubmit={handleAddAddress}
                    className="rounded-xl border border-[#0070F3]/40 bg-[#040812] p-4 space-y-3"
                  >
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      <input
                        type="text"
                        required
                        value={addrLabel}
                        onChange={(e) => setAddrLabel(e.target.value)}
                        placeholder="Label (Home / Work)"
                        className="rounded-lg border border-[#1E293B] bg-[#0B1221] px-3 py-2 text-xs text-white"
                      />
                      <input
                        type="text"
                        required
                        value={addrPin}
                        onChange={(e) => setAddrPin(e.target.value)}
                        placeholder="Pincode (e.g. 533103)"
                        className="rounded-lg border border-[#1E293B] bg-[#0B1221] px-3 py-2 text-xs text-white"
                      />
                    </div>
                    <input
                      type="text"
                      required
                      value={addrStreet}
                      onChange={(e) => setAddrStreet(e.target.value)}
                      placeholder="Street / Door No. / Landmark"
                      className="w-full rounded-lg border border-[#1E293B] bg-[#0B1221] px-3 py-2 text-xs text-white"
                    />
                    <div className="grid grid-cols-2 gap-3">
                      <input
                        type="text"
                        required
                        value={addrCity}
                        onChange={(e) => setAddrCity(e.target.value)}
                        placeholder="City"
                        className="rounded-lg border border-[#1E293B] bg-[#0B1221] px-3 py-2 text-xs text-white"
                      />
                      <input
                        type="text"
                        required
                        value={addrState}
                        onChange={(e) => setAddrState(e.target.value)}
                        placeholder="State"
                        className="rounded-lg border border-[#1E293B] bg-[#0B1221] px-3 py-2 text-xs text-white"
                      />
                    </div>
                    <button
                      type="submit"
                      className="rounded-full bg-[#0070F3] px-5 py-2 text-xs font-semibold text-white"
                    >
                      Save Address
                    </button>
                  </form>
                )}

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                  {addresses.map((addr) => (
                    <div
                      key={addr.id}
                      className={`rounded-xl border p-4 space-y-2 ${
                        addr.isDefault
                          ? 'border-[#0070F3] bg-[#0070F3]/10'
                          : 'border-[#1E293B] bg-[#040812]'
                      }`}
                    >
                      <div className="flex items-center justify-between">
                        <span className="inline-flex items-center gap-1.5 text-xs font-bold text-white">
                          <MapPin className="h-3.5 w-3.5 text-[#3898FF]" />
                          {addr.label}
                          {addr.isDefault && (
                            <span className="rounded bg-[#0070F3] px-1.5 py-0.5 text-[10px]">
                              Default
                            </span>
                          )}
                        </span>
                        <button
                          type="button"
                          onClick={() => removeAddress(addr.id)}
                          className="text-slate-400 hover:text-rose-400"
                          aria-label="Delete address"
                        >
                          <Trash2 className="h-3.5 w-3.5" />
                        </button>
                      </div>
                      <p className="text-xs font-semibold text-slate-200">
                        {addr.fullName} • {addr.phone}
                      </p>
                      <p className="text-xs text-slate-400">
                        {addr.street}, {addr.city}, {addr.state} - {addr.pincode}
                      </p>
                      {!addr.isDefault && (
                        <button
                          type="button"
                          onClick={() => setDefaultAddress(addr.id)}
                          className="text-[11px] font-semibold text-[#3898FF] hover:underline"
                        >
                          Set as Default
                        </button>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            )}

            {activeTab === 'details' && (
              <form
                onSubmit={handleSaveProfile}
                className="rounded-2xl border border-[#1E293B] bg-[#0B1221] p-5 sm:p-6 space-y-4 max-w-xl"
              >
                <h3 className="text-lg font-bold text-white">Account Details</h3>
                <div>
                  <label className="mb-1 block text-xs font-medium text-slate-300">
                    Full Name
                  </label>
                  <input
                    type="text"
                    required
                    value={editName}
                    onChange={(e) => setEditName(e.target.value)}
                    className="w-full rounded-xl border border-[#1E293B] bg-[#040812] px-3.5 py-2.5 text-sm text-white focus:border-[#0070F3] focus:outline-none"
                  />
                </div>
                <div>
                  <label className="mb-1 block text-xs font-medium text-slate-300">
                    Email Address
                  </label>
                  <input
                    type="email"
                    required
                    value={editEmail}
                    onChange={(e) => setEditEmail(e.target.value)}
                    className="w-full rounded-xl border border-[#1E293B] bg-[#040812] px-3.5 py-2.5 text-sm text-white focus:border-[#0070F3] focus:outline-none"
                  />
                </div>
                <div>
                  <label className="mb-1 block text-xs font-medium text-slate-300">
                    Mobile Number
                  </label>
                  <input
                    type="tel"
                    required
                    value={editPhone}
                    onChange={(e) => setEditPhone(e.target.value)}
                    className="w-full rounded-xl border border-[#1E293B] bg-[#040812] px-3.5 py-2.5 text-sm text-white focus:border-[#0070F3] focus:outline-none"
                  />
                </div>
                <button
                  type="submit"
                  className="inline-flex items-center gap-2 rounded-full bg-[#0070F3] px-6 py-2.5 text-sm font-semibold text-white hover:bg-[#005BB5] cursor-pointer"
                >
                  <CheckCircle2 className="h-4 w-4" />
                  <span>Save Changes</span>
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
