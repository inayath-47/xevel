import React, { useMemo, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import {
  LayoutGrid,
  List,
  SlidersHorizontal,
  ChevronDown,
  ChevronUp,
  ChevronLeft,
  ChevronRight,
  X,
  PlugZap,
  Cable,
  Headphones,
  BatteryCharging,
  Smartphone,
  Cpu,
} from 'lucide-react'
import { PRODUCTS, PRODUCT_CATEGORIES } from '../data/products'
import type { ProductCategory } from '../types'
import { ProductCard } from '../components/ProductCard'
import { TrustStrip } from '../components/TrustStrip'
import { useXevelStore } from '../store/useXevelStore'

const CATEGORY_ICONS = [
  PlugZap,
  Cable,
  Headphones,
  BatteryCharging,
  Smartphone,
  Cpu,
]

const PAGE_SIZE = 8

export const ShopPage: React.FC = () => {
  const [searchParams, setSearchParams] = useSearchParams()

  const initialCat = searchParams.get('category') as ProductCategory | null
  const initialQuery = searchParams.get('q') || ''
  const initialSort = searchParams.get('sort') || 'best-selling'

  const [prevUrlCat, setPrevUrlCat] = useState<ProductCategory | null>(initialCat)
  const [selectedCategories, setSelectedCategories] = useState<ProductCategory[]>(
    initialCat ? [initialCat] : []
  )
  const [currentPage, setCurrentPage] = useState<number>(1)
  if (initialCat !== prevUrlCat) {
    setPrevUrlCat(initialCat)
    setSelectedCategories(
      initialCat && PRODUCT_CATEGORIES.some((c) => c.name === initialCat)
        ? [initialCat]
        : []
    )
    setCurrentPage(1)
  }
  const [availability, setAvailability] = useState<('in-stock' | 'out-of-stock')[]>([])
  const [selectedBrands, setSelectedBrands] = useState<string[]>([])
  const [maxPrice, setMaxPrice] = useState<number>(5000)
  const [minPrice, setMinPrice] = useState<number>(0)
  const [sortBy, setSortBy] = useState<string>(initialSort)
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid')
  const [mobileFilterOpen, setMobileFilterOpen] = useState(false)

  const [openSections, setOpenSections] = useState({
    availability: true,
    price: true,
    category: true,
    brand: true,
  })

  const brands = useMemo(
    () => Array.from(new Set(PRODUCTS.map((p) => p.brand))),
    []
  )

  const filteredProducts = useMemo(() => {
    const q = initialQuery.trim().toLowerCase()

    const list = PRODUCTS.filter((p) => {
      if (q) {
        const hay = `${p.name} ${p.subtitle} ${p.category} ${p.brand}`.toLowerCase()
        if (!hay.includes(q)) return false
      }
      if (
        selectedCategories.length > 0 &&
        !selectedCategories.includes(p.category)
      ) {
        return false
      }
      if (availability.length > 0) {
        const matchesIn = availability.includes('in-stock') && p.inStock
        const matchesOut = availability.includes('out-of-stock') && !p.inStock
        if (!matchesIn && !matchesOut) return false
      }
      if (selectedBrands.length > 0 && !selectedBrands.includes(p.brand)) {
        return false
      }
      if (p.price < minPrice || p.price > maxPrice) {
        return false
      }
      return true
    })

    const sorted = [...list]
    if (sortBy === 'price-asc') {
      sorted.sort((a, b) => a.price - b.price)
    } else if (sortBy === 'price-desc') {
      sorted.sort((a, b) => b.price - a.price)
    } else if (sortBy === 'rating') {
      sorted.sort((a, b) => b.rating - a.rating)
    } else {
      sorted.sort((a, b) => (b.bestSeller ? 1 : 0) - (a.bestSeller ? 1 : 0))
    }
    return sorted
  }, [
    initialQuery,
    selectedCategories,
    availability,
    selectedBrands,
    minPrice,
    maxPrice,
    sortBy,
  ])

  const totalPages = Math.max(1, Math.ceil(filteredProducts.length / PAGE_SIZE))
  const safePage = Math.min(currentPage, totalPages)
  const paginatedProducts = filteredProducts.slice(
    (safePage - 1) * PAGE_SIZE,
    safePage * PAGE_SIZE
  )

  const handleCategoryPill = (cat: ProductCategory | 'ALL') => {
    setCurrentPage(1)
    if (cat === 'ALL') {
      setSelectedCategories([])
      searchParams.delete('category')
      setSearchParams(searchParams)
    } else {
      setSelectedCategories([cat])
      searchParams.set('category', cat)
      setSearchParams(searchParams)
    }
  }

  const toggleCategoryCheckbox = (cat: ProductCategory) => {
    setCurrentPage(1)
    setSelectedCategories((prev) =>
      prev.includes(cat) ? prev.filter((c) => c !== cat) : [...prev, cat]
    )
  }

  const clearAllFilters = () => {
    setSelectedCategories([])
    setAvailability([])
    setSelectedBrands([])
    setMinPrice(0)
    setMaxPrice(5000)
    setCurrentPage(1)
    useXevelStore.getState().setSearchQuery('')
    searchParams.delete('category')
    searchParams.delete('q')
    setSearchParams(searchParams)
  }

  const inStockCount = PRODUCTS.filter((p) => p.inStock).length
  const outStockCount = PRODUCTS.filter((p) => !p.inStock).length

  const FilterPanel = (
    <div className="space-y-5">
      <div className="flex items-center justify-between border-b border-[#1E293B] pb-3">
        <h2 className="text-base font-bold text-white">Filters</h2>
        <button
          type="button"
          onClick={clearAllFilters}
          className="text-xs font-medium text-[#3898FF] hover:text-white transition"
        >
          Clear All
        </button>
      </div>

      {/* Availability */}
      <div className="border-b border-[#1E293B] pb-4">
        <button
          type="button"
          onClick={() =>
            setOpenSections((s) => ({ ...s, availability: !s.availability }))
          }
          className="flex w-full items-center justify-between text-sm font-semibold text-white"
        >
          <span>Availability</span>
          {openSections.availability ? (
            <ChevronUp className="h-4 w-4 text-slate-400" />
          ) : (
            <ChevronDown className="h-4 w-4 text-slate-400" />
          )}
        </button>
        {openSections.availability && (
          <div className="mt-3 space-y-2.5 text-xs text-slate-300">
            <label className="flex items-center gap-2.5 cursor-pointer">
              <input
                type="checkbox"
                checked={availability.includes('in-stock')}
                onChange={() => {
                  setCurrentPage(1)
                  setAvailability((prev) =>
                    prev.includes('in-stock')
                      ? prev.filter((a) => a !== 'in-stock')
                      : [...prev, 'in-stock']
                  )
                }}
                className="h-4 w-4 rounded border-[#334155] bg-[#040812] accent-[#0070F3]"
              />
              <span>In Stock ({inStockCount})</span>
            </label>
            <label className="flex items-center gap-2.5 cursor-pointer">
              <input
                type="checkbox"
                checked={availability.includes('out-of-stock')}
                onChange={() => {
                  setCurrentPage(1)
                  setAvailability((prev) =>
                    prev.includes('out-of-stock')
                      ? prev.filter((a) => a !== 'out-of-stock')
                      : [...prev, 'out-of-stock']
                  )
                }}
                className="h-4 w-4 rounded border-[#334155] bg-[#040812] accent-[#0070F3]"
              />
              <span>Out of Stock ({outStockCount})</span>
            </label>
          </div>
        )}
      </div>

      {/* Price Range */}
      <div className="border-b border-[#1E293B] pb-4">
        <button
          type="button"
          onClick={() => setOpenSections((s) => ({ ...s, price: !s.price }))}
          className="flex w-full items-center justify-between text-sm font-semibold text-white"
        >
          <span>Price</span>
          {openSections.price ? (
            <ChevronUp className="h-4 w-4 text-slate-400" />
          ) : (
            <ChevronDown className="h-4 w-4 text-slate-400" />
          )}
        </button>
        {openSections.price && (
          <div className="mt-3 space-y-3">
            <input
              type="range"
              min={0}
              max={5000}
              step={100}
              value={maxPrice}
              onChange={(e) => {
                setCurrentPage(1)
                setMaxPrice(Number(e.target.value))
              }}
              className="w-full accent-[#0070F3] cursor-pointer"
              aria-label="Maximum price filter"
            />
            <div className="flex items-center gap-2">
              <div className="flex flex-1 items-center rounded-lg border border-[#1E293B] bg-[#040812] px-2.5 py-1.5 text-xs">
                <span className="text-slate-400 mr-1">₹</span>
                <input
                  type="number"
                  min={0}
                  max={maxPrice}
                  value={minPrice}
                  onChange={(e) => {
                    setCurrentPage(1)
                    setMinPrice(Math.max(0, Number(e.target.value)))
                  }}
                  className="w-full bg-transparent text-white focus:outline-none"
                />
              </div>
              <span className="text-slate-500">-</span>
              <div className="flex flex-1 items-center rounded-lg border border-[#1E293B] bg-[#040812] px-2.5 py-1.5 text-xs">
                <span className="text-slate-400 mr-1">₹</span>
                <input
                  type="number"
                  min={minPrice}
                  max={5000}
                  value={maxPrice}
                  onChange={(e) => {
                    setCurrentPage(1)
                    setMaxPrice(Math.min(5000, Number(e.target.value)))
                  }}
                  className="w-full bg-transparent text-white focus:outline-none"
                />
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Category */}
      <div className="border-b border-[#1E293B] pb-4">
        <button
          type="button"
          onClick={() =>
            setOpenSections((s) => ({ ...s, category: !s.category }))
          }
          className="flex w-full items-center justify-between text-sm font-semibold text-white"
        >
          <span>Category</span>
          {openSections.category ? (
            <ChevronUp className="h-4 w-4 text-slate-400" />
          ) : (
            <ChevronDown className="h-4 w-4 text-slate-400" />
          )}
        </button>
        {openSections.category && (
          <div className="mt-3 space-y-2.5 text-xs text-slate-300">
            {PRODUCT_CATEGORIES.map((cat) => {
              const liveCount = PRODUCTS.filter((p) => p.category === cat.name).length
              return (
                <label
                  key={cat.name}
                  className="flex items-center gap-2.5 cursor-pointer"
                >
                  <input
                    type="checkbox"
                    checked={selectedCategories.includes(cat.name)}
                    onChange={() => toggleCategoryCheckbox(cat.name)}
                    className="h-4 w-4 rounded border-[#334155] bg-[#040812] accent-[#0070F3]"
                  />
                  <span>
                    {cat.name} ({liveCount})
                  </span>
                </label>
              )
            })}
          </div>
        )}
      </div>

      {/* Brand */}
      <div>
        <button
          type="button"
          onClick={() => setOpenSections((s) => ({ ...s, brand: !s.brand }))}
          className="flex w-full items-center justify-between text-sm font-semibold text-white"
        >
          <span>Brand</span>
          {openSections.brand ? (
            <ChevronUp className="h-4 w-4 text-slate-400" />
          ) : (
            <ChevronDown className="h-4 w-4 text-slate-400" />
          )}
        </button>
        {openSections.brand && (
          <div className="mt-3 space-y-2.5 text-xs text-slate-300">
            {brands.map((brand) => {
              const count = PRODUCTS.filter((p) => p.brand === brand).length
              return (
                <label
                  key={brand}
                  className="flex items-center gap-2.5 cursor-pointer"
                >
                  <input
                    type="checkbox"
                    checked={selectedBrands.includes(brand)}
                    onChange={() => {
                      setCurrentPage(1)
                      setSelectedBrands((prev) =>
                        prev.includes(brand)
                          ? prev.filter((b) => b !== brand)
                          : [...prev, brand]
                      )
                    }}
                    className="h-4 w-4 rounded border-[#334155] bg-[#040812] accent-[#0070F3]"
                  />
                  <span>
                    {brand} ({count})
                  </span>
                </label>
              )
            })}
          </div>
        )}
      </div>
    </div>
  )

  return (
    <div className="pb-14">
      {/* Shop Hero Header */}
      <section className="relative overflow-hidden border-b border-[#1E293B] xevel-hero-glow">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 py-8 sm:py-10">
          <div className="grid grid-cols-1 items-center gap-6 md:grid-cols-12">
            <div className="md:col-span-7">
              <h1
                className="text-3xl sm:text-4xl font-extrabold text-white"
                style={{ fontFamily: 'var(--font-display)' }}
              >
                Shop All <span className="text-[#0070F3]">Products</span>
              </h1>
              <p className="mt-2 text-xs sm:text-sm text-slate-300">
                Premium Mobile Accessories, Parts & More
              </p>
              {initialQuery && (
                <div className="mt-3 inline-flex items-center gap-2 rounded-full border border-[#0070F3]/40 bg-[#0070F3]/15 px-3 py-1 text-xs text-[#7CC4FF]">
                  <span>Searching for: “{initialQuery}”</span>
                  <button
                    type="button"
                    onClick={clearAllFilters}
                    className="hover:text-white"
                    aria-label="Clear search"
                  >
                    <X className="h-3.5 w-3.5" />
                  </button>
                </div>
              )}
            </div>
            <div className="hidden md:block md:col-span-5">
              <div className="overflow-hidden rounded-2xl border border-[#1E293B] bg-[#040812]">
                <img
                  src="/images/hero-showcase.jpg"
                  alt="XEVEL Accessories Collection"
                  className="h-32 w-full object-cover object-center"
                />
              </div>
            </div>
          </div>

          {/* Horizontal Category Filter Pills */}
          <div className="mt-6 flex items-center gap-2.5 overflow-x-auto pb-1">
            <button
              type="button"
              onClick={() => handleCategoryPill('ALL')}
              className={`flex shrink-0 flex-col items-center justify-center rounded-xl border px-4 py-2.5 text-xs font-semibold transition cursor-pointer ${
                selectedCategories.length === 0
                  ? 'border-[#0070F3] bg-[#0070F3] text-white shadow-[0_0_20px_rgba(0,112,243,0.45)]'
                  : 'border-[#1E293B] bg-[#0B1221] text-slate-300 hover:border-[#0070F3]/60 hover:text-white'
              }`}
            >
              <LayoutGrid className="mb-1 h-4 w-4" />
              <span>All Products</span>
            </button>

            {PRODUCT_CATEGORIES.map((cat, idx) => {
              const Icon = CATEGORY_ICONS[idx % CATEGORY_ICONS.length]
              const active =
                selectedCategories.length === 1 &&
                selectedCategories[0] === cat.name
              return (
                <button
                  key={cat.name}
                  type="button"
                  onClick={() => handleCategoryPill(cat.name)}
                  className={`flex shrink-0 flex-col items-center justify-center rounded-xl border px-4 py-2.5 text-xs font-medium transition cursor-pointer ${
                    active
                      ? 'border-[#0070F3] bg-[#0070F3] text-white shadow-[0_0_20px_rgba(0,112,243,0.45)]'
                      : 'border-[#1E293B] bg-[#0B1221] text-slate-300 hover:border-[#0070F3]/60 hover:text-white'
                  }`}
                >
                  <Icon className="mb-1 h-4 w-4" />
                  <span>{cat.name}</span>
                </button>
              )
            })}
          </div>
        </div>
      </section>

      {/* Main Content */}
      <div className="mx-auto max-w-7xl px-4 sm:px-6 pt-8 space-y-10">
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          {/* Desktop Left Sidebar */}
          <aside className="hidden lg:block lg:col-span-3">
            <div className="sticky top-24 rounded-2xl border border-[#1E293B] bg-[#0B1221] p-5">
              {FilterPanel}
            </div>
          </aside>

          {/* Product Grid Area */}
          <div className="lg:col-span-9 space-y-5">
            {/* Toolbar */}
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-2.5">
                <button
                  type="button"
                  onClick={() => setMobileFilterOpen(true)}
                  className="inline-flex lg:hidden items-center gap-2 rounded-xl border border-[#1E293B] bg-[#0B1221] px-4 py-2 text-xs font-semibold text-white"
                >
                  <SlidersHorizontal className="h-3.5 w-3.5 text-[#0070F3]" />
                  <span>Filter</span>
                </button>
                <p className="text-xs sm:text-sm text-slate-300">
                  Showing{' '}
                  <span className="font-semibold text-white">
                    {filteredProducts.length === 0
                      ? 0
                      : (safePage - 1) * PAGE_SIZE + 1}
                    –{Math.min(safePage * PAGE_SIZE, filteredProducts.length)}
                  </span>{' '}
                  of{' '}
                  <span className="font-semibold text-white">
                    {filteredProducts.length}
                  </span>{' '}
                  products
                </p>
              </div>

              <div className="flex items-center gap-2.5">
                <div className="flex items-center gap-2 rounded-xl border border-[#1E293B] bg-[#0B1221] px-3 py-2 text-xs">
                  <span className="text-slate-400">Sort by:</span>
                  <select
                    value={sortBy}
                    onChange={(e) => setSortBy(e.target.value)}
                    className="bg-transparent font-semibold text-white focus:outline-none cursor-pointer"
                    aria-label="Sort products"
                  >
                    <option value="best-selling" className="bg-[#0B1221]">
                      Best Selling
                    </option>
                    <option value="price-asc" className="bg-[#0B1221]">
                      Price: Low to High
                    </option>
                    <option value="price-desc" className="bg-[#0B1221]">
                      Price: High to Low
                    </option>
                    <option value="rating" className="bg-[#0B1221]">
                      Highest Rated
                    </option>
                  </select>
                </div>

                <div className="hidden sm:flex items-center rounded-xl border border-[#1E293B] bg-[#0B1221] p-1">
                  <button
                    type="button"
                    onClick={() => setViewMode('grid')}
                    className={`rounded-lg p-1.5 transition ${
                      viewMode === 'grid'
                        ? 'bg-[#0070F3] text-white'
                        : 'text-slate-400 hover:text-white'
                    }`}
                    aria-label="Grid view"
                  >
                    <LayoutGrid className="h-4 w-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() => setViewMode('list')}
                    className={`rounded-lg p-1.5 transition ${
                      viewMode === 'list'
                        ? 'bg-[#0070F3] text-white'
                        : 'text-slate-400 hover:text-white'
                    }`}
                    aria-label="List view"
                  >
                    <List className="h-4 w-4" />
                  </button>
                </div>
              </div>
            </div>

            {/* Cards */}
            {paginatedProducts.length === 0 ? (
              <div className="rounded-2xl border border-[#1E293B] bg-[#0B1221] p-12 text-center">
                <p className="text-base font-semibold text-white">
                  No products match your current filters.
                </p>
                <p className="mt-1 text-xs text-slate-400">
                  Try clearing filters or adjusting your price range.
                </p>
                <button
                  type="button"
                  onClick={clearAllFilters}
                  className="mt-4 rounded-full bg-[#0070F3] px-5 py-2 text-xs font-semibold text-white hover:bg-[#005BB5]"
                >
                  Reset All Filters
                </button>
              </div>
            ) : viewMode === 'grid' ? (
              <div className="grid grid-cols-2 gap-3.5 sm:grid-cols-3 xl:grid-cols-4">
                {paginatedProducts.map((product) => (
                  <ProductCard key={product.id} product={product} showRating />
                ))}
              </div>
            ) : (
              <div className="space-y-3.5">
                {paginatedProducts.map((product) => (
                  <ProductCard
                    key={product.id}
                    product={product}
                    showRating
                    layout="list"
                  />
                ))}
              </div>
            )}

            {/* Pagination */}
            {totalPages > 1 && (
              <div className="flex items-center justify-center gap-2 pt-4">
                <button
                  type="button"
                  disabled={safePage === 1}
                  onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
                  className="flex h-9 w-9 items-center justify-center rounded-lg border border-[#1E293B] bg-[#0B1221] text-slate-300 disabled:opacity-40 hover:border-[#0070F3]"
                  aria-label="Previous page"
                >
                  <ChevronLeft className="h-4 w-4" />
                </button>
                {Array.from({ length: totalPages }).map((_, idx) => {
                  const page = idx + 1
                  return (
                    <button
                      key={page}
                      type="button"
                      onClick={() => setCurrentPage(page)}
                      className={`flex h-9 w-9 items-center justify-center rounded-lg text-xs font-semibold transition ${
                        safePage === page
                          ? 'bg-[#0070F3] text-white'
                          : 'border border-[#1E293B] bg-[#0B1221] text-slate-300 hover:border-[#0070F3]'
                      }`}
                    >
                      {page}
                    </button>
                  )
                })}
                <button
                  type="button"
                  disabled={safePage === totalPages}
                  onClick={() => setCurrentPage((p) => Math.min(totalPages, p + 1))}
                  className="flex h-9 w-9 items-center justify-center rounded-lg border border-[#1E293B] bg-[#0B1221] text-slate-300 disabled:opacity-40 hover:border-[#0070F3]"
                  aria-label="Next page"
                >
                  <ChevronRight className="h-4 w-4" />
                </button>
              </div>
            )}
          </div>
        </div>

        <TrustStrip variant="commerce" />
      </div>

      {/* Mobile Filter Drawer */}
      {mobileFilterOpen && (
        <div className="fixed inset-0 z-50 lg:hidden">
          <div
            className="fixed inset-0 bg-black/75 backdrop-blur-sm"
            onClick={() => setMobileFilterOpen(false)}
          />
          <div className="fixed right-0 top-0 bottom-0 w-80 max-w-full border-l border-[#1E293B] bg-[#0B1221] p-5 overflow-y-auto">
            <div className="mb-4 flex items-center justify-between">
              <span className="text-sm font-bold text-white">Filter Products</span>
              <button
                type="button"
                onClick={() => setMobileFilterOpen(false)}
                className="rounded-lg p-1 text-slate-400 hover:text-white"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
            {FilterPanel}
            <button
              type="button"
              onClick={() => setMobileFilterOpen(false)}
              className="mt-6 w-full rounded-xl bg-[#0070F3] py-3 text-sm font-semibold text-white"
            >
              Show {filteredProducts.length} Results
            </button>
          </div>
        </div>
      )}
    </div>
  )
}
