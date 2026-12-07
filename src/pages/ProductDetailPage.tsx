import React, { useState, useEffect } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import {
  Heart,
  ShoppingCart,
  Zap,
  Star,
  Minus,
  Plus,
  Truck,
  ShieldCheck,
  RotateCcw,
  Lock,
  CheckCircle2,
  ChevronUp,
  ChevronDown,
  Cpu,
  Feather,
  Cable,
} from 'lucide-react'
import { PRODUCTS } from '../data/products'
import { useXevelStore } from '../store/useXevelStore'
import { ProductCard } from '../components/ProductCard'

export const ProductDetailPage: React.FC = () => {
  const { slug } = useParams<{ slug: string }>()
  const product = PRODUCTS.find((p) => p.slug === slug) ?? PRODUCTS[0]
  return <ProductDetailView key={product.id} product={product} />
}

const ProductDetailView: React.FC<{ product: (typeof PRODUCTS)[number] }> = ({
  product,
}) => {
  const navigate = useNavigate()

  const addToCart = useXevelStore((s) => s.addToCart)
  const toggleWishlist = useXevelStore((s) => s.toggleWishlist)
  const isWishlisted = useXevelStore((s) =>
    s.wishlist.some((w) => w.productId === product.id)
  )

  const [selectedVariantId, setSelectedVariantId] = useState<string>(
    product.variants?.[0]?.id ?? ''
  )
  const [quantity, setQuantity] = useState(1)
  const [activeThumbIdx, setActiveThumbIdx] = useState(0)

  useEffect(() => {
    window.scrollTo(0, 0)
  }, [product.id])

  const activeVariant = product.variants?.find((v) => v.id === selectedVariantId)
  const activePrice = activeVariant?.price ?? product.price
  const activeMrp = activeVariant?.mrp ?? product.mrp
  const activeSku = activeVariant?.sku ?? product.sku
  const discountPct =
    activeMrp && activeMrp > activePrice
      ? Math.round(((activeMrp - activePrice) / activeMrp) * 100)
      : 0

  const gallery =
    product.gallery.length > 0 ? product.gallery : [product.image]

  const highlights = product.highlights ?? [
    { title: 'Fast', subtitle: 'Performance', icon: 'zap' },
    { title: 'Universal', subtitle: 'Compatibility', icon: 'cable' },
    { title: 'Safe & Reliable', subtitle: 'Multi Protection', icon: 'shield' },
    { title: 'XEVEL Tested', subtitle: 'Quality Assured', icon: 'cpu' },
    { title: 'Compact &', subtitle: 'Travel Friendly', icon: 'feather' },
  ]

  const getHighlightIcon = (icon: string) => {
    switch (icon) {
      case 'zap':
        return Zap
      case 'cable':
        return Cable
      case 'shield':
        return ShieldCheck
      case 'cpu':
        return Cpu
      default:
        return Feather
    }
  }

  const relatedProducts = PRODUCTS.filter((p) => p.id !== product.id).slice(0, 4)

  const handleBuyNow = () => {
    addToCart(product, quantity, selectedVariantId || undefined)
    navigate('/cart')
  }

  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 py-6 sm:py-8 pb-16 space-y-10">
      {/* Breadcrumbs */}
      <nav className="flex flex-wrap items-center gap-2 text-xs text-slate-400">
        <Link to="/" className="hover:text-white transition">
          Home
        </Link>
        <span>&gt;</span>
        <Link
          to={`/shop?category=${encodeURIComponent(product.category)}`}
          className="hover:text-white transition"
        >
          {product.category}
        </Link>
        <span>&gt;</span>
        <span className="text-slate-200 font-medium">{product.name}</span>
      </nav>

      {/* Main Product Section */}
      <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
        {/* Left: Thumbnails + White Main Image */}
        <div className="lg:col-span-6 flex flex-col-reverse sm:flex-row gap-3.5">
          {/* Thumbnails */}
          <div className="flex sm:flex-col items-center gap-2.5 overflow-x-auto sm:overflow-visible">
            <button
              type="button"
              onClick={() =>
                setActiveThumbIdx(
                  (prev) => (prev - 1 + gallery.length) % gallery.length
                )
              }
              className="hidden sm:flex h-7 w-7 items-center justify-center rounded-full border border-[#1E293B] bg-[#0B1221] text-slate-400 hover:text-white"
              aria-label="Previous image"
            >
              <ChevronUp className="h-4 w-4" />
            </button>
            {gallery.map((img, idx) => (
              <button
                key={idx}
                type="button"
                onClick={() => setActiveThumbIdx(idx)}
                className={`h-16 w-16 shrink-0 overflow-hidden rounded-xl bg-white p-1.5 border-2 transition ${
                  idx === activeThumbIdx
                    ? 'border-[#0070F3] shadow-[0_0_12px_rgba(0,112,243,0.4)]'
                    : 'border-transparent opacity-80 hover:opacity-100'
                }`}
              >
                <img
                  src={img}
                  alt={`${product.name} view ${idx + 1}`}
                  className="h-full w-full object-contain"
                />
              </button>
            ))}
            <button
              type="button"
              onClick={() =>
                setActiveThumbIdx((prev) => (prev + 1) % gallery.length)
              }
              className="hidden sm:flex h-7 w-7 items-center justify-center rounded-full border border-[#1E293B] bg-[#0B1221] text-slate-400 hover:text-white"
              aria-label="Next image"
            >
              <ChevronDown className="h-4 w-4" />
            </button>
          </div>

          {/* Main Image Container */}
          <div className="relative flex-1 flex items-center justify-center rounded-2xl bg-white p-8 sm:p-12 min-h-[320px] sm:min-h-[420px] shadow-xl">
            <button
              type="button"
              onClick={() => toggleWishlist(product)}
              className="absolute right-4 top-4 flex h-10 w-10 items-center justify-center rounded-full border border-slate-200 bg-white text-slate-600 shadow-sm hover:text-[#0070F3] transition"
              aria-label="Toggle wishlist"
            >
              <Heart
                className={`h-5 w-5 ${
                  isWishlisted ? 'fill-[#0070F3] text-[#0070F3]' : ''
                }`}
              />
            </button>
            <img
              src={gallery[activeThumbIdx]}
              alt={product.name}
              onError={(e) => {
                e.currentTarget.src = '/images/products/charger.jpg'
              }}
              className="max-h-72 sm:max-h-80 w-auto object-contain"
            />
          </div>
        </div>

        {/* Right: Info & Actions */}
        <div className="lg:col-span-6 space-y-5">
          <div>
            <h1
              className="text-2xl sm:text-3xl font-extrabold text-white"
              style={{ fontFamily: 'var(--font-display)' }}
            >
              {product.name}
            </h1>
            <p className="mt-1 text-sm sm:text-base font-medium text-slate-300">
              {product.subtitle}
            </p>

            <div className="mt-2.5 flex flex-wrap items-center gap-3 text-xs sm:text-sm">
              <div className="flex items-center gap-1 text-amber-400">
                {[1, 2, 3, 4, 5].map((star) => (
                  <Star key={star} className="h-4 w-4 fill-amber-400" />
                ))}
                <span className="ml-1 font-bold text-white">{product.rating}</span>
                <span className="text-slate-400">
                  ({product.reviewCount} Reviews)
                </span>
              </div>
              <span className="text-slate-600">|</span>
              <span className="text-slate-300">SKU: {activeSku}</span>
            </div>
          </div>

          {/* Price Block */}
          <div className="flex flex-wrap items-center gap-3">
            <span className="text-3xl sm:text-4xl font-extrabold text-white">
              ₹{activePrice.toLocaleString('en-IN')}
            </span>
            {activeMrp && activeMrp > activePrice && (
              <>
                <span className="text-lg text-slate-400 line-through">
                  ₹{activeMrp.toLocaleString('en-IN')}
                </span>
                <span className="rounded-md bg-[#0070F3] px-2.5 py-1 text-xs font-bold text-white">
                  {discountPct}% OFF
                </span>
              </>
            )}
          </div>

          {/* Variant / Power Selector */}
          {product.variants && product.variants.length > 0 && (
            <div className="space-y-2">
              <label className="block text-xs font-semibold text-slate-300">
                {product.category === 'Chargers & Adapters'
                  ? 'Power Option'
                  : 'Select Variant'}
              </label>
              <div className="flex flex-wrap gap-2.5">
                {product.variants.map((variant) => {
                  const active = variant.id === selectedVariantId
                  return (
                    <button
                      key={variant.id}
                      type="button"
                      onClick={() => setSelectedVariantId(variant.id)}
                      className={`rounded-xl px-4 py-2 text-xs sm:text-sm font-semibold transition cursor-pointer ${
                        active
                          ? 'bg-[#0070F3] text-white shadow-[0_0_16px_rgba(0,112,243,0.45)]'
                          : 'border border-[#1E293B] bg-[#0B1221] text-slate-300 hover:border-[#0070F3]'
                      }`}
                    >
                      {variant.label}
                    </button>
                  )
                })}
              </div>
            </div>
          )}

          {/* Quantity Stepper */}
          <div className="space-y-2">
            <label className="block text-xs font-semibold text-slate-300">
              Quantity
            </label>
            <div className="inline-flex items-center rounded-xl border border-[#1E293B] bg-[#0B1221]">
              <button
                type="button"
                onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                className="px-3.5 py-2.5 text-slate-300 hover:text-white"
                aria-label="Decrease quantity"
              >
                <Minus className="h-4 w-4" />
              </button>
              <span className="min-w-[40px] text-center text-sm font-bold text-white">
                {quantity}
              </span>
              <button
                type="button"
                onClick={() => setQuantity((q) => q + 1)}
                className="px-3.5 py-2.5 text-slate-300 hover:text-white"
                aria-label="Increase quantity"
              >
                <Plus className="h-4 w-4" />
              </button>
            </div>
          </div>

          {/* Primary CTAs */}
          <div className="space-y-3 pt-1">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <button
                type="button"
                disabled={!product.inStock}
                onClick={() =>
                  addToCart(product, quantity, selectedVariantId || undefined)
                }
                className="flex items-center justify-center gap-2 rounded-full bg-[#0070F3] px-6 py-3.5 text-sm font-semibold text-white transition hover:bg-[#005BB5] xevel-blue-glow-btn disabled:opacity-50 cursor-pointer"
              >
                <ShoppingCart className="h-4 w-4" />
                <span>{product.inStock ? 'Add to Cart' : 'Out of Stock'}</span>
              </button>

              <button
                type="button"
                onClick={() => toggleWishlist(product)}
                className="flex items-center justify-center gap-2 rounded-full border border-[#334155] bg-[#0B1221] px-6 py-3.5 text-sm font-semibold text-white transition hover:border-[#0070F3] cursor-pointer"
              >
                <Heart
                  className={`h-4 w-4 ${
                    isWishlisted ? 'fill-[#0070F3] text-[#0070F3]' : ''
                  }`}
                />
                <span>{isWishlisted ? 'Wishlisted' : 'Add to Wishlist'}</span>
              </button>
            </div>

            <button
              type="button"
              disabled={!product.inStock}
              onClick={handleBuyNow}
              className="flex w-full items-center justify-center gap-2 rounded-full border border-[#1E293B] bg-[#0B1221] py-3.5 text-sm font-semibold text-white transition hover:border-[#0070F3] hover:bg-[#0F172A] disabled:opacity-50 cursor-pointer"
            >
              <Zap className="h-4 w-4 text-[#0070F3]" />
              <span>Buy Now</span>
            </button>
          </div>

          {/* Mini Trust Row */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 border-t border-[#1E293B] pt-4 text-xs">
            <div className="flex items-center gap-2 text-slate-300">
              <Truck className="h-4 w-4 shrink-0 text-[#0070F3]" />
              <div>
                <div className="font-semibold text-white">Free Shipping</div>
                <div className="text-[10px] text-slate-400">On orders above ₹999</div>
              </div>
            </div>
            <div className="flex items-center gap-2 text-slate-300">
              <ShieldCheck className="h-4 w-4 shrink-0 text-[#0070F3]" />
              <div>
                <div className="font-semibold text-white">1 Year</div>
                <div className="text-[10px] text-slate-400">Warranty</div>
              </div>
            </div>
            <div className="flex items-center gap-2 text-slate-300">
              <RotateCcw className="h-4 w-4 shrink-0 text-[#0070F3]" />
              <div>
                <div className="font-semibold text-white">7 Days</div>
                <div className="text-[10px] text-slate-400">Easy Returns</div>
              </div>
            </div>
            <div className="flex items-center gap-2 text-slate-300">
              <Lock className="h-4 w-4 shrink-0 text-[#0070F3]" />
              <div>
                <div className="font-semibold text-white">Secure</div>
                <div className="text-[10px] text-slate-400">Payments</div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* 5-Item Feature Highlight Bar */}
      <div className="grid grid-cols-2 gap-3 rounded-2xl border border-[#1E293B] bg-[#0B1221] p-4 sm:grid-cols-3 lg:grid-cols-5">
        {highlights.map((item) => {
          const Icon = getHighlightIcon(item.icon)
          return (
            <div key={item.title} className="flex items-center gap-3 px-2 py-1">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[#1E293B] bg-[#040812] text-[#3898FF]">
                <Icon className="h-5 w-5" />
              </div>
              <div>
                <div className="text-xs sm:text-sm font-bold text-white">
                  {item.title}
                </div>
                <div className="text-[11px] text-slate-400">{item.subtitle}</div>
              </div>
            </div>
          )
        })}
      </div>

      {/* 3-Column Details Section */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        {/* Product Description */}
        <div className="lg:col-span-4 space-y-3">
          <h2 className="text-lg font-bold text-white">Product Description</h2>
          <p className="text-xs sm:text-sm leading-relaxed text-slate-300">
            {product.description}
          </p>
          <ul className="space-y-2 pt-1">
            {product.bulletPoints.map((pt) => (
              <li
                key={pt}
                className="flex items-start gap-2 text-xs sm:text-sm text-slate-300"
              >
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#0070F3]" />
                <span>{pt}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Specifications Table */}
        <div className="lg:col-span-5 space-y-3">
          <h2 className="text-lg font-bold text-white">Specifications</h2>
          <div className="overflow-hidden rounded-xl border border-[#1E293B] bg-[#0B1221]">
            <table className="w-full text-left text-xs sm:text-sm">
              <tbody>
                {product.specifications.map((spec, idx) => (
                  <tr
                    key={spec.label}
                    className={
                      idx !== product.specifications.length - 1
                        ? 'border-b border-[#1E293B]'
                        : ''
                    }
                  >
                    <th className="w-2/5 bg-[#040812]/60 px-4 py-2.5 font-semibold text-slate-200">
                      {spec.label}
                    </th>
                    <td className="px-4 py-2.5 text-slate-300">{spec.value}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* What's in the Box */}
        <div className="lg:col-span-3 space-y-3">
          <h2 className="text-lg font-bold text-white">What&apos;s in the Box</h2>
          <div className="rounded-xl border border-[#1E293B] bg-[#0B1221] p-4 space-y-4">
            <div className="flex h-36 items-center justify-center rounded-lg bg-white p-3">
              <img
                src={product.image}
                alt={product.name}
                onError={(e) => {
                  e.currentTarget.src = '/images/products/charger.jpg'
                }}
                className="max-h-28 w-auto object-contain"
              />
            </div>
            <ul className="space-y-2">
              {product.boxContents.map((boxItem) => (
                <li
                  key={boxItem}
                  className="flex items-center gap-2 text-xs text-slate-200"
                >
                  <CheckCircle2 className="h-4 w-4 shrink-0 text-[#0070F3]" />
                  <span>{boxItem}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      {/* You May Also Like */}
      <section className="space-y-4 pt-2">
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
          {relatedProducts.map((item) => (
            <ProductCard key={item.id} product={item} />
          ))}
        </div>
      </section>
    </div>
  )
}
