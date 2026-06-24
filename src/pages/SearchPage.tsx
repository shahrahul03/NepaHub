import { useState, useEffect, useRef, useMemo } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { Search, X, TrendingUp, Clock, ArrowLeft, Package, Store, Sparkles, ArrowRight, SlidersHorizontal } from 'lucide-react'
import { PageTransition } from '@/components/layout/Layout'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Badge } from '@/components/ui/badge'
import { Separator } from '@/components/ui/separator'
import { products, searchProducts } from '@/data/products'
import { brands } from '@/data/brands'
import ProductCard from '@/components/product/ProductCard'
import BrandCard from '@/components/brand/BrandCard'
import { EmptySearch } from '@/components/EmptyStates'

const POPULAR_SEARCHES = ['Running shoes', 'Hemp clothing', 'Backpack', 'Winter jacket', 'Dhaka topi', 'Leather boots', 'Organic cotton', 'Trekking gear']

const CATEGORIES = ['All', 'Footwear', 'Clothing', 'Accessories', 'Outdoor'] as const

const SORT_OPTIONS = [
  { value: 'relevance', label: 'Relevance' },
  { value: 'price-asc', label: 'Price Low-High' },
  { value: 'price-desc', label: 'Price High-Low' },
  { value: 'newest', label: 'Newest' },
] as const

type SortValue = typeof SORT_OPTIONS[number]['value']

type SearchSection = 'idle' | 'suggestions' | 'results' | 'no-results'

