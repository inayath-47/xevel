import React from 'react'
import { Link } from 'react-router-dom'
import { Heart, ShoppingCart, Star } from 'lucide-react'
import type { Product } from '../types'
import { useXevelStore } from '../store/useXevelStore'

interface ProductCardProps {
  product: Product
  showRating?: boolean
  layout?: 'grid' | 'list'
}

export const ProductCard: React.FC<ProductCardProps> = ({
  product,
  showRating = false,
  layout = 'grid',
}) => {
  const addToCart = useXevelStore((s) => s.addToCart)
  const toggleWishlist = useXevelStore((s) => s.toggleWishlist)
  const isWishlisted = useXevelStore((s) =>
    s.wishlist.some((w) => w.productId === product.id)
  )

  if (layout === 'list') {
    return (
      <div className="group flex flex-col sm:flex-row items-center gap-5 rounded-xl bg-white p-4 text-[#0F172A] shadow-md transition hover:shadow-xl">
        <Link
          to={`/product/${product.slug}`}
          className="relative flex h-36 w-full sm:w-44 shrink-0 items-center justify-center rounded-xl bg-white p-3"
        >
          <img
            src={product.image}
            alt={product.name}
            onError={(e) => {
              e.currentTarget.src = '/images/products/charger.jpg'
            }}
            className="max-h-28 w-auto object-contain transition duration-300 group-hover:scale-105"
          />
        </Link>
        <div className="flex-1 w-full">
          <div className="flex items-start justify-between gap-2">
            <div>
              <Link
                to={`/product/${product.slug}`}
                className="text-base font-bold text-[#0F172A] hover:text-[#0070F3] transition"
              >
                {product.name}
              </Link>
              <p className="text-sm font-medium text-[#0070F3]">{product.subtitle}</p>
            </div>
            <button
              type="button"
              onClick={() => toggleWishlist(product)}
              className="rounded-full p-1.5 text-slate-400 hover:bg-slate-100 hover:text-rose-500 transition"
              aria-label="Toggle wishlist"
            >
              <Heart
                className={`h-5 w-5 ${
                  isWishlisted ? 'fill-[#0070F3] text-[#0070F3]' : ''
                }`}
              />
            </button>
          </div>
          <p className="mt-1.5 text-xs text-slate-500 line-clamp-2">
            {product.description}
          </p>
          <div className="mt-3 flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-3">
              <span className="text-lg font-extrabold text-[#0F172A]">
                ₹{product.price.toLocaleString('en-IN')}
              </span>
              {product.mrp && (
                <span className="text-xs text-slate-400 line-through">
                  ₹{product.mrp.toLocaleString('en-IN')}
                </span>
              )}
              <span className="inline-flex items-center gap-1 text-xs font-semibold text-slate-700">
                <Star className="h-3.5 w-3.5 fill-amber-400 text-amber-400" />
                {product.rating} ({product.reviewCount})
              </span>
            </div>
            <button
              type="button"
              disabled={!product.inStock}
              onClick={() => addToCart(product, 1)}
              className="inline-flex items-center gap-2 rounded-lg bg-[#0070F3] px-5 py-2 text-xs font-semibold text-white transition hover:bg-[#005BB5] disabled:bg-slate-300 disabled:text-slate-500"
            >
              <ShoppingCart className="h-3.5 w-3.5" />
              <span>{product.inStock ? 'Add to Cart' : 'Out of Stock'}</span>
            </button>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="group relative flex flex-col justify-between rounded-xl bg-white p-3.5 text-[#0F172A] shadow-md transition-all duration-200 hover:-translate-y-0.5 hover:shadow-[0_12px_30px_rgba(0,112,243,0.18)]">
      {/* Wishlist Button */}
      <button
        type="button"
        onClick={() => toggleWishlist(product)}
        className="absolute right-3 top-3 z-10 flex h-8 w-8 items-center justify-center rounded-full bg-white/90 text-slate-500 shadow-sm transition hover:bg-slate-100 hover:text-[#0070F3]"
        aria-label={isWishlisted ? 'Remove from wishlist' : 'Add to wishlist'}
      >
        <Heart
          className={`h-4 w-4 transition ${
            isWishlisted ? 'fill-[#0070F3] text-[#0070F3]' : 'text-slate-600'
          }`}
        />
      </button>

      {/* Product Image */}
      <Link
        to={`/product/${product.slug}`}
        className="flex h-36 sm:h-40 items-center justify-center overflow-hidden rounded-lg bg-white p-3"
      >
        <img
          src={product.image}
          alt={product.name}
          onError={(e) => {
            e.currentTarget.src = '/images/products/charger.jpg'
          }}
          className="max-h-full w-auto object-contain transition duration-300 group-hover:scale-105"
        />
      </Link>

      {/* Details */}
      <div className="mt-2.5 flex flex-1 flex-col justify-between">
        <div>
          <Link
            to={`/product/${product.slug}`}
            className="block text-[13px] font-bold leading-snug text-[#0F172A] hover:text-[#0070F3] transition line-clamp-1"
          >
            {product.name}
          </Link>
          <p className="text-[12px] font-semibold text-[#0070F3] line-clamp-1">
            {product.subtitle}
          </p>

          <div className="mt-1.5 flex items-baseline gap-2">
            <span className="text-base font-extrabold text-[#0F172A]">
              ₹{product.price.toLocaleString('en-IN')}
            </span>
            {product.mrp && product.mrp > product.price && (
              <span className="text-[11px] text-slate-400 line-through">
                ₹{product.mrp.toLocaleString('en-IN')}
              </span>
            )}
          </div>

          {showRating && (
            <div className="mt-1 flex items-center gap-1 text-[11px] font-medium text-slate-600">
              <Star className="h-3.5 w-3.5 fill-amber-400 text-amber-400" />
              <span className="font-bold text-slate-800">{product.rating}</span>
              <span className="text-slate-400">({product.reviewCount})</span>
            </div>
          )}
        </div>

        <button
          type="button"
          disabled={!product.inStock}
          onClick={() => addToCart(product, 1)}
          className="mt-3 flex w-full items-center justify-center gap-1.5 rounded-lg bg-[#0070F3] py-2 text-xs font-semibold text-white transition hover:bg-[#005BB5] active:scale-[0.99] disabled:bg-slate-300 disabled:text-slate-500 cursor-pointer"
        >
          <ShoppingCart className="h-3.5 w-3.5" />
          <span>{product.inStock ? 'Add to Cart' : 'Out of Stock'}</span>
        </button>
      </div>
    </div>
  )
}
