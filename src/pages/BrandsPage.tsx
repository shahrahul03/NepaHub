import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Search, SlidersHorizontal, Grid3X3, List } from 'lucide-react'
import { PageTransition } from '@/components/layout/Layout'
import BrandCard from '@/components/brand/BrandCard'
import { Input } from '@/components/ui/input'
import { Button } from '@/components/ui/button'
import { brands, getBrandsByCategory } from '@/data/brands'
import type { BrandCategory } from '@/types'

const categories: { label: string; value: BrandCategory | 'all' }[] = [
  { label: 'All', value: 'all' },
  { label: 'Footwear', value: 'footwear' },
  { label: 'Outdoor', value: 'outdoor' },
  { label: 'Clothing', value: 'clothing' },
  { label: 'Sustainable', value: 'sustainable' },
  { label: 'Accessories', value: 'accessories' },
]

export default function BrandsPage() {
  const [searchQuery, setSearchQuery] = useState('')
  const [activeCategory, setActiveCategory] = useState<BrandCategory | 'all'>('all')

  const filteredBrands = brands.filter((brand) => {
    const matchesSearch = brand.name.toLowerCase().includes(searchQuery.toLowerCase())
    const matchesCategory = activeCategory === 'all' || brand.category === activeCategory
    return matchesSearch && matchesCategory
  })

  return (
    <PageTransition>
      <div className="min-h-screen bg-[#F8FAFC]">
        <section className="relative overflow-hidden bg-gradient-to-br from-primary via-primary-hover to-[#334155] px-4 pb-16 pt-20 sm:px-6 lg:px-8">
          <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxnIGZpbGw9IiNmZmYiIGZpbGwtb3BhY2l0eT0iMC4wMyI+PGNpcmNsZSBjeD0iMzAiIGN5PSIzMCIgcj0iMiIvPjwvZz48L2c+PC9zdmc+')] opacity-40" />
          <div className="relative mx-auto max-w-7xl">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="text-center"
            >
              <h1 className="heading-h1 tracking-tight text-white lg:heading-display">
                Discover Brands
              </h1>
              <p className="mx-auto mt-4 max-w-2xl text-base leading-relaxed text-neutral-300 sm:text-lg">
                Explore Nepal's finest fashion brands — from heritage craftsmanship to modern sustainable design.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="mx-auto mt-8 max-w-xl"
            >
              <div className="relative">
                <Search className="pointer-events-none absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-neutral-400" />
                <Input
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search brands..."
                  className="h-12 w-full rounded-xl border-0 bg-white/10 pl-12 text-sm text-white placeholder-neutral-400 backdrop-blur-sm focus-visible:ring-2 focus-visible:ring-accent/50"
                />
              </div>
            </motion.div>
          </div>
        </section>

        <section className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div className="flex flex-wrap gap-2">
              {categories.map((cat) => (
                <button
                  key={cat.value}
                  onClick={() => setActiveCategory(cat.value)}
                  className={`rounded-full px-5 py-2 text-sm font-medium transition-all duration-200 ${
                    activeCategory === cat.value
                      ? 'bg-primary text-white shadow-md'
                      : 'bg-white text-neutral-600 shadow-sm hover:bg-neutral-100 hover:text-neutral-900'
                  }`}
                >
                  {cat.label}
                </button>
              ))}
            </div>

            <p className="text-sm text-neutral-500">
              <span className="font-semibold text-neutral-900">{filteredBrands.length}</span>{' '}
              {filteredBrands.length === 1 ? 'brand' : 'brands'} found
            </p>
          </div>
        </section>

        <section className="mx-auto max-w-7xl px-4 pb-16 sm:px-6 lg:px-8">
          <AnimatePresence mode="wait">
            {filteredBrands.length > 0 ? (
              <motion.div
                key={activeCategory + searchQuery}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.3 }}
                className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4"
              >
                {filteredBrands.map((brand, index) => (
                  <BrandCard key={brand.id} brand={brand} index={index} />
                ))}
              </motion.div>
            ) : (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="flex flex-col items-center justify-center py-20 text-center"
              >
                <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-neutral-100">
                  <Search className="h-6 w-6 text-neutral-400" />
                </div>
                <h3 className="text-lg font-semibold text-neutral-900">No brands found</h3>
                <p className="mt-1 text-sm text-neutral-500">
                  Try adjusting your search or filter to find what you're looking for.
                </p>
                <Button
                  variant="outline"
                  onClick={() => {
                    setSearchQuery('')
                    setActiveCategory('all')
                  }}
                  className="mt-4"
                >
                  Clear filters
                </Button>
              </motion.div>
            )}
          </AnimatePresence>
        </section>
      </div>
    </PageTransition>
  )
}