export default function SearchPage() {
  const navigate = useNavigate()
  const inputRef = useRef<HTMLInputElement>(null)
  const listRef = useRef<HTMLDivElement>(null)
  const [query, setQuery] = useState('')
  const [recentSearches, setRecentSearches] = useState<string[]>(['Hemp shirt', 'Running shoes'])
  const [selectedIndex, setSelectedIndex] = useState(-1)
  const [showSuggestions, setShowSuggestions] = useState(true)
  const [selectedCategory, setSelectedCategory] = useState<string>('All')
  const [sortBy, setSortBy] = useState<SortValue>('relevance')
  const [showSortDropdown, setShowSortDropdown] = useState(false)

  const section: SearchSection = useMemo(() => {
    if (!query.trim()) return 'idle'
    const results = searchProducts(query.trim())
    const matchedBrands = brands.filter((b) =>
      b.name.toLowerCase().includes(query.toLowerCase()) ||
      b.category.toLowerCase().includes(query.toLowerCase())
    )
    if (results.length === 0 && matchedBrands.length === 0) return 'no-results'
    return 'results'
  }, [query])

  const rawResults = useMemo(() => {
    if (!query.trim()) return { products: [], brands: [] }
    return {
      products: searchProducts(query.trim()),
      brands: brands.filter((b) =>
        b.name.toLowerCase().includes(query.toLowerCase()) ||
        b.category.toLowerCase().includes(query.toLowerCase())
      ),
    }
  }, [query])

  const filteredProducts = useMemo(() => {
    let result = rawResults.products
    if (selectedCategory !== 'All') {
      result = result.filter((p) => p.category.toLowerCase() === selectedCategory.toLowerCase())
    }
    return result
  }, [rawResults.products, selectedCategory])

  const sortedProducts = useMemo(() => {
    const sorted = [...filteredProducts]
    switch (sortBy) {
      case 'price-asc':
        sorted.sort((a, b) => a.price - b.price)
        break
      case 'price-desc':
        sorted.sort((a, b) => b.price - a.price)
        break
      case 'newest':
        sorted.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime())
        break
      default:
        break
    }
    return sorted
  }, [filteredProducts, sortBy])

  const suggestions = useMemo(() => {
    if (!query.trim()) return POPULAR_SEARCHES
    return POPULAR_SEARCHES.filter((s) => s.toLowerCase().includes(query.toLowerCase()))
  }, [query])

  const allItems = useMemo(() => {
    const items: { type: 'product' | 'brand'; label: string }[] = []
    sortedProducts.slice(0, 5).forEach((p) => items.push({ type: 'product', label: p.name }))
    rawResults.brands.slice(0, 3).forEach((b) => items.push({ type: 'brand', label: b.name }))
    return items
  }, [sortedProducts, rawResults.brands])

  const hasResults = sortedProducts.length > 0 || rawResults.brands.length > 0
  const totalProductCount = rawResults.products.length

  useEffect(() => {
    inputRef.current?.focus()
  }, [])

  useEffect(() => {
    setSelectedIndex(-1)
  }, [query])

  useEffect(() => {
    setShowSortDropdown(false)
  }, [sortBy])

  const trendingProducts = useMemo(() => {
    return [...products].sort((a, b) => b.reviewCount - a.reviewCount).slice(0, 8)
  }, [])

  const trendingBrands = useMemo(() => {
    return brands.filter((b) => b.featured).slice(0, 6)
  }, [])

  const addRecentSearch = (term: string) => {
    setRecentSearches((prev) => {
      const filtered = prev.filter((s) => s !== term)
      return [term, ...filtered].slice(0, 5)
    })
  }

  const removeRecentSearch = (term: string, e: React.MouseEvent) => {
    e.stopPropagation()
    setRecentSearches((prev) => prev.filter((s) => s !== term))
  }

  const handleSubmit = (term: string) => {
    const searchTerm = term.trim()
    if (!searchTerm) return
    addRecentSearch(searchTerm)
    setQuery(searchTerm)
    setShowSuggestions(false)
  }

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (section === 'idle' || section === 'no-results') {
      if (e.key === 'ArrowDown') {
        e.preventDefault()
        setSelectedIndex((prev) => Math.min(prev + 1, suggestions.length - 1))
      } else if (e.key === 'ArrowUp') {
        e.preventDefault()
        setSelectedIndex((prev) => Math.max(prev - 1, -1))
      } else if (e.key === 'Enter' && selectedIndex >= 0) {
        e.preventDefault()
        handleSubmit(suggestions[selectedIndex])
      } else if (e.key === 'Enter') {
        e.preventDefault()
        handleSubmit(query)
      }
      return
    }
    if (section === 'results') {
      if (e.key === 'ArrowDown') {
        e.preventDefault()
        setSelectedIndex((prev) => Math.min(prev + 1, allItems.length - 1))
      } else if (e.key === 'ArrowUp') {
        e.preventDefault()
        setSelectedIndex((prev) => Math.max(prev - 1, -1))
      } else if (e.key === 'Enter' && selectedIndex >= 0) {
        e.preventDefault()
        const item = allItems[selectedIndex]
        if (item?.type === 'brand') {
          const brand = brands.find((b) => b.name === item.label)
          if (brand) navigate(`/brands/${brand.slug}`)
        } else {
          const product = sortedProducts.find((p) => p.name === item?.label)
          if (product) navigate(`/products/${product.slug}`)
        }
      } else if (e.key === 'Enter') {
        e.preventDefault()
        handleSubmit(query)
      }
    }
  }

  return (
    <div className="min-h-screen bg-background">
      <div className="mx-auto max-w-5xl px-4 pt-6 pb-24 sm:px-6">
        <div className="mb-2 flex items-center justify-between">
          <button
            type="button"
            onClick={() => navigate(-1)}
            className="inline-flex items-center gap-1.5 text-sm font-medium text-muted transition-colors hover:text-foreground"
          >
            <ArrowLeft className="h-4 w-4" />
            Back
          </button>
        </div>

        <div className="relative">
          <div className="relative">
            <Search className="pointer-events-none absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-muted" />
            <input
              ref={inputRef}
              type="text"
              value={query}
              onChange={(e) => {
                setQuery(e.target.value)
                setShowSuggestions(true)
              }}
              onFocus={() => setShowSuggestions(true)}
              onKeyDown={handleKeyDown}
              placeholder="Search products, brands, categories..."
              className="h-14 w-full rounded-2xl border-2 border-border bg-background pl-12 pr-12 text-base font-medium text-foreground shadow-sm outline-none transition-all focus:border-accent focus:ring-4 focus:ring-amber-100 placeholder:text-muted"
            />
            {query && (
              <button
                type="button"
                onClick={() => {
                  setQuery('')
                  setShowSuggestions(true)
                  inputRef.current?.focus()
                }}
                className="absolute right-4 top-1/2 flex h-8 w-8 -translate-y-1/2 items-center justify-center rounded-full text-muted transition-colors hover:bg-surface hover:text-foreground"
              >
                <X className="h-5 w-5" />
              </button>
            )}
          </div>

          <AnimatePresence>
            {showSuggestions && section === 'idle' && (
              <motion.div
                initial={{ opacity: 0, y: -8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.2 }}
                className="mt-4 space-y-6"
              >
                {recentSearches.length > 0 && (
                  <div ref={listRef}>
                    <div className="mb-3 flex items-center gap-2 text-sm font-semibold text-foreground">
                      <Clock className="h-4 w-4" />
                      Recent Searches
                    </div>
                    <div className="flex flex-wrap gap-2">
                      {recentSearches.map((term, idx) => (
                        <motion.div
                          key={term}
                          initial={{ opacity: 0, scale: 0.9 }}
                          animate={{ opacity: 1, scale: 1 }}
                          transition={{ delay: idx * 0.03 }}
                          className={`group inline-flex cursor-pointer items-center gap-1.5 rounded-full border px-3.5 py-1.5 text-sm transition-all ${
                            selectedIndex === idx
                              ? 'border-accent bg-accent/10 text-accent'
                              : 'border-border bg-background text-muted hover:border-neutral-300 hover:text-foreground'
                          }`}
                          onClick={() => handleSubmit(term)}
                        >
                          <Clock className="h-3.5 w-3.5 opacity-50" />
                          {term}
                          <button
                            type="button"
                            onClick={(e) => removeRecentSearch(term, e)}
                            className="ml-0.5 flex h-4 w-4 items-center justify-center rounded-full opacity-0 transition-opacity group-hover:opacity-100 hover:bg-neutral-200"
                          >
                            <X className="h-3 w-3" />
                          </button>
                        </motion.div>
                      ))}
                    </div>
                  </div>
                )}

                <div>
                  <div className="mb-3 flex items-center gap-2 text-sm font-semibold text-foreground">
                    <Sparkles className="h-4 w-4 text-accent" />
                    Popular Searches
                  </div>
                  <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
                    {POPULAR_SEARCHES.map((term, idx) => (
                      <motion.button
                        key={term}
                        initial={{ opacity: 0, y: 8 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: idx * 0.04 }}
                        onClick={() => handleSubmit(term)}
                        className={`rounded-xl border p-3 text-left text-sm font-medium transition-all ${
                          selectedIndex === idx + recentSearches.length
                            ? 'border-accent bg-accent/10 text-accent'
                            : 'border-border bg-background text-muted hover:border-neutral-300 hover:text-foreground hover:shadow-sm'
                        }`}
                      >
                        {term}
                      </motion.button>
                    ))}
                  </div>
                </div>

                {(trendingProducts.length > 0 || trendingBrands.length > 0) && (
                  <>
                    <Separator />
                    {trendingProducts.length > 0 && (
                      <div>
                        <div className="mb-4 flex items-center gap-2 text-sm font-semibold text-foreground">
                          <TrendingUp className="h-4 w-4 text-success" />
                          Trending Products
                        </div>
                        <div className="flex gap-4 overflow-x-auto pb-2 scrollbar-hide">
                          {trendingProducts.map((product, idx) => (
                            <div key={product.id} className="w-44 shrink-0">
                              <ProductCard product={product} index={idx} />
                            </div>
                          ))}
                        </div>
                      </div>
                    )}
                    {trendingBrands.length > 0 && (
                      <div>
                        <div className="mb-4 flex items-center gap-2 text-sm font-semibold text-foreground">
                          <Store className="h-4 w-4" />
                          Trending Brands
                        </div>
                        <div className="flex gap-4 overflow-x-auto pb-2 scrollbar-hide">
                          {trendingBrands.map((brand, idx) => (
                            <div key={brand.id} className="w-64 shrink-0">
                              <BrandCard brand={brand} index={idx} />
                            </div>
                          ))}
                        </div>
                      </div>
                    )}
                  </>
                )}
              </motion.div>
            )}
          </AnimatePresence>

          <AnimatePresence>
            {showSuggestions && suggestions.length > 0 && (
              <motion.div
                initial={{ opacity: 0, y: -8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                className="mt-2"
              >
                <div className="mb-2 text-xs font-semibold uppercase tracking-wider text-muted">
                  Suggestions
                </div>
                <div className="space-y-1">
                  {suggestions.slice(0, 6).map((s, idx) => (
                    <button
                      key={s}
                      onClick={() => handleSubmit(s)}
                      className={`flex w-full items-center gap-3 rounded-lg px-3 py-2 text-left text-sm transition-all ${
                        selectedIndex === idx
                          ? 'bg-accent/10 text-accent'
                          : 'text-muted hover:bg-surface'
                      }`}
                    >
                      <Search className="h-4 w-4 shrink-0 text-muted" />
                      {s}
                    </button>
                  ))}
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        <AnimatePresence mode="wait">
          {query && section === 'results' && !showSuggestions && (
            <motion.div
              key="results"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.3 }}
              className="mt-6"
            >
              <div className="mb-4 flex flex-wrap items-center gap-3">
                {CATEGORIES.map((cat) => (
                  <button
                    key={cat}
                    onClick={() => setSelectedCategory(cat)}
                    className={`rounded-full border px-4 py-1.5 text-sm font-medium transition-all ${
                      selectedCategory === cat
                        ? 'border-accent bg-accent text-white'
                        : 'border-border bg-background text-muted hover:border-neutral-300 hover:text-foreground'
                    }`}
                  >
                    {cat}
                  </button>
                ))}
                <div className="ml-auto relative">
                  <button
                    onClick={() => setShowSortDropdown(!showSortDropdown)}
                    className="inline-flex items-center gap-2 rounded-lg border border-border bg-background px-3 py-1.5 text-sm font-medium text-muted transition-all hover:border-neutral-300 hover:text-foreground"
                  >
                    <SlidersHorizontal className="h-4 w-4" />
                    {SORT_OPTIONS.find((o) => o.value === sortBy)?.label}
                  </button>
                  {showSortDropdown && (
                    <motion.div
                      initial={{ opacity: 0, y: -4 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="absolute right-0 top-full z-20 mt-1 w-48 rounded-xl border border-border bg-surface p-1.5 shadow-lg"
                    >
                      {SORT_OPTIONS.map((opt) => (
                        <button
                          key={opt.value}
                          onClick={() => {
                            setSortBy(opt.value)
                            setShowSortDropdown(false)
                          }}
                          className={`flex w-full items-center rounded-lg px-3 py-2 text-left text-sm transition-all ${
                            sortBy === opt.value
                              ? 'bg-accent/10 text-accent font-medium'
                              : 'text-muted hover:bg-surface hover:text-foreground'
                          }`}
                        >
                          {opt.label}
                        </button>
                      ))}
                    </motion.div>
                  )}
                </div>
              </div>

              {sortedProducts.length > 0 && (
                <div className="mb-8">
                  <div className="mb-4 flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <Package className="h-5 w-5" />
                      <h2 className="text-lg font-bold text-foreground">
                        Products
                      </h2>
                      <Badge variant="outline" className="ml-1">
                        {sortedProducts.length}
                      </Badge>
                    </div>
                    <p className="text-sm text-muted">
                      Showing {Math.min(sortedProducts.length, 8)} of {totalProductCount} results
                    </p>
                  </div>
                  <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
                    {sortedProducts.slice(0, 8).map((product, idx) => (
                      <ProductCard key={product.id} product={product} index={idx} />
                    ))}
                  </div>
                </div>
              )}

              {rawResults.brands.length > 0 && (
                <div>
                  <div className="mb-4 flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <Store className="h-5 w-5" />
                      <h2 className="text-lg font-bold text-foreground">
                        Brands
                      </h2>
                      <Badge variant="outline" className="ml-1">
                        {rawResults.brands.length}
                      </Badge>
                    </div>
                  </div>
                  <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                    {rawResults.brands.slice(0, 6).map((brand, idx) => (
                      <BrandCard key={brand.id} brand={brand} index={idx} />
                    ))}
                  </div>
                </div>
              )}
            </motion.div>
          )}

          {query && section === 'no-results' && !showSuggestions && (
            <motion.div
              key="no-results"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
            >
              <EmptySearch
                actionLabel="Browse All Products"
                onAction={() => navigate('/products')}
              />
              <div className="mt-4 flex justify-center flex-wrap gap-2">
                {POPULAR_SEARCHES.slice(0, 4).map((term) => (
                  <button
                    key={term}
                    onClick={() => {
                      setQuery(term)
                      setShowSuggestions(false)
                    }}
                    className="rounded-full border border-border bg-background px-4 py-1.5 text-sm text-muted transition-colors hover:border-neutral-300 hover:text-foreground"
                  >
                    {term}
                  </button>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  )
}
