import { useState, useEffect, useMemo, useCallback, useRef } from 'react'
import { useSearchParams } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { SlidersHorizontal, Grid3X3, List, X, ChevronDown, ArrowUpDown } from 'lucide-react'
import { PageTransition } from '@/components/layout/Layout'
import ProductCard from '@/components/product/ProductCard'
import FilterSidebar from '@/components/product/FilterSidebar'
import type { FilterState } from '@/components/product/FilterSidebar'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { EmptySearch } from '@/components/EmptyStates'
import { Separator } from '@/components/ui/separator'
import { products } from '@/data/products'
import type { Product } from '@/types'

const ITEMS_PER_PAGE = 12

const SORT_OPTIONS = [
  { value: 'newest', label: 'Newest' },
  { value: 'price-asc', label: 'Price: Low to High' },
  { value: 'price-desc', label: 'Price: High to Low' },
  { value: 'rating', label: 'Highest Rated' },
] as const

function parseFilters(searchParams: URLSearchParams) {
  return {
    categories: searchParams.getAll('category'),
    brands: searchParams.getAll('brand'),
    genders: searchParams.getAll('gender'),
    sizes: searchParams.getAll('size'),
    colors: searchParams.getAll('color'),
    materials: searchParams.getAll('material'),
    sustainability: searchParams.get('sustainable') === 'true',
    sortBy: searchParams.get('sort') || 'newest',
  }
}

function parsePriceRange(searchParams: URLSearchParams): [number, number] {
  const min = Number(searchParams.get('minPrice')) || 0
  const max = Number(searchParams.get('maxPrice')) || 100000
  return [min, max]
}

const allBrands = Array.from(new Map(products.map((p) => [p.brandId, { id: p.brandId, name: p.brandName }])).values())

const allCategories = Array.from(new Set(products.map((p) => p.category)))

interface ActiveChip {
  key: string
  label: string
  onRemove: () => void
}

function ProductCardSkeleton() {
  return (
    <div className="animate-pulse rounded-xl border border-border bg-background overflow-hidden">
      <div className="aspect-[4/5] bg-muted-light" />
      <div className="p-4 space-y-3">
        <div className="h-3 w-16 bg-muted-light rounded" />
        <div className="h-4 w-3/4 bg-muted-light rounded" />
        <div className="h-3 w-24 bg-muted-light rounded" />
        <div className="h-4 w-20 bg-muted-light rounded" />
      </div>
    </div>
  )
}

