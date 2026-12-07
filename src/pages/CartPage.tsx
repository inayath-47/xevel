import React, { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import {
  ShoppingCart,
  Minus,
  Plus,
  Trash2,
  Lock,
  ArrowRight,
  ShieldCheck,
  RotateCcw,
  Headphones,
  CheckCircle2,
  X,
} from 'lucide-react'
import { useXevelStore } from '../store/useXevelStore'
import { PRODUCTS } from '../data/products'
import { ProductCard } from '../components/ProductCard'
import { TrustStrip } from '../components/TrustStrip'

export const CartPage: React.FC = () => {
  const navigate = useNavigate()
  const cart = useXevelStore((s) => s.cart)
  const addresses = useXevelStore((s) => s.addresses)
  const updateCartQuantity = useXevelStore((s) => s.updateCartQuantity)
  const removeFromCart = useXevelStore((s) => s.removeFromCart)
  const toggleCartItemSelected = useXevelStore((s) => s.toggleCartItemSelected)
  const toggleSelectAllCart = useXevelStore((s) => s.toggleSelectAllCart)
  const removeSelectedCartItems = useXevelStore((s) => s.removeSelectedCartItems)
  const placeOrder = useXevelStore((s) => s.placeOrder)

  const [checkoutOpen, setCheckoutOpen] = useState(false)
  const [selectedAddrId, setSelectedAddrId] = useState(
    addresses.find((a) => a.isDefault)?.id ?? addresses[0]?.id ?? ''
  )
  const [paymentMethod, setPaymentMethod] = useState<'UPI' | 'Card' | 'COD'>('UPI')
  const [placedOrderId, setPlacedOrderId] = useState<string | null>(null)

  const totalItemCount = cart.reduce((sum, i) => sum + i.quantity, 0)
  const selectedItems = cart.filter((i) => i.selected)
  const activeItems = selectedItems.length > 0 ? selectedItems : []
  const activeCount = activeItems.reduce((sum, i) => sum + i.quantity, 0)
  const subtotal = activeItems.reduce((sum, i) => sum + i.price * i.quantity, 0)
  const shipping = subtotal === 0 || subtotal > 999 ? 0 : 79
  const total = subtotal + shipping
  const allSelected = cart.length > 0 && cart.every((i) => i.selected)

  const recommendations = PRODUCTS.filter(
    (p) => !cart.some((c) => c.productId === p.id)
  ).slice(0, 4)

  const handlePlaceOrder = () => {
    const addr =
      addresses.find((a) => a.id === selectedAddrId) ?? addresses[0]
    const order = placeOrder(addr, paymentMethod)
    setPlacedOrderId(order.id)
  }

  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 py-6 sm:py-8 pb-16 space-y-10">
      {/* Breadcrumb */}
      <nav className="flex items-center gap-2 text-xs text-slate-400">
        <Link to="/" className="hover:text-white">
          Home
        </Link>
        <span>&gt;</span>
        <span className="text-slate-200">Cart</span>
      </nav>

      {/* Title */}
      <div className="flex items-center gap-3">
        <ShoppingCart className="h-7 w-7 text-[#0070F3]" />
        <div>
          <h1
            className="text-2xl sm:text-3xl font-extrabold text-white"
            style={{ fontFamily: 'var(--font-display)' }}
          >
            Your Cart{' '}
            <span className="text-base sm:text-xl font-medium text-slate-300">
              ({totalItemCount} {totalItemCount === 1 ? 'Item' : 'Items'})
            </span>
          </h1>
          <p className="text-xs sm:text-sm text-slate-400">
            Review your items and proceed to checkout.
          </p>
        </div>
      </div>

      {cart.length === 0 ? (
        <div className="rounded-2xl border border-[#1E293B] bg-[#0B1221] p-12 text-center space-y-4">
          <ShoppingCart className="mx-auto h-12 w-12 text-slate-500" />
          <h2 className="text-xl font-bold text-white">Your cart is empty</h2>
          <p className="text-xs sm:text-sm text-slate-400">
            Explore our fast chargers, cables, earbuds, and tested smartphone parts.
          </p>
          <Link
            to="/shop"
            className="inline-flex items-center gap-2 rounded-full bg-[#0070F3] px-6 py-3 text-sm font-semibold text-white hover:bg-[#005BB5]"
          >
            <span>Browse Products</span>
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 items-start">
          {/* Left: Cart Items Card */}
          <div className="lg:col-span-8 rounded-2xl border border-[#1E293B] bg-[#0B1221] overflow-hidden">
            <div className="divide-y divide-[#1E293B]">
              {cart.map((item) => (
                <div
                  key={`${item.productId}-${item.variantId}`}
                  className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-4 sm:p-5"
                >
                  <div className="flex items-center gap-3.5">
                    <input
                      type="checkbox"
                      checked={item.selected}
                      onChange={() =>
                        toggleCartItemSelected(item.productId, item.variantId)
                      }
                      className="h-4 w-4 rounded border-[#334155] bg-[#040812] accent-[#0070F3] cursor-pointer"
                      aria-label={`Select ${item.name}`}
                    />
                    <Link
                      to={`/product/${item.slug}`}
                      className="flex h-16 w-16 sm:h-20 sm:w-20 shrink-0 items-center justify-center rounded-xl bg-white p-2"
                    >
                      <img
                        src={item.image}
                        alt={item.name}
                        className="max-h-full w-auto object-contain"
                      />
                    </Link>
                    <div>
                      <Link
                        to={`/product/${item.slug}`}
                        className="text-sm sm:text-base font-bold text-white hover:text-[#3898FF] transition"
                      >
                        {item.name}
                      </Link>
                      <p className="text-xs text-slate-400">{item.subtitle}</p>
                      {item.variantLabel && (
                        <span className="mt-1.5 inline-block rounded-md bg-[#0070F3] px-2 py-0.5 text-[10px] font-semibold text-white">
                          {item.variantLabel}
                        </span>
                      )}
                    </div>
                  </div>

                  <div className="flex items-center justify-between sm:justify-end gap-5 pl-7 sm:pl-0">
                    <div className="text-base font-extrabold text-white">
                      ₹{(item.price * item.quantity).toLocaleString('en-IN')}
                    </div>

                    <div className="inline-flex items-center rounded-lg border border-[#1E293B] bg-[#040812]">
                      <button
                        type="button"
                        onClick={() =>
                          updateCartQuantity(
                            item.productId,
                            item.quantity - 1,
                            item.variantId
                          )
                        }
                        className="px-2.5 py-1.5 text-slate-300 hover:text-white"
                        aria-label="Decrease quantity"
                      >
                        <Minus className="h-3.5 w-3.5" />
                      </button>
                      <span className="min-w-[28px] text-center text-xs font-bold text-white">
                        {item.quantity}
                      </span>
                      <button
                        type="button"
                        onClick={() =>
                          updateCartQuantity(
                            item.productId,
                            item.quantity + 1,
                            item.variantId
                          )
                        }
                        className="px-2.5 py-1.5 text-slate-300 hover:text-white"
                        aria-label="Increase quantity"
                      >
                        <Plus className="h-3.5 w-3.5" />
                      </button>
                    </div>

                    <button
                      type="button"
                      onClick={() =>
                        removeFromCart(item.productId, item.variantId)
                      }
                      className="rounded-lg p-1.5 text-slate-400 hover:bg-white/5 hover:text-rose-400 transition"
                      aria-label={`Remove ${item.name}`}
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>
                </div>
              ))}
            </div>

            {/* Footer Select All / Remove Selected */}
            <div className="flex items-center justify-between border-t border-[#1E293B] bg-[#040812]/60 px-4 sm:px-5 py-3.5 text-xs">
              <label className="flex items-center gap-2.5 text-slate-200 cursor-pointer">
                <input
                  type="checkbox"
                  checked={allSelected}
                  onChange={(e) => toggleSelectAllCart(e.target.checked)}
                  className="h-4 w-4 rounded border-[#334155] bg-[#040812] accent-[#0070F3]"
                />
                <span>Select All</span>
              </label>
              <button
                type="button"
                disabled={selectedItems.length === 0}
                onClick={removeSelectedCartItems}
                className="inline-flex items-center gap-1.5 text-slate-300 hover:text-rose-400 disabled:opacity-40 transition cursor-pointer"
              >
                <Trash2 className="h-3.5 w-3.5" />
                <span>Remove Selected</span>
              </button>
            </div>
          </div>

          {/* Right: Sticky Order Summary */}
          <aside className="lg:col-span-4 lg:sticky lg:top-24 rounded-2xl border border-[#1E293B] xevel-card-glow p-5 sm:p-6 space-y-4">
            <h2 className="text-lg font-bold text-white">Order Summary</h2>

            <div className="space-y-2.5 border-b border-[#1E293B] pb-4 text-sm">
              <div className="flex justify-between text-slate-300">
                <span>
                  Subtotal ({activeCount} {activeCount === 1 ? 'Item' : 'Items'})
                </span>
                <span className="font-semibold text-white">
                  ₹{subtotal.toLocaleString('en-IN')}
                </span>
              </div>
              <div className="flex justify-between text-slate-300">
                <span>Shipping</span>
                <span
                  className={`font-semibold ${
                    shipping === 0 ? 'text-emerald-400' : 'text-white'
                  }`}
                >
                  {shipping === 0 ? 'Free' : `₹${shipping}`}
                </span>
              </div>
              {subtotal > 0 && subtotal <= 999 && (
                <p className="text-[11px] text-[#3898FF]">
                  Add ₹{(1000 - subtotal).toLocaleString('en-IN')} more for Free
                  Shipping!
                </p>
              )}
            </div>

            <div className="flex items-center justify-between text-lg font-extrabold text-white">
              <span>Total</span>
              <span>₹{total.toLocaleString('en-IN')}</span>
            </div>

            <button
              type="button"
              disabled={activeCount === 0}
              onClick={() => {
                setPlacedOrderId(null)
                setCheckoutOpen(true)
              }}
              className="flex w-full items-center justify-center gap-2 rounded-full bg-[#0070F3] py-3.5 text-sm font-semibold text-white transition hover:bg-[#005BB5] xevel-blue-glow-btn disabled:opacity-40 cursor-pointer"
            >
              <Lock className="h-4 w-4" />
              <span>Proceed to Checkout</span>
              <ArrowRight className="h-4 w-4" />
            </button>

            <div className="grid grid-cols-3 gap-2 border-t border-[#1E293B] pt-4 text-center text-[11px]">
              <div className="flex flex-col items-center gap-1">
                <ShieldCheck className="h-4 w-4 text-slate-300" />
                <span className="font-semibold text-white">Secure Checkout</span>
                <span className="text-[10px] text-slate-400">SSL Encrypted</span>
              </div>
              <div className="flex flex-col items-center gap-1">
                <RotateCcw className="h-4 w-4 text-slate-300" />
                <span className="font-semibold text-white">Easy Returns</span>
                <span className="text-[10px] text-slate-400">Hassle-free</span>
              </div>
              <div className="flex flex-col items-center gap-1">
                <Headphones className="h-4 w-4 text-slate-300" />
                <span className="font-semibold text-white">Support</span>
                <span className="text-[10px] text-slate-400">Quick Assistance</span>
              </div>
            </div>
          </aside>
        </div>
      )}

      {/* You May Also Like */}
      {recommendations.length > 0 && (
        <section className="space-y-4">
          <div className="flex items-center justify-between">
            <h2
              className="text-xl font-bold text-white"
              style={{ fontFamily: 'var(--font-display)' }}
            >
              You May Also Like
            </h2>
            <Link
              to="/shop"
              className="text-xs font-medium text-[#3898FF] hover:text-white"
            >
              View All Products &rarr;
            </Link>
          </div>
          <div className="grid grid-cols-2 gap-3.5 sm:grid-cols-4">
            {recommendations.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        </section>
      )}

      <TrustStrip variant="commerce" />

      {/* Checkout Modal */}
      {checkoutOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div
            className="fixed inset-0 bg-black/75 backdrop-blur-sm"
            onClick={() => setCheckoutOpen(false)}
          />
          <div className="relative z-10 w-full max-w-md rounded-2xl border border-[#1E293B] bg-[#0B1221] p-6 shadow-2xl space-y-4">
            <div className="flex items-center justify-between border-b border-[#1E293B] pb-3">
              <h3 className="text-lg font-bold text-white">
                {placedOrderId ? 'Order Confirmed!' : 'Express Checkout'}
              </h3>
              <button
                type="button"
                onClick={() => setCheckoutOpen(false)}
                className="rounded-lg p-1 text-slate-400 hover:text-white"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {placedOrderId ? (
              <div className="space-y-4 text-center py-2">
                <CheckCircle2 className="mx-auto h-14 w-14 text-emerald-400" />
                <div>
                  <p className="text-base font-bold text-white">
                    Order #{placedOrderId}
                  </p>
                  <p className="mt-1 text-xs text-slate-300">
                    Thank you for shopping with XEVEL! Your items are being packed in
                    Rajahmundry.
                  </p>
                </div>
                <div className="flex gap-3">
                  <button
                    type="button"
                    onClick={() => {
                      setCheckoutOpen(false)
                      navigate('/account?tab=orders')
                    }}
                    className="flex-1 rounded-full bg-[#0070F3] py-2.5 text-xs font-semibold text-white hover:bg-[#005BB5]"
                  >
                    View My Orders
                  </button>
                  <button
                    type="button"
                    onClick={() => setCheckoutOpen(false)}
                    className="flex-1 rounded-full border border-[#334155] py-2.5 text-xs font-semibold text-white"
                  >
                    Continue Shopping
                  </button>
                </div>
              </div>
            ) : (
              <>
                <div className="space-y-2">
                  <label className="text-xs font-semibold text-slate-300">
                    Delivery Address
                  </label>
                  <div className="space-y-2">
                    {addresses.map((addr) => (
                      <label
                        key={addr.id}
                        className={`flex items-start gap-2.5 rounded-xl border p-3 text-xs cursor-pointer ${
                          selectedAddrId === addr.id
                            ? 'border-[#0070F3] bg-[#0070F3]/10'
                            : 'border-[#1E293B] bg-[#040812]'
                        }`}
                      >
                        <input
                          type="radio"
                          name="address"
                          checked={selectedAddrId === addr.id}
                          onChange={() => setSelectedAddrId(addr.id)}
                          className="mt-0.5 accent-[#0070F3]"
                        />
                        <div>
                          <span className="font-bold text-white">
                            {addr.label} • {addr.fullName}
                          </span>
                          <p className="text-slate-400 mt-0.5">
                            {addr.street}, {addr.city}, {addr.state} - {addr.pincode}
                          </p>
                        </div>
                      </label>
                    ))}
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="text-xs font-semibold text-slate-300">
                    Payment Method
                  </label>
                  <div className="grid grid-cols-3 gap-2">
                    {(['UPI', 'Card', 'COD'] as const).map((method) => (
                      <button
                        key={method}
                        type="button"
                        onClick={() => setPaymentMethod(method)}
                        className={`rounded-xl border py-2.5 text-xs font-semibold transition cursor-pointer ${
                          paymentMethod === method
                            ? 'border-[#0070F3] bg-[#0070F3] text-white'
                            : 'border-[#1E293B] bg-[#040812] text-slate-300'
                        }`}
                      >
                        {method === 'UPI'
                          ? 'UPI / GPay'
                          : method === 'Card'
                            ? 'Debit/Credit'
                            : 'Cash / Pay'}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="flex justify-between border-t border-[#1E293B] pt-3 text-sm font-bold text-white">
                  <span>Payable Total</span>
                  <span>₹{total.toLocaleString('en-IN')}</span>
                </div>

                <button
                  type="button"
                  onClick={handlePlaceOrder}
                  className="w-full rounded-full bg-[#0070F3] py-3 text-sm font-semibold text-white hover:bg-[#005BB5] xevel-blue-glow-btn cursor-pointer"
                >
                  Confirm &amp; Pay ₹{total.toLocaleString('en-IN')}
                </button>
              </>
            )}
          </div>
        </div>
      )}
    </div>
  )
}
