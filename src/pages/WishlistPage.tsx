import React from 'react'
import { Link } from 'react-router-dom'
import { Heart, ShoppingCart, Trash2, ArrowRight } from 'lucide-react'
import { useXevelStore } from '../store/useXevelStore'
import { PRODUCTS } from '../data/products'
import { ProductCard } from '../components/ProductCard'
import { TrustStrip } from '../components/TrustStrip'

export const WishlistPage: React.FC = () => {
  const wishlist = useXevelStore((s) => s.wishlist)
  const addToCart = useXevelStore((s) => s.addToCart)
  const removeFromWishlist = useXevelStore((s) => s.removeFromWishlist)
  const toggleWishlistSelected = useXevelStore((s) => s.toggleWishlistSelected)
  const toggleSelectAllWishlist = useXevelStore((s) => s.toggleSelectAllWishlist)
  const removeSelectedWishlistItems = useXevelStore(
    (s) => s.removeSelectedWishlistItems
  )
  const moveSelectedWishlistToCart = useXevelStore(
    (s) => s.moveSelectedWishlistToCart
  )

  const selectedCount = wishlist.filter((w) => w.selected).length
  const allSelected = wishlist.length > 0 && wishlist.every((w) => w.selected)

  const recommendations = PRODUCTS.filter(
    (p) => !wishlist.some((w) => w.productId === p.id)
  ).slice(0, 4)

  const handleAddSingleToCart = (productId: string) => {
    const product = PRODUCTS.find((p) => p.id === productId)
    if (product) addToCart(product, 1)
  }

  return (
    <div className="pb-16 space-y-10">
      {/* Wishlist Hero Banner */}
      <section className="relative overflow-hidden border-b border-[#1E293B] xevel-hero-glow">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 py-8 sm:py-10">
          <nav className="mb-3 flex items-center gap-2 text-xs text-slate-400">
            <Link to="/" className="hover:text-white">
              Home
            </Link>
            <span>&gt;</span>
            <span className="text-slate-200">Wishlist</span>
          </nav>

          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-slate-300">
                MY WISHLIST
              </p>
              <h1
                className="mt-1 text-3xl sm:text-4xl font-extrabold text-white"
                style={{ fontFamily: 'var(--font-display)' }}
              >
                My Wishlist{' '}
                <span className="text-[#0070F3]">
                  ({wishlist.length} {wishlist.length === 1 ? 'Item' : 'Items'})
                </span>
              </h1>
              <p className="mt-1 text-xs sm:text-sm text-slate-300">
                Your saved products, all in one place.
              </p>
            </div>

            <div className="hidden sm:flex h-24 w-24 items-center justify-center rounded-2xl border border-[#0070F3]/40 bg-[#0B1221]/80 shadow-[0_0_40px_rgba(0,112,243,0.3)]">
              <Heart className="h-12 w-12 text-[#0070F3] drop-shadow-[0_0_16px_rgba(0,112,243,0.75)]" />
            </div>
          </div>
        </div>
      </section>

      <div className="mx-auto max-w-7xl px-4 sm:px-6 space-y-10">
        {wishlist.length === 0 ? (
          <div className="rounded-2xl border border-[#1E293B] bg-[#0B1221] p-12 text-center space-y-4">
            <Heart className="mx-auto h-12 w-12 text-slate-500" />
            <h2 className="text-xl font-bold text-white">
              Your wishlist is empty
            </h2>
            <p className="text-xs sm:text-sm text-slate-400">
              Tap the heart icon on any product to save it for later.
            </p>
            <Link
              to="/shop"
              className="inline-flex items-center gap-2 rounded-full bg-[#0070F3] px-6 py-3 text-sm font-semibold text-white hover:bg-[#005BB5]"
            >
              <span>Explore Products</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        ) : (
          <div className="space-y-4">
            <div className="rounded-2xl border border-[#1E293B] bg-[#0B1221] overflow-hidden">
              {/* Bulk Header */}
              <div className="flex items-center justify-between border-b border-[#1E293B] bg-[#040812]/60 px-4 sm:px-5 py-3.5 text-xs">
                <label className="flex items-center gap-2.5 text-slate-200 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={allSelected}
                    onChange={(e) => toggleSelectAllWishlist(e.target.checked)}
                    className="h-4 w-4 rounded border-[#334155] bg-[#040812] accent-[#0070F3]"
                  />
                  <span className="font-semibold">
                    Select All ({wishlist.length})
                  </span>
                </label>

                <div className="flex items-center gap-4">
                  <button
                    type="button"
                    disabled={selectedCount === 0}
                    onClick={() => moveSelectedWishlistToCart(PRODUCTS)}
                    className="hidden sm:inline-flex items-center gap-1.5 rounded-full bg-[#0070F3] px-3.5 py-1.5 text-xs font-semibold text-white hover:bg-[#005BB5] disabled:opacity-40 cursor-pointer"
                  >
                    <ShoppingCart className="h-3.5 w-3.5" />
                    <span>Add Selected to Cart ({selectedCount})</span>
                  </button>

                  <button
                    type="button"
                    disabled={selectedCount === 0}
                    onClick={removeSelectedWishlistItems}
                    className="inline-flex items-center gap-1.5 text-slate-300 hover:text-rose-400 disabled:opacity-40 transition cursor-pointer"
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                    <span>Remove Selected</span>
                  </button>
                </div>
              </div>

              {/* Items */}
              <div className="divide-y divide-[#1E293B]">
                {wishlist.map((item) => {
                  const discount =
                    item.mrp && item.mrp > item.price
                      ? Math.round(((item.mrp - item.price) / item.mrp) * 100)
                      : 0
                  return (
                    <div
                      key={item.productId}
                      className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-4 sm:p-5"
                    >
                      <div className="flex items-center gap-3.5">
                        <input
                          type="checkbox"
                          checked={item.selected}
                          onChange={() => toggleWishlistSelected(item.productId)}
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
                            className="text-sm sm:text-base font-bold text-white hover:text-[#3898FF]"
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

                      <div className="flex flex-wrap items-center justify-between sm:justify-end gap-3 sm:gap-5 pl-7 sm:pl-0">
                        <div className="flex flex-wrap items-center gap-2">
                          <span className="text-base sm:text-lg font-extrabold text-white whitespace-nowrap">
                            ₹{item.price.toLocaleString('en-IN')}
                          </span>
                          {item.mrp && item.mrp > item.price && (
                            <>
                              <span className="text-xs text-slate-400 line-through whitespace-nowrap">
                                ₹{item.mrp.toLocaleString('en-IN')}
                              </span>
                              <span className="rounded bg-[#0070F3] px-1.5 py-0.5 text-[10px] font-bold text-white whitespace-nowrap">
                                {discount}% OFF
                              </span>
                            </>
                          )}
                        </div>

                        <div className="flex items-center gap-2.5 sm:gap-3 shrink-0">
                          <button
                            type="button"
                            onClick={() => handleAddSingleToCart(item.productId)}
                            className="inline-flex items-center gap-1.5 rounded-full border border-[#334155] bg-[#040812] px-3.5 sm:px-4 py-2 text-xs font-semibold text-white whitespace-nowrap hover:border-[#0070F3] hover:bg-[#0070F3] transition cursor-pointer"
                          >
                            <ShoppingCart className="h-3.5 w-3.5" />
                            <span>Add to Cart</span>
                          </button>

                          <button
                            type="button"
                            onClick={() => removeFromWishlist(item.productId)}
                            className="rounded-lg p-1.5 text-slate-400 hover:bg-white/5 hover:text-rose-400 transition"
                            aria-label={`Delete ${item.name}`}
                          >
                            <Trash2 className="h-4 w-4" />
                          </button>
                        </div>
                      </div>
                    </div>
                  )
                })}
              </div>
            </div>

            {/* Mobile bulk CTA */}
            <button
              type="button"
              disabled={selectedCount === 0}
              onClick={() => moveSelectedWishlistToCart(PRODUCTS)}
              className="flex sm:hidden w-full items-center justify-center gap-2 rounded-full bg-[#0070F3] py-3 text-sm font-semibold text-white disabled:opacity-40"
            >
              <ShoppingCart className="h-4 w-4" />
              <span>Add Selected to Cart ({selectedCount})</span>
            </button>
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
      </div>
    </div>
  )
}