export default function ProductsPage() {
  const [searchParams, setSearchParams] = useSearchParams()
  const [visibleCount, setVisibleCount] = useState(ITEMS_PER_PAGE)
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid')
  const [mobileFilterOpen, setMobileFilterOpen] = useState(false)
  const [sortOpen, setSortOpen] = useState(false)
  const [isLoading, setIsLoading] = useState(true)
  const sortRef = useRef<HTMLDivElement>(null)

  const filters = useMemo(() => parseFilters(searchParams), [searchParams])
  const priceRange = useMemo(() => parsePriceRange(searchParams), [searchParams])

  useEffect(() => {
    setVisibleCount(ITEMS_PER_PAGE)
  }, [searchParams])

  useEffect(() => {
    const timer = setTimeout(() => setIsLoading(false), 800)
    return () => clearTimeout(timer)
  }, [])

  useEffect(() => {
    function handleClickOutside(e: MouseEvent) {
      if (sortRef.current && !sortRef.current.contains(e.target as Node)) {
        setSortOpen(false)
      }
    }
    document.addEventListener('mousedown', handleClickOutside)
    return () => document.removeEventListener('mousedown', handleClickOutside)
  }, [])

  const updateSearchParams = useCallback(
    (updates: Record<string, string | string[] | null>) => {
      const next = new URLSearchParams(searchParams)
      for (const [key, value] of Object.entries(updates)) {
        next.delete(key)
        if (value === null) continue
        if (Array.isArray(value)) {
          value.forEach((v) => next.append(key, v))
        } else {
          next.set(key, value)
        }
      }
      setSearchParams(next, { replace: true })
    },
    [searchParams, setSearchParams]
  )

  const filteredProducts = useMemo(() => {
    let result = [...products]

    if (filters.categories.length > 0) {
      result = result.filter((p) => filters.categories.includes(p.category))
    }
    if (filters.brands.length > 0) {
      result = result.filter((p) => filters.brands.includes(p.brandId))
    }
    if (filters.genders.length > 0) {
      result = result.filter((p) => filters.genders.includes(p.gender))
    }
    if (filters.sizes.length > 0) {
      result = result.filter((p) => p.sizes.some((s) => filters.sizes.includes(s)))
    }
    if (filters.colors.length > 0) {
      result = result.filter((p) => p.colors.some((c) => filters.colors.includes(c.name)))
    }
    if (filters.materials.length > 0) {
      result = result.filter((p) =>
        filters.materials.some((m) => p.material.toLowerCase().includes(m))
      )
    }
    if (filters.sustainability) {
      result = result.filter((p) => p.sustainability)
    }
    if (priceRange[0] > 0 || priceRange[1] < 100000) {
      result = result.filter((p) => p.price >= priceRange[0] && p.price <= priceRange[1])
    }

    switch (filters.sortBy) {
      case 'price-asc':
        result.sort((a, b) => a.price - b.price)
        break
      case 'price-desc':
        result.sort((a, b) => b.price - a.price)
        break
      case 'rating':
        result.sort((a, b) => b.rating - a.rating)
        break
      default:
        result.sort(
          (a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
        )
    }

    return result
  }, [filters, priceRange])

  const visibleProducts = useMemo(
    () => filteredProducts.slice(0, visibleCount),
    [filteredProducts, visibleCount]
  )

  const hasMore = visibleCount < filteredProducts.length

  const activeChips: ActiveChip[] = useMemo(() => {
    const chips: ActiveChip[] = []

    for (const cat of filters.categories) {
      chips.push({
        key: `cat-${cat}`,
        label: `Category: ${cat.charAt(0).toUpperCase() + cat.slice(1)}`,
        onRemove: () => {
          const next = filters.categories.filter((c) => c !== cat)
          updateSearchParams({ category: next.length > 0 ? next : null })
        },
      })
    }

    for (const brandId of filters.brands) {
      const brand = allBrands.find((b) => b.id === brandId)
      chips.push({
        key: `brand-${brandId}`,
        label: `Brand: ${brand?.name ?? brandId}`,
        onRemove: () => {
          const next = filters.brands.filter((b) => b !== brandId)
          updateSearchParams({ brand: next.length > 0 ? next : null })
        },
      })
    }

    for (const gender of filters.genders) {
      chips.push({
        key: `gender-${gender}`,
        label: `Gender: ${gender.charAt(0).toUpperCase() + gender.slice(1)}`,
        onRemove: () => {
          const next = filters.genders.filter((g) => g !== gender)
          updateSearchParams({ gender: next.length > 0 ? next : null })
        },
      })
    }

    for (const size of filters.sizes) {
      chips.push({
        key: `size-${size}`,
        label: `Size: ${size}`,
        onRemove: () => {
          const next = filters.sizes.filter((s) => s !== size)
          updateSearchParams({ size: next.length > 0 ? next : null })
        },
      })
    }

    for (const color of filters.colors) {
      chips.push({
        key: `color-${color}`,
        label: `Color: ${color}`,
        onRemove: () => {
          const next = filters.colors.filter((c) => c !== color)
          updateSearchParams({ color: next.length > 0 ? next : null })
        },
      })
    }

    for (const material of filters.materials) {
      chips.push({
        key: `material-${material}`,
        label: `Material: ${material.charAt(0).toUpperCase() + material.slice(1)}`,
        onRemove: () => {
          const next = filters.materials.filter((m) => m !== material)
          updateSearchParams({ material: next.length > 0 ? next : null })
        },
      })
    }

    if (filters.sustainability) {
      chips.push({
        key: 'sustainable',
        label: 'Sustainable',
        onRemove: () => updateSearchParams({ sustainable: null }),
      })
    }

    if (priceRange[0] > 0 || priceRange[1] < 100000) {
      chips.push({
        key: 'price',
        label: `NPR ${priceRange[0].toLocaleString()} - NPR ${priceRange[1].toLocaleString()}`,
        onRemove: () => {
          const next = new URLSearchParams(searchParams)
          next.delete('minPrice')
          next.delete('maxPrice')
          setSearchParams(next, { replace: true })
        },
      })
    }

    return chips
  }, [filters, priceRange, updateSearchParams, searchParams, setSearchParams])

  const handleFilterChange = useCallback(
    (newFilters: typeof filters) => {
      const params: Record<string, string | string[] | null> = {
        category: newFilters.categories.length > 0 ? newFilters.categories : null,
        brand: newFilters.brands.length > 0 ? newFilters.brands : null,
        gender: newFilters.genders.length > 0 ? newFilters.genders : null,
        size: newFilters.sizes.length > 0 ? newFilters.sizes : null,
        color: newFilters.colors.length > 0 ? newFilters.colors : null,
        material: newFilters.materials.length > 0 ? newFilters.materials : null,
        sustainable: newFilters.sustainability ? 'true' : null,
        sort: newFilters.sortBy !== 'newest' ? newFilters.sortBy : null,
      }
      updateSearchParams(params)
    },
    [updateSearchParams]
  )

  const handlePriceChange = useCallback(
    (range: [number, number]) => {
      const next = new URLSearchParams(searchParams)
      if (range[0] > 0) {
        next.set('minPrice', String(range[0]))
      } else {
        next.delete('minPrice')
      }
      if (range[1] < 100000) {
        next.set('maxPrice', String(range[1]))
      } else {
        next.delete('maxPrice')
      }
      setSearchParams(next, { replace: true })
    },
    [searchParams, setSearchParams]
  )

  const clearAllFilters = useCallback(() => {
    setSearchParams({}, { replace: true })
  }, [setSearchParams])

  return (
    <PageTransition>
      <div className="min-h-screen bg-background">
        <section className="border-b border-border bg-surface">
          <div className="mx-auto max-w-7xl px-4 py-6 sm:px-6 lg:px-8">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <h1 className="heading-h2 text-foreground">
                  All Products
                </h1>
                <p className="mt-1 text-sm text-muted">
                  <span className="font-semibold text-foreground">{filteredProducts.length}</span>{' '}
                  {filteredProducts.length === 1 ? 'product' : 'products'} found
                </p>
              </div>

              <div className="flex items-center gap-3">
                <div className="flex items-center rounded-lg border border-border bg-surface p-0.5 shadow-sm">
                  <button
                    type="button"
                    onClick={() => setViewMode('grid')}
                    className={`rounded-md p-1.5 transition-colors ${
                      viewMode === 'grid'
                        ? 'bg-primary text-white'
                        : 'text-muted-light hover:text-muted'
                    }`}
                    aria-label="Grid view"
                  >
                    <Grid3X3 className="h-4 w-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() => setViewMode('list')}
                    className={`rounded-md p-1.5 transition-colors ${
                      viewMode === 'list'
                        ? 'bg-primary text-white'
                        : 'text-muted-light hover:text-muted'
                    }`}
                    aria-label="List view"
                  >
                    <List className="h-4 w-4" />
                  </button>
                </div>

                <div className="relative" ref={sortRef}>
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => setSortOpen(!sortOpen)}
                    className="flex items-center gap-2"
                  >
                    <ArrowUpDown className="h-4 w-4" />
                    <span className="hidden sm:inline">{SORT_OPTIONS.find(o => o.value === filters.sortBy)?.label}</span>
                    <ChevronDown className={`h-4 w-4 transition-transform ${sortOpen ? 'rotate-180' : ''}`} />
                  </Button>
                  {sortOpen && (
                    <div className="absolute right-0 top-full mt-1 w-48 rounded-lg border border-border bg-surface shadow-lg z-50 py-1">
                      {SORT_OPTIONS.map((opt) => (
                        <button
                          key={opt.value}
                          onClick={() => {
                            handleFilterChange({ ...filters, sortBy: opt.value })
                            setSortOpen(false)
                          }}
                          className={`w-full px-4 py-2 text-left text-sm transition-colors hover:bg-primary-light ${
                            filters.sortBy === opt.value
                              ? 'font-medium text-foreground'
                              : 'text-muted'
                          }`}
                        >
                          {opt.label}
                        </button>
                      ))}
                    </div>
                  )}
                </div>

                <Button
                  variant="outline"
                  onClick={() => setMobileFilterOpen(true)}
                  className="hidden items-center gap-2 md:flex lg:hidden"
                >
                  <SlidersHorizontal className="h-4 w-4" />
                  Filters
                  {activeChips.length > 0 && (
                    <span className="flex h-5 w-5 items-center justify-center rounded-full bg-accent text-[10px] font-bold text-white">
                      {activeChips.length}
                    </span>
                  )}
                </Button>
              </div>
            </div>

            <AnimatePresence>
              {activeChips.length > 0 && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: 'auto', opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.2 }}
                  className="overflow-hidden"
                >
                  <Separator className="my-4" />
                  <div className="flex flex-wrap items-center gap-2">
                    {activeChips.map((chip) => (
                      <Badge
                        key={chip.key}
                        variant="outline"
                        className="flex items-center gap-1.5 py-1.5 pl-3 pr-2 text-xs font-normal"
                      >
                        {chip.label}
                        <button
                          type="button"
                          onClick={chip.onRemove}
                          className="ml-0.5 rounded-full p-0.5 text-muted-light transition-colors hover:bg-primary-light hover:text-foreground"
                        >
                          <X className="h-3 w-3" />
                        </button>
                      </Badge>
                    ))}
                    <button
                      type="button"
                      onClick={clearAllFilters}
                      className="text-xs font-medium text-accent transition-colors hover:text-accent"
                    >
                      Clear all
                    </button>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </section>

        <section className="mx-auto max-w-7xl px-4 py-8 pb-20 sm:px-6 lg:px-8 md:pb-8">
          <div className="flex gap-8">
            <aside className="hidden w-64 shrink-0 lg:block">
              <div className="sticky top-24">
                <FilterSidebar
                  categories={allCategories}
                  brands={allBrands}
                  selectedFilters={filters}
                  onFilterChange={handleFilterChange}
                  priceRange={priceRange}
                  onPriceChange={handlePriceChange}
                />
              </div>
            </aside>

            <div className="flex-1">
              <AnimatePresence mode="wait">
                {isLoading ? (
                  <div
                    className={
                      viewMode === 'grid'
                        ? 'grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6 lg:grid-cols-3 xl:grid-cols-4'
                        : 'flex flex-col gap-4'
                    }
                  >
                    {Array.from({ length: 8 }).map((_, i) => (
                      <ProductCardSkeleton key={i} />
                    ))}
                  </div>
                ) : visibleProducts.length > 0 ? (
                  <motion.div
                    key={filters.sortBy + viewMode + visibleCount}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.3 }}
                  >
                    <div
                      className={
                        viewMode === 'grid'
                          ? 'grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6 lg:grid-cols-3 xl:grid-cols-4'
                          : 'flex flex-col gap-4'
                      }
                    >
                      {visibleProducts.map((product, index) => (
                        <ProductCard
                          key={product.id}
                          product={product}
                          layout={viewMode}
                          index={index}
                        />
                      ))}
                    </div>

                    {hasMore && (
                      <div className="mt-10 flex justify-center">
                        <Button
                          variant="outline"
                          onClick={() => setVisibleCount((prev) => prev + ITEMS_PER_PAGE)}
                          className="min-w-[180px] gap-2"
                        >
                          Load More
                          <span className="text-xs text-muted-light">
                            ({filteredProducts.length - visibleCount} remaining)
                          </span>
                        </Button>
                      </div>
                    )}
                  </motion.div>
                ) : (
                  <EmptySearch onAction={clearAllFilters} />
                )}
              </AnimatePresence>
            </div>
          </div>
        </section>

        <AnimatePresence>
          {mobileFilterOpen && (
            <>
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 0.5 }}
                exit={{ opacity: 0 }}
                className="fixed inset-0 z-40 bg-black/50"
                onClick={() => setMobileFilterOpen(false)}
              />
              <motion.div
                initial={{ x: '100%' }}
                animate={{ x: 0 }}
                exit={{ x: '100%' }}
                transition={{ type: 'spring', damping: 25, stiffness: 300 }}
                className="fixed inset-y-0 right-0 z-50 w-full max-w-sm overflow-y-auto bg-surface px-5 py-6 shadow-xl"
              >
                <div className="flex items-center justify-between pb-4">
                  <h2 className="heading-h3 text-foreground">Filters</h2>
                  <button
                    type="button"
                    onClick={() => setMobileFilterOpen(false)}
                    className="rounded-full p-2 text-muted-light transition-colors hover:bg-primary-light hover:text-foreground"
                  >
                    <X className="h-5 w-5" />
                  </button>
                </div>
                <FilterSidebar
                  categories={allCategories}
                  brands={allBrands}
                  selectedFilters={filters}
                   onFilterChange={(newFilters: FilterState) => {
                    handleFilterChange(newFilters)
                    setMobileFilterOpen(false)
                  }}
                  priceRange={priceRange}
                   onPriceChange={(range: [number, number]) => {
                    handlePriceChange(range)
                    setMobileFilterOpen(false)
                  }}
                />
              </motion.div>
            </>
          )}
        </AnimatePresence>

        <div className="fixed bottom-0 left-0 right-0 z-40 border-t border-border bg-surface px-4 py-3 md:hidden">
          <div className="mx-auto flex max-w-7xl items-center gap-3">
            <Button
              variant="outline"
              onClick={() => setMobileFilterOpen(true)}
              className="flex flex-1 items-center justify-center gap-2"
            >
              <SlidersHorizontal className="h-4 w-4" />
              Filters
              {activeChips.length > 0 && (
                <span className="flex h-5 w-5 items-center justify-center rounded-full bg-accent text-[10px] font-bold text-white">
                  {activeChips.length}
                </span>
              )}
            </Button>
            <Button
              variant="outline"
              onClick={() => {
                setSortOpen((prev) => !prev)
                if (mobileFilterOpen) setMobileFilterOpen(false)
              }}
              className="flex flex-1 items-center justify-center gap-2"
            >
              <ArrowUpDown className="h-4 w-4" />
              Sort
            </Button>
          </div>
        </div>
      </div>
    </PageTransition>
  )
}
